import React, { useState } from 'react';
import { QuestGameState, QuestSkillCategory } from '../../types';
import { QUEST_TILE_THEMES } from '../../data/englishQuestData';
import { Trophy, RotateCcw, Award, CheckCircle, XCircle, Sparkles, Clock } from 'lucide-react';

interface QuestResultsScreenProps {
  gameState: QuestGameState;
  onPlayAgain: () => void;
  onBackToMenu: () => void;
}

export const QuestResultsScreen: React.FC<QuestResultsScreenProps> = ({
  gameState,
  onPlayAgain,
  onBackToMenu
}) => {
  const [showReview, setShowReview] = useState(false);

  const sortedPlayers = [...gameState.players].sort((a, b) => {
    const rankA = a.finishRank ?? 999;
    const rankB = b.finishRank ?? 999;
    if (rankA !== rankB) return rankA - rankB;
    if (b.position !== a.position) return b.position - a.position;
    return b.score - a.score;
  });
  const winner = sortedPlayers[0];
  const elapsedSeconds = Math.max(1, Math.round((Date.now() - gameState.startedAt) / 1000));
  const elapsedMin = Math.floor(elapsedSeconds / 60);
  const elapsedSec = elapsedSeconds % 60;

  const incorrectHistory = gameState.turnHistory.filter(h => h.isCorrect === false);

  const getCategoryAnalysis = (player = winner) => {
    const entries = Object.entries(player.categoryStats) as [QuestSkillCategory, { attempted: number; correct: number }][];
    const attempted = entries.filter(([, s]) => s.attempted > 0);
    if (attempted.length === 0) return { best: '-', weakest: '-' };

    const withRate = attempted.map(([cat, s]) => ({
      cat,
      rate: s.correct / s.attempted,
      attempted: s.attempted
    }));
    withRate.sort((a, b) => b.rate - a.rate || b.attempted - a.attempted);
    return {
      best: QUEST_TILE_THEMES[withRate[0].cat].label,
      weakest: QUEST_TILE_THEMES[withRate[withRate.length - 1].cat].label
    };
  };

  const analysis = getCategoryAnalysis(winner);
  const totalAttempts = winner.correctCount + winner.incorrectCount;
  const accuracy = totalAttempts > 0 ? Math.round((winner.correctCount / totalAttempts) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
      {/* Winner Hero */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white p-8 text-center shadow-2xl space-y-4">
        <div className="w-20 h-20 rounded-3xl bg-amber-400/20 border border-amber-300/40 mx-auto flex items-center justify-center">
          <Trophy className="w-10 h-10 text-amber-300" />
        </div>
        <div className="space-y-1">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-300">
            English Quest Completed!
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">
            {gameState.mode === 'solo'
              ? `Hebat, ${winner.name}!`
              : `Pemenang: ${winner.avatar} ${winner.name}!`}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Total Skor: <strong className="text-amber-300">{winner.score} Pts</strong> • Total XP: <strong className="text-sky-300">+{winner.xp} XP</strong> • Waktu: {elapsedMin}m {elapsedSec}s
          </p>
        </div>

        {/* Achievement Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {accuracy >= 80 && (
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-bold flex items-center gap-1">
              <Award className="w-3.5 h-3.5" /> Accuracy Master ({accuracy}%)
            </span>
          )}
          {winner.bestStreak >= 3 && (
            <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-bold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Hot Streak ({winner.bestStreak}x)
            </span>
          )}
          <span className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/40 text-blue-200 text-xs font-bold flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {gameState.currentRound} Putaran
          </span>
        </div>
      </div>

      {/* Standings & Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
          <span className="text-xs font-bold text-slate-400 uppercase">Akurasi Jawaban</span>
          <div className="text-3xl font-black text-blue-600">{accuracy}%</div>
          <p className="text-xs text-slate-500">{winner.correctCount} Benar • {winner.incorrectCount} Salah</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
          <span className="text-xs font-bold text-slate-400 uppercase">Kategori Terbaik</span>
          <div className="text-xl font-black text-emerald-600">{analysis.best}</div>
          <p className="text-xs text-slate-500">Streak Terbaik: {winner.bestStreak}x berturut-turut</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-1">
          <span className="text-xs font-bold text-slate-400 uppercase">Rekomendasi Belajar</span>
          <div className="text-xl font-black text-amber-600">{analysis.weakest}</div>
          <p className="text-xs text-slate-500">Fokuskan latihan tambahan di kategori ini</p>
        </div>
      </div>

      {/* Multiplayer Leaderboard */}
      {sortedPlayers.length > 1 && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-3">
          <h3 className="font-extrabold text-sm text-slate-900">Klasemen Akhir Pemain</h3>
          <div className="space-y-2">
            {sortedPlayers.map((p, idx) => (
              <div
                key={p.id}
                className={`p-3.5 rounded-2xl border flex items-center justify-between ${
                  idx === 0 ? 'bg-amber-50/70 border-amber-300' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-xl bg-slate-900 text-white font-black text-xs flex items-center justify-center">
                    #{idx + 1}
                  </span>
                  <span className="text-xl">{p.avatar}</span>
                  <div>
                    <div className="font-bold text-sm text-slate-900">{p.name}</div>
                    <div className="text-[11px] text-slate-500">
                      {p.correctCount} Benar • {p.coins} Coins • +{p.xp} XP
                    </div>
                  </div>
                </div>
                <div className="text-right font-mono font-black text-lg text-blue-600">
                  {p.score} pts
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Review Incorrect Answers */}
      {incorrectHistory.length > 0 && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-slate-900">
              Review Jawaban yang Perlu Dipelajari ({incorrectHistory.length})
            </h3>
            <button
              onClick={() => setShowReview(!showReview)}
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              {showReview ? 'Sembunyikan' : 'Lihat Pembahasan'}
            </button>
          </div>

          {showReview && (
            <div className="space-y-2.5 pt-2">
              {incorrectHistory.map(item => (
                <div key={item.id} className="p-3.5 rounded-2xl bg-rose-50/50 border border-rose-200 text-xs space-y-1">
                  <div className="flex items-center gap-2 font-bold text-rose-800">
                    <XCircle className="w-4 h-4" />
                    <span>{item.playerName} • {item.tileLabel}</span>
                  </div>
                  {item.questionPrompt && <p className="text-slate-700 font-semibold">{item.questionPrompt}</p>}
                  <p className="text-slate-500">{item.summary}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          onClick={onBackToMenu}
          className="px-6 py-3 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold shadow-sm"
        >
          Kembali ke Pengaturan Game
        </button>
        <button
          onClick={onPlayAgain}
          className="px-8 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-lg flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Main Lagi!</span>
        </button>
      </div>
    </div>
  );
};
