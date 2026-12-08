import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Mic,
  MicOff,
  RotateCcw,
  Save,
  ShieldAlert,
  Square,
  Trash2,
} from 'lucide-react';
import { Layout } from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { entriesApi, getStoredToken, userApi } from '../lib/api';

type RecordingState = 'idle' | 'connecting' | 'recording' | 'review' | 'error';

const MAX_RECORDING_SECONDS = 300;

function floatTo16BitPCM(input: Float32Array): Int16Array {
  const output = new Int16Array(input.length);
  for (let i = 0; i < input.length; i++) {
    const s = Math.max(-1, Math.min(1, input[i]));
    output[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  return output;
}

function downsampleBuffer(buffer: Float32Array, inputRate: number, outputRate: number): Float32Array {
  if (inputRate === outputRate) return buffer;
  const ratio = inputRate / outputRate;
  const newLength = Math.round(buffer.length / ratio);
  const result = new Float32Array(newLength);
  let offsetResult = 0;
  let offsetBuffer = 0;
  while (offsetResult < result.length) {
    const nextOffsetBuffer = Math.round((offsetResult + 1) * ratio);
    let accum = 0;
    let count = 0;
    for (let i = offsetBuffer; i < nextOffsetBuffer && i < buffer.length; i++) {
      accum += buffer[i];
      count++;
    }
    result[offsetResult] = count > 0 ? accum / count : 0;
    offsetResult++;
    offsetBuffer = nextOffsetBuffer;
  }
  return result;
}

function int16ToBase64(pcm: Int16Array): string {
  const bytes = new Uint8Array(pcm.buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export const VoiceJournalPage: React.FC = () => {
  const { consents, settings, demoMode, refreshMe } = useAuth();
  const navigate = useNavigate();

  const [state, setState] = useState<RecordingState>('idle');
  const [finalTranscript, setFinalTranscript] = useState('');
  const [partialTranscript, setPartialTranscript] = useState('');
  const [editableText, setEditableText] = useState('');
  const [title, setTitle] = useState('');
  const [moodRating, setMoodRating] = useState(3);
  const [duration, setDuration] = useState(0);
  const [connectionStatus, setConnectionStatus] = useState('Disconnected');
  const [detectedLanguage, setDetectedLanguage] = useState('Auto (Hindi / English / Hinglish)');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [audioLevel, setAudioLevel] = useState(0);
  const [saving, setSaving] = useState(false);
  const [explicitConsentChecked, setExplicitConsentChecked] = useState(
    Boolean(consents?.voiceTranscriptionConsent)
  );

  const wsRef = useRef<WebSocket | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const finalRef = useRef('');
  const partialRef = useRef('');

  useEffect(() => {
    setExplicitConsentChecked(Boolean(consents?.voiceTranscriptionConsent));
  }, [consents?.voiceTranscriptionConsent]);

  const cleanupMedia = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: 'stop' }));
      wsRef.current.close();
    }
    wsRef.current = null;
    setAudioLevel(0);
  };

  useEffect(() => cleanupMedia, []);

  const stopRecording = () => {
    cleanupMedia();
    const combined = [finalRef.current.trim(), partialRef.current.trim()].filter(Boolean).join(' ');
    setEditableText(combined);
    setPartialTranscript('');
    partialRef.current = '';
    setConnectionStatus('Session closed');
    setState('review');
  };

  const startRecording = async () => {
    if (demoMode) {
      setErrorMsg('Live voice streaming requires a signed-in account and a configured Gemini API key.');
      setState('error');
      return;
    }
    if (settings?.privateMode) {
      setErrorMsg('Cloud voice transcription is unavailable while Private Mode is enabled.');
      setState('error');
      return;
    }
    if (!explicitConsentChecked) {
      setErrorMsg('Please confirm voice transcription consent before starting.');
      return;
    }

    setErrorMsg(null);
    setFinalTranscript('');
    setPartialTranscript('');
    finalRef.current = '';
    partialRef.current = '';
    setDuration(0);
    setState('connecting');
    setConnectionStatus('Connecting to Reflectra Voice Proxy...');

    try {
      if (!consents?.voiceTranscriptionConsent && explicitConsentChecked) {
        await userApi.updateConsents({ voiceTranscriptionConsent: true });
        await refreshMe();
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          channelCount: 1,
        },
      });
      streamRef.current = stream;

      const token = getStoredToken();
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/ws/voice-transcription?token=${encodeURIComponent(token || '')}`;
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      let sessionReady = false;

      ws.onopen = () => {
        setConnectionStatus('Initializing Gemini Live session...');
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          if (msg.type === 'session_ready') {
            sessionReady = true;
            setConnectionStatus('Connected · Listening live');
            setState('recording');
            timerRef.current = window.setInterval(() => {
              setDuration((prev) => {
                if (prev + 1 >= MAX_RECORDING_SECONDS) {
                  stopRecording();
                  return prev;
                }
                return prev + 1;
              });
            }, 1000);
          } else if (msg.type === 'transcript') {
            if (msg.language) setDetectedLanguage(msg.language);
            const incoming = (msg.text || '').trim();
            if (msg.isFinal) {
              const segment = incoming || partialRef.current.trim();
              const nextFinal = [finalRef.current.trim(), segment].filter(Boolean).join(' ');
              finalRef.current = nextFinal;
              partialRef.current = '';
              setFinalTranscript(nextFinal);
              setPartialTranscript('');
            } else if (incoming) {
              const nextPartial = incoming.startsWith(partialRef.current)
                ? incoming
                : [partialRef.current.trim(), incoming].filter(Boolean).join(' ');
              partialRef.current = nextPartial;
              setPartialTranscript(nextPartial);
            }
          } else if (msg.type === 'error') {
            setErrorMsg(msg.message || 'Live transcription error.');
            cleanupMedia();
            setState('error');
          }
        } catch {
          // ignore malformed messages
        }
      };

      ws.onerror = () => {
        setErrorMsg('WebSocket connection error. Please check your network or backend status.');
        cleanupMedia();
        setState('error');
      };

      ws.onclose = () => {
        if (state === 'recording') {
          setConnectionStatus('Disconnected');
        }
      };

      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioCtxRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      const processor = audioCtx.createScriptProcessor(4096, 1, 1);
      processorRef.current = processor;

      processor.onaudioprocess = (e) => {
        const input = e.inputBuffer.getChannelData(0);
        // Compute RMS for visual waveform
        let sum = 0;
        for (let i = 0; i < input.length; i++) sum += input[i] * input[i];
        setAudioLevel(Math.min(1, Math.sqrt(sum / input.length) * 6));

        if (!sessionReady || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;

        const downsampled = downsampleBuffer(input, audioCtx.sampleRate, 16000);
        const pcm16 = floatTo16BitPCM(downsampled);
        const b64 = int16ToBase64(pcm16);
        wsRef.current.send(
          JSON.stringify({
            type: 'audio',
            mimeType: 'audio/pcm;rate=16000',
            data: b64,
          })
        );
      };

      source.connect(processor);
      processor.connect(audioCtx.destination);
    } catch (err: any) {
      cleanupMedia();
      setErrorMsg(
        err?.name === 'NotAllowedError'
          ? 'Microphone permission was denied. Please allow microphone access in your browser.'
          : err?.message || 'Unable to start voice journaling.'
      );
      setState('error');
    }
  };

  const handleSaveEntry = async () => {
    if (!editableText.trim()) {
      setErrorMsg('Transcript is empty. Speak or type something before saving.');
      return;
    }
    setSaving(true);
    setErrorMsg(null);
    try {
      const saved = await entriesApi.create({
        title: title.trim() || `Voice Reflection · ${new Date().toLocaleDateString()}`,
        content: editableText.trim(),
        moodRating,
        tags: ['voice-journal'],
        isDraft: false,
        source: 'VOICE',
      });
      navigate(`/journal/${saved.id}`);
    } catch (err: any) {
      setErrorMsg(err?.response?.data?.message || 'Failed to save voice journal entry.');
    } finally {
      setSaving(false);
    }
  };

  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold">Live Voice Journal</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Speak naturally in Hindi, English, or Hinglish. Your words appear live as you speak.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-indigo-500 dark:text-lavender">
              {detectedLanguage}
            </span>
            <span className="rounded-full border border-slate-200 dark:border-white/10 px-3 py-1 text-slate-500 dark:text-slate-400">
              {connectionStatus}
            </span>
          </div>
        </div>

        {settings?.privateMode && (
          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm text-emerald-700 dark:text-emerald-200">
              <ShieldAlert className="h-5 w-5 shrink-0" />
              <span>
                Cloud voice transcription is unavailable while <strong>Private Mode</strong> is enabled. Typed journaling remains available.
              </span>
            </div>
            <Link to="/privacy" className="btn-secondary text-xs shrink-0">
              Privacy Controls
            </Link>
          </div>
        )}

        {state === 'idle' && (
          <div className="glass-card p-8 sm:p-12 text-center space-y-6">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500/20 to-violet-500/25 border border-indigo-400/30 shadow-glow animate-float">
              <Mic className="h-10 w-10 text-indigo-500 dark:text-lavender" />
            </div>
            <div className="max-w-lg mx-auto space-y-2">
              <h2 className="font-display text-xl font-semibold">Ready when you are</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                When you start speaking, your browser requests microphone permission and streams live
                audio to Google’s Gemini Live API through our secure backend proxy. Raw audio is never saved.
              </p>
            </div>

            <label className="inline-flex items-start gap-2.5 text-left max-w-md mx-auto rounded-xl border border-slate-200 dark:border-white/10 p-3.5 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={explicitConsentChecked}
                onChange={(e) => setExplicitConsentChecked(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-indigo-500"
              />
              <span className="text-slate-600 dark:text-slate-300">
                I consent to streaming live microphone audio to Google’s Gemini API for real-time transcription.
              </span>
            </label>

            <div>
              <button
                onClick={startRecording}
                disabled={Boolean(settings?.privateMode) || !explicitConsentChecked}
                className="btn-primary px-8 py-3.5 text-base"
              >
                <Mic className="h-5 w-5" />
                Start Speaking
              </button>
            </div>
          </div>
        )}

        {(state === 'connecting' || state === 'recording') && (
          <div className="glass-card p-6 sm:p-8 space-y-6 border-indigo-400/30 shadow-glow">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-rose-500 animate-ping" />
                <span className="font-semibold text-sm">
                  {state === 'connecting' ? 'Connecting...' : 'Listening Live'}
                </span>
                <span className="font-mono text-sm text-slate-500 dark:text-slate-400">
                  {formatTime(duration)}
                </span>
              </div>

              <button onClick={stopRecording} className="btn-primary bg-rose-600 hover:bg-rose-500 from-rose-600 to-rose-500">
                <Square className="h-4 w-4" />
                Stop Recording
              </button>
            </div>

            {/* Live Waveform Visualizer */}
            <div className="flex h-16 items-center justify-center gap-1.5 rounded-2xl bg-slate-100/70 dark:bg-[#070B19]/70 px-4">
              {Array.from({ length: 24 }).map((_, i) => {
                const height = Math.max(12, Math.round(audioLevel * 54 * (0.5 + ((i % 5) * 0.15))));
                return (
                  <div
                    key={i}
                    style={{ height: `${height}px` }}
                    className="w-1.5 rounded-full bg-gradient-to-t from-indigo-500 to-violet-400 transition-all duration-75"
                  />
                );
              })}
            </div>

            {/* Live Transcript Panel */}
            <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-[#070B19]/75 p-6 min-h-[200px] space-y-2">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Live Transcript
              </p>
              <p className="text-base leading-relaxed">
                <span className="text-slate-900 dark:text-slate-100">{finalTranscript}</span>
                {partialTranscript && (
                  <span className="text-indigo-500 dark:text-lavender/80 italic">
                    {finalTranscript ? ' ' : ''}
                    {partialTranscript}
                  </span>
                )}
                {!finalTranscript && !partialTranscript && (
                  <span className="text-slate-400">Start speaking — recognized words will appear here...</span>
                )}
                <span className="inline-block ml-1 h-4 w-0.5 bg-violet-400 animate-pulse align-middle" />
              </p>
            </div>
          </div>
        )}

        {state === 'review' && (
          <div className="glass-card p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 text-emerald-500 text-sm font-semibold">
              <CheckCircle2 className="h-5 w-5" />
              Recording stopped — review &amp; edit before saving
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-xs text-rose-400">
                {errorMsg}
              </div>
            )}

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title for this voice reflection..."
              className="input-field font-display text-lg font-semibold"
            />

            <textarea
              value={editableText}
              onChange={(e) => setEditableText(e.target.value)}
              rows={8}
              placeholder="Your transcript appears here. You can make corrections before saving."
              className="input-field text-base leading-relaxed"
            />

            <div className="flex items-center justify-between gap-4">
              <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Mood Rating: <strong className="text-indigo-400">{moodRating}/5</strong>
              </label>
              <input
                type="range"
                min={1}
                max={5}
                value={moodRating}
                onChange={(e) => setMoodRating(Number(e.target.value))}
                className="w-48 accent-indigo-500"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setEditableText('');
                    setState('idle');
                  }}
                  className="btn-secondary text-xs"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Re-record
                </button>
                <button
                  onClick={() => {
                    setEditableText('');
                    setState('idle');
                  }}
                  className="btn-secondary text-xs text-rose-500"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Discard
                </button>
              </div>
              <button onClick={handleSaveEntry} disabled={saving} className="btn-primary">
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Confirm and Save as Journal Entry
              </button>
            </div>
          </div>
        )}

        {state === 'error' && (
          <div className="glass-card p-8 text-center space-y-4 border-rose-400/30">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-400">
              <MicOff className="h-6 w-6" />
            </div>
            <h2 className="font-display text-lg font-semibold flex items-center justify-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-400" />
              Live Voice Transcription Unavailable
            </h2>
            <p className="max-w-md mx-auto text-sm text-slate-600 dark:text-slate-300">{errorMsg}</p>
            <div className="flex justify-center gap-3 pt-2">
              <button onClick={() => setState('idle')} className="btn-primary">
                Retry Voice Journal
              </button>
              <Link to="/journal/new" className="btn-secondary">
                Write Typed Entry Instead
              </Link>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};
