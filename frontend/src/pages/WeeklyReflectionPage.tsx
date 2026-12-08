import React, { useEffect, useState } from 'react';
import { Download, Loader2, Sparkles } from 'lucide-react';
import { Layout } from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { reflectionsApi } from '../lib/api';
import { DEMO_WEEKLY_REFLECTION } from '../lib/demoData';
import type { WeeklyReflection } from '../types';

export const WeeklyReflectionPage: React.FC = () => {
  const { demoMode } = useAuth();
  const [reflections, setReflections] = useState<WeeklyReflection[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (demoMode) {
      setReflections([DEMO_WEEKLY_REFLECTION]);
      setLoading(false);
      return;
    }
    reflectionsApi
      .list()
      .then(setReflections)
      .finally(() => setLoading(false));
  }, [demoMode]);

  const handleGenerate = async () => {
    if (demoMode) return;
    setGenerating(true);
    setError(null);
    try {
      const created = await reflectionsApi.generate();
      setReflections((prev) => [created, ...prev.filter((r) => r.id !== created.id)]);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Could not generate weekly reflection.');
    } finally {
      setGenerating(false);
    }
  };

  const handleDownloadPdf = async (id: string) => {
    if (demoMode) return;
    const blob = await reflectionsApi.downloadPdf(id);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reflectra-weekly-reflection-${id.slice(0, 8)}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold">Weekly Reflection</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Sunday summaries generated in Asia/Kolkata timezone when Cloud AI consent is active.
            </p>
          </div>
          {!demoMode && (
            <button onClick={handleGenerate} disabled={generating} className="btn-primary">
              {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              Generate Current Week
            </button>
          )}
        </div>

        {error && (
          <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-4 text-xs text-rose-400">
            {error}
          </div>
        )}

        {loading ? (
          <div className="glass-card h-64 animate-pulse" />
        ) : reflections.length === 0 ? (
          <div className="glass-card p-10 text-center space-y-3">
            <Sparkles className="h-8 w-8 text-violet-400 mx-auto" />
            <h2 className="font-display text-lg font-semibold">No weekly reflections yet</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Reflections are automatically generated every Sunday when you have sufficient entries and Cloud AI enabled.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {reflections.map((r) => (
              <article key={r.id} className="glass-card p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 dark:border-white/10 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500 dark:text-lavender">
                      {r.weekStartDate} — {r.weekEndDate}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Based on {r.entryCount} journal entries
                    </p>
                  </div>
                  {!demoMode && (
                    <button onClick={() => handleDownloadPdf(r.id)} className="btn-secondary text-xs py-2">
                      <Download className="h-3.5 w-3.5" /> Download PDF
                    </button>
                  )}
                </div>

                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {r.emotionalOverview}
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/20 p-4 space-y-2">
                    <h3 className="text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                      Positive Patterns
                    </h3>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      {r.positivePatterns.map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-amber-500/10 border border-amber-400/20 p-4 space-y-2">
                    <h3 className="text-xs font-semibold text-amber-600 dark:text-amber-300">
                      Difficult Moments
                    </h3>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      {r.difficultMoments.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200/70 dark:border-white/10 p-4 space-y-2">
                    <h3 className="text-xs font-semibold text-indigo-500 dark:text-lavender">
                      Gentle Reflection Questions
                    </h3>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      {r.reflectionQuestions.map((q, i) => (
                        <li key={i}>{q}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-slate-200/70 dark:border-white/10 p-4 space-y-2">
                    <h3 className="text-xs font-semibold text-violet-500 dark:text-lavender">
                      Supportive Suggestions
                    </h3>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      {r.supportiveSuggestions.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};
