import React, { useState } from 'react';
import {
  GraduationCap,
  Sparkles,
  ArrowRight,
  Users,
  BookOpen,
  Gamepad2,
  Trophy,
  MessageSquare,
  Dices,
  Volume2,
  Monitor,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Printer
} from 'lucide-react';
import { soundService } from '../../services/soundService';

interface LandingPageProps {
  onEnterApp: () => void;
}

const MODULES = [
  {
    icon: MessageSquare,
    color: 'bg-blue-50 text-blue-600 border-blue-200',
    title: 'Bank Speaking Cards & Sesi',
    desc: 'Ratusan prompt percakapan terstruktur per level (Beginner–Advanced) yang bisa dirangkai jadi alur mengajar.'
  },
  {
    icon: BookOpen,
    color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    title: 'Running Reading & Ekspresi',
    desc: 'Teleprompter bacaan dengan pengatur kecepatan + Spin Wheel Ekspresi agar murid berlatih intonasi nyata.'
  },
  {
    icon: Users,
    color: 'bg-violet-50 text-violet-600 border-violet-200',
    title: 'Roleplay Misi Bahasa',
    desc: 'Skenario impromptu 1 menit dan dialog 2–3 orang untuk melatih respons spontan siswa di depan kelas.'
  },
  {
    icon: Trophy,
    color: 'bg-amber-50 text-amber-600 border-amber-200',
    title: 'Panggung Duel & Turnamen',
    desc: 'Timer duel 2 siswa secara bergantian di panggung kelas lengkap dengan topik adu argumen otomatis.'
  },
  {
    icon: Gamepad2,
    color: 'bg-rose-50 text-rose-600 border-rose-200',
    title: '7 Studio Games + Jeopardy!',
    desc: 'Taboo, Yes-And, Teknik 4/3/2, Speed Talking, Shadowing, Visual Storytelling, Tongue Twister, dan Jeopardy Quiz Show.'
  },
  {
    icon: Dices,
    color: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    title: 'English Quest (Ular Tangga 1–30)',
    desc: 'Board game interaktif dengan 4 kartu tantangan, dadu 3D, timer soal otomatis, dan preview soal pengajar.'
  },
  {
    icon: Printer,
    color: 'bg-cyan-50 text-cyan-600 border-cyan-200',
    title: 'Modul Cetak & Upload LKPD',
    desc: 'Workbook modern siap cetak A4 untuk mahasiswa/siswa, plus upload file LKPD PDF/Word/Gambar dari guru sendiri.'
  },
  {
    icon: Volume2,
    color: 'bg-teal-50 text-teal-600 border-teal-200',
    title: 'Roster Nilai, AI & Suara US/UK',
    desc: 'Catat progres siswa, cetak raport PDF, gunakan Asisten AI Guru, dan pilih aksen suara American (US) atau British (UK).'
  }
];

const FAQS = [
  {
    q: 'Apakah platform ini gratis digunakan?',
    a: 'Ya! English Speaking Arena sepenuhnya gratis untuk digunakan oleh guru, tutor, dosen, mahasiswa, maupun lembaga kursus.'
  },
  {
    q: 'Apakah perlu install aplikasi di laptop atau tablet?',
    a: 'Tidak perlu. Aplikasi berjalan langsung di browser (Chrome, Edge, Safari) baik di laptop, PC proyektor kelas, maupun tablet.'
  },
  {
    q: 'Apakah cocok untuk kelas offline maupun kelas online (Zoom/Meet)?',
    a: 'Sangat cocok. Untuk kelas tatap muka tinggal tampilkan di proyektor/TV kelas dengan Mode Layar Penuh; untuk kelas online tinggal Share Screen.'
  },
  {
    q: 'Bisakah guru menambahkan soal, kartu, atau LKPD sendiri?',
    a: 'Bisa! Guru dapat menambahkan kartu Speaking, Taboo, Roleplay, soal lewat Asisten AI Guru, maupun mengunggah file LKPD/modul sendiri.'
  }
];

export const LandingPage: React.FC<LandingPageProps> = ({ onEnterApp }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const scrollToSection = (id: string) => {
    soundService.playClick();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-600 selection:text-white">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="font-black text-sm sm:text-base tracking-tight text-slate-900 block leading-none">
                English Speaking Arena
              </span>
              <span className="text-[11px] text-slate-500 font-medium hidden sm:block mt-0.5">
                Platform Mengajar Percakapan, Membaca &amp; Game Kelas
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-slate-600">
            <button type="button" onClick={() => scrollToSection('fitur')} className="hover:text-blue-600 transition-colors">
              Fitur Lengkap
            </button>
            <button type="button" onClick={() => scrollToSection('cara-kerja')} className="hover:text-blue-600 transition-colors">
              Cara Pakai
            </button>
            <button type="button" onClick={() => scrollToSection('faq')} className="hover:text-blue-600 transition-colors">
              FAQ
            </button>
          </nav>

          <button
            type="button"
            onClick={() => {
              soundService.playClick();
              onEnterApp();
            }}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-sm transition-all flex items-center gap-1.5"
          >
            <span>Masuk Workspace</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Hero Section (Soft Pastel Theme) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-indigo-50 to-amber-50 border-b border-blue-200/70 text-slate-900 py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-blue-200 text-xs font-extrabold text-blue-700 shadow-2xs">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>100% Gratis untuk Pengajar, Mahasiswa &amp; Kelas Bahasa Inggris • Tanpa Install</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto text-slate-900">
            Ubah Kelas Bahasa Inggris Jadi{' '}
            <span className="text-blue-600">Lebih Hidup, Seru &amp; Interaktif</span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Satu platform gratis berisi Bank Speaking Cards, Teleprompter Reading, Roleplay, Jeopardy Quiz Show, 7 Games Interaktif, Modul Cetak A4, hingga{' '}
            <strong className="text-slate-900">English Quest Ular Tangga 1–30</strong>.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                soundService.playClick();
                onEnterApp();
              }}
              className="px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-lg transition-all flex items-center gap-2 active:scale-95"
            >
              <span>Mulai Mengajar Gratis</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('fitur')}
              className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-extrabold text-sm transition-all"
            >
              Lihat Semua Fitur
            </button>
          </div>

          {/* Highlight Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-8 max-w-4xl mx-auto text-left">
            {[
              { label: '10+ Modul Mengajar', sub: 'Siap pakai di kelas' },
              { label: 'Multi-Guru & Kelas', sub: 'Mudah ganti pengajar' },
              { label: 'Aksen US & UK', sub: 'Native TTS otomatis' },
              { label: 'Gratis & Tanpa Install', sub: 'Buka langsung di browser' }
            ].map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-white/85 border border-blue-200/70 shadow-2xs">
                <div className="text-xs sm:text-sm font-black text-slate-900">{item.label}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section id="fitur" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
          <span className="text-xs font-black uppercase tracking-wider text-blue-600">
            Semua Alat Mengajar dalam 1 Platform
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Dirancang Khusus Agar Murid Aktif Berbicara
          </h2>
          <p className="text-sm text-slate-600">
            Pengajar tidak perlu lagi membuat slide game manual setiap minggu. Tinggal pilih modul, atur level, dan mulai kelas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {MODULES.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-all space-y-3"
              >
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${mod.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-sm text-slate-900">{mod.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{mod.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section id="cara-kerja" className="py-16 bg-white border-y border-slate-200 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
            <span className="text-xs font-black uppercase tracking-wider text-blue-600">
              Alur Penggunaan
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Siap Dipakai di Kelas dalam 3 Langkah Mudah
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                icon: Users,
                title: 'Masuk & Pilih Profil Pengajar',
                desc: 'Login ke workspace kelas dan pilih profil guru aktif untuk mengelola kelas serta materi masing-masing.'
              },
              {
                step: '02',
                icon: ShieldCheck,
                title: 'Atur Kelas, Level & Materi',
                desc: 'Pilih tier Beginner, Intermediate, atau Advanced, tambahkan daftar murid, atau unggah LKPD sendiri.'
              },
              {
                step: '03',
                icon: Monitor,
                title: 'Jalankan di Kelas Offline / Online',
                desc: 'Hubungkan ke proyektor, buka di tablet, atau share screen saat kelas Zoom — lengkap dengan suara dan poin live.'
              }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-blue-600/30 font-mono">{item.step}</span>
                    <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-black text-base text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 bg-slate-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center space-y-2 mb-10">
            <span className="text-xs font-black uppercase tracking-wider text-blue-600">FAQ</span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Pertanyaan Umum</h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => {
                      soundService.playClick();
                      setOpenFaq(isOpen ? null : idx);
                    }}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-extrabold text-sm text-slate-900 hover:bg-slate-50 transition-colors"
                  >
                    <span>{item.q}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-blue-600 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 text-slate-600 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-2 text-slate-900 font-black text-base">
              <GraduationCap className="w-5 h-5 text-blue-600" />
              <span>English Speaking Arena</span>
            </div>
            <p className="text-xs text-slate-500">
              Platform Mengajar Percakapan, Membaca &amp; Game Interaktif — Gratis untuk Pengajar &amp; Pelajar.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              soundService.playClick();
              onEnterApp();
            }}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold transition-colors"
          >
            Masuk Workspace Gratis
          </button>
        </div>
      </footer>
    </div>
  );
};
