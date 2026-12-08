# Reflectra — Implementation Status Matrix

This document records the factual implementation and verification status of every module in **Reflectra** based on source code inspection and executed tests.

| Module / Feature | Implementation Details | Status |
| :--- | :--- | :--- |
| **User Registration & Login** | `AuthController`, `AuthService`, BCrypt (cost 12), `JwtService` (HS384/HS256 via JJWT 0.12.6), `RegisterPage`, `LoginPage` | **Fully implemented and verified** |
| **JWT Authentication & User Ownership** | `JwtAuthenticationFilter`, `SecurityConfig`, `findByIdAndUserId` ownership checks across entries, analyses, reflections, and exports | **Fully implemented and verified** |
| **PostgreSQL Schema & Flyway Migrations** | 7 tables in `V1__init_schema.sql` (`users`, `user_profiles`, `user_consents`, `user_settings`, `journal_entries`, `mood_analyses`, `weekly_reflections`) | **Fully implemented and verified** |
| **AES-256-GCM Encryption at Rest** | `AesGcmEncryptionService` encrypts journal titles, content, AI summaries, reflection questions, suggestions, and weekly overviews with random 12-byte IV | **Fully implemented and verified** |
| **Journal CRUD, Search, Filters & Tags** | `JournalController`, `JournalService`, `JournalListPage`, `JournalEditorPage`, `JournalDetailPage` (search, emotion, tag, date range, sort, pagination) | **Fully implemented and verified** |
| **Privacy Onboarding & Private Mode** | `PrivacyOnboardingPage`, `PrivacyControlsPage`, `UserConsent`, `UserSettings.privateMode` blocking external Gemini calls | **Fully implemented and verified** |
| **Distress Safeguard** | `DistressSafeguardService` deterministic English/Hinglish/Hindi check before AI analysis; displays `DistressSupportBanner` with India Tele-MANAS `14416` | **Fully implemented and verified** |
| **JSON Data Export** | `ExportController`, `ExportService`, `ExportDataPage` exporting decrypted entries, analyses, reflections, settings, and consents | **Fully implemented and verified** |
| **Permanent Account Deletion** | `UserService.deleteAccount`, `AccountDeletionPage` requiring password + `DELETE` confirmation; cascades all user records | **Fully implemented and verified** |
| **Dashboard & Mood Visualizations** | `DashboardController`, `DashboardService`, `DashboardPage`, `AnalyticsPage`, `MoodCalendarPage`, `MoodCharts.tsx` (Recharts) | **Implemented, partially verified** (H2/Demo verified; live multi-entry Postgres analytics pending user data) |
| **Gemini AI Journal Analysis** | `GeminiAnalysisService` using Spring AI `ChatClient` (`gemini-2.5-flash`), async `@Async` + `TransactionTemplate`, structured JSON validation | **Implemented but not fully tested** (tested fallback when key is missing; live Gemini API call pending active key test) |
| **Weekly Reflections & PDF Export** | `WeeklyReflectionService` (`Asia/Kolkata` Sunday `@Scheduled` + on-demand), duplicate prevention, OpenPDF export (`WeeklyReflectionPage`) | **Implemented but not fully tested** (PDF & reflection generation pending live Gemini key test) |
| **Live Voice Journaling (Gemini Live)** | `VoiceJournalPage.tsx` (16 kHz PCM WebSocket streaming) + `GeminiLiveVoiceHandler.java` (`/ws/voice-transcription` -> `BidiGenerateContent` with `gemini-3.5-transcribe-live`, `inputAudioTranscription`, binary frame decoding) | **Implemented, live audio transcription pending verification** |
| **Demo Mode** | `demoData.ts` + `AuthContext.demoMode` with isolated sample entries, trends, and weekly reflection | **Fully implemented and verified** |
| **Frontend Build & Type-Check** | `tsc -b && vite build` across all 18 routes and components | **Fully implemented and verified** |
| **Automated Frontend E2E Tests** | Playwright / Vitest automated browser suite | **Planned but not implemented** |
| **End-to-End Encryption (Zero-Knowledge)** | Client-side key management where server cannot decrypt data | **Planned / Out of Scope** (Server-side AES-256-GCM is implemented instead, as disclosed in Privacy Onboarding) |
