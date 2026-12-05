import React, { useState, useEffect } from 'react';
import { ArenaProvider, useArena } from './context/ArenaContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { MobileNav } from './components/layout/MobileNav';
import { ToastNotification } from './components/common/ToastNotification';
import { LandingPage, ActiveSubscriptionInfo } from './components/landing/LandingPage';
import { WorkspaceAuthView } from './components/auth/WorkspaceAuthView';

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
import { CourseOwnerHubView } from './components/owner/CourseOwnerHubView';
import { JeopardyQuizView } from './components/jeopardy/JeopardyQuizView';
import { ClassroomToolkitView } from './components/toolkit/ClassroomToolkitView';
import { PrintableModuleView } from './components/printable/PrintableModuleView';

const MainContent: React.FC = () => {
  const { activeTab, activeSubTab, switchActiveTeacher, setActiveTab, addToast } = useArena();
  const [authStage, setAuthStage] = useState<'landing' | 'login' | 'workspace'>(() => {
    const hash = window.location.hash || '';
    try {
      const isEntered = localStorage.getItem('esa_entered_app') === 'true';
      const isPinVerified = localStorage.getItem('esa_pin_verified') === 'true';
      if (hash.startsWith('#/workspace/') && isEntered && isPinVerified) return 'workspace';
      if (hash === '#/login') return 'login';
      if (isEntered && isPinVerified && hash === '') return 'workspace';
    } catch {}
    return 'landing';
  });

  useEffect(() => {
    if (authStage === 'workspace' && !window.location.hash.startsWith('#/workspace/')) {
      const targetHash = activeSubTab
        ? `#/workspace/${activeTab}/${activeSubTab}`
        : `#/workspace/${activeTab || 'dashboard'}`;
      window.history.replaceState(null, '', targetHash);
    }
  }, [authStage, activeTab, activeSubTab]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '';
      if (hash.startsWith('#/workspace/')) {
        try {
          if (localStorage.getItem('esa_pin_verified') === 'true') {
            setAuthStage('workspace');
          } else {
            setAuthStage('login');
          }
        } catch {
          setAuthStage('login');
        }
      } else if (hash === '#/login') {
        setAuthStage('login');
      } else if (hash === '#/' || hash === '') {
        setAuthStage('landing');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleEnterApp = (subscription?: ActiveSubscriptionInfo) => {
    if (subscription) {
      addToast({
        type: 'info',
        title: `Paket ${subscription.planName} Dipilih`,
        message: 'Silakan login dengan akun demo lalu pilih salah satu dari 5 profil pengajar.'
      });
    }
    window.location.hash = '#/login';
    setAuthStage('login');
  };

  const handleAuthenticated = (teacherId: string, teacherName: string) => {
    switchActiveTeacher(teacherId);
    setActiveTab('dashboard');
    try {
      localStorage.setItem('esa_entered_app', 'true');
      localStorage.setItem('esa_pin_verified', 'true');
    } catch {}
    window.location.hash = '#/workspace/dashboard';
    setAuthStage('workspace');
    addToast({
      type: 'success',
      title: `Selamat Datang, ${teacherName}!`,
      message: 'Berhasil masuk ke Workspace Bright English Course.'
    });
  };

  const handleLogout = () => {
    try {
      localStorage.setItem('esa_entered_app', 'false');
      localStorage.removeItem('esa_course_logged_in');
      localStorage.removeItem('esa_pin_verified');
    } catch {}
    window.location.hash = '#/';
    setAuthStage('landing');
  };

  if (authStage === 'landing') {
    return (
      <>
        <LandingPage onEnterApp={handleEnterApp} />
        <ToastNotification />
      </>
    );
  }

  if (authStage === 'login') {
    return (
      <>
        <WorkspaceAuthView
          onBackToLanding={() => {
            window.location.hash = '#/';
            setAuthStage('landing');
          }}
          onAuthenticated={handleAuthenticated}
        />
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
      case 'jeopardy':
        return <JeopardyQuizView />;
      case 'classroom-toolkit':
        return <ClassroomToolkitView />;
      case 'printable-modules':
        return <PrintableModuleView />;
      case 'ai-assistant':
        return <TeacherAssistantView />;
      case 'owner-hub':
        return <CourseOwnerHubView />;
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
