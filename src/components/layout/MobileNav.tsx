import React, { useState } from 'react';
import { useArena } from '../../context/ArenaContext';
import { 
  LayoutDashboard, 
  Layers, 
  Gauge, 
  Trophy, 
  MoreHorizontal, 
  ShoppingBag, 
  Theater, 
  Mic2, 
  GraduationCap, 
  UserCheck,
  X,
  Disc,
  Dices,
  Sparkles,
  Building2,
  Grid2X2,
  Wrench,
  Printer
} from 'lucide-react';

export const MobileNav: React.FC = () => {
  const { activeTab, setActiveTab, cart } = useArena();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const primaryItems = [
    { id: 'dashboard', label: 'Dasbor', icon: LayoutDashboard },
    { id: 'cards', label: 'Cards', icon: Layers },
    { id: 'reading', label: 'Reading Section', icon: Gauge },
    { id: 'arena', label: 'Arena', icon: Trophy },
  ];

  const moreItems = [
    { id: 'cart', label: 'Rangkaian Sesi (Cart)', icon: ShoppingBag, badge: cart.length > 0 ? `${cart.length}` : undefined },
    { id: 'roleplay', label: 'Roleplay Misi Rahasia', icon: Theater },
    { id: 'interactive', label: 'Studio Games Interaktif', icon: Mic2 },
    { id: 'spin-wheel', label: 'Spin Wheel Undian', icon: Disc },
    { id: 'quest', label: 'English Quest (Board Game)', icon: Dices },
    { id: 'jeopardy', label: 'Jeopardy! Quiz Show', icon: Grid2X2, badge: 'NEW' },
    { id: 'classroom-toolkit', label: 'Toolkit & Absensi Kelas', icon: Wrench },
    { id: 'printable-modules', label: 'Modul Cetak Mahasiswa', icon: Printer, badge: 'PDF' },
    { id: 'ai-assistant', label: 'Asisten AI Guru', icon: Sparkles, badge: 'AI' },
    { id: 'owner-hub', label: 'Portal Owner & Silabus', icon: Building2 },
    { id: 'teacher', label: 'Roster & Nilai Murid', icon: GraduationCap },
  ];

  return (
    <>
      {/* Bottom Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-2 py-2 flex items-center justify-around">
        {primaryItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setDrawerOpen(false);
              }}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
                isActive ? 'text-indigo-600 font-bold scale-105' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">{item.label}</span>
            </button>
          );
        })}

        {/* More Button */}
        <button
          onClick={() => setDrawerOpen(true)}
          className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
            drawerOpen || moreItems.some(m => m.id === activeTab)
              ? 'text-indigo-600 font-bold'
              : 'text-slate-500'
          }`}
        >
          <MoreHorizontal className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">Lainnya</span>
        </button>
      </nav>

      {/* Drawer for More items */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex flex-col justify-end">
          <div className="bg-white rounded-t-3xl p-6 shadow-float border-t border-slate-200 animate-slide-up max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="font-extrabold text-slate-900 text-base">Menu Pengajar & Fasilitator</h3>
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              {moreItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setDrawerOpen(false);
                    }}
                    className={`flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all ${
                      isActive
                        ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-bold'
                        : 'bg-slate-50/80 border-slate-200/80 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-5 h-5 text-indigo-600" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold truncate">{item.label}</div>
                    </div>
                    {item.badge && (
                      <span className="text-[10px] bg-indigo-600 text-white font-bold px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
