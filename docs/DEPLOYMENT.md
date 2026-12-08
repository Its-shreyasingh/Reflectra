# Reflectra Online Deployment Guide

## 1. Architecture Overview
- **Frontend**: Static React/Vite bundle (`frontend/dist`) hosted on Vercel, Netlify, or Cloudflare Pages.
- **Backend**: Spring Boot 3.5.x JAR (`backend/target/reflectra-backend-1.0.0.jar`) hosted on Render, Railway, Fly.io, or a VPS behind Nginx/Caddy.
- **Database**: Managed PostgreSQL 16+ (Neon, Supabase, RDS, or Railway) with private networking (never expose port 5432 publicly).

## 2. Production Environment Variables
Configure these in your backend secret manager (never in frontend):
- `AI_PROVIDER=gemini`
- `AI_ENABLED=true`
- `GEMINI_API_KEY=<your-google-ai-studio-key>`
- `GEMINI_TEXT_MODEL=gemini-2.5-flash`
- `GEMINI_LIVE_TRANSCRIPTION_MODEL=gemini-3.5-transcribe-live`
- `VOICE_TRANSCRIPTION_ENABLED=true`
- `DATABASE_URL=jdbc:postgresql://<private-host>:5432/reflectra?sslmode=require`
- `DB_USERNAME=<db-user>`
- `DB_PASSWORD=<db-password>`
- `JWT_SECRET=<random-64-char-secret>`
- `ENCRYPTION_KEY=<32-byte-base64-aes256-key>`
- `CORS_ALLOWED_ORIGINS=https://your-reflectra-domain.com`

## 3. HTTPS, CORS & Secure WebSockets (WSS)
When deploying behind Nginx or Caddy:
```nginx
location /api/ {
    proxy_pass http://127.0.0.1:8080;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto https;
}

location /ws/ {
    proxy_pass http://127.0.0.1:8080;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_read_timeout 360s;
}
```

## 4. Database Backups
Enable automated daily snapshots on your managed PostgreSQL provider, or schedule `pg_dump --format=custom` to encrypted object storage. Keep `ENCRYPTION_KEY` backed up separately in a hardware/cloud KMS—without it, encrypted journal entries cannot be decrypted.
