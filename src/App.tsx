import { useState, useRef, useEffect } from 'react';
import { ThemeProvider } from './components/ThemeContext';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { AnalyticsView } from './components/AnalyticsView';
import { UsersView, UsersViewRef } from './components/UsersView';
import { InventoryView, InventoryViewRef } from './components/InventoryView';
import { ReportsView } from './components/ReportsView';
import { SettingsView } from './components/SettingsView';
import { ActiveTab } from './types';
import { motion, AnimatePresence } from 'motion/react';

function DashboardShell() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Refs to trigger child component modals
  const usersViewRef = useRef<UsersViewRef>(null);
  const inventoryViewRef = useRef<InventoryViewRef>(null);

  // Handle triggered actions from Navbar or Quick Actions
  const triggerAddUserModal = () => {
    setActiveTab('users');
    // Allow state to update and UsersView to mount before triggering
    setTimeout(() => {
      usersViewRef.current?.openAddUserModal();
    }, 100);
  };

  const triggerAddInventoryModal = () => {
    setActiveTab('inventory');
    // Allow state to update and InventoryView to mount before triggering
    setTimeout(() => {
      inventoryViewRef.current?.openAddItemModal();
    }, 100);
  };

  const triggerAddReportModal = () => {
    setActiveTab('reports');
  };

  // Adjust sidebar collapse state based on window width
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarCollapsed(true);
      } else {
        setSidebarCollapsed(false);
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize(); // Initial setup
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView
            onNavigate={setActiveTab}
            onAddUserClick={triggerAddUserModal}
            onAddInventoryClick={triggerAddInventoryModal}
          />
        );
      case 'analytics':
        return <AnalyticsView />;
      case 'users':
        return <UsersView ref={usersViewRef} />;
      case 'inventory':
        return <InventoryView ref={inventoryViewRef} />;
      case 'reports':
        return <ReportsView />;
      case 'settings':
        return <SettingsView />;
    }
  };

  return (
    <div className="flex min-h-screen bg-stone-50 dark:bg-neutral-950 text-stone-900 dark:text-neutral-100 transition-colors duration-300">
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isCollapsed={sidebarCollapsed}
        setIsCollapsed={sidebarCollapsed => setSidebarCollapsed(sidebarCollapsed)}
        mobileOpen={mobileOpen}
        setMobileOpen={mobileOpen => setMobileOpen(mobileOpen)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar
          onMenuClick={() => setMobileOpen(true)}
          activeTab={activeTab}
          onCreateUserClick={triggerAddUserModal}
          onCreateInventoryClick={triggerAddInventoryModal}
          onCreateReportClick={triggerAddReportModal}
        />

        <main className="flex-1 overflow-y-auto p-6 md:p-8 max-w-7xl w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              {renderActiveView()}
            </motion.div>
          </AnimatePresence>

          {/* Footer Legal Section */}
          <footer className="mt-16 pt-6 border-t border-stone-200 dark:border-neutral-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs select-none">
            <p className="text-stone-400 dark:text-neutral-500 font-medium">
              © 2026 CorpAdmin Enterprise. All rights reserved.
            </p>
            <div className="flex items-center gap-6 font-semibold text-stone-400 hover:text-stone-600 dark:text-neutral-500 dark:hover:text-neutral-300">
              <a href="#" className="hover:underline transition-colors">Privacy Policy</a>
              <a href="#" className="hover:underline transition-colors">Terms of Service</a>
              <a href="#" className="hover:underline transition-colors">API Docs</a>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <DashboardShell />
    </ThemeProvider>
  );
}
