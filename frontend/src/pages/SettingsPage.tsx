import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Download, KeyRound, ShieldCheck, SunMoon, Trash2 } from 'lucide-react';
import { Layout } from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { userApi } from '../lib/api';

export const SettingsPage: React.FC = () => {
  const { settings, demoMode, refreshMe } = useAuth();
  const { theme, setTheme } = useTheme();
  const [weeklyNotif, setWeeklyNotif] = useState(Boolean(settings?.weeklyReflectionNotifications ?? true));
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  const handleThemeChange = async (next: 'dark' | 'light') => {
    setTheme(next);
    if (!demoMode) {
      await userApi.updateSettings({ theme: next });
      await refreshMe();
    }
  };

  const handleNotifToggle = async (checked: boolean) => {
    setWeeklyNotif(checked);
    if (!demoMode) {
      await userApi.updateSettings({ weeklyReflectionNotifications: checked });
      await refreshMe();
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (demoMode) return;
    setMessage(null);
    try {
      await userApi.changePassword({ currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setMessage('Password updated successfully.');
    } catch (err: any) {
      setMessage(err?.response?.data?.message || 'Could not update password.');
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Settings</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Customize appearance, notifications, security, and privacy.
          </p>
        </div>

        {/* Appearance */}
        <div className="glass-card p-6 space-y-4">
          <div className="flex items-center gap-2 font-display text-base font-semibold">
            <SunMoon className="h-5 w-5 text-indigo-400" /> Theme Preference
          </div>
          <div className="flex gap-3">
            {(['dark', 'light'] as const).map((t) => (
              <button
                key={t}
                onClick={() => handleThemeChange(t)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold capitalize border transition ${
                  theme === t
                    ? 'border-indigo-500 bg-indigo-500/15 text-indigo-500 dark:text-white'
                    : 'border-slate-200 dark:border-white/10 text-slate-500'
                }`}
              >
                {t} Mode
              </button>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="glass-card p-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Bell className="h-5 w-5 text-violet-400" />
            <div>
              <p className="text-sm font-semibold">Sunday Weekly Reflection Notifications</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Receive weekly summary generation when eligible.
              </p>
            </div>
          </div>
          <input
            type="checkbox"
            checked={weeklyNotif}
            disabled={demoMode}
            onChange={(e) => handleNotifToggle(e.target.checked)}
            className="h-4 w-4 accent-indigo-500"
          />
        </div>

        {/* Password */}
        <form onSubmit={handlePasswordChange} className="glass-card p-6 space-y-4">
          <div className="flex items-center gap-2 font-display text-base font-semibold">
            <KeyRound className="h-5 w-5 text-indigo-400" /> Password Management
          </div>
          {message && <p className="text-xs text-indigo-400">{message}</p>}
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Current password"
              className="input-field"
            />
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New password (min 8 chars)"
              className="input-field"
            />
          </div>
          <button type="submit" disabled={demoMode} className="btn-secondary text-xs">
            Update Password
          </button>
        </form>

        {/* Quick Links */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Link to="/privacy" className="glass-card-hover p-5 space-y-1.5">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <p className="font-semibold text-sm">Privacy Controls</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">AI consent &amp; Private Mode</p>
          </Link>
          <Link to="/export" className="glass-card-hover p-5 space-y-1.5">
            <Download className="h-5 w-5 text-indigo-400" />
            <p className="font-semibold text-sm">Export Data</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Download JSON archive</p>
          </Link>
          <Link to="/account/delete" className="glass-card-hover p-5 space-y-1.5 border-rose-400/20">
            <Trash2 className="h-5 w-5 text-rose-400" />
            <p className="font-semibold text-sm text-rose-400">Delete Account</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Permanent data removal</p>
          </Link>
        </div>
      </div>
    </Layout>
  );
};
