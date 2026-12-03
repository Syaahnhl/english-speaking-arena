import React from 'react';
import { QuestTile, QuestPlayer } from '../../types';
import { QUEST_BOARD_TILES, QUEST_TILE_THEMES } from '../../data/englishQuestData';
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
  ArrowRight,
  Compass
} from 'lucide-react';

interface QuestBoardProps {
  players: QuestPlayer[];
  currentPlayerIndex: number;
  turnPhase: 'question' | 'can-roll';
  isRolling: boolean;
  isMoving: boolean;
  isFullscreen?: boolean;
  statusMessage: string;
  onOpenDiceWindow: () => void;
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

// Center coordinates in 600x500 SVG viewBox for drawing trails, snakes, and ladders
const getTileSvgCenter = (tileNumber: number): { x: number; y: number } => {
  const { gridRow, gridColumn } = getSnakeLadderGridPos(tileNumber);
  return {
    x: (gridColumn - 0.5) * 100,
    y: (gridRow - 0.5) * 100
  };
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

// Draw a realistic wooden ladder between two tiles in SVG
const renderWoodenLadder = (fromTile: number, toTile: number, key: string) => {
  const p1 = getTileSvgCenter(fromTile);
  const p2 = getTileSvgCenter(toTile);
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * 10; // perpendicular offset for rails
  const ny = (dx / len) * 10;

  const rungCount = Math.max(4, Math.floor(len / 24));
  const rungs = Array.from({ length: rungCount - 1 }).map((_, idx) => {
    const t = (idx + 1) / rungCount;
    const cx = p1.x + dx * t;
    const cy = p1.y + dy * t;
    return (
      <line
        key={idx}
        x1={cx - nx}
        y1={cy - ny}
        x2={cx + nx}
        y2={cy + ny}
        stroke="#92400E"
        strokeWidth="4"
        strokeLinecap="round"
      />
    );
  });

  return (
    <g key={key} opacity="0.88">
      {/* Shadow */}
      <line x1={p1.x - nx + 3} y1={p1.y - ny + 3} x2={p2.x - nx + 3} y2={p2.y - ny + 3} stroke="rgba(0,0,0,0.18)" strokeWidth="5" strokeLinecap="round" />
      <line x1={p1.x + nx + 3} y1={p1.y + ny + 3} x2={p2.x + nx + 3} y2={p2.y + ny + 3} stroke="rgba(0,0,0,0.18)" strokeWidth="5" strokeLinecap="round" />
      {/* Rungs */}
      {rungs}
      {/* Side Rails */}
      <line x1={p1.x - nx} y1={p1.y - ny} x2={p2.x - nx} y2={p2.y - ny} stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
      <line x1={p1.x + nx} y1={p1.y + ny} x2={p2.x + nx} y2={p2.y + ny} stroke="#B45309" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
};

// Draw a curvy illustrated snake between head (fromTile) and tail (toTile)
const renderCurvySnake = (fromTile: number, toTile: number, color: string, stripeColor: string, key: string) => {
  const head = getTileSvgCenter(fromTile);
  const tail = getTileSvgCenter(toTile);
  const midX = (head.x + tail.x) / 2;
  const midY = (head.y + tail.y) / 2;
  const c1x = midX + 36;
  const c1y = (head.y + midY) / 2;
  const c2x = midX - 36;
  const c2y = (midY + tail.y) / 2;

  const pathD = `M ${head.x} ${head.y} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${tail.x} ${tail.y}`;

  return (
    <g key={key} opacity="0.88">
      {/* Shadow */}
      <path d={pathD} fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="14" strokeLinecap="round" transform="translate(3,3)" />
      {/* Snake Body */}
      <path d={pathD} fill="none" stroke={color} strokeWidth="12" strokeLinecap="round" />
      {/* Stripes */}
      <path d={pathD} fill="none" stroke={stripeColor} strokeWidth="6" strokeDasharray="8 10" strokeLinecap="round" />
      {/* Snake Head */}
      <circle cx={head.x} cy={head.y} r="10" fill={color} stroke="#ffffff" strokeWidth="2" />
      <circle cx={head.x - 3.5} cy={head.y - 2} r="2.2" fill="#ffffff" />
      <circle cx={head.x + 3.5} cy={head.y - 2} r="2.2" fill="#ffffff" />
      <circle cx={head.x - 3.5} cy={head.y - 2} r="1" fill="#0f172a" />
      <circle cx={head.x + 3.5} cy={head.y - 2} r="1" fill="#0f172a" />
      {/* Forked Tongue */}
      <path d={`M ${head.x} ${head.y + 8} L ${head.x} ${head.y + 15} M ${head.x} ${head.y + 15} L ${head.x - 3} ${head.y + 18} M ${head.x} ${head.y + 15} L ${head.x + 3} ${head.y + 18}`} stroke="#E11D48" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
};

export const QuestBoard: React.FC<QuestBoardProps> = ({
  players,
  currentPlayerIndex,
  turnPhase,
  isRolling,
  isMoving,
  isFullscreen = false,
  statusMessage,
  onOpenDiceWindow,
  onOpenQuestionCards
}) => {
  const currentPlayer = players[currentPlayerIndex] || players[0];

  const ladders = QUEST_BOARD_TILES.filter(t => t.ladderTo);
  const snakes = QUEST_BOARD_TILES.filter(t => t.snakeTo);
  const snakePalette = [
    { body: '#10B981', stripe: '#A7F3D0' },
    { body: '#EC4899', stripe: '#FBCFE8' },
    { body: '#8B5CF6', stripe: '#DDD6FE' }
  ];

  // Build dotted treasure trail path from 1 -> 30
  const trailPoints = QUEST_BOARD_TILES.map(t => {
    const c = getTileSvgCenter(t.index);
    return `${c.x},${c.y}`;
  }).join(' ');

  return (
    <div className="space-y-2.5">
      {/* Turn & Dice Control Console (Soft Pastel Theme) */}
      <div className="bg-gradient-to-r from-sky-50 via-indigo-50 to-purple-50 text-slate-900 rounded-2xl px-4 py-2.5 sm:px-5 sm:py-3 shadow-xs border border-indigo-200/80 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="space-y-1.5 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-indigo-200 text-xs font-bold text-slate-700 shadow-2xs">
            <span
              className="w-5 h-5 rounded-full flex items-center justify-center text-xs text-white"
              style={{ backgroundColor: currentPlayer?.color }}
            >
              {currentPlayer?.avatar}
            </span>
            <span>Giliran: <strong className="text-indigo-700">{currentPlayer?.name}</strong> (Kotak #{currentPlayer?.position})</span>
            {currentPlayer?.doubleXpTurns > 0 && (
              <span className="px-1.5 py-0.5 rounded bg-amber-200 text-amber-900 text-[9px] font-black">2x XP</span>
            )}
          </div>
          <p className="text-xs text-slate-600 max-w-md font-medium">{statusMessage}</p>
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
            <button
              type="button"
              disabled={isMoving || isRolling}
              onClick={onOpenDiceWindow}
              style={{ backgroundColor: currentPlayer?.color || '#2563EB' }}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-white font-black text-xs sm:text-sm shadow-lg hover:brightness-110 active:scale-95 transition-all ring-4 ring-amber-300/40 animate-pulse"
            >
              <span>🎲 Buka Window Dadu ({currentPlayer?.name})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Illustrated Treasure & Ular Tangga Adventure Map (Square Aspect Tiles, Viewport Fit) */}
      <div className="w-full">
        <div
          className="relative w-full mx-auto rounded-3xl border-[5px] border-amber-900/90 shadow-2xl p-2 sm:p-3 overflow-hidden select-none"
          style={{
            maxWidth: isFullscreen
              ? 'min(100%, max(300px, calc((100dvh - 205px) * 1.15)))'
              : 'min(100%, max(300px, calc((100dvh - 285px) * 1.15)))',
            background: 'radial-gradient(circle at 20% 20%, #FEF3C7 0%, #FDE68A 35%, #D9F99D 75%, #BAE6FD 100%)'
          }}
        >
          {/* Decorative Treasure Map Elements */}
          <div className="absolute top-3 left-3 text-amber-800/25 pointer-events-none flex items-center gap-1 text-xs font-black">
            <Compass className="w-7 h-7 animate-spin-slow" />
            <span>TREASURE QUEST MAP</span>
          </div>
          <div className="absolute bottom-2 right-4 text-2xl opacity-30 pointer-events-none">🌴🏝️</div>
          <div className="absolute top-14 right-6 text-2xl opacity-25 pointer-events-none">⛰️</div>
          <div className="absolute bottom-14 left-6 text-2xl opacity-25 pointer-events-none">⛵</div>

          {/* Grid + SVG Snakes/Ladders Layer */}
          <div className="relative">
            {/* SVG Overlay: Dotted Treasure Path + Ladders + Snakes */}
            <svg
              viewBox="0 0 600 500"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none z-20"
            >
              {/* Dotted Treasure Trail connecting 1 -> 30 */}
              <polyline
                points={trailPoints}
                fill="none"
                stroke="#92400E"
                strokeWidth="3"
                strokeDasharray="6 8"
                strokeOpacity="0.35"
              />

              {/* Wooden Ladders */}
              {ladders.map(t => renderWoodenLadder(t.index, t.ladderTo!, `ladder-${t.index}`))}

              {/* Curvy Illustrated Snakes */}
              {snakes.map((t, i) =>
                renderCurvySnake(
                  t.index,
                  t.snakeTo!,
                  snakePalette[i % snakePalette.length].body,
                  snakePalette[i % snakePalette.length].stripe,
                  `snake-${t.index}`
                )
              )}
            </svg>

            {/* 6x5 Adventure Map Nodes */}
            <div className="relative z-10 grid grid-cols-6 grid-rows-5 gap-1.5 sm:gap-2">
              {QUEST_BOARD_TILES.map((tile) => {
                const pos = getSnakeLadderGridPos(tile.index);
                const theme = QUEST_TILE_THEMES[tile.type];
                const pawnsHere = players.filter(p => p.position === tile.index);
                const hasActivePawn = pawnsHere.some(p => p.id === currentPlayer?.id);
                const isStart = tile.index === 1;
                const isFinish = tile.index === 30;

                return (
                  <div
                    key={tile.index}
                    style={{ gridColumn: pos.gridColumn, gridRow: pos.gridRow }}
                    title={`#${tile.index} ${tile.label}: ${tile.description}`}
                    className={`relative aspect-square rounded-xl sm:rounded-2xl border-2 backdrop-blur-xs flex flex-col justify-between p-1.5 sm:p-2 transition-all duration-300 shadow-md ${
                      isFinish
                        ? 'bg-gradient-to-br from-amber-300 via-yellow-200 to-amber-400 border-amber-700 ring-4 ring-amber-400/50'
                        : isStart
                        ? 'bg-gradient-to-br from-sky-200 to-blue-100 border-blue-600'
                        : hasActivePawn
                        ? `bg-white/95 ${theme.border} ${theme.glow} scale-[1.04] z-30`
                        : `bg-white/85 ${theme.border} hover:bg-white`
                    }`}
                  >
                    {/* Top Row: Number Coin + Skill Icon */}
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 rounded-full text-white text-[10px] sm:text-xs font-black flex items-center justify-center shadow-xs ${
                          isFinish ? 'bg-amber-700' : theme.headerBg
                        }`}
                      >
                        {tile.index}
                      </span>

                      <div className={`p-1 sm:p-1.5 rounded-lg ${theme.bg} ${theme.text}`}>
                        <TileIcon type={tile.type} className="w-3 h-3 sm:w-4 sm:h-4" />
                      </div>
                    </div>

                    {/* Center Label */}
                    <div className="text-center my-auto px-0.5">
                      {isStart && <span className="text-xs sm:text-sm lg:text-base block">🚩</span>}
                      {isFinish && <span className="text-sm sm:text-base lg:text-lg block">💎🏆</span>}
                      <span className="text-[8px] sm:text-[10px] lg:text-[11px] font-black uppercase tracking-tight text-slate-800 leading-tight block line-clamp-1">
                        {tile.shortLabel}
                      </span>
                    </div>

                    {/* Player Pawns on this Landmark */}
                    <div className="min-h-[22px] sm:min-h-[28px] flex flex-wrap items-center justify-center gap-1">
                      {pawnsHere.map(p => {
                        const isTurn = p.id === currentPlayer?.id;
                        return (
                          <div
                            key={`${p.id}-${p.position}`}
                            style={{ backgroundColor: p.color }}
                            className={`relative w-5 h-5 sm:w-7 sm:h-7 lg:w-8 lg:h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-xs sm:text-sm lg:text-base transition-all duration-300 z-30 ${
                              isTurn ? 'animate-pawn-hop ring-2 ring-slate-900 scale-110' : ''
                            }`}
                            title={`${p.name}${p.lockedOnTile ? ' (Menunggu menjawab benar)' : ''}`}
                          >
                            {p.avatar}
                            {p.lockedOnTile && (
                              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center text-[8px] font-black border border-white">
                                !
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
