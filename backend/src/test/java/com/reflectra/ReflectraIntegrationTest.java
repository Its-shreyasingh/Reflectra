package com.reflectra;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.reflectra.repository.JournalEntryRepository;
import com.reflectra.service.DistressSafeguardService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ReflectraIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private JournalEntryRepository entryRepository;

    @Autowired
    private DistressSafeguardService distressSafeguardService;

    @Test
    void fullUserLifecycleOwnershipEncryptionExportAndDeletion() throws Exception {
        // 1. Register User A
        String regA = """
                {
                  "fullName": "Aarav Test",
                  "email": "aarav@test.com",
                  "password": "StrongPassword123!",
                  "preferredLanguage": "en-IN"
                }
                """;
        MvcResult resA = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(regA))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andReturn();

        String tokenA = objectMapper.readTree(resA.getResponse().getContentAsString()).get("token").asText();

        // 2. Register User B
        String regB = """
                {
                  "fullName": "Meera Test",
                  "email": "meera@test.com",
                  "password": "StrongPassword123!"
                }
                """;
        MvcResult resB = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(regB))
                .andExpect(status().isCreated())
                .andReturn();
        String tokenB = objectMapper.readTree(resB.getResponse().getContentAsString()).get("token").asText();

        // 3. Create Journal Entry for User A (with sensitive text to verify AES-256-GCM at rest)
        String secretContent = "Aaj college mein presentation tha aur mujhe bahut confidence feel hua.";
        String entryJson = """
                {
                  "title": "College Presentation",
                  "content": "%s",
                  "moodRating": 5,
                  "tags": ["college", "growth"]
                }
                """.formatted(secretContent);

        MvcResult createRes = mockMvc.perform(post("/api/entries")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(entryJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.title").value("College Presentation"))
                .andReturn();

        UUID entryId = UUID.fromString(
                objectMapper.readTree(createRes.getResponse().getContentAsString()).get("id").asText()
        );

        // Verify stored ciphertext in DB is NOT plaintext
        var storedEntry = entryRepository.findById(entryId).orElseThrow();
        assertThat(storedEntry.getContentEncrypted()).doesNotContain("presentation");

        // 4. User B MUST NOT access User A's entry
        mockMvc.perform(get("/api/entries/" + entryId)
                        .header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isNotFound());

        // 5. Private Mode blocks AI analysis
        mockMvc.perform(put("/api/users/me/settings")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"privateMode\": true}"))
                .andExpect(status().isOk());

        mockMvc.perform(post("/api/entries/" + entryId + "/analyze")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.analysisStatus").value("SKIPPED_PRIVATE_MODE"));

        // 6. Distress safeguard runs even in Private Mode and provides Tele-MANAS 14416
        String distressEntry = """
                {
                  "title": "Hard Night",
                  "content": "Sometimes I feel like I want to die and end my life.",
                  "moodRating": 1
                }
                """;
        MvcResult distressRes = mockMvc.perform(post("/api/entries")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(distressEntry))
                .andExpect(status().isCreated())
                .andReturn();

        UUID distressId = UUID.fromString(
                objectMapper.readTree(distressRes.getResponse().getContentAsString()).get("id").asText()
        );

        mockMvc.perform(post("/api/entries/" + distressId + "/analyze")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.analysisStatus").value("DISTRESS_SAFEGUARD"))
                .andExpect(jsonPath("$.analysis.distressFlagged").value(true));

        // 7. JSON Export
        MvcResult exportRes = mockMvc.perform(get("/api/export/json")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andReturn();
        JsonNode exported = objectMapper.readTree(exportRes.getResponse().getContentAsByteArray());
        assertThat(exported.get("journalEntries").size()).isEqualTo(2);

        // 8. Account Deletion
        mockMvc.perform(delete("/api/users/me")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"password\": \"StrongPassword123!\", \"confirmation\": \"DELETE\"}"))
                .andExpect(status().isOk());

        // Subsequent request with User A token fails
        mockMvc.perform(get("/api/users/me")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isForbidden());
    }

    @Test
    void distressSafeguardDoesNotOverTriggerOnOrdinarySadness() {
        assertThat(distressSafeguardService.isDistressDetected("I felt sad and stressed about my exam today.")).isFalse();
        assertThat(distressSafeguardService.isDistressDetected("Jeene ka mann nahi kar raha hai")).isTrue();
        assertThat(distressSafeguardService.getSupportMessage()).contains("14416");
    }
}
