import React, { useState } from 'react';
import {
  Bell,
  Shield,
  User,
  CheckCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function SettingsView() {
  const [activeSubTab, setActiveSubTab] = useState<'profile' | 'security' | 'notifications'>('profile');
  const [profile, setProfile] = useState({
    name: 'Admin User',
    email: 'admin@corpadmin.com',
    role: 'Enterprise Administrator',
    company: 'CorpAdmin Inc.',
  });
  const [security, setSecurity] = useState({
    apiThrottle: 120,
    syncInterval: 30,
    twoFactor: true,
  });
  const [notifications, setNotifications] = useState({
    systemHealth: true,
    userSignups: true,
    securityFailures: true,
    deployments: false,
  });

  const [showToast, setShowToast] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-sans text-stone-900 dark:text-white tracking-tight">System Settings</h1>
        <p className="text-sm text-slate-500 dark:text-neutral-400">Configure global admin credentials, security firewalls, and logging throttles.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Navigation Tabs */}
        <div className="lg:col-span-1 flex flex-col gap-1 bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 p-3 rounded-2xl shadow-xs h-max">
          <button
            onClick={() => setActiveSubTab('profile')}
            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-bold text-left transition-colors cursor-pointer ${
              activeSubTab === 'profile'
                ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400'
                : 'text-slate-650 hover:bg-stone-50 dark:text-slate-400 dark:hover:bg-neutral-800'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile Settings</span>
          </button>
          <button
            onClick={() => setActiveSubTab('security')}
            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-bold text-left transition-colors cursor-pointer ${
              activeSubTab === 'security'
                ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400'
                : 'text-slate-650 hover:bg-stone-50 dark:text-slate-400 dark:hover:bg-neutral-800'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Security & API</span>
          </button>
          <button
            onClick={() => setActiveSubTab('notifications')}
            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-bold text-left transition-colors cursor-pointer ${
              activeSubTab === 'notifications'
                ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400'
                : 'text-slate-650 hover:bg-stone-50 dark:text-slate-400 dark:hover:bg-neutral-800'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>Notifications</span>
          </button>
        </div>

        {/* Configurations Forms Content */}
        <div className="lg:col-span-3 bg-white dark:bg-neutral-900 border border-stone-100 dark:border-neutral-800 p-6 rounded-2xl shadow-xs">
          {activeSubTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <h3 className="font-semibold text-base text-stone-900 dark:text-white border-b border-stone-100 dark:border-neutral-800 pb-3 mb-4">
                Personal Administrator Profile
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Administrator Name</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-850 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 text-stone-700 dark:text-stone-300"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Secure Email Address</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-850 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 text-stone-700 dark:text-stone-300"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Access Tier Role</label>
                  <input
                    type="text"
                    disabled
                    value={profile.role}
                    className="w-full px-3 py-2 bg-stone-100 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-850 rounded-lg text-xs focus:outline-none text-stone-400 font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Organization / Corp Name</label>
                  <input
                    type="text"
                    value={profile.company}
                    onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-850 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 text-stone-700 dark:text-stone-300"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100 dark:border-neutral-800 flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-xs font-bold rounded-lg text-white transition-all shadow-sm cursor-pointer"
                >
                  Save Profile Changes
                </button>
              </div>
            </form>
          )}

          {activeSubTab === 'security' && (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <h3 className="font-semibold text-base text-stone-900 dark:text-white border-b border-stone-100 dark:border-neutral-800 pb-3 mb-4">
                API Configuration & Access Protocols
              </h3>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Global API Throttle (req/min)</label>
                    <input
                      type="number"
                      value={security.apiThrottle}
                      onChange={(e) => setSecurity({ ...security, apiThrottle: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-850 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono text-stone-700 dark:text-stone-300"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Container Sync Interval (seconds)</label>
                    <input
                      type="number"
                      value={security.syncInterval}
                      onChange={(e) => setSecurity({ ...security, syncInterval: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-stone-50 dark:bg-neutral-950 border border-stone-200 dark:border-neutral-850 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono text-stone-700 dark:text-stone-300"
                    />
                  </div>
                </div>

                {/* Switch list */}
                <div className="flex items-center justify-between p-3 border border-stone-100 dark:border-neutral-800 rounded-lg bg-stone-50 dark:bg-neutral-950/40">
                  <div className="min-w-0 pr-4">
                    <p className="text-xs font-bold text-stone-900 dark:text-white">Require Multi-Factor Authentication</p>
                    <p className="text-[11px] text-stone-400 mt-0.5">Force all login attempts to fulfill secondary hardware authenticator tokens.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSecurity({ ...security, twoFactor: !security.twoFactor })}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      security.twoFactor ? 'bg-emerald-600' : 'bg-stone-300 dark:bg-neutral-800'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                        security.twoFactor ? 'translate-x-4' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100 dark:border-neutral-800 flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-xs font-bold rounded-lg text-white transition-all shadow-sm cursor-pointer"
                >
                  Save Firewall Limits
                </button>
              </div>
            </form>
          )}

          {activeSubTab === 'notifications' && (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <h3 className="font-semibold text-base text-stone-900 dark:text-white border-b border-stone-100 dark:border-neutral-800 pb-3 mb-4">
                Notification Channel Dispatches
              </h3>

              <div className="space-y-3">
                <label className="flex items-start gap-3 p-3 border border-stone-100 dark:border-neutral-800 rounded-lg hover:bg-stone-50 dark:hover:bg-neutral-950/20 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={notifications.systemHealth}
                    onChange={(e) => setNotifications({ ...notifications, systemHealth: e.target.checked })}
                    className="mt-0.5 h-4 w-4 rounded border-stone-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <div>
                    <p className="text-xs font-bold text-stone-900 dark:text-white">API and System Health alerts</p>
                    <p className="text-[11px] text-stone-400 mt-0.5">Receive warnings immediately when edge node latency peaks above 200ms.</p>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-3 border border-stone-100 dark:border-neutral-800 rounded-lg hover:bg-stone-50 dark:hover:bg-neutral-950/20 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={notifications.userSignups}
                    onChange={(e) => setNotifications({ ...notifications, userSignups: e.target.checked })}
                    className="mt-0.5 h-4 w-4 rounded border-stone-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <div>
                    <p className="text-xs font-bold text-stone-900 dark:text-white">New user registrations dispatch</p>
                    <p className="text-[11px] text-stone-400 mt-0.5">Get weekly condensed user lifecycle and signup origin logs.</p>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-3 border border-stone-100 dark:border-neutral-800 rounded-lg hover:bg-stone-50 dark:hover:bg-neutral-950/20 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={notifications.securityFailures}
                    onChange={(e) => setNotifications({ ...notifications, securityFailures: e.target.checked })}
                    className="mt-0.5 h-4 w-4 rounded border-stone-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <div>
                    <p className="text-xs font-bold text-stone-900 dark:text-white">Security firewall events</p>
                    <p className="text-[11px] text-stone-400 mt-0.5">Alert instantly when more than 3 failed login attempts lock a user ip.</p>
                  </div>
                </label>
              </div>

              <div className="pt-4 border-t border-stone-100 dark:border-neutral-800 flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-xs font-bold rounded-lg text-white transition-all shadow-sm cursor-pointer"
                >
                  Save Preferences
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Save Profile Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 border border-slate-800 dark:border-slate-200 z-50 text-xs font-bold"
          >
            <CheckCircle className="w-4 h-4 text-emerald-500" />
            <span>Settings stored securely on decentralized cluster</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
