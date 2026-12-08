import axios from 'axios';
import type {
  AuthResponse,
  AuthUserResponse,
  DashboardSummary,
  JournalEntry,
  MoodAnalysis,
  MoodTrendPoint,
  PageResponse,
  ThemeCount,
  UserConsents,
  UserSettings,
  WeeklyReflection,
} from '../types';

const TOKEN_KEY = 'reflectra_token';

export const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY);
      if (
        !window.location.pathname.startsWith('/login') &&
        !window.location.pathname.startsWith('/register') &&
        window.location.pathname !== '/'
      ) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string | null): void {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export const authApi = {
  register: (payload: { fullName: string; email: string; password: string; preferredLanguage?: string }) =>
    api.post<AuthResponse>('/auth/register', payload).then((r) => r.data),
  login: (payload: { email: string; password: string }) =>
    api.post<AuthResponse>('/auth/login', payload).then((r) => r.data),
  logout: () => api.post('/auth/logout').then((r) => r.data),
};

export const userApi = {
  me: () => api.get<AuthUserResponse>('/users/me').then((r) => r.data),
  updateProfile: (payload: { fullName?: string; preferredLanguage?: string; bio?: string; timezone?: string }) =>
    api.put<AuthUserResponse>('/users/me', payload).then((r) => r.data),
  updateConsents: (payload: Partial<UserConsents>) =>
    api.put<UserConsents>('/users/me/consents', payload).then((r) => r.data),
  updateSettings: (payload: Partial<UserSettings>) =>
    api.put<UserSettings>('/users/me/settings', payload).then((r) => r.data),
  changePassword: (payload: { currentPassword: string; newPassword: string }) =>
    api.put('/users/me/password', payload).then((r) => r.data),
  deleteAccount: (payload: { password: string; confirmation: string }) =>
    api.delete('/users/me', { data: payload }).then((r) => r.data),
};

export const entriesApi = {
  list: (params?: {
    search?: string;
    emotion?: string;
    tag?: string;
    fromDate?: string;
    toDate?: string;
    sort?: 'newest' | 'oldest';
    page?: number;
    size?: number;
  }) => api.get<PageResponse<JournalEntry>>('/entries', { params }).then((r) => r.data),
  get: (id: string) => api.get<JournalEntry>(`/entries/${id}`).then((r) => r.data),
  create: (payload: {
    title: string;
    content: string;
    moodRating?: number;
    sleepTag?: string;
    exerciseTag?: string;
    tags?: string[];
    isDraft?: boolean;
    source?: 'TYPED' | 'VOICE';
  }) => api.post<JournalEntry>('/entries', payload).then((r) => r.data),
  update: (
    id: string,
    payload: {
      title: string;
      content: string;
      moodRating?: number;
      sleepTag?: string;
      exerciseTag?: string;
      tags?: string[];
      isDraft?: boolean;
    }
  ) => api.put<JournalEntry>(`/entries/${id}`, payload).then((r) => r.data),
  delete: (id: string) => api.delete(`/entries/${id}`).then((r) => r.data),
  analyze: (id: string) => api.post<JournalEntry>(`/entries/${id}/analyze`).then((r) => r.data),
  getAnalysis: (id: string) => api.get<MoodAnalysis>(`/entries/${id}/analysis`).then((r) => r.data),
};

export const dashboardApi = {
  summary: () => api.get<DashboardSummary>('/dashboard/summary').then((r) => r.data),
  moodTrends: (days: 7 | 30 = 7) =>
    api.get<MoodTrendPoint[]>('/dashboard/mood-trends', { params: { days } }).then((r) => r.data),
  themes: () => api.get<ThemeCount[]>('/dashboard/themes').then((r) => r.data),
};

export const reflectionsApi = {
  list: () => api.get<WeeklyReflection[]>('/reflections/weekly').then((r) => r.data),
  generate: () => api.post<WeeklyReflection>('/reflections/weekly/generate').then((r) => r.data),
  downloadPdf: async (id: string) => {
    const res = await api.get(`/reflections/weekly/${id}/pdf`, { responseType: 'blob' });
    return res.data as Blob;
  },
};

export const exportApi = {
  downloadJson: async () => {
    const res = await api.get('/export/json', { responseType: 'blob' });
    return res.data as Blob;
  },
};
