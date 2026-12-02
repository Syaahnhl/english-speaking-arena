import React, { useState, useEffect, useMemo } from 'react';
import { ProficiencyLevel, QuestSkillCategory } from '../../types';
import { ENGLISH_QUEST_QUESTIONS, QUEST_TILE_THEMES } from '../../data/englishQuestData';
import { soundService } from '../../services/soundService';
import { speechService, SpeechAccent } from '../../services/speechService';
import {
  X,
  Volume2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Sparkles,
  Eye,
  EyeOff,
  BookOpen,
  CheckCircle2
} from 'lucide-react';

interface QuestSkillPreviewModalProps {
  category: QuestSkillCategory;
  currentDifficulty?: ProficiencyLevel;
  onClose: () => void;
}

const CATEGORY_DESCRIPTIONS: Record<QuestSkillCategory, string> = {
  speaking: 'Latihan berbicara & pelafalan langsung. Pengajar menilai kelancaran, intonasi, dan kejelasan ucapan pemain.',
  reading: 'Membaca teks pendek atau dialog lalu menjawab pertanyaan pemahaman bacaan.',
  listening: 'Mendengarkan audio kalimat/dialog (aksen US atau UK) lalu menjawab pertanyaan sesuai isi audio.',
  writing: 'Menulis kalimat, melengkapi frasa, atau menyusun kata menjadi kalimat bahasa Inggris yang tepat.',
  grammar: 'Menguji ketepatan struktur kalimat, tenses, preposisi, dan tata bahasa Inggris.',
  vocabulary: 'Menguji penguasaan kosakata, sinonim, antonim, idiom, dan penggunaan kata dalam konteks.',
  mixed: 'Tantangan campuran acak dari berbagai skill (Speaking, Listening, Grammar, Vocabulary, Reading, Writing).'
};

const QUESTION_TYPE_LABELS: Record<string, string> = {
  'multiple-choice': 'Pilihan Ganda',
  'fill-blank': 'Isian Singkat',
  'sentence-rearrange': 'Susun Kata',
  'error-correction': 'Koreksi Kesalahan',
  'speaking-prompt': 'Praktik Berbicara',
  'reading-comp': 'Pemahaman Bacaan',
  'listening-audio': 'Audio Listening',
  'vocab-match': 'Cocokkan Kosakata',
  'writing-prompt': 'Praktik Menulis',
  'true-false': 'Benar / Salah'
};

export const QuestSkillPreviewModal: React.FC<QuestSkillPreviewModalProps> = ({
  category,
  currentDifficulty,
  onClose
}) => {
  const theme = QUEST_TILE_THEMES[category];
  const [index, setIndex] = useState(0);
  const [showAnswerKey, setShowAnswerKey] = useState(true);
  const [voiceAccent, setVoiceAccent] = useState<SpeechAccent>(() => speechService.getAccent());

  useEffect(() => {
    return speechService.subscribe(() => {
      setVoiceAccent(speechService.getAccent());
    });
  }, []);

  const questions = useMemo(() => {
    const pool =
      category === 'mixed'
        ? ENGLISH_QUEST_QUESTIONS
        : ENGLISH_QUEST_QUESTIONS.filter(q => q.category === category);

    if (!currentDifficulty) return pool;

    // Put current difficulty questions first so teacher sees relevant level immediately
    const matchingLevel = pool.filter(q => q.difficulty === currentDifficulty);
    const otherLevels = pool.filter(q => q.difficulty !== currentDifficulty);
    return [...matchingLevel, ...otherLevels];
  }, [category, currentDifficulty]);

  useEffect(() => {
    setIndex(0);
  }, [category]);

  const currentQuestion = questions[index];

  if (!currentQuestion) return null;

  const handlePrev = () => {
    soundService.playClick();
    setIndex(prev => (prev - 1 + questions.length) % questions.length);
  };

  const handleNext = () => {
    soundService.playClick();
    setIndex(prev => (prev + 1) % questions.length);
  };

  const handlePlayAudio = () => {
    soundService.playClick();
    if (currentQuestion.audioText) {
      speechService.speak(currentQuestion.audioText);
    }
  };

  const toggleAccent = () => {
    soundService.playClick();
    const nextAccent: SpeechAccent = voiceAccent === 'US' ? 'UK' : 'US';
    speechService.setAccent(nextAccent);
  };

  const renderCorrectAnswerText = () => {
    const ans = currentQuestion.correctAnswer;
    if (typeof ans === 'number' && currentQuestion.options) {
      return currentQuestion.options[ans] ?? String(ans);
    }
    if (Array.isArray(ans)) {
      return ans.join(' / ');
    }
    if (ans !== undefined && ans !== null && String(ans).trim() !== '') {
      return String(ans);
    }
    if (currentQuestion.matchingPairs) {
      return currentQuestion.matchingPairs.map(p => `${p.left} → ${p.right}`).join(' • ');
    }
    return 'Dinilai oleh pengajar / rubrik speaking & writing.';
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-modalPop max-h-[90vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`${theme.headerBg} text-white px-5 py-4 flex items-start justify-between gap-3`}>
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-white/85">
              <Sparkles className="w-4 h-4" />
              <span>Preview Contoh Soal Pengajar</span>
            </div>
            <h2 className="text-lg font-black mt-0.5 flex items-center gap-2">
              <span>{theme.label}</span>
              <span className="px-2 py-0.5 rounded-full bg-white/20 text-[11px] font-bold">
                {index + 1} / {questions.length} Soal
              </span>
            </h2>
            <p className="text-xs text-white/90 mt-1 leading-relaxed">
              {CATEGORY_DESCRIPTIONS[category]}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              soundService.playClick();
              onClose();
            }}
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors flex-shrink-0"
            title="Tutup Preview"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* Meta Badges */}
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 uppercase">
              Level: {currentQuestion.difficulty}
            </span>
            <span className={`px-2.5 py-1 rounded-lg border ${theme.badge}`}>
              Tipe: {QUESTION_TYPE_LABELS[currentQuestion.type] || currentQuestion.type}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 border border-amber-200 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {currentQuestion.estimatedSeconds} detik
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
              +{currentQuestion.xpReward} XP
            </span>
          </div>

          {/* Reading Passage */}
          {currentQuestion.passage && (
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                <span>Teks Bacaan</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {currentQuestion.passage}
              </p>
            </div>
          )}

          {/* Audio Player (if listening or audioText exists) */}
          {currentQuestion.audioText && (
            <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePlayAudio}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm transition-colors"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Putar Audio Soal</span>
                </button>
                <button
                  type="button"
                  onClick={toggleAccent}
                  className="px-2.5 py-2 rounded-xl bg-white border border-emerald-300 text-emerald-800 text-xs font-bold hover:bg-emerald-100 transition-colors"
                  title="Ganti aksen suara US / UK"
                >
                  Aksen: {voiceAccent === 'US' ? '🇺🇸 US' : '🇬🇧 UK'}
                </button>
              </div>
              <span className="text-[11px] text-emerald-800 font-semibold">
                Klik untuk tes suara listening
              </span>
            </div>
          )}

          {/* Question Prompt */}
          <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-1.5">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-sky-300">
              Pertanyaan / Instruksi
            </div>
            <p className="text-sm sm:text-base font-bold leading-relaxed">
              {currentQuestion.prompt}
            </p>
          </div>

          {/* Options (if multiple-choice / true-false) */}
          {currentQuestion.options && currentQuestion.options.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wider">
                Pilihan Jawaban
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentQuestion.options.map((opt, idx) => {
                  const isCorrectOpt = showAnswerKey && currentQuestion.correctAnswer === idx;
                  return (
                    <div
                      key={idx}
                      className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 ${
                        isCorrectOpt
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                          : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      <span>
                        <strong className="mr-1.5">{String.fromCharCode(65 + idx)}.</strong>
                        {opt}
                      </span>
                      {isCorrectOpt && <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Rearrange Words */}
          {currentQuestion.rearrangeWords && currentQuestion.rearrangeWords.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wider">
                Potongan Kata Acak
              </div>
              <div className="flex flex-wrap gap-1.5">
                {currentQuestion.rearrangeWords.map((w, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-bold"
                  >
                    {w}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Matching Pairs */}
          {currentQuestion.matchingPairs && currentQuestion.matchingPairs.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-xs font-extrabold text-slate-600 uppercase tracking-wider">
                Pasangan Kata (Matching)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentQuestion.matchingPairs.map((pair, i) => (
                  <div
                    key={i}
                    className="px-3 py-2 rounded-xl bg-amber-50/70 border border-amber-200 text-xs font-bold text-slate-700 flex items-center justify-between gap-2"
                  >
                    <span>{pair.left}</span>
                    <span className="text-amber-600">↔</span>
                    <span>{showAnswerKey ? pair.right : '???'}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Answer Key & Teacher Explanation */}
          <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-blue-900">
                Kunci Jawaban & Panduan Pengajar
              </span>
              <button
                type="button"
                onClick={() => setShowAnswerKey(v => !v)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-blue-700 text-[11px] font-bold hover:bg-blue-100 transition-colors"
              >
                {showAnswerKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showAnswerKey ? 'Sembunyikan' : 'Tampilkan'}</span>
              </button>
            </div>

            {showAnswerKey && (
              <div className="space-y-1.5 text-xs text-slate-700">
                {currentQuestion.audioText && (
                  <p>
                    <strong className="text-slate-900">Transkrip Audio:</strong> "{currentQuestion.audioText}"
                  </p>
                )}
                <p>
                  <strong className="text-emerald-700">Jawaban:</strong> {renderCorrectAnswerText()}
                </p>
                <p>
                  <strong className="text-slate-900">Penjelasan:</strong> {currentQuestion.explanation}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              className="flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors"
            >
              <span>Contoh Lain</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              soundService.playClick();
              onClose();
            }}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold transition-colors"
          >
            Tutup Preview
          </button>
        </div>
      </div>
    </div>
  );
};
