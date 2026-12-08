import React, { useState } from 'react';
import { Download, FileJson, Loader2 } from 'lucide-react';
import { Layout } from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { exportApi } from '../lib/api';

export const ExportDataPage: React.FC = () => {
  const { demoMode } = useAuth();
  const [downloading, setDownloading] = useState(false);

  const handleExportJson = async () => {
    if (demoMode) return;
    setDownloading(true);
    try {
      const blob = await exportApi.downloadJson();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `reflectra-export-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Export Your Data</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Your reflections belong to you. Download a full copy anytime.
          </p>
        </div>

        <div className="glass-card p-6 sm:p-8 space-y-5">
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-indigo-500/15 p-3.5 text-indigo-400">
              <FileJson className="h-6 w-6" />
            </div>
            <div className="space-y-1.5 flex-1">
              <h2 className="font-display text-lg font-semibold">Complete JSON Archive</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Includes your decrypted journal entries, tags, mood analyses, weekly reflections,
                settings, and consent history.
              </p>
            </div>
          </div>

          <button
            onClick={handleExportJson}
            disabled={demoMode || downloading}
            className="btn-primary"
          >
            {downloading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
            {demoMode ? 'Sign in to export real data' : 'Download JSON Export'}
          </button>
        </div>
      </div>
    </Layout>
  );
};
