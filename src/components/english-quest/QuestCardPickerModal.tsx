import React, { useState } from 'react';
import { QuestSkillCategory, QuestPlayer } from '../../types';
import { QUEST_TILE_THEMES } from '../../data/englishQuestData';
import { soundService } from '../../services/soundService';
import { Sparkles, HelpCircle } from 'lucide-react';

interface QuestCardPickerModalProps {
  category: QuestSkillCategory;
  tileIndex: number;
  tileLabel: string;
  player: QuestPlayer;
  isRetry?: boolean;
  onCardPicked: (cardSlot: number) => void;
}

export const QuestCardPickerModal: React.FC<QuestCardPickerModalProps> = ({
  category,
  tileIndex,
  tileLabel,
  player,
  isRetry = false,
  onCardPicked
}) => {
  const theme = QUEST_TILE_THEMES[category];
  const [flippedIdx, setFlippedIdx] = useState<number | null>(null);

  const handlePick = (idx: number) => {
    if (flippedIdx !== null) return;
    setFlippedIdx(idx);
    soundService.playCardDraw();
    setTimeout(() => {
      onCardPicked(idx);
    }, 550);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className={`bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border-2 ${theme.border} ${theme.glow} animate-scaleUp`}>
        {/* Header */}
        <div className={`${theme.headerBg} px-6 py-5 text-white text-center space-y-1.5`}>
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/20 text-[11px] font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Kotak #{tileIndex} • {tileLabel}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black">
            {isRetry ? 'Kesempatan Menjawab Lagi!' : 'Pilih 1 dari 4 Kartu Tantangan!'}
          </h3>
          <p className="text-xs text-white/90">
            Pemain: <strong>{player.avatar} {player.name}</strong> • Kategori: <strong>{theme.label}</strong>
          </p>
        </div>

        {/* 4 Mystery Cards */}
        <div className="p-6 sm:p-8 space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4" style={{ perspective: '1000px' }}>
            {[0, 1, 2, 3].map((idx) => {
              const isFlipped = flippedIdx === idx;
              const isDimmed = flippedIdx !== null && !isFlipped;

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={flippedIdx !== null}
                  onClick={() => handlePick(idx)}
                  style={{ animationDelay: `${idx * 70}ms`, perspective: '1000px' }}
                  className={`animate-card-pop group relative h-36 sm:h-44 rounded-2xl cursor-pointer transition-opacity duration-300 ${
                    isDimmed ? 'opacity-35 scale-95' : 'hover:-translate-y-2 active:scale-95'
                  }`}
                >
                  <div
                    className="relative w-full h-full"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: isFlipped ? 'rotateY(180deg) scale(1.06)' : 'rotateY(0deg)',
                      transition: 'transform 0.55s cubic-bezier(0.22, 1.28, 0.36, 1)'
                    }}
                  >
                    {/* Front Face (Mystery Card) */}
                    <div
                      style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                      className={`absolute inset-0 rounded-2xl border-2 shadow-lg flex flex-col items-center justify-center gap-2 p-3 overflow-hidden ${
                        isDimmed
                          ? 'border-slate-200 bg-slate-100 text-slate-400'
                          : `${theme.border} ${theme.headerBg} text-white group-hover:shadow-2xl`
                      }`}
                    >
                      <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <HelpCircle className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-xs font-black uppercase tracking-wider">
                        Kartu {idx + 1}
                      </span>
                      <span className="text-[10px] text-white/80 font-semibold">
                        Klik untuk buka
                      </span>
                    </div>

                    {/* Back Face (Revealed) */}
                    <div
                      style={{
                        transform: 'rotateY(180deg)',
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden'
                      }}
                      className={`absolute inset-0 rounded-2xl border-2 shadow-lg flex flex-col items-center justify-center gap-1.5 p-3 bg-white text-slate-800 overflow-hidden ${theme.border} ring-4 ring-amber-300/80`}
                    >
                      <Sparkles className={`w-7 h-7 ${theme.text} animate-spin`} />
                      <span className="text-xs font-black">Membuka...</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <p className="text-center text-xs text-slate-500">
            Jawab dengan benar untuk mendapat kesempatan <strong>Lempar Dadu 1x</strong>! Jika salah, pion diam di kotak #{tileIndex} sampai giliran berikutnya.
          </p>
        </div>
      </div>
    </div>
  );
};
