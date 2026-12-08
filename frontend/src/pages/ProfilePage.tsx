import React, { useState } from 'react';
import { Loader2, Save } from 'lucide-react';
import { Layout } from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { userApi } from '../lib/api';

export const ProfilePage: React.FC = () => {
  const { user, demoMode, setAuthData } = useAuth();
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [preferredLanguage, setPreferredLanguage] = useState(user?.preferredLanguage || 'en-IN');
  const [timezone, setTimezone] = useState(user?.timezone || 'Asia/Kolkata');
  const [bio, setBio] = useState(user?.bio || '');
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (demoMode) return;
    setSaving(true);
    setStatus(null);
    try {
      const updated = await userApi.updateProfile({ fullName, preferredLanguage, timezone, bio });
      setAuthData(updated);
      setStatus('Profile updated.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Profile</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Manage your personal details and journaling language preferences.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-8 space-y-4">
          {status && (
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/30 px-4 py-2.5 text-xs text-emerald-500">
              {status}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              Email
            </label>
            <input value={user?.email || 'demo@reflectra.app'} disabled className="input-field opacity-60" />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              Full Name
            </label>
            <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="input-field" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Preferred Language
              </label>
              <select
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value)}
                className="input-field"
              >
                <option value="en-IN">English + Hinglish</option>
                <option value="hi-IN">Hindi (हिन्दी)</option>
                <option value="en-US">English</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Timezone
              </label>
              <input value={timezone} onChange={(e) => setTimezone(e.target.value)} className="input-field" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
              Personal Intention / Bio
            </label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="What brings you to Reflectra?"
              className="input-field"
            />
          </div>

          <button type="submit" disabled={demoMode || saving} className="btn-primary">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save Profile
          </button>
        </form>
      </div>
    </Layout>
  );
};
