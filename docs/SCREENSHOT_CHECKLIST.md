# Reflectra — Screenshot Checklist

Capture real screenshots from the running application (`http://localhost:5173`) and save them under `docs/screenshots/` before finalizing the printed college report.

| # | Page / Screen | Route | Capture Status | Notes |
| :---: | :--- | :--- | :---: | :--- |
| 1 | **Landing Page** | `/` | Pending capture | Show lotus logo, hero section, tagline, and Live Voice preview card |
| 2 | **Registration Page** | `/register` | Captured earlier | Re-capture clean form without error banner |
| 3 | **Login Page** | `/login` | Pending capture | Show email/password form and Demo Mode button |
| 4 | **Privacy & Consent Onboarding** | `/onboarding/privacy` | Pending capture | Show Cloud AI, Voice, and Private Mode disclosures |
| 5 | **Dashboard** | `/dashboard` | Pending capture | Capture with real entries or Demo Mode charts populated |
| 6 | **Journal List (My Journal)** | `/journal` | Pending capture | Show search bar, emotion/tag filters, and entry cards |
| 7 | **Create / Edit Journal Entry** | `/journal/new` | Pending capture | Show distraction-free editor, mood slider, and wellness tags |
| 8 | **Journal Details** | `/journal/:id` | Pending capture | Show decrypted entry text and metadata tags |
| 9 | **AI Emotion Analysis Result** | `/journal/:id` | Pending capture | Show primary emotion, intensity, themes, summary, and reflection question |
| 10 | **Mood Calendar** | `/mood-calendar` | Pending capture | Show 30-day mood heatmap and daily summary cards |
| 11 | **Analytics** | `/analytics` | Pending capture | Show 7-day / 30-day mood trajectory, donut chart, and recurring themes |
| 12 | **Live Voice Journaling** | `/voice-journal` | Partial capture | Re-capture during active live speech with recognized words visible |
| 13 | **Privacy Settings & Controls** | `/privacy` | Pending capture | Show Private Mode toggle and consent switches |
| 14 | **Weekly Reflection** | `/weekly-reflection` | Pending capture | Show generated weekly summary and Download PDF button |

## Capture Instructions
1. Start PostgreSQL, Backend (`8080`), and Frontend (`5173`) via `.\scripts\start-all.ps1`.
2. Open `http://localhost:5173` in Chrome/Edge at 1440×900 resolution.
3. Capture PNG screenshots (`Win + Shift + S`) and save them as `01_landing.png` through `14_weekly_reflection.png` in `docs/screenshots/`.
4. Insert them into Appendix F of `docs/Reflectra_Project_Report.docx` and re-export PDF.
