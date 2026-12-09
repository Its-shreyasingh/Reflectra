# Reflectra: A Privacy-Aware AI Journaling Platform for Multilingual Emotion Analysis and Live Speech Reflection

**Shreya Singh**  
*Department of Computer Science and Engineering*  
*JECRC University*  
*Jaipur, India*

**Kavya Sharma**  
*Department of Computer Science and Engineering*  
*JECRC University*  
*Jaipur, India*

**Abhinav Kumar**  
*Assistant Professor, Department of Computer Science and Engineering*  
*JECRC University*  
*Jaipur, India*

*Abstract—*Digital diaries store personal writing reliably, yet most offer little help in identifying recurring emotional patterns or supporting mixed Hindi–English expression. Commercial AI wellness applications often require subscription fees, obscure when text or audio leaves the user's device, and lack an instant opt-out for private writing. We present Reflectra, a full-stack web journaling platform that combines encrypted persistence with optional cloud AI analysis and live speech-to-text. A React 18 single-page application guides users through typed and voice journaling, mood trend charts, a 30-day calendar heatmap, weekly reflections, and granular privacy controls across 18 routes. A Spring Boot 3.5.3 back end handles stateless JWT authentication, BCrypt password hashing, ownership-scoped queries, and AES-256-GCM encryption at rest in PostgreSQL 18. When explicit user consent is active and Private Mode is off, the back end calls Google Gemini (`gemini-2.5-flash` via Spring AI) for structured emotion, intensity, and theme extraction, and proxies 16 kHz mono 16-bit PCM microphone audio over WebSockets to `gemini-3.5-transcribe-live` without exposing API keys or saving raw audio. A deterministic Distress Safeguard runs prior to mood analysis and surfaces India's Tele-MANAS (14416) helpline when crisis indicators appear. Automated back-end integration tests pass and the front-end production build succeeds with zero TypeScript errors. Dataset-level Hinglish emotion accuracy and speech word error rates remain to be measured.

*Index Terms—*AI journaling, Hinglish emotion analysis, Gemini Live API, AES-256-GCM, WebSocket proxy, privacy by design, Distress Safeguard.

## I. INTRODUCTION
Personal journaling helps individuals organize daily thoughts, process stressors, and recognize recurring emotional triggers [1], [2]. Traditional digital diaries handle chronological text storage and basic keyword search well, yet they do not summarize how a user's mood changes across a week or which recurring themes—such as examinations, sleep deficits, or workload—coincide with emotional shifts.

In India, everyday personal writing rarely stays strictly within formal English. Users naturally alternate between Hindi and English within the same sentence (*Hinglish*), and often prefer speaking freely rather than typing long reflections late in the day. Running local neural speech-to-text models such as Whisper on a 16 GB RAM laptop without a dedicated GPU introduces memory pressure and noticeable transcription latency, whereas cloud streaming APIs can return words progressively in real time if user consent, secret isolation, and data boundaries are enforced cleanly.

Existing options leave five practical gaps for student and personal use: (1) passive diary storage without longitudinal emotion or theme visualization; (2) weak handling of Hindi–English code-mixed text and speech; (3) heavy local ML dependencies (Python, Whisper, FFmpeg, CUDA) on integrated-graphics laptops; (4) opaque third-party AI data sharing without an instant Private Mode switch; and (5) the absence of a deterministic safety check when a user writes about acute distress.

This paper addresses these gaps with the following implemented contributions:
1) A full-stack, three-tier web platform across 18 Light/Dark routes, including an isolated Demo Mode with fictional entries for safe presentation.
2) Authenticated encryption at rest (`AES-256-GCM`), BCrypt password hashing (cost 12), stateless JWT authorization, and strict per-user ownership isolation (`findByIdAndUserId`) in PostgreSQL 18.
3) Asynchronous multilingual emotion, intensity (1–5), and theme extraction via Google Gemini (`gemini-2.5-flash`) with strict JSON schema validation and a Sunday `Asia/Kolkata` weekly reflection PDF generator.
4) A real-time voice proxy at `/ws/voice-transcription` streaming 16 kHz mono 16-bit PCM microphone audio to `gemini-3.5-transcribe-live`, keeping raw audio unstored and letting users edit transcripts before saving.
5) A deterministic Distress Safeguard executing ahead of routine AI calls and surfacing India's Tele-MANAS (`14416`) helpline, verified alongside automated back-end integration tests and a defined multilingual evaluation protocol.

## II. RELATED WORK

### A. Expressive Writing and Emotion Recognition in Code-Mixed Text
Pennebaker and Seagal [1] and Baikie and Wilhelm [2] showed that structured expressive writing supports emotional processing and cognitive clarity. Computational sentiment analysis [3] and multi-category emotion lexicons [4] laid the groundwork for automated affective tagging. In Indian contexts, Wadhawan and Aggarwal [5] evaluated bilingual embeddings and transformer architectures (BERT, RoBERTa, ALBERT) on Hindi–English code-mixed social media posts, demonstrating that Hinglish text requires models that preserve cross-lingual syntax rather than translating to English. Sasidhar, Premjith, and Soman [6] built an annotated Hinglish emotion corpus and compared CNN and BiLSTM classifiers, while Ghosh et al. [7] applied multi-task learning across sentiment and emotion on code-mixed Hinglish data.

### B. Conversational Context and Hybrid Architectures
Yenumulapalli et al. [8] and Abootorabi et al. [9] (SemEval-2024 Task 10) studied emotion recognition in Hindi–English code-mixed dialogues, finding that prior conversational context improves disambiguation of short utterances. Patankar and Phadke [10] combined CNN filters with transformer attention for English–Hindi code-mixed text. While these studies advance classifier design, a usable journaling platform must also manage user accounts, encrypted storage, longitudinal charts, and explicit consent.

### C. Speech Transcription and Reflective AI Systems
Fitzpatrick et al. [11] evaluated conversational check-in agents and emphasized clear non-clinical boundaries. For speech input, Whisper [12] demonstrated robust multilingual transcription, though local CPU execution adds weight and latency. Google's Gemini Live API (`BidiGenerateContent`) [13] streams 16 kHz PCM audio over bidirectional WebSockets and emits incremental `inputTranscription` events across 85+ languages without local GPU hardware.

### D. Privacy, Security Standards, and Commercial Apps
Commercial journaling and wellness apps often store plain server-side text or bundle cloud AI seamlessly without an explicit local-only toggle. NIST SP 800-38D AES-GCM [14] provides authenticated encryption at rest, while RFC 7519 JWTs [15] secure stateless APIs. Reflectra pairs these standards with an explicit consent onboarding flow and Private Mode; it is an academic prototype and is not a medical diagnosis or treatment tool.

## III. SYSTEM ARCHITECTURE
Reflectra uses a three-tier client–server architecture (Fig. 1). The presentation tier is a React 18 single-page application (`TypeScript 5.6`, `Vite 6`, `Tailwind CSS 3.4`, `Recharts 2.15`) served on port `5173`. The application tier is a stateless `Spring Boot 3.5.3` service (`Java 21`) on port `8080` exposing REST endpoints under `/api/**` and an authenticated WebSocket proxy at `/ws/voice-transcription`. The data tier uses `PostgreSQL 18.1` (`reflectra_db`) managed by `Flyway 11.7.2` (`V1__init_schema.sql`) across seven normalized tables (`users`, `user_profiles`, `user_consents`, `user_settings`, `journal_entries`, `mood_analyses`, `weekly_reflections`) with UUID primary keys and `ON DELETE CASCADE` foreign keys.

![Fig. 1. Three-tier architecture and cloud AI boundary of Reflectra.](diagrams/fig3_1_architecture.png)

The presentation tier captures microphone audio via `MediaDevices.getUserMedia` and `AudioContext`, downsamples to 16 kHz mono 16-bit PCM, renders Recharts mood trajectories and emotion donuts, and routes all HTTP requests through `lib/api.ts` with automatic JWT attachment. In Demo Mode (`lib/demoData.ts`), sample entries and charts are strictly isolated from database records.

All Google Gemini credentials (`GEMINI_API_KEY`) remain on the server in `.env` and are never bundled into the browser client. Both `GeminiAnalysisService` and `GeminiLiveVoiceHandler` verify that `privateMode` is `false` and the corresponding user consent (`cloudAiConsent` or `voiceTranscriptionConsent`) is `true` before opening any external connection.

## IV. METHODOLOGY

### A. Encryption at Rest and Ownership Isolation
User passwords are hashed with `BCryptPasswordEncoder(12)`. Every protected HTTP and WebSocket request is verified by `JwtService`, deriving the user identity strictly from the verified JWT subject (`AuthUserPrincipal`) rather than any client-supplied user ID. `AesGcmEncryptionService` encrypts journal titles, journal bodies, AI summaries, reflection questions, suggestions, and weekly reflection overviews using a 256-bit key $K$ and a fresh 12-byte `SecureRandom` initialization vector $IV$ per field:
$$C \parallel T = \text{AES-GCM}_{K}(IV, P), \quad \text{Stored} = \text{Base64}(IV \parallel C \parallel T). \quad (1)$$
Decryption extracts the leading 12 bytes as $IV$ and verifies the 128-bit GCM authentication tag $T$ before returning plaintext $P$.

### B. Deterministic Distress Safeguard
Before calling Gemini, `DistressSafeguardService` normalizes entry text to lowercase and checks compiled word-boundary patterns for explicit English and Hinglish self-harm or crisis phrases (e.g., *"kill myself"*, *"end my life"*, *"jeene ka mann nahi"*). Ordinary sadness or academic stress (e.g., *"I felt sad and stressed about my exam today"*) does not trigger the rule. When matched, the entry status becomes `DISTRESS_SAFEGUARD`, routine mood analysis is skipped, and the UI displays an empathetic banner referencing India's 24/7 **Tele-MANAS (`14416`)** helpline [16].

### C. Multilingual Gemini Flash Analysis and Async Safety
For non-draft entries passing the safeguard and consent gate, `JournalService` schedules `GeminiAnalysisService.analyzeEntryAsync` after database commit via `TransactionSynchronizationManager`. To prevent duplicate `mood_analyses` rows if a user clicks retry while background analysis is running, `GeminiAnalysisService` acquires a per-entry lock around `TransactionTemplate`. The back end prompts `gemini-2.5-flash` via Spring AI `ChatClient` [17] for strict JSON (`primaryEmotion`, `intensity` in $[1, 5]$, 1–3 `themes`, `summary`, `reflectionQuestion`, `suggestion`), strips any markdown fences, validates bounds, and preserves the entry with `FAILED` status if the API key is missing or Gemini is unavailable.

### D. Real-Time Audio Resampling and WebSocket Proxy
In `VoiceJournalPage.tsx`, browser microphone samples from `AudioContext` at input rate $f_{\text{in}}$ are downsampled to $f_{\text{out}} = 16{,}000$ Hz mono by window averaging over ratio $r = f_{\text{in}} / f_{\text{out}}$:
$$y[n] = \frac{1}{k_2 - k_1} \sum_{i=k_1}^{k_2 - 1} x[i], \quad k_1 = \lfloor nr \rceil,\; k_2 = \lfloor (n+1)r \rceil, \quad (2)$$
and quantized to signed 16-bit little-endian PCM (`Int16Array`). Once `GeminiLiveVoiceHandler` verifies the JWT, Private Mode, and voice consent, it opens an upstream `java.net.http.WebSocket` to `BidiGenerateContent` (`models/gemini-3.5-transcribe-live`) with `responseModalities: ["TEXT"]` and `inputAudioTranscription: {}`. Because Gemini Live transmits JSON frames inside binary WebSocket payloads, `onBinary` decodes UTF-8 `ByteBuffer` chunks and forwards incremental partial and finalized transcripts to React. Raw audio is never persisted, and the user edits the complete transcript before confirming save.

### E. Dashboard Aggregation and Sunday Weekly Reflections
`DashboardService` computes the user's average mood, weekly entry count, top themes, emotion distribution, and daily mood series in `Asia/Kolkata` timezone:
$$\bar{m}_d = \frac{1}{|E_d|} \sum_{e \in E_d} m_e, \quad (3)$$
where $E_d$ is the set of entries on date $d$ with non-null mood rating $m_e \in [1, 5]$. `WeeklyReflectionService` executes every Sunday at `20:00` IST (`cron = "0 0 20 * * SUN"`), enforces `uq_weekly_reflection_user_week` to prevent duplicate reports, and renders downloadable PDFs via OpenPDF `2.0.3`. Table I summarizes the implemented system parameters.

*TABLE I: IMPLEMENTED SYSTEM AND PRIVACY PARAMETERS*

| Parameter | Implemented Value / Behaviour |
| :--- | :--- |
| Text AI & Live Voice Models | `gemini-2.5-flash` / `gemini-3.5-transcribe-live` |
| Encryption at Rest | AES-256-GCM (12-byte random IV, 128-bit tag) |
| Password & Token Security | BCrypt (cost 12), HMAC-SHA JWT (24h TTL) |
| Audio Stream Format | 16 kHz mono 16-bit PCM (`audio/pcm;rate=16000`) |
| Weekly Reflection Schedule | Sunday 20:00 `Asia/Kolkata` (deduplicated per week) |
| Distress Helpline | Tele-MANAS `14416` (pre-AI deterministic check) |

### F. Planned Evaluation Metrics
To benchmark emotion classification and speech recognition on curated English, Hindi, and Hinglish datasets, we adopt standard Macro-F1 and Word Error Rate (WER):
$$\text{F1} = \frac{2 \cdot \text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}}, \quad \text{WER} = \frac{S + D + I}{N}, \quad (4)$$
where $S$, $D$, and $I$ count substitutions, deletions, and insertions against an $N$-word reference transcript, alongside transcription latency, AI response time, and System Usability Scale (SUS) scores.

## V. IMPLEMENTATION
The front end (`frontend/package.json`) uses React `18.3.1`, TypeScript `5.6.3`, Vite `6.0.7`, Tailwind CSS `3.4.17`, React Router `6.28.1`, Axios `1.7.9`, Recharts `2.15.0`, Lucide React `0.469.0`, Framer Motion `11.15.0`, and React Hook Form + Zod. The application spans 18 routes covering Landing (`/`), Register, Login, Privacy Onboarding, Dashboard, My Journal, Create/Edit/View Entry, Live Voice Journal, Weekly Reflection, Analytics, Mood Calendar, Export Data, Profile, Settings, Privacy Controls, and Account Deletion.

The back end (`backend/pom.xml`) uses Java `21.0.13.1`, Spring Boot `3.5.3`, Spring AI `1.1.2`, JJWT `0.12.6`, PostgreSQL `18.1`, Flyway `11.7.2`, and OpenPDF `2.0.3`. Six REST controllers (`AuthController`, `UserController`, `JournalController`, `DashboardController`, `WeeklyReflectionController`, `ExportController`) delegate to service classes, while `GlobalExceptionHandler` normalizes validation and runtime errors without leaking secrets. Four PowerShell scripts (`start-all.ps1`, `start-backend.ps1`, `start-frontend.ps1`, `stop-all.ps1`) automate local Windows execution across ports `5173`, `8080`, and `5432`.

## VI. RESULTS AND DISCUSSION

### A. Automated and Browser Verification
Back-end integration tests (`ReflectraIntegrationTest`) run with `MockMvc` and H2 (`MODE=PostgreSQL`), while front-end compilation runs `tsc -b && vite build`. Browser checks ran in Chrome on `http://localhost:5173` against local Spring Boot (`:8080`) and PostgreSQL (`:5432`) (Table II).

*TABLE II: AUTOMATED AND BROWSER VERIFICATION SUMMARY*

| Verification Check | Scope & Outcome | Status |
| :--- | :--- | :---: |
| Auth & Ownership (`TC-01`, `TC-02`) | Register HTTP 201 + JWT; cross-user entry HTTP 404 | Pass |
| AES-256-GCM at Rest (`TC-03`) | Verified DB ciphertext contains no plaintext | Pass |
| Private Mode (`TC-04`) | Blocks AI call -> `SKIPPED_PRIVATE_MODE` | Pass |
| Distress Safeguard (`TC-05`, `TC-06`) | Triggers on EN/Hinglish crisis; ignores ordinary sadness | Pass |
| JSON Export & Deletion (`TC-07`, `TC-08`) | Full export + cascade delete -> subsequent `/me` 403 | Pass |
| Front-End Build & Flyway (`TC-09`, `TC-10`) | `vite build` 5.95s (`0` TS errors); Postgres V1 applied | Pass |
| Browser Auth & Theme (`TC-11`, `TC-12`) | Register, onboarding, login, Light/Dark `200 OK` | Pass |
| Live Gemini & Voice (`TC-13`) | Handshake verified; live transcript/PDF re-test pending | Pending |

During browser testing, we identified and fixed a React hook dependency bug in `ThemeContext.tsx` where unmemoized `setTheme` caused `AuthContext` to re-fetch `/api/users/me` and revert theme toggles; memoizing with `useCallback` and persisting changes via `PUT /api/users/me/settings` resolved it (`200 OK`).

### B. Sample UI Walkthrough
Figs. 2 and 3 show real Light Mode screenshots captured from the running application at `1440×900`, illustrating the Demo Mode Dashboard (KPI cards, 7-day mood trend, emotion donut, and mood calendar heatmap) and the Live Voice Journal interface.

![Fig. 2. Reflectra Dashboard in Light Mode (Demo Mode).](screenshots/04_dashboard.png)

![Fig. 3. Live Voice Journal interface with explicit consent gate.](screenshots/10_voice_journal.png)

### C. Build and Resource Observations
On the Windows 16 GB RAM development laptop (integrated graphics, no local GPU/ML server), `.\mvnw.cmd test` completed `2/2` integration test methods (`0` failures) in `12.6s`, and `npm.cmd run build` transformed `2,449` modules in `5.95s`. Formal multi-user load testing has not been conducted.

### D. Planned Multilingual and Speech Evaluation
Dataset-level Macro-F1, WER, and transcription latency across English, Hindi, and Hinglish samples (Table III) have not yet been measured and remain planned future evaluation.

*TABLE III: PLANNED MULTILINGUAL AND SPEECH EVALUATION PROTOCOL*

| Language | Text Samples | Emotion Macro-F1 | Voice Clips | Speech WER |
| :--- | :---: | :---: | :---: | :---: |
| English | Planned (25–35) | Pending | Planned (5–10) | Pending |
| Hindi | Planned (25–35) | Pending | Planned (5–10) | Pending |
| Hinglish | Planned (25–35) | Pending | Planned (5–10) | Pending |

## VII. LIMITATIONS AND FUTURE WORK
Reflectra depends on external Gemini API availability, internet connectivity, and API quotas for AI analysis and live speech transcription. Encryption at rest is server-side (`AES-256-GCM`) rather than client-held zero-knowledge E2EE so that the back end can serve decrypted entries and run consented Gemini prompts. Heuristic distress patterns cannot guarantee 100% recall across all dialects, and live audio transcription plus Sunday PDF generation require final end-to-end validation with an active Gemini quota. Automated browser tests currently rely on subagent Chrome runs rather than a headless Playwright CI suite.

Future work follows the same order: execute the planned English/Hindi/Hinglish Macro-F1 and WER evaluation, complete live microphone and Sunday PDF verification with an active quota, add optional offline quantized models for Private Mode, support client-side WebCrypto keys, and add a Playwright regression suite.

## VIII. CONCLUSION
Reflectra integrates encrypted PostgreSQL journal storage, multilingual Gemini emotion analysis, a live WebSocket voice transcription proxy, explicit consent and Private Mode controls, and a deterministic Distress Safeguard (`Tele-MANAS 14416`) into one web platform. Automated back-end integration tests pass, the front-end builds cleanly, and core authentication, privacy, and theme workflows are verified in Chrome against PostgreSQL 18.1, establishing a working base for formal multilingual and speech accuracy evaluation.

## REFERENCES
[1] J. W. Pennebaker and J. D. Seagal, "Forming a story: The health benefits of narrative," *Journal of Clinical Psychology*, vol. 55, no. 10, pp. 1243–1254, Oct. 1999.

[2] K. A. Baikie and K. Wilhelm, "Emotional and physical health benefits of expressive writing," *Advances in Psychiatric Treatment*, vol. 11, no. 5, pp. 338–346, Sep. 2005.

[3] B. Pang and L. Lee, "Opinion mining and sentiment analysis," *Foundations and Trends in Information Retrieval*, vol. 2, no. 1–2, pp. 1–135, 2008.

[4] S. M. Mohammad and P. D. Turney, "Crowdsourcing a word–emotion association lexicon," *Computational Intelligence*, vol. 29, no. 3, pp. 436–465, Aug. 2013.

[5] A. Wadhawan and A. Aggarwal, "Towards Emotion Recognition in Hindi-English Code-Mixed Data: A Transformer Based Approach," in *Proc. 11th Workshop on Computational Approaches to Subjectivity, Sentiment and Social Media Analysis (WASSA)*, 2021, pp. 195–202.

[6] T. T. Sasidhar, B. Premjith, and K. P. Soman, "Emotion Detection in Hinglish (Hindi+English) Code-Mixed Social Media Text," *Procedia Computer Science*, vol. 171, pp. 1346–1352, 2020.

[7] S. Ghosh, A. Priyankar, A. Ekbal, and P. Bhattacharyya, "Multitasking of sentiment detection and emotion recognition in code-mixed Hinglish data," *Knowledge-Based Systems*, vol. 260, art. 110182, 2023.

[8] V. O. Yenumulapalli et al., "TECHSSN1 at SemEval-2024 Task 10: Emotion Classification in Hindi-English Code-Mixed Dialogue using Transformer-based Models," in *Proc. 18th Int. Workshop on Semantic Evaluation (SemEval)*, 2024, pp. 833–838.

[9] M. M. Abootorabi et al., "AIMA at SemEval-2024 Task 10: History-Based Emotion Recognition in Hindi-English Code-Mixed Conversations," in *Proc. 18th Int. Workshop on Semantic Evaluation (SemEval)*, 2024, pp. 1704–1710.

[10] S. Patankar and M. Phadke, "A CNN-transformer framework for emotion recognition in code-mixed English–Hindi data," *Discover Artificial Intelligence*, vol. 5, art. 160, 2025.

[11] K. K. Fitzpatrick, A. Darcy, and M. Vierhile, "Delivering cognitive behavior therapy to young adults with symptoms of depression and anxiety using a fully automated conversational agent (Woebot)," *JMIR Mental Health*, vol. 4, no. 2, e19, Jun. 2017.

[12] A. Radford et al., "Robust speech recognition via large-scale weak supervision," in *Proc. Int. Conf. Machine Learning (ICML)*, PMLR, vol. 202, pp. 28492–28518, 2023.

[13] Google, "Gemini Live API Documentation (BidiGenerateContent)," Google for Developers, 2025–2026. Available: https://ai.google.dev/gemini-api/docs/live

[14] M. Dworkin, "Recommendation for Block Cipher Modes of Operation: Galois/Counter Mode (GCM) and GMAC," National Institute of Standards and Technology (NIST), SP 800-38D, Nov. 2007.

[15] M. Jones, J. Bradley, and N. Sakimura, "JSON Web Token (JWT)," Internet Engineering Task Force (IETF), RFC 7519, May 2015.

[16] Ministry of Health and Family Welfare, Government of India, "Tele-MANAS (14416 Helpline)," 2022–2026. Available: https://telemanas.mohfw.gov.in/

[17] Spring Team, "Spring Boot 3.5 & Spring AI Google GenAI Reference," Broadcom, 2025. Available: https://docs.spring.io/spring-ai/reference/api/chat/google-genai.html
