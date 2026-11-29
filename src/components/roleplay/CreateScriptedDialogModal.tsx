import React, { useState } from 'react';
import { ProficiencyLevel, ScriptedRoleplayDialog, ScriptedRoleplayLine } from '../../types';
import { storageService } from '../../services/storageService';
import { soundService } from '../../services/soundService';
import { useArena } from '../../context/ArenaContext';
import { X, MessageSquare, Plus, Trash2, Users } from 'lucide-react';

interface CreateScriptedDialogModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (dialog: ScriptedRoleplayDialog) => void;
}

export const CreateScriptedDialogModal: React.FC<CreateScriptedDialogModalProps> = ({
  isOpen,
  onClose,
  onCreated
}) => {
  const { addToast } = useArena();
  const activeTeacher = storageService.getCurrentUser();

  const [title, setTitle] = useState('');
  const [level, setLevel] = useState<ProficiencyLevel>('beginner');
  const [participantsCount, setParticipantsCount] = useState<2 | 3>(2);
  const [context, setContext] = useState('');
  const [roleA, setRoleA] = useState('Speaker A');
  const [roleB, setRoleB] = useState('Speaker B');
  const [roleC, setRoleC] = useState('Speaker C');
  const [expressionsInput, setExpressionsInput] = useState('');

  const [lines, setLines] = useState<ScriptedRoleplayLine[]>([
    { speaker: 'A', roleName: 'Speaker A', text: '' },
    { speaker: 'B', roleName: 'Speaker B', text: '' }
  ]);

  if (!isOpen) return null;

  const handleAddLine = () => {
    soundService.playPop();
    const lastSpeaker = lines[lines.length - 1]?.speaker || 'A';
    let nextSpeaker: 'A' | 'B' | 'C' = 'A';
    if (participantsCount === 2) {
      nextSpeaker = lastSpeaker === 'A' ? 'B' : 'A';
    } else {
      nextSpeaker = lastSpeaker === 'A' ? 'B' : lastSpeaker === 'B' ? 'C' : 'A';
    }
    const roleMap = { A: roleA || 'Speaker A', B: roleB || 'Speaker B', C: roleC || 'Speaker C' };
    setLines(prev => [...prev, { speaker: nextSpeaker, roleName: roleMap[nextSpeaker], text: '' }]);
  };

  const handleUpdateLine = (idx: number, field: 'speaker' | 'text', value: string) => {
    const roleMap = { A: roleA || 'Speaker A', B: roleB || 'Speaker B', C: roleC || 'Speaker C' };
    setLines(prev =>
      prev.map((l, i) => {
        if (i !== idx) return l;
        if (field === 'speaker') {
          const sp = value as 'A' | 'B' | 'C';
          return { ...l, speaker: sp, roleName: roleMap[sp] };
        }
        return { ...l, text: value };
      })
    );
  };

  const handleRemoveLine = (idx: number) => {
    if (lines.length <= 2) return;
    soundService.playClick();
    setLines(prev => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validLines = lines.filter(l => l.text.trim());
    if (!title.trim() || validLines.length < 2) {
      addToast({
        type: 'info',
        title: 'Form Belum Lengkap',
        message: 'Mohon isi judul dialog dan minimal 2 baris percakapan.'
      });
      return;
    }

    const roles: { speaker: 'A' | 'B' | 'C'; name: string }[] = [
      { speaker: 'A', name: roleA.trim() || 'Speaker A' },
      { speaker: 'B', name: roleB.trim() || 'Speaker B' }
    ];
    if (participantsCount === 3) {
      roles.push({ speaker: 'C', name: roleC.trim() || 'Speaker C' });
    }

    const roleMap = {
      A: roleA.trim() || 'Speaker A',
      B: roleB.trim() || 'Speaker B',
      C: roleC.trim() || 'Speaker C'
    };

    const newDialog: ScriptedRoleplayDialog = {
      id: `srd-custom-${Date.now()}`,
      title: title.trim(),
      level,
      participantsCount,
      context: context.trim() || `Dialog latihan berbicara untuk ${participantsCount} orang siswa.`,
      roles,
      lines: validLines.map(l => ({
        ...l,
        roleName: roleMap[l.speaker]
      })),
      keyExpressions: expressionsInput.split(',').map(s => s.trim()).filter(Boolean),
      isCustom: true,
      teacherId: activeTeacher?.id
    };

    storageService.saveCustomScriptedRoleplay(newDialog);
    soundService.playSuccess();
    addToast({
      type: 'success',
      title: 'Dialog Roleplay Disimpan',
      message: `"${newDialog.title}" siap digunakan untuk latihan berpasangan/bertiga.`
    });

    onCreated(newDialog);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-scaleUp">
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900">Buat Dialog Roleplay (2 atau 3 Orang)</h3>
              <p className="text-xs text-slate-500">Naskah percakapan siap baca untuk latihan di depan kelas.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-6 space-y-1">
              <label className="text-xs font-bold text-slate-700">Judul Dialog *</label>
              <input
                type="text"
                required
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Contoh: Checking Out at Hotel"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="sm:col-span-3 space-y-1">
              <label className="text-xs font-bold text-slate-700">Jumlah Pembicara</label>
              <select
                value={participantsCount}
                onChange={e => setParticipantsCount(Number(e.target.value) as 2 | 3)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white focus:outline-none focus:border-blue-500"
              >
                <option value={2}>Berdua (2 Orang)</option>
                <option value={3}>Bertiga (3 Orang)</option>
              </select>
            </div>

            <div className="sm:col-span-3 space-y-1">
              <label className="text-xs font-bold text-slate-700">Tingkat</label>
              <select
                value={level}
                onChange={e => setLevel(e.target.value as ProficiencyLevel)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white focus:outline-none focus:border-blue-500"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Konteks Situasi Singkat</label>
            <input
              type="text"
              value={context}
              onChange={e => setContext(e.target.value)}
              placeholder="Contoh: Dua orang teman bertemu tidak sengaja di stasiun kereta..."
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Roles */}
          <div className={`grid grid-cols-1 ${participantsCount === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} gap-3`}>
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-sky-700">Nama Peran A</label>
              <input
                type="text"
                value={roleA}
                onChange={e => setRoleA(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-sky-200 bg-sky-50/40 text-xs font-semibold"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-indigo-700">Nama Peran B</label>
              <input
                type="text"
                value={roleB}
                onChange={e => setRoleB(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50/40 text-xs font-semibold"
              />
            </div>
            {participantsCount === 3 && (
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-emerald-700">Nama Peran C</label>
                <input
                  type="text"
                  value={roleC}
                  onChange={e => setRoleC(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50/40 text-xs font-semibold"
                />
              </div>
            )}
          </div>

          {/* Script Lines */}
          <div className="space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-blue-600" />
                Naskah Dialog ({lines.length} Baris)
              </label>
              <button
                type="button"
                onClick={handleAddLine}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Baris</span>
              </button>
            </div>

            <div className="space-y-2">
              {lines.map((line, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <select
                    value={line.speaker}
                    onChange={e => handleUpdateLine(idx, 'speaker', e.target.value)}
                    className="px-2.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-800"
                  >
                    <option value="A">A</option>
                    <option value="B">B</option>
                    {participantsCount === 3 && <option value="C">C</option>}
                  </select>
                  <input
                    type="text"
                    value={line.text}
                    onChange={e => handleUpdateLine(idx, 'text', e.target.value)}
                    placeholder={`Kalimat untuk Speaker ${line.speaker}...`}
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:border-blue-500"
                  />
                  {lines.length > 2 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveLine(idx)}
                      className="p-2 text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700">Ekspresi Kunci (Pisahkan koma, opsional)</label>
            <input
              type="text"
              value={expressionsInput}
              onChange={e => setExpressionsInput(e.target.value)}
              placeholder="Contoh: Long time no see!, How have you been?, Let us grab coffee"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-md flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Simpan Dialog Roleplay</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
