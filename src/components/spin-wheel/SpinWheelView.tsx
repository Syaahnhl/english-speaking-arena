import React, { useState, useEffect, useRef } from 'react';
import { useArena } from '../../context/ArenaContext';
import { storageService } from '../../services/storageService';
import { soundService } from '../../services/soundService';
import {
  Disc,
  Play,
  RotateCcw,
  Users,
  Layers,
  Edit3,
  Sparkles,
  Trash2,
  CheckCircle,
  Trophy,
  Volume2
} from 'lucide-react';

type WheelMode = 'students' | 'topics' | 'custom';

const WHEEL_COLORS = [
  '#2563EB', // blue-600
  '#0EA5E9', // sky-500
  '#4F46E5', // indigo-600
  '#0284C7', // sky-600
  '#3B82F6', // blue-500
  '#0D9488', // teal-600
  '#6366F1', // indigo-500
  '#0369A1', // sky-700
];

export const SpinWheelView: React.FC = () => {
  const { activeClassStudents, classrooms, activeClassId, addToast } = useArena();
  const currentClass = classrooms.find(c => c.id === activeClassId) || classrooms[0];

  const [mode, setMode] = useState<WheelMode>('students');
  const [customText, setCustomText] = useState<string>(
    'Describe your favorite food\nTell a funny story\nName 5 animals in English\nRoleplay ordering coffee\nSing 1 line of an English song\nAsk a friend 2 questions'
  );
  const [excludedNames, setExcludedNames] = useState<string[]>([]);
  const [removeWinnerAfterSpin, setRemoveWinnerAfterSpin] = useState<boolean>(true);

  const [rotation, setRotation] = useState<number>(0);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [winner, setWinner] = useState<string | null>(null);

  const tickIntervalRef = useRef<any>(null);

  // Build items list based on mode
  const getItems = (): string[] => {
    if (mode === 'students') {
      const names = activeClassStudents.map(s => s.name).filter(n => !excludedNames.includes(n));
      if (names.length > 0) return names;
      return activeClassStudents.length > 0
        ? ['Semua siswa sudah mendapat giliran! Klik Reset.']
        : ['Siswa 1', 'Siswa 2', 'Siswa 3', 'Siswa 4', 'Siswa 5', 'Siswa 6'];
    }
    if (mode === 'topics') {
      const cards = storageService.getSpeakingCards().slice(0, 10);
      return cards.map(c => c.title);
    }
    const parsed = customText
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);
    return parsed.length > 0 ? parsed : ['Opsi 1', 'Opsi 2', 'Opsi 3'];
  };

  const items = getItems();

  useEffect(() => {
    return () => {
      if (tickIntervalRef.current) clearInterval(tickIntervalRef.current);
    };
  }, []);

  const handleSpin = () => {
    if (isSpinning || items.length === 0) return;

    setWinner(null);
    setIsSpinning(true);
    soundService.playStart();

    // Random extra spins (5 to 8 full turns) + random angle
    const extraSpins = 360 * (5 + Math.floor(Math.random() * 4));
    const randomOffset = Math.floor(Math.random() * 360);
    const nextRotation = rotation + extraSpins + randomOffset;
    setRotation(nextRotation);

    // Play ticking sound effects decelerating over 4 seconds
    let tickCount = 0;
    if (tickIntervalRef.current) clearInterval(tickIntervalRef.current);
    tickIntervalRef.current = setInterval(() => {
      tickCount++;
      if (tickCount < 28) {
        soundService.playWheelTick();
      } else {
        clearInterval(tickIntervalRef.current);
      }
    }, 125);

    // Resolve winner after animation (4.2s)
    setTimeout(() => {
      if (tickIntervalRef.current) clearInterval(tickIntervalRef.current);
      setIsSpinning(false);

      // Pointer is at the top (270deg in standard SVG coordinates, or 0deg offset from top).
      // Normalized angle at top pointer:
      const normalized = (360 - (nextRotation % 360)) % 360;
      const sliceAngle = 360 / items.length;
      const winningIndex = Math.floor(normalized / sliceAngle) % items.length;
      const picked = items[winningIndex];

      setWinner(picked);
      soundService.playWinFanfare();

      addToast({
        type: 'success',
        title: 'Hasil Spin Wheel!',
        message: `Terpilih: ${picked}`
      });
    }, 4200);
  };

  const handleExcludeWinner = () => {
    if (!winner) return;
    soundService.playPop();
    if (mode === 'students') {
      setExcludedNames(prev => [...prev, winner]);
    } else if (mode === 'custom') {
      const remaining = customText
        .split('\n')
        .map(s => s.trim())
        .filter(s => s && s !== winner)
        .join('\n');
      setCustomText(remaining);
    }
    setWinner(null);
  };

  const handleResetExcluded = () => {
    soundService.playClick();
    setExcludedNames([]);
    setWinner(null);
  };

  // SVG slice path helper
  const renderWheelSlices = () => {
    const count = items.length;
    const radius = 180;
    const center = 200;

    if (count === 1) {
      return (
        <g>
          <circle cx={center} cy={center} r={radius} fill={WHEEL_COLORS[0]} stroke="#ffffff" strokeWidth="3" />
          <text
            x={center}
            y={center}
            fill="#ffffff"
            fontSize="14"
            fontWeight="bold"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {items[0].slice(0, 22)}
          </text>
        </g>
      );
    }

    const sliceAngle = 360 / count;

    return items.map((label, idx) => {
      const startAngleDeg = idx * sliceAngle - 90;
      const endAngleDeg = (idx + 1) * sliceAngle - 90;
      const startRad = (startAngleDeg * Math.PI) / 180;
      const endRad = (endAngleDeg * Math.PI) / 180;

      const x1 = center + radius * Math.cos(startRad);
      const y1 = center + radius * Math.sin(startRad);
      const x2 = center + radius * Math.cos(endRad);
      const y2 = center + radius * Math.sin(endRad);

      const largeArcFlag = sliceAngle > 180 ? 1 : 0;
      const pathData = [
        `M ${center} ${center}`,
        `L ${x1} ${y1}`,
        `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
        'Z'
      ].join(' ');

      const midAngleDeg = startAngleDeg + sliceAngle / 2;
      const textRadius = radius * 0.62;
      const midRad = (midAngleDeg * Math.PI) / 180;
      const tx = center + textRadius * Math.cos(midRad);
      const ty = center + textRadius * Math.sin(midRad);

      const shortLabel = label.length > 16 ? `${label.slice(0, 14)}..` : label;

      return (
        <g key={`${label}-${idx}`}>
          <path
            d={pathData}
            fill={WHEEL_COLORS[idx % WHEEL_COLORS.length]}
            stroke="#ffffff"
            strokeWidth="2.5"
          />
          <text
            x={tx}
            y={ty}
            fill="#ffffff"
            fontSize={count > 10 ? '10' : '12'}
            fontWeight="700"
            textAnchor="middle"
            dominantBaseline="middle"
            transform={`rotate(${midAngleDeg}, ${tx}, ${ty})`}
          >
            {shortLabel}
          </text>
        </g>
      );
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
            <Disc className="w-3.5 h-3.5 animate-spin-slow" />
            <span>Classroom Spin Wheel</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Roda Undian Interaktif Kelas
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm">
            Putar roda untuk mengundi giliran siswa maju, memilih topik speaking, atau menentukan tantangan acak dengan efek suara seru!
          </p>
        </div>

        {/* Mode Tabs */}
        <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 rounded-2xl border border-slate-200 text-xs font-bold">
          {[
            { id: 'students', label: 'Siswa Kelas', icon: Users },
            { id: 'topics', label: 'Topik Speaking', icon: Layers },
            { id: 'custom', label: 'Daftar Kustom', icon: Edit3 }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = mode === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  if (isSpinning) return;
                  soundService.playClick();
                  setMode(tab.id as WheelMode);
                  setWinner(null);
                }}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Wheel + Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Spin Wheel Stage */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-soft flex flex-col items-center justify-center space-y-6">
          <div className="relative flex items-center justify-center">
            {/* Top Pointer Triangle */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 drop-shadow-md">
              <div className="w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-t-[24px] border-t-amber-400" />
            </div>

            {/* Rotating Wheel SVG */}
            <div
              className="w-[310px] h-[310px] sm:w-[390px] sm:h-[390px] rounded-full shadow-2xl border-8 border-slate-900 bg-slate-900 overflow-hidden"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: isSpinning ? 'transform 4.2s cubic-bezier(0.12, 0.85, 0.15, 1)' : 'none'
              }}
            >
              <svg viewBox="0 0 400 400" className="w-full h-full">
                {renderWheelSlices()}
                {/* Center Cap */}
                <circle cx="200" cy="200" r="24" fill="#ffffff" stroke="#0f172a" strokeWidth="5" />
                <circle cx="200" cy="200" r="8" fill="#2563EB" />
              </svg>
            </div>
          </div>

          {/* Spin Button */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={handleSpin}
              disabled={isSpinning || items.length === 0}
              className="flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white font-black text-sm shadow-lg shadow-blue-500/25 transition-all active:scale-95"
            >
              <Play className="w-5 h-5 fill-white" />
              <span>{isSpinning ? 'Sedang Memutar Roda...' : 'PUTAR RODA SEKARANG!'}</span>
            </button>
          </div>

          {/* Winner Banner */}
          {winner && !isSpinning && (
            <div className="w-full p-5 rounded-2xl bg-gradient-to-r from-blue-600 to-sky-600 text-white shadow-lg animate-scaleUp flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0">
                  <Trophy className="w-6 h-6 text-amber-300" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-100 block">
                    Hasil Terpilih
                  </span>
                  <h3 className="text-lg sm:text-xl font-black">{winner}</h3>
                </div>
              </div>

              {(mode === 'students' || mode === 'custom') && removeWinnerAfterSpin && items.length > 1 && (
                <button
                  onClick={handleExcludeWinner}
                  className="px-4 py-2 rounded-xl bg-white text-blue-700 hover:bg-blue-50 text-xs font-bold shadow-sm transition-all flex-shrink-0"
                >
                  Keluarkan dari Roda
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right: Data / Options Panel */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-soft space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-extrabold text-sm text-slate-900">
                {mode === 'students'
                  ? `Daftar Siswa (${currentClass?.name || 'Kelas Aktif'})`
                  : mode === 'topics'
                  ? 'Topik Speaking Cards'
                  : 'Input Item Roda Kustom'}
              </h3>
              <p className="text-[11px] text-slate-500">
                {items.length} item aktif di dalam roda
              </p>
            </div>

            {mode === 'students' && excludedNames.length > 0 && (
              <button
                onClick={handleResetExcluded}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset ({excludedNames.length})</span>
              </button>
            )}
          </div>

          {mode === 'students' && (
            <div className="space-y-3">
              {activeClassStudents.length === 0 ? (
                <div className="p-5 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-center text-xs text-slate-500">
                  Belum ada siswa terdaftar di kelas ini. Saat ini menggunakan daftar contoh sementara. Tambahkan siswa di menu Profil Guru & Kelas.
                </div>
              ) : (
                <div className="max-h-72 overflow-y-auto space-y-1.5 pr-1">
                  {activeClassStudents.map(st => {
                    const isExcluded = excludedNames.includes(st.name);
                    return (
                      <div
                        key={st.id}
                        className={`flex items-center justify-between p-2.5 rounded-xl border text-xs transition-all ${
                          isExcluded
                            ? 'bg-slate-50 border-slate-200 text-slate-400 line-through'
                            : 'bg-blue-50/40 border-blue-100 text-slate-800 font-semibold'
                        }`}
                      >
                        <span>{st.name}</span>
                        <button
                          onClick={() => {
                            soundService.playClick();
                            setExcludedNames(prev =>
                              isExcluded ? prev.filter(n => n !== st.name) : [...prev, st.name]
                            );
                          }}
                          className="text-[11px] font-bold text-blue-600 hover:underline"
                        >
                          {isExcluded ? 'Masukkan' : 'Kecualikan'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {mode === 'topics' && (
            <div className="max-h-72 overflow-y-auto space-y-1.5 pr-1">
              {items.map((topic, i) => (
                <div key={i} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-[10px]">
                    {i + 1}
                  </span>
                  <span className="truncate">{topic}</span>
                </div>
              ))}
            </div>
          )}

          {mode === 'custom' && (
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">
                Tulis Daftar Item (1 item per baris):
              </label>
              <textarea
                rows={8}
                value={customText}
                onChange={e => setCustomText(e.target.value)}
                disabled={isSpinning}
                placeholder="Tulis nama siswa, pertanyaan, atau tantangan (1 per baris)..."
                className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 text-xs text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
              />
            </div>
          )}

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <label className="flex items-center gap-2 cursor-pointer font-medium">
              <input
                type="checkbox"
                checked={removeWinnerAfterSpin}
                onChange={e => setRemoveWinnerAfterSpin(e.target.checked)}
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              <span>Tampilkan tombol "Keluarkan dari Roda" setelah menang</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
