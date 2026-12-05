import React, { useState } from 'react';
import { useArena } from '../../context/ArenaContext';
import { PRINTABLE_MODULES, PrintableModule } from '../../data/printableModulesData';
import { openPrintableModuleWindow, ModulePrintAccent } from '../../services/reportExportService';
import { storageService } from '../../services/storageService';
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
  FileText,
  Upload,
  Plus,
  Trash2,
  Download,
  ExternalLink,
  X,
  FileUp
} from 'lucide-react';

interface UploadedLkpd {
  id: string;
  title: string;
  level: ProficiencyLevel;
  notes: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  dataUrl: string;
  uploadedBy: string;
  uploadedAt: string;
}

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
  const { level, courseBranding, activeTeacher, classrooms, activeClassId, addToast } = useArena();
  const currentClass = classrooms.find(c => c.id === activeClassId) || classrooms[0];

  const [customModules, setCustomModules] = useState<PrintableModule[]>(() =>
    storageService.getCustomPrintableModules()
  );
  const [uploadedFiles, setUploadedFiles] = useState<UploadedLkpd[]>(() =>
    storageService.getUploadedLkpdFiles()
  );

  const allModules = [...customModules, ...PRINTABLE_MODULES];
  const [filterLevel, setFilterLevel] = useState<'all' | ProficiencyLevel>(level);

  const filteredModules =
    filterLevel === 'all' ? allModules : allModules.filter(m => m.level === filterLevel);
  const filteredUploads =
    filterLevel === 'all' ? uploadedFiles : uploadedFiles.filter(f => f.level === filterLevel);

  const [selectedModule, setSelectedModule] = useState<PrintableModule>(
    () => filteredModules[0] || allModules[0]
  );
  const [selectedUpload, setSelectedUpload] = useState<UploadedLkpd | null>(null);

  const [accent, setAccent] = useState<ModulePrintAccent>('blue');
  const [includeAnswerKey, setIncludeAnswerKey] = useState<boolean>(true);

  // Upload / Create Modal State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [modalTab, setModalTab] = useState<'upload' | 'builder'>('upload');

  // Upload File Form
  const [upTitle, setUpTitle] = useState('');
  const [upLevel, setUpLevel] = useState<ProficiencyLevel>(level);
  const [upNotes, setUpNotes] = useState('');
  const [upFileMeta, setUpFileMeta] = useState<{
    fileName: string;
    mimeType: string;
    fileSize: number;
    dataUrl: string;
  } | null>(null);

  // Custom Modern Module Builder Form
  const [cTitle, setCTitle] = useState('');
  const [cSubtitle, setCSubtitle] = useState('');
  const [cLevel, setCLevel] = useState<ProficiencyLevel>(level);
  const [cReadingTitle, setCReadingTitle] = useState('');
  const [cPassage, setCPassage] = useState('');
  const [cQuestion, setCQuestion] = useState('');
  const [cSpeaking, setCSpeaking] = useState('');

  const ui = ACCENT_UI[accent];

  const handlePrint = () => {
    soundService.playSuccess();
    if (selectedUpload) {
      const win = window.open(selectedUpload.dataUrl, '_blank');
      if (win) setTimeout(() => win.print(), 400);
      return;
    }
    openPrintableModuleWindow({
      module: selectedModule,
      branding: courseBranding,
      teacherName: activeTeacher?.name || 'Pengajar',
      className: currentClass?.name || 'Kelas Bahasa Inggris',
      accent,
      includeAnswerKey
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      soundService.playBuzzer();
      addToast({
        type: 'info',
        title: 'Ukuran File Terlalu Besar',
        message: 'Maksimal 2 MB per file LKPD/modul agar tersimpan lancar di browser.'
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUpFileMeta({
          fileName: file.name,
          mimeType: file.type || 'application/octet-stream',
          fileSize: file.size,
          dataUrl: reader.result
        });
        if (!upTitle.trim()) {
          setUpTitle(file.name.replace(/\.[^/.]+$/, ''));
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!upFileMeta) {
      soundService.playBuzzer();
      return;
    }
    const newItem: UploadedLkpd = {
      id: `lkpd-${Date.now()}`,
      title: upTitle.trim() || upFileMeta.fileName,
      level: upLevel,
      notes: upNotes.trim() || 'LKPD / Modul unggahan pengajar.',
      fileName: upFileMeta.fileName,
      mimeType: upFileMeta.mimeType,
      fileSize: upFileMeta.fileSize,
      dataUrl: upFileMeta.dataUrl,
      uploadedBy: activeTeacher?.name || 'Pengajar',
      uploadedAt: new Date().toLocaleDateString('id-ID')
    };

    const ok = storageService.saveUploadedLkpdFile(newItem);
    if (!ok) {
      addToast({
        type: 'info',
        title: 'Penyimpanan Penuh',
        message: 'Hapus beberapa file lama atau gunakan file dengan ukuran lebih kecil.'
      });
      return;
    }

    soundService.playSuccess();
    setUploadedFiles(storageService.getUploadedLkpdFiles());
    setSelectedUpload(newItem);
    setShowCreateModal(false);
    setUpTitle('');
    setUpNotes('');
    setUpFileMeta(null);
    addToast({
      type: 'success',
      title: 'LKPD / Modul Berhasil Diupload!',
      message: `"${newItem.title}" siap dilihat, didownload, dan dicetak.`
    });
  };

  const handleSaveCustomBuilder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cTitle.trim()) return;
    soundService.playSuccess();

    const newMod: PrintableModule = {
      id: `mod-custom-${Date.now()}`,
      code: `GURU-${customModules.length + 1}`,
      title: cTitle.trim(),
      subtitle: cSubtitle.trim() || 'Modul LKPD buatan pengajar.',
      level: cLevel,
      estimatedMinutes: 60,
      objectives: [
        'Memahami kosakata dan teks bacaan sesuai topik kelas.',
        'Mempraktikkan speaking & diskusi berpasangan secara aktif.'
      ],
      warmUpQuestions: [
        `What do you already know about "${cTitle.trim()}"?`
      ],
      vocabulary: [
        { term: 'Key Concept', partOfSpeech: 'noun', meaning: 'Konsep utama', example: `We are discussing ${cTitle.trim()} today.` },
        { term: 'Collaborate', partOfSpeech: 'verb', meaning: 'Bekerja sama', example: 'Please collaborate with your partner.' }
      ],
      readingTitle: cReadingTitle.trim() || cTitle.trim(),
      readingPassage: cPassage.trim() || `Today’s lesson focuses on ${cTitle.trim()}. Read carefully and discuss the main ideas with your partner.`,
      comprehensionQuestions: [
        cQuestion.trim() || `What is the main idea of "${cTitle.trim()}"?`
      ],
      speakingTask: {
        title: 'Speaking & LKPD Practice',
        instructions: cSpeaking.trim() || 'Diskusikan topik di atas bersama pasangan selama 2 menit.',
        usefulPhrases: ['In my opinion...', 'For example...', 'I agree because...'],
        partnerPrompts: ['Ask one follow-up question to your partner.']
      },
      miniQuiz: [
        {
          question: `Which statement best fits today's topic "${cTitle.trim()}"?`,
          options: ['Practice consistently in class', 'Skip speaking practice', 'Never ask questions', 'Stay silent'],
          answerIndex: 0
        }
      ]
    };

    storageService.saveCustomPrintableModule(newMod);
    setCustomModules(storageService.getCustomPrintableModules());
    setSelectedUpload(null);
    setSelectedModule(newMod);
    setShowCreateModal(false);
    setCTitle('');
    setCSubtitle('');
    setCReadingTitle('');
    setCPassage('');
    setCQuestion('');
    setCSpeaking('');
    addToast({
      type: 'success',
      title: 'Modul LKPD Modern Dibuat!',
      message: `"${newMod.title}" siap dicetak dalam format A4.`
    });
  };

  const handleDeleteUpload = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    soundService.playClick();
    storageService.deleteUploadedLkpdFile(id);
    const updated = storageService.getUploadedLkpdFiles();
    setUploadedFiles(updated);
    if (selectedUpload?.id === id) {
      setSelectedUpload(null);
    }
  };

  const handleDeleteCustomMod = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    soundService.playClick();
    storageService.deleteCustomPrintableModule(id);
    const updated = storageService.getCustomPrintableModules();
    setCustomModules(updated);
    if (selectedModule.id === id) {
      setSelectedModule(PRINTABLE_MODULES[0]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fadeIn">
      {/* Pastel Header */}
      <div className="rounded-3xl bg-gradient-to-r from-sky-50 via-indigo-50 to-rose-50 border border-indigo-200/80 p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-indigo-200 text-indigo-700 text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Student Workbook &amp; LKPD Studio • A4 Ready</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            Modul Cetak &amp; Upload LKPD Guru (Siap Print PDF)
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
            Gunakan modul siap cetak atau upload file LKPD/modul dari guru sendiri (PDF, Word, Gambar) agar seluruh kelas rapi dalam 1 tempat.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              soundService.playClick();
              setShowCreateModal(true);
            }}
            className="px-4 py-3 rounded-2xl bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs sm:text-sm font-black shadow-xs transition-all flex items-center gap-2 active:scale-95"
          >
            <Upload className="w-4 h-4" />
            <span>Upload / Buat LKPD Guru</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-black shadow-md transition-all flex items-center gap-2 active:scale-95"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Simpan PDF</span>
          </button>
        </div>
      </div>

      {/* Main Split: Left Selector + Controls | Right Live Preview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT: Module & LKPD Selector */}
        <div className="xl:col-span-4 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                1. Pilih Modul / LKPD
              </span>
              <button
                type="button"
                onClick={() => {
                  soundService.playClick();
                  setShowCreateModal(true);
                }}
                className="text-[11px] font-extrabold text-blue-600 hover:underline flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Tambah
              </button>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              {(['all', 'beginner', 'intermediate', 'advanced'] as const).map(lvl => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => {
                    soundService.playClick();
                    setFilterLevel(lvl);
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

            {/* Uploaded Teacher Files Section */}
            {filteredUploads.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <div className="text-[10px] font-black uppercase tracking-wider text-emerald-700">
                  File LKPD / Modul Upload Guru ({filteredUploads.length})
                </div>
                {filteredUploads.map(file => {
                  const isSel = selectedUpload?.id === file.id;
                  return (
                    <div
                      key={file.id}
                      onClick={() => {
                        soundService.playClick();
                        setSelectedUpload(file);
                      }}
                      className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-start justify-between gap-2 ${
                        isSel
                          ? 'border-emerald-600 bg-emerald-50/70'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 inline-block mb-1">
                          UPLOAD GURU • {file.level}
                        </span>
                        <div className="font-extrabold text-xs text-slate-900 truncate">{file.title}</div>
                        <div className="text-[10px] text-slate-500 truncate">
                          {file.fileName} ({Math.round(file.fileSize / 1024)} KB)
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => handleDeleteUpload(file.id, e)}
                        className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                        title="Hapus file"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Built-in & Custom Modern Modules */}
            <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1 pt-1">
              {filteredModules.map(mod => {
                const isSelected = !selectedUpload && mod.id === selectedModule.id;
                const isCustom = mod.id.startsWith('mod-custom-');
                return (
                  <div
                    key={mod.id}
                    onClick={() => {
                      soundService.playClick();
                      setSelectedUpload(null);
                      setSelectedModule(mod);
                    }}
                    className={`w-full p-3 rounded-xl border-2 cursor-pointer text-left transition-all space-y-1 ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 shadow-2xs'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                        isCustom ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {isCustom ? 'CUSTOM GURU' : mod.code} • {mod.level}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {mod.estimatedMinutes}m
                        </span>
                        {isCustom && (
                          <button
                            type="button"
                            onClick={(e) => handleDeleteCustomMod(mod.id, e)}
                            className="p-0.5 rounded text-slate-400 hover:text-rose-600"
                            title="Hapus modul"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="font-extrabold text-xs text-slate-900">{mod.title}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Print Theme & Options */}
          {!selectedUpload && (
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
          )}
        </div>

        {/* RIGHT: Live Preview (Uploaded File OR Modern A4 Sheet) */}
        <div className="xl:col-span-8">
          {selectedUpload ? (
            <div className="bg-white rounded-3xl border border-slate-200 shadow-lg p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase">
                    LKPD Upload Guru • {selectedUpload.level}
                  </span>
                  <h2 className="text-lg font-black text-slate-900 mt-1">{selectedUpload.title}</h2>
                  <p className="text-xs text-slate-500">
                    {selectedUpload.fileName} • Diunggah oleh {selectedUpload.uploadedBy} ({selectedUpload.uploadedAt})
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={selectedUpload.dataUrl}
                    download={selectedUpload.fileName}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Buka &amp; Print</span>
                  </button>
                </div>
              </div>

              {selectedUpload.notes && (
                <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <strong>Catatan Pengajar:</strong> {selectedUpload.notes}
                </p>
              )}

              {selectedUpload.mimeType.startsWith('image/') ? (
                <img
                  src={selectedUpload.dataUrl}
                  alt={selectedUpload.title}
                  className="w-full max-h-[680px] object-contain rounded-2xl border border-slate-200 bg-slate-50"
                />
              ) : selectedUpload.mimeType === 'application/pdf' ? (
                <iframe
                  src={selectedUpload.dataUrl}
                  title={selectedUpload.title}
                  className="w-full h-[640px] rounded-2xl border border-slate-200"
                />
              ) : (
                <div className="p-10 text-center rounded-2xl bg-slate-50 border border-dashed border-slate-300 space-y-2">
                  <FileText className="w-10 h-10 text-blue-600 mx-auto" />
                  <div className="font-extrabold text-sm text-slate-900">{selectedUpload.fileName}</div>
                  <p className="text-xs text-slate-500">
                    File dokumen siap di-download atau dibuka untuk dibagikan ke mahasiswa.
                  </p>
                </div>
              )}
            </div>
          ) : (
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
          )}
        </div>
      </div>

      {/* Upload / Create Custom LKPD Modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setShowCreateModal(false)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-modalPop my-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-sky-50 to-indigo-50 border-b border-indigo-200 px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="font-black text-base text-slate-900">Upload / Buat LKPD Guru</h3>
                <p className="text-[11px] text-slate-600">Unggah file PDF/Word/Gambar sendiri atau buat modul cetak baru.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="p-1.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100">
                <button
                  type="button"
                  onClick={() => setModalTab('upload')}
                  className={`py-2 rounded-lg text-xs font-extrabold transition-all ${
                    modalTab === 'upload' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  Upload File (PDF / Doc / Img)
                </button>
                <button
                  type="button"
                  onClick={() => setModalTab('builder')}
                  className={`py-2 rounded-lg text-xs font-extrabold transition-all ${
                    modalTab === 'builder' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  Buat Desain Modern
                </button>
              </div>

              {modalTab === 'upload' ? (
                <form onSubmit={handleSaveUpload} className="space-y-3.5">
                  <label className="block border-2 border-dashed border-blue-300 bg-blue-50/40 hover:bg-blue-50 rounded-2xl p-5 text-center cursor-pointer transition-colors">
                    <FileUp className="w-7 h-7 text-blue-600 mx-auto mb-1.5" />
                    <div className="text-xs font-extrabold text-slate-800">
                      {upFileMeta ? upFileMeta.fileName : 'Klik untuk pilih file LKPD / Modul (Max 2 MB)'}
                    </div>
                    <div className="text-[10px] text-slate-500 mt-0.5">
                      Mendukung PDF, DOCX, DOC, TXT, PNG, JPG
                    </div>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,.txt,.md,image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Judul LKPD / Modul</label>
                      <input
                        type="text"
                        required
                        value={upTitle}
                        onChange={(e) => setUpTitle(e.target.value)}
                        placeholder="Misal: LKPD Pertemuan 5"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Level Tier</label>
                      <select
                        value={upLevel}
                        onChange={(e) => setUpLevel(e.target.value as ProficiencyLevel)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-semibold"
                      >
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Catatan Pengajar (Opsional)</label>
                    <input
                      type="text"
                      value={upNotes}
                      onChange={(e) => setUpNotes(e.target.value)}
                      placeholder="Instruksi singkat untuk kelas..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={!upFileMeta}
                    className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black disabled:opacity-50"
                  >
                    Simpan &amp; Tampilkan File LKPD
                  </button>
                </form>
              ) : (
                <form onSubmit={handleSaveCustomBuilder} className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Judul Modul</label>
                      <input
                        type="text"
                        required
                        value={cTitle}
                        onChange={(e) => setCTitle(e.target.value)}
                        placeholder="Misal: Public Speaking Basics"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Level Tier</label>
                      <select
                        value={cLevel}
                        onChange={(e) => setCLevel(e.target.value as ProficiencyLevel)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-semibold"
                      >
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Subjudul / Deskripsi Singkat</label>
                    <input
                      type="text"
                      value={cSubtitle}
                      onChange={(e) => setCSubtitle(e.target.value)}
                      placeholder="Tujuan belajar modul ini..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Teks Bacaan / Materi LKPD</label>
                    <textarea
                      rows={3}
                      value={cPassage}
                      onChange={(e) => setCPassage(e.target.value)}
                      placeholder="Tempel paragraf bacaan atau materi bahasa Inggris di sini..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Pertanyaan Pemahaman</label>
                      <input
                        type="text"
                        value={cQuestion}
                        onChange={(e) => setCQuestion(e.target.value)}
                        placeholder="What is the main idea?"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Tugas Speaking / Diskusi</label>
                      <input
                        type="text"
                        value={cSpeaking}
                        onChange={(e) => setCSpeaking(e.target.value)}
                        placeholder="Discuss with your partner..."
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black"
                  >
                    Simpan Modul Desain Modern
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
