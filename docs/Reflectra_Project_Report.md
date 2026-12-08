# MAJOR PROJECT REPORT

## REFLECTRA: A Privacy-Preserving AI Journal for Personal Insight and Emotional Pattern Tracking

Submitted in partial fulfillment of the requirements for the award of the degree of  
**BACHELOR OF TECHNOLOGY**  
in  
**COMPUTER SCIENCE AND ENGINEERING**

**Submitted By:**  
`[STUDENT NAME]` (`[ROLL NUMBER]`)

**Under the Supervision of:**  
`[GUIDE NAME]` (`[DESIGNATION]`)

**Department of Computer Science and Engineering**  
**JECRC University, Jaipur**  
**Session: 2025–26**  
**Submission Date:** `[SUBMISSION DATE]`

---

## CERTIFICATE

This is to certify that the Major Project titled **"REFLECTRA: A Privacy-Preserving AI Journal for Personal Insight and Emotional Pattern Tracking"** has been successfully completed by **`[STUDENT NAME]` (`[ROLL NUMBER]`)** under my supervision during the B.Tech. (CSE) program at **JECRC University, Jaipur**.

- **Project Guide Signature:** ___________________________  
  Name: `[GUIDE NAME]`  
  Designation: `[DESIGNATION]`
- **Head of Department (CSE):** ___________________________  
- **Dean, School of Engineering:** ___________________________

---

## DECLARATION

I, **`[STUDENT NAME]`**, certify that my major project work embodied in this report entitled **"REFLECTRA: A Privacy-Preserving AI Journal for Personal Insight and Emotional Pattern Tracking"** is my own bonafide work carried out under the supervision of **`[GUIDE NAME]`** at the Department of Computer Science and Engineering, JECRC University, Jaipur. The work is original and has not been submitted earlier as a whole or in part for the award of any degree or diploma at this or any other institution or university in India or abroad.

- **Date:** `[SUBMISSION DATE]`
- **Place:** Jaipur
- **Signature of Student:** ___________________________  
  `[STUDENT NAME]` (`[ROLL NUMBER]`)

---

## ACKNOWLEDGEMENT

I express my sincere gratitude to my project guide, **`[GUIDE NAME]`**, for continuous guidance, technical feedback, and encouragement throughout the design and implementation of Reflectra. I am also thankful to the Head of the Department of Computer Science and Engineering, faculty members, and peers at **JECRC University, Jaipur**, for providing an inspiring academic environment and constructive reviews during this project.

---

## ABSTRACT

*Digital journaling supports emotional awareness, yet conventional note-taking tools offer minimal assistance in recognizing recurring emotional patterns, multilingual expression, or privacy-controlled reflection. Reflectra is a full-stack, privacy-preserving AI journaling platform designed to address these gaps through structured personal insight, real-time voice journaling, and transparent user consent. Built using React, TypeScript, Tailwind CSS, and Recharts on the frontend, and Java 21, Spring Boot 3.5.3, Spring Security, Spring Data JPA, Flyway, and PostgreSQL on the backend, Reflectra integrates Google’s Gemini API (`gemini-2.5-flash` via Spring AI and `gemini-3.5-transcribe-live` via a backend WebSocket proxy) for multilingual English, Hindi, and Hinglish analysis and live speech-to-text transcription. Sensitive journal content and AI summaries are encrypted at rest using AES-256-GCM, while an explicit consent workflow and Private Mode allow users to disable all external cloud AI calls. A deterministic Distress Safeguard runs prior to mood analysis and surfaces India’s Tele-MANAS (14416) helpline when crisis indicators appear. Automated backend integration tests and frontend production builds verify core authentication, encryption, ownership isolation, Private Mode, distress checks, JSON export, and account deletion workflows.*

**Keywords:** *AI Journaling, Emotion Analysis, Gemini Live API, Privacy Controls, AES-256-GCM, Spring Boot, React, Distress Safeguard*

---

## TABLE OF CONTENTS

- Preliminary Pages (Certificate, Declaration, Acknowledgement, Abstract, Lists)
- **Chapter 1:** Introduction
- **Chapter 2:** Literature Review
- **Chapter 3:** Requirement Analysis and Feasibility Study
- **Chapter 4:** System Analysis and Design
- **Chapter 5:** Technology Stack
- **Chapter 6:** System Implementation
- **Chapter 7:** Testing and Validation
- **Chapter 8:** Results and Discussion
- **Chapter 9:** Security, Privacy and Ethical Considerations
- **Chapter 10:** Limitations and Future Scope
- **Chapter 11:** Conclusion
- References
- Appendices A–H

---

## LIST OF FIGURES

- Figure 4.1: Reflectra High-Level System Architecture
- Figure 4.2: Use Case Diagram for Reflectra User and System Actors
- Figure 4.3: Activity Diagram for Journal Creation, Distress Safeguard, and AI Analysis
- Figure 4.4: Sequence Diagram for Live Voice Journaling via Backend WebSocket Proxy
- Figure 4.5: Entity Relationship Diagram (PostgreSQL Schema)
- Figure 4.6: Production Deployment Architecture

## LIST OF TABLES

- Table 2.1: Comparative Analysis of Existing Journaling and AI Reflection Approaches
- Table 3.1: Functional Requirements Specification
- Table 3.2: Non-Functional Requirements Specification
- Table 4.1: Implementation Status Summary
- Table 5.1: Frontend Technology Stack
- Table 5.2: Backend, Database, and AI Technology Stack
- Table 7.1: Executed and Pending Test Cases

## LIST OF ABBREVIATIONS

| Abbreviation | Full Form |
| :--- | :--- |
| **AES-GCM** | Advanced Encryption Standard – Galois/Counter Mode |
| **API** | Application Programming Interface |
| **BCrypt** | Blowfish-based Cryptographic Password Hashing Function |
| **CORS** | Cross-Origin Resource Sharing |
| **CRUD** | Create, Read, Update, Delete |
| **ERD** | Entity Relationship Diagram |
| **HTTPS / WSS** | Hypertext Transfer Protocol Secure / WebSocket Secure |
| **JPA** | Java Persistence API |
| **JSON** | JavaScript Object Notation |
| **JWT** | JSON Web Token |
| **NLP** | Natural Language Processing |
| **PCM** | Pulse Code Modulation |
| **PDF** | Portable Document Format |
| **REST** | Representational State Transfer |
| **UUID** | Universally Unique Identifier |

---

# CHAPTER 1: INTRODUCTION

## 1.1 Introduction to Digital Journaling
Expressive writing has long been recognized in psychological research as a structured method for organizing thoughts, processing daily stressors, and improving self-awareness [1], [2]. With the widespread adoption of personal computers and smartphones, digital journaling has largely replaced paper notebooks for many users due to searchability, portability, and multimedia input.

## 1.2 Background of Artificial Intelligence in Personal Applications
Recent advances in Large Language Models (LLMs) and multimodal speech-to-text architectures allow software systems to summarize unstructured text, extract recurring themes, and transcribe conversational speech in real time [7], [8]. When applied carefully to personal productivity and reflection tools, AI can surface patterns across weeks of entries that are difficult to spot manually.

## 1.3 Introduction to AI-Based Emotion Analysis
AI-based emotion analysis extends traditional positive/negative sentiment polarity by identifying nuanced affective states (such as *calm*, *anxious*, *grateful*, or *proud*), estimating emotional intensity, and connecting those states to contextual themes like academics, sleep, exercise, or relationships [3], [4].

## 1.4 Problem Statement
Traditional digital diaries act as passive text stores: they do not help users identify longitudinal mood trends, do not handle natural Hindi–English code-mixed (*Hinglish*) writing or speech well, and rarely offer granular privacy controls that separate local-only writing from optional cloud AI processing. Conversely, many cloud AI wellness apps obscure when user text or audio is sent to third-party APIs or treat AI outputs as clinical advice.

## 1.5 Motivation
Students and young adults frequently express their thoughts in a blend of English, Hindi, and Hinglish, and often prefer speaking freely rather than typing long entries at the end of a busy day. Designing a platform that respects user privacy, encrypts sensitive entries at rest, discloses cloud AI boundaries honestly, and incorporates a safety-first Distress Safeguard provides both strong engineering rigor and practical personal value.

## 1.6 Project Objectives
The primary objectives of Reflectra are:
1. Build a full-stack web application with a calm, accessible midnight-dark and light interface across 18 dedicated views.
2. Implement secure user registration, JWT authentication, BCrypt password hashing, and strict user-ownership enforcement.
3. Encrypt sensitive journal content and AI reflection outputs at rest using AES-256-GCM.
4. Integrate Google Gemini (`gemini-2.5-flash`) for structured emotion, intensity, and theme extraction in English, Hindi, and Hinglish.
5. Implement real-time voice journaling via a backend WebSocket proxy to Gemini Live (`gemini-3.5-transcribe-live`) without exposing API keys to the browser.
6. Enforce explicit user consent, an instant Private Mode, JSON data export, Sunday weekly reflection PDFs, and permanent account deletion.
7. Run a deterministic Distress Safeguard before routine mood analysis, surfacing India’s Tele-MANAS (14416) helpline when crisis indicators are detected.

## 1.7 Scope of the Project
Reflectra is scoped as an undergraduate major project demonstrating full-stack web engineering, cloud AI integration, and privacy-conscious architecture. It is explicitly a **personal reflection and emotional pattern tracking tool**—not a clinical diagnostic, therapeutic, or medical device.

## 1.8 Proposed Solution
Reflectra separates the user-facing React + TypeScript client from a stateless Spring Boot 3.5.3 backend and PostgreSQL 18 database managed by Flyway. All Gemini API keys and AES-256-GCM encryption keys remain strictly on the server. Users onboard through a transparent Privacy & Consent screen and may switch to Private Mode or export/delete their data at any time.

## 1.9 Organization of the Report
Chapter 2 reviews relevant academic and technical literature. Chapter 3 details requirements and feasibility. Chapter 4 presents system architecture and UML/ER diagrams. Chapter 5 documents the technology stack. Chapter 6 explains module-level implementation. Chapter 7 reports testing and validation results. Chapter 8 discusses UI behavior and screenshots. Chapter 9 covers security, privacy, and ethics. Chapter 10 outlines limitations and future scope, and Chapter 11 concludes the report.

---

# CHAPTER 2: LITERATURE REVIEW

## 2.1 Digital Journaling Systems
Pennebaker and Seagal [1] and Baikie and Wilhelm [2] demonstrated that structured expressive writing over consecutive days correlates with measurable improvements in emotional processing and cognitive clarity. Modern digital platforms add tagging, mood scales, and calendar heatmaps, though most commercial apps remain closed-source and lack transparent AI consent controls.

## 2.2 Natural Language Processing
Modern NLP relies on transformer-based language models capable of zero-shot and few-shot structured JSON extraction across multiple languages, reducing the need for task-specific labeled corpora while requiring strict schema validation on the consuming backend [8], [9].

## 2.3 Emotion Classification and Sentiment Analysis
Pang and Lee [3] established foundational frameworks for computational sentiment analysis, while Mohammad and Turney [4] introduced fine-grained emotion lexicons (beyond binary polarity) that inspire modern multi-emotion tagging and intensity scoring.

## 2.4 Multilingual and Code-Mixed Language Processing
Indian digital communication frequently mixes Hindi and English syntax within single sentences (*Hinglish*). Joshi et al. [6] and the SemEval-2020 Task 9 benchmark highlight that standard monolingual English classifiers misclassify code-mixed text unless prompts or models explicitly preserve code-switched context.

## 2.5 AI-Based Conversational and Reflective Systems
Fitzpatrick et al. [5] evaluated conversational agents in structured mental-wellness check-ins, showing engagement benefits while underscoring the necessity of clear non-clinical boundaries and crisis escalation paths.

## 2.6 Speech Recognition and Real-Time Transcription
End-to-end neural speech models such as Whisper [7] and streaming multimodal models like Google’s Gemini Live API (`BidiGenerateContent`) [8] enable low-latency automatic speech recognition across 85+ languages over bidirectional WebSockets using 16 kHz 16-bit PCM audio.

## 2.7 Privacy and Security in Cloud-Based Applications
Best practices for sensitive personal data require authenticated encryption at rest (NIST SP 800-38D AES-GCM) [13], stateless signed tokens (RFC 7519 JWT) [14], strong adaptive password hashing (BCrypt), and explicit user consent before transmitting personal text or audio to external cloud processors.

## 2.8 Comparative Analysis of Existing Approaches

| System / Approach | Multilingual / Hinglish | Live Voice Streaming | Encryption at Rest | Explicit Cloud AI Toggle | Distress Safeguard |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Traditional Paper / Notes App | Manual | No | Device-dependent | N/A | No |
| Generic Mood Trackers | Limited | Rarely | Varies | No | Rarely |
| Cloud AI Chatbots | Partial | Sometimes | Server-side | Rarely | Varies |
| **Reflectra (Proposed)** | **Yes (EN/HI/Hinglish)** | **Yes (Gemini Live Proxy)** | **Yes (AES-256-GCM)** | **Yes (Consent + Private Mode)** | **Yes (Tele-MANAS 14416)** |

*Table 2.1: Comparative Analysis of Existing Journaling and AI Reflection Approaches*

## 2.9 Identified Research Gap
Existing journaling tools rarely combine (1) native Hindi/English/Hinglish text and live voice journaling, (2) server-side authenticated encryption at rest with instant Private Mode opt-out, and (3) a deterministic pre-AI distress safeguard localized for Indian support resources (Tele-MANAS 14416). Reflectra addresses this gap in an open, verifiable full-stack architecture.

---

# CHAPTER 3: REQUIREMENT ANALYSIS

## 3.1 Existing System
Conventional note-taking apps and basic diary websites store plain text without emotional pattern extraction, structured reflection prompts, or live multilingual speech-to-text.

## 3.2 Limitations of Existing System
- No automated emotion, intensity, or recurring theme extraction across entries.
- Lack of live speech-to-text for Hinglish/Hindi speakers.
- Weak or opaque privacy disclosures regarding third-party cloud AI APIs.
- Absence of deterministic crisis screening prior to automated responses.

## 3.3 Proposed System
Reflectra provides a responsive web application backed by a Spring Boot REST + WebSocket API and PostgreSQL database. Users can write or speak entries, review and edit voice transcripts before saving, view Recharts mood analytics, download weekly PDF reports, export JSON archives, and permanently delete their accounts.

## 3.4 Functional Requirements

| ID | Requirement | Description |
| :--- | :--- | :--- |
| **FR-01** | User Authentication | Register, login, logout using email/password with BCrypt and JWT. |
| **FR-02** | Privacy Onboarding & Consent | Explicit opt-in for Cloud AI text analysis, Cloud Voice transcription, and Private Mode. |
| **FR-03** | Journal CRUD & Filtering | Create, view, edit, delete, search, filter (emotion, tag, date), and sort entries. |
| **FR-04** | AI Emotion Analysis | Asynchronous Gemini Flash analysis returning emotion, intensity (1–5), themes, summary, question, suggestion. |
| **FR-05** | Distress Safeguard | Deterministic check before mood analysis; displays Tele-MANAS (14416) support banner. |
| **FR-06** | Live Voice Journaling | Real-time 16 kHz PCM audio streaming over authenticated WebSocket to Gemini Live; edit before saving. |
| **FR-07** | Dashboard & Analytics | Real DB metrics: average mood, entry counts, 7/30-day trends, emotion donut, mood heatmap. |
| **FR-08** | Weekly Reflections & PDF | Scheduled Sunday (`Asia/Kolkata`) and on-demand reflection generation + PDF download. |
| **FR-09** | Export & Account Deletion | Full JSON data export and password-confirmed permanent account deletion. |

*Table 3.1: Functional Requirements Specification*

## 3.5 Non-Functional Requirements

| ID | Category | Requirement |
| :--- | :--- | :--- |
| **NFR-01** | Security | AES-256-GCM encryption at rest; JWT validation; zero API keys in frontend; zero logging of journal/audio content. |
| **NFR-02** | Privacy | Instant Private Mode blocking all external Gemini requests while preserving typed journaling. |
| **NFR-03** | Usability | Midnight-dark default + light theme, responsive layout, keyboard accessibility, reduced-motion support. |
| **NFR-04** | Reliability | Graceful error states when Gemini API key is missing or unavailable; journal entries always preserved. |
| **NFR-05** | Maintainability | Flyway versioned migrations, modular Spring services, TypeScript strict mode. |

*Table 3.2: Non-Functional Requirements Specification*

## 3.6 Hardware Requirements
- **Development Laptop**: Windows 10/11, 64-bit processor, 16 GB RAM, integrated graphics (no dedicated NVIDIA GPU required because AI runs via Google Gemini cloud APIs).
- **Audio Input**: Standard built-in or external microphone for Live Voice Journaling.

## 3.7 Software Requirements
- **Frontend**: Node.js (v26.14.0 verified), npm (11.21.3), React 18, Vite 6, TypeScript 5.6, Tailwind CSS 3.4.
- **Backend**: Java 21 (OpenJDK 21.0.13.1 verified), Spring Boot 3.5.3, Maven Wrapper (`mvnw`).
- **Database**: PostgreSQL 18.1 (or PostgreSQL 16 via Docker Compose), Flyway 11.
- **Browser**: Modern Chromium-based browser (Chrome/Edge) or Firefox supporting `MediaDevices.getUserMedia` and `WebSocket`.

## 3.8 Feasibility Study
- **Technical Feasibility**: Verified using standard, production-grade Java 21, Spring Boot 3.5.3, React 18, and PostgreSQL 18 without requiring local GPU/ML runtimes.
- **Operational Feasibility**: PowerShell scripts (`start-all.ps1`, `start-backend.ps1`, `start-frontend.ps1`, `stop-all.ps1`) automate local startup, health checks, and shutdown on Windows.
- **Economic Feasibility**: All core frameworks (React, Spring Boot, PostgreSQL, Flyway, OpenPDF) are open-source; Google Gemini Developer API offers a free/low-cost developer tier suitable for academic demonstration.

---

# CHAPTER 4: SYSTEM ANALYSIS AND DESIGN

## 4.1 System Architecture
Reflectra follows a three-tier client–server architecture with an external cloud AI boundary strictly isolated behind the Spring Boot backend.

```mermaid
flowchart LR
    User["User Browser (React + Vite + Tailwind)"] -->|HTTPS / REST + JWT| API["Spring Boot 3.5.3 REST API (:8080)"]
    User -->|WSS /ws/voice-transcription + JWT| WS["GeminiLiveVoiceHandler (WebSocket Proxy)"]
    API -->|JPA + Flyway| DB[("PostgreSQL 18 (reflectra_db)")]
    API -->|Spring AI ChatClient| GeminiText["Google Gemini Flash API"]
    WS -->|BidiGenerateContent WSS| GeminiLive["Google Gemini Live API"]
```
*Figure 4.1: Reflectra High-Level System Architecture*

## 4.2 Frontend Architecture
The React application (`frontend/src/`) organizes state via `ThemeContext` and `AuthContext`, typed HTTP calls in `lib/api.ts`, isolated presentation data in `lib/demoData.ts`, reusable visualizations in `components/MoodCharts.tsx`, and 18 user-facing routes in `App.tsx`.

## 4.3 Backend Architecture
The Spring Boot backend (`backend/src/main/java/com/reflectra/`) is layered into `controller`, `service`, `repository`, `domain`, `security`, `websocket`, `config`, and `dto` packages.

## 4.4 Database Architecture
Flyway (`V1__init_schema.sql`) manages seven relational tables using `UUID` primary keys, `ON DELETE CASCADE` foreign keys, check constraints (`1..5` ratings), and composite indexes (`idx_journal_entries_user_created`, `idx_weekly_reflections_user_week`).

## 4.5 AI Integration Architecture
`GeminiAnalysisService` executes asynchronously (`@Async("reflectraAsyncExecutor")`) after transaction commit (`TransactionSynchronizationManager`) and uses a per-entry lock with `TransactionTemplate` to prevent duplicate `mood_analyses` inserts.

## 4.6 Authentication Architecture
`AuthController` issues signed JWTs (`JwtService`) after BCrypt verification. `JwtAuthenticationFilter` validates `Authorization: Bearer <token>` on each stateless request and populates `AuthUserPrincipal`.

## 4.7 Privacy and Security Architecture
`AesGcmEncryptionService` encrypts journal titles, journal content, AI summaries, reflection questions, suggestions, and weekly reflection overviews with a 12-byte random IV and 128-bit GCM authentication tag before database persistence.

## 4.8 Data Flow
User input flows from React -> REST API -> `DistressSafeguardService` -> Consent/Private Mode gate -> AES-256-GCM encryption -> PostgreSQL, with optional async Gemini analysis updating `mood_analyses`.

## 4.9 Use Case Diagram

```mermaid
flowchart LR
    U(["Authenticated User"])
    U --> UC1["Register / Login"]
    U --> UC2["Configure Privacy & Consent"]
    U --> UC3["Create / Edit / Search Journal"]
    U --> UC4["Stream Live Voice Journal"]
    U --> UC5["View Mood Analytics & Calendar"]
    U --> UC6["Generate & Download Weekly PDF"]
    U --> UC7["Export JSON / Delete Account"]
```
*Figure 4.2: Use Case Diagram for Reflectra*

## 4.10 Activity Diagram

```mermaid
flowchart TD
    A["Save Journal Entry"] --> B["Encrypt & Store in PostgreSQL"]
    B --> C{"Distress Safeguard Match?"}
    C -- Yes --> D["Set DISTRESS_SAFEGUARD & Show Tele-MANAS 14416"]
    C -- No --> E{"Private Mode OFF & Cloud AI Consent ON?"}
    E -- No --> F["Set SKIPPED_PRIVATE_MODE"]
    E -- Yes --> G["Call Gemini Flash API"]
    G -- Valid JSON --> H["Encrypt Insight & Set COMPLETED"]
    G -- Error / Missing Key --> I["Preserve Entry & Set FAILED"]
```
*Figure 4.3: Activity Diagram for Journal Creation, Distress Safeguard, and AI Analysis*

## 4.11 Sequence Diagram (Live Voice Journaling)

```mermaid
sequenceDiagram
    participant B as Browser Mic (16kHz PCM)
    participant S as Spring Boot WS Proxy
    participant G as Gemini Live API
    B->>S: Connect /ws/voice-transcription?token=JWT
    S->>S: Verify JWT, Consent & Private Mode
    S->>G: WSS BidiGenerateContent + setup (inputAudioTranscription)
    G-->>S: setupComplete (binary JSON frame)
    S-->>B: {type: "session_ready"}
    loop While Speaking
        B->>S: {type: "audio", data: base64_pcm}
        S->>G: realtimeInput.mediaChunks
        G-->>S: serverContent.inputTranscription
        S-->>B: {type: "transcript", text, isFinal}
    end
    B->>S: {type: "stop"}
    S->>G: Close upstream WebSocket
```
*Figure 4.4: Sequence Diagram for Live Voice Journaling via Backend WebSocket Proxy*

## 4.12 Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--|| USER_PROFILES : has
    USERS ||--|| USER_CONSENTS : has
    USERS ||--|| USER_SETTINGS : has
    USERS ||--o{ JOURNAL_ENTRIES : writes
    JOURNAL_ENTRIES ||--o| MOOD_ANALYSES : analyzed_by
    USERS ||--o{ WEEKLY_REFLECTIONS : receives
```
*Figure 4.5: Entity Relationship Diagram (PostgreSQL Schema)*

## 4.13 Deployment Architecture

```mermaid
flowchart LR
    Client["Browser (HTTPS / WSS)"] --> Proxy["Reverse Proxy (Nginx / Caddy)"]
    Proxy --> FE["Static Frontend (Vite dist)"]
    Proxy --> BE["Spring Boot Backend (:8080)"]
    BE --> PG[("Managed PostgreSQL (Private Network)")]
    BE --> Gem["Google Gemini Developer API"]
```
*Figure 4.6: Production Deployment Architecture*

---

# CHAPTER 5: TECHNOLOGY STACK

| Technology | Version | Role in Reflectra | Advantage |
| :--- | :--- | :--- | :--- |
| **React** | 18.3.1 | Component-based SPA UI | Mature ecosystem and reactive state management |
| **Vite** | 6.0.7 | Dev server & production bundler | Fast HMR and proxy for `/api` and `/ws` |
| **TypeScript** | 5.6.3 | Static type checking | Catches API/DTO mismatches at compile time |
| **Tailwind CSS** | 3.4.17 | Utility-first dark/light styling | Consistent design tokens and responsive layouts |
| **React Router** | 6.28.1 | Client-side routing | Clean separation of 18 protected & public routes |
| **Axios** | 1.7.9 | HTTP client with JWT interceptor | Centralized auth header injection and 401 handling |
| **Recharts** | 2.15.0 | Mood trend & emotion donut charts | Responsive SVG visualizations with tooltips |
| **Lucide React** | 0.469.0 | Crisp UI iconography | Lightweight tree-shakeable icons |
| **Framer Motion** | 11.15.0 | Subtle page & card transitions | Smooth, reduced-motion-friendly animations |
| **React Hook Form + Zod** | 7.54 / 3.24 | Form state & schema validation | Declarative validation for auth and settings |

*Table 5.1: Frontend Technology Stack*

| Technology | Version | Role in Reflectra | Advantage |
| :--- | :--- | :--- | :--- |
| **Java** | 21 LTS | Primary backend language | Records, pattern matching, `java.net.http.WebSocket` |
| **Spring Boot** | 3.5.3 | Web, security, async, scheduling | Production-ready auto-configuration |
| **Spring Security + JJWT** | 6.5 / 0.12.6 | Stateless JWT auth & BCrypt | Strong access control and password hashing |
| **Spring Data JPA** | 3.5.3 | ORM & repository layer | Clean ownership-scoped queries |
| **Spring AI (Google GenAI)** | 1.1.2 | `ChatClient` for Gemini Flash | Standardized server-side Gemini invocation |
| **PostgreSQL + Flyway** | 18.1 / 11.7 | Relational storage & migrations | ACID transactions and reproducible schemas |
| **OpenPDF** | 2.0.3 | Weekly reflection PDF generation | Pure-Java PDF export without headless browser |
| **Google Gemini API** | Cloud | `gemini-2.5-flash` & `gemini-3.5-transcribe-live` | Zero local GPU/Python/Whisper requirement |

*Table 5.2: Backend, Database, and AI Technology Stack*

---

# CHAPTER 6: SYSTEM IMPLEMENTATION

## 6.1 Frontend Implementation
The frontend is structured in `frontend/src/` using Tailwind CSS utility tokens (`midnight` palette, glass cards, `prefers-reduced-motion` support) and a custom SVG lotus logo (`ReflectraLogo.tsx`). `ThemeContext` defaults to `dark` mode and synchronizes with `UserSettings`, while `AuthContext` manages JWT persistence and an isolated `demoMode` flag.

## 6.2 Backend Implementation
The Spring Boot entry point (`ReflectraApplication.java`) enables `@EnableAsync` and `@EnableScheduling`. Configuration properties are bound via `ReflectraProperties` from `application.yml` and `.env` (`spring.config.import`).

## 6.3 Database Implementation
`V1__init_schema.sql` creates `users`, `user_profiles`, `user_consents`, `user_settings`, `journal_entries`, `mood_analyses`, and `weekly_reflections` with UUID primary keys and cascading foreign keys.

## 6.4 User Registration and Login
`AuthController` exposes `POST /api/auth/register` and `POST /api/auth/login`. `AuthService` hashes passwords with `BCryptPasswordEncoder(12)`, initializes default profile/consent/settings rows in a `@Transactional` block, and returns a signed JWT (`JwtService`).

## 6.5 Journal Entry Management
`JournalController` and `JournalService` implement full CRUD (`POST/GET/PUT/DELETE /api/entries`), search across decrypted titles and content, filtering by emotion, tag, and date range, newest/oldest sorting, and pagination. Every query filters by `principal.userId()` via `findByIdAndUserId`.

## 6.6 Gemini API Integration
`GeminiAnalysisService` uses Spring AI’s `ChatClient` configured with `GEMINI_API_KEY` and `GEMINI_TEXT_MODEL` (default `gemini-2.5-flash`) exclusively on the backend.

## 6.7 Emotion Analysis Workflow
When a non-draft entry is saved, `JournalService` schedules `analyzeEntryAsync` after transaction commit. `GeminiAnalysisService` first runs `DistressSafeguardService`; if no crisis indicator is found and Private Mode is off with `cloudAiConsent == true`, it requests structured JSON (`primaryEmotion`, `intensity`, `themes`, `summary`, `reflectionQuestion`, `suggestion`), validates bounds (`1..5`), encrypts text fields, and stores `COMPLETED` status.

## 6.8 Dashboard and Data Visualization
`DashboardController` (`/api/dashboard/summary`, `/mood-trends`, `/themes`) aggregates real PostgreSQL records. `DashboardPage.tsx` and `AnalyticsPage.tsx` render Recharts `AreaChart` (7/30-day mood trajectory) and `PieChart` (emotion breakdown) with empty states for new users.

## 6.9 Mood Calendar
`MoodCalendarPage.tsx` and `MoodHeatmap` in `MoodCharts.tsx` map 30-day average mood scores into color-coded daily cells alongside per-day entry summaries.

## 6.10 Voice Journaling
`VoiceJournalPage.tsx` captures microphone audio via `MediaDevices.getUserMedia`, downsamples to 16 kHz mono 16-bit PCM, and streams Base64 chunks over `/ws/voice-transcription?token=JWT` after receiving `session_ready`. `GeminiLiveVoiceHandler.java` verifies JWT, Private Mode, and `voiceTranscriptionConsent`, opens an upstream `BidiGenerateContent` WebSocket to Gemini Live (`gemini-3.5-transcribe-live`) with `inputAudioTranscription: {}`, decodes binary UTF-8 JSON frames, and forwards incremental transcripts. Users review and edit transcripts before saving.

## 6.11 Weekly Reflection
`WeeklyReflectionService` schedules Sunday generation at 20:00 `Asia/Kolkata` (`@Scheduled(cron = "0 0 20 * * SUN", zone = "Asia/Kolkata")`) and supports on-demand generation (`POST /api/reflections/weekly/generate`) with duplicate prevention (`uq_weekly_reflection_user_week`). `GET /api/reflections/weekly/{id}/pdf` renders a PDF report using OpenPDF 2.0.3.

## 6.12 Privacy Controls
`PrivacyOnboardingPage.tsx` and `PrivacyControlsPage.tsx` allow users to grant or revoke `cloudAiConsent` and `voiceTranscriptionConsent` or enable `privateMode`, which immediately blocks all external Gemini text and voice calls.

## 6.13 Data Export
`ExportController` (`GET /api/export/json`) and `ExportService` assemble a JSON archive containing user profile, consents, settings, decrypted journal entries, analyses, and weekly reflections.

## 6.14 Error Handling
`GlobalExceptionHandler` (`@RestControllerAdvice`) returns uniform `ApiError` JSON payloads for validation errors (`400`), `ResponseStatusException`, and unexpected server errors (`500`) without leaking stack traces or secrets.

## 6.15 Security Implementation
`SecurityConfig` enforces stateless sessions, CORS restricted to `CORS_ALLOWED_ORIGINS`, and JWT authentication on all `/api/**` routes except `/api/auth/**` and `/actuator/health`. `AesGcmEncryptionService` applies AES-256-GCM with a random 12-byte IV per encrypted field.

---

# CHAPTER 7: TESTING AND VALIDATION

## 7.1 Testing Objectives
Verify authentication, cross-user isolation, AES-256-GCM encryption at rest, Private Mode enforcement, Distress Safeguard accuracy, JSON export, account deletion, Flyway schema migration, and frontend production compilation.

## 7.2–7.9 Executed Test Coverage
- **Backend Integration Suite (`ReflectraIntegrationTest`)**: Executed via `.\mvnw.cmd test` against Spring Boot Test + MockMvc + H2 (`MODE=PostgreSQL`), verifying `fullUserLifecycleOwnershipEncryptionExportAndDeletion` and `distressSafeguardDoesNotOverTriggerOnOrdinarySadness`.
- **Database Migration**: Verified live startup against PostgreSQL 18.1 (`reflectra_db`) with Flyway applying `V1__init_schema.sql`.
- **Frontend Build**: Verified `tsc -b && vite build` (`0` TypeScript errors, production bundle generated).
- **Live Gemini AI & Voice**: Integration with live Gemini `gemini-2.5-flash` and `gemini-3.5-transcribe-live` was tested with missing-key/handshake checks; full live-audio transcription remains **PENDING** final microphone re-test after the binary-frame & `inputAudioTranscription` update.

## 7.10 Performance Testing
Formal load and latency benchmarking (e.g., JMeter/k6) was **NOT TESTED** in this academic phase.

## 7.11 Test Results

| Test Case ID | Test Scenario | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :---: |
| **TC-01** | User Registration (`POST /api/auth/register`) | HTTP 201 + JWT | HTTP 201 + JWT | **PASS** |
| **TC-02** | Cross-User Ownership Isolation | HTTP 404 for User B | HTTP 404 | **PASS** |
| **TC-03** | AES-256-GCM Encryption at Rest | Ciphertext stored in DB | Plaintext absent in DB | **PASS** |
| **TC-04** | Private Mode Blocking AI | `SKIPPED_PRIVATE_MODE` | `SKIPPED_PRIVATE_MODE` | **PASS** |
| **TC-05** | Distress Safeguard Trigger | `DISTRESS_SAFEGUARD` + `14416` | `DISTRESS_SAFEGUARD` | **PASS** |
| **TC-06** | Distress Safeguard Specificity | Ordinary sadness = `false` | Asserted `false` / `true` | **PASS** |
| **TC-07** | JSON Export (`GET /api/export/json`) | HTTP 200 + 2 entries | HTTP 200 + 2 entries | **PASS** |
| **TC-08** | Account Deletion (`DELETE /api/users/me`) | Cascade delete + 403 after | HTTP 200 + 403 after | **PASS** |
| **TC-09** | Frontend Build (`tsc -b && vite build`) | Clean `dist/` build | Built in 5.52s | **PASS** |
| **TC-10** | PostgreSQL 18.1 Flyway Migration | Schema v1 applied | Schema v1 up to date | **PASS** |
| **TC-11** | Live Gemini Flash Text Analysis | Structured JSON stored | Not run in offline test | **NOT TESTED** |
| **TC-12** | Live Voice Transcription Streaming | Live words while speaking | Awaiting re-test post-fix | **PENDING** |
| **TC-13** | Weekly Reflection PDF Download | `application/pdf` stream | Code built; awaiting live run | **NOT TESTED** |

*Table 7.1: Executed and Pending Test Cases*

---

# CHAPTER 8: RESULTS AND DISCUSSION

Reflectra successfully launches on Windows (`http://localhost:5173` frontend, `http://localhost:8080` backend, `localhost:5432` PostgreSQL 18.1) without requiring any local AI server, Python runtime, or GPU. User registration, privacy onboarding, encrypted journal storage, Demo Mode analytics, and backend WebSocket connection establishment were observed during development. Live screenshots for all 14 checklist screens are cataloged in `docs/SCREENSHOT_CHECKLIST.md` for final capture prior to binding.

**Strengths:** Clean separation of concerns, strict user-ownership enforcement, honest privacy disclosures, AES-256-GCM encryption at rest, and deterministic crisis safeguard.  
**Limitations:** Dependence on external Gemini API connectivity/quotas and pending end-to-end live voice transcript verification.

---

# CHAPTER 9: SECURITY, PRIVACY AND ETHICAL CONSIDERATIONS

1. **Authentication & Authorization**: Passwords are hashed with BCrypt (cost 12); stateless JWTs authenticate every protected REST and WebSocket request. User identity is always derived from the verified JWT, never from client-supplied IDs.
2. **Encryption at Rest**: Sensitive journal and reflection fields are encrypted using AES-256-GCM with keys loaded from environment variables. **Reflectra does not claim end-to-end (zero-knowledge) encryption**, because the backend decrypts entries when serving the authenticated user or invoking consented Gemini analysis.
3. **Consent & Private Mode**: Explicit consent is required before sending text or audio to Google Gemini. Enabling Private Mode blocks all external AI calls.
4. **Third-Party Cloud Processing**: Google Gemini API data-use and retention terms apply whenever Cloud AI or Cloud Voice is active. Raw voice audio is streamed in memory and never persisted by Reflectra.
5. **Non-Clinical Disclaimer**: Reflectra is a personal reflection tool, not a medical diagnosis or treatment application. The Distress Safeguard provides non-judgmental support and India’s **Tele-MANAS (14416)** helpline.

---

# CHAPTER 10: LIMITATIONS AND FUTURE SCOPE

**Limitations:** External Gemini API dependency, internet requirement for AI/voice, potential emotion misclassification on nuanced Hinglish idioms, and absence of automated browser E2E tests.  
**Future Scope:** Support for local/on-device WebGPU or quantized SLMs for offline AI analysis, zero-knowledge client-side encryption keys, expanded longitudinal mood correlation studies, and automated Playwright E2E regression tests.

---

# CHAPTER 11: CONCLUSION

Reflectra demonstrates a complete, privacy-preserving full-stack AI journaling platform built with React, TypeScript, Spring Boot 3.5.3, PostgreSQL 18, and Google Gemini APIs. Core security, encryption, ownership isolation, Private Mode, Distress Safeguard, JSON export, and account deletion features were verified through automated integration tests and live PostgreSQL execution, providing a solid foundation for personal emotional reflection.

---

# REFERENCES

[1] J. W. Pennebaker and J. D. Seagal, "Forming a story: The health benefits of narrative," *Journal of Clinical Psychology*, vol. 55, no. 10, pp. 1243–1254, Oct. 1999.  
[2] K. A. Baikie and W. Wilhelm, "Emotional and physical health benefits of expressive writing," *Advances in Psychiatric Treatment*, vol. 11, no. 5, pp. 338–346, Sep. 2005.  
[3] B. Pang and L. Lee, "Opinion mining and sentiment analysis," *Foundations and Trends in Information Retrieval*, vol. 2, no. 1–2, pp. 1–135, 2008.  
[4] S. M. Mohammad and P. D. Turney, "Crowdsourcing a word–emotion association lexicon," *Computational Intelligence*, vol. 29, no. 3, pp. 436–465, Aug. 2013.  
[5] K. K. Fitzpatrick, A. Darcy, and M. Vierhile, "Delivering cognitive behavior therapy to young adults with symptoms of depression and anxiety using a fully automated conversational agent (Woebot)," *JMIR Mental Health*, vol. 4, no. 2, e19, Jun. 2017.  
[6] P. Patwa et al., "SemEval-2020 Task 9: Overview of Sentiment Analysis of Code-Mixed Tweets," in *Proc. 14th Workshop on Semantic Evaluation*, 2020, pp. 774–790.  
[7] A. Radford et al., "Robust speech recognition via large-scale weak supervision," in *Proc. ICML*, PMLR, vol. 202, pp. 28492–28518, 2023.  
[8] Google AI, "Gemini API Documentation — Multimodal Live API," Google for Developers, 2025–2026. Available: https://ai.google.dev/gemini-api/docs/live  
[9] Spring Team, "Spring AI Google GenAI Reference," Broadcom, 2025. Available: https://docs.spring.io/spring-ai/reference/api/chat/google-genai.html  
[10] M. Dworkin, "Recommendation for Block Cipher Modes of Operation: Galois/Counter Mode (GCM)," NIST SP 800-38D, Nov. 2007.  
[11] M. Jones, J. Bradley, and N. Sakimura, "JSON Web Token (JWT)," IETF RFC 7519, May 2015.  
[12] Ministry of Health and Family Welfare, Govt. of India, "Tele-MANAS — 14416 Helpline," 2022–2026. Available: https://telemanas.mohfw.gov.in/

---

# APPENDICES

## Appendix A: Installation Instructions
1. Install Java 21, Node.js 20+, and PostgreSQL 16+ (or Docker Desktop).
2. Create PostgreSQL database `reflectra_db`.
3. Copy `.env.example` to `.env` and populate `GEMINI_API_KEY`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`, and `ENCRYPTION_KEY`.
4. Run `powershell -ExecutionPolicy Bypass -File .\scripts\start-all.ps1` and open `http://localhost:5173`.

## Appendix B: Environment Configuration (`.env.example`)
Includes `AI_PROVIDER=gemini`, `AI_ENABLED=true`, `GEMINI_API_KEY=`, `GEMINI_TEXT_MODEL=gemini-2.5-flash`, `GEMINI_LIVE_TRANSCRIPTION_MODEL=gemini-3.5-transcribe-live`, `DATABASE_URL=jdbc:postgresql://localhost:5432/reflectra_db`, `DB_USERNAME=`, `DB_PASSWORD=`, `JWT_SECRET=`, `ENCRYPTION_KEY=`, `VOICE_TRANSCRIPTION_ENABLED=true`. *(Secrets omitted.)*

## Appendix C: Database Schema
Defined in `V1__init_schema.sql`: `users`, `user_profiles`, `user_consents`, `user_settings`, `journal_entries`, `mood_analyses`, `weekly_reflections`.

## Appendix D: Important API Endpoints
- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`
- Users: `GET/PUT/DELETE /api/users/me`, `PUT /api/users/me/consents`, `PUT /api/users/me/settings`, `PUT /api/users/me/password`
- Journal: `POST/GET /api/entries`, `GET/PUT/DELETE /api/entries/{id}`, `POST /api/entries/{id}/analyze`, `GET /api/entries/{id}/analysis`
- Dashboard: `GET /api/dashboard/summary`, `GET /api/dashboard/mood-trends`, `GET /api/dashboard/themes`
- Reflections & Export: `GET /api/reflections/weekly`, `POST /api/reflections/weekly/generate`, `GET /api/reflections/weekly/{id}/pdf`, `GET /api/export/json`
- WebSocket: `ws://localhost:8080/ws/voice-transcription?token=<JWT>`

## Appendix E: Test Cases
See `docs/TEST_CASES.md` for full input/expected/actual records (`TC-01` through `TC-13`).

## Appendix F: User Interface Screenshots
See `docs/SCREENSHOT_CHECKLIST.md` for the 14-screen capture checklist (`docs/screenshots/01_landing.png` – `14_weekly_reflection.png`).

## Appendix G: User Manual
1. Register at `/register` and complete Privacy & Consent Onboarding (`/onboarding/privacy`).
2. Write typed entries at `/journal/new` or speak live at `/voice-journal` (edit transcript before saving).
3. Track trends on `/dashboard`, `/analytics`, and `/mood-calendar`.
4. Download Sunday reflections at `/weekly-reflection`, export JSON at `/export`, or toggle Private Mode at `/privacy`.

## Appendix H: Glossary
- **AES-256-GCM**: Authenticated symmetric cipher providing confidentiality and integrity.
- **Hinglish**: Conversational code-mixing of Hindi and English.
- **Private Mode**: Setting that halts all external Gemini API calls while keeping local typed journaling active.
- **Tele-MANAS (14416)**: Government of India’s 24/7 free mental health helpline.
