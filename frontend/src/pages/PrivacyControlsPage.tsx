import React, { useState } from 'react';
import { Cloud, Mic, ShieldCheck } from 'lucide-react';
import { Layout } from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { userApi } from '../lib/api';

export const PrivacyControlsPage: React.FC = () => {
  const { consents, settings, demoMode, refreshMe } = useAuth();
  const [cloudAi, setCloudAi] = useState(Boolean(consents?.cloudAiConsent));
  const [voice, setVoice] = useState(Boolean(consents?.voiceTranscriptionConsent));
  const [privateMode, setPrivateMode] = useState(Boolean(settings?.privateMode));
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    if (demoMode) return;
    setSaved(false);
    await userApi.updateSettings({ privateMode });
    await userApi.updateConsents({
      cloudAiConsent: privateMode ? false : cloudAi,
      voiceTranscriptionConsent: privateMode ? false : voice,
      privacyPolicyAccepted: true,
    });
    await refreshMe();
    setSaved(true);
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Privacy Controls</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Manage or revoke Google Gemini cloud AI &amp; voice consent at any time.
          </p>
        </div>

        <div className="glass-card p-6 sm:p-8 space-y-5">
          {saved && (
            <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-500">
              Privacy controls updated. Future cloud AI requests respect these settings immediately.
            </div>
          )}

          <label className="flex items-start gap-3 rounded-xl border border-emerald-400/30 bg-emerald-500/5 p-4 cursor-pointer">
            <input
              type="checkbox"
              checked={privateMode}
              disabled={demoMode}
              onChange={(e) => setPrivateMode(e.target.checked)}
              className="mt-1 h-4 w-4 accent-emerald-500"
            />
            <div>
              <p className="text-sm font-semibold flex items-center gap-1.5 text-emerald-500">
                <ShieldCheck className="h-4 w-4" /> Private Mode
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Blocks all external Gemini journal analysis and cloud voice transcription requests. Typed journaling stays active.
              </p>
            </div>
          </label>

          <label className="flex items-start gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 cursor-pointer">
            <input
              type="checkbox"
              checked={cloudAi && !privateMode}
              disabled={demoMode || privateMode}
              onChange={(e) => setCloudAi(e.target.checked)}
              className="mt-1 h-4 w-4 accent-indigo-500"
            />
            <div>
              <p className="text-sm font-semibold flex items-center gap-1.5">
                <Cloud className="h-4 w-4 text-indigo-400" /> Cloud AI Journal Analysis
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Send journal text to Google Gemini Flash for mood insights and weekly reflections.
              </p>
            </div>
          </label>

          <label className="flex items-start gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 cursor-pointer">
            <input
              type="checkbox"
              checked={voice && !privateMode}
              disabled={demoMode || privateMode}
              onChange={(e) => setVoice(e.target.checked)}
              className="mt-1 h-4 w-4 accent-indigo-500"
            />
            <div>
              <p className="text-sm font-semibold flex items-center gap-1.5">
                <Mic className="h-4 w-4 text-violet-400" /> Cloud Voice Transcription
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Stream live microphone audio to Google Gemini Live API for real-time speech-to-text.
              </p>
            </div>
          </label>

          <button onClick={handleSave} disabled={demoMode} className="btn-primary">
            Save Privacy Settings
          </button>
        </div>
      </div>
    </Layout>
  );
};
