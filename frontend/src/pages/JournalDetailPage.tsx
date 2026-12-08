import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, BrainCircuit, Edit3, RefreshCw, Trash2 } from 'lucide-react';
import { DistressSupportBanner } from '../components/DistressSupportBanner';
import { Layout } from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { entriesApi } from '../lib/api';
import { DEMO_ENTRIES } from '../lib/demoData';
import type { JournalEntry } from '../types';

export const JournalDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { demoMode } = useAuth();
  const [entry, setEntry] = useState<JournalEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [retrying, setRetrying] = useState(false);

  const loadEntry = async () => {
    if (!id) return;
    if (demoMode) {
      setEntry(DEMO_ENTRIES.find((e) => e.id === id) || DEMO_ENTRIES[0]);
      setLoading(false);
      return;
    }
    try {
      const data = await entriesApi.get(id);
      setEntry(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEntry();
  }, [id, demoMode]);

  // Poll briefly while analysis is pending/processing
  useEffect(() => {
    if (demoMode || !entry) return;
    if (entry.analysisStatus !== 'PENDING' && entry.analysisStatus !== 'PROCESSING') return;
    const timer = setInterval(loadEntry, 2500);
    return () => clearInterval(timer);
  }, [entry?.analysisStatus, demoMode]);

  const handleRetryAnalysis = async () => {
    if (!id || demoMode) return;
    setRetrying(true);
    try {
      const updated = await entriesApi.analyze(id);
      setEntry(updated);
    } finally {
      setRetrying(false);
    }
  };

  const handleDelete = async () => {
    if (!id || demoMode) return;
    if (!window.confirm('Delete this journal entry permanently?')) return;
    await entriesApi.delete(id);
    navigate('/journal');
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link to="/journal" className="btn-secondary py-2 px-3 text-xs">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Journal
          </Link>
          {entry && !demoMode && (
            <div className="flex gap-2">
              <Link to={`/journal/${entry.id}/edit`} className="btn-secondary py-2 px-3.5 text-xs">
                <Edit3 className="h-3.5 w-3.5" /> Edit
              </Link>
              <button
                onClick={handleDelete}
                className="btn-secondary py-2 px-3.5 text-xs text-rose-500 hover:bg-rose-500/10"
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </div>
          )}
        </div>

        {loading ? (
          <div className="glass-card h-80 animate-pulse" />
        ) : !entry ? (
          <div className="glass-card p-8 text-center">Entry not found.</div>
        ) : (
          <>
            <article className="glass-card p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  {new Date(entry.createdAt).toLocaleString()} · {entry.source === 'VOICE' ? 'Voice Journal' : 'Typed'}
                </span>
                {entry.moodRating && (
                  <span className="rounded-full bg-indigo-500/15 px-3 py-1 font-medium text-indigo-500 dark:text-lavender">
                    Mood: {entry.moodRating}/5
                  </span>
                )}
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold">{entry.title}</h1>
              <p className="whitespace-pre-wrap text-base leading-relaxed text-slate-700 dark:text-slate-200">
                {entry.content}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {entry.sleepTag && (
                  <span className="rounded-lg bg-slate-100 dark:bg-white/5 px-2.5 py-1 text-xs">
                    Sleep: {entry.sleepTag}
                  </span>
                )}
                {entry.exerciseTag && (
                  <span className="rounded-lg bg-slate-100 dark:bg-white/5 px-2.5 py-1 text-xs">
                    Exercise: {entry.exerciseTag}
                  </span>
                )}
                {entry.tags.map((t) => (
                  <span key={t} className="rounded-lg bg-indigo-500/10 px-2.5 py-1 text-xs text-indigo-500 dark:text-lavender">
                    #{t}
                  </span>
                ))}
              </div>
            </article>

            {/* Distress Safeguard or AI Analysis */}
            {entry.analysisStatus === 'DISTRESS_SAFEGUARD' || entry.analysis?.distressFlagged ? (
              <DistressSupportBanner message={entry.analysis?.distressMessage} />
            ) : (
              <section className="glass-card p-6 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <BrainCircuit className="h-5 w-5 text-violet-400" />
                    <h2 className="font-display text-lg font-semibold">AI Reflection Insight</h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-slate-200 dark:border-white/10 px-3 py-1 text-[11px] font-medium">
                      {entry.analysisStatus.replace(/_/g, ' ')}
                    </span>
                    {!demoMode && (
                      <button
                        onClick={handleRetryAnalysis}
                        disabled={retrying}
                        className="btn-secondary py-1.5 px-3 text-xs"
                      >
                        <RefreshCw className={`h-3.5 w-3.5 ${retrying ? 'animate-spin' : ''}`} />
                        Analyze
                      </button>
                    )}
                  </div>
                </div>

                {entry.analysisStatus === 'SKIPPED_PRIVATE_MODE' && (
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Skipped because Private Mode is enabled or Cloud AI consent is off.
                  </p>
                )}

                {entry.analysisStatus === 'FAILED' && (
                  <p className="text-sm text-rose-500 dark:text-rose-300">
                    {entry.analysis?.errorMessage || 'Gemini analysis could not be completed. Your entry is safely preserved—click Analyze to retry.'}
                  </p>
                )}

                {entry.analysis && entry.analysisStatus === 'COMPLETED' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-3">
                      {entry.analysis.primaryEmotion && (
                        <div className="rounded-xl bg-indigo-500/10 px-4 py-2 text-xs">
                          <span className="text-slate-500 dark:text-slate-400">Primary Emotion: </span>
                          <span className="font-semibold capitalize text-indigo-500 dark:text-lavender">
                            {entry.analysis.primaryEmotion}
                          </span>
                        </div>
                      )}
                      {entry.analysis.intensity && (
                        <div className="rounded-xl bg-violet-500/10 px-4 py-2 text-xs">
                          <span className="text-slate-500 dark:text-slate-400">Intensity: </span>
                          <span className="font-semibold">{entry.analysis.intensity} / 5</span>
                        </div>
                      )}
                    </div>

                    {entry.analysis.summary && (
                      <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                        {entry.analysis.summary}
                      </p>
                    )}

                    {entry.analysis.themes?.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {entry.analysis.themes.map((theme) => (
                          <span
                            key={theme}
                            className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-500 dark:text-lavender"
                          >
                            {theme}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2 pt-1">
                      {entry.analysis.reflectionQuestion && (
                        <div className="rounded-xl border border-slate-200/70 dark:border-white/10 p-4 space-y-1">
                          <p className="text-xs font-semibold text-indigo-500 dark:text-lavender">
                            Gentle Reflection Question
                          </p>
                          <p className="text-sm text-slate-700 dark:text-slate-300">
                            {entry.analysis.reflectionQuestion}
                          </p>
                        </div>
                      )}
                      {entry.analysis.suggestion && (
                        <div className="rounded-xl border border-slate-200/70 dark:border-white/10 p-4 space-y-1">
                          <p className="text-xs font-semibold text-emerald-500 dark:text-emerald-300">
                            Supportive Suggestion
                          </p>
                          <p className="text-sm text-slate-700 dark:text-slate-300">
                            {entry.analysis.suggestion}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </section>
            )}
          </>
        )}
      </div>
    </Layout>
  );
};
