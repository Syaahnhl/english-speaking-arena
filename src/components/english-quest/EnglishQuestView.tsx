import React, { useState, useEffect, useRef } from 'react';
import {
  QuestGameState,
  QuestQuestion,
  QuestTile,
  QuestSkillCategory
} from '../../types';
import {
  QUEST_BOARD_TILES,
  QUEST_TILE_THEMES,
  ENGLISH_QUEST_QUESTIONS,
  QUEST_CHANCE_EVENTS,
  QUEST_MYSTERY_EVENTS,
  QuestSpecialEvent
} from '../../data/englishQuestData';
import { useArena } from '../../context/ArenaContext';
import { storageService } from '../../services/storageService';
import { soundService } from '../../services/soundService';
import { celebrateReward } from '../../services/gamificationService';
import { QuestSetupScreen } from './QuestSetupScreen';
import { QuestBoard } from './QuestBoard';
import { QuestQuestionCardModal } from './QuestQuestionCardModal';
import { QuestSpecialTileModal } from './QuestSpecialTileModal';
import { QuestResultsScreen } from './QuestResultsScreen';
import {
  Trophy,
  Volume2,
  VolumeX,
  Flag,
  History,
  Sparkles,
  Coins,
  Flame,
  ArrowLeft
} from 'lucide-react';

export const EnglishQuestView: React.FC = () => {
  const { awardXp, addToast, soundEnabled, toggleSound } = useArena();

  const [savedGame, setSavedGame] = useState<QuestGameState | null>(() => storageService.getQuestState());
  const [gameState, setGameState] = useState<QuestGameState | null>(null);

  const [isRolling, setIsRolling] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [statusMessage, setStatusMessage] = useState('Klik ROLL DICE untuk memulai giliran!');

  const [activeQuestion, setActiveQuestion] = useState<{
    question: QuestQuestion;
    isChallenge: boolean;
    tileLabel: string;
  } | null>(null);

  const [activeSpecialTile, setActiveSpecialTile] = useState<{
    tile: QuestTile;
    event: QuestSpecialEvent | null;
  } | null>(null);

  const moveTimerRef = useRef<any>(null);

  // Persist game state safely on every update
  useEffect(() => {
    if (gameState) {
      if (gameState.status === 'playing') {
        storageService.saveQuestState(gameState);
      } else if (gameState.status === 'finished') {
        storageService.clearQuestState();
        setSavedGame(null);
      }
    }
  }, [gameState]);

  useEffect(() => {
    return () => {
      if (moveTimerRef.current) clearInterval(moveTimerRef.current);
    };
  }, []);

  const pickQuestionForCategory = (
    category: QuestSkillCategory,
    state: QuestGameState
  ): QuestQuestion => {
    const used = new Set(state.usedQuestionIds);

    // For 'mixed', draw from any skill category that hasn't been used
    const categoryPool =
      category === 'mixed'
        ? ENGLISH_QUEST_QUESTIONS
        : ENGLISH_QUEST_QUESTIONS.filter(q => q.category === category);

    // 1. Prefer matching difficulty + unused
    let candidates = categoryPool.filter(q => q.difficulty === state.difficulty && !used.has(q.id));
    // 2. Fallback: any difficulty in category + unused
    if (candidates.length === 0) {
      candidates = categoryPool.filter(q => !used.has(q.id));
    }
    // 3. Fallback: any unused question across entire bank
    if (candidates.length === 0) {
      candidates = ENGLISH_QUEST_QUESTIONS.filter(q => !used.has(q.id));
    }
    // 4. Ultimate fallback if all questions exhausted
    if (candidates.length === 0) {
      candidates = categoryPool.length > 0 ? categoryPool : ENGLISH_QUEST_QUESTIONS;
    }

    return candidates[Math.floor(Math.random() * candidates.length)];
  };

  const checkGameCompletion = (nextState: QuestGameState): boolean => {
    if (nextState.completionRule === 'questions') {
      return nextState.totalQuestionsAnswered >= nextState.targetValue;
    }
    if (nextState.completionRule === 'rounds') {
      return nextState.currentRound > nextState.targetValue;
    }
    if (nextState.completionRule === 'target-score') {
      return nextState.players.some(p => p.score >= nextState.targetValue);
    }
    return false;
  };

  const advanceTurn = (state: QuestGameState): QuestGameState => {
    let nextIdx = (state.currentPlayerIndex + 1) % state.players.length;
    let nextRound = state.currentRound + (nextIdx === 0 ? 1 : 0);
    const updatedPlayers = [...state.players];

    // Check if next player has skipNextTurn
    let guard = 0;
    while (updatedPlayers[nextIdx].skipNextTurn && guard < updatedPlayers.length) {
      const skippedName = updatedPlayers[nextIdx].name;
      updatedPlayers[nextIdx] = { ...updatedPlayers[nextIdx], skipNextTurn: false };
      addToast({
        type: 'info',
        title: 'Giliran Dilewati',
        message: `${skippedName} melewati 1 giliran karena efek kartu sebelumnya.`
      });
      nextIdx = (nextIdx + 1) % updatedPlayers.length;
      if (nextIdx === 0) nextRound += 1;
      guard++;
    }

    const candidateState: QuestGameState = {
      ...state,
      players: updatedPlayers,
      currentPlayerIndex: nextIdx,
      currentRound: nextRound
    };

    if (checkGameCompletion(candidateState)) {
      soundService.playWinFanfare();
      celebrateReward();
      return { ...candidateState, status: 'finished' };
    }

    setStatusMessage(`Giliran ${updatedPlayers[nextIdx].name}! Klik ROLL DICE.`);
    return candidateState;
  };

  const handleTileLanding = (state: QuestGameState, diceRoll: number) => {
    const player = state.players[state.currentPlayerIndex];
    const tile = QUEST_BOARD_TILES[player.position];

    if (!tile.isSpecial) {
      const skillCat = tile.type as QuestSkillCategory;
      const question = pickQuestionForCategory(skillCat, state);
      setStatusMessage(`${player.name} mendarat di ${tile.label}! Jawab kartu ${QUEST_TILE_THEMES[skillCat].label}.`);
      setActiveQuestion({ question, isChallenge: false, tileLabel: tile.label });
      return;
    }

    // Special tiles
    if (tile.type === 'challenge') {
      const question = pickQuestionForCategory('mixed', state);
      setStatusMessage(`${player.name} mendarat di CHALLENGE! Hadiah ekstra +80 XP!`);
      setActiveQuestion({ question, isChallenge: true, tileLabel: tile.label });
      return;
    }

    if (tile.type === 'chance' || tile.type === 'mystery') {
      const pool = tile.type === 'chance' ? QUEST_CHANCE_EVENTS : QUEST_MYSTERY_EVENTS;
      const ev = pool[Math.floor(Math.random() * pool.length)];
      soundService.playCardDraw();
      setActiveSpecialTile({ tile, event: ev });
      return;
    }

    // START, BONUS, REST
    soundService.playPop();
    setActiveSpecialTile({ tile, event: null });
  };

  const handleRollDice = () => {
    if (!gameState || isRolling || isMoving || activeQuestion || activeSpecialTile) return;

    setIsRolling(true);
    soundService.playDiceRoll();
    const diceResult = Math.floor(Math.random() * 6) + 1;
    setStatusMessage(`${gameState.players[gameState.currentPlayerIndex].name} melempar dadu...`);

    setTimeout(() => {
      setIsRolling(false);
      setIsMoving(true);
      setGameState(prev => (prev ? { ...prev, lastDiceRoll: diceResult } : null));
      setStatusMessage(`Dadu keluar angka ${diceResult}! Pion bergerak...`);

      let stepsMoved = 0;
      if (moveTimerRef.current) clearInterval(moveTimerRef.current);

      moveTimerRef.current = setInterval(() => {
        stepsMoved += 1;
        soundService.playTick();

        setGameState(prev => {
          if (!prev) return null;
          const pIdx = prev.currentPlayerIndex;
          const players = [...prev.players];
          const curr = players[pIdx];
          const nextPos = (curr.position + 1) % QUEST_BOARD_TILES.length;

          // Passed START check (when wrapping from 35 -> 0, and not final landing on 0 which handles its own)
          let bonusXp = 0;
          if (nextPos === 0 && stepsMoved < diceResult) {
            bonusXp = 100;
            soundService.playSuccess();
            addToast({
              type: 'xp',
              title: 'Melewati START!',
              message: `${curr.name} mendapat +100 Bonus XP!`,
              xpAmount: 100
            });
          }

          players[pIdx] = {
            ...curr,
            position: nextPos,
            xp: curr.xp + bonusXp,
            score: curr.score + bonusXp
          };

          const updated: QuestGameState = { ...prev, players };

          if (stepsMoved >= diceResult) {
            clearInterval(moveTimerRef.current);
            setIsMoving(false);
            setTimeout(() => handleTileLanding(updated, diceResult), 220);
          }

          return updated;
        });
      }, 190);
    }, 600);
  };

  const handleQuestionComplete = (result: {
    isCorrect: boolean;
    xpEarned: number;
    scoreEarned: number;
    usedFreeRetry: boolean;
    summary: string;
  }) => {
    if (!gameState || !activeQuestion) return;
    const { question, tileLabel } = activeQuestion;

    // Award global XP & student points
    if (result.xpEarned > 0) {
      awardXp(result.xpEarned, `English Quest (${QUEST_TILE_THEMES[question.category].label})`);
      const currentP = gameState.players[gameState.currentPlayerIndex];
      if (currentP.studentId) {
        storageService.addStudentPoints(currentP.studentId, result.xpEarned);
      }
    }

    setGameState(prev => {
      if (!prev) return null;
      const pIdx = prev.currentPlayerIndex;
      const players = [...prev.players];
      const curr = players[pIdx];

      const nextStreak = result.isCorrect ? curr.streak + 1 : 0;
      const prevCatStat = curr.categoryStats[question.category];

      players[pIdx] = {
        ...curr,
        xp: curr.xp + result.xpEarned,
        score: curr.score + result.scoreEarned,
        coins: curr.coins + (result.isCorrect ? 25 : 0),
        correctCount: curr.correctCount + (result.isCorrect ? 1 : 0),
        incorrectCount: curr.incorrectCount + (result.isCorrect ? 0 : 1),
        streak: nextStreak,
        bestStreak: Math.max(curr.bestStreak, nextStreak),
        doubleXpTurns: Math.max(0, curr.doubleXpTurns - 1),
        freeRetry: result.usedFreeRetry ? false : curr.freeRetry,
        categoryStats: {
          ...curr.categoryStats,
          [question.category]: {
            attempted: prevCatStat.attempted + 1,
            correct: prevCatStat.correct + (result.isCorrect ? 1 : 0)
          }
        }
      };

      const historyItem = {
        id: `qth-${Date.now()}`,
        round: prev.currentRound,
        playerId: curr.id,
        playerName: curr.name,
        playerColor: curr.color,
        dice: prev.lastDiceRoll || 0,
        tileLabel,
        tileType: question.category,
        questionId: question.id,
        questionPrompt: question.prompt,
        isCorrect: result.isCorrect,
        xpEarned: result.xpEarned,
        summary: result.summary
      };

      const nextState: QuestGameState = {
        ...prev,
        players,
        totalQuestionsAnswered: prev.totalQuestionsAnswered + 1,
        usedQuestionIds: [...prev.usedQuestionIds, question.id],
        turnHistory: [historyItem, ...prev.turnHistory]
      };

      return advanceTurn(nextState);
    });

    setActiveQuestion(null);
  };

  const handleSpecialTileContinue = () => {
    if (!gameState || !activeSpecialTile) return;
    const { tile, event } = activeSpecialTile;

    setGameState(prev => {
      if (!prev) return null;
      const pIdx = prev.currentPlayerIndex;
      const players = [...prev.players];
      let curr = { ...players[pIdx] };
      let summary = tile.description;
      let xpEarned = 0;

      if (tile.type === 'start') {
        xpEarned = 100;
        curr.xp += 100;
        curr.score += 100;
        curr.coins += 30;
        awardXp(100, 'English Quest: Landed on START');
        summary = 'Mendarat di START! Mendapat +100 XP & +30 Coins.';
      } else if (tile.type === 'bonus') {
        xpEarned = 120;
        curr.xp += 120;
        curr.score += 120;
        curr.coins += 40;
        awardXp(120, 'English Quest: Bonus Tile');
        summary = 'Kotak BONUS! Mendapat +120 XP & +40 Coins.';
      } else if (tile.type === 'rest') {
        summary = 'Beristirahat sejenak di Rest Zone.';
      } else if (event) {
        summary = `${event.title}: ${event.description}`;
        if (event.kind === 'xp-bonus') {
          xpEarned = event.value;
          curr.xp += event.value;
          curr.score += event.value;
          curr.coins += 30;
          awardXp(event.value, `English Quest: ${event.title}`);
        } else if (event.kind === 'double-xp') {
          curr.doubleXpTurns += event.value;
        } else if (event.kind === 'free-retry') {
          curr.freeRetry = true;
        } else if (event.kind === 'lose-turn') {
          curr.skipNextTurn = true;
        } else if (event.kind === 'xp-penalty') {
          curr.score = Math.max(0, curr.score - event.value);
        } else if (event.kind === 'bonus-move') {
          curr.position = (curr.position + event.value) % QUEST_BOARD_TILES.length;
        }
      }

      players[pIdx] = curr;
      const historyItem = {
        id: `qth-${Date.now()}`,
        round: prev.currentRound,
        playerId: curr.id,
        playerName: curr.name,
        playerColor: curr.color,
        dice: prev.lastDiceRoll || 0,
        tileLabel: tile.label,
        tileType: tile.type,
        xpEarned,
        summary
      };

      const nextState: QuestGameState = {
        ...prev,
        players,
        turnHistory: [historyItem, ...prev.turnHistory]
      };

      return advanceTurn(nextState);
    });

    setActiveSpecialTile(null);
  };

  // RENDER SETUP SCREEN
  if (!gameState || gameState.status === 'setup') {
    return (
      <QuestSetupScreen
        savedGame={savedGame}
        onStartNewGame={(newState) => {
          setGameState(newState);
          setStatusMessage(`Giliran ${newState.players[0].name}! Klik ROLL DICE.`);
        }}
        onResumeGame={() => {
          if (savedGame) {
            setGameState(savedGame);
            setStatusMessage(`Permainan dilanjutkan! Giliran ${savedGame.players[savedGame.currentPlayerIndex]?.name}.`);
          }
        }}
        onDiscardSaved={() => {
          storageService.clearQuestState();
          setSavedGame(null);
        }}
      />
    );
  }

  // RENDER RESULTS SCREEN
  if (gameState.status === 'finished') {
    return (
      <QuestResultsScreen
        gameState={gameState}
        onPlayAgain={() => {
          setGameState(null);
          setSavedGame(null);
        }}
        onBackToMenu={() => {
          setGameState(null);
          setSavedGame(null);
        }}
      />
    );
  }

  // RENDER MAIN GAME SCREEN
  const currentPlayer = gameState.players[gameState.currentPlayerIndex];

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Top Game Control Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              soundService.playClick();
              setSavedGame(gameState);
              setGameState(null);
            }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Menu</span>
          </button>

          <div>
            <h1 className="font-black text-base text-slate-900 tracking-tight flex items-center gap-2">
              <span>ENGLISH QUEST</span>
              <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-700 text-[10px] font-extrabold uppercase">
                {gameState.difficulty}
              </span>
            </h1>
            <p className="text-[11px] text-slate-500">
              Putaran {gameState.currentRound} • Tantangan Terjawab: {gameState.totalQuestionsAnswered}
              {gameState.completionRule === 'questions' ? ` / ${gameState.targetValue}` : ''}
              {gameState.completionRule === 'rounds' ? ` (Maks ${gameState.targetValue} Putaran)` : ''}
              {gameState.completionRule === 'target-score' ? ` (Target ${gameState.targetValue} Pts)` : ''}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleSound}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            title={soundEnabled ? 'Bisukan Suara' : 'Aktifkan Suara'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-blue-600" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          </button>

          <button
            onClick={() => {
              if (window.confirm('Akhiri permainan sekarang dan lihat hasil akhir?')) {
                soundService.playWinFanfare();
                celebrateReward();
                setGameState(prev => (prev ? { ...prev, status: 'finished' } : null));
              }
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-sm transition-all"
          >
            <Flag className="w-3.5 h-3.5 text-amber-400" />
            <span>Selesaikan Game</span>
          </button>
        </div>
      </div>

      {/* Main Layout: Players & Legend + Center Board + History */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* LEFT: Players Scoreboard & Category Legend */}
        <div className="xl:col-span-3 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-soft space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>Papan Skor Pemain</span>
            </h3>
            <div className="space-y-2.5">
              {gameState.players.map((p, idx) => {
                const isTurn = idx === gameState.currentPlayerIndex;
                return (
                  <div
                    key={p.id}
                    className={`p-3 rounded-2xl border-2 transition-all ${
                      isTurn
                        ? 'border-blue-600 bg-blue-50/70 shadow-sm'
                        : 'border-slate-100 bg-slate-50/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-7 h-7 rounded-full flex items-center justify-center text-sm shadow-xs flex-shrink-0"
                          style={{ backgroundColor: p.color }}
                        >
                          {p.avatar}
                        </span>
                        <div className="min-w-0">
                          <div className="font-extrabold text-xs text-slate-900 truncate">
                            {p.name} {isTurn && <span className="text-blue-600">(Giliran)</span>}
                          </div>
                          <div className="text-[10px] text-slate-500">
                            Kotak #{p.position} • {p.correctCount} Benar
                          </div>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="font-mono font-black text-sm text-blue-600">{p.score}</div>
                        <div className="text-[10px] text-slate-400 font-bold">PTS</div>
                      </div>
                    </div>

                    <div className="mt-2 pt-2 border-t border-slate-200/70 flex items-center justify-between text-[10px] font-bold text-slate-600">
                      <span className="flex items-center gap-1 text-amber-700">
                        <Coins className="w-3 h-3 text-amber-500" /> {p.coins}
                      </span>
                      <span className="flex items-center gap-1 text-rose-600">
                        <Flame className="w-3 h-3 text-rose-500" /> Streak {p.streak}
                      </span>
                      <span className="text-blue-600">+{p.xp} XP</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Category Color Legend */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-soft space-y-2.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>Legenda Warna Skill</span>
            </h3>
            <div className="grid grid-cols-2 gap-1.5 text-[11px] font-bold">
              {(['speaking', 'reading', 'listening', 'writing', 'grammar', 'vocabulary', 'mixed'] as QuestSkillCategory[]).map(cat => (
                <div key={cat} className={`px-2.5 py-1.5 rounded-xl border flex items-center gap-1.5 ${QUEST_TILE_THEMES[cat].badge}`}>
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: QUEST_TILE_THEMES[cat].hex }} />
                  <span className="truncate">{QUEST_TILE_THEMES[cat].label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CENTER: Monopoly-Style Board */}
        <div className="xl:col-span-6">
          <QuestBoard
            players={gameState.players}
            currentPlayerIndex={gameState.currentPlayerIndex}
            lastDiceRoll={gameState.lastDiceRoll}
            isRolling={isRolling}
            isMoving={isMoving}
            statusMessage={statusMessage}
            onRollDice={handleRollDice}
          />
        </div>

        {/* RIGHT: Turn History Log */}
        <div className="xl:col-span-3 bg-white rounded-2xl border border-slate-200 p-4 shadow-soft space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <History className="w-4 h-4 text-blue-600" />
            <span>Riwayat Giliran</span>
          </h3>

          {gameState.turnHistory.length === 0 ? (
            <div className="p-6 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200 text-xs text-slate-400">
              Belum ada aktivitas. Lempar dadu untuk memulai!
            </div>
          ) : (
            <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
              {gameState.turnHistory.slice(0, 20).map(item => (
                <div key={item.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-1">
                  <div className="flex items-center justify-between font-bold">
                    <span className="text-slate-800">{item.playerName} (🎲 {item.dice})</span>
                    {item.xpEarned > 0 && (
                      <span className="text-emerald-600 font-mono">+{item.xpEarned} XP</span>
                    )}
                  </div>
                  <div className="text-[11px] font-semibold text-blue-700">{item.tileLabel}</div>
                  <p className="text-[11px] text-slate-500 line-clamp-2">{item.summary}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Question Card Modal */}
      {activeQuestion && currentPlayer && (
        <QuestQuestionCardModal
          question={activeQuestion.question}
          questionNumber={gameState.totalQuestionsAnswered + 1}
          player={currentPlayer}
          isChallengeTile={activeQuestion.isChallenge}
          onComplete={handleQuestionComplete}
        />
      )}

      {/* Special Tile Modal */}
      {activeSpecialTile && currentPlayer && (
        <QuestSpecialTileModal
          tile={activeSpecialTile.tile}
          event={activeSpecialTile.event}
          playerName={currentPlayer.name}
          onContinue={handleSpecialTileContinue}
        />
      )}
    </div>
  );
};
