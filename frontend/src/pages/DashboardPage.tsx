import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Flame, Mic, PenSquare, Smile, Sparkles, TrendingUp } from 'lucide-react';
import { Layout } from '../components/Layout';
import { EmotionDonutChart, MoodHeatmap, MoodTrendChart } from '../components/MoodCharts';
import { useAuth } from '../context/AuthContext';
import { dashboardApi } from '../lib/api';
import { DEMO_SUMMARY, DEMO_TRENDS_7 } from '../lib/demoData';
import type { DashboardSummary, MoodTrendPoint } from '../types';

export const DashboardPage: React.FC = () => {
  const { user, demoMode } = useAuth();
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [trends7, setTrends7] = useState<MoodTrendPoint[]>([]);
  const [trends30, setTrends30] = useState<MoodTrendPoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (demoMode) {
      setSummary(DEMO_SUMMARY);
      setTrends7(DEMO_TRENDS_7);
      setTrends30(DEMO_TRENDS_7);
      setLoading(false);
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const [sum, t7, t30] = await Promise.all([
          dashboardApi.summary(),
          dashboardApi.moodTrends(7),
          dashboardApi.moodTrends(30),
        ]);
        if (!cancelled) {
          setSummary(sum);
          setTrends7(t7);
          setTrends30(t30);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [demoMode]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const todayFormatted = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <Layout>
      <div className="space-y-6">
        {/* Hero Greeting */}
        <section className="glass-card p-6 sm:p-8 bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-transparent border-indigo-400/20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <p className="text-xs font-medium uppercase tracking-wider text-indigo-500 dark:text-lavender">
                {todayFormatted}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold">
                {greeting}, {demoMode ? 'Explorer' : user?.fullName?.split(' ')[0] || 'Friend'}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Take a quiet breath. Write or speak whatever is on your mind today.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/voice-journal" className="btn-secondary">
                <Mic className="h-4 w-4 text-violet-400" />
                Live Voice Journal
              </Link>
              <Link to="/journal/new" className="btn-primary">
                <PenSquare className="h-4 w-4" />
                Write Entry
              </Link>
            </div>
          </div>
        </section>

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="glass-card h-28 animate-pulse" />
            ))}
          </div>
        ) : summary && summary.totalEntries === 0 ? (
          <div className="glass-card p-10 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-400">
              <Sparkles className="h-7 w-7" />
            </div>
            <h2 className="font-display text-xl font-semibold">Your journal is waiting for its first story</h2>
            <p className="mx-auto max-w-md text-sm text-slate-500 dark:text-slate-400">
              Start with a few typed lines or try Live Voice Journaling in Hindi, English, or Hinglish.
              Your mood trends and insights will grow from your real entries.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <Link to="/journal/new" className="btn-primary">Write First Entry</Link>
              <Link to="/voice-journal" className="btn-secondary">Try Voice Journal</Link>
            </div>
          </div>
        ) : (
          <>
            {/* KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="glass-card p-5 space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>Average Mood</span>
                  <Smile className="h-4 w-4 text-emerald-400" />
                </div>
                <p className="font-display text-2xl font-bold">
                  {summary?.averageMood != null ? `${summary.averageMood.toFixed(1)} / 5` : '—'}
                </p>
              </div>
              <div className="glass-card p-5 space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>Total Entries</span>
                  <BookOpen className="h-4 w-4 text-indigo-400" />
                </div>
                <p className="font-display text-2xl font-bold">{summary?.totalEntries ?? 0}</p>
              </div>
              <div className="glass-card p-5 space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>This Week</span>
                  <TrendingUp className="h-4 w-4 text-violet-400" />
                </div>
                <p className="font-display text-2xl font-bold">{summary?.weeklyEntryCount ?? 0} entries</p>
              </div>
              <div className="glass-card p-5 space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>Top Recurring Theme</span>
                  <Flame className="h-4 w-4 text-amber-400" />
                </div>
                <p className="font-display text-xl font-bold capitalize truncate">
                  {summary?.topRecurringTheme || '—'}
                </p>
              </div>
            </div>

            {/* Charts Grid */}
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="glass-card p-6 lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-semibold">7-Day Mood Trend</h2>
                  <Link to="/analytics" className="text-xs text-indigo-500 dark:text-lavender hover:underline">
                    View 30 days
                  </Link>
                </div>
                <MoodTrendChart data={trends7} />
              </div>

              <div className="glass-card p-6 lg:col-span-5 space-y-4">
                <h2 className="font-display text-base font-semibold">Emotion Breakdown</h2>
                <EmotionDonutChart data={summary?.emotionBreakdown || []} />
              </div>
            </div>

            {/* Heatmap + Top Themes */}
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="glass-card p-6 lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-semibold">Mood Calendar Heatmap</h2>
                  <Link to="/mood-calendar" className="text-xs text-indigo-500 dark:text-lavender hover:underline">
                    Full calendar
                  </Link>
                </div>
                <MoodHeatmap trends={trends30} />
              </div>

              <div className="glass-card p-6 lg:col-span-5 space-y-4">
                <h2 className="font-display text-base font-semibold">Top Themes</h2>
                {summary?.topThemes && summary.topThemes.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {summary.topThemes.map((t) => (
                      <span
                        key={t.theme}
                        className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-600 dark:text-lavender"
                      >
                        #{t.theme}
                        <span className="text-[10px] opacity-70">({t.count})</span>
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Themes will appear as entries are analyzed.
                  </p>
                )}

                {summary?.latestWeeklyReflection && (
                  <div className="mt-4 rounded-xl border border-violet-400/20 bg-violet-500/10 p-4 space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-violet-500 dark:text-lavender">
                      <span className="flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5" /> Latest Weekly Reflection
                      </span>
                      <Link to="/weekly-reflection" className="underline">Read</Link>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3">
                      {summary.latestWeeklyReflection.emotionalOverview}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Entries */}
            <div className="glass-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-semibold">Recent Journal Entries</h2>
                <Link to="/journal" className="text-xs text-indigo-500 dark:text-lavender hover:underline">
                  View all
                </Link>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {summary?.recentEntries.map((entry) => (
                  <Link
                    key={entry.id}
                    to={`/journal/${entry.id}`}
                    className="rounded-xl border border-slate-200/70 dark:border-white/10 p-4 hover:border-indigo-400/40 transition space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-semibold text-sm truncate">{entry.title}</h3>
                      {entry.analysis?.primaryEmotion && (
                        <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[11px] capitalize text-indigo-500 dark:text-lavender">
                          {entry.analysis.primaryEmotion}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{entry.content}</p>
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>{new Date(entry.createdAt).toLocaleDateString()}</span>
                      <span>{entry.source === 'VOICE' ? 'Voice' : 'Typed'}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
};
