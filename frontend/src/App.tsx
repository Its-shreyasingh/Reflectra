import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { AccountDeletionPage } from './pages/AccountDeletionPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { DashboardPage } from './pages/DashboardPage';
import { ExportDataPage } from './pages/ExportDataPage';
import { JournalDetailPage } from './pages/JournalDetailPage';
import { JournalEditorPage } from './pages/JournalEditorPage';
import { JournalListPage } from './pages/JournalListPage';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { MoodCalendarPage } from './pages/MoodCalendarPage';
import { PrivacyControlsPage } from './pages/PrivacyControlsPage';
import { PrivacyOnboardingPage } from './pages/PrivacyOnboardingPage';
import { ProfilePage } from './pages/ProfilePage';
import { RegisterPage } from './pages/RegisterPage';
import { SettingsPage } from './pages/SettingsPage';
import { VoiceJournalPage } from './pages/VoiceJournalPage';
import { WeeklyReflectionPage } from './pages/WeeklyReflectionPage';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, demoMode, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-700 dark:bg-[#070B19] dark:text-slate-300 text-sm">
        Loading Reflectra...
      </div>
    );
  }
  if (!isAuthenticated && !demoMode) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/onboarding/privacy"
              element={
                <ProtectedRoute>
                  <PrivacyOnboardingPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/journal"
              element={
                <ProtectedRoute>
                  <JournalListPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/journal/new"
              element={
                <ProtectedRoute>
                  <JournalEditorPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/journal/:id/edit"
              element={
                <ProtectedRoute>
                  <JournalEditorPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/journal/:id"
              element={
                <ProtectedRoute>
                  <JournalDetailPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/voice-journal"
              element={
                <ProtectedRoute>
                  <VoiceJournalPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/weekly-reflection"
              element={
                <ProtectedRoute>
                  <WeeklyReflectionPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/analytics"
              element={
                <ProtectedRoute>
                  <AnalyticsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/mood-calendar"
              element={
                <ProtectedRoute>
                  <MoodCalendarPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/export"
              element={
                <ProtectedRoute>
                  <ExportDataPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <SettingsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/privacy"
              element={
                <ProtectedRoute>
                  <PrivacyControlsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/account/delete"
              element={
                <ProtectedRoute>
                  <AccountDeletionPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
