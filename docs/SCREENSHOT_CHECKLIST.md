# Reflectra — Screenshot Checklist

Capture real screenshots from the running application (`http://localhost:5173`) and save them under `docs/screenshots/` before finalizing the printed college report.

| # | Page / Screen | Route | Capture Status | File |
| :---: | :--- | :--- | :---: | :--- |
| 1 | **Landing Page** | `/` | Captured | `docs/screenshots/01_landing.png` |
| 2 | **Registration Page** | `/register` | Captured | `docs/screenshots/02_register.png` |
| 3 | **Login Page** | `/login` | Captured | `docs/screenshots/03_login.png` |
| 4 | **Dashboard (Demo Mode)** | `/dashboard` | Captured | `docs/screenshots/04_dashboard.png` |
| 5 | **Journal List (My Journal)** | `/journal` | Captured | `docs/screenshots/05_journal_list.png` |
| 6 | **Journal Details & AI Analysis** | `/journal/demo-entry-1` | Captured | `docs/screenshots/06_journal_detail.png` |
| 7 | **Create Journal Entry** | `/journal/new` | Captured | `docs/screenshots/07_journal_new.png` |
| 8 | **Analytics** | `/analytics` | Captured | `docs/screenshots/08_analytics.png` |
| 9 | **Mood Calendar** | `/mood-calendar` | Captured | `docs/screenshots/09_mood_calendar.png` |
| 10 | **Live Voice Journaling** | `/voice-journal` | Captured | `docs/screenshots/10_voice_journal.png` |
| 11 | **Weekly Reflection** | `/weekly-reflection` | Captured | `docs/screenshots/11_weekly_reflection.png` |
| 12 | **Privacy Controls** | `/privacy` | Captured | `docs/screenshots/12_privacy_controls.png` |

## Capture Instructions
1. Start PostgreSQL, Backend (`8080`), and Frontend (`5173`) via `.\scripts\start-all.ps1`.
2. Open `http://localhost:5173` in Chrome/Edge at 1440×900 resolution.
3. Capture PNG screenshots (`Win + Shift + S`) and save them as `01_landing.png` through `14_weekly_reflection.png` in `docs/screenshots/`.
4. Insert them into Appendix F of `docs/Reflectra_Project_Report.docx` and re-export PDF.
