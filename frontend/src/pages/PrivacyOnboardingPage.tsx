import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Cloud, Lock, Mic, ShieldAlert, ShieldCheck } from 'lucide-react';
import { ReflectraLogo } from '../components/ReflectraLogo';
import { userApi } from '../lib/api';
import { useAuth } from '../context/AuthContext';

export const PrivacyOnboardingPage: React.FC = () => {
  const { refreshMe } = useAuth();
  const navigate = useNavigate();
  const [cloudAi, setCloudAi] = useState(true);
  const [voiceConsent, setVoiceConsent] = useState(true);
  const [privateMode, setPrivateMode] = useState(false);
  const [acceptedPolicy, setAcceptedPolicy] = useState(true);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await userApi.updateConsents({
        cloudAiConsent: privateMode ? false : cloudAi,
        voiceTranscriptionConsent: privateMode ? false : voiceConsent,
        privacyPolicyAccepted: acceptedPolicy,
      });
      await userApi.updateSettings({ privateMode });
      await refreshMe();
      navigate('/dashboard');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070B19] px-4 py-10 flex items-center justify-center">
      <div className="max-w-2xl w-full space-y-6">
        <div className="text-center space-y-2">
          <ReflectraLogo size={40} className="justify-center" />
          <h1 className="font-display text-2xl sm:text-3xl font-bold pt-2">
            Your Privacy &amp; Consent Choices
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            We believe in complete honesty about how your journal data is stored and processed.
          </p>
        </div>

        <div className="glass-card p-6 sm:p-8 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 text-xs leading-relaxed">
            <div className="rounded-xl border border-slate-200 dark:border-white/10 p-4 space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-indigo-500 dark:text-lavender">
                <Lock className="h-4 w-4" /> What is stored &amp; encrypted
              </div>
              <p className="text-slate-600 dark:text-slate-300">
                Your journal entries, mood ratings, and AI insights are stored in PostgreSQL with
                AES-256-GCM encryption at rest for journal content. Raw voice audio is never saved.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-white/10 p-4 space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-indigo-500 dark:text-lavender">
                <Cloud className="h-4 w-4" /> Cloud AI Disclosure
              </div>
              <p className="text-slate-600 dark:text-slate-300">
                AI analysis and live voice transcription use Google’s cloud Gemini API—not local
                processing. Reflectra does not claim end-to-end encryption when cloud AI is enabled,
                and Google API data-use &amp; retention terms apply.
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <label className="flex items-start gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 cursor-pointer">
              <input
                type="checkbox"
                checked={cloudAi && !privateMode}
                disabled={privateMode}
                onChange={(e) => setCloudAi(e.target.checked)}
                className="mt-1 h-4 w-4 accent-indigo-500"
              />
              <div>
                <p className="text-sm font-semibold">Cloud AI Journal Analysis</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Allow Reflectra to send journal text to Google Gemini for emotion insights, themes, and Sunday weekly reflections.
                </p>
              </div>
            </label>

            <label className="flex items-start gap-3 rounded-xl border border-slate-200 dark:border-white/10 p-4 cursor-pointer">
              <input
                type="checkbox"
                checked={voiceConsent && !privateMode}
                disabled={privateMode}
                onChange={(e) => setVoiceConsent(e.target.checked)}
                className="mt-1 h-4 w-4 accent-indigo-500"
              />
              <div>
                <p className="text-sm font-semibold flex items-center gap-1.5">
                  <Mic className="h-3.5 w-3.5 text-violet-400" /> Cloud Voice Transcription
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Allow streaming microphone audio to Google Gemini Live API for real-time speech-to-text.
                </p>
              </div>
            </label>

            <label className="flex items-start gap-3 rounded-xl border border-emerald-400/30 bg-emerald-500/5 p-4 cursor-pointer">
              <input
                type="checkbox"
                checked={privateMode}
                onChange={(e) => setPrivateMode(e.target.checked)}
                className="mt-1 h-4 w-4 accent-emerald-500"
              />
              <div>
                <p className="text-sm font-semibold flex items-center gap-1.5 text-emerald-600 dark:text-emerald-300">
                  <ShieldCheck className="h-4 w-4" /> Enable Private Mode (Zero Cloud AI)
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Typed journaling works normally, but all external Gemini text analysis and voice transcription requests are blocked.
                </p>
              </div>
            </label>

            <label className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300 pt-1">
              <input
                type="checkbox"
                checked={acceptedPolicy}
                onChange={(e) => setAcceptedPolicy(e.target.checked)}
                className="h-4 w-4 accent-indigo-500"
              />
              I understand how my data is stored and when Google Gemini receives text or audio.
            </label>
          </div>

          <button
            onClick={handleSave}
            disabled={!acceptedPolicy || saving}
            className="btn-primary w-full py-3"
          >
            {saving ? 'Saving preferences...' : 'Continue to Dashboard'}
          </button>

          <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1.5">
            <ShieldAlert className="h-3.5 w-3.5" />
            You can revoke consent or toggle Private Mode anytime in Privacy Controls.
          </p>
        </div>
      </div>
    </div>
  );
};
