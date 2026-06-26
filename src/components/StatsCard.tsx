import { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface StatsCardProps {
  title: string;
  value: string | number;
  trend: string;
  isPositive: boolean;
  subtext?: string;
  icon: LucideIcon;
  progress?: number; // 0 to 100
  accentColor: 'blue' | 'indigo' | 'emerald' | 'rose';
}

export function StatsCard({
  title,
  value,
  trend,
  isPositive,
  subtext,
  icon: Icon,
  progress,
  accentColor,
}: StatsCardProps) {
  const accentClasses = {
    blue: {
      bg: 'bg-teal-50 dark:bg-teal-950/30',
      text: 'text-teal-600 dark:text-teal-400',
      badge: 'bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300',
      bar: 'bg-teal-600 dark:bg-teal-500',
      border: 'hover:border-teal-500',
    },
    indigo: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/30',
      text: 'text-emerald-600 dark:text-emerald-400',
      badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
      bar: 'bg-emerald-600 dark:bg-emerald-500',
      border: 'hover:border-emerald-500',
    },
    emerald: {
      bg: 'bg-amber-50 dark:bg-amber-950/30',
      text: 'text-amber-600 dark:text-amber-400',
      badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
      bar: 'bg-amber-600 dark:bg-amber-500',
      border: 'hover:border-amber-500',
    },
    rose: {
      bg: 'bg-rose-50 dark:bg-rose-950/30',
      text: 'text-rose-600 dark:text-rose-400',
      badge: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300',
      bar: 'bg-rose-600 dark:bg-rose-500',
      border: 'hover:border-rose-500',
    },
  }[accentColor];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-stone-100 dark:border-neutral-800 shadow-xs group transition-all duration-300 ${accentClasses.border}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-lg ${accentClasses.bg} ${accentClasses.text}`}>
          <Icon className="w-5 h-5" />
        </div>
        <span className={`text-xs font-mono px-2 py-0.5 rounded font-semibold ${accentClasses.badge}`}>
          {isPositive ? '+' : ''}{trend}
        </span>
      </div>

      <p className="text-sm font-medium text-stone-500 dark:text-neutral-400 mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-stone-900 dark:text-white tracking-tight">{value}</h3>

      {progress !== undefined ? (
        <div className="mt-4">
          <div className="h-1.5 w-full bg-stone-100 dark:bg-neutral-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className={`h-full rounded-full ${accentClasses.bar}`}
            />
          </div>
        </div>
      ) : (
        subtext && (
          <div className="mt-4 flex items-center gap-1.5 text-xs text-stone-500 dark:text-neutral-400 font-medium">
            {isPositive ? (
              <span className="text-emerald-500">↑</span>
            ) : (
              <span className="text-rose-500">↓</span>
            )}
            <span>{subtext}</span>
          </div>
        )
      )}
    </motion.div>
  );
}
