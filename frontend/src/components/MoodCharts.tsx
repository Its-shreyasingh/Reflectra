import React from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { EmotionCount, MoodTrendPoint } from '../types';
import { useTheme } from '../context/ThemeContext';

const EMOTION_COLORS = ['#6366F1', '#8B5CF6', '#34D399', '#60A5FA', '#FBBF24', '#FB7185', '#C4B5FD'];

function useTooltipStyle() {
  const { theme } = useTheme();
  return theme === 'dark'
    ? {
        backgroundColor: '#0F172E',
        borderColor: 'rgba(139,92,246,0.35)',
        borderRadius: '12px',
        color: '#F1F5F9',
        fontSize: '12px',
      }
    : {
        backgroundColor: '#FFFFFF',
        borderColor: 'rgba(99,102,241,0.25)',
        borderRadius: '12px',
        color: '#0F172A',
        fontSize: '12px',
      };
}

export const MoodTrendChart: React.FC<{ data: MoodTrendPoint[] }> = ({ data }) => {
  const tooltipStyle = useTooltipStyle();
  const hasPoints = data.some((d) => d.averageMood !== null);
  if (!hasPoints) {
    return (
      <div className="flex h-60 items-center justify-center rounded-xl border border-dashed border-slate-300/60 dark:border-white/10 text-sm text-slate-500 dark:text-slate-400">
        No mood ratings recorded in this window yet.
      </div>
    );
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 12, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.45} />
              <stop offset="95%" stopColor="#6366F1" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.14)" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: '#94A3B8' }}
            tickFormatter={(v: string) => v.slice(5)}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[1, 5]}
            ticks={[1, 2, 3, 4, 5]}
            tick={{ fontSize: 11, fill: '#94A3B8' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={tooltipStyle} />
          <Area
            type="monotone"
            dataKey="averageMood"
            name="Mood"
            stroke="#8B5CF6"
            strokeWidth={2.5}
            fill="url(#moodGradient)"
            connectNulls
            dot={{ r: 4, fill: '#C4B5FD', strokeWidth: 2, stroke: '#6366F1' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const EmotionDonutChart: React.FC<{ data: EmotionCount[] }> = ({ data }) => {
  const tooltipStyle = useTooltipStyle();
  if (!data || data.length === 0) {
    return (
      <div className="flex h-60 items-center justify-center rounded-xl border border-dashed border-slate-300/60 dark:border-white/10 text-sm text-slate-500 dark:text-slate-400">
        Emotion breakdown will appear after AI analyses complete.
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4">
      <div className="h-52 w-52 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="count"
              nameKey="emotion"
              innerRadius={52}
              outerRadius={80}
              paddingAngle={4}
              stroke="none"
            >
              {data.map((_, idx) => (
                <Cell key={idx} fill={EMOTION_COLORS[idx % EMOTION_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex-1 space-y-2 w-full">
        {data.map((item, idx) => (
          <div key={item.emotion} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: EMOTION_COLORS[idx % EMOTION_COLORS.length] }}
              />
              <span className="capitalize text-slate-700 dark:text-slate-200">{item.emotion}</span>
            </div>
            <span className="font-semibold text-slate-500 dark:text-slate-400">{item.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const MoodHeatmap: React.FC<{ trends: MoodTrendPoint[] }> = ({ trends }) => {
  const colorForMood = (mood: number | null) => {
    if (mood === null) return 'bg-slate-200/70 dark:bg-white/5';
    if (mood >= 4.5) return 'bg-emerald-400/80 dark:bg-emerald-400/75';
    if (mood >= 3.5) return 'bg-indigo-400/80 dark:bg-indigo-400/75';
    if (mood >= 2.5) return 'bg-violet-400/75 dark:bg-violet-400/65';
    return 'bg-rose-400/80 dark:bg-rose-400/70';
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-7 sm:grid-cols-10 gap-2">
        {trends.map((pt) => (
          <div
            key={pt.date}
            title={`${pt.date}: ${pt.averageMood !== null ? `Mood ${pt.averageMood}/5` : 'No entry'}`}
            className={`h-8 rounded-lg ${colorForMood(pt.averageMood)} flex items-center justify-center text-[10px] font-medium text-slate-800 dark:text-white/90 transition-transform hover:scale-105`}
          >
            {pt.date.slice(8)}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-end gap-2 text-[11px] text-slate-500 dark:text-slate-400">
        <span>No entry</span>
        <span className="h-3 w-3 rounded bg-slate-200 dark:bg-white/10" />
        <span>Low</span>
        <span className="h-3 w-3 rounded bg-rose-400/75" />
        <span>Balanced</span>
        <span className="h-3 w-3 rounded bg-indigo-400/75" />
        <span>Bright</span>
        <span className="h-3 w-3 rounded bg-emerald-400/75" />
      </div>
    </div>
  );
};
