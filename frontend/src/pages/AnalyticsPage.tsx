import React, { useEffect, useState } from 'react';
import { Layout } from '../components/Layout';
import { EmotionDonutChart, MoodTrendChart } from '../components/MoodCharts';
import { useAuth } from '../context/AuthContext';
import { dashboardApi } from '../lib/api';
import { DEMO_SUMMARY, DEMO_TRENDS_7 } from '../lib/demoData';
import type { DashboardSummary, MoodTrendPoint } from '../types';

export const AnalyticsPage: React.FC = () => {
  const { demoMode } = useAuth();
  const [days, setDays] = useState<7 | 30>(7);
  const [trends, setTrends] = useState<MoodTrendPoint[]>([]);
  const [summary, setSummary] = useState<DashboardSummary | null>(null);

  useEffect(() => {
    if (demoMode) {
      setSummary(DEMO_SUMMARY);
      setTrends(DEMO_TRENDS_7);
      return;
    }
    dashboardApi.summary().then(setSummary);
  }, [demoMode]);

  useEffect(() => {
    if (demoMode) return;
    dashboardApi.moodTrends(days).then(setTrends);
  }, [days, demoMode]);

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold">Emotional Analytics</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Patterns computed directly from your stored entries and analyses.
            </p>
          </div>
          <div className="flex rounded-xl border border-slate-200 dark:border-white/10 p-1 bg-white/60 dark:bg-white/5">
            {([7, 30] as const).map((d) => (
              <button
                key={d}
                onClick={() => setDays(d)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  days === d ? 'bg-indigo-500 text-white' : 'text-slate-500 dark:text-slate-300'
                }`}
              >
                {d} Days
              </button>
            ))}
          </div>
        </div>

        <div className="glass-card p-6 space-y-4">
          <h2 className="font-display text-base font-semibold">{days}-Day Mood Trajectory</h2>
          <MoodTrendChart data={trends} />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="glass-card p-6 space-y-4">
            <h2 className="font-display text-base font-semibold">Emotion Distribution</h2>
            <EmotionDonutChart data={summary?.emotionBreakdown || []} />
          </div>

          <div className="glass-card p-6 space-y-4">
            <h2 className="font-display text-base font-semibold">Recurring Themes</h2>
            {summary?.topThemes && summary.topThemes.length > 0 ? (
              <div className="space-y-3">
                {summary.topThemes.map((t) => (
                  <div key={t.theme} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="capitalize font-medium">{t.theme}</span>
                      <span className="text-slate-400">{t.count} entries</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                        style={{
                          width: `${Math.min(100, (t.count / Math.max(1, summary.totalEntries)) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500 dark:text-slate-400">No theme data available yet.</p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};
