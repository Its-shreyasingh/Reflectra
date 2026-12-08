import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  Lock,
  Mic,
  ShieldCheck,
  Sparkles,
  SunMedium,
  Waves,
} from 'lucide-react';
import { ReflectraLogo } from '../components/ReflectraLogo';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export const LandingPage: React.FC = () => {
  const { setDemoMode, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleDemo = () => {
    setDemoMode(true);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070B19] text-slate-900 dark:text-slate-100 overflow-hidden">
      {/* Ambient background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-indigo-600/20 blur-[140px]" />
        <div className="absolute top-1/3 -right-32 h-[460px] w-[460px] rounded-full bg-violet-600/15 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      {/* Navbar */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/">
          <ReflectraLogo size={38} />
        </Link>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="rounded-xl border border-slate-200 dark:border-white/10 p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition"
            aria-label="Toggle theme"
          >
            <SunMedium className="h-4 w-4" />
          </button>
          {isAuthenticated ? (
            <Link to="/dashboard" className="btn-primary">
              Go to Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn-secondary hidden sm:inline-flex">
                Sign in
              </Link>
              <Link to="/register" className="btn-primary">
                Start Journaling
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pt-12 pb-20 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-600 dark:text-lavender">
              <ShieldCheck className="h-3.5 w-3.5" />
              Privacy-Preserving AI Journal · Hindi, English &amp; Hinglish
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">
              Write. Reflect. Grow.{' '}
              <span className="block mt-2 bg-gradient-to-r from-indigo-500 via-violet-400 to-blue-400 bg-clip-text text-transparent font-serif italic font-normal">
                A calmer mind. A happier you.
              </span>
            </h1>
            <p className="max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Reflectra is your quiet space for daily emotional clarity. Speak naturally in Hindi,
              English, or Hinglish with live speech-to-text, uncover gentle patterns with Gemini AI,
              and stay in full control with AES-256-GCM encryption at rest and Private Mode.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link to="/register" className="btn-primary px-6 py-3 text-base">
                Create Free Journal
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button onClick={handleDemo} className="btn-secondary px-6 py-3 text-base">
                <Sparkles className="h-4 w-4 text-violet-400" />
                Explore Demo Mode
              </button>
            </div>
          </motion.div>

          {/* Hero Preview Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="glass-card p-6 space-y-5 border-indigo-400/20 shadow-glow">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-violet-500 dark:text-lavender">
                  <Mic className="h-4 w-4 animate-pulse" />
                  Live Voice Journal Preview
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-500">
                  Hinglish · Live
                </span>
              </div>
              <p className="rounded-xl bg-slate-100/80 dark:bg-[#070B19]/75 p-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-white/5">
                “Aaj mera college mein presentation tha aur mujhe bahut confidence feel hua. Mujhe
                lagta hai ki main apne goals ki taraf improve kar rahi hoon...”
                <span className="inline-block ml-1 h-4 w-0.5 bg-violet-400 animate-pulse align-middle" />
              </p>
              <div className="rounded-xl border border-indigo-400/20 bg-indigo-500/10 p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-indigo-600 dark:text-indigo-300 flex items-center gap-1.5">
                    <BrainCircuit className="h-3.5 w-3.5" />
                    Gemini Insight
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">Emotion: Proud (4/5)</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Themes: <span className="font-medium">academics, self-growth</span> — What preparation
                  habit helped you move past the initial nervousness today?
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Waves,
              title: 'Live Voice Journaling',
              desc: 'Watch your words appear in real time as you speak in Hindi, English, or Hinglish via Gemini Live — edit before saving, and never store raw audio.',
            },
            {
              icon: Sparkles,
              title: 'Thoughtful AI Reflections',
              desc: 'Structured emotion insights, recurring themes, gentle reflection questions, and Sunday weekly summaries with a built-in Distress Safeguard.',
            },
            {
              icon: Lock,
              title: 'Privacy-First Architecture',
              desc: 'AES-256-GCM encryption at rest, explicit AI & voice consent, instant Private Mode to block all cloud calls, JSON export, and full account deletion.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass-card-hover p-6 space-y-3">
              <div className="inline-flex rounded-xl bg-indigo-500/15 p-3 text-indigo-500 dark:text-lavender">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-semibold">{title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200/70 dark:border-white/10 mt-12">
        <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <ReflectraLogo size={28} />
          <p>Reflectra · Privacy-Preserving AI Journaling Platform · Write. Reflect. Grow.</p>
          <div className="flex items-center gap-4">
            <Link to="/login" className="hover:text-indigo-400">Login</Link>
            <Link to="/register" className="hover:text-indigo-400">Register</Link>
            <button onClick={handleDemo} className="hover:text-indigo-400">Demo Mode</button>
          </div>
        </div>
      </footer>
    </div>
  );
};
