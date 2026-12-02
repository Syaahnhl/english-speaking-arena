import React from 'react';
import { QuestPlayer } from '../../types';
import { QuestDice } from './QuestDice';
import { Sparkles } from 'lucide-react';

interface QuestDiceModalProps {
  isOpen: boolean;
  player: QuestPlayer;
  value: number | null;
  isRolling: boolean;
  rolledNumber: number | null;
  onRoll: () => void;
}

export const QuestDiceModal: React.FC<QuestDiceModalProps> = ({
  isOpen,
  player,
  value,
  isRolling,
  rolledNumber,
  onRoll
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white rounded-3xl max-w-sm w-full p-7 shadow-2xl border-2 border-blue-400/40 text-center space-y-6 animate-scaleUp">
        {/* Player Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[11px] font-extrabold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Jawaban Benar! Giliran Lempar Dadu</span>
          </div>

          <div className="flex items-center justify-center gap-2.5 pt-1">
            <span
              className="w-9 h-9 rounded-full border-2 border-white shadow-md flex items-center justify-center text-lg"
              style={{ backgroundColor: player.color }}
            >
              {player.avatar}
            </span>
            <div className="text-left">
              <div className="font-black text-base text-white leading-tight">{player.name}</div>
              <div className="text-xs text-sky-300 font-semibold">Posisi saat ini: Kotak #{player.position}</div>
            </div>
          </div>
        </div>

        {/* Centered 3D Dice Stage */}
        <div className="py-4 flex flex-col items-center justify-center bg-white/5 rounded-2xl border border-white/10">
          <QuestDice
            value={value}
            isRolling={isRolling}
            disabled={rolledNumber !== null}
            playerName={player.name}
            playerColor={player.color}
            onRoll={onRoll}
          />

          {rolledNumber !== null && !isRolling && (
            <div className="mt-4 px-4 py-1.5 rounded-full bg-amber-400 text-slate-950 font-black text-sm animate-bounce shadow-md">
              Angka {rolledNumber}! Pion melangkah...
            </div>
          )}
        </div>

        <p className="text-[11px] text-sky-200/80">
          Klik dadu di tengah untuk melempar 1x dan melangkah menuju Kotak #30!
        </p>
      </div>
    </div>
  );
};
