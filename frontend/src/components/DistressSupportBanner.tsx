import React from 'react';
import { HeartHandshake, PhoneCall } from 'lucide-react';

interface DistressSupportBannerProps {
  message?: string;
}

export const DistressSupportBanner: React.FC<DistressSupportBannerProps> = ({ message }) => {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-rose-400/35 bg-rose-500/10 p-5 text-slate-800 dark:border-rose-400/30 dark:bg-rose-950/35 dark:text-rose-100"
    >
      <div className="flex items-start gap-3.5">
        <div className="rounded-xl bg-rose-500/20 p-2.5 text-rose-600 dark:text-rose-300">
          <HeartHandshake className="h-5 w-5" />
        </div>
        <div className="space-y-2.5">
          <h3 className="font-display text-base font-semibold">
            You don’t have to carry heavy moments alone
          </h3>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-rose-100/90">
            {message ||
              'It sounds like things may feel especially overwhelming right now. Routine AI mood analysis was paused so we can share gentle support instead.'}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="tel:14416"
              className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-rose-500 transition"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              Tele-MANAS (India): 14416
            </a>
            <span className="text-xs text-slate-600 dark:text-rose-200/80">
              24/7 free &amp; confidential mental health support. If you are in immediate danger, please contact local emergency services (112) or a trusted person nearby.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
