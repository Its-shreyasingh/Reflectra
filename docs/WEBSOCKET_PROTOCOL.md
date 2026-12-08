# Reflectra Live Voice WebSocket Protocol

## Endpoint
`ws://localhost:8080/ws/voice-transcription?token=<JWT>` (or `wss://...` in production)

## Authentication & Privacy Checks
1. Backend validates the `token` query parameter using `JwtService`.
2. Verifies `Private Mode` is `false` for the user.
3. Verifies `voiceTranscriptionConsent` is `true` for the user.
4. Verifies `VOICE_TRANSCRIPTION_ENABLED=true` and `GEMINI_API_KEY` is configured.
5. Opens an upstream WebSocket to Google Gemini Live API (`BidiGenerateContent`) with `models/${GEMINI_LIVE_TRANSCRIPTION_MODEL}` (default `gemini-3.5-transcribe-live`).

## Client -> Server Messages (JSON)
- **Audio Chunk**:
  ```json
  {
    "type": "audio",
    "mimeType": "audio/pcm;rate=16000",
    "data": "<base64-encoded 16-bit little-endian mono PCM>"
  }
  ```
- **Stop Recording**:
  ```json
  {
    "type": "stop"
  }
  ```

## Server -> Client Messages (JSON)
- **Session Ready** (client must wait for this before streaming audio):
  ```json
  { "type": "session_ready" }
  ```
- **Incremental Transcript**:
  ```json
  {
    "type": "transcript",
    "text": "Aaj mera college mein presentation tha",
    "isFinal": false
  }
  ```
- **Error**:
  ```json
  {
    "type": "error",
    "message": "Human-readable error explanation"
  }
  ```
