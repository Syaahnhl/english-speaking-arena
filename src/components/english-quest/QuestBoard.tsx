import React from 'react';
import { QuestTile, QuestPlayer } from '../../types';
import { QUEST_BOARD_TILES, QUEST_TILE_THEMES } from '../../data/englishQuestData';
import { QuestDice } from './QuestDice';
import {
  Mic,
  BookOpen,
  Headphones,
  PenTool,
  Sparkles,
  Layers,
  Zap,
  Flag,
  HelpCircle,
  Gift,
  Trophy,
  Coffee,
  Shuffle
} from 'lucide-react';

interface QuestBoardProps {
  players: QuestPlayer[];
  currentPlayerIndex: number;
  lastDiceRoll: number | null;
  isRolling: boolean;
  isMoving: boolean;
  statusMessage: string;
  onRollDice: () => void;
}

const getTileGridPosition = (index: number): { gridColumn: number; gridRow: number } => {
  if (index >= 0 && index <= 9) {
    // Bottom row: 0 at col 10, 9 at col 1
    return { gridRow: 10, gridColumn: 10 - index };
  }
  if (index >= 10 && index <= 18) {
    // Left column: 10 at row 9, 18 at row 1
    return { gridRow: 19 - index, gridColumn: 1 };
  }
  if (index >= 19 && index <= 27) {
    // Top row: 19 at col 2, 27 at col 10
    return { gridRow: 1, gridColumn: index - 17 };
  }
  // Right column: 28 at row 2, 35 at row 9
  return { gridRow: index - 26, gridColumn: 10 };
};

const TileIcon: React.FC<{ type: QuestTile['type']; className?: string }> = ({ type, className = 'w-3.5 h-3.5' }) => {
  switch (type) {
    case 'speaking': return <Mic className={className} />;
    case 'reading': return <BookOpen className={className} />;
    case 'listening': return <Headphones className={className} />;
    case 'writing': return <PenTool className={className} />;
    case 'grammar': return <Layers className={className} />;
    case 'vocabulary': return <Sparkles className={className} />;
    case 'mixed': return <Shuffle className={className} />;
    case 'start': return <Flag className={className} />;
    case 'chance': return <HelpCircle className={className} />;
    case 'bonus': return <Gift className={className} />;
    case 'challenge': return <Trophy className={className} />;
    case 'rest': return <Coffee className={className} />;
    case 'mystery': return <Zap className={className} />;
    default: return <Sparkles className={className} />;
  }
};

export const QuestBoard: React.FC<QuestBoardProps> = ({
  players,
  currentPlayerIndex,
  lastDiceRoll,
  isRolling,
  isMoving,
  statusMessage,
  onRollDice
}) => {
  const currentPlayer = players[currentPlayerIndex] || players[0];

  return (
    <div className="w-full overflow-x-auto pb-2">
      <div className="min-w-[640px] max-w-[820px] mx-auto aspect-square bg-slate-200/80 p-2 sm:p-3 rounded-3xl border-4 border-slate-800 shadow-2xl grid grid-cols-10 grid-rows-10 gap-1 sm:gap-1.5 select-none">
        {/* 36 Perimeter Tiles */}
        {QUEST_BOARD_TILES.map((tile) => {
          const pos = getTileGridPosition(tile.index);
          const theme = QUEST_TILE_THEMES[tile.type];
          const pawnsHere = players.filter(p => p.position === tile.index);
          const hasActivePawn = pawnsHere.some(p => p.id === currentPlayer?.id);

          return (
            <div
              key={tile.index}
              style={{ gridColumn: pos.gridColumn, gridRow: pos.gridRow }}
              title={`${tile.label}: ${tile.description}`}
              className={`relative rounded-xl border-2 bg-white flex flex-col justify-between overflow-hidden transition-all duration-200 ${
                hasActivePawn
                  ? `${theme.border} ${theme.glow} scale-[1.03] z-10`
                  : 'border-slate-300/90 hover:border-slate-400'
              }`}
            >
              {/* Colored Top Strip */}
              <div className={`h-2 sm:h-2.5 w-full ${theme.headerBg} flex-shrink-0`} />

              {/* Tile Body */}
              <div className="flex-1 flex flex-col items-center justify-center p-0.5 sm:p-1 text-center">
                <div className={`${theme.text} mb-0.5`}>
                  <TileIcon type={tile.type} className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </div>
                <span className="text-[8px] sm:text-[9px] font-extrabold leading-tight text-slate-800 uppercase tracking-tight line-clamp-1">
                  {tile.shortLabel}
                </span>
              </div>

              {/* Player Pawns on this Tile */}
              {pawnsHere.length > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-0.5 pb-0.5 px-0.5">
                  {pawnsHere.map(p => {
                    const isTurn = p.id === currentPlayer?.id;
                    return (
                      <div
                        key={p.id}
                        style={{ backgroundColor: p.color }}
                        className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-white shadow-md flex items-center justify-center text-[9px] sm:text-[10px] transition-transform ${
                          isTurn ? 'animate-bounce ring-2 ring-slate-900 scale-110' : ''
                        }`}
                        title={p.name}
                      >
                        {p.avatar}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* Center Board Area (Cols 2-9, Rows 2-9) */}
        <div
          style={{ gridColumn: '2 / 10', gridRow: '2 / 10' }}
          className="rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white p-4 sm:p-6 flex flex-col items-center justify-between text-center shadow-inner border border-slate-700/80 relative overflow-hidden"
        >
          {/* Decorative Corner Badges */}
          <div className="w-full flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-sky-300/80">
            <span>Monopoly-Style Board</span>
            <span>36 Skill Tiles</span>
          </div>

          {/* Title & Active Turn */}
          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-white to-amber-300">
              ENGLISH QUEST
            </h2>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold">
              <span
                className="w-5 h-5 rounded-full flex items-center justify-center text-xs"
                style={{ backgroundColor: currentPlayer?.color }}
              >
                {currentPlayer?.avatar}
              </span>
              <span>Giliran: <strong className="text-amber-300">{currentPlayer?.name}</strong></span>
              {currentPlayer?.doubleXpTurns > 0 && (
                <span className="px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 text-[9px] font-black">
                  2x XP!
                </span>
              )}
              {currentPlayer?.freeRetry && (
                <span className="px-1.5 py-0.5 rounded bg-emerald-400 text-slate-950 text-[9px] font-black">
                  SHIELD
                </span>
              )}
            </div>
          </div>

          {/* Dice & Roll Control */}
          <QuestDice
            value={lastDiceRoll}
            isRolling={isRolling}
            disabled={isMoving}
            playerName={currentPlayer?.name || 'Player'}
            playerColor={currentPlayer?.color || '#2563EB'}
            onRoll={onRollDice}
          />

          {/* Status Message Banner */}
          <div className="w-full max-w-md px-3.5 py-2 rounded-xl bg-white/10 border border-white/10 text-xs text-sky-100 font-medium">
            {statusMessage}
          </div>
        </div>
      </div>
    </div>
  );
};
