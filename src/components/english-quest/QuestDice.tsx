import React from 'react';
import { Dices } from 'lucide-react';

interface QuestDiceProps {
  value: number | null;
  isRolling: boolean;
  disabled?: boolean;
  playerName: string;
  playerColor: string;
  onRoll: () => void;
}

const PIP_POSITIONS: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8]
};

// Rotation needed to bring face 1..6 to the front
const FACE_TRANSFORMS: Record<number, string> = {
  1: 'rotateX(0deg) rotateY(0deg)',
  2: 'rotateX(-90deg) rotateY(0deg)',
  3: 'rotateX(0deg) rotateY(-90deg)',
  4: 'rotateX(0deg) rotateY(90deg)',
  5: 'rotateX(90deg) rotateY(0deg)',
  6: 'rotateX(180deg) rotateY(0deg)'
};

const renderFacePips = (num: number) => {
  const pips = PIP_POSITIONS[num] || [];
  const isOne = num === 1;
  return (
    <div className="w-full h-full grid grid-cols-3 grid-rows-3 gap-1 place-items-center p-2">
      {Array.from({ length: 9 }).map((_, idx) => (
        <span
          key={idx}
          className={`rounded-full transition-all ${
            pips.includes(idx)
              ? isOne
                ? 'w-3.5 h-3.5 bg-rose-600 shadow-inner'
                : 'w-2.5 h-2.5 bg-slate-900'
              : 'w-2.5 h-2.5 bg-transparent'
          }`}
        />
      ))}
    </div>
  );
};

export const QuestDice: React.FC<QuestDiceProps> = ({
  value,
  isRolling,
  disabled,
  playerName,
  playerColor,
  onRoll
}) => {
  const displayValue = value ?? 6;
  const cubeTransform = FACE_TRANSFORMS[displayValue] || FACE_TRANSFORMS[1];

  return (
    <div className="flex flex-col items-center gap-3">
      {/* 3D Cube Dice Stage */}
      <button
        type="button"
        onClick={onRoll}
        disabled={disabled || isRolling}
        aria-label="Roll Dice"
        style={{ perspective: '600px' }}
        className={`relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center focus:outline-none ${
          disabled || isRolling ? 'cursor-not-allowed' : 'cursor-pointer group'
        }`}
      >
        {/* Dynamic Shadow */}
        <div
          className={`absolute -bottom-2 w-12 h-3 rounded-full bg-black/35 blur-xs transition-transform duration-300 ${
            isRolling ? 'scale-75 opacity-50' : 'scale-100 opacity-80 group-hover:scale-110'
          }`}
        />

        {/* 3D Cube */}
        <div
          style={{
            transformStyle: 'preserve-3d',
            transform: isRolling ? undefined : cubeTransform,
            transition: isRolling ? 'none' : 'transform 0.55s cubic-bezier(0.22, 1.28, 0.36, 1)'
          }}
          className={`relative w-16 h-16 ${isRolling ? 'animate-dice-3d' : ''}`}
        >
          {/* Face 1 (Front) */}
          <div
            style={{ transform: 'translateZ(32px)', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
            className="absolute inset-0 rounded-xl bg-gradient-to-br from-white to-slate-100 border-2 border-slate-300 shadow-inner"
          >
            {renderFacePips(1)}
          </div>
          {/* Face 6 (Back) */}
          <div
            style={{ transform: 'rotateY(180deg) translateZ(32px)', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
            className="absolute inset-0 rounded-xl bg-gradient-to-br from-white to-slate-100 border-2 border-slate-300 shadow-inner"
          >
            {renderFacePips(6)}
          </div>
          {/* Face 3 (Right) */}
          <div
            style={{ transform: 'rotateY(90deg) translateZ(32px)', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
            className="absolute inset-0 rounded-xl bg-gradient-to-br from-white to-slate-100 border-2 border-slate-300 shadow-inner"
          >
            {renderFacePips(3)}
          </div>
          {/* Face 4 (Left) */}
          <div
            style={{ transform: 'rotateY(-90deg) translateZ(32px)', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
            className="absolute inset-0 rounded-xl bg-gradient-to-br from-white to-slate-100 border-2 border-slate-300 shadow-inner"
          >
            {renderFacePips(4)}
          </div>
          {/* Face 2 (Top) */}
          <div
            style={{ transform: 'rotateX(90deg) translateZ(32px)', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
            className="absolute inset-0 rounded-xl bg-gradient-to-br from-white to-slate-100 border-2 border-slate-300 shadow-inner"
          >
            {renderFacePips(2)}
          </div>
          {/* Face 5 (Bottom) */}
          <div
            style={{ transform: 'rotateX(-90deg) translateZ(32px)', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
            className="absolute inset-0 rounded-xl bg-gradient-to-br from-white to-slate-100 border-2 border-slate-300 shadow-inner"
          >
            {renderFacePips(5)}
          </div>
        </div>
      </button>

      {/* Roll Button */}
      <button
        type="button"
        onClick={onRoll}
        disabled={disabled || isRolling}
        style={{ backgroundColor: disabled || isRolling ? undefined : playerColor }}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black text-white shadow-lg transition-all ${
          disabled || isRolling
            ? 'bg-slate-400 cursor-not-allowed'
            : 'hover:brightness-110 active:scale-95 ring-4 ring-white/20'
        }`}
      >
        <Dices className={`w-4 h-4 ${isRolling ? 'animate-spin' : ''}`} />
        <span>
          {isRolling ? 'Melempar Dadu...' : `LEMPAR DADU 1x (${playerName})`}
        </span>
      </button>
    </div>
  );
};
