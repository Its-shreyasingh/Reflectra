import React, { useEffect, useState } from 'react';
import { Layout } from '../components/Layout';
import { MoodHeatmap } from '../components/MoodCharts';
import { useAuth } from '../context/AuthContext';
import { dashboardApi } from '../lib/api';
import { DEMO_TRENDS_7 } from '../lib/demoData';
import type { MoodTrendPoint } from '../types';

export const MoodCalendarPage: React.FC = () => {
  const { demoMode } = useAuth();
  const [trends, setTrends] = useState<MoodTrendPoint[]>([]);

  useEffect(() => {
    if (demoMode) {
      setTrends(DEMO_TRENDS_7);
      return;
    }
    dashboardApi.moodTrends(30).then(setTrends);
  }, [demoMode]);

  return (
    <Layout>
      <div className="max-w-5xl mx-auto space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Mood Calendar</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Your 30-day emotional check-in rhythm at a glance.
          </p>
        </div>

        <div className="glass-card p-6 sm:p-8 space-y-6">
          <MoodHeatmap trends={trends} />
        </div>

        <div className="glass-card p-6 space-y-3">
          <h2 className="font-display text-base font-semibold">Recent Days Breakdown</h2>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {trends
              .filter((t) => t.entryCount > 0)
              .reverse()
              .map((t) => (
                <div
                  key={t.date}
                  className="rounded-xl border border-slate-200/70 dark:border-white/10 p-3.5 flex items-center justify-between text-xs"
                >
                  <div>
                    <p className="font-semibold">{t.date}</p>
                    <p className="text-slate-500 dark:text-slate-400">
                      {t.entryCount} {t.entryCount === 1 ? 'entry' : 'entries'}
                    </p>
                  </div>
                  <span className="rounded-full bg-indigo-500/15 px-2.5 py-1 font-semibold text-indigo-500 dark:text-lavender">
                    {t.averageMood != null ? `${t.averageMood}/5` : '—'}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};
