import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, Loader2 } from 'lucide-react';
import { ReflectraLogo } from '../components/ReflectraLogo';
import { useAuth } from '../context/AuthContext';

const registerSchema = z.object({
  fullName: z.string().min(2, 'Please enter your name (at least 2 characters)'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  preferredLanguage: z.string().default('en-IN'),
});

type RegisterForm = z.infer<typeof registerSchema>;

export const RegisterPage: React.FC = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { preferredLanguage: 'en-IN' },
  });

  const onSubmit = async (data: RegisterForm) => {
    setServerError(null);
    try {
      await registerUser(data.fullName, data.email, data.password, data.preferredLanguage);
      navigate('/onboarding/privacy');
    } catch (err: any) {
      setServerError(err?.response?.data?.message || 'Could not create account. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#070B19] px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Link to="/" className="inline-block">
            <ReflectraLogo size={42} />
          </Link>
          <h1 className="font-display text-2xl font-bold pt-2">Create your sanctuary</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Begin writing and reflecting with full privacy control.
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
              Full Name
            </label>
            <input {...register('fullName')} placeholder="Aarav Sharma" className="input-field" />
            {errors.fullName && <p className="mt-1 text-xs text-rose-400">{errors.fullName.message}</p>}
          </div>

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
            <input {...register('password')} type="password" placeholder="Minimum 8 characters" className="input-field" />
            {errors.password && <p className="mt-1 text-xs text-rose-400">{errors.password.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              Preferred Journaling Language
            </label>
            <select {...register('preferredLanguage')} className="input-field">
              <option value="en-IN">English + Hinglish</option>
              <option value="hi-IN">Hindi (हिन्दी)</option>
              <option value="en-US">English</option>
            </select>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-3">
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
            Create Account
          </button>

          <p className="text-center text-xs text-slate-500 dark:text-slate-400 pt-1">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-indigo-500 dark:text-lavender hover:underline">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};
