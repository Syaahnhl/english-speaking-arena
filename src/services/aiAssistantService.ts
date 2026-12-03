import { ProficiencyLevel } from '../types';

export type AiQuestionKind = 'speaking-card' | 'multiple-choice' | 'taboo-card' | 'roleplay';
export type AiCourseDocKind = 'lesson-plan' | 'parent-report' | 'ice-breaker' | 'rubric';

export interface GeneratedSpeakingCardItem {
  kind: 'speaking-card';
  title: string;
  question: string;
  followUpQuestions: string[];
  vocabularySuggestions: string[];
  sentenceStarters: string[];
  sampleResponse: string;
}

export interface GeneratedMcqItem {
  kind: 'multiple-choice';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GeneratedTabooItem {
  kind: 'taboo-card';
  word: string;
  forbiddenWords: string[];
  hints: string;
  category: string;
}

export interface GeneratedRoleplayItem {
  kind: 'roleplay';
  title: string;
  context: string;
  roleAName: string;
  roleASituation: string;
  roleAObjective: string;
  roleBName: string;
  roleBSituation: string;
  roleBObjective: string;
  vocabularySupport: string[];
}

export type GeneratedQuestionItem =
  | GeneratedSpeakingCardItem
  | GeneratedMcqItem
  | GeneratedTabooItem
  | GeneratedRoleplayItem;

const GEMINI_KEY_STORAGE = 'esa_gemini_api_key';

export const aiAssistantService = {
  getApiKey(): string {
    try {
      return localStorage.getItem(GEMINI_KEY_STORAGE) || '';
    } catch {
      return '';
    }
  },

  setApiKey(key: string) {
    try {
      const clean = key.trim();
      if (clean) {
        localStorage.setItem(GEMINI_KEY_STORAGE, clean);
      } else {
        localStorage.removeItem(GEMINI_KEY_STORAGE);
      }
    } catch {}
  },

  async callGemini(prompt: string): Promise<string | null> {
    const apiKey = this.getApiKey();
    if (!apiKey) return null;

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.7 }
          })
        }
      );
      if (!res.ok) return null;
      const data = await res.json();
      return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
    } catch {
      return null;
    }
  },

  async generateQuestions(params: {
    kind: AiQuestionKind;
    topic: string;
    level: ProficiencyLevel;
    count: number;
  }): Promise<{ items: GeneratedQuestionItem[]; source: 'gemini' | 'builtin' }> {
    const cleanTopic = params.topic.trim() || 'Daily Conversation';
    const apiKey = this.getApiKey();

    if (apiKey) {
      const schemaPrompt = `You are an expert English Course Curriculum Designer.
Generate ${params.count} English teaching items of type "${params.kind}" for level "${params.level}" on the topic "${cleanTopic}".
Return ONLY valid JSON array (no markdown fences) matching this exact structure based on type:
- If "speaking-card": [{"kind":"speaking-card","title":"...","question":"...","followUpQuestions":["...","..."],"vocabularySuggestions":["...","...","...","..."],"sentenceStarters":["...","..."],"sampleResponse":"..."}]
- If "multiple-choice": [{"kind":"multiple-choice","question":"...","options":["A","B","C","D"],"correctIndex":0,"explanation":"Brief Indonesian explanation"}]
- If "taboo-card": [{"kind":"taboo-card","word":"...","forbiddenWords":["...","...","...","..."],"hints":"...","category":"${cleanTopic}"}]
- If "roleplay": [{"kind":"roleplay","title":"...","context":"...","roleAName":"...","roleASituation":"...","roleAObjective":"...","roleBName":"...","roleBSituation":"...","roleBObjective":"...","vocabularySupport":["...","...","..."]}]`;

      const raw = await this.callGemini(schemaPrompt);
      if (raw) {
        try {
          const cleaned = raw.replace(/```json\s*|```/g, '').trim();
          const parsed = JSON.parse(cleaned);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return { items: parsed.slice(0, params.count), source: 'gemini' };
          }
        } catch {}
      }
    }

    return {
      items: buildFallbackQuestions(params.kind, cleanTopic, params.level, params.count),
      source: 'builtin'
    };
  },

  async generateCourseDocument(params: {
    docKind: AiCourseDocKind;
    topic: string;
    level: ProficiencyLevel;
    className: string;
    studentName?: string;
  }): Promise<{ text: string; source: 'gemini' | 'builtin' }> {
    const cleanTopic = params.topic.trim() || 'Everyday English Communication';
    const apiKey = this.getApiKey();

    if (apiKey) {
      const promptMap: Record<AiCourseDocKind, string> = {
        'lesson-plan': `Buatkan RPP / Lesson Plan 60 menit dalam Bahasa Indonesia untuk kelas kursus bahasa Inggris level ${params.level} dengan topik "${cleanTopic}" (nama kelas: ${params.className}). Integrasikan aktivitas interaktif seperti Warm-up Game (Taboo/Spin Wheel), Reading Teleprompter, Roleplay berpasangan, dan Game Evaluasi (English Quest). Buat poin-poin praktis dan durasi tiap sesi.`,
        'parent-report': `Buatkan pesan laporan progres belajar siswa yang sopan, hangat, dan profesional dalam Bahasa Indonesia siap kirim ke WhatsApp orang tua. Nama siswa/kelas: ${params.studentName || params.className}, Level: ${params.level}, Topik yang baru dipelajari: "${cleanTopic}". Sertakan apresiasi, capaian speaking/vocabulary, dan saran latihan singkat di rumah.`,
        'ice-breaker': `Berikan 4 ide Ice Breaker & Game kelas bahasa Inggris berdurasi 5–10 menit untuk topik "${cleanTopic}" level ${params.level} di kelas ${params.className}. Sertakan instruksi singkat untuk guru.`,
        'rubric': `Buatkan panduan rubrik penilaian cepat untuk pengajar bahasa Inggris level ${params.level} pada topik "${cleanTopic}" mencakup 4 aspek: Fluency, Pronunciation, Vocabulary, dan Grammar dengan skala 1–4 serta contoh komentar feedback untuk murid.`
      };

      const raw = await this.callGemini(promptMap[params.docKind]);
      if (raw) {
        return { text: raw.trim(), source: 'gemini' };
      }
    }

    return {
      text: buildFallbackCourseDoc(params),
      source: 'builtin'
    };
  },

  async askChat(params: {
    message: string;
    level: ProficiencyLevel;
    teacherName: string;
    className: string;
  }): Promise<{ reply: string; source: 'gemini' | 'builtin' }> {
    const apiKey = this.getApiKey();
    if (apiKey) {
      const prompt = `Kamu adalah Asisten AI Pengajar Bahasa Inggris di platform "English Speaking Arena".
Pengajar: ${params.teacherName} | Kelas aktif: ${params.className} | Level: ${params.level}.
Jawab pertanyaan pengajar berikut dengan jelas, praktis, dan langsung bisa diterapkan di kelas kursus (dalam Bahasa Indonesia, dengan contoh kalimat bahasa Inggris jika relevan):

"${params.message}"`;

      const raw = await this.callGemini(prompt);
      if (raw) {
        return { reply: raw.trim(), source: 'gemini' };
      }
    }

    return {
      reply: buildFallbackChatReply(params.message, params.level, params.className),
      source: 'builtin'
    };
  }
};

function buildFallbackQuestions(
  kind: AiQuestionKind,
  topic: string,
  level: ProficiencyLevel,
  count: number
): GeneratedQuestionItem[] {
  const results: GeneratedQuestionItem[] = [];

  for (let i = 0; i < count; i++) {
    const n = i + 1;
    if (kind === 'speaking-card') {
      const promptsByLevel: Record<ProficiencyLevel, string[]> = {
        beginner: [
          `Tell us 3 simple things you like about ${topic}.`,
          `Describe your favorite experience with ${topic} using short sentences.`,
          `What do you usually do when talking about ${topic}?`
        ],
        intermediate: [
          `How has ${topic} changed your daily routine or perspective recently?`,
          `Compare two different sides of ${topic} and explain which one you prefer.`,
          `Share a memorable story related to ${topic} and what you learned from it.`
        ],
        advanced: [
          `To what extent does ${topic} influence modern society and future careers?`,
          `Analyze a common misconception about ${topic} and defend your viewpoint.`,
          `If you could redesign one major aspect of ${topic}, what would you change and why?`
        ]
      };
      const qList = promptsByLevel[level];
      results.push({
        kind: 'speaking-card',
        title: `${topic} — Prompt #${n}`,
        question: qList[i % qList.length],
        followUpQuestions: [
          `Can you give one specific example about ${topic}?`,
          `Why is that important to you or people around you?`
        ],
        vocabularySuggestions: [
          'in my opinion',
          'for example',
          'especially',
          'memorable'
        ],
        sentenceStarters: [
          `Personally, when it comes to ${topic.toLowerCase()}, I think...`,
          'One clear example from my experience is...'
        ],
        sampleResponse: `When it comes to ${topic.toLowerCase()}, I believe it plays an important role in our daily life. For example, practicing regularly helps us feel more confident and prepared.`
      });
    } else if (kind === 'multiple-choice') {
      const bank: GeneratedMcqItem[] = [
        {
          kind: 'multiple-choice',
          question: `Choose the most natural sentence about "${topic}":`,
          options: [
            `We should discuss ${topic.toLowerCase()} carefully before making a decision.`,
            `We should discussing ${topic.toLowerCase()} carefully before make a decision.`,
            `We are discuss ${topic.toLowerCase()} carefully before making a decision.`,
            `We should to discuss ${topic.toLowerCase()} carefully before making decision.`
          ],
          correctIndex: 0,
          explanation: `Setelah modal verb "should", kata kerja harus berbentuk base verb (V1) tanpa "-ing" atau "to", yaitu "should discuss".`
        },
        {
          kind: 'multiple-choice',
          question: `Which expression is best used to politely share an opinion about ${topic}?`,
          options: [
            'From my perspective, this approach is much more effective.',
            'You are totally wrong and I do not care.',
            'I am agree with your opinion about this.',
            'In my think, this is good.'
          ],
          correctIndex: 0,
          explanation: `"From my perspective..." adalah ungkapan sopan dan natural. ("I am agree" salah karena seharusnya "I agree", dan "In my think" seharusnya "In my opinion").`
        },
        {
          kind: 'multiple-choice',
          question: `Complete the sentence: "If our class practices ${topic.toLowerCase()} every week, the students _____ much more confident."`,
          options: [
            'will become',
            'became',
            'are becoming',
            'had become'
          ],
          correctIndex: 0,
          explanation: `Kalimat ini menggunakan Conditional Type 1 (If + Simple Present, ... + will + V1) untuk kemungkinan nyata di masa depan.`
        }
      ];
      results.push(bank[i % bank.length]);
    } else if (kind === 'taboo-card') {
      const templates = [
        {
          word: `${topic} Presentation`,
          forbiddenWords: ['Speak', 'Slide', 'Audience', 'Class'],
          hints: `Jelaskan kegiatan menyampaikan ide di depan orang banyak tanpa menyebut kata terlarang.`
        },
        {
          word: `${topic} Partner`,
          forbiddenWords: ['Friend', 'Pair', 'Talk', 'Two'],
          hints: `Seseorang yang bekerja sama denganmu saat latihan berpasangan.`
        },
        {
          word: `Fluent Speaker`,
          forbiddenWords: ['English', 'Fast', 'Good', 'Language'],
          hints: `Orang yang mampu berbicara dengan lancar, jelas, dan percaya diri.`
        }
      ];
      const tpl = templates[i % templates.length];
      results.push({
        kind: 'taboo-card',
        word: tpl.word,
        forbiddenWords: tpl.forbiddenWords,
        hints: tpl.hints,
        category: topic
      });
    } else {
      results.push({
        kind: 'roleplay',
        title: `${topic} — Class Roleplay #${n}`,
        context: `Dua siswa memerankan situasi nyata seputar "${topic}" untuk level ${level}.`,
        roleAName: 'Student A (Inisiator)',
        roleASituation: `Kamu membutuhkan bantuan atau informasi penting terkait ${topic}.`,
        roleAObjective: `Ajukan minimal 2 pertanyaan jelas dan ucapkan terima kasih dengan sopan.`,
        roleBName: 'Student B (Partner / Staff)',
        roleBSituation: `Kamu bertugas membantu Student A menyelesaikan kebutuhannya seputar ${topic}.`,
        roleBObjective: `Berikan penjelasan yang ramah dan tawarkan 1 rekomendasi tambahan.`,
        vocabularySupport: ['Excuse me', 'Could you help me', 'I would recommend', 'Thank you very much']
      });
    }
  }

  return results;
}

function buildFallbackCourseDoc(params: {
  docKind: AiCourseDocKind;
  topic: string;
  level: ProficiencyLevel;
  className: string;
  studentName?: string;
}): string {
  const topic = params.topic.trim() || 'Everyday English Communication';
  const targetStudent = params.studentName?.trim() || params.className;

  switch (params.docKind) {
    case 'lesson-plan':
      return `📘 LESSON PLAN 60 MENIT — ENGLISH SPEAKING ARENA
Topik: ${topic}
Kelas: ${params.className} | Level: ${params.level.toUpperCase()}

1. Warm-Up & Ice Breaker (10 Menit)
   • Gunakan modul "Spin Wheel Undian" untuk memilih 3 murid pembuka.
   • Mainkan "Taboo / Hot Seat" (2–3 kartu) bertema ${topic} untuk mengaktifkan kosakata awal.

2. Input Bacaan & Pelafalan (15 Menit)
   • Buka "Running Reading" (mode Teleprompter atau Spin Wheel Ekspresi).
   • Putar audio aksen US/UK lalu minta murid membaca bergantian per 4–6 kata.

3. Praktik Bicara Terstruktur (20 Menit)
   • Pilih 2–3 kartu dari "Bank Speaking Cards" atau jalankan "Roleplay Misi Bahasa" berpasangan.
   • Guru mencatat poin keaktifan & streak di menu "Roster & Nilai Murid".

4. Evaluasi Seru & Penutup (15 Menit)
   • Mainkan "English Quest (Ular Tangga 1–30)" dalam 2–4 kelompok.
   • Berikan apresiasi XP tertinggi dan rangkum 3 kosakata kunci hari ini.`;

    case 'parent-report':
      return `Halo Bapak/Ibu orang tua dari ${targetStudent} 😊

Berikut laporan singkat perkembangan belajar bahasa Inggris di kelas ${params.className} (Level ${params.level.toUpperCase()}):

📌 Topik Hari Ini: ${topic}
✅ Partisipasi Kelas: ${targetStudent} aktif mengikuti sesi latihan berbicara, membaca dengan ekspresi, dan permainan interaktif di kelas.
🗣️ Fokus Penguatan: Terus dorong ${targetStudent} untuk melatih kepercayaan diri saat menyusun kalimat spontan dalam bahasa Inggris.
💡 Saran Latihan di Rumah: Ajak bercerita 3–5 kalimat singkat tentang "${topic}" menggunakan kosakata baru yang sudah dipelajari hari ini.

Terima kasih atas dukungan Bapak/Ibu! 🙏`;

    case 'ice-breaker':
      return `⚡ 4 IDE ICE BREAKER CEPAT — TOPIK "${topic.toUpperCase()}" (${params.level.toUpperCase()})

1. One-Word Chain (5 Menit):
   Murid berdiri melingkar. Setiap murid wajib menyebut 1 kata bahasa Inggris terkait "${topic}" dalam 3 detik tanpa mengulang kata sebelumnya.

2. Speed Talking 30 Detik (7 Menit):
   Gunakan timer di menu "Studio Games -> Speed Talking". Murid berpasangan berbicara nonstop 30 detik tentang pengalaman mereka seputar ${topic}.

3. Guess with Ekspresi (5 Menit):
   Satu murid membaca 1 kalimat bertema ${topic} dengan gaya ekspresi acak dari "Spin Wheel Ekspresi" (senang, kaget, misterius), teman lain menebak ekspresinya.

4. Two Truths & A Lie (8 Menit):
   Setiap murid membuat 3 kalimat singkat tentang ${topic} (2 benar, 1 bohong). Kelas menebak mana yang bohong sambil melatih tanya-jawab.`;

    case 'rubric':
      return `📋 RUBRIK PENILAIAN CEPAT PENGAJAR — ${topic.toUpperCase()} (${params.level.toUpperCase()})

1. Fluency (Kelancaran) [Skor 1–4]:
   • 4: Berbicara lancar hampir tanpa jeda canggung.
   • 3: Lancar dengan sedikit jeda berpikir yang wajar.
   • 2: Sering berhenti mencari kata namun pesan tetap tersampaikan.
   • 1: Sangat terbata-bata, butuh banyak bantuan guru.

2. Pronunciation (Pelafalan) [Skor 1–4]:
   • 4: Jelas, intonasi natural, mudah dipahami.
   • 3: Cukup jelas meski ada 1–2 kesalahan bunyi kata.
   • 2: Beberapa kata kurang jelas, perlu pengulangan audio US/UK.
   • 1: Sulit dipahami, perlu latihan shadowing bertahap.

3. Vocabulary & Grammar [Skor 1–4]:
   • 4: Menggunakan kosakata topik "${topic}" secara variatif & struktur kalimat tepat.
   • 3: Kosakata cukup baik, kesalahan grammar minor tidak mengganggu makna.
   • 2: Kosakata masih terbatas pada kata dasar.
   • 1: Kesulitan menyusun kalimat utuh.

💡 Tips Feedback Cepat: Puji 1 hal spesifik dulu ("Great intonation!"), lalu koreksi maksimal 1–2 kesalahan utama agar murid tidak takut berbicara.`;
  }
}

function buildFallbackChatReply(message: string, level: ProficiencyLevel, className: string): string {
  const lower = message.toLowerCase();

  if (lower.includes('malu') || lower.includes('pasif') || lower.includes('diam') || lower.includes('takut')) {
    return `Strategi untuk murid yang masih malu berbicara di kelas ${className} (${level}):
1. Mulai dari **pair work (berpasangan)** dulu lewat *Roleplay Dialog* sebelum tampil di depan semua teman.
2. Gunakan **Spin Wheel Ekspresi** agar suasana cair dan murid merasa sedang bermain peran, bukan sedang diuji.
3. Berikan **Sentence Starters** (awal kalimat) dari kartu Speaking agar mereka tidak bingung memulai kalimat pertama.
4. Apresiasi setiap usaha bicara dengan poin XP di *Roster & Nilai Murid*.`;
  }

  if (lower.includes('soal') || lower.includes('pertanyaan') || lower.includes('quiz') || lower.includes('kuis')) {
    return `Untuk membuat soal baru dengan cepat:
1. Buka tab **"Generator Soal & Materi"** di atas.
2. Pilih jenis soal (*Speaking Card*, *Pilihan Ganda*, *Kartu Taboo*, atau *Skenario Roleplay*), masukkan topik yang diinginkan, lalu klik **Generate**.
3. Kamu bisa langsung klik **"Simpan ke Bank Aplikasi"** agar soalnya langsung muncul di kelas!

Tips: Untuk hasil kustom yang lebih spesifik sesuai modul bukumu, kamu juga bisa menempelkan **Gemini API Key** di tombol *Pengaturan AI* di pojok kanan atas.`;
  }

  return `Siap membantu kebutuhan kelas **${className}** (Level **${level}**)! ✨

Berikut rekomendasi cepat yang bisa langsung kamu lakukan:
• **Butuh soal / kartu baru?** Gunakan tab **Generator Soal & Materi** untuk membuat Speaking Card, Pilihan Ganda, Taboo, atau Roleplay dan simpan langsung ke bank aplikasi.
• **Butuh RPP 60 menit atau laporan ke orang tua?** Buka tab **Keperluan Course & Kelas** untuk membuat Lesson Plan, pesan WhatsApp orang tua, atau rubrik penilaian dalam 1 klik.
• **Ingin jawaban AI yang benar-benar bebas untuk topik apa pun?** Klik **Pengaturan AI** di atas dan masukkan Gemini API Key gratis dari Google AI Studio.`;
}
