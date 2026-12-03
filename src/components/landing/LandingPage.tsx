import React, { useState } from 'react';
import {
  GraduationCap,
  Sparkles,
  CheckCircle2,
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
  X,
  Building2,
  CreditCard,
  Copy,
  Check
} from 'lucide-react';
import { soundService } from '../../services/soundService';

export interface SubscriptionPlan {
  id: 'solo' | 'course-starter' | 'course-pro';
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  maxTeachers: string;
  maxClasses: string;
  popular?: boolean;
  features: string[];
}

export interface ActiveSubscriptionInfo {
  planId: SubscriptionPlan['id'];
  planName: string;
  billingCycle: 'monthly' | 'yearly';
  courseName: string;
  ownerName: string;
  whatsapp: string;
  price: number;
  activatedAt: string;
  status: 'trial' | 'pending-payment';
}

interface LandingPageProps {
  onEnterApp: (subscription?: ActiveSubscriptionInfo) => void;
}

const PLANS: SubscriptionPlan[] = [
  {
    id: 'solo',
    name: 'Solo Tutor',
    tagline: 'Untuk pengajar privat atau tutor lepas yang ingin kelas lebih hidup.',
    monthlyPrice: 49000,
    yearlyPrice: 470000,
    maxTeachers: '1 Akun Guru',
    maxClasses: 'Hingga 2 Kelas',
    features: [
      'Akses seluruh 8 modul belajar & 7 games interaktif',
      'English Quest (Ular Tangga 1–30) + Dadu 3D',
      'Suara Native English US & UK otomatis',
      'Running Reading Teleprompter & Spin Wheel Ekspresi',
      'Mode Layar Penuh untuk proyektor & share-screen'
    ]
  },
  {
    id: 'course-starter',
    name: 'Course Starter',
    tagline: 'Pilihan terbaik untuk lembaga kursus bahasa Inggris berkembang.',
    monthlyPrice: 199000,
    yearlyPrice: 1900000,
    maxTeachers: 'Hingga 5 Akun Guru',
    maxClasses: 'Kelas & Murid Unlimited',
    popular: true,
    features: [
      '1 Lisensi Course untuk hingga 5 pengajar aktif',
      'Kelas, roster murid & pencatatan nilai unlimited',
      'Semua modul: Speaking Cards, Roleplay, Duel & Quest',
      'Custom nama lembaga kursus di workspace',
      'Prioritas bantuan teknis & onboarding via WhatsApp'
    ]
  },
  {
    id: 'course-pro',
    name: 'Course Pro / Cabang',
    tagline: 'Untuk jaringan kursus multi-cabang atau sekolah dengan banyak tutor.',
    monthlyPrice: 449000,
    yearlyPrice: 4300000,
    maxTeachers: 'Hingga 15 Akun Guru',
    maxClasses: 'Multi-Cabang Unlimited',
    features: [
      '1 Lisensi untuk hingga 15 akun guru aktif',
      'Semua fitur Course Starter tanpa batas kelas',
      'Sesi pelatihan & onboarding online untuk tim tutor',
      'Request penyesuaian tema & bank soal kurikulum',
      'Dukungan prioritas khusus admin & owner cabang'
    ]
  }
];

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
    title: '7 Studio Games Interaktif',
    desc: 'Taboo, Yes-And, Teknik 4/3/2, Speed Talking, Shadowing, Visual Storytelling, dan Tongue Twister.'
  },
  {
    icon: Dices,
    color: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    title: 'English Quest (Ular Tangga 1–30)',
    desc: 'Board game interaktif dengan 4 kartu tantangan, dadu 3D, timer soal otomatis, dan preview soal pengajar.'
  },
  {
    icon: Sparkles,
    color: 'bg-cyan-50 text-cyan-600 border-cyan-200',
    title: 'Spin Wheel Undian Kelas',
    desc: 'Roda undian acak untuk memilih giliran siswa, topik dadakan, atau bonus poin kelas dengan efek suara seru.'
  },
  {
    icon: Volume2,
    color: 'bg-teal-50 text-teal-600 border-teal-200',
    title: 'Roster Nilai & Suara US / UK',
    desc: 'Catat progres siswa per kelas dan pilih aksen suara American (US) atau British (UK) untuk latihan listening.'
  }
];

const FAQS = [
  {
    q: 'Apakah perlu install aplikasi di laptop atau tablet?',
    a: 'Tidak perlu. English Speaking Arena berjalan langsung di browser (Chrome, Edge, Safari) baik di laptop, PC proyektor kelas, maupun tablet.'
  },
  {
    q: 'Bagaimana sistem 1 Course untuk banyak guru?',
    a: 'Pemilik atau admin kursus cukup berlangganan 1 paket Course (Starter untuk maks. 5 guru atau Pro untuk maks. 15 guru), lalu seluruh tutor di kursus tersebut bisa memakai platform yang sama untuk kelas masing-masing.'
  },
  {
    q: 'Apakah cocok untuk kelas offline maupun kelas online (Zoom/Meet)?',
    a: 'Sangat cocok. Untuk kelas tatap muka tinggal tampilkan di proyektor/TV kelas dengan Mode Layar Penuh; untuk kelas online tinggal Share Screen.'
  },
  {
    q: 'Bisakah mencoba dulu sebelum berlangganan?',
    a: 'Bisa! Klik tombol "Coba Demo Gratis" untuk langsung mencoba seluruh modul, game, dan papan English Quest sebelum memilih paket.'
  }
];

const formatRupiah = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(value);

export const LandingPage: React.FC<LandingPageProps> = ({ onEnterApp }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Checkout / License Activation Modal State
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);
  const [courseName, setCourseName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [checkoutStep, setCheckoutStep] = useState<'form' | 'confirmed'>('form');
  const [confirmedOrder, setConfirmedOrder] = useState<ActiveSubscriptionInfo | null>(null);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const handleOpenPlan = (plan: SubscriptionPlan) => {
    soundService.playClick();
    setSelectedPlan(plan);
    setCheckoutStep('form');
    setConfirmedOrder(null);
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;
    soundService.playSuccess();

    const price = billingCycle === 'monthly' ? selectedPlan.monthlyPrice : selectedPlan.yearlyPrice;
    const order: ActiveSubscriptionInfo = {
      planId: selectedPlan.id,
      planName: selectedPlan.name,
      billingCycle,
      courseName: courseName.trim() || 'Kursus Bahasa Inggris',
      ownerName: ownerName.trim() || 'Admin Course',
      whatsapp: whatsapp.trim() || '-',
      price,
      activatedAt: new Date().toISOString(),
      status: 'pending-payment'
    };

    try {
      localStorage.setItem('esa_subscription_info', JSON.stringify(order));
    } catch {}

    setConfirmedOrder(order);
    setCheckoutStep('confirmed');
  };

  const orderSummaryText = confirmedOrder
    ? `Halo Admin English Speaking Arena, saya ingin aktivasi paket:\n• Paket: ${confirmedOrder.planName} (${confirmedOrder.billingCycle === 'monthly' ? 'Bulanan' : 'Tahunan'})\n• Nama Course/Pengajar: ${confirmedOrder.courseName}\n• Nama PIC: ${confirmedOrder.ownerName}\n• No. WhatsApp: ${confirmedOrder.whatsapp}\n• Total: ${formatRupiah(confirmedOrder.price)}`
    : '';

  const handleCopyOrder = async () => {
    soundService.playClick();
    try {
      await navigator.clipboard.writeText(orderSummaryText);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2000);
    } catch {}
  };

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
                Interactive Classroom Toolkit untuk Course & Tutor
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-slate-600">
            <button type="button" onClick={() => scrollToSection('fitur')} className="hover:text-blue-600 transition-colors">
              Fitur Lengkap
            </button>
            <button type="button" onClick={() => scrollToSection('cara-kerja')} className="hover:text-blue-600 transition-colors">
              Cara Kerja
            </button>
            <button type="button" onClick={() => scrollToSection('harga')} className="hover:text-blue-600 transition-colors">
              Harga Langganan
            </button>
            <button type="button" onClick={() => scrollToSection('faq')} className="hover:text-blue-600 transition-colors">
              FAQ
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                soundService.playClick();
                onEnterApp();
              }}
              className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-extrabold transition-all"
            >
              Masuk Workspace
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('harga')}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-sm transition-all flex items-center gap-1.5"
            >
              <span>Mulai Berlangganan</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-blue-950 to-slate-900 text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-extrabold text-amber-300">
            <Sparkles className="w-4 h-4" />
            <span>1 Lisensi Course untuk Banyak Guru • Tanpa Install Aplikasi</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto">
            Platform Mengajar Bahasa Inggris{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-blue-300 to-amber-300">
              Paling Interaktif
            </span>{' '}
            untuk Lembaga Kursus & Tutor
          </h1>

          <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Hadirkan kelas Speaking, Reading, Roleplay, Duel Argumen, 7 Games Interaktif, hingga{' '}
            <strong className="text-white">English Quest Ular Tangga 1–30</strong> dalam satu layar yang rapi dan siap pakai.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                soundService.playClick();
                onEnterApp();
              }}
              className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm shadow-xl transition-all flex items-center gap-2 active:scale-95"
            >
              <span>Coba Demo Gratis Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('harga')}
              className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-extrabold text-sm transition-all"
            >
              Lihat Harga Paket Course
            </button>
          </div>

          {/* Trust / Highlight Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-8 max-w-4xl mx-auto text-left">
            {[
              { label: '8+ Modul Mengajar', sub: 'Siap pakai di kelas' },
              { label: 'Multi-Guru & Kelas', sub: '1 Course banyak tutor' },
              { label: 'Aksen US & UK', sub: 'Native TTS otomatis' },
              { label: 'Proyektor & Tablet', sub: 'Responsif & Fullscreen' }
            ].map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-xs sm:text-sm font-black text-white">{item.label}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{item.sub}</div>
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
            Guru tidak perlu lagi membuat slide game manual setiap minggu. Tinggal pilih modul, atur level, dan mulai kelas.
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
              Mulai Dipakai Tim Pengajar dalam 3 Langkah
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                icon: Building2,
                title: 'Pilih Paket Course / Tutor',
                desc: 'Pilih paket Solo Tutor untuk pengajar mandiri atau paket Course agar seluruh guru di lembaga kursus mendapat akses.'
              },
              {
                step: '02',
                icon: ShieldCheck,
                title: 'Atur Profil Guru, Kelas & Level',
                desc: 'Tambahkan nama pengajar, daftar kelas (Beginner, Intermediate, Advanced), serta daftar nama murid.'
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

      {/* Pricing Section */}
      <section id="harga" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <span className="text-xs font-black uppercase tracking-wider text-blue-600">
            Harga Langganan Transparan
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Pilih Paket Sesuai Skala Kursus Anda
          </h2>
          <p className="text-sm text-slate-600">
            1 lisensi Course bisa dipakai oleh beberapa guru sekaligus. Hemat 20% dengan pembayaran tahunan.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="inline-flex items-center p-1 rounded-2xl bg-slate-200/80 border border-slate-300 mt-3">
            <button
              type="button"
              onClick={() => {
                soundService.playClick();
                setBillingCycle('monthly');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
                billingCycle === 'monthly' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Bulanan
            </button>
            <button
              type="button"
              onClick={() => {
                soundService.playClick();
                setBillingCycle('yearly');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${
                billingCycle === 'yearly' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
              }`}
            >
              <span>Tahunan</span>
              <span className={`px-1.5 py-0.5 rounded text-[10px] font-black ${billingCycle === 'yearly' ? 'bg-amber-400 text-slate-950' : 'bg-emerald-100 text-emerald-700'}`}>
                Hemat 20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PLANS.map((plan) => {
            const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all ${
                  plan.popular
                    ? 'bg-slate-900 text-white border-2 border-blue-500 shadow-2xl scale-[1.01]'
                    : 'bg-white text-slate-800 border border-slate-200 shadow-sm'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-[11px] font-black uppercase tracking-wider shadow-md">
                    Paling Populer untuk Course
                  </div>
                )}

                <div className="space-y-5">
                  <div>
                    <h3 className="text-lg font-black">{plan.name}</h3>
                    <p className={`text-xs mt-1 leading-relaxed ${plan.popular ? 'text-slate-300' : 'text-slate-500'}`}>
                      {plan.tagline}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-current/10">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl sm:text-4xl font-black tracking-tight">
                        {formatRupiah(price)}
                      </span>
                      <span className={`text-xs font-bold ${plan.popular ? 'text-slate-400' : 'text-slate-500'}`}>
                        / {billingCycle === 'monthly' ? 'bulan' : 'tahun'}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3 text-[11px] font-extrabold">
                      <span className={`px-2.5 py-1 rounded-lg ${plan.popular ? 'bg-white/10 text-amber-300' : 'bg-blue-50 text-blue-700'}`}>
                        {plan.maxTeachers}
                      </span>
                      <span className={`px-2.5 py-1 rounded-lg ${plan.popular ? 'bg-white/10 text-sky-300' : 'bg-slate-100 text-slate-700'}`}>
                        {plan.maxClasses}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2.5 text-xs">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className={`w-4 h-4 flex-shrink-0 mt-0.5 ${plan.popular ? 'text-emerald-400' : 'text-emerald-600'}`} />
                        <span className={plan.popular ? 'text-slate-200' : 'text-slate-700'}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenPlan(plan)}
                  className={`mt-8 w-full py-3.5 rounded-2xl text-xs sm:text-sm font-black transition-all flex items-center justify-center gap-2 active:scale-95 ${
                    plan.popular
                      ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-lg'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  <span>Pilih Paket {plan.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 bg-white border-t border-slate-200 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center space-y-2 mb-10">
            <span className="text-xs font-black uppercase tracking-wider text-blue-600">FAQ</span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Pertanyaan Umum</h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => {
                      soundService.playClick();
                      setOpenFaq(isOpen ? null : idx);
                    }}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-extrabold text-sm text-slate-900 hover:bg-slate-100/70 transition-colors"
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

      {/* Final CTA Footer */}
      <footer className="bg-slate-950 text-slate-300 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-2 text-white font-black text-base">
              <GraduationCap className="w-5 h-5 text-blue-400" />
              <span>English Speaking Arena</span>
            </div>
            <p className="text-xs text-slate-400">
              Platform Mengajar Percakapan, Membaca & Game Interaktif untuk Lembaga Kursus Bahasa Inggris.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                soundService.playClick();
                onEnterApp();
              }}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold transition-colors"
            >
              Coba Demo Gratis
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('harga')}
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-extrabold transition-colors"
            >
              Lihat Paket Harga
            </button>
          </div>
        </div>
      </footer>

      {/* Checkout / License Activation Modal */}
      {selectedPlan && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedPlan(null)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-modalPop my-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <CreditCard className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="font-black text-sm">
                    {checkoutStep === 'form' ? `Pendaftaran Paket ${selectedPlan.name}` : 'Pesanan Siap Dikonfirmasi!'}
                  </h3>
                  <p className="text-[11px] text-slate-300">
                    {selectedPlan.maxTeachers} • {billingCycle === 'monthly' ? 'Langganan Bulanan' : 'Langganan Tahunan (Hemat 20%)'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlan(null)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {checkoutStep === 'form' ? (
              <form onSubmit={handleConfirmOrder} className="p-6 space-y-4">
                <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-extrabold text-blue-900">{selectedPlan.name}</div>
                    <div className="text-[11px] text-blue-700">{selectedPlan.maxTeachers} • {selectedPlan.maxClasses}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-base text-blue-950">
                      {formatRupiah(billingCycle === 'monthly' ? selectedPlan.monthlyPrice : selectedPlan.yearlyPrice)}
                    </div>
                    <div className="text-[10px] font-bold text-blue-700">
                      /{billingCycle === 'monthly' ? 'bulan' : 'tahun'}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nama Lembaga Kursus / Nama Pengajar
                    </label>
                    <input
                      type="text"
                      required
                      value={courseName}
                      onChange={(e) => setCourseName(e.target.value)}
                      placeholder="Contoh: Bright English Course"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nama Pemilik / PIC Admin
                    </label>
                    <input
                      type="text"
                      required
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder="Contoh: Miss Sarah / Mr. Budi"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nomor WhatsApp Aktif
                    </label>
                    <input
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="Contoh: 081234567890"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-black shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Lanjutkan ke Konfirmasi & Aktivasi</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="p-6 space-y-4">
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-emerald-900 space-y-1">
                    <p className="font-black text-sm">Data Pesanan Tersimpan!</p>
                    <p>
                      Salin ringkasan pesanan di bawah untuk konfirmasi pembayaran ke Admin, atau langsung masuk ke Workspace untuk mulai uji coba.
                    </p>
                  </div>
                </div>

                <pre className="p-3.5 rounded-2xl bg-slate-100 border border-slate-200 text-[11px] text-slate-800 whitespace-pre-wrap font-sans leading-relaxed">
                  {orderSummaryText}
                </pre>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyOrder}
                    className="py-3 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    {copiedMsg ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedMsg ? 'Tersalin!' : 'Salin Detail Pesanan'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundService.playClick();
                      if (confirmedOrder) {
                        onEnterApp(confirmedOrder);
                      }
                    }}
                    className="py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                  >
                    <span>Masuk Workspace Course</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
