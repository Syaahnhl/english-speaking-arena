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
  Shuffle,
  ArrowRight
} from 'lucide-react';

interface QuestBoardProps {
  players: QuestPlayer[];
  currentPlayerIndex: number;
  turnPhase: 'question' | 'can-roll';
  lastDiceRoll: number | null;
  isRolling: boolean;
  isMoving: boolean;
  statusMessage: string;
  onRollDice: () => void;
  onOpenQuestionCards: () => void;
}

// 5 rows x 6 cols Ular Tangga zig-zag from Tile 1 (bottom-left) to Tile 30 (top-right)
const getSnakeLadderGridPos = (tileNumber: number): { gridRow: number; gridColumn: number } => {
  const zeroBased = tileNumber - 1; // 0..29
  const rowFromBottom = Math.floor(zeroBased / 6); // 0..4
  const posInRow = zeroBased % 6; // 0..5
  const gridRow = 5 - rowFromBottom; // 5 (bottom) down to 1 (top)
  const gridColumn = rowFromBottom % 2 === 0 ? posInRow + 1 : 6 - posInRow;
  return { gridRow, gridColumn };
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
    case 'mystery': return <Zap className={className} />;
    default: return <Sparkles className={className} />;
  }
};

export const QuestBoard: React.FC<QuestBoardProps> = ({
  players,
  currentPlayerIndex,
  turnPhase,
  lastDiceRoll,
  isRolling,
  isMoving,
  statusMessage,
  onRollDice,
  onOpenQuestionCards
}) => {
  const currentPlayer = players[currentPlayerIndex] || players[0];

  return (
    <div className="space-y-4">
      {/* Turn & Dice Control Console above Board */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white rounded-3xl p-4 sm:p-5 shadow-lg border border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1.5 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold">
            <span
              className="w-5 h-5 rounded-full flex items-center justify-center text-xs"
              style={{ backgroundColor: currentPlayer?.color }}
            >
              {currentPlayer?.avatar}
            </span>
            <span>Giliran: <strong className="text-amber-300">{currentPlayer?.name}</strong> (Kotak #{currentPlayer?.position})</span>
            {currentPlayer?.doubleXpTurns > 0 && (
              <span className="px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 text-[9px] font-black">2x XP</span>
            )}
          </div>
          <p className="text-xs text-sky-100/90 max-w-md">{statusMessage}</p>
        </div>

        <div className="flex-shrink-0">
          {turnPhase === 'question' ? (
            <button
              type="button"
              disabled={isMoving || isRolling}
              onClick={onOpenQuestionCards}
              style={{ backgroundColor: currentPlayer?.color || '#2563EB' }}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-white font-black text-xs sm:text-sm shadow-lg hover:brightness-110 active:scale-95 transition-all ring-4 ring-white/20"
            >
              <Sparkles className="w-4 h-4" />
              <span>Buka 4 Kartu Soal (Kotak #{currentPlayer?.position})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <QuestDice
              value={lastDiceRoll}
              isRolling={isRolling}
              disabled={isMoving}
              playerName={currentPlayer?.name || 'Player'}
              playerColor={currentPlayer?.color || '#2563EB'}
              onRoll={onRollDice}
            />
          )}
        </div>
      </div>

      {/* 1–30 Ular Tangga Winding Grid Board */}
      <div className="w-full overflow-x-auto pb-2">
        <div className="min-w-[560px] bg-slate-200/90 p-2.5 sm:p-3.5 rounded-3xl border-4 border-slate-800 shadow-2xl grid grid-cols-6 grid-rows-5 gap-1.5 sm:gap-2 select-none">
          {QUEST_BOARD_TILES.map((tile) => {
            const pos = getSnakeLadderGridPos(tile.index);
            const theme = QUEST_TILE_THEMES[tile.type];
            const pawnsHere = players.filter(p => p.position === tile.index);
            const hasActivePawn = pawnsHere.some(p => p.id === currentPlayer?.id);

            return (
              <div
                key={tile.index}
                style={{ gridColumn: pos.gridColumn, gridRow: pos.gridRow }}
                title={`#${tile.index} ${tile.label}: ${tile.description}`}
                className={`relative min-h-[82px] sm:min-h-[94px] rounded-2xl border-2 bg-white flex flex-col justify-between overflow-hidden transition-all duration-200 ${
                  hasActivePawn
                    ? `${theme.border} ${theme.glow} scale-[1.03] z-10`
                    : 'border-slate-300/90 hover:border-slate-400'
                }`}
              >
                {/* Colored Top Bar with Tile Number */}
                <div className={`${theme.headerBg} px-2 py-1 text-white flex items-center justify-between text-[10px] font-black`}>
                  <span>#{tile.index}</span>
                  {tile.ladderTo && (
                    <span className="px-1 rounded bg-white/25 text-[9px]" title={`Tangga naik ke #${tile.ladderTo}`}>
                      🪜→{tile.ladderTo}
                    </span>
                  )}
                  {tile.snakeTo && (
                    <span className="px-1 rounded bg-black/25 text-[9px]" title={`Ular turun ke #${tile.snakeTo}`}>
                      🐍→{tile.snakeTo}
                    </span>
                  )}
                </div>

                {/* Tile Body */}
                <div className="flex-1 flex flex-col items-center justify-center p-1 text-center">
                  <div className={`${theme.text} mb-0.5`}>
                    <TileIcon type={tile.type} className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-extrabold leading-tight text-slate-800 uppercase tracking-tight line-clamp-1">
                    {tile.shortLabel}
                  </span>
                </div>

                {/* Player Pawns on this Tile */}
                {pawnsHere.length > 0 && (
                  <div className="flex flex-wrap items-center justify-center gap-1 pb-1 px-1">
                    {pawnsHere.map(p => {
                      const isTurn = p.id === currentPlayer?.id;
                      return (
                        <div
                          key={`${p.id}-${p.position}`}
                          style={{ backgroundColor: p.color }}
                          className={`relative w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-white shadow-md flex items-center justify-center text-[10px] sm:text-xs transition-all duration-300 ${
                            isTurn ? 'animate-pawn-hop ring-2 ring-slate-900 scale-110' : ''
                          }`}
                          title={`${p.name}${p.lockedOnTile ? ' (Menunggu menjawab benar)' : ''}`}
                        >
                          {p.avatar}
                          {p.lockedOnTile && (
                            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center text-[7px] font-black">
                              !
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
