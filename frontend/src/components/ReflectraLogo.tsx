import React from 'react';

interface ReflectraLogoProps {
  size?: number;
  showText?: boolean;
  className?: string;
}

export const ReflectraLogo: React.FC<ReflectraLogoProps> = ({
  size = 36,
  showText = true,
  className = '',
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_0_14px_rgba(139,92,246,0.45)]"
      >
        <defs>
          <linearGradient id="lotusCenter" x1="32" y1="8" x2="32" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C4B5FD" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
          <linearGradient id="lotusSide" x1="12" y1="20" x2="52" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0.85" />
          </linearGradient>
          <radialGradient id="lotusGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="32" cy="34" r="28" fill="url(#lotusGlow)" />
        {/* Outer left & right petals */}
        <path
          d="M32 50C21 48 11 40 10 27C18 28 25 34 32 50Z"
          fill="url(#lotusSide)"
          opacity="0.72"
        />
        <path
          d="M32 50C43 48 53 40 54 27C46 28 39 34 32 50Z"
          fill="url(#lotusSide)"
          opacity="0.72"
        />
        {/* Inner left & right petals */}
        <path
          d="M32 50C24 44 19 32 21 18C27 23 31 33 32 50Z"
          fill="url(#lotusSide)"
          opacity="0.9"
        />
        <path
          d="M32 50C40 44 45 32 43 18C37 23 33 33 32 50Z"
          fill="url(#lotusSide)"
          opacity="0.9"
        />
        {/* Center lotus petal */}
        <path
          d="M32 10C37.5 21 38.5 36 32 51C25.5 36 26.5 21 32 10Z"
          fill="url(#lotusCenter)"
        />
        {/* Base reflection arc */}
        <path
          d="M17 53C24 55.5 40 55.5 47 53"
          stroke="#C4B5FD"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.75"
        />
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg font-bold tracking-tight bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 dark:from-white dark:via-reflectra-lavender dark:to-indigo-300 bg-clip-text text-transparent">
            Reflectra
          </span>
          <span className="text-[10px] font-medium tracking-widest uppercase text-slate-500 dark:text-slate-400">
            Write · Reflect · Grow
          </span>
        </div>
      )}
    </div>
  );
};
