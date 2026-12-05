import { Student, CourseBranding, ProficiencyLevel } from '../types';
import { PrintableModule } from '../data/printableModulesData';

const escapeHtml = (str: string) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const openStudentReportPrintWindow = (params: {
  student: Student;
  className: string;
  level: ProficiencyLevel;
  teacherName: string;
  branding: CourseBranding;
}) => {
  const { student, className, level, teacherName, branding } = params;
  const win = window.open('', '_blank', 'width=900,height=720');
  if (!win) return;

  const today = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const logoHtml = branding.logoDataUrl
    ? `<img src="${branding.logoDataUrl}" alt="Logo" style="height:56px;width:56px;object-fit:contain;border-radius:12px;border:1px solid #e2e8f0;padding:4px;background:#fff;" />`
    : `<div style="height:56px;width:56px;border-radius:14px;background:#2563eb;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:22px;">${escapeHtml(branding.courseName.charAt(0).toUpperCase())}</div>`;

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Raport Progres - ${escapeHtml(student.name)}</title>
  <style>
    body { font-family: 'Segoe UI', system-ui, sans-serif; margin: 0; padding: 32px; color: #0f172a; background: #f8fafc; }
    .card { max-width: 780px; margin: 0 auto; background: #fff; border: 1px solid #cbd5e1; border-radius: 20px; padding: 36px; box-shadow: 0 10px 25px rgba(15,23,42,0.06); }
    .header { display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 24px; }
    .brand { display: flex; align-items: center; gap: 14px; }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin: 20px 0; }
    .stat { background: #f1f5f9; border: 1px solid #e2e8f0; border-radius: 14px; padding: 14px; text-align: center; }
    .stat .val { font-size: 22px; font-weight: 800; color: #1d4ed8; }
    .stat .lbl { font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: 700; margin-top: 4px; }
    .note { background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 14px; padding: 16px; margin-top: 18px; font-size: 13px; line-height: 1.6; }
    .footer { display: flex; justify-content: space-between; margin-top: 40px; font-size: 12px; color: #475569; }
    @media print { body { background: #fff; padding: 0; } .card { box-shadow: none; border: none; } }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div class="brand">
        ${logoHtml}
        <div>
          <div style="font-size:18px;font-weight:900;">${escapeHtml(branding.courseName)}</div>
          <div style="font-size:12px;color:#64748b;">${escapeHtml(branding.tagline)}</div>
        </div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:11px;font-weight:800;color:#2563eb;text-transform:uppercase;">Laporan Progres Siswa</div>
        <div style="font-size:12px;color:#64748b;">${today}</div>
      </div>
    </div>

    <div style="margin-bottom:18px;">
      <div style="font-size:12px;color:#64748b;font-weight:700;text-transform:uppercase;">Nama Siswa</div>
      <div style="font-size:26px;font-weight:900;margin-top:2px;">${escapeHtml(student.name)}</div>
      <div style="font-size:13px;color:#475569;margin-top:4px;">Kelas: <strong>${escapeHtml(className)}</strong> &bull; Tier: <strong style="text-transform:uppercase;">${escapeHtml(level)}</strong> &bull; Predikat: <strong>${escapeHtml(student.rankTitle)}</strong></div>
    </div>

    <div class="grid">
      <div class="stat">
        <div class="val">${student.xp} XP</div>
        <div class="lbl">Total Poin Aktivitas</div>
      </div>
      <div class="stat">
        <div class="val">${student.completedChallenges}</div>
        <div class="lbl">Tantangan Selesai</div>
      </div>
      <div class="stat">
        <div class="val">${student.streak} Hari</div>
        <div class="lbl">Streak Konsistensi</div>
      </div>
    </div>

    <div class="note">
      <strong>Catatan & Evaluasi Pengajar (${escapeHtml(teacherName)}):</strong><br/>
      ${escapeHtml(student.notes || `${student.name} menunjukkan partisipasi aktif dalam latihan speaking, reading, dan permainan interaktif di kelas. Terus pertahankan kepercayaan diri dan latihan kosakata harian.`)}
    </div>

    <div class="footer">
      <div>Diterbitkan resmi oleh <strong>${escapeHtml(branding.courseName)}</strong></div>
      <div style="text-align:center;">
        <div style="margin-bottom:44px;">Pengajar Kelas,</div>
        <div style="border-top:1px solid #94a3b8;padding-top:4px;font-weight:700;">${escapeHtml(teacherName)}</div>
      </div>
    </div>
  </div>
  <script>setTimeout(() => window.print(), 300);</script>
</body>
</html>`;

  win.document.write(html);
  win.document.close();
};

export const openStudentCertificatePrintWindow = (params: {
  student: Student;
  level: ProficiencyLevel;
  teacherName: string;
  branding: CourseBranding;
}) => {
  const { student, level, teacherName, branding } = params;
  const win = window.open('', '_blank', 'width=1000,height=700');
  if (!win) return;

  const today = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Sertifikat - ${escapeHtml(student.name)}</title>
  <style>
    @page { size: landscape; margin: 12mm; }
    body { font-family: 'Georgia', serif; margin: 0; padding: 24px; background: #f8fafc; display: flex; justify-content: center; }
    .cert { width: 920px; background: #fff; border: 12px double #1e40af; padding: 48px 56px; text-align: center; box-sizing: border-box; position: relative; }
    .course { font-family: 'Segoe UI', sans-serif; font-size: 15px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: #1d4ed8; }
    h1 { font-size: 42px; margin: 16px 0 8px; color: #0f172a; letter-spacing: 2px; }
    .sub { font-family: 'Segoe UI', sans-serif; font-size: 14px; color: #475569; margin-bottom: 24px; }
    .name { font-size: 40px; font-weight: bold; color: #1e3a8a; border-bottom: 2px solid #cbd5e1; display: inline-block; padding: 4px 36px 8px; margin: 8px 0 18px; }
    .desc { font-family: 'Segoe UI', sans-serif; font-size: 15px; color: #334155; max-width: 650px; margin: 0 auto 36px; line-height: 1.6; }
    .signs { display: flex; justify-content: space-between; padding: 0 40px; font-family: 'Segoe UI', sans-serif; font-size: 13px; color: #475569; }
    @media print { body { background: #fff; padding: 0; } }
  </style>
</head>
<body>
  <div class="cert">
    <div class="course">${escapeHtml(branding.courseName)}</div>
    <h1>CERTIFICATE OF ACHIEVEMENT</h1>
    <div class="sub">Dengan bangga diberikan kepada:</div>
    <div class="name">${escapeHtml(student.name)}</div>
    <div class="desc">
      Atas dedikasi, partisipasi aktif, dan pencapaian luar biasa dalam program pembelajaran Bahasa Inggris tingkat
      <strong style="text-transform:uppercase;">${escapeHtml(level)}</strong> dengan total perolehan <strong>${student.xp} XP</strong> (${escapeHtml(student.rankTitle)}).
    </div>
    <div class="signs">
      <div>
        <div style="margin-bottom:46px;">Tanggal Terbit</div>
        <div style="border-top:1px solid #94a3b8;padding-top:6px;font-weight:700;">${today}</div>
      </div>
      <div>
        <div style="margin-bottom:46px;">Pengajar Pembimbing</div>
        <div style="border-top:1px solid #94a3b8;padding-top:6px;font-weight:700;">${escapeHtml(teacherName)}</div>
      </div>
    </div>
  </div>
  <script>setTimeout(() => window.print(), 300);</script>
</body>
</html>`;

  win.document.write(html);
  win.document.close();
};

export const buildParentWhatsAppUrl = (params: {
  student: Student;
  className: string;
  level: ProficiencyLevel;
  courseName: string;
}) => {
  const { student, className, level, courseName } = params;
  const text = `Halo Bapak/Ibu orang tua dari ${student.name} 😊\n\nBerikut update progres belajar dari *${courseName}*:\n• Kelas: ${className} (${level.toUpperCase()})\n• Total Poin Aktivitas: ${student.xp} XP\n• Tantangan Selesai: ${student.completedChallenges}\n• Predikat: ${student.rankTitle}\n\n${student.name} aktif berpartisipasi dalam sesi speaking & games kelas hari ini. Terima kasih atas dukungan Bapak/Ibu! 🙏`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
};

export type ModulePrintAccent = 'blue' | 'emerald' | 'violet' | 'rose';

const PRINT_ACCENTS: Record<ModulePrintAccent, { primary: string; soft: string; border: string }> = {
  blue: { primary: '#2563eb', soft: '#eff6ff', border: '#bfdbfe' },
  emerald: { primary: '#059669', soft: '#ecfdf5', border: '#a7f3d0' },
  violet: { primary: '#7c3aed', soft: '#f5f3ff', border: '#ddd6fe' },
  rose: { primary: '#e11d48', soft: '#fff1f2', border: '#fecdd3' }
};

export const openPrintableModuleWindow = (params: {
  module: PrintableModule;
  branding: CourseBranding;
  teacherName: string;
  className: string;
  accent: ModulePrintAccent;
  includeAnswerKey: boolean;
}) => {
  const { module, branding, teacherName, className, accent, includeAnswerKey } = params;
  const palette = PRINT_ACCENTS[accent];
  const win = window.open('', '_blank', 'width=980,height=800');
  if (!win) return;

  const logoHtml = branding.logoDataUrl
    ? `<img src="${branding.logoDataUrl}" alt="Logo" style="height:44px;width:44px;object-fit:contain;border-radius:10px;border:1px solid #e2e8f0;padding:3px;background:#fff;" />`
    : `<div style="height:44px;width:44px;border-radius:12px;background:${palette.primary};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px;">${escapeHtml(branding.courseName.charAt(0).toUpperCase())}</div>`;

  const vocabRows = module.vocabulary
    .map(
      (v) => `
      <tr>
        <td style="font-weight:800;color:#0f172a;">${escapeHtml(v.term)} <span style="font-weight:600;color:#64748b;font-size:11px;">(${escapeHtml(v.partOfSpeech)})</span></td>
        <td style="color:#334155;">${escapeHtml(v.meaning)}</td>
        <td style="color:#475569;font-style:italic;">"${escapeHtml(v.example)}"</td>
      </tr>`
    )
    .join('');

  const compHtml = module.comprehensionQuestions
    .map(
      (q, i) => `
      <div style="margin-bottom:12px;">
        <div style="font-weight:700;font-size:12.5px;color:#0f172a;margin-bottom:6px;">${i + 1}. ${escapeHtml(q)}</div>
        <div style="border-bottom:1px dashed #94a3b8;height:22px;"></div>
        <div style="border-bottom:1px dashed #94a3b8;height:22px;"></div>
      </div>`
    )
    .join('');

  const quizHtml = module.miniQuiz
    .map(
      (item, idx) => `
      <div style="margin-bottom:12px;padding:10px 12px;border:1px solid #e2e8f0;border-radius:10px;background:#fff;">
        <div style="font-weight:700;font-size:12.5px;color:#0f172a;margin-bottom:6px;">${idx + 1}. ${escapeHtml(item.question)}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:12px;color:#334155;">
          ${item.options
            .map((opt, oi) => `<div><span style="display:inline-block;width:14px;height:14px;border:1.5px solid #94a3b8;border-radius:4px;vertical-align:middle;margin-right:6px;"></span><strong>${String.fromCharCode(65 + oi)}.</strong> ${escapeHtml(opt)}</div>`)
            .join('')}
        </div>
      </div>`
    )
    .join('');

  const answerKeyHtml = includeAnswerKey
    ? `
    <div style="page-break-before:always;padding-top:12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid ${palette.primary};padding-bottom:10px;margin-bottom:16px;">
        <div style="font-size:16px;font-weight:900;color:#0f172a;">TEACHER ANSWER KEY &amp; NOTES — ${escapeHtml(module.code)}</div>
        <div style="font-size:11px;font-weight:700;color:${palette.primary};text-transform:uppercase;">Khusus Pengajar</div>
      </div>
      <div style="background:${palette.soft};border:1px solid ${palette.border};border-radius:12px;padding:14px;margin-bottom:14px;">
        <div style="font-weight:800;font-size:13px;margin-bottom:8px;">Kunci Jawaban Mini Quiz:</div>
        ${module.miniQuiz
          .map(
            (q, i) => `<div style="font-size:12.5px;margin-bottom:6px;"><strong>${i + 1}.</strong> ${escapeHtml(q.question)}<br/><span style="color:#059669;font-weight:800;">Jawaban: ${String.fromCharCode(65 + q.answerIndex)}. ${escapeHtml(q.options[q.answerIndex])}</span></div>`
          )
          .join('')}
      </div>
      <div style="border:1px solid #e2e8f0;border-radius:12px;padding:14px;font-size:12px;color:#334155;line-height:1.6;">
        <strong>Panduan Fasilitator (${escapeHtml(teacherName)}):</strong><br/>
        • Gunakan bagian <em>Warm-Up</em> (5–10 menit) secara lisan sebelum mahasiswa membaca teks.<br/>
        • Minta mahasiswa membaca teks secara berpasangan atau menggunakan fitur <em>Running Reading</em> di proyektor.<br/>
        • Berikan poin keaktifan (+10/+25 XP) di aplikasi setelah sesi <em>Speaking &amp; Roleplay</em>.
      </div>
    </div>`
    : '';

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(module.code)} - ${escapeHtml(module.title)}</title>
  <style>
    @page { size: A4; margin: 14mm; }
    body { font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; margin: 0; color: #0f172a; background: #f8fafc; line-height: 1.5; }
    .page { max-width: 800px; margin: 20px auto; background: #fff; border-radius: 18px; padding: 28px 32px; box-shadow: 0 10px 30px rgba(15,23,42,0.08); border: 1px solid #e2e8f0; }
    .topbar { display: flex; justify-content: space-between; align-items: center; padding-bottom: 14px; border-bottom: 2px solid #e2e8f0; margin-bottom: 16px; }
    .hero { background: ${palette.soft}; border: 1.5px solid ${palette.border}; border-radius: 16px; padding: 18px 20px; margin-bottom: 16px; }
    .badge { display: inline-block; padding: 3px 10px; border-radius: 999px; background: ${palette.primary}; color: #fff; font-size: 10px; font-weight: 800; letter-spacing: 0.6px; text-transform: uppercase; }
    .student-bar { display: grid; grid-template-columns: 2fr 1.2fr 1fr; gap: 10px; margin-bottom: 16px; font-size: 11.5px; }
    .student-field { border: 1px solid #cbd5e1; border-radius: 10px; padding: 8px 10px; background: #fff; color: #475569; font-weight: 600; }
    .sec-title { font-size: 12px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.7px; color: ${palette.primary}; margin: 16px 0 8px; display: flex; align-items: center; gap: 6px; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden; }
    th { background: ${palette.soft}; color: #0f172a; text-align: left; padding: 8px 10px; font-size: 11px; text-transform: uppercase; border-bottom: 1px solid ${palette.border}; }
    td { padding: 8px 10px; border-bottom: 1px solid #f1f5f9; }
    .box { border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px 16px; background: #fcfcfd; }
    .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    @media print {
      body { background: #fff; }
      .page { margin: 0; padding: 0; border: none; box-shadow: none; max-width: 100%; }
    }
  </style>
</head>
<body>
  <div class="page">
    <div class="topbar">
      <div style="display:flex;align-items:center;gap:12px;">
        ${logoHtml}
        <div>
          <div style="font-size:15px;font-weight:900;color:#0f172a;">${escapeHtml(branding.courseName)}</div>
          <div style="font-size:11px;color:#64748b;">${escapeHtml(branding.tagline)}</div>
        </div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:11px;font-weight:900;color:${palette.primary};">${escapeHtml(module.code)} &bull; STUDENT WORKBOOK</div>
        <div style="font-size:11px;color:#64748b;">Durasi: ${module.estimatedMinutes} Menit</div>
      </div>
    </div>

    <div class="hero">
      <span class="badge">TIER ${escapeHtml(module.level)}</span>
      <h1 style="margin:8px 0 4px;font-size:21px;font-weight:900;color:#0f172a;">${escapeHtml(module.title)}</h1>
      <p style="margin:0;font-size:12.5px;color:#475569;">${escapeHtml(module.subtitle)}</p>
    </div>

    <div class="student-bar">
      <div class="student-field">Nama Mahasiswa / Siswa: _______________________</div>
      <div class="student-field">Kelas: ${escapeHtml(className)}</div>
      <div class="student-field">Tanggal: ____/____/2026</div>
    </div>

    <div class="two-col">
      <div class="box">
        <div class="sec-title" style="margin-top:0;">1. Learning Objectives</div>
        <ul style="margin:0;padding-left:16px;font-size:12px;color:#334155;">
          ${module.objectives.map((o) => `<li style="margin-bottom:4px;">${escapeHtml(o)}</li>`).join('')}
        </ul>
      </div>
      <div class="box">
        <div class="sec-title" style="margin-top:0;">2. Warm-Up Discussion</div>
        <ul style="margin:0;padding-left:16px;font-size:12px;color:#334155;">
          ${module.warmUpQuestions.map((w) => `<li style="margin-bottom:4px;">${escapeHtml(w)}</li>`).join('')}
        </ul>
      </div>
    </div>

    <div class="sec-title">3. Key Vocabulary &amp; Expressions</div>
    <table>
      <thead>
        <tr>
          <th style="width:28%;">Term</th>
          <th style="width:26%;">Meaning</th>
          <th>Example in Context</th>
        </tr>
      </thead>
      <tbody>${vocabRows}</tbody>
    </table>

    <div class="sec-title">4. Reading Focus: ${escapeHtml(module.readingTitle)}</div>
    <div class="box" style="margin-bottom:10px;">
      <p style="margin:0 0 12px;font-size:12.5px;color:#1e293b;text-align:justify;">${escapeHtml(module.readingPassage)}</p>
      ${compHtml}
    </div>

    <div class="sec-title">5. ${escapeHtml(module.speakingTask.title)}</div>
    <div class="box" style="background:${palette.soft};border-color:${palette.border};">
      <p style="margin:0 0 8px;font-size:12px;color:#1e293b;"><strong>Instruksi:</strong> ${escapeHtml(module.speakingTask.instructions)}</p>
      <div style="font-size:12px;color:#334155;margin-bottom:6px;">
        <strong>Useful Phrases:</strong> ${module.speakingTask.usefulPhrases.map((p) => `<span style="display:inline-block;background:#fff;border:1px solid ${palette.border};border-radius:6px;padding:2px 7px;margin:2px 4px 2px 0;font-size:11px;">${escapeHtml(p)}</span>`).join('')}
      </div>
      <div style="font-size:11.5px;color:#475569;">
        <strong>Partner Prompts:</strong> ${module.speakingTask.partnerPrompts.map((p) => escapeHtml(p)).join(' &bull; ')}
      </div>
    </div>

    <div class="sec-title">6. Quick Comprehension &amp; Grammar Check</div>
    ${quizHtml}

    <div style="margin-top:14px;padding-top:10px;border-top:1px solid #e2e8f0;display:flex;justify-content:space-between;font-size:10.5px;color:#64748b;">
      <span>Dicetak oleh ${escapeHtml(teacherName)} &bull; ${escapeHtml(branding.courseName)}</span>
      <span>Student Self-Check: [ &nbsp; ] Confident &nbsp; [ &nbsp; ] Need Practice</span>
    </div>

    ${answerKeyHtml}
  </div>
  <script>setTimeout(() => window.print(), 350);</script>
</body>
</html>`;

  win.document.write(html);
  win.document.close();
};
