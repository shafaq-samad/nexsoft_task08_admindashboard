import { useState } from 'react';
import {
  Search,
  Sun,
  Moon,
  Bell,
  Menu,
  Plus,
  UserPlus,
  Database,
  FileText,
  CheckCircle,
  AlertTriangle,
} from 'lucide-react';
import { useTheme } from './ThemeContext';
import { motion, AnimatePresence } from 'motion/react';
import { ActiveTab } from '../types';

interface NavbarProps {
  onMenuClick: () => void;
  activeTab: ActiveTab;
  onCreateUserClick: () => void;
  onCreateInventoryClick: () => void;
  onCreateReportClick: () => void;
}

export function Navbar({
  onMenuClick,
  activeTab,
  onCreateUserClick,
  onCreateInventoryClick,
  onCreateReportClick,
}: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);
  const [showCreateDropdown, setShowCreateDropdown] = useState(false);

  const mockNotifications = [
    { id: '1', title: 'Security: IPS block', desc: 'Multiple login failures detected from IP: 182.93.*', type: 'error', time: '2h ago' },
    { id: '2', title: 'Deploy Successful', desc: 'Node container v2.4.1 synced at optimal 45ms', type: 'success', time: '5h ago' },
    { id: '3', title: 'Stock Warn Alert', desc: 'Security key module node stock is exhausted', type: 'warning', time: '1d ago' },
  ];

  const handleCreateAction = (action: 'user' | 'node' | 'report') => {
    setShowCreateDropdown(false);
    if (action === 'user') onCreateUserClick();
    if (action === 'node') onCreateInventoryClick();
    if (action === 'report') onCreateReportClick();
  };

  return (
    <header className="flex justify-between items-center w-full px-6 py-4 h-16 sticky top-0 bg-white dark:bg-neutral-900 border-b border-stone-200 dark:border-neutral-800 z-20 transition-colors">
      <div className="flex items-center gap-6 flex-1 min-w-0">
        {/* Toggle Sidebar (Mobile only) */}
        <button
          onClick={onMenuClick}
          className="md:hidden p-1.5 hover:bg-stone-50 dark:hover:bg-neutral-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 rounded-lg transition-colors cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Search */}
        <div className="relative w-full max-w-sm group hidden sm:block">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 group-focus-within:text-emerald-500 transition-colors" />
          <input
            type="text"
            placeholder="Search analytics, nodes, logs..."
            className="w-full bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-800 rounded-full pl-10 pr-4 py-1.5 text-xs focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 focus:outline-none dark:text-slate-200 transition-all"
          />
        </div>

        {/* Quick Tabs */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-bold select-none">
          <a href="#" className="text-emerald-600 dark:text-emerald-400 border-b-2 border-emerald-600 dark:border-emerald-400 pb-1.5">Overview</a>
          <a href="#" className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">Support</a>
        </nav>
      </div>

      <div className="flex items-center gap-2">
        {/* Dark/Light mode toggle */}
        <button
          onClick={toggleTheme}
          className="flex items-center gap-2 rounded-full border border-stone-200 bg-white/80 px-2.5 py-2 text-slate-600 shadow-sm backdrop-blur transition-colors hover:bg-stone-100 dark:border-neutral-800 dark:bg-neutral-900/80 dark:text-slate-300 dark:hover:bg-neutral-800"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
          <span className="hidden text-[11px] font-semibold sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>

        {/* Notification alerts */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotificationDropdown(!showNotificationDropdown);
              setShowCreateDropdown(false);
            }}
            className="p-2 hover:bg-stone-50 dark:hover:bg-neutral-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 rounded-full relative transition-colors cursor-pointer"
          >
            <Bell className="w-4.5 h-4.5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-600 rounded-full border border-white dark:border-neutral-900 animate-pulse" />
          </button>

          <AnimatePresence>
            {showNotificationDropdown && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setShowNotificationDropdown(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-80 bg-white dark:bg-neutral-900 border border-stone-200 dark:border-neutral-800 rounded-xl shadow-2xl overflow-hidden z-40"
                >
                  <div className="px-4 py-3 bg-stone-50 dark:bg-neutral-950/40 border-b border-stone-100 dark:border-neutral-800 flex justify-between items-center select-none">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Recent Alerts</span>
                    <span className="text-[10px] font-bold text-rose-500 bg-rose-50 dark:bg-rose-950/30 px-2 py-0.5 rounded-full">3 pending</span>
                  </div>

                  <div className="divide-y divide-stone-100 dark:divide-neutral-800 overflow-y-auto max-h-72">
                    {mockNotifications.map((notif) => (
                      <div key={notif.id} className="p-4 flex gap-3 hover:bg-stone-50/50 dark:hover:bg-neutral-800/20 transition-colors">
                        <div className="mt-0.5 shrink-0">
                          {notif.type === 'error' ? (
                            <AlertTriangle className="w-4 h-4 text-rose-500" />
                          ) : notif.type === 'warning' ? (
                            <AlertTriangle className="w-4 h-4 text-amber-500" />
                          ) : (
                            <CheckCircle className="w-4 h-4 text-emerald-500" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-slate-900 dark:text-slate-200">{notif.title}</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-normal">{notif.desc}</p>
                          <p className="text-[9px] text-slate-400 font-medium mt-1">{notif.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        <div className="h-5 w-[1px] bg-stone-200 dark:bg-neutral-700 mx-1 hidden sm:block" />

        {/* Dynamic Action dropdown button */}
        <div className="relative">
          <button
            onClick={() => {
              setShowCreateDropdown(!showCreateDropdown);
              setShowNotificationDropdown(false);
            }}
            className="hidden sm:flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white text-xs font-bold px-4 py-2 rounded-lg shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Create New</span>
          </button>

          <AnimatePresence>
            {showCreateDropdown && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setShowCreateDropdown(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-48 bg-white dark:bg-neutral-900 border border-stone-200 dark:border-neutral-800 rounded-xl shadow-2xl overflow-hidden z-40 select-none"
                >
                  <button
                    onClick={() => handleCreateAction('user')}
                    className="w-full text-left px-4 py-3 text-xs font-semibold hover:bg-stone-50 dark:hover:bg-neutral-800 text-slate-700 dark:text-slate-300 border-b border-stone-100 dark:border-neutral-800 flex items-center gap-2.5 transition-colors"
                  >
                    <UserPlus className="w-4 h-4 text-slate-400" />
                    <span>Register User</span>
                  </button>
                  <button
                    onClick={() => handleCreateAction('node')}
                    className="w-full text-left px-4 py-3 text-xs font-semibold hover:bg-stone-50 dark:hover:bg-neutral-800 text-slate-700 dark:text-slate-300 border-b border-stone-100 dark:border-neutral-800 flex items-center gap-2.5 transition-colors"
                  >
                    <Database className="w-4 h-4 text-slate-400" />
                    <span>Add Server Node</span>
                  </button>
                  <button
                    onClick={() => handleCreateAction('report')}
                    className="w-full text-left px-4 py-3 text-xs font-semibold hover:bg-stone-50 dark:hover:bg-neutral-800 text-slate-700 dark:text-slate-300 flex items-center gap-2.5 transition-colors"
                  >
                    <FileText className="w-4 h-4 text-slate-400" />
                    <span>Request Report</span>
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
