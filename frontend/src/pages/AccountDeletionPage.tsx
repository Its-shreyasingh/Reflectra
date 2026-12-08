import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Trash2 } from 'lucide-react';
import { Layout } from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { userApi } from '../lib/api';

export const AccountDeletionPage: React.FC = () => {
  const { demoMode, logout } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (demoMode) return;
    if (confirmation !== 'DELETE') {
      setError('Please type DELETE in all caps to confirm.');
      return;
    }
    setDeleting(true);
    setError(null);
    try {
      await userApi.deleteAccount({ password, confirmation });
      await logout();
      navigate('/');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Could not delete account. Verify your password.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-xl mx-auto space-y-6">
        <div className="glass-card border-rose-500/30 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-3 text-rose-500">
            <AlertTriangle className="h-6 w-6" />
            <h1 className="font-display text-2xl font-bold">Delete Account Permanently</h1>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            This permanently erases your user profile, consent records, settings, all encrypted
            journal entries, mood analyses, and weekly reflections. This action cannot be undone.
          </p>

          {error && (
            <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-400">
              {error}
            </div>
          )}

          <form onSubmit={handleDelete} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Confirm your password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                Type <strong>DELETE</strong> to confirm
              </label>
              <input
                required
                value={confirmation}
                onChange={(e) => setConfirmation(e.target.value)}
                placeholder="DELETE"
                className="input-field"
              />
            </div>

            <button
              type="submit"
              disabled={demoMode || deleting}
              className="btn-primary bg-rose-600 hover:bg-rose-500 from-rose-600 to-rose-500 w-full"
            >
              <Trash2 className="h-4 w-4" />
              {deleting ? 'Deleting account...' : 'Permanently Delete My Account'}
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
};
