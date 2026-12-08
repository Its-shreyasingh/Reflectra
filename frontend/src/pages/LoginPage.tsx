import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { ReflectraLogo } from '../components/ReflectraLogo';
import { useAuth } from '../context/AuthContext';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

type LoginForm = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const { login, setDemoMode } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setServerError(null);
    try {
      await login(data.email, data.password);
      navigate('/dashboard');
    } catch (err: any) {
      setServerError(err?.response?.data?.message || 'Invalid email or password.');
    }
  };

  const handleDemo = () => {
    setDemoMode(true);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070B19] px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Link to="/" className="inline-block">
            <ReflectraLogo size={42} />
          </Link>
          <h1 className="font-display text-2xl font-bold pt-2">Welcome back</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Sign in to continue your personal reflections.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="glass-card p-6 sm:p-8 space-y-4">
          {serverError && (
            <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-600 dark:text-rose-300">
              {serverError}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              Email Address
            </label>
            <input {...register('email')} type="email" placeholder="you@example.com" className="input-field" />
            {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              Password
            </label>
            <input {...register('password')} type="password" placeholder="Your password" className="input-field" />
            {errors.password && <p className="mt-1 text-xs text-rose-400">{errors.password.message}</p>}
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-3">
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
            Sign In
          </button>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-white/10" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white dark:bg-[#0F172E] px-2 text-slate-400">or</span>
            </div>
          </div>

          <button type="button" onClick={handleDemo} className="btn-secondary w-full py-2.5">
            <Sparkles className="h-4 w-4 text-violet-400" />
            Try Demo Mode (Sample Data)
          </button>

          <p className="text-center text-xs text-slate-500 dark:text-slate-400 pt-1">
            New to Reflectra?{' '}
            <Link to="/register" className="font-semibold text-indigo-500 dark:text-lavender hover:underline">
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};
