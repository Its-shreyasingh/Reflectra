# Reflectra — Write. Reflect. Grow.

> **A calmer mind. A happier you.**  
> Privacy-Preserving AI Journal for Personal Insight and Emotional Pattern Tracking

Reflectra is a full-stack emotional wellness journaling platform built with **React + TypeScript + Tailwind CSS**, **Spring Boot 3.5.x (Java 21)**, **PostgreSQL + Flyway**, and **Google Gemini Developer API** (including **Gemini Live** real-time voice transcription).

---

## Key Features

- **18 Complete Pages**: Landing, Register, Login, Privacy & Consent Onboarding, Dashboard, My Journal, Create/Edit/View Journal Entry, Live Voice Journal, Weekly Reflection, Analytics, Mood Calendar, Export Data, Profile, Settings, Privacy Controls, and Account Deletion.
- **Live Voice Journaling (`gemini-3.5-transcribe-live`)**: Real-time 16 kHz PCM audio streaming over an authenticated backend WebSocket proxy (`/ws/voice-transcription`). Supports Hindi, English, and Hinglish code-switching. Raw audio is never stored.
- **Cloud AI Analysis (`gemini-2.5-flash`)**: Asynchronous structured JSON insights (primary emotion, intensity 1–5, themes, summary, reflection question, supportive suggestion).
- **Distress Safeguard**: Deterministic safety-first screening runs before normal analysis and surfaces non-judgmental support with India's **Tele-MANAS helpline (14416)**.
- **Privacy & Security**:
  - AES-256-GCM encryption at rest for journal titles, content, AI summaries, and weekly reflections.
  - JWT authentication + BCrypt password hashing + strict user-ownership checks.
  - Explicit consent onboarding & instant **Private Mode** (blocks all external Gemini text and voice calls).
  - JSON full data export, Sunday Weekly Reflections (`Asia/Kolkata`) with PDF download, and permanent account deletion.
- **Demo Mode**: Clearly labelled fictional sample data for presentations without mixing with real user data.

---

## Prerequisites (Windows)

- **Java 21** (Temurin / OpenJDK 21)
- **Node.js 20+** and `npm`
- **PostgreSQL 16+** (local installation or Docker Desktop)
- **Google Gemini API Key** from Google AI Studio (optional for typed journaling / Demo Mode; required for live AI analysis & voice transcription)

No Ollama, Python, faster-whisper, FFmpeg, or CUDA is required.

---

## Quick Start (Windows PowerShell)

1. **Configure environment variables**:
   ```powershell
   Copy-Item .env.example .env
   ```
   Edit `.env` and set your `GEMINI_API_KEY`, `JWT_SECRET`, `ENCRYPTION_KEY`, and PostgreSQL credentials.

2. **Start PostgreSQL** (via Docker Compose or local PostgreSQL on port `5432`):
   ```powershell
   docker compose up -d
   ```

3. **Start everything** (PostgreSQL check + Backend on `8080` + Frontend on `5173`):
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\scripts\start-all.ps1
   ```
   Or start them individually:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\scripts\start-backend.ps1
   powershell -ExecutionPolicy Bypass -File .\scripts\start-frontend.ps1
   ```

4. **Stop services**:
   ```powershell
   powershell -ExecutionPolicy Bypass -File .\scripts\stop-all.ps1
   ```

5. **Open in browser**: `http://localhost:5173`

---

## Running Tests

- **Backend tests**:
  ```powershell
  cd backend
  .\mvnw.cmd test
  ```
- **Frontend type-check & production build**:
  ```powershell
  cd frontend
  npm.cmd run build
  ```

---

## Documentation

- [WebSocket Live Voice Protocol](docs/WEBSOCKET_PROTOCOL.md)
- [Online Deployment Guide](docs/DEPLOYMENT.md)
- [Development Status](DEVELOPMENT_STATUS.md)
