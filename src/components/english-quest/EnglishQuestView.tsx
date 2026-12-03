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
import { QuestDiceModal } from './QuestDiceModal';
import { QuestCardPickerModal } from './QuestCardPickerModal';
import { QuestQuestionCardModal } from './QuestQuestionCardModal';
import { QuestSpecialTileModal } from './QuestSpecialTileModal';
import { QuestResultsScreen } from './QuestResultsScreen';
import { QuestSkillPreviewModal } from './QuestSkillPreviewModal';
import {
  Trophy,
  Volume2,
  VolumeX,
  Flag,
  History,
  Sparkles,
  Coins,
  Flame,
  ArrowLeft,
  Maximize2,
  Minimize2
} from 'lucide-react';

export const EnglishQuestView: React.FC = () => {
  const { awardXp, addToast, soundEnabled, toggleSound } = useArena();

  const [savedGame, setSavedGame] = useState<QuestGameState | null>(() => storageService.getQuestState());
  const [gameState, setGameState] = useState<QuestGameState | null>(null);

  const [isRolling, setIsRolling] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [showDiceModal, setShowDiceModal] = useState(false);
  const [rolledNumber, setRolledNumber] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState('Klik "Buka 4 Kartu Soal" untuk memulai giliran!');

  const [cardPickerState, setCardPickerState] = useState<{
    category: QuestSkillCategory;
    tileIndex: number;
    tileLabel: string;
    isChallenge: boolean;
    isRetry: boolean;
  } | null>(null);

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
  const questContainerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [previewCategory, setPreviewCategory] = useState<QuestSkillCategory | null>(null);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = async () => {
    soundService.playClick();
    try {
      if (!document.fullscreenElement && questContainerRef.current) {
        await questContainerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {}
  };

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
    const categoryPool =
      category === 'mixed'
        ? ENGLISH_QUEST_QUESTIONS
        : ENGLISH_QUEST_QUESTIONS.filter(q => q.category === category);

    let candidates = categoryPool.filter(q => q.difficulty === state.difficulty && !used.has(q.id));
    if (candidates.length === 0) {
      candidates = categoryPool.filter(q => !used.has(q.id));
    }
    if (candidates.length === 0) {
      candidates = ENGLISH_QUEST_QUESTIONS.filter(q => !used.has(q.id));
    }
    if (candidates.length === 0) {
      candidates = categoryPool.length > 0 ? categoryPool : ENGLISH_QUEST_QUESTIONS;
    }

    return candidates[Math.floor(Math.random() * candidates.length)];
  };

  const checkGameCompletion = (players: QuestGameState['players']): boolean => {
    const finishedCount = players.filter(p => p.position >= 30).length;
    if (players.length <= 2) {
      // Solo or 2 players: finishes as soon as 1 player reaches Kotak #30
      return finishedCount >= 1;
    }
    // 3+ players: finishes once all players except the very last one reach Kotak #30
    return finishedCount >= players.length - 1;
  };

  const advanceTurn = (state: QuestGameState): QuestGameState => {
    let maxRank = state.players.reduce((max, p) => Math.max(max, p.finishRank || 0), 0);
    const updatedPlayers = state.players.map(p => {
      if (p.position >= 30 && !p.finishRank) {
        maxRank += 1;
        if (state.players.length >= 3) {
          addToast({
            type: 'success',
            title: `🏆 Finish Urutan #${maxRank}!`,
            message: `${p.name} mencapai Kotak #30 sebagai Juara #${maxRank}!`
          });
        }
        return { ...p, finishRank: maxRank };
      }
      return p;
    });

    if (checkGameCompletion(updatedPlayers)) {
      // Assign final rank to the remaining player(s) so full podium order is clear
      const finalPlayers = updatedPlayers.map(p => {
        if (!p.finishRank) {
          maxRank += 1;
          return { ...p, finishRank: maxRank };
        }
        return p;
      });
      soundService.playWinFanfare();
      celebrateReward();
      return {
        ...state,
        players: finalPlayers,
        status: 'finished',
        turnPhase: 'question'
      };
    }

    let nextIdx = (state.currentPlayerIndex + 1) % updatedPlayers.length;
    let nextRound = state.currentRound + (nextIdx === 0 ? 1 : 0);

    let guard = 0;
    while (guard < updatedPlayers.length) {
      const candidate = updatedPlayers[nextIdx];
      if (candidate.position >= 30) {
        // Already finished Kotak #30 — skip to next active player
        nextIdx = (nextIdx + 1) % updatedPlayers.length;
        if (nextIdx === 0) nextRound += 1;
        guard++;
        continue;
      }
      if (candidate.skipNextTurn) {
        const skippedName = candidate.name;
        updatedPlayers[nextIdx] = { ...candidate, skipNextTurn: false };
        addToast({
          type: 'info',
          title: 'Giliran Dilewati',
          message: `${skippedName} melewati 1 giliran karena efek kartu sebelumnya.`
        });
        nextIdx = (nextIdx + 1) % updatedPlayers.length;
        if (nextIdx === 0) nextRound += 1;
        guard++;
        continue;
      }
      break;
    }

    const candidateState: QuestGameState = {
      ...state,
      players: updatedPlayers,
      currentPlayerIndex: nextIdx,
      currentRound: nextRound,
      turnPhase: 'question'
    };

    const nextPlayer = updatedPlayers[nextIdx];
    setStatusMessage(
      nextPlayer.lockedOnTile
        ? `Giliran ${nextPlayer.name} (masih di Kotak #${nextPlayer.position})! Jawab soal sampai benar untuk mendapat dadu.`
        : `Giliran ${nextPlayer.name} di Kotak #${nextPlayer.position}! Klik "Buka 4 Kartu Soal".`
    );
    return candidateState;
  };

  const handleOpenQuestionCards = () => {
    if (!gameState || isRolling || isMoving || activeQuestion || activeSpecialTile || cardPickerState) return;
    if ((gameState.turnPhase || 'question') !== 'question') return;

    const currentP = gameState.players[gameState.currentPlayerIndex];
    const tile = QUEST_BOARD_TILES.find(t => t.index === currentP.position) || QUEST_BOARD_TILES[0];
    const isChallenge = tile.type === 'challenge' || tile.index === 30;
    const category: QuestSkillCategory = tile.isSpecial ? 'mixed' : (tile.type as QuestSkillCategory);

    soundService.playPop();
    setCardPickerState({
      category,
      tileIndex: tile.index,
      tileLabel: tile.label,
      isChallenge,
      isRetry: currentP.lockedOnTile
    });
  };

  const handleCardPicked = () => {
    if (!gameState || !cardPickerState) return;
    const question = pickQuestionForCategory(cardPickerState.category, gameState);
    const { isChallenge, tileLabel } = cardPickerState;
    setCardPickerState(null);
    setActiveQuestion({ question, isChallenge, tileLabel });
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
        lockedOnTile: !result.isCorrect,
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
        dice: 0,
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

      if (result.isCorrect) {
        // Player answered correctly -> now gets 1x Dice Roll in centered window!
        soundService.playSuccess();
        setStatusMessage(`Benar ${curr.name}! (+${result.xpEarned} XP) Silakan lempar dadu 1x!`);
        setRolledNumber(null);
        setShowDiceModal(true);
        return { ...nextState, turnPhase: 'can-roll' };
      }

      // Wrong answer -> Stay put on current tile & pass turn immediately!
      return advanceTurn(nextState);
    });

    setActiveQuestion(null);
  };

  const finishMovementAndAdvanceTurn = (stateAfterMove: QuestGameState, diceRoll: number) => {
    const pIdx = stateAfterMove.currentPlayerIndex;
    const player = stateAfterMove.players[pIdx];
    const landedTile = QUEST_BOARD_TILES.find(t => t.index === player.position) || QUEST_BOARD_TILES[0];

    let finalPos = player.position;
    let moveNote = `Maju ${diceRoll} langkah ke Kotak #${landedTile.index} (${landedTile.label}).`;

    // Check Ladder or Snake on landing!
    if (landedTile.ladderTo) {
      finalPos = landedTile.ladderTo;
      soundService.playWinFanfare();
      addToast({
        type: 'success',
        title: '🪜 Naik Tangga!',
        message: `${player.name} naik tangga dari Kotak #${landedTile.index} ke Kotak #${finalPos}!`
      });
      moveNote = `Dadu ${diceRoll} → Mendarat di #${landedTile.index}, naik tangga ke Kotak #${finalPos}!`;
    } else if (landedTile.snakeTo) {
      finalPos = landedTile.snakeTo;
      soundService.playBuzzer();
      addToast({
        type: 'info',
        title: '🐍 Kena Ular!',
        message: `${player.name} turun ular dari Kotak #${landedTile.index} ke Kotak #${finalPos}!`
      });
      moveNote = `Dadu ${diceRoll} → Mendarat di #${landedTile.index}, turun ular ke Kotak #${finalPos}!`;
    }

    const updatedPlayers = [...stateAfterMove.players];
    updatedPlayers[pIdx] = { ...player, position: finalPos };

    // Special instant tile effects (CHANCE / BONUS / MYSTERY) when landed on after rolling
    const destTile = QUEST_BOARD_TILES.find(t => t.index === finalPos) || landedTile;
    if (destTile.type === 'chance' || destTile.type === 'mystery') {
      const pool = destTile.type === 'chance' ? QUEST_CHANCE_EVENTS : QUEST_MYSTERY_EVENTS;
      const ev = pool[Math.floor(Math.random() * pool.length)];
      soundService.playCardDraw();
      setGameState({ ...stateAfterMove, players: updatedPlayers });
      setActiveSpecialTile({ tile: destTile, event: ev });
      return;
    }

    if (destTile.type === 'bonus') {
      soundService.playPop();
      setGameState({ ...stateAfterMove, players: updatedPlayers });
      setActiveSpecialTile({ tile: destTile, event: null });
      return;
    }

    const historyEntry = {
      id: `qth-move-${Date.now()}`,
      round: stateAfterMove.currentRound,
      playerId: player.id,
      playerName: player.name,
      playerColor: player.color,
      dice: diceRoll,
      tileLabel: destTile.label,
      tileType: destTile.type,
      xpEarned: 0,
      summary: moveNote
    };

    const nextState: QuestGameState = {
      ...stateAfterMove,
      players: updatedPlayers,
      turnHistory: [historyEntry, ...stateAfterMove.turnHistory]
    };

    // After 1x dice roll -> pass turn to next player (or finish if reached #30)
    setGameState(advanceTurn(nextState));
  };

  const handleRollDice = () => {
    if (!gameState || isRolling || isMoving || activeQuestion || activeSpecialTile || cardPickerState) return;
    if ((gameState.turnPhase || 'question') !== 'can-roll') return;

    const currentP = gameState.players[gameState.currentPlayerIndex];
    setIsRolling(true);
    setRolledNumber(null);
    soundService.playDiceRoll();
    const diceResult = Math.floor(Math.random() * 6) + 1;
    setStatusMessage(`${currentP.name} melempar dadu 3D...`);

    setTimeout(() => {
      setIsRolling(false);
      setRolledNumber(diceResult);
      soundService.playPop();
      setGameState(prev => (prev ? { ...prev, lastDiceRoll: diceResult } : null));
      setStatusMessage(`Dadu keluar angka ${diceResult}! ${currentP.name} melangkah...`);

      setTimeout(() => {
        setShowDiceModal(false);
        setRolledNumber(null);
        setIsMoving(true);

        const startPos = currentP.position;
        const targetPos = Math.min(30, startPos + diceResult);
        const totalSteps = Math.max(0, targetPos - startPos);
        let stepsMoved = 0;

        if (moveTimerRef.current) clearInterval(moveTimerRef.current);

        moveTimerRef.current = setInterval(() => {
          stepsMoved += 1;
          soundService.playTick();
          const newPos = Math.min(30, startPos + stepsMoved);

          setGameState(prev => {
            if (!prev) return null;
            const pIdx = prev.currentPlayerIndex;
            const players = [...prev.players];
            players[pIdx] = { ...players[pIdx], position: newPos };
            return { ...prev, players };
          });

          if (stepsMoved >= totalSteps || newPos >= 30) {
            clearInterval(moveTimerRef.current);
            setIsMoving(false);
            setTimeout(() => {
              setGameState(latest => {
                if (!latest) return null;
                setTimeout(() => finishMovementAndAdvanceTurn(latest, diceResult), 0);
                return latest;
              });
            }, 260);
          }
        }, 200);
      }, 1050);
    }, 750);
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

      if (tile.type === 'bonus') {
        xpEarned = 120;
        curr.xp += 120;
        curr.score += 120;
        curr.coins += 40;
        awardXp(120, 'English Quest: Bonus Tile');
        summary = 'Kotak BONUS! Mendapat +120 XP & +40 Coins.';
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
          curr.position = Math.min(30, curr.position + event.value);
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

  if (!gameState || gameState.status === 'setup') {
    return (
      <QuestSetupScreen
        savedGame={savedGame}
        onStartNewGame={(newState) => {
          setGameState({ ...newState, turnPhase: 'question' });
          setStatusMessage(`Giliran ${newState.players[0].name} di START (#1)! Klik "Buka 4 Kartu Soal" untuk mulai.`);
        }}
        onResumeGame={() => {
          if (savedGame) {
            setGameState(savedGame);
            const p = savedGame.players[savedGame.currentPlayerIndex];
            const phase = savedGame.turnPhase || 'question';
            setStatusMessage(
              phase === 'can-roll'
                ? `${p?.name} sudah menjawab benar! Klik LEMPAR DADU 1x.`
                : `Giliran ${p?.name} di Kotak #${p?.position}. Klik "Buka 4 Kartu Soal"!`
            );
          }
        }}
        onDiscardSaved={() => {
          storageService.clearQuestState();
          setSavedGame(null);
        }}
      />
    );
  }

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

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  const turnPhase = gameState.turnPhase || 'question';

  return (
    <div
      ref={questContainerRef}
      className={`animate-fadeIn ${
        isFullscreen
          ? 'bg-slate-50 p-2.5 sm:p-3 h-screen w-screen overflow-hidden flex flex-col gap-2.5'
          : 'space-y-3'
      }`}
    >
      {/* Top Game Control Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 px-4 py-2.5 shadow-xs flex flex-wrap items-center justify-between gap-2.5">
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
              <span>ENGLISH QUEST (Ular Tangga 1–30)</span>
              <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-700 text-[10px] font-extrabold uppercase">
                {gameState.difficulty}
              </span>
            </h1>
            <p className="text-[11px] text-slate-500">
              Putaran {gameState.currentRound} • Tantangan Terjawab: {gameState.totalQuestionsAnswered} • Target Finish: Kotak #30
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleFullscreen}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-bold transition-colors"
            title={isFullscreen ? 'Keluar Mode Layar Penuh' : 'Mode Layar Penuh (Fullscreen)'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{isFullscreen ? 'Keluar Fullscreen' : 'Layar Penuh'}</span>
          </button>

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

      {/* Main Layout */}
      <div className={`grid grid-cols-1 xl:grid-cols-12 gap-4 items-start ${isFullscreen ? 'flex-1 min-h-0 overflow-hidden' : 'xl:gap-5'}`}>
        {/* LEFT: Players Scoreboard & Legend */}
        <div className={`order-2 xl:order-1 xl:col-span-3 space-y-3 ${isFullscreen ? 'xl:max-h-full xl:overflow-y-auto pr-1' : ''}`}>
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
                            Kotak #{p.position}/30 {p.lockedOnTile ? '• 🔒 Diam' : ''}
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

          {/* Category Color Legend (Clickable to preview sample questions) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-soft space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>Legenda Warna Skill</span>
              </h3>
              <span className="text-[10px] font-semibold text-blue-600">Klik untuk cek soal</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-[11px] font-bold">
              {(['speaking', 'reading', 'listening', 'writing', 'grammar', 'vocabulary', 'mixed'] as QuestSkillCategory[]).map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    soundService.playClick();
                    setPreviewCategory(cat);
                  }}
                  title={`Klik untuk melihat contoh soal ${QUEST_TILE_THEMES[cat].label}`}
                  className={`px-2.5 py-1.5 rounded-xl border flex items-center gap-1.5 text-left cursor-pointer hover:brightness-95 active:scale-95 transition-all ${QUEST_TILE_THEMES[cat].badge}`}
                >
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: QUEST_TILE_THEMES[cat].hex }} />
                  <span className="truncate">{QUEST_TILE_THEMES[cat].label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* CENTER: 1-30 Ular Tangga Board */}
        <div className="order-1 xl:order-2 xl:col-span-7">
          <QuestBoard
            players={gameState.players}
            currentPlayerIndex={gameState.currentPlayerIndex}
            turnPhase={turnPhase}
            isRolling={isRolling}
            isMoving={isMoving}
            isFullscreen={isFullscreen}
            statusMessage={statusMessage}
            onOpenDiceWindow={() => {
              soundService.playClick();
              setShowDiceModal(true);
            }}
            onOpenQuestionCards={handleOpenQuestionCards}
          />
        </div>

        {/* RIGHT: Turn History Log */}
        <div className="order-3 xl:col-span-2 bg-white rounded-2xl border border-slate-200 p-4 shadow-soft space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <History className="w-4 h-4 text-blue-600" />
            <span>Riwayat Giliran</span>
          </h3>

          {gameState.turnHistory.length === 0 ? (
            <div className="p-6 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200 text-xs text-slate-400">
              Belum ada aktivitas. Jawab kartu pertama untuk melangkah!
            </div>
          ) : (
            <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
              {gameState.turnHistory.slice(0, 20).map(item => (
                <div key={item.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-1">
                  <div className="flex items-center justify-between font-bold">
                    <span className="text-slate-800">{item.playerName} {item.dice > 0 ? `(🎲 ${item.dice})` : ''}</span>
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

      {/* Centered 3D Dice Roll Window */}
      {currentPlayer && (
        <QuestDiceModal
          isOpen={showDiceModal}
          player={currentPlayer}
          value={gameState.lastDiceRoll}
          isRolling={isRolling}
          rolledNumber={rolledNumber}
          onRoll={handleRollDice}
        />
      )}

      {/* 4-Card Picker Modal */}
      {cardPickerState && currentPlayer && (
        <QuestCardPickerModal
          category={cardPickerState.category}
          tileIndex={cardPickerState.tileIndex}
          tileLabel={cardPickerState.tileLabel}
          player={currentPlayer}
          isRetry={cardPickerState.isRetry}
          onCardPicked={handleCardPicked}
        />
      )}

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

      {/* Skill Question Preview Modal for Teachers & New Users */}
      {previewCategory && (
        <QuestSkillPreviewModal
          category={previewCategory}
          currentDifficulty={gameState.difficulty}
          onClose={() => setPreviewCategory(null)}
        />
      )}
    </div>
  );
};
