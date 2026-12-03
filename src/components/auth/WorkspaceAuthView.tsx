import React, { useState } from 'react';
import {
  GraduationCap,
  Mail,
  Lock,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  KeyRound,
  Sparkles,
  CheckCircle2,
  X,
  Building2
} from 'lucide-react';
import { soundService } from '../../services/soundService';
import { storageService } from '../../services/storageService';
import { UserProfile } from '../../types';

export interface DemoTeacherProfile {
  id: string;
  name: string;
  roleTitle: string;
  avatarEmoji: string;
  colorClass: string;
  defaultPin: string;
}

export const COURSE_STARTER_TEACHERS: DemoTeacherProfile[] = [
  {
    id: 'teacher-miss-sarah',
    name: 'Miss Sarah',
    roleTitle: 'Speaking & Pronunciation',
    avatarEmoji: '👩‍🏫',
    colorClass: 'from-blue-500 to-indigo-600',
    defaultPin: '1234'
  },
  {
    id: 'teacher-miss-clara',
    name: 'Miss Clara',
    roleTitle: 'Reading & Storytelling',
    avatarEmoji: '📖',
    colorClass: 'from-emerald-500 to-teal-600',
    defaultPin: '1234'
  },
  {
    id: 'teacher-miss-nadia',
    name: 'Miss Nadia',
    roleTitle: 'Grammar & Writing',
    avatarEmoji: '✍️',
    colorClass: 'from-violet-500 to-purple-600',
    defaultPin: '1234'
  },
  {
    id: 'teacher-mr-daniel',
    name: 'Mr. Daniel',
    roleTitle: 'Debate & Arena Duel',
    avatarEmoji: '🎙️',
    colorClass: 'from-amber-500 to-orange-600',
    defaultPin: '1234'
  },
  {
    id: 'teacher-miss-bella',
    name: 'Miss Bella',
    roleTitle: 'Kids & English Quest',
    avatarEmoji: '🎲',
    colorClass: 'from-rose-500 to-pink-600',
    defaultPin: '1234'
  }
];

interface WorkspaceAuthViewProps {
  initialStep?: 'login' | 'profiles';
  onBackToLanding: () => void;
  onAuthenticated: (teacherId: string, teacherName: string) => void;
}

const DEMO_EMAIL = 'admin@brightenglish.id';
const DEMO_PASSWORD = 'demo1234';

export const WorkspaceAuthView: React.FC<WorkspaceAuthViewProps> = ({
  initialStep = 'login',
  onBackToLanding,
  onAuthenticated
}) => {
  const [step, setStep] = useState<'login' | 'profiles'>(initialStep);
  const [email, setEmail] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [loginError, setLoginError] = useState('');

  // Selected profile for PIN prompt
  const [selectedProfile, setSelectedProfile] = useState<DemoTeacherProfile | null>(null);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundService.playClick();

    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = password.trim();

    if (!cleanEmail.includes('@') || cleanPass.length < 4) {
      soundService.playBuzzer();
      setLoginError('Masukkan email yang valid dan password minimal 4 karakter (atau gunakan akun demo di atas).');
      return;
    }

    setLoginError('');
    try {
      localStorage.setItem('esa_course_logged_in', 'true');
      localStorage.setItem('esa_course_email', cleanEmail);
    } catch {}

    // Seed the 5 Course Starter teachers into storage if not already present
    const existing = storageService.getTeachers();
    const hasStarterProfiles = COURSE_STARTER_TEACHERS.some(dt =>
      existing.some(t => t.id === dt.id)
    );
    if (!hasStarterProfiles) {
      const seededTeachers: UserProfile[] = COURSE_STARTER_TEACHERS.map((dt, idx) => ({
        ...existing[0],
        id: dt.id,
        name: dt.name,
        username: dt.name.toLowerCase().replace(/[^a-z0-9]/g, '_'),
        schoolName: 'Bright English Course (Course Starter)',
        subject: dt.roleTitle,
        bio: `Pengajar aktif ${dt.roleTitle} di Bright English Course.`,
        xp: 120 + idx * 40,
        lastActiveDate: new Date().toISOString().split('T')[0]
      }));
      storageService.saveTeachers(seededTeachers);
      storageService.setActiveTeacherId(seededTeachers[0].id);
    }

    soundService.playSuccess();
    setStep('profiles');
  };

  const handleOpenPinModal = (profile: DemoTeacherProfile) => {
    soundService.playClick();
    setSelectedProfile(profile);
    setPinInput('');
    setPinError('');
  };

  const handleVerifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProfile) return;

    if (pinInput.trim() !== selectedProfile.defaultPin) {
      soundService.playBuzzer();
      setPinError(`PIN salah. Untuk Demo Workspace, gunakan PIN default: ${selectedProfile.defaultPin}`);
      return;
    }

    soundService.playSuccess();
    try {
      localStorage.setItem('esa_pin_verified', 'true');
    } catch {}
    onAuthenticated(selectedProfile.id, selectedProfile.name);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex flex-col justify-between p-4 sm:p-6">
      {/* Top Bar */}
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            soundService.playClick();
            if (step === 'profiles') {
              setStep('login');
            } else {
              onBackToLanding();
            }
          }}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{step === 'profiles' ? 'Ganti Akun Course' : 'Kembali ke Web Profil'}</span>
        </button>

        <div className="flex items-center gap-2 text-white">
          <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center">
            <GraduationCap className="w-4 h-4" />
          </div>
          <span className="font-black text-sm hidden sm:inline">English Speaking Arena</span>
        </div>
      </div>

      {/* Main Auth Card */}
      <div className="max-w-4xl w-full mx-auto my-8">
        {step === 'login' ? (
          <div className="max-w-md mx-auto bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-modalPop">
            <div className="bg-slate-900 text-white px-6 py-5 space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-black uppercase tracking-wider">
                <Sparkles className="w-3 h-3" />
                <span>Demo Course Workspace</span>
              </div>
              <h1 className="text-xl font-black">Login Akun Lembaga Course</h1>
              <p className="text-xs text-slate-300">
                Masuk dengan akun Course untuk memilih profil pengajar (5 Guru — Paket Course Starter).
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="p-6 space-y-4">
              {/* Dummy Account Info Box */}
              <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black text-blue-900 uppercase tracking-wider">
                    Data Login Demo (Dummy)
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      soundService.playClick();
                      setEmail(DEMO_EMAIL);
                      setPassword(DEMO_PASSWORD);
                      setLoginError('');
                    }}
                    className="text-[11px] font-extrabold text-blue-700 hover:underline"
                  >
                    Isi Otomatis
                  </button>
                </div>
                <div className="text-xs text-blue-900 space-y-0.5 font-mono">
                  <div>Email: <strong>{DEMO_EMAIL}</strong></div>
                  <div>Password: <strong>{DEMO_PASSWORD}</strong></div>
                </div>
              </div>

              {loginError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                  {loginError}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Course</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@brightenglish.id"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan password"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-black shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <span>Masuk & Pilih Profil Pengajar</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6 animate-modalPop">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[11px] font-black uppercase">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Bright English Course • Paket Course Starter (5 Guru)</span>
                </div>
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 mt-1.5">
                  Siapa Pengajar yang Bertugas?
                </h1>
                <p className="text-xs text-slate-500">
                  Pilih salah satu dari 5 profil guru di bawah ini lalu masukkan PIN pengajar.
                </p>
              </div>

              <div className="px-3.5 py-2.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
                <div className="font-black flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-amber-600" />
                  <span>Info Demo Workspace</span>
                </div>
                <div className="text-[11px] mt-0.5">
                  PIN Default semua profil: <strong className="font-mono text-sm">1234</strong>
                </div>
              </div>
            </div>

            {/* 5 Course Starter Teacher Profiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {COURSE_STARTER_TEACHERS.map((profile) => (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => handleOpenPinModal(profile)}
                  className="group p-4 rounded-2xl border-2 border-slate-200 hover:border-blue-500 bg-white hover:bg-blue-50/40 text-center transition-all shadow-xs hover:shadow-lg flex flex-col items-center gap-3 active:scale-95"
                >
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${profile.colorClass} text-white text-3xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}
                  >
                    {profile.avatarEmoji}
                  </div>
                  <div className="space-y-0.5">
                    <div className="font-black text-sm text-slate-900">{profile.name}</div>
                    <div className="text-[11px] text-slate-500 font-semibold leading-tight">
                      {profile.roleTitle}
                    </div>
                  </div>
                  <span className="mt-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 group-hover:bg-blue-600 group-hover:text-white text-slate-700 text-[10px] font-extrabold transition-colors">
                    <Lock className="w-3 h-3" />
                    <span>Input PIN</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Note */}
      <div className="text-center text-[11px] text-slate-400">
        English Speaking Arena • Multi-Teacher Course Starter Demo
      </div>

      {/* PIN Input Modal */}
      {selectedProfile && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProfile(null)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-modalPop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`bg-gradient-to-r ${selectedProfile.colorClass} text-white px-6 py-4 flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <span className="text-2xl">{selectedProfile.avatarEmoji}</span>
                <div>
                  <h3 className="font-black text-base">{selectedProfile.name}</h3>
                  <p className="text-[11px] text-white/85">{selectedProfile.roleTitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProfile(null)}
                className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleVerifyPin} className="p-6 space-y-4">
              <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-1">
                <div className="font-black flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-amber-600" />
                  <span>Keterangan PIN Default (Demo)</span>
                </div>
                <p className="text-[11px] leading-relaxed">
                  Karena ini Demo Workspace, masukkan PIN default <strong className="font-mono text-sm">1234</strong> untuk membuka profil <strong>{selectedProfile.name}</strong>.
                </p>
              </div>

              {pinError && (
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold text-center">
                  {pinError}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 text-center">
                  Masukkan 4-Digit PIN Pengajar
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  autoFocus
                  required
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value.replace(/\D/g, ''));
                    setPinError('');
                  }}
                  placeholder="••••"
                  className="w-full py-3 rounded-2xl border-2 border-slate-300 focus:border-blue-600 focus:outline-none text-center font-mono text-2xl tracking-[0.6em] font-black text-slate-900"
                />
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundService.playClick();
                    setPinInput(selectedProfile.defaultPin);
                    setPinError('');
                  }}
                  className="px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                >
                  Isi PIN Default (1234)
                </button>

                <button
                  type="submit"
                  className="flex-1 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-sm transition-all flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Masuk Workspace</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
