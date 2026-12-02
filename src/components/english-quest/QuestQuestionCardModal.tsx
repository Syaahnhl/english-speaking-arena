import React, { useState, useEffect } from 'react';
import { QuestQuestion, QuestPlayer } from '../../types';
import { QUEST_TILE_THEMES } from '../../data/englishQuestData';
import { soundService } from '../../services/soundService';
import { speechService, SpeechAccent } from '../../services/speechService';
import {
  Volume2,
  Clock,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
  RotateCcw,
  Shield,
  Award
} from 'lucide-react';

interface QuestQuestionCardModalProps {
  question: QuestQuestion;
  questionNumber: number;
  player: QuestPlayer;
  isChallengeTile?: boolean;
  onComplete: (result: {
    isCorrect: boolean;
    xpEarned: number;
    scoreEarned: number;
    usedFreeRetry: boolean;
    summary: string;
  }) => void;
}

export const QuestQuestionCardModal: React.FC<QuestQuestionCardModalProps> = ({
  question,
  questionNumber,
  player,
  isChallengeTile = false,
  onComplete
}) => {
  const theme = QUEST_TILE_THEMES[question.category];
  const [timeLeft, setTimeLeft] = useState<number>(question.estimatedSeconds || 45);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [timedOut, setTimedOut] = useState<boolean>(false);
  const [usedFreeRetry, setUsedFreeRetry] = useState<boolean>(false);
  const [shieldSavedMsg, setShieldSavedMsg] = useState<boolean>(false);
  const [voiceAccent, setVoiceAccent] = useState<SpeechAccent>(() => speechService.getAccent());

  useEffect(() => {
    return speechService.subscribe(() => {
      setVoiceAccent(speechService.getAccent());
    });
  }, []);

  // Inputs for all 10 question types
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [textAnswer, setTextAnswer] = useState<string>('');
  const [arrangedWords, setArrangedWords] = useState<string[]>([]);

  // Matching state
  const [shuffledRight, setShuffledRight] = useState<string[]>(() => {
    if (!question.matchingPairs) return [];
    return [...question.matchingPairs.map(p => p.right)].sort(() => Math.random() - 0.5);
  });
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedMap, setMatchedMap] = useState<Record<string, string>>({});

  // Speaking / Writing honest rubric state
  const [rubricChecks, setRubricChecks] = useState<Record<string, boolean>>({
    grammar: true,
    fluency: true,
    pronunciation: true,
    vocabulary: true,
    intonation: true
  });
  const [rubricScore, setRubricScore] = useState<number>(85);

  // Timer countdown
  useEffect(() => {
    if (submitted) return;
    const t = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(t);
          return 0;
        }
        if (prev <= 4) soundService.playTick();
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [submitted]);

  // Auto-fail when timer reaches 0
  useEffect(() => {
    if (timeLeft === 0 && !submitted) {
      setTimedOut(true);
      setIsCorrect(false);
      setSubmitted(true);
      soundService.playBuzzer();
    }
  }, [timeLeft, submitted]);

  // Play card draw sound on appear
  useEffect(() => {
    soundService.playCardDraw();
    if (question.type === 'audio' && question.audioText) {
      const timer = setTimeout(() => {
        speechService.speak(question.audioText || '', 0.95);
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [question]);

  const baseXp = question.xpReward + (isChallengeTile ? 80 : 0);
  const streakBonus = player.streak >= 2 ? Math.min(60, player.streak * 15) : 0;
  const multiplier = player.doubleXpTurns > 0 ? 2 : 1;

  const evaluateAnswer = (): boolean => {
    switch (question.type) {
      case 'multiple-choice':
      case 'fill-blank':
      case 'true-false':
      case 'audio':
      case 'reading-passage':
        return selectedOption === question.correctAnswer;
      case 'text-input': {
        const expected = String(question.correctAnswer || '').trim().toLowerCase();
        return textAnswer.trim().toLowerCase() === expected;
      }
      case 'rearrange': {
        const expectedArr = Array.isArray(question.correctAnswer) ? question.correctAnswer : [];
        return arrangedWords.join(' ').toLowerCase() === expectedArr.join(' ').toLowerCase();
      }
      case 'matching': {
        if (!question.matchingPairs) return false;
        return question.matchingPairs.every(pair => matchedMap[pair.left] === pair.right);
      }
      case 'speaking':
      case 'writing': {
        // Honest rubric evaluation: teacher/self verifies criteria & score >= 60
        return rubricScore >= 60;
      }
      default:
        return false;
    }
  };

  const canSubmit = (): boolean => {
    if (submitted) return false;
    switch (question.type) {
      case 'multiple-choice':
      case 'fill-blank':
      case 'true-false':
      case 'audio':
      case 'reading-passage':
        return selectedOption !== null;
      case 'text-input':
        return textAnswer.trim().length > 0;
      case 'rearrange':
        return arrangedWords.length === (question.rearrangeWords?.length || 0);
      case 'matching':
        return Object.keys(matchedMap).length === (question.matchingPairs?.length || 0);
      case 'speaking':
        return true;
      case 'writing':
        return textAnswer.trim().length >= 10;
      default:
        return false;
    }
  };

  const handleSubmit = () => {
    if (submitted || !canSubmit()) return;

    const correct = evaluateAnswer();

    // Free Retry Shield check
    if (!correct && player.freeRetry && !usedFreeRetry) {
      setUsedFreeRetry(true);
      setShieldSavedMsg(true);
      soundService.playPop();
      setSelectedOption(null);
      setTextAnswer('');
      setArrangedWords([]);
      setMatchedMap({});
      return;
    }

    setIsCorrect(correct);
    setSubmitted(true);

    if (correct) {
      soundService.playSuccess();
    } else {
      soundService.playBuzzer();
    }
  };

  const handleContinue = () => {
    speechService.stop();
    const retryFactor = usedFreeRetry ? 0.7 : 1;
    const xpEarned = isCorrect
      ? Math.round((baseXp + streakBonus) * multiplier * retryFactor)
      : 0;
    const scoreEarned = isCorrect ? xpEarned : 0;

    onComplete({
      isCorrect,
      xpEarned,
      scoreEarned,
      usedFreeRetry,
      summary: isCorrect
        ? `Benar (+${xpEarned} XP): ${question.explanation}`
        : timedOut
        ? `Waktu habis (Salah): ${question.explanation}`
        : `Salah: ${question.explanation}`
    });
  };

  const availableRearrangeWords = (question.rearrangeWords || []).filter(
    (w, idx) => {
      const usedCount = arrangedWords.filter(aw => aw === w).length;
      const totalBefore = (question.rearrangeWords || []).slice(0, idx + 1).filter(tw => tw === w).length;
      return totalBefore > usedCount;
    }
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className={`bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border-2 ${theme.border} ${theme.glow} animate-slide-up my-6`}>
        {/* Colored Card Header */}
        <div className={`${theme.headerBg} px-6 py-4 text-white flex flex-wrap items-center justify-between gap-3`}>
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-1 rounded-xl bg-white/20 text-xs font-black uppercase tracking-wider">
              {theme.label}
            </span>
            <span className="px-2.5 py-1 rounded-xl bg-black/20 text-xs font-bold capitalize">
              {question.difficulty}
            </span>
            {isChallengeTile && (
              <span className="px-2.5 py-1 rounded-xl bg-amber-400 text-slate-950 text-[10px] font-black uppercase">
                Challenge +80 XP
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 text-xs font-mono font-bold">
            <span>Q#{questionNumber}</span>
            <span className={`flex items-center gap-1 px-2.5 py-1 rounded-xl ${timeLeft <= 5 && !submitted ? 'bg-rose-900/70 animate-pulse' : 'bg-white/20'}`}>
              <Clock className="w-3.5 h-3.5" />
              {timeLeft}s
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Player & Reward Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2 font-bold text-slate-700">
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs"
                style={{ backgroundColor: player.color }}
              >
                {player.avatar}
              </span>
              <span>{player.name}</span>
              {player.streak >= 2 && (
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold">
                  Streak {player.streak}x (+{streakBonus} XP)
                </span>
              )}
            </div>
            <div className="font-mono font-bold text-blue-600">
              Reward: +{(baseXp + streakBonus) * multiplier} XP
            </div>
          </div>

          {shieldSavedMsg && (
            <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-bold flex items-center gap-2 animate-bounce">
              <Shield className="w-4 h-4 text-emerald-600" />
              <span>Free Retry Shield aktif! Jawaban pertama kurang tepat — coba lagi!</span>
            </div>
          )}

          {/* Reading Passage (if any) */}
          {question.passage && (
            <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
              "{question.passage}"
            </div>
          )}

          {/* Audio Player (if audio question) */}
          {question.type === 'audio' && question.audioText && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-emerald-900 font-bold">
                Dengarkan audio percakapan/pengumuman dengan saksama:
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center p-0.5 rounded-xl bg-white border border-emerald-200 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => {
                      speechService.setAccent('US', false);
                      speechService.speak(question.audioText || '', 0.95);
                    }}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      voiceAccent === 'US' ? 'bg-emerald-600 text-white' : 'text-emerald-800 hover:bg-emerald-50'
                    }`}
                  >
                    🇺🇸 US
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      speechService.setAccent('UK', false);
                      speechService.speak(question.audioText || '', 0.95);
                    }}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      voiceAccent === 'UK' ? 'bg-emerald-600 text-white' : 'text-emerald-800 hover:bg-emerald-50'
                    }`}
                  >
                    🇬🇧 UK
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => speechService.speak(question.audioText || '', 0.95)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Putar Audio</span>
                </button>
                <button
                  type="button"
                  onClick={() => speechService.speak(question.audioText || '', 0.75)}
                  className="px-3 py-2 rounded-xl bg-white border border-emerald-200 text-emerald-700 text-xs font-bold hover:bg-emerald-100"
                >
                  0.75x (Pelan)
                </button>
              </div>
            </div>
          )}

          {/* Question Prompt */}
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
            {question.prompt}
          </h3>

          {/* INPUT TYPES */}
          {/* 1. Multiple Choice / Fill Blank / True-False / Audio / Reading */}
          {question.options && (
            <div className={`grid grid-cols-1 ${question.options.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2'} gap-2.5`}>
              {question.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isRightOpt = submitted && question.correctAnswer === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={submitted}
                    onClick={() => {
                      soundService.playClick();
                      setSelectedOption(idx);
                    }}
                    className={`p-3.5 rounded-2xl border-2 text-left text-xs sm:text-sm font-semibold transition-all flex items-center gap-2.5 ${
                      submitted
                        ? isRightOpt
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                          : isSelected
                          ? 'bg-rose-50 border-rose-500 text-rose-900'
                          : 'bg-slate-50 border-slate-200 text-slate-500'
                        : isSelected
                        ? 'bg-blue-50 border-blue-600 text-blue-900 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-blue-300 text-slate-800'
                    }`}
                  >
                    <span className="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 font-black text-xs flex items-center justify-center flex-shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* 2. Text Input */}
          {question.type === 'text-input' && (
            <input
              type="text"
              disabled={submitted}
              value={textAnswer}
              onChange={e => setTextAnswer(e.target.value)}
              placeholder="Ketik jawaban Bahasa Inggris Anda di sini..."
              className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none text-sm font-bold text-slate-900"
            />
          )}

          {/* 3. Sentence Rearrange */}
          {question.type === 'rearrange' && (
            <div className="space-y-3">
              <div className="min-h-[56px] p-3 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-300 flex flex-wrap gap-2 items-center">
                {arrangedWords.length === 0 ? (
                  <span className="text-xs text-slate-400 italic">Klik kata-kata di bawah untuk menyusun kalimat...</span>
                ) : (
                  arrangedWords.map((w, i) => (
                    <button
                      key={`${w}-${i}`}
                      type="button"
                      disabled={submitted}
                      onClick={() => {
                        soundService.playClick();
                        setArrangedWords(prev => prev.filter((_, idx) => idx !== i));
                      }}
                      className="px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold shadow-xs"
                    >
                      {w}
                    </button>
                  ))
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {availableRearrangeWords.map((w, i) => (
                  <button
                    key={`${w}-${i}`}
                    type="button"
                    disabled={submitted}
                    onClick={() => {
                      soundService.playPop();
                      setArrangedWords(prev => [...prev, w]);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:border-blue-500 text-xs font-bold text-slate-800 shadow-xs"
                  >
                    {w}
                  </button>
                ))}
                {arrangedWords.length > 0 && !submitted && (
                  <button
                    type="button"
                    onClick={() => setArrangedWords([])}
                    className="px-3 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" /> Reset
                  </button>
                )}
              </div>
            </div>
          )}

          {/* 4. Matching Words */}
          {question.type === 'matching' && question.matchingPairs && (
            <div className="space-y-3">
              <p className="text-xs text-slate-500">Klik 1 kata di kolom kiri, lalu klik pasangannya di kolom kanan:</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  {question.matchingPairs.map(pair => {
                    const matched = matchedMap[pair.left];
                    const isPicked = selectedLeft === pair.left;
                    return (
                      <button
                        key={pair.left}
                        type="button"
                        disabled={submitted}
                        onClick={() => {
                          soundService.playClick();
                          setSelectedLeft(pair.left);
                        }}
                        className={`w-full p-2.5 rounded-xl border-2 text-xs font-bold text-left transition-all ${
                          isPicked
                            ? 'border-blue-600 bg-blue-50 text-blue-900'
                            : matched
                            ? 'border-orange-400 bg-orange-50 text-orange-900'
                            : 'border-slate-200 bg-white text-slate-800'
                        }`}
                      >
                        {pair.left} {matched ? `→ ${matched}` : ''}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2">
                  {shuffledRight.map(rightWord => {
                    const isUsed = Object.values(matchedMap).includes(rightWord);
                    return (
                      <button
                        key={rightWord}
                        type="button"
                        disabled={submitted || !selectedLeft}
                        onClick={() => {
                          if (!selectedLeft) return;
                          soundService.playPop();
                          setMatchedMap(prev => ({ ...prev, [selectedLeft]: rightWord }));
                          setSelectedLeft(null);
                        }}
                        className={`w-full p-2.5 rounded-xl border-2 text-xs font-bold text-left transition-all ${
                          isUsed
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                            : selectedLeft
                            ? 'border-blue-300 bg-white hover:bg-blue-50 text-slate-800'
                            : 'border-slate-200 bg-slate-50 text-slate-500'
                        }`}
                      >
                        {rightWord}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 5. Writing Challenge (with Honest Rubric Evaluation) */}
          {question.type === 'writing' && (
            <div className="space-y-3">
              <textarea
                rows={4}
                disabled={submitted}
                value={textAnswer}
                onChange={e => setTextAnswer(e.target.value)}
                placeholder="Tuliskan jawaban Bahasa Inggris Anda di sini..."
                className="w-full p-3.5 rounded-2xl border-2 border-slate-200 focus:border-amber-500 focus:outline-none text-xs sm:text-sm text-slate-800"
              />
              <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2 text-xs">
                <div className="font-bold text-amber-900 flex items-center justify-between">
                  <span>Evaluasi Guru / Mandiri (Rubrik Writing):</span>
                  <span className="font-mono text-amber-700">Skor: {rubricScore}/100</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="100"
                  disabled={submitted}
                  value={rubricScore}
                  onChange={e => setRubricScore(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
                <p className="text-[11px] text-amber-800">
                  Skor ≥ 60 dianggap tuntas. Penilaian dilakukan oleh guru/pemain secara langsung (bukan klaim AI otomatis).
                </p>
              </div>
            </div>
          )}

          {/* 6. Speaking Challenge (with Honest 5-Aspect Rubric Evaluation) */}
          {question.type === 'speaking' && (
            <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-3 text-xs">
              <div className="flex items-center justify-between font-bold text-rose-900">
                <span>Evaluasi Rubrik Speaking (Guru / Penguji):</span>
                <span className="font-mono text-sm text-rose-700">{rubricScore}/100</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {(['grammar', 'fluency', 'pronunciation', 'vocabulary', 'intonation'] as const).map(aspect => (
                  <label key={aspect} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-rose-200 cursor-pointer capitalize font-semibold text-slate-700">
                    <input
                      type="checkbox"
                      disabled={submitted}
                      checked={rubricChecks[aspect]}
                      onChange={e => {
                        const next = { ...rubricChecks, [aspect]: e.target.checked };
                        setRubricChecks(next);
                        const checkedCount = Object.values(next).filter(Boolean).length;
                        setRubricScore(Math.max(40, checkedCount * 20));
                      }}
                      className="rounded text-rose-600"
                    />
                    <span>{aspect}</span>
                  </label>
                ))}
              </div>
              <input
                type="range"
                min="40"
                max="100"
                disabled={submitted}
                value={rubricScore}
                onChange={e => setRubricScore(Number(e.target.value))}
                className="w-full accent-rose-600"
              />
            </div>
          )}

          {/* RESULT FEEDBACK */}
          {submitted && (
            <div className={`p-4 rounded-2xl border-2 space-y-2 animate-fadeIn ${
              isCorrect ? 'bg-emerald-50 border-emerald-300' : 'bg-rose-50 border-rose-300'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-black text-sm">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span className="text-emerald-900">Jawaban Tepat! Sekarang Lempar Dadu 1x!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-rose-600" />
                      <span className="text-rose-900">
                        {timedOut
                          ? 'Waktu Habis! Otomatis Salah — Diam & Tunggu Giliran Berikutnya.'
                          : 'Kurang Tepat! Diam & Tunggu Giliran Berikutnya.'}
                      </span>
                    </>
                  )}
                </div>
                {isCorrect && (
                  <span className="px-2.5 py-1 rounded-xl bg-emerald-600 text-white text-xs font-black flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" />
                    +{Math.round((baseXp + streakBonus) * multiplier * (usedFreeRetry ? 0.7 : 1))} XP
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong>Pembahasan:</strong> {question.explanation}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
          {!submitted ? (
            <button
              type="button"
              disabled={!canSubmit()}
              onClick={handleSubmit}
              className={`px-6 py-3 rounded-2xl text-xs font-black text-white shadow-md transition-all flex items-center gap-2 ${
                canSubmit() ? `${theme.headerBg} hover:brightness-110` : 'bg-slate-300 cursor-not-allowed'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Kirim Jawaban</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleContinue}
              className="px-6 py-3 rounded-2xl text-xs font-black bg-slate-900 hover:bg-slate-800 text-white shadow-md transition-all flex items-center gap-2"
            >
              <span>Lanjutkan Permainan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
