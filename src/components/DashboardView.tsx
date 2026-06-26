import { useState } from 'react';
import {
  CreditCard,
  Users,
  TrendingUp,
  Ticket,
  MoreVertical,
  Database,
  UserPlus,
  ShieldAlert,
  CheckCircle,
  Mail,
  Calendar,
  AlertTriangle,
  FileSpreadsheet,
  Plus,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { StatsCard } from './StatsCard';
import { useTheme } from './ThemeContext';
import { RecentActivity } from '../types';

interface DashboardViewProps {
  onNavigate: (tab: any) => void;
  onAddUserClick: () => void;
  onAddInventoryClick: () => void;
}

const INITIAL_ACTIVITIES: RecentActivity[] = [
  {
    id: '1',
    type: 'system',
    title: 'System',
    description: 'initiated daily backup.',
    time: '2 minutes ago',
    timestamp: '2026-06-25T14:07:00Z',
  },
  {
    id: '2',
    type: 'user',
    title: 'New User',
    description: 'registered from Tokyo, JP.',
    time: '45 minutes ago',
    timestamp: '2026-06-25T13:24:00Z',
  },
  {
    id: '3',
    type: 'security',
    title: 'Security Alert',
    description: 'Multiple login failures detected.',
    time: '2 hours ago',
    timestamp: '2026-06-25T12:09:00Z',
  },
  {
    id: '4',
    type: 'deploy',
    title: 'v2.4.1',
    description: 'deployed to Production environment.',
    time: '5 hours ago',
    timestamp: '2026-06-25T09:09:00Z',
  },
  {
    id: '5',
    type: 'marketing',
    title: 'Marketing',
    description: 'campaign "Summer24" dispatched successfully.',
    time: '1 day ago',
    timestamp: '2026-06-24T14:09:00Z',
  },
];

const CHART_DATA = [
  { name: 'JAN', value: 40, highlight: false },
  { name: 'FEB', value: 65, highlight: false },
  { name: 'MAR', value: 50, highlight: false },
  { name: 'APR', value: 80, highlight: false },
  { name: 'MAY', value: 95, highlight: true },
  { name: 'JUN', value: 70, highlight: false },
  { name: 'JUL', value: 45, highlight: false },
  { name: 'AUG', value: 60, highlight: false },
  { name: 'SEP', value: 85, highlight: false },
  { name: 'OCT', value: 55, highlight: false },
  { name: 'NOV', value: 30, highlight: false },
  { name: 'DEC', value: 40, highlight: false },
];

export function DashboardView({ onNavigate, onAddUserClick, onAddInventoryClick }: DashboardViewProps) {
  const { theme } = useTheme();
  const [timePeriod, setTimePeriod] = useState<'24h' | '7d' | '30d'>('24h');
  const [activities, setActivities] = useState<RecentActivity[]>(INITIAL_ACTIVITIES);
  const [selectedActivity, setSelectedActivity] = useState<RecentActivity | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleTimePeriodChange = (period: '24h' | '7d' | '30d') => {
    setTimePeriod(period);
    setToastMessage(`Analytics updated for past ${period}`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleClearActivities = () => {
    setActivities([]);
    setToastMessage('Activity logs cleared');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleTriggerBackup = () => {
    const newAct: RecentActivity = {
      id: Date.now().toString(),
      type: 'system',
      title: 'Manual Backup',
      description: 'completed successfully by Admin User.',
      time: 'Just now',
      timestamp: new Date().toISOString(),
    };
    setActivities([newAct, ...activities]);
    setToastMessage('Manual backup initiated and completed');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const getActivityIcon = (type: RecentActivity['type']) => {
    switch (type) {
      case 'system':
        return <Database className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'user':
        return <UserPlus className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'security':
        return <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400" />;
      case 'deploy':
        return <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'marketing':
        return <Mail className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
    }
  };

  const getActivityBg = (type: RecentActivity['type']) => {
    switch (type) {
      case 'system':
        return 'bg-emerald-50 dark:bg-emerald-950/30';
      case 'user':
        return 'bg-emerald-50 dark:bg-emerald-950/30';
      case 'security':
        return 'bg-rose-50 dark:bg-rose-950/30';
      case 'deploy':
        return 'bg-emerald-50 dark:bg-emerald-950/30';
      case 'marketing':
        return 'bg-amber-50 dark:bg-amber-950/30';
    }
  };

  const isDark = theme === 'dark';

  return (
    <div className="space-y-6">
      {/* Welcome / Header Actions */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-sans text-stone-900 dark:text-white tracking-tight">Dashboard</h1>
          <p className="text-sm text-stone-500 dark:text-neutral-400">Real-time performance metrics for your enterprise.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-stone-100 dark:bg-neutral-850 p-1 rounded-lg border border-stone-200 dark:border-neutral-700">
            {(['24h', '7d', '30d'] as const).map((period) => (
              <button
                key={period}
                onClick={() => handleTimePeriodChange(period)}
                className={`px-3 py-1 text-xs font-semibold rounded transition-all duration-200 ${
                  timePeriod === period
                    ? 'bg-white dark:bg-neutral-700 text-stone-900 dark:text-white shadow-sm'
                    : 'text-stone-500 hover:text-stone-950 dark:hover:text-neutral-200'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              setToastMessage('Custom calendar range active');
              setShowToast(true);
              setTimeout(() => setShowToast(false), 3000);
            }}
            className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-neutral-900 border border-stone-200 dark:border-neutral-700 rounded-lg text-xs font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-neutral-800 transition-colors"
          >
            <Calendar className="w-4 h-4 text-stone-400" />
            <span>Custom</span>
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Revenue"
          value="$1,284,500"
          trend="12.5%"
          isPositive={true}
          accentColor="indigo"
          progress={75}
          icon={CreditCard}
        />
        <StatsCard
          title="Active Users"
          value="48,294"
          trend="4.2%"
          isPositive={true}
          accentColor="blue"
          subtext="1.2k new this week"
          icon={Users}
        />
        <StatsCard
          title="Sales Growth"
          value="24.8%"
          trend="18.3%"
          isPositive={true}
          accentColor="emerald"
          progress={45}
          icon={TrendingUp}
        />
        <StatsCard
          title="Active Tickets"
          value="142"
          trend="-2.1%"
          isPositive={false}
          accentColor="rose"
          subtext="12 critical pending"
          icon={Ticket}
        />
      </div>

      {/* Quick Action Bento Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 bg-gradient-to-br from-emerald-600 to-emerald-850 text-white p-6 rounded-2xl shadow-md flex flex-col justify-between">
          <div>
            <div className="bg-white/15 p-2.5 rounded-lg w-max mb-4">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Instant Operations</h3>
            <p className="text-sm text-emerald-100 mb-6">
              Accelerate your workflow with live automation triggers designed for immediate deployment.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleTriggerBackup}
              className="flex items-center justify-center gap-1.5 px-3 py-2 bg-white/10 hover:bg-white/20 active:scale-95 text-xs font-semibold rounded-lg border border-white/10 transition-all"
            >
              <Database className="w-3.5 h-3.5" />
              <span>Backup DB</span>
            </button>
            <button
              onClick={onAddUserClick}
              className="flex items-center justify-center gap-1.5 px-3 py-2 bg-white/10 hover:bg-white/20 active:scale-95 text-xs font-semibold rounded-lg border border-white/10 transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New User</span>
            </button>
            <button
              onClick={onAddInventoryClick}
              className="flex items-center justify-center gap-1.5 px-3 py-2 bg-white/10 hover:bg-white/20 active:scale-95 text-xs font-semibold rounded-lg border border-white/10 transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Item</span>
            </button>
            <button
              onClick={() => onNavigate('reports')}
              className="flex items-center justify-center gap-1.5 px-3 py-2 bg-white/10 hover:bg-white/20 active:scale-95 text-xs font-semibold rounded-lg border border-white/10 transition-all"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Reports</span>
            </button>
          </div>
        </div>

        {/* Info card for system load/health */}
        <div className="bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 p-6 rounded-2xl shadow-xs flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">System Health</h4>
              <p className="text-2xl font-bold text-stone-950 dark:text-white font-mono">99.98%</p>
            </div>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>

          <div className="space-y-3 my-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-stone-500 dark:text-neutral-400 mb-1">
                <span>API Response Time</span>
                <span>45ms (optimal)</span>
              </div>
              <div className="h-1 bg-stone-100 dark:bg-neutral-805 rounded-full overflow-hidden">
                <div className="h-full bg-teal-500 rounded-full w-[25%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-medium text-stone-500 dark:text-neutral-400 mb-1">
                <span>Memory Utilization</span>
                <span>54.2%</span>
              </div>
              <div className="h-1 bg-stone-100 dark:bg-neutral-805 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full w-[54%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-medium text-stone-500 dark:text-neutral-400 mb-1">
                <span>CPU Load</span>
                <span>18.1%</span>
              </div>
              <div className="h-1 bg-stone-100 dark:bg-neutral-805 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full w-[18%]" />
              </div>
            </div>
          </div>

          <p className="text-xs text-stone-400 dark:text-neutral-500 font-medium">
            Synced globally across 6 edge containers.
          </p>
        </div>

        {/* Alerts / Alerts panel */}
        <div className="bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 p-6 rounded-2xl shadow-xs flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">Critical Warnings</h4>
              <p className="text-2xl font-bold text-rose-600 dark:text-rose-500 font-mono">1 Active</p>
            </div>
            <AlertTriangle className="w-5 h-5 text-rose-500" />
          </div>

          <div className="my-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 rounded-lg p-3">
            <div className="flex gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-rose-950 dark:text-rose-200">Failover Trigger Event</p>
                <p className="text-[11px] text-rose-700 dark:text-rose-400 mt-1">
                  Primary DB replicated node 3 has high latency warnings. Routing is automated.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              setToastMessage('Incident log dispatched to Support team');
              setShowToast(true);
              setTimeout(() => setShowToast(false), 3000);
            }}
            className="w-full text-center py-2 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-900/30 text-xs font-bold text-rose-700 dark:text-rose-400 rounded-lg transition-colors"
          >
            Acknowledge Incident
          </button>
        </div>
      </div>

      {/* Performance Chart & Recent Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance Chart Card */}
        <div className="lg:col-span-2 bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 rounded-2xl shadow-xs overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-stone-100 dark:border-neutral-800 flex justify-between items-center">
            <h3 className="font-semibold text-stone-900 dark:text-white tracking-tight">Performance Over Time</h3>
            <button
              onClick={() => {
                setToastMessage('Detailed report download simulation');
                setShowToast(true);
                setTimeout(() => setShowToast(false), 3000);
              }}
              className="p-1.5 hover:bg-stone-50 dark:hover:bg-neutral-800 rounded-md transition-colors"
            >
              <MoreVertical className="w-4 h-4 text-slate-400" />
            </button>
          </div>
          <div className="flex-1 p-6 min-h-[380px] w-full flex flex-col justify-between">
            <div className="w-full h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={CHART_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#334155' : '#f1f5f9'} />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: isDark ? '#94a3b8' : '#64748b', fontSize: 11, fontWeight: 500 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: isDark ? '#94a3b8' : '#64748b', fontSize: 11, fontWeight: 500 }}
                  />
                  <Tooltip
                    cursor={{ fill: isDark ? 'rgba(38, 38, 38, 0.3)' : 'rgba(241, 245, 249, 0.6)' }}
                    contentStyle={{
                      backgroundColor: isDark ? '#171717' : '#ffffff',
                      borderColor: isDark ? '#262626' : '#e2e8f0',
                      borderRadius: '8px',
                      color: isDark ? '#ffffff' : '#0f172a',
                      fontSize: '12px',
                    }}
                  />
                  <Bar
                    dataKey="value"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={45}
                  >
                    {CHART_DATA.map((entry, index) => (
                      <rect
                        key={`bar-${index}`}
                        fill={entry.highlight ? '#10b981' : (isDark ? 'rgba(16, 185, 129, 0.25)' : 'rgba(16, 185, 129, 0.55)')}
                        className="transition-all duration-300 hover:opacity-90"
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Activity Card */}
        <div className="bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 rounded-2xl shadow-xs flex flex-col justify-between">
          <div>
            <div className="px-6 py-4 border-b border-stone-100 dark:border-neutral-800 flex justify-between items-center">
              <h3 className="font-semibold text-stone-900 dark:text-white tracking-tight">Recent Activity</h3>
              {activities.length > 0 && (
                <button
                  onClick={handleClearActivities}
                  className="text-xs text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 font-bold hover:underline transition-colors"
                >
                  Clear All
                </button>
              )}
            </div>

            <div className="overflow-y-auto max-h-[380px] divide-y divide-stone-100 dark:divide-neutral-800">
              {activities.length === 0 ? (
                <div className="p-12 text-center text-stone-400 dark:text-neutral-500 text-sm">
                  <Database className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No activity logs recorded.</p>
                </div>
              ) : (
                activities.map((activity) => (
                  <div
                    key={activity.id}
                    onClick={() => setSelectedActivity(activity)}
                    className="p-5 flex gap-4 hover:bg-stone-50/50 dark:hover:bg-neutral-800/50 transition-colors cursor-pointer group"
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${getActivityBg(activity.type)}`}>
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-stone-855 dark:text-neutral-200 leading-snug">
                        <span className="font-bold text-stone-900 dark:text-white">{activity.title}</span> {activity.description}
                      </p>
                      <p className="text-[11px] text-stone-400 dark:text-neutral-500 mt-1 font-medium">{activity.time}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="p-4 border-t border-stone-100 dark:border-neutral-800 bg-stone-50/50 dark:bg-neutral-950/20 rounded-b-2xl">
            <button
              onClick={() => onNavigate('reports')}
              className="w-full text-center py-2 bg-white hover:bg-stone-50 dark:bg-neutral-800 dark:hover:bg-neutral-700 border border-stone-200 dark:border-neutral-700 text-xs font-bold text-stone-700 dark:text-stone-300 rounded-lg transition-colors"
            >
              Open Audit Logs
            </button>
          </div>
        </div>
      </div>

      {/* Activity Details Modal */}
      <AnimatePresence>
        {selectedActivity && (
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-neutral-900 border border-stone-200 dark:border-neutral-800 w-full max-w-md rounded-xl shadow-2xl overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-stone-100 dark:border-neutral-800 flex justify-between items-center bg-stone-50 dark:bg-neutral-950/40">
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-emerald-500" />
                  <span className="font-bold text-sm text-stone-900 dark:text-white">Activity Detail Log</span>
                </div>
                <button
                  onClick={() => setSelectedActivity(null)}
                  className="text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 text-xs font-bold"
                >
                  Close
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${getActivityBg(selectedActivity.type)}`}>
                    {getActivityIcon(selectedActivity.type)}
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 dark:text-white">{selectedActivity.title}</h4>
                    <p className="text-xs text-stone-500 dark:text-neutral-400">{selectedActivity.time}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">Log Description</p>
                  <p className="text-sm text-stone-700 dark:text-stone-300 bg-stone-50 dark:bg-neutral-950/40 border border-stone-150 dark:border-neutral-850 p-3 rounded-lg font-mono">
                    {selectedActivity.title} {selectedActivity.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="font-semibold text-stone-400 mb-1">Timestamp</p>
                    <p className="font-mono text-stone-700 dark:text-stone-300">{selectedActivity.timestamp}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-stone-400 mb-1">Status</p>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400">
                      SUCCESS
                    </span>
                  </div>
                </div>
              </div>
              <div className="px-6 py-4 bg-stone-50 dark:bg-neutral-950/40 border-t border-stone-100 dark:border-neutral-800 flex justify-end gap-2">
                <button
                  onClick={() => setSelectedActivity(null)}
                  className="px-4 py-2 bg-stone-200 hover:bg-stone-300 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-xs font-bold rounded-lg text-stone-700 dark:text-stone-300 transition-colors"
                >
                  Dismiss
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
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
