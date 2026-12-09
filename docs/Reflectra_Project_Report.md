# MAJOR PROJECT REPORT

on

**REFLECTRA: A Privacy-Preserving AI Journal for Personal Insight and Emotional Pattern Tracking**

Submitted in partial fulfilment of the requirements for the award of the degree of

**BACHELOR OF TECHNOLOGY**

in

**COMPUTER SCIENCE AND ENGINEERING**

**Submitted By:**  
Shreya Singh (23BCON1424)  
Kavya Sharma (23BCON1383)

**Under the Supervision of:**  
Mr. Abhinav Kumar

Department of Computer Science and Engineering  
JECRC University, Jaipur  
Session: 2025–26

---

## DECLARATION

We, Shreya Singh and Kavya Sharma, certify that the major project work embodied in this report, entitled **"REFLECTRA: A Privacy-Preserving AI Journal for Personal Insight and Emotional Pattern Tracking"**, is our own bona fide work, carried out by us under the supervision of Mr. Abhinav Kumar (Guide) in the Department of Computer Science and Engineering, JECRC University, Jaipur. The work is original and has not been submitted earlier, as a whole or in part, for the award of any degree or diploma at this or any other institution or university in India or abroad. All third-party libraries, models, APIs and publications used in the work have been acknowledged in the text and in the list of references.

- **Date:** `[SUBMISSION DATE]`
- **Place:** Jaipur
- **Signature of Students:** ___________________________  
  Shreya Singh (Reg. No. 23BCON1424)  
  Kavya Sharma (Reg. No. 23BCON1383)
- **Counter Signature:** ___________________________  
  Mr. Abhinav Kumar (Guide)

---

## CERTIFICATE

This is to certify that the Major Project titled **"REFLECTRA: A Privacy-Preserving AI Journal for Personal Insight and Emotional Pattern Tracking"** has been successfully completed by **Shreya Singh (Reg. No. 23BCON1424) and Kavya Sharma (Reg. No. 23BCON1383)** under my supervision during the VII Semester of B.Tech. (CSE), JECRC University, Jaipur, in partial fulfilment of the requirements for the award of the degree of Bachelor of Technology in Computer Science and Engineering.

- **(Project Guide Signature)**  
  Name: Mr. Abhinav Kumar
- **(HOD Signature)**  
  Name: ___________________________  
  Head, Department of CSE
- **(Dean Signature)**  
  Dean, School of Engineering
- **Date:** `[SUBMISSION DATE]`

---

## ACKNOWLEDGEMENT

We express our sincere gratitude to our project guide, **Mr. Abhinav Kumar**, for the direction, patient reviews and candid feedback that shaped this work from the first proposal to the final report. We are thankful to the Head of the Department of Computer Science and Engineering, and to the faculty of the department for providing the academic environment and the facilities needed to complete the project.

We also thank **JECRC University, Jaipur**, for giving undergraduate students the opportunity to take up a substantial engineering project, and our classmates and peers who reviewed the application and provided helpful feedback. This project builds upon open-source software and public documentation; we are grateful to the maintainers and researchers who make such work available. Finally, we thank our families for their constant support and encouragement.

Shreya Singh (23BCON1424)  
Kavya Sharma (23BCON1383)

---

## ABSTRACT

*Personal digital journaling supports emotional awareness and self-reflection, yet conventional note-taking tools offer minimal assistance in recognizing recurring mood patterns, supporting multilingual Hindi–English expression, or giving users transparent control over cloud AI processing. This project presents Reflectra, a full-stack, privacy-preserving AI journaling platform built with React, TypeScript, Tailwind CSS, and Recharts on the front end, and Java 21, Spring Boot 3.5.3, Spring Security, Spring Data JPA, Flyway, and PostgreSQL 18 on the back end. Reflectra integrates Google’s Gemini API (`gemini-2.5-flash` via Spring AI and `gemini-3.5-transcribe-live` via an authenticated backend WebSocket proxy) for structured emotion, intensity, and theme extraction, Sunday weekly reflection PDFs, and real-time voice journaling in English, Hindi, and Hinglish. Sensitive journal entries and AI summaries are encrypted at rest using AES-256-GCM, while an explicit consent onboarding flow and Private Mode allow users to disable all external cloud AI calls. A deterministic Distress Safeguard runs before routine mood analysis and displays India’s Tele-MANAS (14416) helpline when crisis indicators appear. Automated backend integration tests pass and frontend production builds succeed cleanly.*

**Keywords:** AI journaling, emotion analysis, Gemini Live API, AES-256-GCM, privacy by design, Spring Boot, React, Distress Safeguard

---

## LIST OF FIGURES

| Number | Caption |
| :--- | :--- |
| Figure 3.1 | Three-tier architecture and cloud AI boundary of Reflectra |
| Figure 3.2 | Use case diagram |
| Figure 3.3 | Activity diagram of journal saving, Distress Safeguard, and AI analysis |
| Figure 3.4 | Sequence diagram of journal creation and async Gemini analysis |
| Figure 3.5 | Sequence diagram of live voice journaling via backend WebSocket proxy |
| Figure 3.6 | Data flow diagram, Level 0 |
| Figure 3.7 | Data flow diagram, Level 1 |
| Figure 3.8 | Entity–relationship diagram |
| Figure 5.1 | Landing page (Light Mode) |
| Figure 5.2 | Registration page |
| Figure 5.3 | Login page |
| Figure 5.4 | Dashboard (Demo Mode) |
| Figure 5.5 | My Journal list with search and filters |
| Figure 5.6 | Journal detail and AI emotion analysis |
| Figure 5.7 | Create journal entry distraction-free editor |
| Figure 5.8 | Emotional analytics (7/30-day trajectory and distribution) |
| Figure 5.9 | Mood calendar heatmap |
| Figure 5.10 | Live Voice Journal interface |
| Figure 5.11 | Weekly Reflection summary view |
| Figure 5.12 | Privacy Controls and Private Mode toggle |

---

## LIST OF TABLES

| Number | Caption | Chapter |
| :--- | :--- | :--- |
| Table 2.1 | Qualitative comparison of candidate journaling and AI approaches | Chapter 2 |
| Table 2.2 | Technology and cost basis stack | Chapter 2 |
| Table 3.1 | Tables `users`, `user_profiles`, `user_consents`, and `user_settings` | Chapter 3 |
| Table 3.2 | Table `journal_entries` | Chapter 3 |
| Table 3.3 | Tables `mood_analyses` and `weekly_reflections` | Chapter 3 |
| Table 3.4 | REST API and WebSocket endpoints | Chapter 3 |
| Table 3.5 | Privacy and security measures | Chapter 3 |
| Table 4.1 | Frontend tools and technologies | Chapter 4 |
| Table 4.2 | Backend, database, and AI tools and technologies | Chapter 4 |
| Table 4.3 | Hardware and software requirements | Chapter 4 |
| Table 5.1 | Automated back-end test suite summary (`ReflectraIntegrationTest`) | Chapter 5 |
| Table 5.2 | Manual and browser end-to-end test scenarios | Chapter 5 |
| Table 6.1 | Achievements against project objectives | Chapter 6 |

---

## LIST OF ABBREVIATIONS

| Abbreviation | Expansion |
| :--- | :--- |
| **AES-GCM** | Advanced Encryption Standard – Galois/Counter Mode |
| **AI** | Artificial Intelligence |
| **API** | Application Programming Interface |
| **BCrypt** | Blowfish-based Cryptographic Password Hashing |
| **CORS** | Cross-Origin Resource Sharing |
| **CRUD** | Create, Read, Update, Delete |
| **DFD** | Data Flow Diagram |
| **ERD** | Entity–Relationship Diagram |
| **HTTP(S)** | Hypertext Transfer Protocol (Secure) |
| **IST** | Indian Standard Time (`Asia/Kolkata`) |
| **JPA** | Java Persistence API |
| **JSON** | JavaScript Object Notation |
| **JWT** | JSON Web Token |
| **LLM** | Large Language Model |
| **NLP** | Natural Language Processing |
| **ORM** | Object–Relational Mapping |
| **PCM** | Pulse Code Modulation |
| **PDF** | Portable Document Format |
| **PII** | Personally Identifiable Information |
| **REST** | Representational State Transfer |
| **SPA** | Single-Page Application |
| **SQL** | Structured Query Language |
| **STT** | Speech-to-Text |
| **UI** | User Interface |
| **UML** | Unified Modelling Language |
| **UUID** | Universally Unique Identifier |
| **WS / WSS** | WebSocket / WebSocket Secure |

---

# CHAPTER 1: INTRODUCTION

## 1.1 Background of the Study
Expressive writing—recording personal thoughts, daily experiences, and emotional reactions in narrative form—has been extensively studied in clinical and cognitive psychology. Pennebaker and Seagal [1] and Baikie and Wilhelm [2] demonstrated that structured expressive writing over multiple days helps individuals organize fragmented emotional experiences, reduce cognitive load, and gain perspective on recurring stressors. Over the past decade, digital journaling applications on web and mobile platforms have largely superseded physical notebooks by offering full-text search, timestamps, mood check-in scales, and calendar heatmaps.

Simultaneously, advances in Large Language Models (LLMs) and real-time multimodal speech-to-text architectures have transformed how personal software interprets unstructured human language [8], [9]. When integrated responsibly into a personal reflection workflow, cloud-based generative models can identify primary emotions, estimate emotional intensity, group entries into recurring life themes, and generate gentle, non-judgmental reflection questions. Furthermore, streaming speech-to-text models allow users to speak naturally at the end of the day—often in a mixture of Hindi and English (*Hinglish*)—and see their words appear live on screen without the friction of manual typing.

However, personal journals represent one of the most intimate categories of user data. Sending raw journal text or microphone audio to an external cloud AI provider introduces legitimate privacy, consent, and safety concerns. A modern AI journaling platform must therefore combine thoughtful user experience with cryptographic protection at rest, transparent disclosure of cloud processing boundaries, instant opt-out controls, and deterministic crisis safeguards.

## 1.2 Problem Statement
Conventional digital diaries and existing commercial wellness applications leave five significant gaps for students and everyday users:

1. **Passive Text Storage Without Pattern Insight**: Standard note-taking applications and basic diary tools store text chronologically without helping users visualize mood trajectories, identify recurring stressors (such as examinations, sleep deficits, or workload), or synthesize weekly patterns.
2. **Poor Support for Multilingual and Code-Mixed Expression**: Indian users frequently express emotions naturally in English, Hindi, or code-mixed *Hinglish* (e.g., *"Aaj mera college mein presentation tha aur mujhe bahut confidence feel hua"*). Monolingual sentiment tools either misclassify code-mixed phrases or silently translate them, losing personal nuance.
3. **High Friction in Voice Journaling**: Many applications either omit voice input or force users to record an entire audio clip before seeing a transcript, and often rely on heavy local models (such as Whisper/FFmpeg/CUDA) that cannot run comfortably on integrated-graphics student laptops.
4. **Opaque Cloud AI Privacy and Missing Opt-Out Controls**: Commercial AI apps rarely separate encrypted database storage from external AI processing, nor do they provide an explicit per-feature consent workflow and an instant Private Mode that guarantees zero external API calls.
5. **Absence of Pre-AI Distress Safeguards**: Sending every journal entry blindly to a generative model risks generating tone-deaf or overly cheerful suggestions during moments of acute emotional distress. A deterministic, safety-first screening layer is required prior to routine mood analysis.

Reflectra addresses these five gaps through a unified, full-stack, privacy-preserving web platform designed to run smoothly on standard Windows hardware using Google’s cloud Gemini APIs.

## 1.3 Objectives of the Project
The specific engineering and functional objectives of Reflectra are:

1. **Responsive Light/Dark Web Interface**: Design and implement a calm, accessible React 18 + TypeScript + Tailwind CSS interface spanning 18 dedicated pages, including a landing page, authentication, privacy onboarding, dashboard, journal CRUD, live voice journaling, analytics, mood calendar, weekly reflections, data export, and account deletion.
2. **Secure Authentication and Ownership Isolation**: Implement stateless JWT authentication, BCrypt password hashing (cost factor 12), and strict server-side user-ownership verification (`findByIdAndUserId`) so no user can ever access another user’s entries or reports.
3. **Authenticated Encryption at Rest**: Encrypt sensitive journal titles, journal content, AI summaries, reflection questions, suggestions, and weekly overviews at rest in PostgreSQL using `AES-256-GCM` with random 12-byte initialization vectors.
4. **Structured Multilingual Gemini Analysis**: Integrate Google Gemini (`gemini-2.5-flash` via Spring AI) asynchronously after transaction commit to extract structured JSON (`primaryEmotion`, `intensity` 1–5, `themes`, `summary`, `reflectionQuestion`, `suggestion`) across English, Hindi, and Hinglish.
5. **Real-Time Live Voice Journaling**: Build an authenticated backend WebSocket proxy (`/ws/voice-transcription`) streaming 16 kHz mono 16-bit PCM microphone audio to Google’s Gemini Live API (`gemini-3.5-transcribe-live`), displaying incremental partial and finalized words live while never storing raw audio.
6. **Transparent Privacy Controls and Data Portability**: Implement explicit consent onboarding, an instant Private Mode that blocks all external Gemini text and voice calls, Sunday (`Asia/Kolkata`) weekly reflection PDFs via OpenPDF, complete JSON data export, and permanent cascading account deletion.
7. **Deterministic Distress Safeguard**: Execute a conservative keyword/pattern safeguard before routine AI analysis that halts cheerful mood feedback and displays India’s 24/7 **Tele-MANAS (`14416`)** helpline when high-risk indicators appear.
8. **Verification and Reproducible Execution**: Verify core backend security, encryption, privacy, and export workflows with automated integration tests (`ReflectraIntegrationTest`), verify frontend compilation (`tsc -b && vite build`), and provide Windows PowerShell scripts (`start-all.ps1`, `stop-all.ps1`).

## 1.4 Scope of the Project
**In Scope:**
- Complete three-tier web application (`frontend/`, `backend/`, `database/migrations/`, `scripts/`, `docs/`).
- 18 user-facing React routes supporting both Light Mode (default) and Dark Mode, plus an isolated **Demo Mode** with fictional sample entries for safe academic demonstrations.
- PostgreSQL 18 schema managed via Flyway (`V1__init_schema.sql`) across seven normalized tables with UUID primary keys.
- Server-side Gemini API integration (`gemini-2.5-flash` and `gemini-3.5-transcribe-live`) with zero API keys exposed in browser code.
- Automated backend integration testing (H2 in PostgreSQL mode) and real browser verification against local Spring Boot + PostgreSQL.

**Out of Scope:**
- **Clinical Diagnosis or Therapy**: Reflectra is strictly a personal reflection and emotional pattern tracking tool, not a medical device or substitute for qualified mental health care.
- **Zero-Knowledge End-to-End Encryption**: Because the Spring Boot backend decrypts entries to render them to the authenticated user and to invoke consented Gemini analysis, Reflectra implements server-side AES-256-GCM encryption at rest rather than client-held zero-knowledge keys, and discloses this honestly during onboarding.
- **Local/Offline LLM Inference**: By design, all AI and speech recognition run via Google’s cloud Gemini APIs so the platform runs smoothly on 16 GB RAM integrated-graphics laptops without Ollama, Python, Whisper, FFmpeg, or CUDA.

## 1.5 Organisation of the Report
The remainder of this report is organized as follows. **Chapter 2** reviews foundational literature on expressive writing, emotion analysis, code-mixed Hinglish NLP, live speech recognition, and cloud security, followed by a comparative study and feasibility analysis. **Chapter 3** details the system architecture, UML diagrams (Use Case, Activity, Sequence), Data Flow Diagrams (Level 0 and Level 1), Entity–Relationship Diagram, PostgreSQL schema, REST/WebSocket APIs, and privacy architecture. **Chapter 4** documents the technology stack, hardware/software requirements, module descriptions, and core algorithms. **Chapter 5** presents the test plan, executed automated and browser test cases, real Light Mode screenshots, and verification analysis. **Chapter 6** concludes with objective-by-objective achievements, limitations, and future scope, followed by IEEE References and Appendices A–C.

---

# CHAPTER 2: LITERATURE REVIEW

## 2.1 Related Work

### 2.1.1 Expressive Writing and Digital Journaling
Expressive writing research by Pennebaker and Seagal [1] showed that translating emotional experiences into coherent written narratives supports psychological well-being and self-understanding. Baikie and Wilhelm [2] further reviewed clinical and non-clinical studies confirming that brief, repeated writing sessions help users process stressful events. Modern digital journaling platforms build on these findings by adding structured metadata—such as 1–5 mood ratings, sleep and exercise tags, and calendar heatmaps—allowing users to correlate daily habits with emotional shifts over weeks and months.

### 2.1.2 Natural Language Processing and Emotion Classification
Early computational approaches to affective text focused on binary or ternary sentiment polarity (positive, negative, neutral) [3]. Subsequent research by Mohammad and Turney [4] demonstrated the value of multi-dimensional emotion lexicons capturing discrete states such as joy, sadness, fear, anger, trust, and anticipation. Modern transformer-based Large Language Models extend these capabilities further by performing zero-shot structured extraction: given a concise schema prompt, an LLM can output a primary emotion label, a calibrated intensity score (1–5), thematic tags, and an empathetic summary without requiring domain-specific model training [8].

### 2.1.3 Multilingual and Code-Mixed Language Processing
In India, everyday digital communication frequently alternates between Hindi and English within the same sentence (*Hinglish*), written in either Latin script or Devanagari. Patwa et al. [6] (SemEval-2020 Task 9) highlighted that code-mixed text poses severe challenges for traditional bag-of-words or English-only sentiment classifiers because grammatical structure and emotional idioms span both languages. Multilingual foundation models such as Google Gemini preserve code-switched context natively when instructed not to translate Hinglish into English, enabling authentic reflection across languages.

### 2.1.4 Reflective AI Systems and Safety Boundaries
Fitzpatrick et al. [5] evaluated conversational agents in structured cognitive-behavioral check-ins and observed high user engagement when prompts remain concise, supportive, and non-judgmental. At the same time, mental-wellness HCI literature emphasizes that AI systems must never impersonate clinicians or issue medical diagnoses, and must incorporate deterministic crisis escalation pathways whenever self-harm or suicidal ideation appears. In India, the Ministry of Health and Family Welfare operates **Tele-MANAS (`14416`)** [12], a 24/7 free mental health helpline that responsible wellness applications can surface alongside emergency guidance.

### 2.1.5 Real-Time Speech Recognition and Live Streaming
Large-scale weakly supervised speech models such as Whisper [7] proved that end-to-end neural architectures can handle diverse accents and background noise. However, running local speech models on CPU-only laptops introduces memory pressure and noticeable transcription delay unless the model runs in the cloud. Google’s **Gemini Live API (`BidiGenerateContent`)** [8] provides a stateful bidirectional WebSocket protocol accepting 16 kHz mono 16-bit PCM audio chunks and returning incremental `inputTranscription` events in near real time across 85+ languages, including Hindi–English code-switching.

### 2.1.6 Privacy, Encryption at Rest, and Stateless Authorization
Protecting sensitive personal journals requires defense in depth. NIST Special Publication 800-38D [10] standardizes Galois/Counter Mode (`AES-GCM`), an authenticated encryption mode that guarantees both confidentiality and integrity of stored ciphertext using a unique initialization vector per record. For stateless web APIs, RFC 7519 JSON Web Tokens (JWT) [11] paired with adaptive BCrypt password hashing ensure that user identity is cryptographically verified on every HTTP and WebSocket request without server-side session state.

## 2.2 Comparative Study
Table 2.1 contrasts Reflectra against traditional paper/note-taking tools, generic mood trackers, and standard cloud AI chatbots across five key criteria.

| Approach / System | Multilingual (EN / HI / Hinglish) | Live Voice Streaming | Encryption at Rest | Explicit Private Mode | Distress Safeguard |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Paper / Generic Notes App | Manual | No | Device-dependent | N/A (Local only) | No |
| Generic Mood Tracker | Limited tags | Rarely | Varies by vendor | No | Rarely |
| Cloud AI Chatbots | Partial | Sometimes | Server-side | Rarely | Varies |
| **Reflectra (Proposed)** | **Yes (Native EN/HI/Hinglish)** | **Yes (Gemini Live Proxy)** | **Yes (AES-256-GCM)** | **Yes (Instant Opt-Out)** | **Yes (Tele-MANAS 14416)** |

*Table 2.1: Qualitative comparison of candidate journaling and AI approaches*

As Table 2.1 illustrates, Reflectra occupies a distinct middle ground: it delivers modern cloud AI emotional insights and real-time voice transcription while preserving explicit user consent, server-side AES-256-GCM encryption at rest, and an instant Private Mode escape hatch.

## 2.3 Feasibility Study

### 2.3.1 Technical Feasibility
Every layer of Reflectra is built on mature, industry-standard technologies:
- **Frontend**: React 18, TypeScript 5.6, Vite 6, Tailwind CSS 3.4, and Recharts 2.15 provide fast development, strict compile-time type safety, and responsive SVG charting.
- **Backend**: Java 21 LTS and Spring Boot 3.5.3 offer native `java.net.http.WebSocket` support, `@Async` background execution, `@Scheduled` cron jobs, and Spring AI (`1.1.2`) integration with Google GenAI [9].
- **Database**: PostgreSQL 18.1 with Flyway 11.7.2 ensures ACID transactions and reproducible schema migrations.
Because all AI inference runs via Google Gemini APIs, the platform requires zero local GPU or Python runtime on a 16 GB RAM Windows laptop.

### 2.3.2 Economic Feasibility

| Component | Technology | Cost Basis |
| :--- | :--- | :--- |
| Frontend & UI | React 18, Vite, Tailwind CSS, Recharts | Open-source (MIT) |
| Backend & PDF | Java 21, Spring Boot 3.5.3, Spring AI, OpenPDF | Open-source (Apache 2.0 / LGPL) |
| Database & Migrations | PostgreSQL 18.1, Flyway 11.7.2 | Open-source |
| AI & Live Voice | Google Gemini API (`gemini-2.5-flash`, `gemini-3.5-transcribe-live`) | Developer free / pay-as-you-go tier |

*Table 2.2: Technology and cost basis stack*

All development tools and runtime frameworks are open-source and free for academic use, keeping total software licensing cost at zero.

### 2.3.3 Operational Feasibility
Reflectra requires only a modern web browser (Chrome or Edge) with microphone access for voice journaling, plus a standard local PostgreSQL instance (or Docker Compose). Four Windows PowerShell scripts (`start-all.ps1`, `start-backend.ps1`, `start-frontend.ps1`, `stop-all.ps1`) automate startup, `.env` loading, and health checks on ports `5173`, `8080`, and `5432`.

---

# CHAPTER 3: SYSTEM DESIGN

## 3.1 System Architecture
Reflectra adopts a clean three-tier architecture (Figure 3.1) in which the React presentation tier communicates exclusively with the Spring Boot application tier over REST (`/api/**`) and WebSocket (`/ws/voice-transcription`). External calls to Google Gemini APIs are strictly confined to the backend so that `GEMINI_API_KEY` is never exposed to the browser.

![Figure 3.1: Three-tier architecture and cloud AI boundary of Reflectra](diagrams/fig3_1_architecture.png)

*Figure 3.1: Three-tier architecture and cloud AI boundary of Reflectra*

- **Tier 1 (Browser / React 18 SPA)**: Manages Light/Dark theme state (`ThemeContext`), JWT and Demo Mode state (`AuthContext`), 18 routed pages, Recharts visualizations, and 16 kHz mono PCM microphone capture.
- **Tier 2 (Spring Boot 3.5.3 Backend)**: Enforces stateless JWT security (`JwtAuthenticationFilter`), encrypts/decrypts sensitive fields (`AesGcmEncryptionService`), executes `DistressSafeguardService` prior to AI calls, proxies live audio to Gemini Live (`GeminiLiveVoiceHandler`), and generates Sunday weekly PDFs (`WeeklyReflectionService`).
- **Tier 3 (PostgreSQL 18 Database & External Gemini Cloud)**: Stores encrypted user journals, analyses, and weekly reflections in `reflectra_db`, while invoking Google Gemini Flash and Gemini Live only when Private Mode is off and user consent is active.

## 3.2 UML Diagrams

### 3.2.1 Use Case Diagram
Figure 3.2 illustrates the interactions between the primary **Reflectra User** actor and the secondary **Google Gemini** cloud actor across eight core use cases.

![Figure 3.2: Use case diagram](diagrams/fig3_2_usecase.png)

*Figure 3.2: Use case diagram*

### 3.2.2 Activity Diagram
Figure 3.3 traces the complete lifecycle of saving a journal entry, from AES-256-GCM encryption and PostgreSQL persistence through deterministic Distress Safeguard evaluation and consent-gated Gemini Flash analysis.

![Figure 3.3: Activity diagram of journal saving, Distress Safeguard, and AI analysis](diagrams/fig3_3_activity.png)

*Figure 3.3: Activity diagram of journal saving, Distress Safeguard, and AI analysis*

### 3.2.3 Sequence Diagrams
Figures 3.4 and 3.5 detail the runtime message flow for (a) typed journal creation with post-commit asynchronous AI analysis, and (b) real-time live voice journaling through the authenticated WebSocket proxy.

![Figure 3.4: Sequence diagram of journal creation and async Gemini analysis](diagrams/fig3_4_sequence_journal.png)

*Figure 3.4: Sequence diagram of journal creation and async Gemini analysis*

![Figure 3.5: Sequence diagram of live voice journaling via backend WebSocket proxy](diagrams/fig3_5_sequence_voice.png)

*Figure 3.5: Sequence diagram of live voice journaling via backend WebSocket proxy*

## 3.3 Data Flow Diagrams
Figure 3.6 (Level 0 Context Diagram) defines the system boundary between the User, Reflectra Platform, and Google Gemini APIs. Figure 3.7 (Level 1 DFD) decomposes the platform into five core processes interacting with data store `D1 (reflectra_db)` and external Gemini services.

![Figure 3.6: Data flow diagram, Level 0](diagrams/fig3_6_dfd0.png)

*Figure 3.6: Data flow diagram, Level 0*

![Figure 3.7: Data flow diagram, Level 1](diagrams/fig3_7_dfd1.png)

*Figure 3.7: Data flow diagram, Level 1*

## 3.4 ER Diagram
Figure 3.8 depicts the relational Entity–Relationship model managed by Flyway migration `V1__init_schema.sql`. Every user owns one profile, one consent record, one settings record, zero-to-many journal entries (each linked 1:1 to a mood analysis), and zero-to-many weekly reflections.

![Figure 3.8: Entity–relationship diagram](diagrams/fig3_8_erd.png)

*Figure 3.8: Entity–relationship diagram*

## 3.5 Database Design
The schema is defined in `backend/src/main/resources/db/migration/V1__init_schema.sql` (and mirrored in `database/migrations/V1__init_schema.sql`) using `UUID` primary keys and `ON DELETE CASCADE` foreign keys.

*Table 3.1: Tables users, user_profiles, user_consents, and user_settings*

| Table | Key Columns & Types | Constraints / Purpose |
| :--- | :--- | :--- |
| `users` | `id (UUID PK)`, `email (VARCHAR 255)`, `password_hash (VARCHAR 255)`, `role (VARCHAR 32)`, `created_at`, `updated_at` | `email` UNIQUE; stores BCrypt hash and role (`USER`) |
| `user_profiles` | `id (UUID PK)`, `user_id (UUID FK UNIQUE)`, `full_name (VARCHAR 150)`, `preferred_language`, `timezone`, `bio (TEXT)` | Default language `en-IN`, timezone `Asia/Kolkata` |
| `user_consents` | `id (UUID PK)`, `user_id (UUID FK UNIQUE)`, `cloud_ai_consent (BOOLEAN)`, `voice_transcription_consent (BOOLEAN)`, `privacy_policy_accepted (BOOLEAN)`, `consent_updated_at` | Tracks explicit opt-in/revocation timestamps |
| `user_settings` | `id (UUID PK)`, `user_id (UUID FK UNIQUE)`, `theme (VARCHAR 16)`, `private_mode (BOOLEAN)`, `weekly_reflection_notifications (BOOLEAN)`, `reminder_time` | Default theme `light`, `private_mode` `false` |

*Table 3.2: Table journal_entries*

| Column | Type | Constraint | Description |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | `PK` | Unique entry identifier |
| `user_id` | `UUID` | `FK -> users(id) CASCADE`, Indexed | Owning user (`idx_journal_entries_user_created`) |
| `title_encrypted` | `TEXT` | `NOT NULL` | AES-256-GCM encrypted entry title |
| `content_encrypted` | `TEXT` | `NOT NULL` | AES-256-GCM encrypted journal body |
| `mood_rating` | `INTEGER` | `CHECK (1..5)` | Optional self-reported mood rating |
| `sleep_tag`, `exercise_tag` | `VARCHAR(64)` | Nullable | Optional wellness context tags |
| `tags_json` | `TEXT` | `NOT NULL DEFAULT '[]'` | JSON array of custom tags |
| `is_draft` | `BOOLEAN` | `NOT NULL DEFAULT FALSE` | Draft flag (drafts skip AI analysis) |
| `source` | `VARCHAR(16)` | `NOT NULL DEFAULT 'TYPED'` | `TYPED` or `VOICE` |
| `analysis_status` | `VARCHAR(32)` | `NOT NULL`, Indexed | `PENDING`, `PROCESSING`, `COMPLETED`, `FAILED`, `SKIPPED_PRIVATE_MODE`, `DISTRESS_SAFEGUARD` |
| `created_at`, `updated_at` | `TIMESTAMPTZ` | `NOT NULL` | Audit timestamps |

*Table 3.3: Tables mood_analyses and weekly_reflections*

| Table | Key Columns & Types | Constraints / Purpose |
| :--- | :--- | :--- |
| `mood_analyses` | `id (UUID PK)`, `entry_id (UUID FK UNIQUE)`, `primary_emotion (VARCHAR 64)`, `intensity (INT 1..5)`, `themes_json`, `summary_encrypted`, `reflection_question_encrypted`, `suggestion_encrypted`, `distress_flagged`, `distress_message`, `model_used`, `error_message`, `analyzed_at` | Stores encrypted AI insights or distress safeguard message; indexed on `primary_emotion` |
| `weekly_reflections` | `id (UUID PK)`, `user_id (UUID FK)`, `week_start_date (DATE)`, `week_end_date (DATE)`, `emotional_overview_encrypted`, `common_themes_json`, `positive_patterns_json`, `difficult_moments_json`, `reflection_questions_json`, `supportive_suggestions_json`, `entry_count`, `model_used`, `created_at` | `UNIQUE(user_id, week_start_date)` prevents duplicate weekly reports |

## 3.6 API Design
All REST endpoints live under `/api/**` and return structured JSON (or binary PDF/JSON downloads), while live voice streaming uses WebSocket `/ws/voice-transcription`.

*Table 3.4: REST API and WebSocket endpoints*

| Method | Path | Purpose | Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register account, initialize profile/consent/settings, return JWT | Public |
| `POST` | `/api/auth/login` | Verify BCrypt password and issue JWT | Public |
| `POST` | `/api/auth/logout` | Stateless logout acknowledgement | Public |
| `GET` / `PUT` | `/api/users/me` | Fetch or update authenticated user's profile | JWT |
| `PUT` | `/api/users/me/consents` | Update `cloudAiConsent`, `voiceTranscriptionConsent`, policy acceptance | JWT |
| `PUT` | `/api/users/me/settings` | Update `theme`, `privateMode`, and notification preferences | JWT |
| `PUT` | `/api/users/me/password` | Verify current password and update BCrypt hash | JWT |
| `DELETE` | `/api/users/me` | Verify password + `"DELETE"` confirmation and cascade-delete all user data | JWT |
| `POST` / `GET` | `/api/entries` | Create entry (triggers async AI) or list with search, emotion, tag, date, sort | JWT |
| `GET` / `PUT` / `DELETE` | `/api/entries/{id}` | Read, update, or delete ownership-verified entry | JWT |
| `POST` / `GET` | `/api/entries/{id}/analyze`, `/analysis` | Trigger synchronous retry or fetch `MoodAnalysisDto` | JWT |
| `GET` | `/api/dashboard/summary` | Aggregate mood average, counts, top themes, emotion breakdown, recent entries | JWT |
| `GET` | `/api/dashboard/mood-trends?days=7\|30` | Compute daily mood averages in `Asia/Kolkata` timezone | JWT |
| `GET` | `/api/dashboard/themes` | Return top recurring themes | JWT |
| `GET` / `POST` | `/api/reflections/weekly`, `/generate` | List past weekly reflections or generate current week's reflection | JWT |
| `GET` | `/api/reflections/weekly/{id}/pdf` | Download OpenPDF weekly reflection report | JWT |
| `GET` | `/api/export/json` | Download full decrypted JSON archive of user data | JWT |
| `WSS` | `/ws/voice-transcription?token=<JWT>` | Stream 16 kHz PCM audio chunks to Gemini Live and receive live transcripts | JWT |

## 3.7 Privacy and Security Design

*Table 3.5: Privacy and security measures*

| Security / Privacy Layer | Mechanism Implemented |
| :--- | :--- |
| **Password Hashing** | `BCryptPasswordEncoder(12)` — salted adaptive hashing; plaintext passwords are never stored or logged. |
| **Stateless Authentication** | `JwtService` signs tokens with HMAC-SHA using `JWT_SECRET` (24-hour expiration); `JwtAuthenticationFilter` populates `AuthUserPrincipal`. |
| **Ownership Enforcement** | Every repository lookup scopes by `principal.userId()` (`findByIdAndUserId`); cross-user requests return `404 Not Found`. |
| **Encryption at Rest** | `AesGcmEncryptionService` encrypts journal titles, content, AI summaries, reflection questions, suggestions, and weekly overviews using AES-256-GCM with a fresh 12-byte `SecureRandom` IV per field. |
| **API Key Isolation** | `GEMINI_API_KEY` is loaded from `.env` on the backend only and never bundled into `frontend/`. |
| **Consent & Private Mode** | Both `GeminiAnalysisService` and `GeminiLiveVoiceHandler` verify `privateMode == false` and explicit consent before contacting Google Gemini. |
| **Zero Content Logging** | Journal text, voice audio buffers, passwords, and API keys are never written to application logs. |

---

# CHAPTER 4: IMPLEMENTATION

## 4.1 Tools and Technologies
Reflectra’s dependencies are locked in `frontend/package.json` and `backend/pom.xml`. Tables 4.1 and 4.2 summarize every library and tool used in the implemented application.

*Table 4.1: Frontend tools and technologies*

| Tool / Library | Version | Role in Reflectra |
| :--- | :--- | :--- |
| **React / React DOM** | `18.3.1` | Component-based single-page application across 18 routes |
| **TypeScript** | `5.6.3` | Compile-time type safety for DTOs, API responses, and component props |
| **Vite** | `6.0.7` | Development server (`:5173`) with `/api` and `/ws` proxy and production bundler |
| **Tailwind CSS** | `3.4.17` | Light/Dark design tokens, glass-like cards, and responsive grid layouts |
| **React Router** | `6.28.1` | Client-side routing with `ProtectedRoute` guarding authenticated views |
| **Axios** | `1.7.9` | HTTP client injecting `Authorization: Bearer <JWT>` and handling `401` redirects |
| **Recharts** | `2.15.0` | Interactive 7/30-day `AreaChart` mood trajectories and `PieChart` emotion donuts |
| **Lucide React** | `0.469.0` | Consistent vector iconography across sidebar, editor, and privacy controls |
| **Framer Motion** | `11.15.0` | Smooth hero and card transitions respecting `prefers-reduced-motion` |
| **React Hook Form + Zod** | `7.54.2` / `3.24.1` | Declarative form validation on registration and login screens |

*Table 4.2: Backend, database, and AI tools and technologies*

| Tool / Library | Version | Role in Reflectra |
| :--- | :--- | :--- |
| **Java (Temurin LTS)** | `21.0.13.1` | Backend runtime, Java records (`Dtos.java`), `java.net.http.WebSocket` |
| **Spring Boot** | `3.5.3` | Embedded Tomcat (`:8080`), Web, Security, Data JPA, Validation, Actuator, `@Async`, `@Scheduled` |
| **Spring AI (Google GenAI)** | `1.1.2` | `ChatClient` integration with `gemini-2.5-flash` for text and weekly reflections |
| **JJWT (`io.jsonwebtoken`)** | `0.12.6` | Signed JWT generation and verification |
| **PostgreSQL + Flyway** | `18.1` / `11.7.2` | Relational persistence (`reflectra_db`) and versioned `V1__init_schema.sql` migration |
| **OpenPDF** | `2.0.3` | Pure-Java PDF generation for downloadable weekly reflection reports |
| **Google Gemini Live API** | Cloud | `gemini-3.5-transcribe-live` real-time streaming speech-to-text over `BidiGenerateContent` |

## 4.2 System Requirements

*Table 4.3: Hardware and software requirements*

| Category | Specification |
| :--- | :--- |
| **Development & Target Hardware** | Windows 10/11 64-bit, 16 GB RAM, integrated graphics (no NVIDIA GPU or CUDA required); built-in or USB microphone for Live Voice Journaling |
| **Backend Software** | Java 21 JDK, Maven Wrapper (`mvnw.cmd`), PostgreSQL 16/18 (local or Docker Compose), valid `GEMINI_API_KEY` |
| **Frontend Software** | Node.js 20+ (`v26.14.0` verified), `npm`, modern Chromium/Firefox browser supporting `MediaDevices.getUserMedia` and `WebSocket` |

## 4.3 Modules Description

### 4.3.1 Frontend Modules (`frontend/src/`)
- **Design System & Logo (`index.css`, `ReflectraLogo.tsx`, `ThemeContext.tsx`)**: Defines Light Mode (default) and Midnight Dark Mode utility classes (`glass-card`, `btn-primary`, `input-field`), reduced-motion media queries, a custom SVG lotus emblem, and persistent theme toggling synced to `PUT /api/users/me/settings`.
- **Authentication & Demo Isolation (`AuthContext.tsx`, `lib/demoData.ts`)**: Manages JWT storage (`reflectra_token`), fetches `/api/users/me`, and provides an isolated read-only **Demo Mode** (`DEMO_ENTRIES`, `DEMO_SUMMARY`, `DEMO_TRENDS_7`, `DEMO_WEEKLY_REFLECTION`) that never mixes sample data with database records.
- **18 Application Pages (`pages/`)**:
  1. `LandingPage.tsx` (`/`) — Hero section, Live Voice preview card, feature cards, Demo Mode CTA, and footer.
  2. `RegisterPage.tsx` (`/register`) — Zod-validated registration with language preference (`en-IN`, `hi-IN`, `en-US`).
  3. `LoginPage.tsx` (`/login`) — Zod-validated login plus Demo Mode shortcut.
  4. `PrivacyOnboardingPage.tsx` (`/onboarding/privacy`) — Transparent disclosure of AES-256-GCM storage vs. Google Gemini cloud processing, plus explicit consent checkboxes and Private Mode option.
  5. `DashboardPage.tsx` (`/dashboard`) — Personalized greeting, KPI cards, 7-day trend chart, emotion donut, 30-day mood heatmap, top themes, recent entries, weekly reflection preview, and new-user empty state.
  6. `JournalListPage.tsx` (`/journal`) — Search by title/content, filter by emotion or tag, and sort newest/oldest.
  7. `JournalEditorPage.tsx` (`/journal/new` and `/journal/:id/edit`) — Distraction-free editor with word counter, 1–5 mood slider, sleep/exercise tags, custom tags, draft saving, and voice shortcut.
  8. `JournalDetailPage.tsx` (`/journal/:id`) — Full decrypted entry, metadata tags, `DistressSupportBanner` or AI analysis card with retry button and status polling.
  9. `VoiceJournalPage.tsx` (`/voice-journal`) — Pre-recording consent check, live audio waveform visualizer, duration timer, live finalized/partial transcript panel, post-stop editable review textarea, and explicit *Confirm and Save as Journal Entry* action.
  10. `WeeklyReflectionPage.tsx` (`/weekly-reflection`) — Sunday summaries, on-demand generation, and PDF download.
  11. `AnalyticsPage.tsx` (`/analytics`) — 7-day / 30-day mood trajectory toggle, emotion distribution, and recurring theme bars.
  12. `MoodCalendarPage.tsx` (`/mood-calendar`) — 30-day mood heatmap and daily check-in breakdown.
  13. `ExportDataPage.tsx` (`/export`) — One-click JSON archive download.
  14. `ProfilePage.tsx` (`/profile`) — Edit full name, preferred language, timezone, and personal bio.
  15. `SettingsPage.tsx` (`/settings`) — Theme switcher, Sunday notification toggle, password update, and quick links.
  16. `PrivacyControlsPage.tsx` (`/privacy`) — Toggle Private Mode or grant/revoke Cloud AI and Voice consents.
  17. `AccountDeletionPage.tsx` (`/account/delete`) — Password + `"DELETE"` confirmation for permanent erasure.

### 4.3.2 Backend Modules (`backend/src/main/java/com/reflectra/`)
- **Security & Encryption (`security/`, `config/`)**: `SecurityConfig` configures stateless JWT filtering and CORS; `JwtService` signs/validates tokens; `AesGcmEncryptionService` encrypts/decrypts sensitive text; `GlobalExceptionHandler` normalizes API errors.
- **Auth & User Management (`AuthController`, `UserController`, `AuthService`, `UserService`)**: Handles registration, login, profile updates, consent/settings updates, BCrypt password changes, and cascading deletion of child records (`mood_analyses` -> `journal_entries` -> `weekly_reflections` -> profile/consents/settings -> `users`).
- **Journal & Dashboard (`JournalController`, `DashboardController`, `JournalService`, `DashboardService`)**: Implements ownership-scoped CRUD, in-memory search/filtering over decrypted entries, and real database aggregations for KPIs, 7/30-day trends, and theme frequencies.
- **Safety & AI Analysis (`DistressSafeguardService`, `GeminiAnalysisService`)**: Executes deterministic distress pattern checks before calling Spring AI `ChatClient` (`gemini-2.5-flash`), validates JSON structure, and handles missing/invalid API keys gracefully.
- **Live Voice Proxy (`GeminiLiveVoiceHandler`, `WebSocketConfig`)**: Bridges browser WebSockets at `/ws/voice-transcription` to Google’s `BidiGenerateContent` endpoint.
- **Weekly Reflections & Export (`WeeklyReflectionService`, `ExportService`)**: Runs the Sunday 20:00 `Asia/Kolkata` `@Scheduled` job, prevents duplicate weekly rows, generates OpenPDF documents, and exports full JSON archives.

## 4.4 Algorithms and Core Logic

### 4.4.1 AES-256-GCM Authenticated Encryption at Rest
`AesGcmEncryptionService` derives a 256-bit `SecretKeySpec` from `ENCRYPTION_KEY` (Base64 32-byte key or SHA-256 fallback). For every plaintext string $P$, it generates a fresh 12-byte initialization vector $IV$ via `SecureRandom`, computes $C \| T = \text{AES-GCM}_{K}(IV, P)$ with a 128-bit authentication tag $T$, and stores $\text{Base64}(IV \| C \| T)$. Decryption extracts the leading 12 bytes as $IV$ and verifies $T$ before returning $P$.

### 4.4.2 Deterministic Distress Safeguard
Before any external AI request, `DistressSafeguardService.isDistressDetected(text)` normalizes the text to lowercase and evaluates compiled case-insensitive word-boundary regular expressions covering explicit English and Hinglish self-harm or crisis phrases (e.g., `"kill myself"`, `"end my life"`, `"jeene ka mann nahi"`). Ordinary sadness or academic stress (e.g., `"I felt sad and stressed about my exam today"`) returns `false` so users are not falsely flagged. When matched, the entry is marked `DISTRESS_SAFEGUARD`, routine mood analysis is skipped, and `DistressSupportBanner` displays India’s **Tele-MANAS (`14416`)** helpline.

### 4.4.3 Live Audio Resampling and Gemini Live WebSocket Proxy
In `VoiceJournalPage.tsx`, browser microphone samples from `AudioContext` (typically 44.1 kHz or 48 kHz `Float32Array`) are downsampled to **16,000 Hz** mono via linear-window averaging, quantized to signed 16-bit little-endian PCM (`Int16Array`), and Base64-encoded. Once `GeminiLiveVoiceHandler` verifies JWT, Private Mode, and voice consent, it opens an upstream WebSocket to `BidiGenerateContent`, sends a `setup` frame specifying `models/${GEMINI_LIVE_TRANSCRIPTION_MODEL}`, `responseModalities: ["TEXT"]`, and `inputAudioTranscription: {}`, and waits for `setupComplete` before signalling `session_ready` to the browser. Because Google’s Live API transmits JSON responses in **binary WebSocket frames**, `onBinary` decodes UTF-8 `ByteBuffer` chunks and forwards incremental `inputTranscription` / `outputTranscription` updates to React.

### 4.4.4 Async Concurrency Guard and Sunday Reflection Scheduler
To prevent a race condition between post-save `@Async` analysis and manual `POST /api/entries/{id}/analyze` retries, `JournalService` schedules async execution via `TransactionSynchronizationManager.registerSynchronization(afterCommit)` and `GeminiAnalysisService` acquires a per-entry lock (`ConcurrentHashMap<UUID, Object>`) outside `TransactionTemplate.executeWithoutResult(...)`. Weekly reflections execute every Sunday at `20:00` IST (`cron = "0 0 20 * * SUN", zone = "Asia/Kolkata"`), skipping users in Private Mode or without active Cloud AI consent and enforcing `uq_weekly_reflection_user_week` to prevent duplicates.

---

# CHAPTER 5: TESTING AND RESULTS

## 5.1 Test Plan
Reflectra was evaluated across four verification levels:
1. **Automated Backend Integration Tests**: `ReflectraIntegrationTest` executed via Maven Wrapper (`.\mvnw.cmd test`) using Spring Boot Test, `MockMvc`, and an in-memory H2 database in `MODE=PostgreSQL`.
2. **Frontend Static Type-Check & Production Build**: `tsc -b && vite build` verifying zero TypeScript errors and clean Vite bundling.
3. **Database Migration Verification**: Live startup against PostgreSQL 18.1 (`reflectra_db`) executing Flyway `V1__init_schema.sql`.
4. **End-to-End Browser Verification**: Automated Chrome testing via the browser subagent on `http://localhost:5173` against the running Spring Boot backend (`:8080`) and PostgreSQL (`:5432`).

## 5.2 Test Cases

*Table 5.1: Automated back-end test suite summary (`ReflectraIntegrationTest`)*

| Test Case ID | Scenario | Input | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **TC-01** | User Registration (`POST /api/auth/register`) | Valid `fullName`, unique `email`, 8+ char `password` | HTTP `201 Created`, non-empty JWT | HTTP `201 Created`, JWT returned | **PASS** |
| **TC-02** | Cross-User Ownership Isolation | User B requests User A’s entry UUID | HTTP `404 Not Found` | HTTP `404 Not Found` | **PASS** |
| **TC-03** | AES-256-GCM Encryption at Rest | Hinglish entry containing `"presentation"` | DB `content_encrypted` != plaintext | Plaintext word absent in DB | **PASS** |
| **TC-04** | Private Mode Enforcement | Set `privateMode: true`, call `/analyze` | `analysisStatus = SKIPPED_PRIVATE_MODE` | `SKIPPED_PRIVATE_MODE` | **PASS** |
| **TC-05** | Distress Safeguard Trigger | Entry containing `"want to die and end my life"` | `DISTRESS_SAFEGUARD`, `distressFlagged = true` | `DISTRESS_SAFEGUARD`, `true` | **PASS** |
| **TC-06** | Distress Safeguard Specificity | Ordinary sadness vs. Hinglish crisis phrase | Sadness `false`; Hinglish `true`; `14416` | Asserted `false`, `true`, `14416` | **PASS** |
| **TC-07** | JSON Export (`GET /api/export/json`) | Authenticated User A requests export | HTTP `200 OK`, 2 decrypted entries | HTTP `200 OK`, size `== 2` | **PASS** |
| **TC-08** | Account Deletion (`DELETE /api/users/me`) | Valid password + `"DELETE"` | HTTP `200 OK`; subsequent `/me` fails | HTTP `200 OK`; `/me` -> `403` | **PASS** |

*Table 5.2: Manual and browser end-to-end test scenarios*

| Test Case ID | Scenario | Expected Behaviour | Actual Result | Status |
| :--- | :--- | :--- | :--- | :---: |
| **TC-09** | Frontend Type-Check & Build | `tsc -b && vite build` succeeds | Built cleanly in `5.95s` (`dist/`) | **PASS** |
| **TC-10** | PostgreSQL 18.1 Flyway Migration | `V1__init_schema.sql` validates and applies | Schema v1 up to date | **PASS** |
| **TC-11** | Browser Register, Onboarding, Logout & Login | Full auth flow in Chrome (`:5173` -> `:8080`) | Registered, onboarded, signed out, logged in | **PASS** |
| **TC-12** | Authenticated Light ↔ Dark Theme Toggle | Persists via `PUT /api/users/me/settings` | Immediate switch + `200 OK` persisted | **PASS** |
| **TC-13** | Live Gemini Flash & Live Voice Streaming | Structured JSON & live spoken transcript | Handshake verified; live re-test pending | **PENDING** |

## 5.3 Output Screenshots
Figures 5.1 to 5.12 present real Light Mode screenshots captured from the running Reflectra application at `1440×900` resolution using the browser subagent.

- **Figures 5.1–5.4** show the public Landing Page (with custom lotus logo and Live Voice preview), Registration, Login, and the Demo Mode Dashboard (displaying KPI cards, 7-day mood trend, emotion breakdown donut, and mood calendar heatmap).
- **Figures 5.5–5.8** show the My Journal list with search/filter controls, Journal Detail with structured AI insight, the distraction-free Journal Editor, and the 7/30-day Analytics view.
- **Figures 5.9–5.12** show the 30-day Mood Calendar, the Live Voice Journal interface (consent check and Start Speaking workflow), the Weekly Reflection report view, and Privacy Controls with Private Mode.

![Figure 5.1: Landing page (Light Mode)](screenshots/01_landing.png)
![Figure 5.2: Registration page](screenshots/02_register.png)
![Figure 5.3: Login page](screenshots/03_login.png)
![Figure 5.4: Dashboard (Demo Mode)](screenshots/04_dashboard.png)
![Figure 5.5: My Journal list with search and filters](screenshots/05_journal_list.png)
![Figure 5.6: Journal detail and AI emotion analysis](screenshots/06_journal_detail.png)
![Figure 5.7: Create journal entry distraction-free editor](screenshots/07_journal_new.png)
![Figure 5.8: Emotional analytics](screenshots/08_analytics.png)
![Figure 5.9: Mood calendar heatmap](screenshots/09_mood_calendar.png)
![Figure 5.10: Live Voice Journal interface](screenshots/10_voice_journal.png)
![Figure 5.11: Weekly Reflection summary view](screenshots/11_weekly_reflection.png)
![Figure 5.12: Privacy Controls and Private Mode toggle](screenshots/12_privacy_controls.png)

## 5.4 Performance and Verification Analysis
- **Backend Automated Verification**: Running `.\mvnw.cmd test` executed `2` comprehensive test methods in `ReflectraIntegrationTest` with `0` failures and `0` errors in `12.6s` total Maven runtime.
- **Frontend Build Verification**: Running `npm.cmd run build` (`tsc -b && vite build`) transformed `2,449` modules and produced the production bundle (`dist/index.html`, CSS `39.07 kB`, JS `991.45 kB`) in `5.95s` with `0` TypeScript errors.
- **Theme-Toggle Bug Resolution**: Browser testing uncovered a React hook dependency loop in `ThemeContext.tsx` where unmemoized `setTheme` caused `AuthContext` to re-fetch `/api/users/me` and revert theme toggles. Wrapping `setTheme` and `toggleTheme` in `useCallback` and persisting changes via `PUT /api/users/me/settings` resolved the issue, verified in Chrome (`200 OK`).
- **Benchmarking Scope**: Formal multi-user load testing and public emotion-classification accuracy benchmarking were not executed in this academic phase.

---

# CHAPTER 6: CONCLUSION AND FUTURE WORK

## 6.1 Summary of the Project
Reflectra demonstrates that a full-stack, privacy-preserving AI journaling platform can be built using open-source web frameworks (`React 18`, `TypeScript`, `Spring Boot 3.5.3`, `PostgreSQL 18`, `Flyway`) combined with cloud-based Google Gemini APIs (`gemini-2.5-flash` and `gemini-3.5-transcribe-live`), running comfortably on a standard 16 GB RAM Windows laptop without local GPU or Python dependencies. Sensitive journal text and AI insights are encrypted at rest with `AES-256-GCM`, user identity is enforced strictly from verified JWTs, explicit consent and Private Mode protect cloud boundaries, and a deterministic Distress Safeguard surfaces India’s Tele-MANAS (`14416`) helpline when crisis language is detected.

## 6.2 Achievements Against Objectives

*Table 6.1: Achievements against project objectives*

| Objective | Summary of Objective | Status and Evidence |
| :--- | :--- | :--- |
| **1** | 18-route Light/Dark React + Tailwind UI | **Achieved**: Built cleanly (`tsc -b && vite build`, `5.95s`) and verified across 12+ routes in Chrome. |
| **2** | Stateless JWT auth, BCrypt, ownership checks | **Achieved**: Verified via `ReflectraIntegrationTest` (`TC-01`, `TC-02`) and browser login/register (`TC-11`). |
| **3** | AES-256-GCM encryption at rest | **Achieved**: Verified in DB that `content_encrypted` contains no plaintext (`TC-03`). |
| **4** | Multilingual Gemini Flash structured analysis | **Implemented**: Spring AI `ChatClient` + JSON validation + async lock; live API key test pending (`TC-13`). |
| **5** | Gemini Live WebSocket voice transcription | **Implemented**: `GeminiLiveVoiceHandler` + 16 kHz PCM client; live audio transcript re-test pending (`TC-13`). |
| **6** | Consent, Private Mode, PDF/JSON export, deletion | **Achieved**: Private Mode, JSON export, and cascade account deletion verified (`TC-04`, `TC-07`, `TC-08`). |
| **7** | Deterministic Distress Safeguard (`14416`) | **Achieved**: Verified English & Hinglish triggers and non-over-triggering (`TC-05`, `TC-06`). |

## 6.3 Limitations
1. **External Cloud Dependency**: Emotion analysis, weekly reflections, and live voice transcription require internet access, a valid `GEMINI_API_KEY`, and available Gemini API quota.
2. **Server-Side Encryption Boundary**: Reflectra uses server-side AES-256-GCM encryption at rest rather than client-side zero-knowledge end-to-end encryption, because the backend must decrypt entries to serve the authenticated user and invoke consented Gemini analysis.
3. **Pending Live Voice & PDF Verification**: While the WebSocket proxy, `inputAudioTranscription: {}` setup, and binary frame decoding are implemented and compiled, live microphone transcription and live Sunday PDF download remain to be verified end-to-end with an active Gemini quota.
4. **Heuristic Distress Rules**: The deterministic Distress Safeguard relies on curated English and Hinglish patterns and cannot guarantee 100% recall across all dialects or subtle metaphors.
5. **No Automated Browser E2E Suite**: Frontend tests currently rely on TypeScript compilation and manual/subagent Chrome verification rather than a headless Playwright CI suite.

## 6.4 Future Scope
1. **Offline On-Device AI Option**: Integrate WebGPU or lightweight quantized local models so Private Mode users can still receive basic mood summaries without cloud calls.
2. **Zero-Knowledge Client Encryption**: Allow users who opt out of cloud AI to derive encryption keys solely in the browser via WebCrypto (`PBKDF2` + `AES-GCM`).
3. **Automated E2E & Live Gemini Regression Suite**: Add Playwright browser tests and scheduled integration tests against a dedicated Gemini staging key.
4. **Multilingual Benchmark Evaluation**: Evaluate Hinglish and Hindi emotion accuracy on curated code-mixed datasets (such as SemEval-2020 benchmarks).
5. **Rich Longitudinal Insights**: Add sleep/exercise correlation charts and customizable journaling streaks/reminders.

---

# REFERENCES

[1] J. W. Pennebaker and J. D. Seagal, "Forming a story: The health benefits of narrative," *Journal of Clinical Psychology*, vol. 55, no. 10, pp. 1243–1254, Oct. 1999, doi: 10.1002/(SICI)1097-4679(199910)55:10<1243::AID-JCLP6>3.0.CO;2-N.

[2] K. A. Baikie and K. Wilhelm, "Emotional and physical health benefits of expressive writing," *Advances in Psychiatric Treatment*, vol. 11, no. 5, pp. 338–346, Sep. 2005, doi: 10.1192/apt.11.5.338.

[3] B. Pang and L. Lee, "Opinion mining and sentiment analysis," *Foundations and Trends in Information Retrieval*, vol. 2, no. 1–2, pp. 1–135, 2008, doi: 10.1561/1500000011.

[4] S. M. Mohammad and P. D. Turney, "Crowdsourcing a word–emotion association lexicon," *Computational Intelligence*, vol. 29, no. 3, pp. 436–465, Aug. 2013, doi: 10.1111/j.1467-8640.2012.00460.x.

[5] K. K. Fitzpatrick, A. Darcy, and M. Vierhile, "Delivering cognitive behavior therapy to young adults with symptoms of depression and anxiety using a fully automated conversational agent (Woebot): A randomized controlled trial," *JMIR Mental Health*, vol. 4, no. 2, e19, Jun. 2017, doi: 10.2196/mental.7785.

[6] P. Patwa et al., "SemEval-2020 Task 9: Overview of Sentiment Analysis of Code-Mixed Tweets," in *Proceedings of the Fourteenth Workshop on Semantic Evaluation*, 2020, pp. 774–790, doi: 10.18653/v1/2020.semeval-1.100.

[7] A. Radford, J. W. Kim, T. Xu, G. Brockman, C. McLeavey, and I. Sutskever, "Robust speech recognition via large-scale weak supervision," in *Proceedings of the 40th International Conference on Machine Learning (ICML)*, PMLR, vol. 202, pp. 28492–28518, 2023.

[8] Google AI, "Gemini API Documentation — Multimodal Live API & BidiGenerateContent," Google for Developers, 2025–2026. [Online]. Available: https://ai.google.dev/gemini-api/docs/live

[9] Spring Team, "Spring Boot 3.5 & Spring AI Google GenAI Reference Documentation," Broadcom, 2025. [Online]. Available: https://docs.spring.io/spring-ai/reference/api/chat/google-genai.html

[10] M. Dworkin, "Recommendation for Block Cipher Modes of Operation: Galois/Counter Mode (GCM) and GMAC," National Institute of Standards and Technology (NIST), SP 800-38D, Nov. 2007, doi: 10.6028/NIST.SP.800-38D.

[11] M. Jones, J. Bradley, and N. Sakimura, "JSON Web Token (JWT)," Internet Engineering Task Force (IETF), RFC 7519, May 2015. [Online]. Available: https://datatracker.ietf.org/doc/html/rfc7519

[12] Ministry of Health and Family Welfare, Government of India, "Tele-MANAS (Tele Mental Health Assistance and Networking Across States) — 14416 Helpline," 2022–2026. [Online]. Available: https://telemanas.mohfw.gov.in/

[13] Meta Open Source, "React Documentation," 2024. [Online]. Available: https://react.dev/

[14] PostgreSQL Global Development Group, "PostgreSQL 18 Documentation," 2025. [Online]. Available: https://www.postgresql.org/docs/

[15] Redgate Software, "Flyway Database Migrations Documentation," 2025. [Online]. Available: https://documentation.red-gate.com/fd

---

# APPENDICES

## Appendix A: Installation and Deployment Guide
1. **Prerequisites**: Install Java 21 JDK, Node.js 20+, and PostgreSQL 16/18 (or Docker Desktop).
2. **Database Setup**: Create a PostgreSQL database named `reflectra_db` (or run `docker compose up -d`).
3. **Environment Configuration**: Copy `.env.example` to `.env` and fill in `GEMINI_API_KEY`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`, and `ENCRYPTION_KEY`.
4. **Launch Locally on Windows**:
   - Run `powershell -ExecutionPolicy Bypass -File .\scripts\start-all.ps1` to start PostgreSQL, the Spring Boot backend (`http://localhost:8080`), and the Vite frontend (`http://localhost:5173`).
   - Run `powershell -ExecutionPolicy Bypass -File .\scripts\stop-all.ps1` to stop ports `5173` and `8080`.
5. **Production Deployment**: Serve `frontend/dist/` over HTTPS, run the Spring Boot JAR behind Nginx/Caddy with WebSocket upgrade headers (`Upgrade` / `Connection`) on `/ws/`, and keep PostgreSQL private.

## Appendix B: Environment Configuration and WebSocket Protocol
The `.env.example` template defines `AI_PROVIDER=gemini`, `AI_ENABLED=true`, `GEMINI_API_KEY=`, `GEMINI_TEXT_MODEL=gemini-2.5-flash`, `GEMINI_LIVE_TRANSCRIPTION_MODEL=gemini-3.5-transcribe-live`, `DATABASE_URL=jdbc:postgresql://localhost:5432/reflectra_db`, `DB_USERNAME=`, `DB_PASSWORD=`, `JWT_SECRET=`, `ENCRYPTION_KEY=`, and `VOICE_TRANSCRIPTION_ENABLED=true`. *(Actual secrets are never committed or included in documentation.)*

For Live Voice Journaling, the browser connects to `ws://localhost:8080/ws/voice-transcription?token=<JWT>`, waits for `{"type":"session_ready"}`, streams `{"type":"audio","mimeType":"audio/pcm;rate=16000","data":"<base64>"}`, receives `{"type":"transcript","text":"...","isFinal":boolean}`, and sends `{"type":"stop"}` upon completion.

## Appendix C: User Manual
1. **Onboarding**: Open `http://localhost:5173`, click **Start Journaling** to register at `/register`, and select your Cloud AI, Voice Transcription, and Private Mode preferences on `/onboarding/privacy`.
2. **Typed Journaling**: Click **New Entry** (`/journal/new`), enter a title, write freely in English, Hindi, or Hinglish, adjust the 1–5 mood slider, add optional sleep/exercise/custom tags, and click **Save Entry**.
3. **Live Voice Journaling**: Open **Voice Journal** (`/voice-journal`), confirm voice transcription consent, click **Start Speaking**, watch recognized words appear live, click **Stop Recording**, edit the transcript if needed, and click **Confirm and Save as Journal Entry**.
4. **Analytics & Reflections**: Explore `/dashboard`, `/analytics`, `/mood-calendar`, and `/weekly-reflection` (with PDF download).
5. **Privacy, Export & Deletion**: Toggle Private Mode anytime at `/privacy`, download a full JSON archive at `/export`, or permanently erase your account at `/account/delete`.
