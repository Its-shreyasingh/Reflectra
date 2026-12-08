import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  Download,
  LayoutDashboard,
  LogOut,
  Menu,
  Mic,
  Moon,
  PenSquare,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { userApi } from '../lib/api';
import { ReflectraLogo } from './ReflectraLogo';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/journal', label: 'My Journal', icon: BookOpen },
  { to: '/voice-journal', label: 'Voice Journal', icon: Mic },
  { to: '/weekly-reflection', label: 'Weekly Reflection', icon: Sparkles },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/mood-calendar', label: 'Mood Calendar', icon: CalendarDays },
  { to: '/export', label: 'Export Data', icon: Download },
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/profile', label: 'Profile', icon: User },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, settings, isAuthenticated, demoMode, setDemoMode, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleToggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    toggleTheme();
    if (isAuthenticated && !demoMode) {
      userApi.updateSettings({ theme: next }).catch(() => {});
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2 pt-1">
          <Link to="/dashboard" onClick={() => setMobileOpen(false)}>
            <ReflectraLogo size={34} />
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden rounded-lg p-1.5 text-slate-400 hover:bg-white/10"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="space-y-1" aria-label="Main navigation">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-500/20 to-violet-500/15 text-indigo-600 dark:text-white border border-indigo-400/25 shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-slate-200'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="space-y-3">
        <div className="rounded-2xl border border-indigo-400/20 bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-transparent p-3.5">
          <p className="font-serif italic text-base text-indigo-600 dark:text-lavender">
            “A calmer mind. A happier you.”
          </p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            Notice one small thing that brought you steadiness today.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-600 hover:bg-rose-500/10 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-300 transition"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-[#070B19]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-200/80 dark:border-white/10 bg-white/75 dark:bg-[#0B1124]/85 backdrop-blur-xl sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="relative z-10 w-72 bg-white dark:bg-[#0B1124] border-r border-white/10 h-full">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-white/10 bg-white/75 dark:bg-[#070B19]/80 backdrop-blur-xl">
          <div className="flex items-center justify-between px-4 sm:px-8 py-3.5 gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden rounded-xl border border-slate-200 dark:border-white/10 p-2 text-slate-600 dark:text-slate-300"
                aria-label="Open navigation"
              >
                <Menu className="h-5 w-5" />
              </button>
              {demoMode && (
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-300">
                  <span>DEMO MODE (Sample Data)</span>
                  <button
                    onClick={() => setDemoMode(false)}
                    className="underline hover:opacity-80"
                  >
                    Exit
                  </button>
                </div>
              )}
              {settings?.privateMode && (
                <Link
                  to="/privacy"
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-300"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Private Mode
                </Link>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <Link to="/voice-journal" className="btn-secondary hidden sm:inline-flex py-2 px-3.5 text-xs">
                <Mic className="h-3.5 w-3.5 text-violet-500" />
                Voice
              </Link>
              <Link to="/journal/new" className="btn-primary py-2 px-3.5 text-xs">
                <PenSquare className="h-3.5 w-3.5" />
                New Entry
              </Link>
              <button
                onClick={handleToggleTheme}
                aria-label="Toggle theme"
                className="rounded-xl border border-slate-200 dark:border-white/10 p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <Link
                to="/profile"
                className="hidden sm:flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white"
                title={user?.fullName || 'Profile'}
              >
                {(user?.fullName || 'R').charAt(0).toUpperCase()}
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-8 py-6 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
};
