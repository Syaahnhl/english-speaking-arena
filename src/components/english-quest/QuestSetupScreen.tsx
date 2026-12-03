import React, { useState } from 'react';
import { ProficiencyLevel, QuestGameState, QuestPlayer, QuestSkillCategory } from '../../types';
import { useArena } from '../../context/ArenaContext';
import { soundService } from '../../services/soundService';
import {
  Dices,
  User,
  Users,
  Sparkles,
  Compass,
  Flame,
  Play,
  RotateCcw,
  Trophy,
  Target,
  Clock
} from 'lucide-react';

interface QuestSetupScreenProps {
  savedGame: QuestGameState | null;
  onStartNewGame: (state: QuestGameState) => void;
  onResumeGame: () => void;
  onDiscardSaved: () => void;
}

const PAWN_COLORS = [
  { hex: '#2563EB', name: 'Royal Blue' },
  { hex: '#E11D48', name: 'Crimson Red' },
  { hex: '#059669', name: 'Emerald Green' },
  { hex: '#9333EA', name: 'Royal Purple' }
];

const PAWN_AVATARS = ['🦁', '🦊', '🐼', '🦉', '🚀', '⚡', '🎓', '🌟'];

const createEmptyCategoryStats = (): Record<QuestSkillCategory, { attempted: number; correct: number }> => ({
  speaking: { attempted: 0, correct: 0 },
  reading: { attempted: 0, correct: 0 },
  listening: { attempted: 0, correct: 0 },
  writing: { attempted: 0, correct: 0 },
  grammar: { attempted: 0, correct: 0 },
  vocabulary: { attempted: 0, correct: 0 },
  mixed: { attempted: 0, correct: 0 }
});

export const QuestSetupScreen: React.FC<QuestSetupScreenProps> = ({
  savedGame,
  onStartNewGame,
  onResumeGame,
  onDiscardSaved
}) => {
  const { activeClassStudents, activeTeacher, level: arenaLevel } = useArena();

  const [mode, setMode] = useState<'solo' | 'local'>('solo');
  const [difficulty, setDifficulty] = useState<ProficiencyLevel>(arenaLevel || 'intermediate');
  const [completionRule, setCompletionRule] = useState<'rounds' | 'target-score' | 'questions'>('questions');
  const [targetValue, setTargetValue] = useState<number>(10);
  const [playerCount, setPlayerCount] = useState<number>(2);

  const [playerConfigs, setPlayerConfigs] = useState([
    { name: activeClassStudents[0]?.name || activeTeacher?.name || 'Player 1', studentId: activeClassStudents[0]?.id, avatar: '🦁', color: PAWN_COLORS[0].hex },
    { name: activeClassStudents[1]?.name || 'Player 2', studentId: activeClassStudents[1]?.id, avatar: '🦊', color: PAWN_COLORS[1].hex },
    { name: activeClassStudents[2]?.name || 'Player 3', studentId: activeClassStudents[2]?.id, avatar: '🐼', color: PAWN_COLORS[2].hex },
    { name: activeClassStudents[3]?.name || 'Player 4', studentId: activeClassStudents[3]?.id, avatar: '🦉', color: PAWN_COLORS[3].hex }
  ]);

  const updatePlayerConfig = (idx: number, patch: Partial<{ name: string; studentId?: string; avatar: string; color: string }>) => {
    setPlayerConfigs(prev => prev.map((p, i) => (i === idx ? { ...p, ...patch } : p)));
  };

  const handleStart = () => {
    soundService.playWinFanfare();
    const activeCount = mode === 'solo' ? 1 : playerCount;
    const players: QuestPlayer[] = playerConfigs.slice(0, activeCount).map((cfg, idx) => ({
      id: `qp-${idx + 1}`,
      name: cfg.name.trim() || `Player ${idx + 1}`,
      studentId: cfg.studentId,
      avatar: cfg.avatar,
      color: cfg.color,
      position: 1,
      score: 0,
      xp: 0,
      coins: 50,
      correctCount: 0,
      incorrectCount: 0,
      streak: 0,
      bestStreak: 0,
      skipNextTurn: false,
      lockedOnTile: false,
      doubleXpTurns: 0,
      freeRetry: false,
      categoryStats: createEmptyCategoryStats()
    }));

    const newState: QuestGameState = {
      gameId: `quest-${Date.now()}`,
      mode,
      difficulty,
      completionRule,
      targetValue,
      currentRound: 1,
      totalQuestionsAnswered: 0,
      currentPlayerIndex: 0,
      players,
      usedQuestionIds: [],
      turnHistory: [],
      status: 'playing',
      turnPhase: 'question',
      startedAt: Date.now(),
      lastDiceRoll: null
    };

    onStartNewGame(newState);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn">
      {/* Hero Banner (Soft Pastel Theme) */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-50 via-sky-50 to-indigo-50 text-slate-900 p-6 sm:p-8 border border-blue-200/80 shadow-sm">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 border border-blue-200 text-blue-700 text-xs font-bold shadow-2xs">
              <Dices className="w-4 h-4 text-amber-500" />
              <span>Interactive English Board Game</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
              ENGLISH QUEST
            </h1>
            <p className="text-blue-700 text-sm font-bold">
              Roll the Dice. Explore. Learn. Master English!
            </p>
            <p className="text-slate-600 text-xs leading-relaxed">
              Permainan papan Ular Tangga (1–30) berbahasa Inggris! Lempar dadu, pilih 1 dari 4 kartu berwarna, jawab tantangannya untuk mendapat dadu lempar lagi—atau bertahan di kotak jika salah sampai giliran berikutnya!
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-[11px] font-bold">
            <span className="px-3 py-1.5 rounded-xl bg-rose-100 border border-rose-200 text-rose-700">Speaking</span>
            <span className="px-3 py-1.5 rounded-xl bg-blue-100 border border-blue-200 text-blue-700">Reading</span>
            <span className="px-3 py-1.5 rounded-xl bg-emerald-100 border border-emerald-200 text-emerald-700">Listening</span>
            <span className="px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-200 text-amber-800">Writing</span>
            <span className="px-3 py-1.5 rounded-xl bg-purple-100 border border-purple-200 text-purple-700">Grammar</span>
            <span className="px-3 py-1.5 rounded-xl bg-orange-100 border border-orange-200 text-orange-700">Vocabulary</span>
          </div>
        </div>
      </div>

      {/* Resume Saved Game Banner */}
      {savedGame && savedGame.status === 'playing' && (
        <div className="p-5 rounded-2xl bg-blue-50 border-2 border-blue-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
          <div className="space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-600 text-white">
              Permainan Tersimpan Ditemukan
            </span>
            <h3 className="font-extrabold text-sm text-slate-900">
              Lanjutkan sesi {savedGame.mode === 'solo' ? 'Solo' : `Multiplayer (${savedGame.players.length} Pemain)`} • Putaran {savedGame.currentRound} • Level {savedGame.difficulty.toUpperCase()}
            </h3>
            <p className="text-xs text-slate-600">
              Pemain: {savedGame.players.map(p => `${p.avatar} ${p.name} (${p.score} pts)`).join(', ')}
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => {
                soundService.playClick();
                onDiscardSaved();
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Mulai Baru</span>
            </button>
            <button
              onClick={() => {
                soundService.playStart();
                onResumeGame();
              }}
              className="px-5 py-2 rounded-xl text-xs font-extrabold bg-blue-600 hover:bg-blue-700 text-white shadow-md flex items-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Lanjutkan Game</span>
            </button>
          </div>
        </div>
      )}

      {/* Setup Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-card space-y-6">
        {/* 1. Game Mode & Difficulty */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2.5">
            <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block">
              1. Pilih Mode Permainan
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  soundService.playClick();
                  setMode('solo');
                }}
                className={`p-4 rounded-2xl border-2 text-left transition-all space-y-1.5 ${
                  mode === 'solo'
                    ? 'border-blue-600 bg-blue-50/70 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                }`}
              >
                <User className={`w-5 h-5 ${mode === 'solo' ? 'text-blue-600' : 'text-slate-400'}`} />
                <div className="font-extrabold text-sm text-slate-900">Solo Mode</div>
                <p className="text-[11px] text-slate-500">1 pemain fokus latihan mandiri & kejar skor pribadi.</p>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundService.playClick();
                  setMode('local');
                }}
                className={`p-4 rounded-2xl border-2 text-left transition-all space-y-1.5 ${
                  mode === 'local'
                    ? 'border-blue-600 bg-blue-50/70 shadow-sm'
                    : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                }`}
              >
                <Users className={`w-5 h-5 ${mode === 'local' ? 'text-blue-600' : 'text-slate-400'}`} />
                <div className="font-extrabold text-sm text-slate-900">Multiplayer Local</div>
                <p className="text-[11px] text-slate-500">2–4 pemain bergiliran di 1 layar (cocok untuk kelas!).</p>
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block">
              2. Tingkat Kesulitan Soal
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { id: 'beginner', label: 'Beginner', icon: Sparkles, desc: 'Dasar & Kosakata' },
                { id: 'intermediate', label: 'Intermediate', icon: Compass, desc: 'Menengah & Teks' },
                { id: 'advanced', label: 'Advanced', icon: Flame, desc: 'Kompleks & Idiom' }
              ].map(lvl => {
                const Icon = lvl.icon;
                const active = difficulty === lvl.id;
                return (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => {
                      soundService.playClick();
                      setDifficulty(lvl.id as ProficiencyLevel);
                    }}
                    className={`p-3.5 rounded-2xl border-2 text-left transition-all space-y-1 ${
                      active
                        ? 'border-blue-600 bg-blue-50/70 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-blue-600' : 'text-slate-400'}`} />
                    <div className="font-extrabold text-xs text-slate-900">{lvl.label}</div>
                    <div className="text-[10px] text-slate-500">{lvl.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. Completion Condition */}
        <div className="pt-4 border-t border-slate-100 space-y-2.5">
          <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block">
            3. Aturan Penyelesaian Game
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: 'questions', label: 'Jumlah Tantangan', icon: Target, presets: [8, 12, 16, 20], unit: 'Soal' },
              { id: 'rounds', label: 'Jumlah Putaran', icon: Clock, presets: [3, 5, 8, 10], unit: 'Putaran' },
              { id: 'target-score', label: 'Target Skor', icon: Trophy, presets: [500, 800, 1200, 1500], unit: 'Poin' }
            ].map(rule => {
              const Icon = rule.icon;
              const active = completionRule === rule.id;
              return (
                <div
                  key={rule.id}
                  onClick={() => {
                    soundService.playClick();
                    setCompletionRule(rule.id as any);
                    setTargetValue(rule.presets[1]);
                  }}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all space-y-2.5 ${
                    active ? 'border-blue-600 bg-blue-50/50' : 'border-slate-200 bg-slate-50/40 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2 font-extrabold text-xs text-slate-900">
                    <Icon className={`w-4 h-4 ${active ? 'text-blue-600' : 'text-slate-400'}`} />
                    <span>{rule.label}</span>
                  </div>
                  {active && (
                    <div className="flex flex-wrap gap-1.5" onClick={e => e.stopPropagation()}>
                      {rule.presets.map(val => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setTargetValue(val)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                            targetValue === val
                              ? 'bg-blue-600 text-white'
                              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {val} {rule.unit}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Players Setup */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              4. Pengaturan Pemain & Pion
            </label>
            {mode === 'local' && (
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-slate-500 font-semibold">Jumlah Pemain:</span>
                {[2, 3, 4].map(cnt => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => {
                      soundService.playClick();
                      setPlayerCount(cnt);
                    }}
                    className={`w-8 h-8 rounded-xl text-xs font-extrabold transition-all ${
                      playerCount === cnt
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cnt}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className={`grid grid-cols-1 ${mode === 'local' ? 'sm:grid-cols-2' : ''} gap-3`}>
            {playerConfigs.slice(0, mode === 'solo' ? 1 : playerCount).map((p, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-slate-700 flex items-center gap-2">
                    <span
                      className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs shadow-sm"
                      style={{ backgroundColor: p.color }}
                    >
                      {p.avatar}
                    </span>
                    Pemain {idx + 1}
                  </span>

                  {activeClassStudents.length > 0 && (
                    <select
                      value={p.studentId || ''}
                      onChange={e => {
                        const st = activeClassStudents.find(s => s.id === e.target.value);
                        if (st) updatePlayerConfig(idx, { name: st.name, studentId: st.id });
                      }}
                      className="text-[11px] font-semibold bg-white border border-slate-200 rounded-lg px-2 py-1 text-slate-700"
                    >
                      <option value="">-- Pilih Siswa Kelas --</option>
                      {activeClassStudents.map(st => (
                        <option key={st.id} value={st.id}>{st.name}</option>
                      ))}
                    </select>
                  )}
                </div>

                <input
                  type="text"
                  value={p.name}
                  onChange={e => updatePlayerConfig(idx, { name: e.target.value, studentId: undefined })}
                  placeholder={`Nama Pemain ${idx + 1}`}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-500"
                />

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {PAWN_AVATARS.map(av => (
                      <button
                        key={av}
                        type="button"
                        onClick={() => updatePlayerConfig(idx, { avatar: av })}
                        className={`w-7 h-7 rounded-lg text-sm flex items-center justify-center transition-all ${
                          p.avatar === av ? 'bg-blue-100 ring-2 ring-blue-500 scale-110' : 'hover:bg-slate-200'
                        }`}
                      >
                        {av}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Start Button */}
        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={handleStart}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center gap-2.5 active:scale-95"
          >
            <Play className="w-5 h-5 fill-white" />
            <span>MULAI PETUALANGAN ENGLISH QUEST!</span>
          </button>
        </div>
      </div>
    </div>
  );
};
