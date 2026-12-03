import React, { useState } from 'react';
import { useArena } from '../../context/ArenaContext';
import {
  aiAssistantService,
  AiQuestionKind,
  AiCourseDocKind,
  GeneratedQuestionItem
} from '../../services/aiAssistantService';
import { storageService } from '../../services/storageService';
import { soundService } from '../../services/soundService';
import { ProficiencyLevel } from '../../types';
import {
  Sparkles,
  Wand2,
  FileText,
  MessageSquare,
  Copy,
  Check,
  PlusCircle,
  KeyRound,
  Send,
  Loader2,
  CheckCircle2,
  BookOpen,
  Settings2
} from 'lucide-react';

export const TeacherAssistantView: React.FC = () => {
  const { level, activeTeacher, classrooms, activeClassId, activeClassStudents, addToast } = useArena();
  const currentClass = classrooms.find(c => c.id === activeClassId) || classrooms[0];

  const [subTab, setSubTab] = useState<'questions' | 'course' | 'chat'>('questions');
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState(() => aiAssistantService.getApiKey());
  const [hasApiKey, setHasApiKey] = useState(() => Boolean(aiAssistantService.getApiKey()));

  // --- TAB 1: QUESTION GENERATOR ---
  const [qKind, setQKind] = useState<AiQuestionKind>('speaking-card');
  const [qTopic, setQTopic] = useState('Travel & Holiday');
  const [qLevel, setQLevel] = useState<ProficiencyLevel>(level);
  const [qCount, setQCount] = useState<number>(3);
  const [qLoading, setQLoading] = useState(false);
  const [generatedItems, setGeneratedItems] = useState<GeneratedQuestionItem[]>([]);
  const [qSource, setQSource] = useState<'gemini' | 'builtin' | null>(null);
  const [savedIndices, setSavedIndices] = useState<Record<number, boolean>>({});
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  // --- TAB 2: COURSE HELPER ---
  const [docKind, setDocKind] = useState<AiCourseDocKind>('lesson-plan');
  const [docTopic, setDocTopic] = useState('Ordering Food & Polite Requests');
  const [docStudentName, setDocStudentName] = useState('');
  const [docLoading, setDocLoading] = useState(false);
  const [docResult, setDocResult] = useState('');
  const [docSource, setDocSource] = useState<'gemini' | 'builtin' | null>(null);
  const [docCopied, setDocCopied] = useState(false);

  // --- TAB 3: TEACHER CHAT ---
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    {
      role: 'assistant',
      text: `Halo ${activeTeacher.name}! Saya Asisten AI untuk kelas **${currentClass?.name || 'Kursus Anda'}**.\nTanyakan apa saja: ide soal, cara menghadapi murid pasif, susunan materi 60 menit, atau contoh kalimat bahasa Inggris.`
    }
  ]);

  const handleSaveApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    soundService.playClick();
    aiAssistantService.setApiKey(apiKeyInput);
    const active = Boolean(apiKeyInput.trim());
    setHasApiKey(active);
    setShowKeyModal(false);
    addToast({
      type: 'success',
      title: active ? 'Gemini AI Aktif' : 'Mode Instant Aktif',
      message: active
        ? 'API Key tersimpan di browser Anda untuk generate soal kustom.'
        : 'API Key dihapus. Menggunakan generator built-in.'
    });
  };

  const handleGenerateQuestions = async (e: React.FormEvent) => {
    e.preventDefault();
    soundService.playClick();
    setQLoading(true);
    setSavedIndices({});
    const res = await aiAssistantService.generateQuestions({
      kind: qKind,
      topic: qTopic,
      level: qLevel,
      count: qCount
    });
    setGeneratedItems(res.items);
    setQSource(res.source);
    setQLoading(false);
    soundService.playSuccess();
  };

  const handleSaveItemToBank = (item: GeneratedQuestionItem, idx: number) => {
    soundService.playSuccess();
    const uid = `ai-${Date.now()}-${idx}`;

    if (item.kind === 'speaking-card') {
      storageService.addSpeakingCard({
        id: uid,
        title: item.title,
        level: qLevel,
        category: 'daily-conversation',
        question: item.question,
        followUpQuestions: item.followUpQuestions,
        estimatedDuration: 60,
        suggestedDurationOptions: [30, 60, 90],
        vocabularySuggestions: item.vocabularySuggestions,
        sentenceStarters: item.sentenceStarters,
        hints: ['Jawab dengan kalimat lengkap', 'Gunakan minimal 2 kosakata saran'],
        sampleResponse: item.sampleResponse,
        isCustom: true,
        teacherName: activeTeacher.name,
        createdAt: new Date().toISOString()
      });
      addToast({
        type: 'success',
        title: 'Disimpan ke Bank Speaking Cards!',
        message: `"${item.title}" siap dipakai di menu Bank Speaking Cards.`
      });
    } else if (item.kind === 'taboo-card') {
      storageService.saveCustomTabooCard({
        id: uid,
        word: item.word,
        level: qLevel,
        forbiddenWords: item.forbiddenWords,
        hints: item.hints,
        category: item.category || qTopic,
        isCustom: true,
        teacherId: activeTeacher.id
      });
      addToast({
        type: 'success',
        title: 'Disimpan ke Studio Games (Taboo)!',
        message: `Kartu "${item.word}" ditambahkan ke permainan Taboo.`
      });
    } else if (item.kind === 'roleplay') {
      storageService.saveCustomRoleplayScenario({
        id: uid,
        title: item.title,
        level: qLevel,
        context: item.context,
        playerA: {
          playerRole: 'A',
          roleName: item.roleAName,
          situation: item.roleASituation,
          rules: ['Gunakan bahasa sopan dan intonasi jelas'],
          secretObjective: item.roleAObjective,
          requiredPhrases: item.vocabularySupport.slice(0, 2),
          forbiddenWords: []
        },
        playerB: {
          playerRole: 'B',
          roleName: item.roleBName,
          situation: item.roleBSituation,
          rules: ['Bantu partner menyelesaikan misi percakapan'],
          secretObjective: item.roleBObjective,
          requiredPhrases: item.vocabularySupport.slice(2, 4),
          forbiddenWords: []
        },
        vocabularySupport: item.vocabularySupport,
        suggestedDuration: 90,
        isCustom: true,
        teacherId: activeTeacher.id
      });
      addToast({
        type: 'success',
        title: 'Disimpan ke Roleplay Misi Bahasa!',
        message: `Skenario "${item.title}" siap dimainkan di menu Roleplay.`
      });
    }

    setSavedIndices(prev => ({ ...prev, [idx]: true }));
  };

  const handleCopyItem = async (item: GeneratedQuestionItem, idx: number) => {
    soundService.playClick();
    let text = '';
    if (item.kind === 'speaking-card') {
      text = `${item.title}\nQuestion: ${item.question}\nFollow-up: ${item.followUpQuestions.join(' | ')}\nVocab: ${item.vocabularySuggestions.join(', ')}`;
    } else if (item.kind === 'multiple-choice') {
      text = `${item.question}\n${item.options.map((o, i) => `${String.fromCharCode(65 + i)}. ${o}`).join('\n')}\nJawaban: ${String.fromCharCode(65 + item.correctIndex)}\nPembahasan: ${item.explanation}`;
    } else if (item.kind === 'taboo-card') {
      text = `Taboo Word: ${item.word}\nForbidden: ${item.forbiddenWords.join(', ')}\nHint: ${item.hints}`;
    } else {
      text = `${item.title}\nContext: ${item.context}\n${item.roleAName}: ${item.roleASituation} (${item.roleAObjective})\n${item.roleBName}: ${item.roleBSituation} (${item.roleBObjective})`;
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {}
  };

  const handleGenerateDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    soundService.playClick();
    setDocLoading(true);
    const res = await aiAssistantService.generateCourseDocument({
      docKind,
      topic: docTopic,
      level,
      className: currentClass?.name || 'Kelas Bahasa Inggris',
      studentName: docStudentName
    });
    setDocResult(res.text);
    setDocSource(res.source);
    setDocLoading(false);
    soundService.playSuccess();
  };

  const handleCopyDoc = async () => {
    soundService.playClick();
    try {
      await navigator.clipboard.writeText(docResult);
      setDocCopied(true);
      setTimeout(() => setDocCopied(false), 1800);
    } catch {}
  };

  const handleSendChat = async (customText?: string) => {
    const text = (customText ?? chatInput).trim();
    if (!text || chatLoading) return;

    soundService.playClick();
    if (!customText) setChatInput('');
    setChatMessages(prev => [...prev, { role: 'user', text }]);
    setChatLoading(true);

    const res = await aiAssistantService.askChat({
      message: text,
      level,
      teacherName: activeTeacher.name,
      className: currentClass?.name || 'Kelas Umum'
    });

    setChatMessages(prev => [...prev, { role: 'assistant', text: res.reply }]);
    setChatLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn">
      {/* Header Banner (Soft Pastel Theme) */}
      <div className="bg-gradient-to-r from-indigo-50 via-sky-50 to-emerald-50 text-slate-900 rounded-3xl p-6 shadow-xs border border-indigo-200/80 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 border border-indigo-200 text-[11px] font-extrabold text-indigo-700 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>AI Teaching & Course Assistant</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
            Asisten AI Guru & Keperluan Course
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
            Buat soal baru (Speaking Card, Pilihan Ganda, Taboo, Roleplay), susun RPP 60 menit, hingga buat laporan WhatsApp orang tua secara instan.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <span
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border ${
              hasApiKey
                ? 'bg-emerald-100 border-emerald-200 text-emerald-800'
                : 'bg-white/90 border-sky-200 text-sky-800'
            }`}
          >
            {hasApiKey ? '✨ Gemini AI Live' : '⚡ Mode Instant Siap Pakai'}
          </span>
          <button
            type="button"
            onClick={() => {
              soundService.playClick();
              setShowKeyModal(v => !v);
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold shadow-2xs transition-colors"
          >
            <Settings2 className="w-4 h-4 text-indigo-600" />
            <span>Pengaturan AI</span>
          </button>
        </div>
      </div>

      {/* Optional Gemini API Key Drawer */}
      {showKeyModal && (
        <form
          onSubmit={handleSaveApiKey}
          className="bg-white rounded-2xl border border-blue-200 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-end gap-3"
        >
          <div className="flex-1 space-y-1">
            <label className="text-xs font-extrabold text-slate-700 flex items-center gap-1.5">
              <KeyRound className="w-4 h-4 text-blue-600" />
              <span>Gemini API Key (Opsional — untuk generate kustom bebas topik)</span>
            </label>
            <input
              type="password"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder="Tempel AIza... (kosongkan jika ingin pakai Mode Instant gratis tanpa key)"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold transition-colors"
            >
              Simpan Pengaturan
            </button>
            <button
              type="button"
              onClick={() => setShowKeyModal(false)}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
            >
              Tutup
            </button>
          </div>
        </form>
      )}

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-2xs w-fit">
        {[
          { id: 'questions', label: '1. Generator Soal & Materi', icon: Wand2 },
          { id: 'course', label: '2. Keperluan Course & Orang Tua', icon: FileText },
          { id: 'chat', label: '3. Tanya Asisten Pengajar', icon: MessageSquare }
        ].map(t => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                soundService.playClick();
                setSubTab(t.id as typeof subTab);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all ${
                active ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: QUESTION GENERATOR */}
      {subTab === 'questions' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <form
            onSubmit={handleGenerateQuestions}
            className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4"
          >
            <h2 className="font-black text-sm text-slate-900 flex items-center gap-2">
              <Wand2 className="w-4 h-4 text-blue-600" />
              <span>Pengaturan Generator Soal</span>
            </h2>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Jenis Soal / Aktivitas</label>
              <select
                value={qKind}
                onChange={(e) => setQKind(e.target.value as AiQuestionKind)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="speaking-card">Speaking Card (Simpan ke Bank Kartu)</option>
                <option value="multiple-choice">Pilihan Ganda (Grammar / Vocab)</option>
                <option value="taboo-card">Kartu Taboo (Simpan ke Studio Games)</option>
                <option value="roleplay">Skenario Roleplay (Simpan ke Roleplay)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Topik / Tema Pelajaran</label>
              <input
                type="text"
                required
                value={qTopic}
                onChange={(e) => setQTopic(e.target.value)}
                placeholder="Misal: Job Interview, Airport, Daily Routine"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {['Daily Routine', 'Job Interview', 'Food & Cafe', 'Technology', 'Environment'].map(preset => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setQTopic(preset)}
                    className="px-2 py-0.5 rounded-md bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-700 text-[10px] font-bold transition-colors"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Level Kelas</label>
                <select
                  value={qLevel}
                  onChange={(e) => setQLevel(e.target.value as ProficiencyLevel)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold bg-white"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Jumlah Soal</label>
                <select
                  value={qCount}
                  onChange={(e) => setQCount(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold bg-white"
                >
                  <option value={1}>1 Soal</option>
                  <option value={3}>3 Soal</option>
                  <option value={5}>5 Soal</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={qLoading}
              className="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {qLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{qLoading ? 'Sedang Menyusun Soal...' : 'Generate Soal dengan AI'}</span>
            </button>
          </form>

          {/* Generated Results */}
          <div className="lg:col-span-8 space-y-3">
            {generatedItems.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center space-y-2">
                <BookOpen className="w-8 h-8 text-blue-500 mx-auto" />
                <h3 className="font-extrabold text-sm text-slate-800">Belum Ada Soal yang Dibuat</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Pilih jenis soal, topik, dan level di sebelah kiri lalu klik <strong>Generate Soal dengan AI</strong>. Hasilnya bisa langsung disimpan ke bank aplikasi!
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-extrabold text-slate-600">
                    Hasil Generate ({generatedItems.length} Item • {qSource === 'gemini' ? 'Gemini AI' : 'Instant Built-in'})
                  </span>
                </div>

                {generatedItems.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
                    {item.kind === 'speaking-card' && (
                      <>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-black text-sm text-slate-900">{item.title}</h3>
                          <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-extrabold uppercase">
                            Speaking Card
                          </span>
                        </div>
                        <p className="text-sm font-bold text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-200">
                          "{item.question}"
                        </p>
                        <div className="text-xs text-slate-600 space-y-1">
                          <div><strong>Follow-up:</strong> {item.followUpQuestions.join(' • ')}</div>
                          <div><strong>Vocabulary:</strong> {item.vocabularySuggestions.join(', ')}</div>
                        </div>
                      </>
                    )}

                    {item.kind === 'multiple-choice' && (
                      <>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-black text-sm text-slate-900">{item.question}</h3>
                          <span className="px-2 py-0.5 rounded-md bg-violet-50 text-violet-700 text-[10px] font-extrabold uppercase">
                            Pilihan Ganda
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {item.options.map((opt, oIdx) => (
                            <div
                              key={oIdx}
                              className={`px-3 py-2 rounded-xl border text-xs font-semibold ${
                                oIdx === item.correctIndex
                                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                                  : 'bg-slate-50 border-slate-200 text-slate-700'
                              }`}
                            >
                              <strong>{String.fromCharCode(65 + oIdx)}.</strong> {opt}
                            </div>
                          ))}
                        </div>
                        <p className="text-xs text-slate-600">
                          <strong>Pembahasan:</strong> {item.explanation}
                        </p>
                      </>
                    )}

                    {item.kind === 'taboo-card' && (
                      <>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-black text-base text-slate-900">Target Word: {item.word}</h3>
                          <span className="px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 text-[10px] font-extrabold uppercase">
                            Taboo Card
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {item.forbiddenWords.map((fw, fi) => (
                            <span key={fi} className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800 text-xs font-bold">
                              🚫 {fw}
                            </span>
                          ))}
                        </div>
                        <p className="text-xs text-slate-600"><strong>Petunjuk:</strong> {item.hints}</p>
                      </>
                    )}

                    {item.kind === 'roleplay' && (
                      <>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-black text-sm text-slate-900">{item.title}</h3>
                          <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 text-[10px] font-extrabold uppercase">
                            Roleplay
                          </span>
                        </div>
                        <p className="text-xs text-slate-600">{item.context}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
                            <strong className="text-blue-900 block">{item.roleAName}</strong>
                            <span className="text-slate-700">{item.roleASituation} ({item.roleAObjective})</span>
                          </div>
                          <div className="p-3 rounded-xl bg-purple-50 border border-purple-200">
                            <strong className="text-purple-900 block">{item.roleBName}</strong>
                            <span className="text-slate-700">{item.roleBSituation} ({item.roleBObjective})</span>
                          </div>
                        </div>
                      </>
                    )}

                    {/* Action Buttons */}
                    <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyItem(item, idx)}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors"
                      >
                        {copiedIdx === idx ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedIdx === idx ? 'Tersalin!' : 'Salin'}</span>
                      </button>

                      {item.kind !== 'multiple-choice' && (
                        <button
                          type="button"
                          disabled={savedIndices[idx]}
                          onClick={() => handleSaveItemToBank(item, idx)}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition-colors ${
                            savedIndices[idx]
                              ? 'bg-emerald-100 text-emerald-800 cursor-default'
                              : 'bg-blue-600 hover:bg-blue-700 text-white shadow-2xs'
                          }`}
                        >
                          {savedIndices[idx] ? <CheckCircle2 className="w-3.5 h-3.5" /> : <PlusCircle className="w-3.5 h-3.5" />}
                          <span>{savedIndices[idx] ? 'Tersimpan di Aplikasi' : 'Simpan ke Bank Aplikasi'}</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: COURSE DOCUMENTS & HELPER */}
      {subTab === 'course' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <form
            onSubmit={handleGenerateDoc}
            className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4"
          >
            <h2 className="font-black text-sm text-slate-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600" />
              <span>Keperluan Administrasi & Kelas</span>
            </h2>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Pilih Kebutuhan</label>
              <select
                value={docKind}
                onChange={(e) => setDocKind(e.target.value as AiCourseDocKind)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold bg-white"
              >
                <option value="lesson-plan">RPP / Lesson Plan 60 Menit</option>
                <option value="parent-report">Laporan WhatsApp ke Orang Tua</option>
                <option value="ice-breaker">4 Ide Ice Breaker & Game Kelas</option>
                <option value="rubric">Panduan Rubrik Nilai Speaking</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Topik Pertemuan Hari Ini</label>
              <input
                type="text"
                required
                value={docTopic}
                onChange={(e) => setDocTopic(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs"
              />
            </div>

            {docKind === 'parent-report' && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Nama Murid (Opsional)</label>
                <input
                  type="text"
                  value={docStudentName}
                  onChange={(e) => setDocStudentName(e.target.value)}
                  placeholder={activeClassStudents[0]?.name || 'Contoh: Aufa'}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={docLoading}
              className="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-sm transition-all flex items-center justify-center gap-2"
            >
              {docLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{docLoading ? 'Menyusun...' : 'Buat Dokumen Sekarang'}</span>
            </button>
          </form>

          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-700">
                Hasil Dokumen Course {docSource ? `(${docSource === 'gemini' ? 'Gemini AI' : 'Instant Built-in'})` : ''}
              </span>
              {docResult && (
                <button
                  type="button"
                  onClick={handleCopyDoc}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  {docCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{docCopied ? 'Tersalin!' : 'Salin Teks'}</span>
                </button>
              )}
            </div>

            {docResult ? (
              <pre className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
                {docResult}
              </pre>
            ) : (
              <div className="p-10 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-2xl">
                Pilih kebutuhan course di sebelah kiri untuk membuat Lesson Plan, Laporan WhatsApp Orang Tua, Ide Ice Breaker, atau Rubrik Nilai secara otomatis.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: CHAT ASSISTANT */}
      {subTab === 'chat' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col h-[520px]">
          <div className="px-5 py-3 border-b border-slate-100 bg-slate-50 flex flex-wrap gap-2">
            {[
              'Cara mengatasi murid yang malu bicara di kelas?',
              'Rekomendasi alur game 60 menit pakai aplikasi ini',
              'Tips membuat soal speaking yang seru untuk level intermediate'
            ].map((q, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendChat(q)}
                className="px-3 py-1 rounded-full bg-white border border-slate-200 hover:border-blue-300 hover:bg-blue-50 text-[11px] font-bold text-slate-700 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          <div className="flex-1 p-5 overflow-y-auto space-y-3">
            {chatMessages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm whitespace-pre-wrap leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white font-semibold'
                      : 'bg-slate-100 text-slate-800 border border-slate-200'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {chatLoading && (
              <div className="flex justify-start">
                <div className="px-4 py-2.5 rounded-2xl bg-slate-100 border border-slate-200 text-xs text-slate-500 flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
                  <span>Asisten sedang mengetik...</span>
                </div>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendChat();
            }}
            className="p-3 border-t border-slate-200 bg-slate-50 flex items-center gap-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Tulis pertanyaan seputar mengajar atau pembuatan soal..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              disabled={!chatInput.trim() || chatLoading}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black flex items-center gap-1.5 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>Kirim</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
