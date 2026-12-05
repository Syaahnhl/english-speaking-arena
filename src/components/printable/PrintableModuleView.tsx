import React, { useState } from 'react';
import { useArena } from '../../context/ArenaContext';
import { PRINTABLE_MODULES, PrintableModule } from '../../data/printableModulesData';
import { openPrintableModuleWindow, ModulePrintAccent } from '../../services/reportExportService';
import { soundService } from '../../services/soundService';
import { ProficiencyLevel } from '../../types';
import {
  Printer,
  BookOpen,
  Sparkles,
  CheckCircle2,
  Clock,
  GraduationCap,
  Palette,
  FileText
} from 'lucide-react';

const ACCENT_UI: Record<
  ModulePrintAccent,
  { label: string; dot: string; heroBg: string; border: string; badge: string; text: string }
> = {
  blue: {
    label: 'Royal Blue',
    dot: 'bg-blue-600',
    heroBg: 'bg-blue-50/80',
    border: 'border-blue-200',
    badge: 'bg-blue-600 text-white',
    text: 'text-blue-700'
  },
  emerald: {
    label: 'Emerald Mint',
    dot: 'bg-emerald-600',
    heroBg: 'bg-emerald-50/80',
    border: 'border-emerald-200',
    badge: 'bg-emerald-600 text-white',
    text: 'text-emerald-700'
  },
  violet: {
    label: 'Violet Indigo',
    dot: 'bg-violet-600',
    heroBg: 'bg-violet-50/80',
    border: 'border-violet-200',
    badge: 'bg-violet-600 text-white',
    text: 'text-violet-700'
  },
  rose: {
    label: 'Warm Coral',
    dot: 'bg-rose-600',
    heroBg: 'bg-rose-50/80',
    border: 'border-rose-200',
    badge: 'bg-rose-600 text-white',
    text: 'text-rose-700'
  }
};

export const PrintableModuleView: React.FC = () => {
  const { level, courseBranding, activeTeacher, classrooms, activeClassId } = useArena();
  const currentClass = classrooms.find(c => c.id === activeClassId) || classrooms[0];

  const [filterLevel, setFilterLevel] = useState<'all' | ProficiencyLevel>(level);
  const filteredModules =
    filterLevel === 'all'
      ? PRINTABLE_MODULES
      : PRINTABLE_MODULES.filter(m => m.level === filterLevel);

  const [selectedModule, setSelectedModule] = useState<PrintableModule>(
    () => filteredModules[0] || PRINTABLE_MODULES[0]
  );
  const [accent, setAccent] = useState<ModulePrintAccent>('blue');
  const [includeAnswerKey, setIncludeAnswerKey] = useState<boolean>(true);

  const ui = ACCENT_UI[accent];

  const handlePrint = () => {
    soundService.playSuccess();
    openPrintableModuleWindow({
      module: selectedModule,
      branding: courseBranding,
      teacherName: activeTeacher?.name || 'Pengajar',
      className: currentClass?.name || 'Kelas Bahasa Inggris',
      accent,
      includeAnswerKey
    });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fadeIn">
      {/* Pastel Header */}
      <div className="rounded-3xl bg-gradient-to-r from-sky-50 via-indigo-50 to-rose-50 border border-indigo-200/80 p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-indigo-200 text-indigo-700 text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Student Workbook &amp; Handout Studio • A4 Ready</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            Modul Cetak Mahasiswa &amp; Siswa (Siap Print PDF)
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
            Pilih modul siap pakai untuk Beginner, Intermediate, atau Advanced. Dilengkapi logo kursus Anda, tabel kosakata, bacaan, tugas speaking, dan kunci jawaban pengajar.
          </p>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-black shadow-md transition-all flex items-center gap-2 active:scale-95"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Simpan PDF (A4)</span>
        </button>
      </div>

      {/* Main Split: Left Selector + Controls | Right Live A4 Preview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT: Module Selector & Print Customization */}
        <div className="xl:col-span-4 space-y-4">
          {/* Tier Filter */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              1. Filter Level Modul
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {(['all', 'beginner', 'intermediate', 'advanced'] as const).map(lvl => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    soundService.playClick();
                    setFilterLevel(lvl);
                    const nextList =
                      lvl === 'all' ? PRINTABLE_MODULES : PRINTABLE_MODULES.filter(m => m.level === lvl);
                    if (nextList.length > 0 && !nextList.some(m => m.id === selectedModule.id)) {
                      setSelectedModule(nextList[0]);
                    }
                  }}
                  className={`py-2 px-2 rounded-xl text-[11px] font-extrabold capitalize transition-all ${
                    filterLevel === lvl
                      ? 'bg-blue-600 text-white shadow-2xs'
                      : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {lvl === 'all' ? 'Semua' : lvl}
                </button>
              ))}
            </div>

            <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
              {filteredModules.map(mod => {
                const isSelected = mod.id === selectedModule.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => {
                      soundService.playClick();
                      setSelectedModule(mod);
                    }}
                    className={`w-full p-3 rounded-xl border-2 text-left transition-all space-y-1 ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 shadow-2xs'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                        {mod.code} • {mod.level}
                      </span>
                      <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {mod.estimatedMinutes}m
                      </span>
                    </div>
                    <div className="font-extrabold text-xs text-slate-900">{mod.title}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Print Theme & Options */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-4">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
              <Palette className="w-4 h-4 text-blue-600" />
              <span>2. Desain Warna &amp; Opsi Cetak</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(ACCENT_UI) as ModulePrintAccent[]).map(key => {
                const item = ACCENT_UI[key];
                const active = accent === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      soundService.playClick();
                      setAccent(key);
                    }}
                    className={`px-3 py-2 rounded-xl border-2 text-xs font-bold flex items-center gap-2 transition-all ${
                      active ? 'border-slate-900 bg-slate-50' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full ${item.dot}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <label className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
              <span className="text-xs font-bold text-slate-700">
                Sertakan Halaman Kunci Jawaban Pengajar
              </span>
              <input
                type="checkbox"
                checked={includeAnswerKey}
                onChange={(e) => setIncludeAnswerKey(e.target.checked)}
                className="w-4 h-4 accent-blue-600 rounded"
              />
            </label>

            <button
              type="button"
              onClick={handlePrint}
              className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black flex items-center justify-center gap-2 shadow-sm"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak Modul Sekarang</span>
            </button>
          </div>
        </div>

        {/* RIGHT: Live Modern A4 Sheet Preview */}
        <div className="xl:col-span-8">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-lg p-6 sm:p-8 space-y-5">
            {/* Sheet Topbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                {courseBranding.logoDataUrl ? (
                  <img
                    src={courseBranding.logoDataUrl}
                    alt={courseBranding.courseName}
                    className="w-11 h-11 rounded-xl object-contain border border-slate-200 p-0.5"
                  />
                ) : (
                  <div className={`w-11 h-11 rounded-xl ${ui.badge} flex items-center justify-center shadow-xs`}>
                    <GraduationCap className="w-6 h-6" />
                  </div>
                )}
                <div>
                  <div className="font-black text-sm text-slate-900">{courseBranding.courseName}</div>
                  <div className="text-[11px] text-slate-500">{courseBranding.tagline}</div>
                </div>
              </div>

              <div className="text-right">
                <div className={`text-xs font-black ${ui.text}`}>
                  {selectedModule.code} • STUDENT WORKBOOK
                </div>
                <div className="text-[11px] text-slate-500">Durasi: {selectedModule.estimatedMinutes} Menit</div>
              </div>
            </div>

            {/* Hero Title Card */}
            <div className={`rounded-2xl border p-5 space-y-1.5 ${ui.heroBg} ${ui.border}`}>
              <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${ui.badge}`}>
                Tier {selectedModule.level}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">{selectedModule.title}</h2>
              <p className="text-xs sm:text-sm text-slate-600">{selectedModule.subtitle}</p>
            </div>

            {/* Student Identity Fill-in Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="p-2.5 rounded-xl border border-slate-300 bg-slate-50/50 font-semibold text-slate-500">
                Nama Mahasiswa: __________________
              </div>
              <div className="p-2.5 rounded-xl border border-slate-300 bg-slate-50/50 font-semibold text-slate-600">
                Kelas: {currentClass?.name || 'Umum'}
              </div>
              <div className="p-2.5 rounded-xl border border-slate-300 bg-slate-50/50 font-semibold text-slate-500">
                Tanggal: ____/____/2026
              </div>
            </div>

            {/* Objectives + Warm Up */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/40 space-y-2">
                <div className={`text-[11px] font-black uppercase tracking-wider ${ui.text} flex items-center gap-1.5`}>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>1. Learning Objectives</span>
                </div>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700">
                  {selectedModule.objectives.map((o, i) => (
                    <li key={i}>{o}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/40 space-y-2">
                <div className={`text-[11px] font-black uppercase tracking-wider ${ui.text} flex items-center gap-1.5`}>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>2. Warm-Up Discussion</span>
                </div>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700">
                  {selectedModule.warmUpQuestions.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Vocabulary Table */}
            <div className="space-y-2">
              <div className={`text-[11px] font-black uppercase tracking-wider ${ui.text}`}>
                3. Key Vocabulary &amp; Expressions
              </div>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className={`${ui.heroBg} border-b ${ui.border}`}>
                    <tr>
                      <th className="py-2 px-3 font-extrabold text-slate-800">Term</th>
                      <th className="py-2 px-3 font-extrabold text-slate-800">Meaning</th>
                      <th className="py-2 px-3 font-extrabold text-slate-800">Example</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {selectedModule.vocabulary.map((v, i) => (
                      <tr key={i}>
                        <td className="py-2 px-3 font-bold text-slate-900">
                          {v.term} <span className="text-[10px] font-normal text-slate-500">({v.partOfSpeech})</span>
                        </td>
                        <td className="py-2 px-3 text-slate-700">{v.meaning}</td>
                        <td className="py-2 px-3 italic text-slate-600">"{v.example}"</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Reading Focus */}
            <div className="space-y-2">
              <div className={`text-[11px] font-black uppercase tracking-wider ${ui.text} flex items-center gap-1.5`}>
                <BookOpen className="w-3.5 h-3.5" />
                <span>4. Reading Focus: {selectedModule.readingTitle}</span>
              </div>
              <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/40 space-y-3">
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                  {selectedModule.readingPassage}
                </p>
                <div className="space-y-2.5 pt-2 border-t border-slate-200">
                  {selectedModule.comprehensionQuestions.map((q, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="text-xs font-bold text-slate-900">{idx + 1}. {q}</div>
                      <div className="h-4 border-b border-dashed border-slate-300" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Speaking Task */}
            <div className={`p-4 rounded-2xl border ${ui.heroBg} ${ui.border} space-y-2`}>
              <div className={`text-[11px] font-black uppercase tracking-wider ${ui.text}`}>
                5. {selectedModule.speakingTask.title}
              </div>
              <p className="text-xs text-slate-800">
                <strong>Instruksi:</strong> {selectedModule.speakingTask.instructions}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {selectedModule.speakingTask.usefulPhrases.map((p, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-700">
                    {p}
                  </span>
                ))}
              </div>
            </div>

            {/* Mini Quiz */}
            <div className="space-y-2">
              <div className={`text-[11px] font-black uppercase tracking-wider ${ui.text} flex items-center gap-1.5`}>
                <FileText className="w-3.5 h-3.5" />
                <span>6. Quick Comprehension &amp; Grammar Check</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedModule.miniQuiz.map((q, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl border border-slate-200 space-y-2 text-xs">
                    <div className="font-bold text-slate-900">{idx + 1}. {q.question}</div>
                    <div className="space-y-1 text-slate-600">
                      {q.options.map((opt, oi) => (
                        <div key={oi}>
                          <strong>{String.fromCharCode(65 + oi)}.</strong> {opt}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
