import React, { useState, useEffect } from 'react';
import { useArena } from '../../context/ArenaContext';
import {
  JEOPARDY_CATEGORIES,
  JEOPARDY_POINTS,
  JEOPARDY_QUESTIONS,
  JeopardyQuestion
} from '../../data/jeopardyData';
import { soundService } from '../../services/soundService';
import { speechService } from '../../services/speechService';
import { celebrateReward } from '../../services/gamificationService';
import {
  Trophy,
  Users,
  Sparkles,
  Volume2,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  RotateCcw,
  Play,
  Flag
} from 'lucide-react';

interface JeopardyTeam {
  id: string;
  name: string;
  score: number;
  color: string;
}

const TEAM_COLORS = ['#2563EB', '#E11D48', '#059669', '#D97706'];

export const JeopardyQuizView: React.FC = () => {
  const { level, addToast } = useArena();
  const [teamCount, setTeamCount] = useState<number>(2);
  const [teamNames, setTeamNames] = useState<string[]>(['Tim Alpha', 'Tim Beta', 'Tim Gamma', 'Tim Delta']);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);

  const [teams, setTeams] = useState<JeopardyTeam[]>([]);
  const [activeTeamIdx, setActiveTeamIdx] = useState(0);
  const [answeredIds, setAnsweredIds] = useState<string[]>([]);
  const [activeQuestion, setActiveQuestion] = useState<JeopardyQuestion | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  const levelQuestions = JEOPARDY_QUESTIONS.filter(q => q.level === level);

  useEffect(() => {
    if (!activeQuestion) return;
    setTimeLeft(30);
    setShowAnswer(false);
    if (activeQuestion.audioText) {
      const t = setTimeout(() => speechService.speak(activeQuestion.audioText || '', 0.95), 300);
      return () => clearTimeout(t);
    }
  }, [activeQuestion]);

  useEffect(() => {
    if (!activeQuestion || showAnswer) return;
    const t = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(t);
          soundService.playBuzzer();
          return 0;
        }
        if (prev <= 4) soundService.playTick();
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [activeQuestion, showAnswer]);

  const handleStartGame = () => {
    soundService.playSuccess();
    const initialTeams: JeopardyTeam[] = Array.from({ length: teamCount }, (_, idx) => ({
      id: `team-${idx}`,
      name: teamNames[idx].trim() || `Tim ${idx + 1}`,
      score: 0,
      color: TEAM_COLORS[idx]
    }));
    setTeams(initialTeams);
    setActiveTeamIdx(0);
    setAnsweredIds([]);
    setGameStarted(true);
    setGameFinished(false);
  };

  const handleResolveQuestion = (isCorrect: boolean) => {
    if (!activeQuestion) return;
    speechService.stop();

    const updatedTeams = [...teams];
    const currentTeam = updatedTeams[activeTeamIdx];

    if (isCorrect) {
      soundService.playSuccess();
      updatedTeams[activeTeamIdx] = {
        ...currentTeam,
        score: currentTeam.score + activeQuestion.points
      };
      addToast({
        type: 'success',
        title: `Benar! +${activeQuestion.points} Poin`,
        message: `${currentTeam.name} menjawab tepat kategori ${activeQuestion.category}!`
      });
    } else {
      soundService.playBuzzer();
    }

    const nextAnswered = [...answeredIds, activeQuestion.id];
    setTeams(updatedTeams);
    setAnsweredIds(nextAnswered);
    setActiveQuestion(null);

    if (nextAnswered.length >= levelQuestions.length) {
      soundService.playWinFanfare();
      celebrateReward();
      setGameFinished(true);
    } else {
      setActiveTeamIdx((activeTeamIdx + 1) % updatedTeams.length);
    }
  };

  if (!gameStarted) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
        {/* Pastel Header */}
        <div className="rounded-3xl bg-gradient-to-r from-indigo-50 via-sky-50 to-amber-50 border border-indigo-200/80 p-6 sm:p-8 shadow-xs space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-indigo-200 text-indigo-700 text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Classroom Team Quiz Show • Level {level.toUpperCase()}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            JEOPARDY! English Quiz Show
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
            Permainan kuis papan poin (100–400) bergaya acara TV! Bagi kelas menjadi 2–4 kelompok, pilih kategori & poin, dan rebut skor tertinggi!
          </p>
        </div>

        {/* Setup Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-5">
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2">
              1. Jumlah Kelompok
            </label>
            <div className="flex gap-2.5">
              {[2, 3, 4].map(cnt => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => {
                    soundService.playClick();
                    setTeamCount(cnt);
                  }}
                  className={`px-5 py-2.5 rounded-xl text-xs font-black border-2 transition-all ${
                    teamCount === cnt
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {cnt} Kelompok
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2">
              2. Nama Kelompok
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Array.from({ length: teamCount }, (_, i) => (
                <div key={i} className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span
                    className="w-6 h-6 rounded-lg text-white text-xs font-black flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: TEAM_COLORS[i] }}
                  >
                    {i + 1}
                  </span>
                  <input
                    type="text"
                    value={teamNames[i]}
                    onChange={(e) => {
                      const next = [...teamNames];
                      next[i] = e.target.value;
                      setTeamNames(next);
                    }}
                    className="flex-1 bg-transparent text-xs font-bold text-slate-900 focus:outline-none"
                    placeholder={`Nama Tim ${i + 1}`}
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleStartGame}
            className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-black shadow-md transition-all flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4" />
            <span>Mulai Jeopardy! Quiz Show ({level.toUpperCase()})</span>
          </button>
        </div>
      </div>
    );
  }

  if (gameFinished) {
    const sorted = [...teams].sort((a, b) => b.score - a.score);
    const winner = sorted[0];
    return (
      <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
        <div className="rounded-3xl bg-gradient-to-br from-amber-50 via-sky-50 to-indigo-50 border border-amber-200 p-8 text-center space-y-3 shadow-sm">
          <Trophy className="w-14 h-14 text-amber-500 mx-auto" />
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            Selamat, {winner?.name}! 🎉
          </h2>
          <p className="text-sm text-slate-600">
            Juara 1 Jeopardy! English Quiz Show dengan total <strong>{winner?.score} Poin</strong>!
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2.5">
          {sorted.map((t, idx) => (
            <div key={t.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-slate-900 text-white text-xs font-black flex items-center justify-center">
                  #{idx + 1}
                </span>
                <span className="font-black text-sm text-slate-900">{t.name}</span>
              </div>
              <span className="font-mono font-black text-base text-blue-600">{t.score} PTS</span>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-3">
          <button
            type="button"
            onClick={handleStartGame}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Main Lagi</span>
          </button>
          <button
            type="button"
            onClick={() => setGameStarted(false)}
            className="px-6 py-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold"
          >
            Ubah Kelompok
          </button>
        </div>
      </div>
    );
  }

  const activeTeam = teams[activeTeamIdx];

  return (
    <div className="max-w-6xl mx-auto space-y-4 animate-fadeIn">
      {/* Top Scoreboard Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          {teams.map((team, idx) => {
            const isTurn = idx === activeTeamIdx;
            return (
              <button
                key={team.id}
                type="button"
                onClick={() => setActiveTeamIdx(idx)}
                className={`px-3.5 py-2 rounded-xl border-2 text-left transition-all flex items-center gap-2.5 ${
                  isTurn
                    ? 'border-blue-600 bg-blue-50 shadow-xs scale-[1.03]'
                    : 'border-slate-200 bg-slate-50 opacity-80 hover:opacity-100'
                }`}
              >
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: team.color }} />
                <div>
                  <div className="text-[11px] font-black text-slate-900">
                    {team.name} {isTurn && <span className="text-blue-600">(Giliran)</span>}
                  </div>
                  <div className="font-mono font-black text-xs text-blue-700">{team.score} PTS</div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-extrabold">
            Level: {level.toUpperCase()}
          </span>
          <button
            type="button"
            onClick={() => {
              soundService.playWinFanfare();
              celebrateReward();
              setGameFinished(true);
            }}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5"
          >
            <Flag className="w-3.5 h-3.5 text-amber-400" />
            <span>Selesai</span>
          </button>
        </div>
      </div>

      {/* Jeopardy 5x4 Grid Board */}
      <div className="bg-white rounded-3xl border border-slate-200 p-3 sm:p-5 shadow-xs overflow-x-auto">
        <div className="min-w-[640px] grid grid-cols-5 gap-2.5 sm:gap-3">
          {/* Category Headers */}
          {JEOPARDY_CATEGORIES.map(cat => (
            <div
              key={cat}
              className="py-3 px-2 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-center font-black text-xs sm:text-sm shadow-xs"
            >
              {cat}
            </div>
          ))}

          {/* Point Rows (100 - 400) */}
          {JEOPARDY_POINTS.map(pts =>
            JEOPARDY_CATEGORIES.map(cat => {
              const q = levelQuestions.find(item => item.category === cat && item.points === pts);
              const isUsed = q ? answeredIds.includes(q.id) : true;

              return (
                <button
                  key={`${cat}-${pts}`}
                  type="button"
                  disabled={!q || isUsed}
                  onClick={() => {
                    if (!q) return;
                    soundService.playCardDraw();
                    setActiveQuestion(q);
                  }}
                  className={`h-20 sm:h-24 rounded-2xl border-2 font-mono font-black text-xl sm:text-2xl transition-all flex items-center justify-center ${
                    isUsed
                      ? 'bg-slate-100 border-slate-200 text-slate-300 cursor-default'
                      : 'bg-gradient-to-br from-sky-50 to-indigo-50 hover:from-amber-100 hover:to-amber-200 border-blue-200 hover:border-amber-400 text-blue-700 hover:text-amber-900 shadow-xs hover:scale-[1.03] active:scale-95 cursor-pointer'
                  }`}
                >
                  {isUsed ? '✓' : pts}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Active Question Modal */}
      {activeQuestion && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-modalPop">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-blue-100">
                  {activeQuestion.category} • {activeQuestion.points} Poin
                </div>
                <div className="text-sm font-black">
                  Giliran: {activeTeam?.name}
                </div>
              </div>
              <div className={`px-3 py-1.5 rounded-xl font-mono font-black text-xs flex items-center gap-1.5 ${
                timeLeft <= 5 ? 'bg-rose-500 text-white animate-pulse' : 'bg-white/20 text-white'
              }`}>
                <Clock className="w-3.5 h-3.5" />
                <span>{timeLeft}s</span>
              </div>
            </div>

            <div className="p-6 space-y-4">
              {activeQuestion.audioText && (
                <button
                  type="button"
                  onClick={() => speechService.speak(activeQuestion.audioText || '', 0.95)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Putar Audio Listening</span>
                </button>
              )}

              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-base sm:text-lg font-extrabold text-slate-900 leading-relaxed">
                {activeQuestion.prompt}
              </div>

              <button
                type="button"
                onClick={() => {
                  soundService.playClick();
                  setShowAnswer(v => !v);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-xs font-extrabold"
              >
                <Eye className="w-4 h-4" />
                <span>{showAnswer ? 'Sembunyikan Kunci Jawaban' : 'Lihat Kunci Jawaban (Guru)'}</span>
              </button>

              {showAnswer && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs space-y-1 animate-fadeIn">
                  <div className="font-black text-emerald-900">Jawaban: {activeQuestion.answer}</div>
                  <div className="text-emerald-800">{activeQuestion.explanation}</div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => handleResolveQuestion(false)}
                className="px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-extrabold flex items-center gap-1.5"
              >
                <XCircle className="w-4 h-4" />
                <span>Salah / Lewati (0)</span>
              </button>
              <button
                type="button"
                onClick={() => handleResolveQuestion(true)}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black flex items-center gap-1.5 shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Benar (+{activeQuestion.points} Poin)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
