import React, { useState, useEffect } from 'react';
import { useArena } from '../../context/ArenaContext';
import { LevelSelector } from './LevelSelector';
import { speechService, SpeechAccent } from '../../services/speechService';
import { 
  Volume2, 
  VolumeX, 
  GraduationCap,
  LogOut
} from 'lucide-react';

interface NavbarProps {
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onLogout }) => {
  const { 
    user, 
    soundEnabled, 
    toggleSound, 
    activeTab,
    setActiveTab 
  } = useArena();

  const [accent, setAccent] = useState<SpeechAccent>(() => speechService.getAccent());

  useEffect(() => {
    return speechService.subscribe(() => {
      setAccent(speechService.getAccent());
    });
  }, []);

  return (
    <header className="flex-shrink-0 z-30 bg-white border-b border-slate-200/90 px-4 lg:px-6 py-2.5 transition-colors">
      <div className="w-full flex items-center justify-between gap-4">
        {/* Brand / Logo */}
        <div 
          onClick={() => setActiveTab('dashboard')} 
          className="flex items-center gap-3 cursor-pointer select-none group"
        >
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm group-hover:bg-blue-700 transition-colors">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-sm sm:text-base tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
              English Speaking Arena
            </h1>
            <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
              Platform Mengajar Percakapan & Membaca
            </p>
          </div>
        </div>

        {/* Right Section: Level Selector, Sound Toggle, Teacher Profile Pill, Logout */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Level Switcher */}
          <div className="hidden sm:block">
            <LevelSelector />
          </div>

          {/* Voice Accent Switcher: US vs UK */}
          <div
            className="flex items-center p-0.5 rounded-xl bg-slate-100 border border-slate-200 text-[11px] font-bold"
            title={`Suara Aktif: ${speechService.getActiveVoiceName()}`}
          >
            <button
              type="button"
              onClick={() => speechService.setAccent('US', true)}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                accent === 'US'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Gunakan Suara English American (US)"
            >
              🇺🇸 US
            </button>
            <button
              type="button"
              onClick={() => speechService.setAccent('UK', true)}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                accent === 'UK'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Gunakan Suara English British (UK)"
            >
              🇬🇧 UK
            </button>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-all border border-transparent hover:border-slate-200"
            title={soundEnabled ? 'Matikan Efek Suara' : 'Nyalakan Efek Suara'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-blue-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          </button>

          {/* Active Teacher Profile Button (Profil Guru & Kelas) */}
          <button
            onClick={() => setActiveTab('progress')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
              activeTab === 'progress'
                ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                : 'bg-slate-100 hover:bg-slate-200/80 border-slate-200 text-slate-800'
            }`}
            title="Buka Profil Guru & Kelas"
          >
            <div className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold ${
              activeTab === 'progress' ? 'bg-white text-blue-600' : 'bg-blue-600 text-white'
            }`}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <span className="max-w-[130px] truncate">{user.name}</span>
          </button>

          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold transition-all"
              title="Keluar dari Workspace (Logout)"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Level selector */}
      <div className="mt-2 pt-2 border-t border-slate-100 sm:hidden flex justify-center">
        <LevelSelector />
      </div>
    </header>
  );
};
