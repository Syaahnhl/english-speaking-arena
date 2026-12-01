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

export const QuestDice: React.FC<QuestDiceProps> = ({
  value,
  isRolling,
  disabled,
  playerName,
  playerColor,
  onRoll
}) => {
  const displayValue = value ?? 6;
  const pips = PIP_POSITIONS[displayValue] || PIP_POSITIONS[6];

  return (
    <div className="flex flex-col items-center gap-3">
      {/* 3D-styled Dice Face */}
      <button
        type="button"
        onClick={onRoll}
        disabled={disabled || isRolling}
        aria-label="Roll Dice"
        className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white border-2 border-slate-200 shadow-lg p-2.5 grid grid-cols-3 grid-rows-3 gap-1 place-items-center transition-all ${
          isRolling
            ? 'animate-spin scale-110 ring-4 ring-blue-400/40'
            : disabled
            ? 'opacity-60 cursor-not-allowed'
            : 'hover:scale-105 active:scale-95 cursor-pointer hover:border-blue-400'
        }`}
      >
        {Array.from({ length: 9 }).map((_, idx) => (
          <span
            key={idx}
            className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all ${
              pips.includes(idx) ? 'bg-slate-900 scale-100' : 'bg-transparent scale-0'
            }`}
          />
        ))}
      </button>

      {/* Roll Button */}
      <button
        type="button"
        onClick={onRoll}
        disabled={disabled || isRolling}
        style={{ backgroundColor: disabled || isRolling ? undefined : playerColor }}
        className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-xs sm:text-sm font-black text-white shadow-lg transition-all ${
          disabled || isRolling
            ? 'bg-slate-400 cursor-not-allowed'
            : 'hover:brightness-110 active:scale-95'
        }`}
      >
        <Dices className={`w-4 h-4 ${isRolling ? 'animate-spin' : ''}`} />
        <span>
          {isRolling ? 'Rolling...' : `ROLL DICE (${playerName})`}
        </span>
      </button>
    </div>
  );
};
