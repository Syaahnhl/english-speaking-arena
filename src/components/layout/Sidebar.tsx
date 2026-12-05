import React, { useState, useEffect } from 'react';
import { useArena } from '../../context/ArenaContext';
import { 
  LayoutDashboard, 
  Layers, 
  ShoppingBag, 
  Theater, 
  Trophy, 
  Mic2, 
  GraduationCap, 
  Gauge,
  UserCheck,
  ChevronDown,
  ChevronRight,
  Disc,
  Dices,
  Sparkles,
  Building2,
  Grid2X2,
  Wrench,
  Printer
} from 'lucide-react';

interface SubNavItem {
  id: string;
  label: string;
}

interface NavItem {
  id: string;
  label: string;
  sublabel?: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  highlight?: boolean;
  subItems?: SubNavItem[];
}

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, activeSubTab, navigateTo, cart, activeClassId, setActiveClassId, classrooms, activeTeacher } = useArena();
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({
    reading: true,
    roleplay: true
  });

  useEffect(() => {
    setOpenMenus(prev => ({ ...prev, [activeTab]: true }));
  }, [activeTab]);
  const currentClass = classrooms.find(c => c.id === activeClassId) || classrooms[0];

  const teacherNavItems: NavItem[] = [
    { 
      id: 'dashboard', 
      label: 'Dasbor Pengajar', 
      sublabel: 'Pusat Fasilitasi Kelas',
      icon: LayoutDashboard 
    },
    { 
      id: 'cards', 
      label: 'Bank Speaking Cards', 
      sublabel: 'Kartu Pemantik Bicara',
      icon: Layers 
    },
    { 
      id: 'cart', 
      label: 'Rangkaian Sesi (Cart)', 
      sublabel: 'Alur Sesi 3 Babak',
      icon: ShoppingBag,
      badge: cart.length > 0 ? `${cart.length}` : undefined 
    },
    { 
      id: 'reading', 
      label: 'Reading Section', 
      sublabel: 'Running Reading & Expression',
      icon: Gauge,
      highlight: true,
      subItems: [
        { id: 'reading', label: '1. Running Reading' },
        { id: 'expression', label: '2. Reading with Expression' }
      ]
    },
    { 
      id: 'roleplay', 
      label: 'Roleplay Misi Rahasia', 
      sublabel: 'Misi Rahasia & Dialog 2-3 Org',
      icon: Theater,
      subItems: [
        { id: 'secret', label: '1. Misi Rahasia (Improvisasi)' },
        { id: 'scripted', label: '2. Dialog Roleplay (2–3 Orang)' }
      ]
    },
    { 
      id: 'arena', 
      label: 'Arena & Turnamen Kelas', 
      sublabel: 'Duel 1v1 & Leaderboard',
      icon: Trophy 
    },
    { 
      id: 'interactive', 
      label: 'Studio Games Interaktif', 
      sublabel: '7 Games & Pemanasan',
      icon: Mic2,
      subItems: [
        { id: 'taboo', label: 'Taboo / Hot Seat' },
        { id: 'yes-and', label: 'Yes, And... Improv' },
        { id: '432', label: 'Teknik 4/3/2' },
        { id: 'speed-talk', label: 'Speed Talking' },
        { id: 'shadowing', label: 'Shadowing Studio' },
        { id: 'visual-story', label: 'Visual Storytelling' },
        { id: 'tongue-twister', label: 'Tongue Twister' }
      ]
    },
    { 
      id: 'spin-wheel', 
      label: 'Spin Wheel Undian', 
      sublabel: 'Roda Acak Siswa & Topik',
      icon: Disc 
    },
    { 
      id: 'quest', 
      label: 'English Quest', 
      sublabel: 'Ular Tangga 1–30',
      icon: Dices,
      badge: 'GAME'
    },
    {
      id: 'jeopardy',
      label: 'Jeopardy! Quiz Show',
      sublabel: 'Kuis Papan Poin Kelompok',
      icon: Grid2X2,
      badge: 'NEW'
    },
    {
      id: 'classroom-toolkit',
      label: 'Toolkit & Absensi Kelas',
      sublabel: 'Kelompok, Absen & Soundboard',
      icon: Wrench,
      subItems: [
        { id: 'teams', label: 'Acak Kelompok & Skor Tim' },
        { id: 'attendance', label: 'Absensi Cepat Kelas' },
        { id: 'sound-timer', label: 'Soundboard & Timer' }
      ]
    },
    {
      id: 'printable-modules',
      label: 'Modul Cetak Mahasiswa',
      sublabel: 'Workbook & Handout Siap Print',
      icon: Printer,
      badge: 'PDF'
    },
    {
      id: 'ai-assistant',
      label: 'Asisten AI Guru',
      sublabel: 'Buat Soal & Materi Course',
      icon: Sparkles,
      badge: 'AI'
    },
    {
      id: 'owner-hub',
      label: 'Portal Owner & Silabus',
      sublabel: 'Monitoring, Kurikulum & Logo',
      icon: Building2,
      subItems: [
        { id: 'monitoring', label: 'Monitoring Tutor & Kelas' },
        { id: 'syllabus', label: 'Silabus Pertemuan (1–12)' },
        { id: 'branding', label: 'Custom Branding Course' }
      ]
    },
    { 
      id: 'teacher', 
      label: 'Roster & Nilai Murid', 
      sublabel: 'Catat Poin & Partisipasi',
      icon: GraduationCap,
      subItems: [
        { id: 'roster', label: 'Daftar Murid' },
        { id: 'rubric', label: 'Rubrik Nilai Langsung' }
      ]
    }
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r border-slate-200 bg-white h-full overflow-y-auto p-3 select-none flex-shrink-0">
      {/* Current Active Class Badge at Top of Sidebar */}
      <div className="mb-3 p-3 bg-slate-50 hover:bg-slate-100/80 rounded-xl border border-slate-200 transition-colors">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-100/80 px-2 py-0.5 rounded">
              Kelas Aktif
            </span>
            {currentClass?.level && (
              <span className="text-[10px] font-extrabold uppercase text-white bg-blue-600 px-1.5 py-0.5 rounded">
                {currentClass.level}
              </span>
            )}
          </div>
          <span className="text-xs font-semibold text-slate-500">
            {currentClass ? `${currentClass.studentCount} Murid` : '0 Murid'}
          </span>
        </div>
        
        {classrooms.length > 1 ? (
          <div className="relative">
            <select
              value={activeClassId}
              onChange={(e) => setActiveClassId(e.target.value)}
              className="w-full text-xs font-bold text-slate-800 bg-transparent pr-6 py-1 appearance-none cursor-pointer focus:outline-none truncate"
            >
              {classrooms.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-0 top-1.5 pointer-events-none" />
          </div>
        ) : (
          <h4 className="font-bold text-xs text-slate-900 truncate" title={currentClass?.name}>
            {currentClass?.name || 'Belum Ada Kelas'}
          </h4>
        )}
        <p className="text-[11px] text-slate-500 truncate mt-0.5">
          Pengajar: <span className="font-medium text-slate-700">{activeTeacher?.name || 'Teacher 1'}</span>
        </p>
      </div>

      {/* Main Navigation Items */}
      <nav className="space-y-1">
        {teacherNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const hasSubItems = Boolean(item.subItems && item.subItems.length > 0);
          const isExpanded = hasSubItems && Boolean(openMenus[item.id]);

          return (
            <div
              key={item.id}
              className="space-y-1"
            >
              <button
                onClick={() => {
                  if (hasSubItems) {
                    if (isActive) {
                      setOpenMenus(prev => ({ ...prev, [item.id]: !prev[item.id] }));
                    } else {
                      setOpenMenus(prev => ({ ...prev, [item.id]: true }));
                      navigateTo(item.id, item.subItems?.[0]?.id || null);
                    }
                  } else {
                    navigateTo(item.id, null);
                  }
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-150 text-left ${
                  isActive
                    ? 'bg-blue-600 text-white font-semibold shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`p-1.5 rounded-lg flex-shrink-0 ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold truncate leading-tight">{item.label}</span>
                    {item.sublabel && (
                      <span className={`block text-[10px] truncate leading-tight mt-0.5 ${
                        isActive ? 'text-blue-100' : 'text-slate-400'
                      }`}>
                        {item.sublabel}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1 flex-shrink-0">
                  {item.badge && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isActive ? 'bg-white text-blue-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {item.badge}
                    </span>
                  )}

                  {item.highlight && !isActive && !hasSubItems && (
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                  )}

                  {hasSubItems && (
                    <ChevronRight
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isExpanded ? 'rotate-90' : ''
                      } ${isActive ? 'text-blue-100' : 'text-slate-400'}`}
                    />
                  )}
                </div>
              </button>

              {/* Expandable Sub-options on Hover or Active */}
              {isExpanded && item.subItems && (
                <div className="ml-5 pl-3 border-l-2 border-blue-200 space-y-0.5 py-0.5 animate-fadeIn">
                  {item.subItems.map((sub, idx) => {
                    const isSubActive = isActive && (activeSubTab === sub.id || (!activeSubTab && idx === 0));
                    return (
                      <button
                        key={sub.id}
                        onClick={() => navigateTo(item.id, sub.id)}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all flex items-center gap-1.5 ${
                          isSubActive
                            ? 'bg-blue-50 text-blue-700 font-bold'
                            : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                          isSubActive ? 'bg-blue-600' : 'bg-slate-300'
                        }`} />
                        <span className="truncate">{sub.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer Support Info */}
      <div className="mt-auto pt-3 border-t border-slate-200 text-[11px] text-slate-400 text-center">
        <span>Arena Bicara • Mode Pengajar</span>
      </div>
    </aside>
  );
};
