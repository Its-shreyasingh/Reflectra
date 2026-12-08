import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mic, PenSquare, Search, SlidersHorizontal } from 'lucide-react';
import { Layout } from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { entriesApi } from '../lib/api';
import { DEMO_ENTRIES } from '../lib/demoData';
import type { JournalEntry } from '../types';

export const JournalListPage: React.FC = () => {
  const { demoMode } = useAuth();
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [search, setSearch] = useState('');
  const [emotion, setEmotion] = useState('');
  const [tag, setTag] = useState('');
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (demoMode) {
      let filtered = [...DEMO_ENTRIES];
      if (search) {
        const q = search.toLowerCase();
        filtered = filtered.filter(
          (e) => e.title.toLowerCase().includes(q) || e.content.toLowerCase().includes(q)
        );
      }
      if (emotion) {
        filtered = filtered.filter((e) => e.analysis?.primaryEmotion?.toLowerCase() === emotion.toLowerCase());
      }
      if (tag) {
        filtered = filtered.filter((e) => e.tags.some((t) => t.toLowerCase().includes(tag.toLowerCase())));
      }
      if (sort === 'oldest') filtered.reverse();
      setEntries(filtered);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    entriesApi
      .list({
        search: search || undefined,
        emotion: emotion || undefined,
        tag: tag || undefined,
        sort,
        page: 0,
        size: 30,
      })
      .then((res) => {
        if (!cancelled) setEntries(res.content);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [demoMode, search, emotion, tag, sort]);

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold">My Journal</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Search, filter, and revisit your reflections.
            </p>
          </div>
          <div className="flex gap-2.5">
            <Link to="/voice-journal" className="btn-secondary">
              <Mic className="h-4 w-4 text-violet-400" /> Voice
            </Link>
            <Link to="/journal/new" className="btn-primary">
              <PenSquare className="h-4 w-4" /> New Entry
            </Link>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="glass-card p-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title or text..."
              className="input-field pl-9"
            />
          </div>
          <input
            value={emotion}
            onChange={(e) => setEmotion(e.target.value)}
            placeholder="Filter by emotion (e.g. calm)"
            className="input-field"
          />
          <input
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            placeholder="Filter by tag..."
            className="input-field"
          />
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-slate-400 shrink-0" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as 'newest' | 'oldest')}
              className="input-field"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass-card h-28 animate-pulse" />
            ))}
          </div>
        ) : entries.length === 0 ? (
          <div className="glass-card p-10 text-center space-y-3">
            <p className="font-display text-lg font-semibold">No matching entries found</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Try clearing your filters or write a new entry.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {entries.map((entry) => (
              <Link
                key={entry.id}
                to={`/journal/${entry.id}`}
                className="glass-card-hover p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-base font-semibold truncate">{entry.title}</h2>
                    {entry.isDraft && (
                      <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-500">
                        Draft
                      </span>
                    )}
                    {entry.analysis?.primaryEmotion && (
                      <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[11px] capitalize text-indigo-500 dark:text-lavender">
                        {entry.analysis.primaryEmotion}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2">{entry.content}</p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {entry.tags.map((t) => (
                      <span key={t} className="text-[11px] text-slate-400">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="shrink-0 text-right space-y-1 text-xs text-slate-400">
                  <p>{new Date(entry.createdAt).toLocaleDateString()}</p>
                  <p className="text-[11px] uppercase tracking-wider">{entry.analysisStatus.replace(/_/g, ' ')}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};
