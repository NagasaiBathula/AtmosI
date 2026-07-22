import React, { useState, useEffect } from 'react';
import { UserRole } from './types';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { CitizenDashboard } from './components/CitizenDashboard';
import { GovernmentDashboard } from './components/GovernmentDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { InteractiveMap } from './components/InteractiveMap';
import { RoleSelectorModal } from './components/RoleSelectorModal';
import { AiAssistantModal } from './components/AiAssistantModal';
import { AuthModal } from './components/AuthModal';
import { AlertsDrawer } from './components/AlertsDrawer';
import { AddFamilyModal } from './components/AddFamilyModal';
import { ReportPollutionModal } from './components/ReportPollutionModal';
import { CommandPalette } from './components/shared/CommandPalette';
import { SettingsDrawer, FeedbackSupportWidget } from './components/shared/CrossRoleComponents';
import { PersonalizationProvider } from './context/PersonalizationContext';
import { MOCK_ALERTS } from './data/mockData';

export function AppContent() {
  // Authentication & Session State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentRole, setCurrentRole] = useState<UserRole>('citizen');
  const [currentCity, setCurrentCity] = useState<string>('Hyderabad');
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [activeNav, setActiveNav] = useState<string>('home');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [landingSubSection, setLandingSubSection] = useState<string>('home');

  // Mobile sidebar drawer state
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  // Modals & Drawers
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [aiCopilotOpen, setAiCopilotOpen] = useState(false);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | 'welcome'>('login');
  const [addFamilyOpen, setAddFamilyOpen] = useState(false);
  const [reportPollutionOpen, setReportPollutionOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Unread alerts count
  const unreadAlertsCount = MOCK_ALERTS.filter((a) => !a.read).length;

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle Authentication Success & Automatic Role Redirection
  const handleLoginSuccess = (role: UserRole) => {
    setIsAuthenticated(true);
    setCurrentRole(role);
    setActiveTab('portal');
    setActiveNav('home');
  };

  // Handle Sign Out
  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentRole('citizen');
    setActiveTab('landing');
    setActiveNav('home');
  };

  // Open Auth Modal helper
  const handleOpenAuthModal = (mode: 'login' | 'register' = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  // Handle Sidebar Navigation selection
  const handleNavSelect = (navId: string) => {
    if (!isAuthenticated) {
      handleOpenAuthModal('login');
      return;
    }

    setActiveNav(navId);

    if (navId === 'my_area') {
      setActiveTab('map');
    } else if (navId === 'report') {
      setReportPollutionOpen(true);
    } else if (navId === 'alerts') {
      setAlertsOpen(true);
    } else if (navId === 'settings') {
      setSettingsOpen(true);
    } else {
      setActiveTab('portal');
    }
  };

  return (
    <div className="min-h-screen bg-[#0b101e] dark:bg-[#0b101e] text-slate-100 transition-colors font-sans selection:bg-blue-500 selection:text-white flex flex-col lg:flex-row">
      
      {/* Authenticated Left Sidebar (Only visible after login) */}
      {isAuthenticated && (
        <Sidebar
          currentRole={currentRole}
          activeNav={activeNav}
          onSelectNav={handleNavSelect}
          isOpenMobile={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
          onOpenAddFamily={() => setAddFamilyOpen(true)}
          onLogout={handleLogout}
        />
      )}

      {/* Main Right Content Layout */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen bg-[#0b101e]">
        
        {/* Top Header Bar (Public Marketing or Authenticated Internal) */}
        <Header
          isAuthenticated={isAuthenticated}
          currentRole={currentRole}
          currentCity={currentCity}
          onCityChange={setCurrentCity}
          onOpenRoleModal={() => setRoleModalOpen(true)}
          onOpenAiCopilot={() => setAiCopilotOpen(true)}
          onOpenAlerts={() => setAlertsOpen(true)}
          onOpenAuthModal={handleOpenAuthModal}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          onOpenSettings={() => setSettingsOpen(true)}
          unreadAlertsCount={unreadAlertsCount}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
          activeTab={activeTab}
          onTabChange={(tab) => {
            if (!isAuthenticated && tab !== 'landing') {
              handleOpenAuthModal('login');
              return;
            }
            setActiveTab(tab);
          }}
          onPublicNavSelect={(sec) => setLandingSubSection(sec)}
          onLogout={handleLogout}
        />

        {/* Main Viewport Container */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          
          {/* Public Landing Website (Unauthenticated) */}
          {(!isAuthenticated || activeTab === 'landing') && (
            <LandingPage
              onOpenAuthModal={handleOpenAuthModal}
              activeSubSection={landingSubSection}
              onSelectSubSection={setLandingSubSection}
            />
          )}

          {/* Authenticated Application Views (Only Accessible After Login) */}
          {isAuthenticated && activeTab !== 'landing' && (
            <>
              {/* Live Interactive Map View */}
              {activeTab === 'map' && (
                <InteractiveMap
                  currentCity={currentCity}
                  onCityChange={setCurrentCity}
                />
              )}

              {/* Role-Based Portal Dashboard */}
              {activeTab === 'portal' && (
                <div>
                  {currentRole === 'citizen' && (
                    <CitizenDashboard
                      currentCity={currentCity}
                      activeNav={activeNav}
                      onCityChange={setCurrentCity}
                      darkMode={darkMode}
                      onToggleDarkMode={() => setDarkMode(!darkMode)}
                      onOpenAiCopilot={() => setAiCopilotOpen(true)}
                      onNavigateTab={(tab) => {
                        if (tab === 'forecast') setActiveTab('portal');
                        if (tab === 'map') setActiveTab('map');
                      }}
                      onOpenAlerts={() => setAlertsOpen(true)}
                      onOpenReportModal={() => setReportPollutionOpen(true)}
                    />
                  )}

                  {currentRole === 'authority' && (
                    <GovernmentDashboard
                      currentCity={currentCity}
                      activeNav={activeNav}
                      onOpenAiCopilot={() => setAiCopilotOpen(true)}
                    />
                  )}

                  {currentRole === 'admin' && <AdminDashboard />}
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Role Selection Modal (For testing or explicit role switching) */}
      <RoleSelectorModal
        isOpen={roleModalOpen}
        onClose={() => setRoleModalOpen(false)}
        currentRole={currentRole}
        onSelectRole={(r) => {
          setCurrentRole(r);
          setIsAuthenticated(true);
          setActiveTab('portal');
        }}
      />

      {/* AI Copilot Modal */}
      <AiAssistantModal
        isOpen={aiCopilotOpen}
        onClose={() => setAiCopilotOpen(false)}
        currentRole={currentRole}
        currentCity={currentCity}
      />

      {/* Auth Account Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        currentRole={currentRole}
        onSelectRole={setCurrentRole}
        onCityChange={setCurrentCity}
        onLoginSuccess={handleLoginSuccess}
        initialMode={authModalMode}
      />

      {/* Add Family Protection Modal */}
      <AddFamilyModal
        isOpen={addFamilyOpen}
        onClose={() => setAddFamilyOpen(false)}
      />

      {/* Report Pollution Modal */}
      <ReportPollutionModal
        isOpen={reportPollutionOpen}
        onClose={() => setReportPollutionOpen(false)}
        currentCity={currentCity}
      />

      {/* Alerts Drawer */}
      <AlertsDrawer isOpen={alertsOpen} onClose={() => setAlertsOpen(false)} />

      {/* Global Command Palette (Ctrl+K) */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigateTab={(tab) => {
          if (!isAuthenticated) {
            handleOpenAuthModal('login');
            return;
          }
          setActiveTab(tab);
        }}
        onSelectRole={(r) => {
          setCurrentRole(r);
          setIsAuthenticated(true);
        }}
        onSelectCity={setCurrentCity}
        onOpenAiCopilotWithQuery={() => setAiCopilotOpen(true)}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
      />

      {/* Settings Drawer */}
      <SettingsDrawer
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />

      {/* Floating Feedback & Support Widget */}
      <FeedbackSupportWidget />
    </div>
  );
}

export function App() {
  return (
    <PersonalizationProvider>
      <AppContent />
    </PersonalizationProvider>
  );
}

export default App;
