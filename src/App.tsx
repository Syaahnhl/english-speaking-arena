import React, { useState, useEffect } from 'react';
import { ArenaProvider, useArena } from './context/ArenaContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { MobileNav } from './components/layout/MobileNav';
import { ToastNotification } from './components/common/ToastNotification';
import { LandingPage, ActiveSubscriptionInfo } from './components/landing/LandingPage';

// Pages / Views
import { StudentDashboard } from './components/dashboard/StudentDashboard';
import { SpeakingCardsView } from './components/speaking-cards/SpeakingCardsView';
import { SpeakingCartView } from './components/speaking-cart/SpeakingCartView';
import { RoleplayView } from './components/roleplay/RoleplayView';
import { RunningReadingView } from './components/running-reading/RunningReadingView';
import { SpeakingArenaView } from './components/arena/SpeakingArenaView';
import { InteractiveHubView } from './components/interactive/InteractiveHubView';
import { SpinWheelView } from './components/spin-wheel/SpinWheelView';
import { EnglishQuestView } from './components/english-quest/EnglishQuestView';
import { TeacherDashboard } from './components/teacher/TeacherDashboard';
import { ProfileProgressView } from './components/profile/ProfileProgressView';
import { TeacherAssistantView } from './components/ai-assistant/TeacherAssistantView';

const MainContent: React.FC = () => {
  const { activeTab, activeSubTab, addToast } = useArena();
  const [showLanding, setShowLanding] = useState<boolean>(() => {
    const hash = window.location.hash || '';
    if (hash.startsWith('#/workspace/')) return false;
    try {
      return localStorage.getItem('esa_entered_app') !== 'true';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!showLanding && !window.location.hash.startsWith('#/workspace/')) {
      const targetHash = activeSubTab
        ? `#/workspace/${activeTab}/${activeSubTab}`
        : `#/workspace/${activeTab || 'dashboard'}`;
      window.history.replaceState(null, '', targetHash);
    }
  }, [showLanding, activeTab, activeSubTab]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '';
      if (hash.startsWith('#/workspace/')) {
        setShowLanding(false);
      } else if (hash === '#/' || hash === '') {
        setShowLanding(true);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleEnterApp = (subscription?: ActiveSubscriptionInfo) => {
    try {
      localStorage.setItem('esa_entered_app', 'true');
    } catch {}
    const targetHash = activeSubTab
      ? `#/workspace/${activeTab}/${activeSubTab}`
      : `#/workspace/${activeTab || 'dashboard'}`;
    window.location.hash = targetHash;

    if (subscription) {
      addToast({
        type: 'success',
        title: `Selamat Datang, ${subscription.courseName}!`,
        message: `Paket ${subscription.planName} siap digunakan di workspace.`
      });
    }
    setShowLanding(false);
  };

  const handleLogout = () => {
    try {
      localStorage.setItem('esa_entered_app', 'false');
    } catch {}
    window.location.hash = '#/';
    setShowLanding(true);
  };

  if (showLanding) {
    return (
      <>
        <LandingPage onEnterApp={handleEnterApp} />
        <ToastNotification />
      </>
    );
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <StudentDashboard />;
      case 'cards':
        return <SpeakingCardsView />;
      case 'cart':
        return <SpeakingCartView />;
      case 'roleplay':
        return <RoleplayView />;
      case 'reading':
        return <RunningReadingView />;
      case 'arena':
        return <SpeakingArenaView />;
      case 'interactive':
        return <InteractiveHubView />;
      case 'spin-wheel':
        return <SpinWheelView />;
      case 'quest':
        return <EnglishQuestView />;
      case 'ai-assistant':
        return <TeacherAssistantView />;
      case 'teacher':
        return <TeacherDashboard />;
      case 'progress':
        return <ProfileProgressView onLogout={handleLogout} />;
      default:
        return <StudentDashboard />;
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Top Navbar (Fixed at top, never scrolls) */}
      <Navbar />

      {/* Main Workspace with sidebar anchored to left */}
      <div className="flex-1 flex w-full min-h-0 overflow-hidden">
        {/* Desktop Sidebar (Fixed Left) */}
        <Sidebar />

        {/* Content Pane (Only this area scrolls) */}
        <main className="flex-1 h-full p-4 sm:p-6 lg:p-8 pb-24 lg:pb-12 overflow-y-auto">
          {renderActiveView()}
        </main>
      </div>

      {/* Mobile Navigation */}
      <MobileNav />

      {/* Reactive Toasts */}
      <ToastNotification />
    </div>
  );
};

export function App() {
  return (
    <ArenaProvider>
      <MainContent />
    </ArenaProvider>
  );
}

export default App;
