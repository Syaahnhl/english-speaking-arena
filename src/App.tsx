import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { ArenaProvider, useArena } from './context/ArenaContext';
import { soundService } from './services/soundService';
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

const MainContent: React.FC = () => {
  const { activeTab, goBack, previousTabLabel, addToast } = useArena();
  const [showLanding, setShowLanding] = useState<boolean>(() => {
    try {
      return localStorage.getItem('esa_entered_app') !== 'true';
    } catch {
      return true;
    }
  });
  const [subscriptionInfo, setSubscriptionInfo] = useState<ActiveSubscriptionInfo | null>(() => {
    try {
      const raw = localStorage.getItem('esa_subscription_info');
      return raw ? (JSON.parse(raw) as ActiveSubscriptionInfo) : null;
    } catch {
      return null;
    }
  });

  const handleEnterApp = (subscription?: ActiveSubscriptionInfo) => {
    try {
      localStorage.setItem('esa_entered_app', 'true');
    } catch {}
    if (subscription) {
      setSubscriptionInfo(subscription);
      addToast({
        type: 'success',
        title: `Selamat Datang, ${subscription.courseName}!`,
        message: `Paket ${subscription.planName} siap digunakan di workspace.`
      });
    }
    setShowLanding(false);
  };

  const handleOpenLanding = () => {
    try {
      localStorage.setItem('esa_entered_app', 'false');
    } catch {}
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
      case 'teacher':
        return <TeacherDashboard />;
      case 'progress':
        return <ProfileProgressView />;
      default:
        return <StudentDashboard />;
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Top Navbar (Fixed at top, never scrolls) */}
      <Navbar
        onOpenLanding={handleOpenLanding}
        activePlanLabel={subscriptionInfo ? `${subscriptionInfo.planName} (${subscriptionInfo.courseName})` : null}
      />

      {/* Main Workspace with sidebar anchored to left */}
      <div className="flex-1 flex w-full min-h-0 overflow-hidden">
        {/* Desktop Sidebar (Fixed Left) */}
        <Sidebar />

        {/* Content Pane (Only this area scrolls) */}
        <main className="flex-1 h-full p-4 sm:p-6 lg:p-8 pb-24 lg:pb-12 overflow-y-auto">
          {activeTab !== 'dashboard' && (
            <div className="mb-4">
              <button
                type="button"
                onClick={() => {
                  soundService.playClick();
                  goBack();
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-xs text-xs font-extrabold transition-all active:scale-95"
              >
                <ArrowLeft className="w-4 h-4 text-blue-600" />
                <span>Kembali ke {previousTabLabel}</span>
              </button>
            </div>
          )}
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
