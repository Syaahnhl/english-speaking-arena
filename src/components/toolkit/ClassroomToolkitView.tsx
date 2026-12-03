import React, { useState, useEffect } from 'react';
import { useArena } from '../../context/ArenaContext';
import { soundService } from '../../services/soundService';
import {
  Users,
  Shuffle,
  CheckCircle2,
  Clock,
  Volume2,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Minus,
  ClipboardCheck,
  Sparkles,
  Trophy
} from 'lucide-react';

type AttendanceStatus = 'hadir' | 'izin' | 'alpha';

interface GeneratedGroup {
  id: string;
  name: string;
  members: string[];
  score: number;
  color: string;
}

const GROUP_COLORS = ['#2563EB', '#E11D48', '#059669', '#D97706'];

export const ClassroomToolkitView: React.FC = () => {
  const { activeClassStudents, classrooms, activeClassId, addToast, activeSubTab } = useArena();
  const currentClass = classrooms.find(c => c.id === activeClassId) || classrooms[0];

  const [subTab, setSubTab] = useState<'teams' | 'attendance' | 'sound-timer'>(
    activeSubTab === 'attendance' ? 'attendance' : activeSubTab === 'sound-timer' ? 'sound-timer' : 'teams'
  );

  // --- 1. TEAM GENERATOR & SCOREBOARD ---
  const [groupCount, setGroupCount] = useState<number>(2);
  const [customNames, setCustomNames] = useState<string>('Aufa, Nadia, Rizky, Clara, Bima, Salsa, Dani, Maya');
  const [groups, setGroups] = useState<GeneratedGroup[]>([]);

  const handleGenerateGroups = () => {
    soundService.playSuccess();
    const pool =
      activeClassStudents.length >= 2
        ? activeClassStudents.map(s => s.name)
        : customNames
            .split(',')
            .map(s => s.trim())
            .filter(Boolean);

    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const created: GeneratedGroup[] = Array.from({ length: groupCount }, (_, i) => ({
      id: `grp-${i}`,
      name: `Kelompok ${String.fromCharCode(65 + i)}`,
      members: [],
      score: 0,
      color: GROUP_COLORS[i]
    }));

    shuffled.forEach((name, idx) => {
      created[idx % groupCount].members.push(name);
    });

    setGroups(created);
  };

  const handleUpdateGroupScore = (idx: number, delta: number) => {
    if (delta > 0) soundService.playPop();
    else soundService.playClick();
    setGroups(prev =>
      prev.map((g, i) => (i === idx ? { ...g, score: Math.max(0, g.score + delta) } : g))
    );
  };

  // --- 2. QUICK ATTENDANCE ---
  const todayKey = new Date().toISOString().split('T')[0];
  const storageKey = `esa_attendance_${activeClassId || 'default'}_${todayKey}`;

  const [attendanceMap, setAttendanceMap] = useState<Record<string, AttendanceStatus>>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      setAttendanceMap(raw ? JSON.parse(raw) : {});
    } catch {
      setAttendanceMap({});
    }
  }, [storageKey]);

  const setStudentAttendance = (studentId: string, status: AttendanceStatus) => {
    soundService.playClick();
    const next = { ...attendanceMap, [studentId]: status };
    setAttendanceMap(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {}
  };

  const handleMarkAllPresent = () => {
    soundService.playSuccess();
    const next: Record<string, AttendanceStatus> = {};
    activeClassStudents.forEach(s => {
      next[s.id] = 'hadir';
    });
    setAttendanceMap(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {}
    addToast({
      type: 'success',
      title: 'Semua Hadir!',
      message: `Absensi ${activeClassStudents.length} murid tersimpan untuk hari ini.`
    });
  };

  const hadirCount = activeClassStudents.filter(s => attendanceMap[s.id] === 'hadir').length;
  const izinCount = activeClassStudents.filter(s => attendanceMap[s.id] === 'izin').length;
  const alphaCount = activeClassStudents.filter(s => attendanceMap[s.id] === 'alpha').length;

  // --- 3. SOUNDBOARD & QUICK CLASS TIMER ---
  const [timerDuration, setTimerDuration] = useState<number>(60);
  const [timerLeft, setTimerLeft] = useState<number>(60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!timerRunning) return;
    const t = setInterval(() => {
      setTimerLeft(prev => {
        if (prev <= 1) {
          clearInterval(t);
          setTimerRunning(false);
          soundService.playBuzzer();
          return 0;
        }
        if (prev <= 4) soundService.playTick();
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [timerRunning]);

  const selectTimerPreset = (sec: number) => {
    soundService.playClick();
    setTimerRunning(false);
    setTimerDuration(sec);
    setTimerLeft(sec);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn">
      {/* Pastel Header */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-50 via-sky-50 to-indigo-50 border border-emerald-200/80 p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-emerald-200 text-emerald-700 text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Teacher Daily Classroom Utilities</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            Toolkit Kelas: Kelompok, Absensi & Soundboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Acak kelompok & skor tim otomatis, absen kehadiran siswa dalam 10 detik, serta timer & efek suara cepat untuk guru.
          </p>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-2xs w-fit">
        {[
          { id: 'teams', label: '1. Acak Kelompok & Skor Tim', icon: Users },
          { id: 'attendance', label: '2. Absensi Cepat Kelas', icon: ClipboardCheck },
          { id: 'sound-timer', label: '3. Soundboard & Timer Kelas', icon: Volume2 }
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

      {/* TAB 1: TEAM GENERATOR & SCOREBOARD */}
      {subTab === 'teams' && (
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-black text-sm text-slate-900">Pengacak Kelompok Otomatis</h2>
                <p className="text-xs text-slate-500">
                  {activeClassStudents.length >= 2
                    ? `Menggunakan ${activeClassStudents.length} siswa dari kelas ${currentClass?.name || 'aktif'}.`
                    : 'Kelas belum memiliki >=2 siswa; menggunakan daftar nama di bawah (bisa diedit).'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {[2, 3, 4].map(cnt => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => {
                      soundService.playClick();
                      setGroupCount(cnt);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                      groupCount === cnt
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    {cnt} Tim
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleGenerateGroups}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black flex items-center gap-1.5 shadow-xs"
                >
                  <Shuffle className="w-4 h-4" />
                  <span>Acak Kelompok!</span>
                </button>
              </div>
            </div>

            {activeClassStudents.length < 2 && (
              <input
                type="text"
                value={customNames}
                onChange={(e) => setCustomNames(e.target.value)}
                placeholder="Pisahkan nama murid dengan koma: Aufa, Nadia, Rizky..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
              />
            )}
          </div>

          {groups.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {groups.map((grp, idx) => (
                <div key={grp.id} className="bg-white rounded-2xl border-2 border-slate-200 p-4 shadow-xs space-y-3 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span
                        className="px-3 py-1 rounded-xl text-white text-xs font-black"
                        style={{ backgroundColor: grp.color }}
                      >
                        {grp.name}
                      </span>
                      <span className="font-mono font-black text-lg text-slate-900 flex items-center gap-1">
                        <Trophy className="w-4 h-4 text-amber-500" />
                        {grp.score}
                      </span>
                    </div>

                    <ul className="space-y-1 text-xs font-semibold text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                      {grp.members.map((m, mi) => (
                        <li key={mi} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-1.5 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleUpdateGroupScore(idx, -5)}
                      className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-extrabold flex items-center gap-0.5"
                    >
                      <Minus className="w-3 h-3" />5
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateGroupScore(idx, 10)}
                      className="flex-1 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-extrabold flex items-center justify-center gap-0.5"
                    >
                      <Plus className="w-3 h-3" />10
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateGroupScore(idx, 25)}
                      className="flex-1 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold flex items-center justify-center gap-0.5"
                    >
                      <Plus className="w-3 h-3" />25
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: QUICK ATTENDANCE */}
      {subTab === 'attendance' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h2 className="font-black text-sm text-slate-900">
                Absensi Hari Ini ({todayKey}) • {currentClass?.name || 'Kelas Aktif'}
              </h2>
              <p className="text-xs text-slate-500">
                Hadir: <strong className="text-emerald-700">{hadirCount}</strong> • Izin: <strong className="text-amber-700">{izinCount}</strong> • Alpha: <strong className="text-rose-700">{alphaCount}</strong>
              </p>
            </div>
            {activeClassStudents.length > 0 && (
              <button
                type="button"
                onClick={handleMarkAllPresent}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Tandai Semua Hadir</span>
              </button>
            )}
          </div>

          {activeClassStudents.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-300">
              Belum ada siswa di kelas ini. Tambahkan siswa terlebih dahulu di menu <strong>Profil Guru & Kelas</strong> (kanan atas).
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {activeClassStudents.map((st, idx) => {
                const status = attendanceMap[st.id];
                return (
                  <div key={st.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 text-xs font-bold text-slate-400">{idx + 1}.</span>
                      <span className="font-bold text-sm text-slate-900">{st.name}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {[
                        { id: 'hadir', label: 'Hadir', activeClass: 'bg-emerald-600 text-white border-emerald-600' },
                        { id: 'izin', label: 'Izin', activeClass: 'bg-amber-500 text-white border-amber-500' },
                        { id: 'alpha', label: 'Alpha', activeClass: 'bg-rose-600 text-white border-rose-600' }
                      ].map(opt => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setStudentAttendance(st.id, opt.id as AttendanceStatus)}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-all ${
                            status === opt.id
                              ? opt.activeClass
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: SOUNDBOARD & QUICK CLASS TIMER */}
      {subTab === 'sound-timer' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Soundboard */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h2 className="font-black text-sm text-slate-900 flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-blue-600" />
              <span>Soundboard Efek Suara Guru</span>
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => soundService.playSuccess()}
                className="p-4 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-black text-xs text-left space-y-1 transition-all active:scale-95"
              >
                <span className="text-xl block">✅</span>
                <span>Jawaban Benar!</span>
              </button>
              <button
                type="button"
                onClick={() => soundService.playWinFanfare()}
                className="p-4 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-black text-xs text-left space-y-1 transition-all active:scale-95"
              >
                <span className="text-xl block">🎉</span>
                <span>Fanfare Juara!</span>
              </button>
              <button
                type="button"
                onClick={() => soundService.playBuzzer()}
                className="p-4 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-900 font-black text-xs text-left space-y-1 transition-all active:scale-95"
              >
                <span className="text-xl block">❌</span>
                <span>Buzzer Salah / Waktu Habis</span>
              </button>
              <button
                type="button"
                onClick={() => soundService.playCardDraw()}
                className="p-4 rounded-2xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-900 font-black text-xs text-left space-y-1 transition-all active:scale-95"
              >
                <span className="text-xl block">🃏</span>
                <span>Buka Kartu / Giliran</span>
              </button>
            </div>
          </div>

          {/* Quick Timer */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4 text-center">
            <h2 className="font-black text-sm text-slate-900 flex items-center justify-center gap-2">
              <Clock className="w-4 h-4 text-indigo-600" />
              <span>Timer Diskusi & Presentasi Kelas</span>
            </h2>

            <div className={`py-6 rounded-2xl border-2 font-mono font-black text-5xl ${
              timerLeft <= 5 && timerRunning
                ? 'bg-rose-50 border-rose-300 text-rose-600 animate-pulse'
                : 'bg-sky-50/70 border-sky-200 text-slate-900'
            }`}>
              {formatTimer(timerLeft)}
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              {[30, 60, 120, 180, 300].map(sec => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => selectTimerPreset(sec)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                    timerDuration === sec
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  {sec < 60 ? `${sec} dtk` : `${sec / 60} mnt`}
                </button>
              ))}
            </div>

            <div className="flex justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  soundService.playClick();
                  setTimerRunning(r => !r);
                }}
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black flex items-center gap-1.5"
              >
                {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{timerRunning ? 'Jeda' : 'Mulai Timer'}</span>
              </button>
              <button
                type="button"
                onClick={() => selectTimerPreset(timerDuration)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
