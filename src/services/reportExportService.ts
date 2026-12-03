import { Student, CourseBranding, ProficiencyLevel } from '../types';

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
