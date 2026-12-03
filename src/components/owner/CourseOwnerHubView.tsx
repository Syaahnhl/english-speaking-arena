import React, { useState } from 'react';
import { useArena } from '../../context/ArenaContext';
import { storageService } from '../../services/storageService';
import { soundService } from '../../services/soundService';
import { CourseSyllabusItem, ProficiencyLevel } from '../../types';
import {
  Building2,
  Users,
  BookOpen,
  Sparkles,
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  Upload,
  Trophy,
  BarChart3,
  Layers,
  GraduationCap
} from 'lucide-react';

const AVAILABLE_MODULES = [
  'Spin Wheel Undian',
  'Bank Speaking Cards',
  'Running Reading (Teleprompter)',
  'Reading with Expression',
  'Misi Rahasia (Improvisasi)',
  'Dialog Roleplay (2–3 Orang)',
  'Arena Duel 1v1',
  'Taboo / Hot Seat',
  'English Quest (Ular Tangga 1–30)',
  'Roster & Nilai Murid'
];

export const CourseOwnerHubView: React.FC = () => {
  const {
    teachers,
    students,
    courseBranding,
    updateCourseBranding,
    addToast,
    activeSubTab
  } = useArena();

  const allClassrooms = storageService.getAllClassrooms();

  const [subTab, setSubTab] = useState<'monitoring' | 'syllabus' | 'branding'>(
    activeSubTab === 'syllabus' ? 'syllabus' : activeSubTab === 'branding' ? 'branding' : 'monitoring'
  );

  // --- SYLLABUS STATE ---
  const [syllabus, setSyllabus] = useState<CourseSyllabusItem[]>(() => storageService.getSyllabusItems());
  const [newMeetingNum, setNewMeetingNum] = useState<number>(() => syllabus.length + 1);
  const [newTitle, setNewTitle] = useState('');
  const [newLevel, setNewLevel] = useState<ProficiencyLevel>('beginner');
  const [newModules, setNewModules] = useState<string[]>(['Bank Speaking Cards', 'Running Reading (Teleprompter)']);
  const [newNotes, setNewNotes] = useState('');

  // --- BRANDING STATE ---
  const [brandName, setBrandName] = useState(courseBranding.courseName);
  const [brandTagline, setBrandTagline] = useState(courseBranding.tagline);
  const [brandLogo, setBrandLogo] = useState<string | undefined>(courseBranding.logoDataUrl);

  const totalXpAllStudents = students.reduce((sum, s) => sum + (s.xp || 0), 0);

  const handleToggleSyllabus = (id: string) => {
    soundService.playClick();
    const updated = syllabus.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setSyllabus(updated);
    storageService.saveSyllabusItems(updated);
  };

  const handleAddSyllabus = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    soundService.playSuccess();

    const nextItem: CourseSyllabusItem = {
      id: `syl-${Date.now()}`,
      meetingNumber: newMeetingNum,
      title: newTitle.trim(),
      level: newLevel,
      modules: newModules.length > 0 ? newModules : ['Bank Speaking Cards'],
      notes: newNotes.trim() || 'Sesuaikan durasi dengan kondisi kelas.',
      completed: false
    };

    const updated = [...syllabus, nextItem].sort((a, b) => a.meetingNumber - b.meetingNumber);
    setSyllabus(updated);
    storageService.saveSyllabusItems(updated);
    setNewTitle('');
    setNewNotes('');
    setNewMeetingNum(updated.length + 1);
    addToast({
      type: 'success',
      title: 'Pertemuan Silabus Ditambahkan!',
      message: `Pertemuan #${nextItem.meetingNumber} siap diikuti seluruh tutor.`
    });
  };

  const handleDeleteSyllabus = (id: string) => {
    soundService.playClick();
    const updated = syllabus.filter(s => s.id !== id);
    setSyllabus(updated);
    storageService.saveSyllabusItems(updated);
  };

  const handleToggleModule = (mod: string) => {
    setNewModules(prev =>
      prev.includes(mod) ? prev.filter(m => m !== mod) : [...prev, mod]
    );
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 500 * 1024) {
      addToast({
        type: 'info',
        title: 'Ukuran Logo Terlalu Besar',
        message: 'Gunakan file gambar di bawah 500 KB.'
      });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setBrandLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveBranding = (e: React.FormEvent) => {
    e.preventDefault();
    soundService.playSuccess();
    updateCourseBranding({
      courseName: brandName.trim() || 'English Speaking Arena',
      tagline: brandTagline.trim() || 'Platform Mengajar Percakapan & Membaca',
      logoDataUrl: brandLogo
    });
    addToast({
      type: 'success',
      title: 'Branding Course Diperbarui!',
      message: 'Nama & logo kursus langsung tampil di Top Bar, Raport, dan Sertifikat.'
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn">
      {/* Header Banner (Soft Pastel Theme) */}
      <div className="rounded-3xl bg-gradient-to-r from-amber-50 via-sky-50 to-indigo-50 border border-blue-200/80 p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 border border-blue-200 text-[11px] font-extrabold text-blue-700 shadow-2xs">
            <Building2 className="w-3.5 h-3.5 text-amber-500" />
            <span>Portal Pemilik & Kepala Kurikulum Course</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Monitoring Tutor, Silabus & Branding Course
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
            Pantau aktivitas pengajar, standarisasi urutan materi pertemuan (Meeting 1–12), dan pasang logo lembaga kursus Anda sendiri.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white/90 px-4 py-2.5 rounded-2xl border border-blue-200/80 shadow-2xs">
          {courseBranding.logoDataUrl ? (
            <img src={courseBranding.logoDataUrl} alt="Logo" className="w-9 h-9 rounded-xl object-contain border border-slate-200 bg-white p-0.5" />
          ) : (
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
          )}
          <div>
            <div className="text-xs font-black text-slate-900">{courseBranding.courseName}</div>
            <div className="text-[10px] text-slate-500 font-semibold">
              {teachers.length} Guru • {allClassrooms.length} Kelas
            </div>
          </div>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-2xs w-fit">
        {[
          { id: 'monitoring', label: '1. Monitoring Owner', icon: BarChart3 },
          { id: 'syllabus', label: '2. Silabus Pertemuan (Meeting 1–12)', icon: BookOpen },
          { id: 'branding', label: '3. Custom Branding Course', icon: Sparkles }
        ].map(t => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                soundService.playClick();
                setSubTab(t.id as typeof subTab);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all ${
                active ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: MONITORING OWNER */}
      {subTab === 'monitoring' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Guru Aktif', val: teachers.length, icon: Users, color: 'text-blue-600 bg-blue-50 border-blue-200' },
              { label: 'Total Kelas Berjalan', val: allClassrooms.length, icon: Layers, color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
              { label: 'Total Murid Terdaftar', val: students.length, icon: GraduationCap, color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
              { label: 'Akumulasi XP Siswa', val: `${totalXpAllStudents} XP`, icon: Trophy, color: 'text-amber-600 bg-amber-50 border-amber-200' }
            ].map((kpi, idx) => {
              const Icon = kpi.icon;
              return (
                <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex items-center gap-3.5">
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center flex-shrink-0 ${kpi.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-slate-500">{kpi.label}</div>
                    <div className="text-xl font-black text-slate-900">{kpi.val}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Teacher Activity Breakdown */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
              <h3 className="font-black text-sm text-slate-900 flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-600" />
                <span>Ringkasan Pengajar di Course</span>
              </h3>
              <div className="space-y-2.5">
                {teachers.map(t => {
                  const tClasses = allClassrooms.filter(c => c.teacherId === t.id);
                  const tClassIds = tClasses.map(c => c.id);
                  const tStudents = students.filter(s => tClassIds.includes(s.classId));
                  return (
                    <div key={t.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-blue-600 text-white font-black text-xs flex items-center justify-center flex-shrink-0">
                          {t.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="font-extrabold text-xs text-slate-900 truncate">{t.name}</div>
                          <div className="text-[11px] text-slate-500 truncate">{t.subject || 'Bahasa Inggris'}</div>
                        </div>
                      </div>
                      <div className="text-right text-[11px] font-bold text-slate-600 flex-shrink-0">
                        <div>{tClasses.length} Kelas • {tStudents.length} Murid</div>
                        <div className="text-blue-600">{t.xp || 0} XP Pengajar</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Syllabus Progress Summary */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-sm text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-emerald-600" />
                  <span>Progres Silabus Kurikulum</span>
                </h3>
                <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                  {syllabus.filter(s => s.completed).length} / {syllabus.length} Selesai
                </span>
              </div>
              <div className="space-y-2">
                {syllabus.slice(0, 5).map(item => (
                  <div key={item.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-extrabold text-xs text-slate-900 truncate">
                        Pertemuan #{item.meetingNumber}: {item.title}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">
                        {item.modules.join(' • ')}
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase flex-shrink-0 ${
                      item.completed ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {item.completed ? 'Selesai' : 'Terjadwal'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SYLLABUS PLANNER */}
      {subTab === 'syllabus' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <form onSubmit={handleAddSyllabus} className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h3 className="font-black text-sm text-slate-900 flex items-center gap-2">
              <Plus className="w-4 h-4 text-blue-600" />
              <span>Tambah Paket Pertemuan</span>
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Pertemuan Ke-</label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={newMeetingNum}
                  onChange={(e) => setNewMeetingNum(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Level Tier</label>
                <select
                  value={newLevel}
                  onChange={(e) => setNewLevel(e.target.value as ProficiencyLevel)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-white"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Judul / Tema Pertemuan</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Misal: Ordering Food & Polite Requests"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Modul Aplikasi yang Dipakai</label>
              <div className="flex flex-wrap gap-1.5">
                {AVAILABLE_MODULES.map(mod => {
                  const active = newModules.includes(mod);
                  return (
                    <button
                      key={mod}
                      type="button"
                      onClick={() => handleToggleModule(mod)}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition-all ${
                        active
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {mod}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Catatan Panduan untuk Tutor</label>
              <textarea
                rows={2}
                value={newNotes}
                onChange={(e) => setNewNotes(e.target.value)}
                placeholder="Target kosakata atau instruksi khusus..."
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-xs transition-colors"
            >
              Simpan ke Silabus Course
            </button>
          </form>

          <div className="lg:col-span-8 space-y-3">
            {syllabus.map(item => (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border p-4 shadow-xs flex items-start justify-between gap-4 transition-all ${
                  item.completed ? 'border-emerald-200 bg-emerald-50/20' : 'border-slate-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => handleToggleSyllabus(item.id)}
                    className="mt-0.5 text-slate-400 hover:text-emerald-600 transition-colors"
                    title="Tandai Selesai / Belum"
                  >
                    {item.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </button>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-black uppercase">
                        Meeting #{item.meetingNumber}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold uppercase">
                        {item.level}
                      </span>
                      <h4 className={`font-black text-sm ${item.completed ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                        {item.title}
                      </h4>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {item.modules.map((m, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-bold">
                          {m}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-slate-600">{item.notes}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleDeleteSyllabus(item.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  title="Hapus Pertemuan"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: CUSTOM BRANDING */}
      {subTab === 'branding' && (
        <form onSubmit={handleSaveBranding} className="max-w-2xl bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
          <div>
            <h3 className="font-black text-base text-slate-900">Custom Branding Lembaga Kursus</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Nama dan logo ini otomatis tampil di pojok kiri atas aplikasi, Raport PDF siswa, serta Sertifikat kelulusan.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nama Lembaga Kursus</label>
              <input
                type="text"
                required
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="Contoh: Bright English Academy"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Tagline / Subjudul</label>
              <input
                type="text"
                value={brandTagline}
                onChange={(e) => setBrandTagline(e.target.value)}
                placeholder="Contoh: Interactive English Course & Speaking Studio"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Logo Lembaga Kursus (Opsional, max 500 KB)</label>
              <div className="flex flex-wrap items-center gap-4">
                {brandLogo ? (
                  <img src={brandLogo} alt="Preview Logo" className="w-16 h-16 rounded-2xl object-contain border border-slate-200 p-1 bg-slate-50" />
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black text-xl">
                    {(brandName || 'E').charAt(0).toUpperCase()}
                  </div>
                )}

                <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors">
                  <Upload className="w-4 h-4" />
                  <span>Upload Gambar Logo</span>
                  <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                </label>

                {brandLogo && (
                  <button
                    type="button"
                    onClick={() => setBrandLogo(undefined)}
                    className="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold"
                  >
                    Hapus Logo
                  </button>
                )}
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-sm transition-all"
          >
            Simpan Branding Course
          </button>
        </form>
      )}
    </div>
  );
};
