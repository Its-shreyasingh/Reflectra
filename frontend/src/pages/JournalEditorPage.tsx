import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Loader2, Mic, Save, Sparkles } from 'lucide-react';
import { Layout } from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { entriesApi } from '../lib/api';

const MOOD_LABELS: Record<number, string> = {
  1: 'Heavy',
  2: 'Low',
  3: 'Balanced',
  4: 'Good',
  5: 'Radiant',
};

export const JournalEditorPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { demoMode, settings } = useAuth();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [moodRating, setMoodRating] = useState<number>(3);
  const [sleepTag, setSleepTag] = useState('');
  const [exerciseTag, setExerciseTag] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id || demoMode) {
      setLoading(false);
      return;
    }
    entriesApi
      .get(id)
      .then((entry) => {
        setTitle(entry.title);
        setContent(entry.content);
        setMoodRating(entry.moodRating ?? 3);
        setSleepTag(entry.sleepTag ?? '');
        setExerciseTag(entry.exerciseTag ?? '');
        setTagInput(entry.tags.join(', '));
      })
      .catch(() => setError('Could not load journal entry.'))
      .finally(() => setLoading(false));
  }, [id, demoMode]);

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  const handleSave = async (asDraft: boolean) => {
    if (demoMode) {
      setError('Demo Mode is read-only. Sign in to save real journal entries.');
      return;
    }
    if (!title.trim() || !content.trim()) {
      setError('Please enter both a title and your journal thoughts.');
      return;
    }
    setError(null);
    setSaving(true);
    const tags = tagInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    try {
      const payload = {
        title: title.trim(),
        content: content.trim(),
        moodRating,
        sleepTag: sleepTag.trim() || undefined,
        exerciseTag: exerciseTag.trim() || undefined,
        tags,
        isDraft: asDraft,
        source: 'TYPED' as const,
      };
      const saved = isEdit && id ? await entriesApi.update(id, payload) : await entriesApi.create(payload);
      navigate(`/journal/${saved.id}`);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to save entry.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link to="/journal" className="btn-secondary py-2 px-3 text-xs">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Journal
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500 dark:text-slate-400">{wordCount} words</span>
            <Link to="/voice-journal" className="btn-secondary py-2 px-3.5 text-xs">
              <Mic className="h-3.5 w-3.5 text-violet-400" /> Switch to Voice
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="glass-card h-96 animate-pulse" />
        ) : (
          <div className="glass-card p-6 sm:p-8 space-y-6">
            {error && (
              <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-500 dark:text-rose-300">
                {error}
              </div>
            )}

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give this reflection a title..."
              className="w-full bg-transparent font-display text-2xl sm:text-3xl font-bold placeholder:text-slate-400/70 focus:outline-none"
            />

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={12}
              placeholder="Write freely in English, Hindi (हिन्दी), or Hinglish... What is on your mind right now?"
              className="w-full resize-y rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-[#070B19]/60 p-5 text-base leading-relaxed focus:border-indigo-400 focus:outline-none"
            />

            {/* Mood Slider & Wellness Tags */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200/80 dark:border-white/10 p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span>Current Mood</span>
                  <span className="text-indigo-500 dark:text-lavender font-semibold">
                    {moodRating}/5 · {MOOD_LABELS[moodRating]}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={moodRating}
                  onChange={(e) => setMoodRating(Number(e.target.value))}
                  className="w-full accent-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                    Sleep (optional)
                  </label>
                  <input
                    value={sleepTag}
                    onChange={(e) => setSleepTag(e.target.value)}
                    placeholder="e.g. 7-8 hrs"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                    Exercise (optional)
                  </label>
                  <input
                    value={exerciseTag}
                    onChange={(e) => setExerciseTag(e.target.value)}
                    placeholder="e.g. 20m walk"
                    className="input-field"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                Custom Tags (comma separated)
              </label>
              <input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                placeholder="studies, gratitude, family, mindfulness"
                className="input-field"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200/70 dark:border-white/10">
              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                {settings?.privateMode
                  ? 'Private Mode active — AI analysis will be skipped.'
                  : 'Saving runs Gemini mood & theme insight in the background.'}
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave(true)}
                  className="btn-secondary"
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave(false)}
                  className="btn-primary"
                >
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  {isEdit ? 'Update Entry' : 'Save Entry'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};
