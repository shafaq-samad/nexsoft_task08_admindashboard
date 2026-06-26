import { useState } from 'react';
import {
  TrendingUp,
  Clock,
  MousePointerClick,
  Percent,
  Calendar,
  ChevronDown,
  Info,
  Download,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { useTheme } from './ThemeContext';

const TRAFFIC_DATA = [
  { name: 'Mon', direct: 1200, organic: 2400, referral: 800 },
  { name: 'Tue', direct: 1500, organic: 3000, referral: 900 },
  { name: 'Wed', direct: 1800, organic: 3500, referral: 1200 },
  { name: 'Thu', direct: 1400, organic: 2800, referral: 1100 },
  { name: 'Fri', direct: 2200, organic: 4200, referral: 1500 },
  { name: 'Sat', direct: 2500, organic: 4800, referral: 1600 },
  { name: 'Sun', direct: 2100, organic: 4100, referral: 1300 },
];

const RETENTION_DATA = [
  { name: 'Week 1', signup: 100, active: 100 },
  { name: 'Week 2', signup: 115, active: 82 },
  { name: 'Week 3', signup: 130, active: 68 },
  { name: 'Week 4', signup: 145, active: 55 },
  { name: 'Week 5', signup: 160, active: 49 },
  { name: 'Week 6', signup: 180, active: 45 },
];

export function AnalyticsView() {
  const { theme } = useTheme();
  const [range, setRange] = useState<'7' | '30' | '90'>('7');
  const [showRangeDropdown, setShowRangeDropdown] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const isDark = theme === 'dark';

  const handleRangeChange = (newRange: '7' | '30' | '90') => {
    setRange(newRange);
    setShowRangeDropdown(false);
    setToastMessage(`Metric range synced to Last ${newRange} Days`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const rangeMetrics = {
    '7': { bounceRate: '34.2%', bounceChange: '-1.2%', pageViews: '384k', viewsChange: '+14.5%', sessionDur: '3m 42s', durChange: '+8s', convRate: '2.45%', convChange: '+0.12%' },
    '30': { bounceRate: '32.1%', bounceChange: '-3.4%', pageViews: '1.45M', viewsChange: '+18.1%', sessionDur: '3m 55s', durChange: '+21s', convRate: '2.68%', convChange: '+0.45%' },
    '90': { bounceRate: '30.8%', bounceChange: '-5.8%', pageViews: '4.82M', viewsChange: '+22.4%', sessionDur: '4m 12s', durChange: '+38s', convRate: '2.84%', convChange: '+0.72%' },
  }[range];

  return (
    <div className="space-y-6">
      {/* Header with Date Range */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-sans text-stone-900 dark:text-white tracking-tight">Analytics Deep-Dive</h1>
          <p className="text-sm text-stone-500 dark:text-neutral-400">Comprehensive overview of traffic acquisition and user conversion channels.</p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-end">
          <div className="relative">
            <button
              onClick={() => setShowRangeDropdown(!showRangeDropdown)}
              className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-neutral-900 border border-stone-200 dark:border-neutral-700 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-stone-50 dark:hover:bg-neutral-800 transition-colors"
            >
              <Calendar className="w-4 h-4 text-stone-400" />
              <span>Last {range} Days</span>
              <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
            </button>

            {showRangeDropdown && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowRangeDropdown(false)} />
                <div className="absolute right-0 mt-1.5 w-40 bg-white dark:bg-neutral-900 border border-stone-200 dark:border-neutral-800 rounded-lg shadow-xl z-20 overflow-hidden">
                  <button
                    onClick={() => handleRangeChange('7')}
                    className="w-full text-left px-4 py-2.5 text-xs font-semibold hover:bg-stone-50 dark:hover:bg-neutral-800 text-slate-700 dark:text-slate-300 border-b border-stone-100 dark:border-neutral-800"
                  >
                    Last 7 Days
                  </button>
                  <button
                    onClick={() => handleRangeChange('30')}
                    className="w-full text-left px-4 py-2.5 text-xs font-semibold hover:bg-stone-50 dark:hover:bg-neutral-800 text-slate-700 dark:text-slate-300 border-b border-stone-100 dark:border-neutral-800"
                  >
                    Last 30 Days
                  </button>
                  <button
                    onClick={() => handleRangeChange('90')}
                    className="w-full text-left px-4 py-2.5 text-xs font-semibold hover:bg-stone-50 dark:hover:bg-neutral-800 text-slate-700 dark:text-slate-300"
                  >
                    Last 90 Days
                  </button>
                </div>
              </>
            )}
          </div>

          <button
            onClick={() => {
              setToastMessage('Analytics report is ready for export in CSV format.');
              setShowToast(true);
              setTimeout(() => setShowToast(false), 3000);
            }}
            className="flex items-center gap-1.5 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Analytics Mini Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 p-5 rounded-2xl shadow-xs">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Bounce Rate</span>
            <div className="p-1.5 bg-emerald-50 dark:bg-emerald-950/20 rounded-lg">
              <Percent className="w-4 h-4 text-emerald-500" />
            </div>
          </div>
          <p className="text-2xl font-bold text-stone-900 dark:text-white font-mono">{rangeMetrics.bounceRate}</p>
          <p className="text-xs text-emerald-500 dark:text-emerald-400 font-semibold mt-1 flex items-center gap-1">
            <span>{rangeMetrics.bounceChange}</span>
            <span className="text-stone-400 font-normal">vs previous period</span>
          </p>
        </div>

        <div className="bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 p-5 rounded-2xl shadow-xs">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Pageviews</span>
            <div className="p-1.5 bg-teal-50 dark:bg-teal-950/20 rounded-lg">
              <TrendingUp className="w-4 h-4 text-teal-500" />
            </div>
          </div>
          <p className="text-2xl font-bold text-stone-900 dark:text-white font-mono">{rangeMetrics.pageViews}</p>
          <p className="text-xs text-emerald-500 dark:text-emerald-400 font-semibold mt-1 flex items-center gap-1">
            <span>{rangeMetrics.viewsChange}</span>
            <span className="text-stone-400 font-normal">vs previous period</span>
          </p>
        </div>

        <div className="bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 p-5 rounded-2xl shadow-xs">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Avg Session Duration</span>
            <div className="p-1.5 bg-amber-50 dark:bg-amber-950/20 rounded-lg">
              <Clock className="w-4 h-4 text-amber-500" />
            </div>
          </div>
          <p className="text-2xl font-bold text-stone-900 dark:text-white font-mono">{rangeMetrics.sessionDur}</p>
          <p className="text-xs text-emerald-500 dark:text-emerald-400 font-semibold mt-1 flex items-center gap-1">
            <span>{rangeMetrics.durChange}</span>
            <span className="text-stone-400 font-normal">vs previous period</span>
          </p>
        </div>

        <div className="bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 p-5 rounded-2xl shadow-xs">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Conversion Rate</span>
            <div className="p-1.5 bg-rose-50 dark:bg-rose-950/20 rounded-lg">
              <MousePointerClick className="w-4 h-4 text-rose-500" />
            </div>
          </div>
          <p className="text-2xl font-bold text-stone-900 dark:text-white font-mono">{rangeMetrics.convRate}</p>
          <p className="text-xs text-emerald-500 dark:text-emerald-400 font-semibold mt-1 flex items-center gap-1">
            <span>{rangeMetrics.convChange}</span>
            <span className="text-stone-400 font-normal">vs previous period</span>
          </p>
        </div>
      </div>

      {/* Two main analytics charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic Acquisition Sources */}
        <div className="bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 rounded-2xl shadow-xs p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold text-stone-900 dark:text-white text-lg tracking-tight">Traffic Acquisition Sources</h3>
                <p className="text-xs text-stone-400">Analysis of daily user sessions segmented by referrer channels.</p>
              </div>
              <Info className="w-4 h-4 text-stone-400 cursor-help" title="Refers to session start triggers" />
            </div>

            <div className="h-[280px] w-full mt-6">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={TRAFFIC_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorOrganic" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#059669" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="colorDirect" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0d9488" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#0d9488" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#262626' : '#f5f5f4'} />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: isDark ? '#94a3b8' : '#64748b', fontSize: 11 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: isDark ? '#94a3b8' : '#64748b', fontSize: 11 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? '#171717' : '#ffffff',
                      borderColor: isDark ? '#262626' : '#e2e8f0',
                      borderRadius: '8px',
                      color: isDark ? '#ffffff' : '#0f172a',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="organic"
                    stroke="#059669"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorOrganic)"
                    name="Organic Search"
                  />
                  <Area
                    type="monotone"
                    dataKey="direct"
                    stroke="#0d9488"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorDirect)"
                    name="Direct Traffic"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex justify-center gap-6 pt-4 border-t border-stone-100 dark:border-neutral-800 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-stone-700 dark:text-stone-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" />
              <span>Organic Search (48.4%)</span>
            </div>
            <div className="flex items-center gap-1.5 font-semibold text-stone-700 dark:text-stone-300">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-500 inline-block" />
              <span>Direct Traffic (35.2%)</span>
            </div>
          </div>
        </div>

        {/* Cohort Registration & Conversion Rate */}
        <div className="bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 rounded-2xl shadow-xs p-6 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold text-stone-900 dark:text-white text-lg tracking-tight">Traffic Registration KPIs</h3>
                <p className="text-xs text-stone-400">Comparison of signups to overall retention cohorts.</p>
              </div>
              <Info className="w-4 h-4 text-stone-400 cursor-help" title="Registration cohorts" />
            </div>

            <div className="h-[280px] w-full mt-6">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={RETENTION_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#262626' : '#f5f5f4'} />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: isDark ? '#94a3b8' : '#64748b', fontSize: 11 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: isDark ? '#94a3b8' : '#64748b', fontSize: 11 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? '#171717' : '#ffffff',
                      borderColor: isDark ? '#262626' : '#e2e8f0',
                      borderRadius: '8px',
                      color: isDark ? '#ffffff' : '#0f172a',
                      fontSize: '12px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="signup"
                    stroke="#059669"
                    strokeWidth={2}
                    activeDot={{ r: 6 }}
                    name="Signups"
                  />
                  <Line
                    type="monotone"
                    dataKey="active"
                    stroke="#e11d48"
                    strokeWidth={2}
                    activeDot={{ r: 6 }}
                    name="Returning Active Users"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex justify-center gap-6 pt-4 border-t border-stone-100 dark:border-neutral-800 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-stone-700 dark:text-stone-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
              <span>Conversions (Growth)</span>
            </div>
            <div className="flex items-center gap-1.5 font-semibold text-stone-700 dark:text-stone-300">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
              <span>Weekly Retention</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 border border-slate-800 dark:border-slate-200 z-50 text-xs font-bold"
          >
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
