import React, { useState, useEffect } from 'react';
import { useArena } from '../../context/ArenaContext';
import { 
  TabooCard,
  YesAndPrompt,
  FourThreeTwoTopic,
  SpeedTalkingTopic,
  ShadowingLesson,
  VisualStoryPrompt,
  TongueTwisterItem
} from '../../types';
import { storageService } from '../../services/storageService';
import { soundService } from '../../services/soundService';
import { speechService } from '../../services/speechService';
import { CreateInteractiveQuestionModal, InteractiveGameType } from './CreateInteractiveQuestionModal';
import { 
  Mic2, 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle, 
  Volume2, 
  Sparkles, 
  Image as ImageIcon, 
  Radio, 
  Clock, 
  AlertOctagon, 
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Info,
  Plus,
  Zap
} from 'lucide-react';

export const InteractiveHubView: React.FC = () => {
  const { awardXp, activeSubTab: globalSubTab } = useArena();
  const [activeSubTab, setActiveSubTab] = useState<'taboo' | 'yes-and' | '432' | 'speed-talk' | 'shadowing' | 'visual-story' | 'tongue-twister'>('taboo');

  useEffect(() => {
    const valid = ['taboo', 'yes-and', '432', 'speed-talk', 'shadowing', 'visual-story', 'tongue-twister'];
    if (globalSubTab && valid.includes(globalSubTab)) {
      setActiveSubTab(globalSubTab as typeof activeSubTab);
    }
  }, [globalSubTab]);
  const [showHowToPlay, setShowHowToPlay] = useState<boolean>(true);
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);

  // Dynamic Lists from Storage
  const [tabooCards, setTabooCards] = useState<TabooCard[]>(() => storageService.getTabooCards());
  const [yesAndPrompts, setYesAndPrompts] = useState<YesAndPrompt[]>(() => storageService.getYesAndPrompts());
  const [fttTopics, setFttTopics] = useState<FourThreeTwoTopic[]>(() => storageService.getFourThreeTwoTopics());
  const [speedTopics, setSpeedTopics] = useState<SpeedTalkingTopic[]>(() => storageService.getSpeedTalkingTopics());
  const [shadowLessons, setShadowLessons] = useState<ShadowingLesson[]>(() => storageService.getShadowingLessons());
  const [visualPrompts, setVisualPrompts] = useState<VisualStoryPrompt[]>(() => storageService.getVisualStoryPrompts());
  const [tongueTwisters, setTongueTwisters] = useState<TongueTwisterItem[]>(() => storageService.getTongueTwisters());

  // --- 1. TABOO STATE (PENALTY SYSTEM) ---
  const [tabooIndex, setTabooIndex] = useState(0);
  const [tabooTimeLeft, setTabooTimeLeft] = useState(60);
  const [tabooRunning, setTabooRunning] = useState(false);
  const [tabooViolations, setTabooViolations] = useState<{ [word: string]: number }>({});
  const currentTaboo = tabooCards[tabooIndex % tabooCards.length] || tabooCards[0];

  const totalTabooViolations = Object.values(tabooViolations).reduce((a, b) => a + b, 0);
  const penaltyPerViolation = 10;
  const currentTabooScore = Math.max(0, 100 - (totalTabooViolations * penaltyPerViolation));

  const handleForbiddenWordViolation = (word: string) => {
    soundService.playBuzzer();
    setTabooViolations(prev => ({
      ...prev,
      [word]: (prev[word] || 0) + 1
    }));
  };

  const handleDecrementViolation = (word: string, e: React.MouseEvent) => {
    e.stopPropagation();
    soundService.playClick();
    setTabooViolations(prev => {
      const current = prev[word] || 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[word];
        return next;
      }
      return { ...prev, [word]: current - 1 };
    });
  };

  const handleResetViolations = () => {
    soundService.playClick();
    setTabooViolations({});
  };

  const handleNextTabooCard = () => {
    soundService.playSuccess();
    const earnedXp = Math.max(5, Math.round(currentTabooScore / 4));
    awardXp(earnedXp, `Taboo "${currentTaboo.word}" (Skor: ${currentTabooScore}/100, ${totalTabooViolations} Pelanggaran)`);
    setTabooIndex((tabooIndex + 1) % tabooCards.length);
    setTabooViolations({});
    setTabooTimeLeft(60);
    setTabooRunning(false);
  };

  // --- 2. YES, AND STATE ---
  const [yesAndIndex, setYesAndIndex] = useState(0);
  const currentYesAnd = yesAndPrompts[yesAndIndex % yesAndPrompts.length] || yesAndPrompts[0];

  // --- 3. 4/3/2 TECHNIQUE STATE ---
  const [fttIndex, setFttIndex] = useState(0);
  const [fttRound, setFttRound] = useState<1 | 2 | 3>(1);
  const roundDurations = { 1: 240, 2: 180, 3: 120 }; // 4m, 3m, 2m
  const [fttTimeLeft, setFttTimeLeft] = useState(roundDurations[1]);
  const [fttRunning, setFttRunning] = useState(false);
  const currentFtt = fttTopics[fttIndex % fttTopics.length] || fttTopics[0];

  // --- 4. SPEED TALKING STATE ---
  const [speedIndex, setSpeedIndex] = useState(0);
  const currentSpeed = speedTopics[speedIndex % speedTopics.length] || speedTopics[0];

  // --- 5. SHADOWING STATE ---
  const [shadowIndex, setShadowIndex] = useState(0);
  const [shadowSentenceIndex, setShadowSentenceIndex] = useState(0);
  const currentShadow = shadowLessons[shadowIndex % shadowLessons.length] || shadowLessons[0];
  const activeShadowSentence = currentShadow.sentences[shadowSentenceIndex % currentShadow.sentences.length] || currentShadow.sentences[0];

  // --- 6. VISUAL STORYTELLING STATE ---
  const [visualIndex, setVisualIndex] = useState(0);
  const currentVisual = visualPrompts[visualIndex % visualPrompts.length] || visualPrompts[0];

  // --- 7. TONGUE TWISTER STATE ---
  const [ttIndex, setTtIndex] = useState(0);
  const currentTt = tongueTwisters[ttIndex % tongueTwisters.length] || tongueTwisters[0];
  const [ttTimeLeft, setTtTimeLeft] = useState(currentTt?.targetSeconds || 12);
  const [ttRunning, setTtRunning] = useState(false);

  useEffect(() => {
    let t: any = null;
    if (ttRunning && ttTimeLeft > 0) {
      t = setInterval(() => {
        setTtTimeLeft(prev => {
          if (prev <= 1) {
            setTtRunning(false);
            soundService.playTimesUp();
            return 0;
          }
          if (prev <= 3) soundService.playTick();
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (t) clearInterval(t);
    };
  }, [ttRunning, ttTimeLeft]);

  // Timer for Taboo
  useEffect(() => {
    let t: any = null;
    if (tabooRunning && tabooTimeLeft > 0) {
      t = setInterval(() => {
        setTabooTimeLeft(prev => {
          if (prev <= 1) {
            setTabooRunning(false);
            soundService.playTimesUp();
            return 0;
          }
          if (prev <= 4) soundService.playTick();
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (t) clearInterval(t);
    };
  }, [tabooRunning, tabooTimeLeft]);

  // Timer for 4/3/2
  useEffect(() => {
    let t: any = null;
    if (fttRunning && fttTimeLeft > 0) {
      t = setInterval(() => {
        setFttTimeLeft(prev => {
          if (prev <= 1) {
            handleNextFttRound();
            return 0;
          }
          if (prev <= 4) soundService.playTick();
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (t) clearInterval(t);
    };
  }, [fttRunning, fttTimeLeft]);

  const handleNextFttRound = () => {
    soundService.playSuccess();
    setFttRunning(false);
    if (fttRound < 3) {
      const nextRound = (fttRound + 1) as 2 | 3;
      setFttRound(nextRound);
      setFttTimeLeft(roundDurations[nextRound]);
    } else {
      awardXp(35, `Menyelesaikan Teknik 4/3/2: "${currentFtt.title}"`);
      setFttIndex((fttIndex + 1) % fttTopics.length);
      setFttRound(1);
      setFttTimeLeft(roundDurations[1]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">
            <Mic2 className="w-3.5 h-3.5" />
            <span>Classroom Interactive Games Toolkit</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Studio Games & Ice Breaker Kelas
          </h1>
          <p className="text-slate-600 text-sm leading-relaxed">
            Enam metode permainan bicara interaktif untuk memecah keheningan kelas, melatih spontanitas murid, dan mengasah kelancaran berbicara secara kompetitif dan menyenangkan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
          <button
            onClick={() => {
              soundService.playClick();
              setShowCreateModal(true);
            }}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Soal Game Ini</span>
          </button>

          <button
            onClick={() => setShowHowToPlay(!showHowToPlay)}
            className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md transition-all"
          >
            <HelpCircle className="w-4 h-4 text-amber-400" />
            <span>Panduan</span>
            {showHowToPlay ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Sub-tab Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'taboo', label: '1. Taboo / Hot Seat', icon: AlertOctagon },
          { id: 'yes-and', label: '2. Yes, And... Improv', icon: Sparkles },
          { id: '432', label: '3. Teknik 4/3/2', icon: Clock },
          { id: 'speed-talk', label: '4. Speed Talking', icon: Radio },
          { id: 'shadowing', label: '5. Shadowing Studio', icon: Volume2 },
          { id: 'visual-story', label: '6. Visual Storytelling', icon: ImageIcon },
          { id: 'tongue-twister', label: '7. Tongue Twister', icon: Zap },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveSubTab(tab.id as typeof activeSubTab);
                soundService.playClick();
              }}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ============================================================== */}
      {/* METHOD 1: TABOO / HOT SEAT */}
      {/* ============================================================== */}
      {activeSubTab === 'taboo' && (
        <div className="space-y-6">
          {showHowToPlay && (
            <div className="bg-gradient-to-br from-rose-50/70 via-white to-slate-50 rounded-3xl border border-rose-100 p-6 shadow-soft space-y-3 animate-slide-up text-xs text-slate-700">
              <div className="flex items-center gap-2 font-extrabold text-sm text-rose-950">
                <AlertOctagon className="w-4 h-4 text-rose-600" />
                <span>Aturan Bermain Taboo (Sistem Penalti Kata Terlarang):</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Tantangan bagi siswa untuk mendeskripsikan kata target kepada audiens <strong>TANPA</strong> menyebutkan kata-kata terlarang. Siswa memulai dengan modal <strong>100 Poin</strong>, dan pengajar akan mengeklik kata terlarang yang terucap untuk memotong skornya!
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 bg-white rounded-2xl border border-rose-100 space-y-1">
                  <strong className="block text-slate-900">1. Target Kata Bicara</strong>
                  <p className="text-slate-500">Siswa mendeskripsikan kata target di tengah layar dengan bahasa Inggris.</p>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-rose-100 space-y-1">
                  <strong className="block text-rose-700">2. Klik Kata yang Terucap (-10 Poin)</strong>
                  <p className="text-slate-500">Setiap kali siswa mengucapkan kata terlarang, klik tombol kata tersebut untuk memotong skor.</p>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-rose-100 space-y-1">
                  <strong className="block text-slate-900">3. Pertahankan Skor Tertinggi</strong>
                  <p className="text-slate-500">Makin sedikit kata terlarang yang diucapkan dalam 60 detik, makin tinggi skor akhirnya.</p>
                </div>
              </div>
            </div>
          )}

          <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-card space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
                Kategori: {currentTaboo.category}
              </span>
              <span className="text-xs font-mono text-slate-400">Kartu {(tabooIndex % tabooCards.length) + 1} dari {tabooCards.length}</span>
            </div>

            {/* Score & Penalty Live Status Bar */}
            <div className="p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between shadow-sm">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Sisa Skor Siswa</span>
                <div className="flex items-baseline gap-2">
                  <span className={`text-2xl sm:text-3xl font-mono font-black ${
                    currentTabooScore >= 80 ? 'text-emerald-400' : currentTabooScore >= 50 ? 'text-amber-400' : 'text-rose-400'
                  }`}>
                    {currentTabooScore}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">/ 100 Poin</span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Pelanggaran Kata</span>
                <span className={`text-xs font-bold font-mono px-2.5 py-1 rounded-lg ${
                  totalTabooViolations > 0 ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-slate-800 text-slate-400'
                }`}>
                  {totalTabooViolations === 0 ? '0 Pelanggaran (Bersih)' : `${totalTabooViolations}x Terucap (-${totalTabooViolations * penaltyPerViolation} Poin)`}
                </span>
              </div>
            </div>

            <div className="text-center py-7 bg-gradient-to-b from-blue-50/40 to-white rounded-3xl border border-blue-100">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-2">
                KATA TARGET YANG HARUS DIDESKRIPSIKAN:
              </span>
              <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-wider font-mono">
                {currentTaboo.word}
              </h2>
              <p className="text-xs text-slate-500 mt-2.5 max-w-md mx-auto italic">
                Tips Bantuan: "{currentTaboo.hints}"
              </p>
            </div>

            {/* FORBIDDEN WORDS (INTERACTIVE PENALTY CLICKER) */}
            <div className="p-5 sm:p-6 rounded-3xl bg-rose-50/60 border-2 border-rose-200 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-xs font-extrabold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
                  <AlertOctagon className="w-4 h-4 text-rose-600" />
                  KATA TERLARANG (KLIK JIKA DIUCAPKAN SISWA):
                </span>
                <span className="text-[11px] text-rose-600 font-medium">
                  -10 Poin per klik kata
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {currentTaboo.forbiddenWords.map((word, wIdx) => {
                  const count = tabooViolations[word] || 0;
                  const isViolated = count > 0;
                  return (
                    <button
                      key={wIdx}
                      type="button"
                      onClick={() => handleForbiddenWordViolation(word)}
                      className={`relative p-3.5 rounded-2xl border text-center transition-all cursor-pointer select-none text-left flex flex-col justify-between ${
                        isViolated
                          ? 'bg-rose-600 border-rose-700 text-white shadow-md ring-2 ring-rose-400/50'
                          : 'bg-white border-rose-200 text-rose-800 hover:border-rose-400 hover:bg-rose-100/40 shadow-xs'
                      }`}
                      title={`Klik jika siswa mengucapkan "${word}"`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${isViolated ? 'text-rose-200' : 'text-slate-400'}`}>
                          Kata #{wIdx + 1}
                        </span>
                        {isViolated && (
                          <span
                            onClick={(e) => handleDecrementViolation(word, e)}
                            className="px-1.5 py-0.5 rounded bg-white text-rose-700 text-[10px] font-extrabold hover:bg-rose-100"
                            title="Batal 1x Pelanggaran"
                          >
                            -1
                          </span>
                        )}
                      </div>

                      <div className={`font-black text-sm sm:text-base mt-1 truncate ${isViolated ? 'line-through text-white' : 'text-rose-900'}`}>
                        {word}
                      </div>

                      {isViolated ? (
                        <div className="mt-1.5 text-[10px] font-bold text-rose-100 bg-rose-700/80 px-1.5 py-0.5 rounded text-center">
                          🚨 Terucap {count}x (-{count * penaltyPerViolation})
                        </div>
                      ) : (
                        <div className="mt-1.5 text-[10px] text-rose-500 font-medium text-center">
                          Klik jika terucap
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Timer & Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 gap-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl font-mono font-black text-slate-900">
                  {tabooTimeLeft}s
                </span>
                <span className="text-xs text-slate-500 uppercase font-semibold">
                  {tabooRunning ? 'Bicara Aktif' : 'Jeda Timer'}
                </span>
              </div>

              <div className="flex items-center gap-2 flex-wrap justify-end">
                {totalTabooViolations > 0 && (
                  <button
                    type="button"
                    onClick={handleResetViolations}
                    className="px-3 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                    Reset Penalti
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    if (!tabooRunning) soundService.playStart();
                    setTabooRunning(!tabooRunning);
                  }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white shadow-sm transition-all ${
                    tabooRunning ? 'bg-amber-600 hover:bg-amber-700' : 'bg-slate-800 hover:bg-slate-900'
                  }`}
                >
                  {tabooRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                  <span>{tabooRunning ? 'Jeda' : 'Mulai Timer'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundService.playClick();
                    setTabooIndex((tabooIndex - 1 + tabooCards.length) % tabooCards.length);
                    setTabooViolations({});
                    setTabooTimeLeft(60);
                    setTabooRunning(false);
                  }}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all"
                >
                  ← Sebelumnya
                </button>

                <button
                  type="button"
                  onClick={handleNextTabooCard}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Selesai & Kartu Berikutnya →</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* METHOD 2: YES, AND... IMPROVISATION */}
      {/* ============================================================== */}
      {activeSubTab === 'yes-and' && (
        <div className="space-y-6">
          {showHowToPlay && (
            <div className="bg-gradient-to-br from-indigo-50/70 via-white to-slate-50 rounded-3xl border border-indigo-100 p-6 shadow-soft space-y-3 animate-slide-up text-xs text-slate-700">
              <div className="flex items-center gap-2 font-extrabold text-sm text-indigo-950">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>Cara Bermain "Yes, and..." Improv:</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Prinsip improvisasi panggung paling populer di dunia. Aturan utamanya: <strong>Jangan pernah menolak</strong> premis yang dibuat partner ("No, that's not true..."). Selalu terima premisnya ("Yes"), lalu kembangkan dengan kejutan baru ("and...")!
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 bg-white rounded-2xl border border-indigo-100 space-y-1">
                  <strong className="block text-slate-900">1. Baca Kalimat Pembuka</strong>
                  <p className="text-slate-500">Lihat premis awal cerita yang tidak biasa di bawah ini.</p>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-indigo-100 space-y-1">
                  <strong className="block text-slate-900">2. Gunakan "Yes, and..."</strong>
                  <p className="text-slate-500">Mulailah respons Anda dengan "Yes, and..." lalu sambung dengan kelanjutan plot yang menarik.</p>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-indigo-100 space-y-1">
                  <strong className="block text-slate-900">3. Bicara 60 Detik</strong>
                  <p className="text-slate-500">Lanjutkan alur cerita secara spontan dan klaim reward +20 XP.</p>
                </div>
              </div>
            </div>
          )}

          <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-card space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                Prinsip Improvisasi Spontan
              </span>
              <span className="text-xs font-semibold text-slate-400 capitalize">Tingkat {currentYesAnd.level}</span>
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-slate-900">{currentYesAnd.scenario}</h3>
              <p className="text-xs text-slate-500">Terima kejadian sebelumnya, lalu kembangkan cerita tanpa ragu.</p>
            </div>

            <div className="p-6 rounded-3xl bg-indigo-50/70 border border-indigo-100 text-slate-900 text-base font-semibold leading-relaxed">
              <span className="text-xs text-indigo-600 font-bold block mb-1">Premis Cerita Awal:</span>
              "{currentYesAnd.starterLine}"
            </div>

            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-800 block">Inspirasi Plot Kejutan ("Yes, and..."):</span>
              {currentYesAnd.suggestedTwists.map((twist, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 flex items-center justify-between"
                >
                  <span className="font-medium leading-relaxed">{twist}</span>
                  <button
                    onClick={() => speechService.speak(twist, 1.0)}
                    className="text-slate-400 hover:text-indigo-600 p-1.5 flex-shrink-0"
                    title="Dengarkan pengucapan"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-400">Latih imajinasi dan kelancaran berbicara.</span>
              <button
                onClick={() => {
                  soundService.playSuccess();
                  awardXp(20, `Menyelesaikan Improv "Yes, And..." pada ${currentYesAnd.scenario}`);
                  setYesAndIndex((yesAndIndex + 1) % yesAndPrompts.length);
                }}
                className="px-6 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md transition-all"
              >
                Selesaikan Improv (+20 XP)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* METHOD 3: 4/3/2 TECHNIQUE */}
      {/* ============================================================== */}
      {activeSubTab === '432' && (
        <div className="space-y-6">
          {showHowToPlay && (
            <div className="bg-gradient-to-br from-purple-50/70 via-white to-slate-50 rounded-3xl border border-purple-100 p-6 shadow-soft space-y-3 animate-slide-up text-xs text-slate-700">
              <div className="flex items-center gap-2 font-extrabold text-sm text-purple-950">
                <Clock className="w-4 h-4 text-purple-600" />
                <span>Cara Kerja Teknik 4/3/2:</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Ditemukan oleh Prof. Maurice Nation, teknik ini melatih otak untuk memangkas jeda kata ('um', 'ah', 'like') dengan mengulang cerita yang sama dalam waktu yang dipadatkan secara bertahap.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 bg-white rounded-2xl border border-purple-100 space-y-1">
                  <strong className="block text-slate-900">Putaran 1 (4 Menit)</strong>
                  <p className="text-slate-500">Ceritakan seluruh kisah secara mendalam dengan semua detail latar belakang.</p>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-purple-100 space-y-1">
                  <strong className="block text-slate-900">Putaran 2 (3 Menit)</strong>
                  <p className="text-slate-500">Ceritakan ulang topik yang sama dengan memangkas kata-kata yang tidak perlu.</p>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-purple-100 space-y-1">
                  <strong className="block text-slate-900">Putaran 3 (2 Menit)</strong>
                  <p className="text-slate-500">Sampaikan intisari cerita dengan ritme percaya diri dan artikulasi tegas!</p>
                </div>
              </div>
            </div>
          )}

          <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-card space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
                Teknik Kompresi Kelancaran
              </span>
              <span className="text-xs font-semibold text-slate-400 capitalize">Tingkat {currentFtt.level}</span>
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-slate-900">{currentFtt.title}</h3>
              <p className="text-xs text-slate-500">{currentFtt.description}</p>
            </div>

            {/* Putaran Progress */}
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map(r => (
                <div
                  key={r}
                  className={`p-4 rounded-2xl border text-center transition-all ${
                    fttRound === r
                      ? 'bg-purple-50 border-2 border-purple-600 shadow-sm'
                      : fttRound > r
                      ? 'bg-blue-50 border-blue-300'
                      : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}
                >
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Putaran {r}</span>
                  <span className="text-lg font-black text-slate-900 font-mono">
                    {r === 1 ? '4 Menit' : r === 2 ? '3 Menit' : '2 Menit'}
                  </span>
                  <span className="text-[10px] text-slate-500 block mt-1">
                    {r === 1 ? 'Cerita lengkap' : r === 2 ? 'Pangkas jeda' : 'Kelancaran maksimal'}
                  </span>
                </div>
              ))}
            </div>

            {/* Outline Guide */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <strong className="text-slate-800 block">Poin-Poin Garis Besar:</strong>
              {currentFtt.outline.map((pt, i) => (
                <div key={i} className="text-slate-600">• {pt}</div>
              ))}
            </div>

            {/* Timer Console */}
            <div className="flex items-center justify-between p-5 rounded-3xl bg-purple-950 text-white shadow-lg">
              <div>
                <span className="text-[11px] text-purple-200 block uppercase font-bold">Timer Putaran {fttRound}</span>
                <span className="text-3xl font-mono font-black">
                  {Math.floor(fttTimeLeft / 60)}:{(fttTimeLeft % 60).toString().padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (!fttRunning) soundService.playStart();
                    setFttRunning(!fttRunning);
                  }}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-white text-purple-950 hover:bg-purple-50 transition-all"
                >
                  {fttRunning ? 'Jeda Putaran' : 'Mulai Putaran'}
                </button>

                <button
                  onClick={handleNextFttRound}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-purple-700 hover:bg-purple-600 text-white transition-all"
                >
                  {fttRound < 3 ? 'Lanjut Putaran' : 'Selesaikan Tantangan'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* METHOD 4: SPEED TALKING */}
      {/* ============================================================== */}
      {activeSubTab === 'speed-talk' && (
        <div className="space-y-6">
          {showHowToPlay && (
            <div className="bg-gradient-to-br from-amber-50/70 via-white to-slate-50 rounded-3xl border border-amber-100 p-6 shadow-soft space-y-3 animate-slide-up text-xs text-slate-700">
              <div className="flex items-center gap-2 font-extrabold text-sm text-amber-950">
                <Radio className="w-4 h-4 text-amber-600" />
                <span>Cara Bermain Speed Talking / Fishbowl:</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Latihan spontanitas kilat. Anda harus merespons topik mendalam tanpa membuat catatan di kertas selama 45 detik untuk melatih daya tanggap otak terhadap bahasa Inggris.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 bg-white rounded-2xl border border-amber-100 space-y-1">
                  <strong className="block text-slate-900">1. Baca Topik Acak</strong>
                  <p className="text-slate-500">Pahami pertanyaan inti yang muncul secara spontan.</p>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-amber-100 space-y-1">
                  <strong className="block text-slate-900">2. Jawab Langsung</strong>
                  <p className="text-slate-500">Sampaikan pandangan Anda dengan lugas menggunakan panduan pertanyaan.</p>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-amber-100 space-y-1">
                  <strong className="block text-slate-900">3. Rotasi Topik</strong>
                  <p className="text-slate-500">Tekan "Rotasi Topik" untuk melatih topik berikutnya dan klaim +15 XP.</p>
                </div>
              </div>
            </div>
          )}

          <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-card space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                Kategori: {currentSpeed.category}
              </span>
              <span className="text-xs font-semibold text-slate-400 capitalize">Tingkat {currentSpeed.level}</span>
            </div>

            <div className="p-8 rounded-3xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 text-center">
              <span className="text-xs font-bold text-amber-800 uppercase tracking-widest block mb-2">
                PERTANYAAN SPONTAN:
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 leading-snug">
                "{currentSpeed.topic}"
              </h3>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <strong className="text-slate-800 block">Panduan Menjawab:</strong>
              {currentSpeed.guideQuestions.map((q, idx) => (
                <div key={idx} className="text-slate-600">• {q}</div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-400">Jawab spontan selama 45 detik.</span>
              <button
                onClick={() => {
                  soundService.playSuccess();
                  awardXp(15, `Menyelesaikan Speed Talking: ${currentSpeed.category}`);
                  setSpeedIndex((speedIndex + 1) % speedTopics.length);
                }}
                className="px-6 py-2.5 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white shadow-md transition-all"
              >
                Rotasi Topik Baru (+15 XP)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* METHOD 5: SHADOWING PRACTICE */}
      {/* ============================================================== */}
      {activeSubTab === 'shadowing' && (
        <div className="space-y-6">
          {showHowToPlay && (
            <div className="bg-gradient-to-br from-blue-50/70 via-white to-slate-50 rounded-3xl border border-blue-100 p-6 shadow-soft space-y-3 animate-slide-up text-xs text-slate-700">
              <div className="flex items-center gap-2 font-extrabold text-sm text-blue-950">
                <Volume2 className="w-4 h-4 text-blue-600" />
                <span>Cara Kerja Shadowing Studio:</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Teknik menirukan suara penutur asli (native speaker) persis seperti bayangan (shadow) untuk menyerap ritme bahasa, intonasi naik-turun, serta penekanan suku kata yang benar.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 bg-white rounded-2xl border border-blue-100 space-y-1">
                  <strong className="block text-slate-900">1. Dengarkan Model Audio</strong>
                  <p className="text-slate-500">Putar audio kalimat dan perhatikan penekanan kata (kata yang dicetak tebal).</p>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-blue-100 space-y-1">
                  <strong className="block text-slate-900">2. Tirukan Persis</strong>
                  <p className="text-slate-500">Ucapkan secara bersamaan atau sesaat setelah audio berbunyi dengan intonasi serupa.</p>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-blue-100 space-y-1">
                  <strong className="block text-slate-900">3. Manfaatkan Tips Fonetik</strong>
                  <p className="text-slate-500">Baca tips sambungan kata (linking) untuk berbicara lebih mengalir.</p>
                </div>
              </div>
            </div>
          )}

          <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-card space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                {currentShadow.accent}
              </span>
              <span className="text-xs font-semibold text-slate-400">Penutur: {currentShadow.speaker}</span>
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-slate-900">{currentShadow.title}</h3>
              <p className="text-xs text-slate-500">Topik: {currentShadow.topic}</p>
            </div>

            {/* Target Sentence Box */}
            <div className="p-8 rounded-3xl bg-blue-50/70 border-2 border-blue-200 text-center space-y-4">
              <span className="text-xs text-blue-800 font-extrabold uppercase tracking-wider block">
                Kalimat {shadowSentenceIndex + 1} dari {currentShadow.sentences.length}
              </span>
              <p className="text-xl sm:text-2xl font-bold text-slate-900 leading-relaxed">
                "{activeShadowSentence.text}"
              </p>
              {activeShadowSentence.phoneticTips && (
                <div className="text-xs text-blue-900 font-medium bg-blue-100/70 p-3 rounded-2xl inline-block border border-blue-200">
                  💡 <span className="font-bold">Tips Fonetik:</span> {activeShadowSentence.phoneticTips}
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => speechService.speak(activeShadowSentence.text, 1.0)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-md transition-all"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Putar Audio Track</span>
                </button>

                <button
                  onClick={() => speechService.speak(activeShadowSentence.text, 0.75)}
                  className="px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-all"
                >
                  Tempo Pelan (0.75x)
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  disabled={shadowSentenceIndex === 0}
                  onClick={() => setShadowSentenceIndex(prev => prev - 1)}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 disabled:opacity-40"
                >
                  Sebelumnya
                </button>
                <button
                  disabled={shadowSentenceIndex >= currentShadow.sentences.length - 1}
                  onClick={() => setShadowSentenceIndex(prev => prev + 1)}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-200 hover:bg-slate-300 disabled:opacity-40"
                >
                  Berikutnya
                </button>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => {
                  soundService.playSuccess();
                  awardXp(20, `Menyelesaikan Shadowing: "${currentShadow.title}"`);
                  setShadowIndex((shadowIndex + 1) % shadowLessons.length);
                  setShadowSentenceIndex(0);
                }}
                className="px-6 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md transition-all"
              >
                Selesaikan Sesi Shadowing (+20 XP)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* METHOD 6: VISUAL STORYTELLING */}
      {/* ============================================================== */}
      {activeSubTab === 'visual-story' && (
        <div className="space-y-6">
          {showHowToPlay && (
            <div className="bg-gradient-to-br from-indigo-50/70 via-white to-slate-50 rounded-3xl border border-indigo-100 p-6 shadow-soft space-y-3 animate-slide-up text-xs text-slate-700">
              <div className="flex items-center gap-2 font-extrabold text-sm text-indigo-950">
                <ImageIcon className="w-4 h-4 text-indigo-600" />
                <span>Cara Bermain Visual Storytelling:</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Tantangan menceritakan alur kisah lengkap hanya dari satu foto pemantik tanpa panduan teks. Latih kemampuan menyusun struktur narasi masa lalu, masa kini, dan prediksi masa depan.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-2">
                <div className="p-3.5 bg-white rounded-2xl border border-indigo-100 space-y-1">
                  <strong className="block text-slate-900">1. What is happening?</strong>
                  <p className="text-slate-500">Jelaskan apa yang sedang berlangsung di foto.</p>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-indigo-100 space-y-1">
                  <strong className="block text-slate-900">2. Who are they?</strong>
                  <p className="text-slate-500">Siapa tokoh-tokohnya dan apa hubungan mereka?</p>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-indigo-100 space-y-1">
                  <strong className="block text-slate-900">3. What happened before?</strong>
                  <p className="text-slate-500">Apa peristiwa yang memicu momen tersebut?</p>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-indigo-100 space-y-1">
                  <strong className="block text-slate-900">4. What happens next?</strong>
                  <p className="text-slate-500">Bagaimana kelanjutan kisah mereka nantinya?</p>
                </div>
              </div>
            </div>
          )}

          <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-card space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
                Tantangan Narasi Visual
              </span>
              <span className="text-xs font-semibold text-slate-400 capitalize">Tingkat {currentVisual.level}</span>
            </div>

            <h3 className="text-2xl font-black text-slate-900">{currentVisual.title}</h3>

            {/* Photo frame */}
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-md max-h-80">
              <img
                src={currentVisual.imageUrl}
                alt={currentVisual.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Guiding Questions */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <strong className="text-slate-800 block">Pertanyaan Pemandu Cerita:</strong>
              {currentVisual.promptQuestions.map((q, qIdx) => (
                <div key={qIdx} className="text-slate-700 font-medium">• {q}</div>
              ))}
            </div>

            {/* Suggested Vocab */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 block">Kosakata Deskriptif yang Disarankan:</span>
              <div className="flex flex-wrap gap-2">
                {currentVisual.suggestedVocab.map((v, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-100">
                    {v}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-slate-400">Bicaralah selama 90 detik menceritakan alur foto.</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    soundService.playClick();
                    setVisualIndex((visualIndex - 1 + visualPrompts.length) % visualPrompts.length);
                  }}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all"
                >
                  ← Sebelumnya
                </button>
                <button
                  onClick={() => {
                    soundService.playSuccess();
                    awardXp(25, `Menyelesaikan Visual Storytelling: "${currentVisual.title}"`);
                    setVisualIndex((visualIndex + 1) % visualPrompts.length);
                  }}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md transition-all"
                >
                  Selesaikan Cerita (+25 XP)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* METHOD 7: TONGUE TWISTER CHALLENGE */}
      {/* ============================================================== */}
      {activeSubTab === 'tongue-twister' && currentTt && (
        <div className="space-y-6">
          {showHowToPlay && (
            <div className="bg-gradient-to-br from-sky-50/80 via-white to-slate-50 rounded-3xl border border-sky-100 p-6 shadow-soft space-y-2 animate-slide-up text-xs text-slate-700">
              <div className="flex items-center gap-2 font-extrabold text-sm text-sky-950">
                <Zap className="w-4 h-4 text-sky-600" />
                <span>Tantangan Tongue Twister (Ketangkasan Lidah & Artikulasi):</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                Siswa membaca kalimat tongue twister di layar dengan lantang sebanyak <strong>3 kali berturut-turut</strong> sebelum waktu target habis tanpa salah ucap!
              </p>
            </div>
          )}

          <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-card space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
                  Fokus Bunyi: {currentTt.focusSound}
                </span>
                <span className="text-xs font-semibold text-slate-400 capitalize">
                  {currentTt.level}
                </span>
              </div>
              <span className="text-xs font-mono text-slate-400">
                Soal {(ttIndex % tongueTwisters.length) + 1} dari {tongueTwisters.length}
              </span>
            </div>

            <div className="text-center space-y-3">
              <h3 className="text-lg font-extrabold text-slate-800">{currentTt.title}</h3>
              <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white shadow-inner">
                <p className="text-xl sm:text-2xl font-black leading-relaxed tracking-wide text-sky-100">
                  "{currentTt.text}"
                </p>
              </div>
            </div>

            {currentTt.tips && (
              <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100 text-xs text-sky-900 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                <span><strong>Tips Guru:</strong> {currentTt.tips}</span>
              </div>
            )}

            {/* Controls & Timer */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-3">
                <div className={`text-3xl font-mono font-black ${ttTimeLeft <= 3 && ttRunning ? 'text-rose-600 animate-pulse' : 'text-slate-900'}`}>
                  {ttTimeLeft}s
                </div>
                <span className="text-[11px] font-bold uppercase text-slate-400">
                  Target: {currentTt.targetSeconds}s
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => {
                    soundService.playClick();
                    speechService.speak(currentTt.text, 0.9);
                  }}
                  className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-all"
                >
                  <Volume2 className="w-4 h-4 text-blue-600" />
                  <span>Dengar Contoh</span>
                </button>

                <button
                  onClick={() => {
                    if (!ttRunning) {
                      if (ttTimeLeft === 0) setTtTimeLeft(currentTt.targetSeconds);
                      soundService.playStart();
                    } else {
                      soundService.playClick();
                    }
                    setTtRunning(!ttRunning);
                  }}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all"
                >
                  {ttRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                  <span>{ttRunning ? 'Jeda' : 'Mulai Tantangan'}</span>
                </button>

                <button
                  onClick={() => {
                    soundService.playClick();
                    setTtRunning(false);
                    const prevIdx = (ttIndex - 1 + tongueTwisters.length) % tongueTwisters.length;
                    setTtIndex(prevIdx);
                    setTtTimeLeft(tongueTwisters[prevIdx]?.targetSeconds || 12);
                  }}
                  className="px-3.5 py-2.5 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-all"
                >
                  ← Sebelumnya
                </button>

                <button
                  onClick={() => {
                    soundService.playWinFanfare();
                    setTtRunning(false);
                    awardXp(15, `Tongue Twister: "${currentTt.title}"`);
                    const nextIdx = (ttIndex + 1) % tongueTwisters.length;
                    setTtIndex(nextIdx);
                    setTtTimeLeft(tongueTwisters[nextIdx]?.targetSeconds || 12);
                  }}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Berhasil (+15 XP)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <CreateInteractiveQuestionModal
        isOpen={showCreateModal}
        defaultGame={activeSubTab}
        onClose={() => setShowCreateModal(false)}
        onCreated={(gameType: InteractiveGameType) => {
          setActiveSubTab(gameType);
          if (gameType === 'taboo') {
            setTabooCards(storageService.getTabooCards());
            setTabooIndex(0);
          } else if (gameType === 'yes-and') {
            setYesAndPrompts(storageService.getYesAndPrompts());
            setYesAndIndex(0);
          } else if (gameType === '432') {
            setFttTopics(storageService.getFourThreeTwoTopics());
            setFttIndex(0);
          } else if (gameType === 'speed-talk') {
            setSpeedTopics(storageService.getSpeedTalkingTopics());
            setSpeedIndex(0);
          } else if (gameType === 'shadowing') {
            setShadowLessons(storageService.getShadowingLessons());
            setShadowIndex(0);
            setShadowSentenceIndex(0);
          } else if (gameType === 'visual-story') {
            setVisualPrompts(storageService.getVisualStoryPrompts());
            setVisualIndex(0);
          } else if (gameType === 'tongue-twister') {
            const updated = storageService.getTongueTwisters();
            setTongueTwisters(updated);
            setTtIndex(0);
            setTtTimeLeft(updated[0]?.targetSeconds || 12);
            setTtRunning(false);
          }
        }}
      />
    </div>
  );
};
