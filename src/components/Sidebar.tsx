import {
  LayoutDashboard,
  BarChart2,
  Users,
  Package,
  FileText,
  Settings,
  HelpCircle,
  LogOut,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ActiveTab } from '../types';

interface SidebarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export function Sidebar({
  activeTab,
  onTabChange,
  isCollapsed,
  setIsCollapsed,
  mobileOpen,
  setMobileOpen,
}: SidebarProps) {
  const navItems = [
    { id: 'dashboard' as const, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'analytics' as const, label: 'Analytics', icon: BarChart2 },
    { id: 'users' as const, label: 'Users', icon: Users },
    { id: 'inventory' as const, label: 'Inventory', icon: Package },
    { id: 'reports' as const, label: 'Reports', icon: FileText },
    { id: 'settings' as const, label: 'Settings', icon: Settings },
  ];

  const handleTabClick = (tabId: ActiveTab) => {
    onTabChange(tabId);
    setMobileOpen(false); // Close mobile drawer on selection
  };

  const sidebarWidthClass = isCollapsed ? 'w-20' : 'w-72';

  const sidebarContent = (
    <div className="h-full flex flex-col bg-white border-r border-stone-200 py-6 overflow-hidden select-none dark:bg-neutral-900 dark:border-neutral-800">
      {/* Brand area */}
      <div className={`px-6 mb-8 flex items-center justify-between gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
        <div className="flex items-center gap-3 min-w-0">
          <div className="bg-emerald-600 p-2 rounded-lg text-white shrink-0 shadow-md">
            <LayoutDashboard className="w-5 h-5" />
          </div>
          {!isCollapsed && (
            <span className="font-bold text-xl tracking-tight text-stone-900 truncate dark:text-white">
              CorpAdmin
            </span>
          )}
        </div>

        {/* Collapsible toggle (desktop only) */}
        {!isCollapsed && (
          <button
            onClick={() => setIsCollapsed(true)}
            className="hidden md:flex p-1 rounded-md text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-700 dark:text-slate-400 dark:hover:bg-neutral-800 dark:hover:text-slate-200"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Navigation links */}
      <nav className="flex-1 space-y-1.5 px-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg text-xs font-bold transition-all group relative ${
                isActive
                  ? 'text-white bg-emerald-600'
                  : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-slate-400 dark:hover:bg-neutral-800 dark:hover:text-white'
              } ${isCollapsed ? 'justify-center' : ''}`}
            >
              {/* Active vertical line indicator */}
              {isActive && (
                <div className="absolute left-0 top-2.5 bottom-2.5 w-1 bg-white rounded-r" />
              )}

              <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-stone-500 group-hover:text-stone-900 dark:text-slate-400 dark:group-hover:text-white'}`} />
              {!isCollapsed && <span className="truncate">{item.label}</span>}

              {/* Tooltip on collapse */}
              {isCollapsed && (
                <div className="absolute left-20 ml-2 px-2.5 py-1.5 bg-white text-stone-700 text-[11px] font-medium rounded-md shadow-md opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 whitespace-nowrap z-50 dark:bg-neutral-950 dark:text-white">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom widgets and Profile cards */}
      <div className="mt-auto px-4 space-y-5">
        {/* Upgrade Plan Widget */}
        {!isCollapsed ? (
          <div className="p-4 bg-emerald-600 text-white rounded-xl shadow-md relative overflow-hidden">
            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-xl" />
            <div className="relative z-10">
              <div className="flex items-center gap-1.5 mb-1">
                <Sparkles className="w-4 h-4 text-amber-300 fill-amber-300 shrink-0" />
                <p className="text-xs font-bold">Upgrade Plan</p>
              </div>
              <p className="text-[11px] text-emerald-100 mb-4 leading-normal">
                Unlock automated metrics forecasting and dedicated secure nodes.
              </p>
              <button
                onClick={() => alert('Upgrade Flow Simulated!')}
                className="w-full bg-white text-emerald-600 hover:bg-emerald-50 font-bold text-xs py-2 rounded-lg transition-colors shadow-sm"
              >
                Go Pro
              </button>
            </div>
          </div>
        ) : (
          <div className="flex justify-center group relative cursor-pointer" onClick={() => alert('Upgrade Flow Simulated!')}>
            <div className="p-2 bg-emerald-600 text-white rounded-xl shadow-md">
              <Sparkles className="w-5 h-5 text-amber-300 fill-amber-300" />
            </div>
            <div className="absolute left-20 ml-2 px-2.5 py-1.5 bg-white text-stone-700 text-[11px] font-medium rounded-md shadow-md opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 whitespace-nowrap z-50 dark:bg-neutral-950 dark:text-white">
              Upgrade to Premium
            </div>
          </div>
        )}

        {/* User profile card & triggers */}
        <div className={`pt-4 border-t border-stone-200 dark:border-neutral-800 ${isCollapsed ? 'flex justify-center' : ''}`}>
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=60"
              alt="User"
              className="w-9 h-9 rounded-full object-cover shrink-0 bg-neutral-800 border border-neutral-700"
            />
            {!isCollapsed && (
              <div className="min-w-0 overflow-hidden">
                <p className="text-xs font-bold text-stone-800 truncate leading-tight dark:text-slate-200">Admin User</p>
                <p className="text-[11px] text-stone-500 truncate leading-normal dark:text-slate-500">Enterprise Console</p>
              </div>
            )}
          </div>

          {!isCollapsed && (
            <div className="flex items-center gap-1 mt-4 pt-2 border-t border-stone-200 dark:border-neutral-800">
              <button
                onClick={() => handleTabClick('settings')}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-[11px] font-bold text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-700 dark:text-slate-400 dark:hover:bg-neutral-800 dark:hover:text-slate-200"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Help Center</span>
              </button>
              <button
                onClick={() => alert('Log out simulated successfully!')}
                className="p-2 rounded-lg text-rose-500 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:text-rose-400 dark:hover:bg-rose-950/20 dark:hover:text-rose-300"
                title="Logout"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Sidebar for Desktop */}
      <aside
        className={`hidden md:block h-screen sticky left-0 top-0 bg-white z-30 transition-all duration-300 shrink-0 dark:bg-neutral-900 ${sidebarWidthClass}`}
      >
        {sidebarContent}

        {/* Collapsed expansion button */}
        {isCollapsed && (
          <button
            onClick={() => setIsCollapsed(false)}
            className="absolute -right-3 top-7 p-1 rounded-full border border-stone-200 bg-white text-stone-500 shadow-sm transition-colors hover:text-stone-700 dark:border-neutral-850 dark:bg-neutral-900 dark:text-slate-400 dark:hover:text-slate-200"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
      </aside>

      {/* Sidebar for Mobile (Overlay drawer) */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-40 md:hidden flex">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-stone-900/40 backdrop-blur-xs dark:bg-neutral-950/40"
            />
            {/* Drawer side */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', ease: 'easeInOut', duration: 0.25 }}
              className="relative w-72 h-full z-50 shadow-2xl"
            >
              {sidebarContent}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
