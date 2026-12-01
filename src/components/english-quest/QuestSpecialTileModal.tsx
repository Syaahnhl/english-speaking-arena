import React from 'react';
import { QuestTile } from '../../types';
import { QUEST_TILE_THEMES, QuestSpecialEvent } from '../../data/englishQuestData';
import { Sparkles, Gift, Coffee, Flag, Zap, HelpCircle, ArrowRight } from 'lucide-react';

interface QuestSpecialTileModalProps {
  tile: QuestTile;
  event?: QuestSpecialEvent | null;
  playerName: string;
  onContinue: () => void;
}

export const QuestSpecialTileModal: React.FC<QuestSpecialTileModalProps> = ({
  tile,
  event,
  playerName,
  onContinue
}) => {
  const theme = QUEST_TILE_THEMES[tile.type];

  const getIcon = () => {
    switch (tile.type) {
      case 'start': return <Flag className="w-8 h-8 text-white" />;
      case 'bonus': return <Gift className="w-8 h-8 text-white" />;
      case 'rest': return <Coffee className="w-8 h-8 text-white" />;
      case 'chance': return <HelpCircle className="w-8 h-8 text-white" />;
      case 'mystery': return <Zap className="w-8 h-8 text-white" />;
      default: return <Sparkles className="w-8 h-8 text-white" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className={`bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border-2 ${theme.border} ${theme.glow} animate-scaleUp`}>
        <div className={`${theme.headerBg} p-6 text-white text-center space-y-2`}>
          <div className="w-16 h-16 rounded-2xl bg-white/20 mx-auto flex items-center justify-center shadow-inner">
            {getIcon()}
          </div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest bg-white/20 px-2.5 py-0.5 rounded-full">
            Special Board Tile
          </span>
          <h3 className="text-2xl font-black tracking-tight">{tile.label}</h3>
        </div>

        <div className="p-6 text-center space-y-4">
          <div className="text-xs font-bold text-slate-500">
            Pemain: <strong className="text-slate-900">{playerName}</strong>
          </div>

          {event ? (
            <div className={`p-4 rounded-2xl border text-center space-y-1.5 ${
              event.isPositive ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'
            }`}>
              <h4 className={`font-extrabold text-base ${event.isPositive ? 'text-emerald-900' : 'text-rose-900'}`}>
                {event.title}
              </h4>
              <p className={`text-xs leading-relaxed ${event.isPositive ? 'text-emerald-700' : 'text-rose-700'}`}>
                {event.description}
              </p>
            </div>
          ) : (
            <p className="text-sm text-slate-700 font-medium leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200">
              {tile.description}
            </p>
          )}

          <button
            type="button"
            onClick={onContinue}
            className={`w-full py-3.5 rounded-2xl text-xs font-black text-white shadow-md transition-all flex items-center justify-center gap-2 ${theme.headerBg} hover:brightness-110`}
          >
            <span>Lanjutkan Giliran</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
