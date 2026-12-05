import { ProficiencyLevel } from '../types';

export interface PrintableModule {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  level: ProficiencyLevel;
  estimatedMinutes: number;
  objectives: string[];
  warmUpQuestions: string[];
  vocabulary: {
    term: string;
    partOfSpeech: string;
    meaning: string;
    example: string;
  }[];
  readingTitle: string;
  readingPassage: string;
  comprehensionQuestions: string[];
  speakingTask: {
    title: string;
    instructions: string;
    usefulPhrases: string[];
    partnerPrompts: string[];
  };
  miniQuiz: {
    question: string;
    options: string[];
    answerIndex: number;
  }[];
}

export const PRINTABLE_MODULES: PrintableModule[] = [
  // ================= BEGINNER (3 MODULES) =================
  {
    id: 'mod-beg-1',
    code: 'MOD-B01',
    title: 'Confident Self-Introduction & Campus Life',
    subtitle: 'Membangun kepercayaan diri saat memperkenalkan diri & memulai obrolan di lingkungan kampus/kursus.',
    level: 'beginner',
    estimatedMinutes: 60,
    objectives: [
      'Memperkenalkan nama, jurusan/pekerjaan, dan hobi dalam 4–5 kalimat utuh.',
      'Mengajukan pertanyaan balik yang ramah kepada teman baru.',
      'Menggunakan Simple Present Tense untuk rutinitas harian.'
    ],
    warmUpQuestions: [
      'What is your favorite way to spend a free Sunday afternoon?',
      'Which English word or phrase do you use most often every day?'
    ],
    vocabulary: [
      { term: 'Major', partOfSpeech: 'noun', meaning: 'Jurusan kuliah', example: 'My major is Computer Science.' },
      { term: 'Spare time', partOfSpeech: 'noun phrase', meaning: 'Waktu luang', example: 'In my spare time, I enjoy reading.' },
      { term: 'Nice to meet you', partOfSpeech: 'expression', meaning: 'Senang bertemu denganmu', example: 'Hi, I am Aufa. Nice to meet you!' },
      { term: 'Currently', partOfSpeech: 'adverb', meaning: 'Saat ini', example: 'I am currently learning public speaking.' }
    ],
    readingTitle: 'First Week at Bright Campus',
    readingPassage:
      'Every September, hundreds of new students arrive at Bright Campus with mixed feelings of excitement and nervousness. Maya, a first-year design student, decided to challenge herself during orientation week. Instead of sitting quietly in the corner, she smiled and introduced herself to three classmates sitting nearby. Within ten minutes, they discovered they all loved iced coffee and weekend photography. Starting a conversation with one simple question changed Maya’s entire semester.',
    comprehensionQuestions: [
      'How did Maya feel and what challenge did she set for herself during orientation week?',
      'What common interests did Maya and her new classmates discover?'
    ],
    speakingTask: {
      title: 'Pair Activity: 90-Second Coffee Chat',
      instructions: 'Berpasanganlah dengan 1 teman. Perkenalkan diri selama 45 detik lalu ajukan 2 pertanyaan balik kepada pasanganmu.',
      usefulPhrases: [
        'Hi! Let me introduce myself...',
        'By the way, what do you like doing on weekends?',
        'That sounds really interesting!'
      ],
      partnerPrompts: [
        'Ask about their favorite food or drink.',
        'Ask why they are learning English this semester.'
      ]
    },
    miniQuiz: [
      {
        question: 'Complete the sentence: "She ____ to campus by bus every morning."',
        options: ['go', 'goes', 'going', 'went'],
        answerIndex: 1
      },
      {
        question: 'Which response is most polite after someone says "Nice to meet you"?',
        options: ['Good bye.', 'Nice to meet you too!', 'See yesterday.', 'No problem.'],
        answerIndex: 1
      }
    ]
  },
  {
    id: 'mod-beg-2',
    code: 'MOD-B02',
    title: 'Everyday Polite Requests: Cafe, Store & Travel',
    subtitle: 'Praktik kalimat sopan saat memesan makanan, menanyakan harga, dan meminta petunjuk arah.',
    level: 'beginner',
    estimatedMinutes: 60,
    objectives: [
      'Memesan makanan dan minuman menggunakan "Could I have..." dan "I would like...".',
      'Menanyakan lokasi dan memahami petunjuk arah sederhana.',
      'Mempraktikkan intonasi ramah dalam percakapan transaksional.'
    ],
    warmUpQuestions: [
      'What is your go-to drink order when visiting a cafe?',
      'Have you ever helped a tourist or stranger find a place?'
    ],
    vocabulary: [
      { term: 'Receipt', partOfSpeech: 'noun', meaning: 'Struk / bukti pembayaran', example: 'Could I have the receipt, please?' },
      { term: 'Takeaway', partOfSpeech: 'noun / adj', meaning: 'Dibawa pulang', example: 'Two lattes for takeaway, please.' },
      { term: 'Go straight', partOfSpeech: 'verb phrase', meaning: 'Jalan lurus', example: 'Go straight for two blocks.' },
      { term: 'Within walking distance', partOfSpeech: 'phrase', meaning: 'Bisa ditempuh jalan kaki', example: 'The station is within walking distance.' }
    ],
    readingTitle: 'A Rainy Afternoon in a Cozy Bookstore Cafe',
    readingPassage:
      'When sudden rain caught Daniel outside the central library, he stepped into a small corner cafe. The barista greeted him warmly and handed him the seasonal menu. Daniel politely ordered a hot chocolate with less sugar and a toasted cheese sandwich. While waiting, he asked the staff for the Wi-Fi password and the nearest bus stop. Ten minutes later, the rain stopped, and Daniel left with a warm drink and clear directions home.',
    comprehensionQuestions: [
      'What did Daniel order at the cafe and what special request did he make?',
      'What two pieces of information did he ask the staff for?'
    ],
    speakingTask: {
      title: 'Roleplay: Customer & Friendly Barista',
      instructions: 'Perankan skenario memesan 2 item menu dan menanyakan lokasi toilet atau stasiun terdekat.',
      usefulPhrases: [
        'Excuse me, could I order...',
        'Could you make it less sweet, please?',
        'Pardon me, where is the nearest...?'
      ],
      partnerPrompts: [
        'Confirm the order price and ask "For here or takeaway?"',
        'Give simple directions using "Turn left" or "Next to".'
      ]
    },
    miniQuiz: [
      {
        question: 'Which sentence is the most polite way to order coffee?',
        options: ['Give me coffee.', 'I want coffee now.', 'Could I have an iced coffee, please?', 'Coffee for me!'],
        answerIndex: 2
      },
      {
        question: 'What does "for here or takeaway" mean?',
        options: ['Hot or cold', 'Dine in or bring home', 'Cash or card', 'Small or large'],
        answerIndex: 1
      }
    ]
  },
  {
    id: 'mod-beg-3',
    code: 'MOD-B03',
    title: 'Sharing Stories & Weekend Memories',
    subtitle: 'Bercerita tentang pengalaman masa lalu dan rencana akhir pekan menggunakan Past & Future sederhana.',
    level: 'beginner',
    estimatedMinutes: 60,
    objectives: [
      'Menceritakan kejadian akhir pekan lalu memakai Past Tense sederhana.',
      'Menggunakan kata penghubung urutan: First, Then, After that, Finally.',
      'Menjelaskan rencana akhir pekan depan dengan "I am going to...".'
    ],
    warmUpQuestions: [
      'What was one small good thing that happened to you last week?',
      'What are you going to do this coming Saturday?'
    ],
    vocabulary: [
      { term: 'Memorable', partOfSpeech: 'adjective', meaning: 'Berkesan / tak terlupakan', example: 'Our trip to Malang was very memorable.' },
      { term: 'Exhausted', partOfSpeech: 'adjective', meaning: 'Sangat lelah', example: 'I felt exhausted after the long hike.' },
      { term: 'Suddenly', partOfSpeech: 'adverb', meaning: 'Tiba-tiba', example: 'Suddenly, it started to rain.' },
      { term: 'Looking forward to', partOfSpeech: 'phrase', meaning: 'Menantikan dengan antusias', example: 'I am looking forward to the holiday.' }
    ],
    readingTitle: 'The Unplanned Mountain Picnic',
    readingPassage:
      'Last Saturday, Rina and her cousins planned a simple picnic near a quiet lake. First, they packed fresh fruit, sandwiches, and a large blue blanket. When they arrived, however, the picnic area was closed for maintenance. Instead of going home disappointed, they drove ten minutes uphill and discovered a scenic viewpoint overlooking green tea fields. They laughed, took dozens of photos, and agreed it was the best unplanned trip ever.',
    comprehensionQuestions: [
      'Why couldn’t Rina and her cousins stay at their original picnic spot?',
      'How did they turn the problem into a fun memory?'
    ],
    speakingTask: {
      title: 'Storytelling Circle: 4-Sentence Memory',
      instructions: 'Ceritakan 1 momen seru atau lucu di masa lalu memakai 4 kalimat dengan urutan First, Then, Suddenly, Finally.',
      usefulPhrases: [
        'Last weekend, I went to...',
        'At first, everything went smoothly, until...',
        'In the end, we felt so happy because...'
      ],
      partnerPrompts: [
        'Ask one follow-up "Who" or "Where" question.',
        'Share one word to describe how the story sounded.'
      ]
    },
    miniQuiz: [
      {
        question: 'Choose the correct Past Tense verb: "Yesterday, we ____ fresh orange juice."',
        options: ['drink', 'drank', 'drinking', 'drinks'],
        answerIndex: 1
      },
      {
        question: 'Which phrase expresses excitement about a future plan?',
        options: ['I forgot about it.', 'I am looking forward to it.', 'It happened last year.', 'Never mind.'],
        answerIndex: 1
      }
    ]
  },

  // ================= INTERMEDIATE (3 MODULES) =================
  {
    id: 'mod-int-1',
    code: 'MOD-I01',
    title: 'Academic Presentations & Opinion Framing',
    subtitle: 'Menyampaikan opini terstruktur dan presentasi singkat untuk mahasiswa & profesional muda.',
    level: 'intermediate',
    estimatedMinutes: 75,
    objectives: [
      'Menyusun argumen dengan pola PREP (Point, Reason, Example, Point).',
      'Menggunakan frasa transisi akademik yang natural.',
      'Menjawab pertanyaan audiens dengan tenang dan terstruktur.'
    ],
    warmUpQuestions: [
      'What makes a class presentation engaging instead of boring?',
      'Do you prefer working on group projects or individual assignments? Why?'
    ],
    vocabulary: [
      { term: 'From my perspective', partOfSpeech: 'phrase', meaning: 'Dari sudut pandang saya', example: 'From my perspective, hybrid classes offer great flexibility.' },
      { term: 'Evidence', partOfSpeech: 'noun', meaning: 'Bukti / data pendukung', example: 'We need clear evidence to support this claim.' },
      { term: 'Summarize', partOfSpeech: 'verb', meaning: 'Merangkum', example: 'To summarize, consistent practice builds fluency.' },
      { term: 'On the other hand', partOfSpeech: 'connector', meaning: 'Di sisi lain', example: 'On the other hand, screen fatigue is a real concern.' }
    ],
    readingTitle: 'Why Structure Beats Speed in Public Speaking',
    readingPassage:
      'Many university students believe that speaking fast equals sounding fluent. In reality, experienced communicators prioritize clarity and structure over raw speed. Using a simple framework—stating your main point, offering one concrete reason, illustrating with a real-life example, and restating your takeaway—helps listeners retain up to twice as much information. Pausing briefly between key ideas also gives your audience time to process your message and projects natural confidence.',
    comprehensionQuestions: [
      'Why is speaking too fast often less effective than using a clear structure?',
      'What are the four steps of the framework mentioned in the passage?'
    ],
    speakingTask: {
      title: '90-Second Mini Presentation (PREP Method)',
      instructions: 'Pilih topik: "Should university exams be replaced by real-world projects?" lalu sampaikan argumen 90 detik dengan pola PREP.',
      usefulPhrases: [
        'I firmly believe that...',
        'The primary reason is...',
        'A clear example of this can be seen in...',
        'To wrap up my point...'
      ],
      partnerPrompts: [
        'Give one specific compliment on their structure.',
        'Ask one challenging "What if..." follow-up question.'
      ]
    },
    miniQuiz: [
      {
        question: 'Which connector introduces a contrasting viewpoint?',
        options: ['Furthermore', 'On the other hand', 'For instance', 'Therefore'],
        answerIndex: 1
      },
      {
        question: 'Fix the common mistake: "I am agree with your opinion."',
        options: ['I agreeing with your opinion.', 'I agree with your opinion.', 'I am agreed your opinion.', 'I do agreeing with you.'],
        answerIndex: 1
      }
    ]
  },
  {
    id: 'mod-int-2',
    code: 'MOD-I02',
    title: 'Job Interview & Career Readiness Bootcamp',
    subtitle: 'Simulasi wawancara kerja & magang: menjawab "Tell me about yourself" dan metode STAR.',
    level: 'intermediate',
    estimatedMinutes: 75,
    objectives: [
      'Menjawab pertanyaan klasik wawancara kerja dengan percaya diri.',
      'Menjelaskan pengalaman organisasi/proyek dengan metode STAR (Situation, Task, Action, Result).',
      'Mengajukan pertanyaan cerdas kepada pewawancara di akhir sesi.'
    ],
    warmUpQuestions: [
      'What is one strength you would highlight in an internship interview?',
      'Why do you think many candidates feel nervous during "Tell me about yourself"?'
    ],
    vocabulary: [
      { term: 'Collaborate', partOfSpeech: 'verb', meaning: 'Berkolaborasi', example: 'I collaborated with four teammates to launch the event.' },
      { term: 'Initiative', partOfSpeech: 'noun', meaning: 'Inisiatif', example: 'She took the initiative to redesign the workflow.' },
      { term: 'Track record', partOfSpeech: 'noun phrase', meaning: 'Rekam jejak', example: 'He has a strong track record in student leadership.' },
      { term: 'Adaptable', partOfSpeech: 'adjective', meaning: 'Mudah beradaptasi', example: 'Being adaptable helps me thrive in fast-paced teams.' }
    ],
    readingTitle: 'Turning Student Projects into Interview Stories',
    readingPassage:
      'Fresh graduates often worry that they lack full-time corporate experience. However, hiring managers value how you solve problems more than your job title. Campus organizations, part-time tutoring, and capstone projects provide rich material when framed using the STAR method. Instead of saying "I was a committee member," explain the challenge your team faced, the specific action you took, and the measurable result you achieved.',
    comprehensionQuestions: [
      'What do hiring managers value more than previous job titles?',
      'How does the STAR method improve an interview answer?'
    ],
    speakingTask: {
      title: 'Mock Interview: Candidate vs HR Recruiter',
      instructions: 'Lakukan simulasi wawancara 3 menit secara berpasangan: 1 pertanyaan pembuka, 1 pertanyaan STAR, dan 1 pertanyaan penutup dari kandidat.',
      usefulPhrases: [
        'I am a final-year student passionate about...',
        'In that situation, my responsibility was to...',
        'As a result, we improved efficiency by...'
      ],
      partnerPrompts: [
        'Ask: "Tell me about a time you handled a tight deadline."',
        'Ask: "Do you have any questions for our team?"'
      ]
    },
    miniQuiz: [
      {
        question: 'In the STAR method, what does "R" stand for?',
        options: ['Reason', 'Result', 'Review', 'Responsibility'],
        answerIndex: 1
      },
      {
        question: 'Choose the strongest interview phrasing:',
        options: [
          'I just helped a little bit.',
          'I coordinated a team of 5 to increase sign-ups by 30%.',
          'I don’t remember what I did.',
          'Everyone did the same thing.'
        ],
        answerIndex: 1
      }
    ]
  },
  {
    id: 'mod-int-3',
    code: 'MOD-I03',
    title: 'Digital Wellness, Media & Modern Habits',
    subtitle: 'Diskusi kritis tentang dampak media sosial, produktivitas digital, dan keseimbangan hidup mahasiswa.',
    level: 'intermediate',
    estimatedMinutes: 75,
    objectives: [
      'Membandingkan manfaat dan risiko teknologi menggunakan kalimat kondisional.',
      'Menyampaikan solusi praktis dengan modal verbs (should, ought to, might).',
      'Berlatih debat ringan pro & kontra secara berpasangan.'
    ],
    warmUpQuestions: [
      'How many hours a day do you estimate you spend on your smartphone?',
      'Which app helps your learning most, and which one distracts you most?'
    ],
    vocabulary: [
      { term: 'Algorithm', partOfSpeech: 'noun', meaning: 'Algoritma', example: 'Social media algorithms keep users scrolling longer.' },
      { term: 'Mindful', partOfSpeech: 'adjective', meaning: 'Sadar penuh / bijak', example: 'We should be more mindful of our screen time.' },
      { term: 'Distraction', partOfSpeech: 'noun', meaning: 'Gangguan fokus', example: 'Constant notifications are a major distraction.' },
      { term: 'Productivity', partOfSpeech: 'noun', meaning: 'Produktivitas', example: 'Turning off alerts boosted my study productivity.' }
    ],
    readingTitle: 'Reclaiming Deep Focus in a Notification-Driven World',
    readingPassage:
      'Researchers have found that even a brief glance at a smartphone notification can take over twenty minutes of recovery time to regain deep concentration. For university students balancing lectures, readings, and part-time work, fragmented attention silently lowers retention. Fortunately, small environmental changes—such as keeping phones in another room during study blocks or scheduling fixed social media windows—can dramatically restore mental clarity without abandoning digital tools altogether.',
    comprehensionQuestions: [
      'What happens to deep concentration after glancing at a notification?',
      'Name two practical habits suggested to restore mental clarity.'
    ],
    speakingTask: {
      title: 'Mini Debate: Smartphone-Free Study Zones',
      instructions: 'Pembicara A mendukung larangan HP saat kelas berlangsung; Pembicara B berargumen HP tetap dibutuhkan untuk riset cepat.',
      usefulPhrases: [
        'While I see your point about..., we cannot ignore...',
        'If students use phones wisely, they can...',
        'A balanced compromise would be...'
      ],
      partnerPrompts: [
        'Summarize your partner’s strongest point before replying.',
        'Agree on one practical rule both sides support.'
      ]
    },
    miniQuiz: [
      {
        question: 'Complete Conditional Type 1: "If we turn off notifications, we ____ faster."',
        options: ['will focus', 'focused', 'focusing', 'had focused'],
        answerIndex: 0
      },
      {
        question: 'What is the closest meaning to "fragmented attention"?',
        options: ['Deep concentration', 'Broken/scattered focus', 'Photographic memory', 'Long sleep'],
        answerIndex: 1
      }
    ]
  },

  // ================= ADVANCED (3 MODULES) =================
  {
    id: 'mod-adv-1',
    code: 'MOD-A01',
    title: 'Executive Negotiation & Diplomatic Disagreement',
    subtitle: 'Teknik negosiasi tingkat lanjut, menyanggah secara diplomatis, dan membangun kesepakatan strategis.',
    level: 'advanced',
    estimatedMinutes: 90,
    objectives: [
      'Menyampaikan ketidaksetujuan secara elegan tanpa memicu konflik.',
      'Menggunakan hedging language dan conditional clauses dalam negosiasi.',
      'Mencapai kesepakatan win-win dalam skenario bisnis/akademik.'
    ],
    warmUpQuestions: [
      'Why can blunt disagreement damage long-term collaboration?',
      'Recall a time when compromising led to a better outcome than winning alone.'
    ],
    vocabulary: [
      { term: 'Reciprocal', partOfSpeech: 'adjective', meaning: 'Timbal balik / saling menguntungkan', example: 'We aim for a reciprocal partnership.' },
      { term: 'Mitigate', partOfSpeech: 'verb', meaning: 'Mengurangi dampak risiko', example: 'How can we mitigate the financial risk?' },
      { term: 'Concession', partOfSpeech: 'noun', meaning: 'Konsesi / kelonggaran', example: 'Both parties made minor concessions to close the deal.' },
      { term: 'Feasible', partOfSpeech: 'adjective', meaning: 'Layak / mungkin dilakukan', example: 'Is that timeline feasible for your engineering team?' }
    ],
    readingTitle: 'Principled Negotiation Beyond Fixed Positions',
    readingPassage:
      'Traditional bargaining often traps negotiators in rigid positions, where one side’s gain feels like the other’s defeat. Principled negotiation shifts the focus from defending demands to uncovering underlying interests. By asking calibrated questions—such as "What constraints are shaping your deadline?"—skilled leaders uncover creative trade-offs that expand value for every stakeholder involved.',
    comprehensionQuestions: [
      'How does principled negotiation differ from traditional positional bargaining?',
      'What role do calibrated questions play in uncovering creative trade-offs?'
    ],
    speakingTask: {
      title: 'Boardroom Simulation: Budget & Deadline Negotiation',
      instructions: 'Perankan negosiasi antara Project Lead (minta tambahan waktu 2 minggu) dan Client Director (ingin rilis sesuai jadwal awal).',
      usefulPhrases: [
        'I appreciate the urgency behind that deadline; however...',
        'Would you be open to a phased rollout if we...?',
        'Provided that we safeguard quality, we could...'
      ],
      partnerPrompts: [
        'Challenge one assumption diplomatically.',
        'Propose a conditional compromise using "Provided that..."'
      ]
    },
    miniQuiz: [
      {
        question: 'Choose the most diplomatic disagreement:',
        options: [
          'That idea makes no sense.',
          'You are ignoring the budget.',
          'I see the appeal of that approach; however, we may face budget constraints.',
          'No way we can do that.'
        ],
        answerIndex: 2
      },
      {
        question: 'Complete the Inversion: "Not only ____ the deadline tight, but resources are also limited."',
        options: ['is', 'are', 'does', 'was'],
        answerIndex: 0
      }
    ]
  },
  {
    id: 'mod-adv-2',
    code: 'MOD-A02',
    title: 'AI Ethics, Innovation & Future of Work',
    subtitle: 'Analisis kritis mengenai etika kecerdasan buatan, disrupsi pasar kerja, dan kebijakan publik.',
    level: 'advanced',
    estimatedMinutes: 90,
    objectives: [
      'Mengevaluasi isu etika teknologi dengan kosakata akademik presisi.',
      'Menyusun argumen bernuansa (nuanced stance) yang mempertimbangkan risiko & peluang.',
      'Memparafrasekan argumen kompleks secara lisan.'
    ],
    warmUpQuestions: [
      'Which human skills become MORE valuable as AI tools grow stronger?',
      'Should creative works generated by AI receive the same copyright protection?'
    ],
    vocabulary: [
      { term: 'Ubiquitous', partOfSpeech: 'adjective', meaning: 'Ada di mana-mana', example: 'AI assistants have become ubiquitous in knowledge work.' },
      { term: 'Accountability', partOfSpeech: 'noun', meaning: 'Akuntabilitas / pertanggungjawaban', example: 'Who holds accountability when an algorithm errs?' },
      { term: 'Double-edged sword', partOfSpeech: 'idiom', meaning: 'Pisau bermata dua', example: 'Automation is a double-edged sword for entry-level roles.' },
      { term: 'Unprecedented', partOfSpeech: 'adjective', meaning: 'Belum pernah terjadi sebelumnya', example: 'Generative models evolve at an unprecedented pace.' }
    ],
    readingTitle: 'Designing Human-Centered Guardrails for AI',
    readingPassage:
      'As autonomous systems increasingly influence hiring, healthcare diagnostics, and university grading, technical capability can no longer be evaluated separately from ethical accountability. Critics warn that opaque algorithms risk amplifying historical biases at scale, whereas proponents emphasize unprecedented gains in accessibility and efficiency. Forward-thinking institutions therefore advocate transparent auditing frameworks that keep human judgment firmly in the loop.',
    comprehensionQuestions: [
      'What tension exists between critics and proponents of autonomous systems?',
      'Why do institutions advocate keeping "human judgment in the loop"?'
    ],
    speakingTask: {
      title: 'Panel Defense: Regulating AI in Higher Education',
      instructions: 'Sampaikan pidato 2 menit sebagai panelis ahli tentang kebijakan penggunaan AI di kampus, lalu jawab 2 pertanyaan kritis.',
      usefulPhrases: [
        'Rather than adopting a binary view...',
        'The crux of the ethical dilemma lies in...',
        'Longitudinal oversight is indispensable because...'
      ],
      partnerPrompts: [
        'Play a skeptical journalist and ask about enforcement.',
        'Ask for one concrete policy safeguard.'
      ]
    },
    miniQuiz: [
      {
        question: 'What does "transparent auditing framework" imply?',
        options: [
          'Hiding how software works',
          'Openly inspectable rules to verify fairness and accuracy',
          'Banning all computers',
          'Deleting user feedback'
        ],
        answerIndex: 1
      },
      {
        question: 'Select the accurate Third Conditional:',
        options: [
          'If they tested the model, it wouldn’t fail.',
          'If they had audited the dataset earlier, the bias would have been prevented.',
          'If they audit it, it was fine.',
          'Had they audit it, it will pass.'
        ],
        answerIndex: 1
      }
    ]
  },
  {
    id: 'mod-adv-3',
    code: 'MOD-A03',
    title: 'Startup Pitching, Storytelling & Persuasive Rhetoric',
    subtitle: 'Menyusun pitch startup berbahasa Inggris, teknik storytelling persuasif, dan menghadapi Q&A investor.',
    level: 'advanced',
    estimatedMinutes: 90,
    objectives: [
      'Menyampaikan Value Proposition secara tajam dalam 60 detik.',
      'Menggunakan metafora dan rhetorical devices untuk memikat audiens.',
      'Merespons pertanyaan kritis tentang skalabilitas dan model bisnis.'
    ],
    warmUpQuestions: [
      'What makes a 60-second pitch unforgettable compared to a 20-slide deck?',
      'What everyday problem around campus deserves a startup solution?'
    ],
    vocabulary: [
      { term: 'Value proposition', partOfSpeech: 'noun phrase', meaning: 'Nilai utama yang ditawarkan', example: 'Our value proposition is affordable 1-on-1 fluency practice.' },
      { term: 'Scalability', partOfSpeech: 'noun', meaning: 'Kemampuan berkembang besar', example: 'Investors look closely at software scalability.' },
      { term: 'Pain point', partOfSpeech: 'noun phrase', meaning: 'Masalah utama pengguna', example: 'We solve the biggest pain point for busy tutors.' },
      { term: 'Competitive edge', partOfSpeech: 'noun phrase', meaning: 'Keunggulan bersaing', example: 'Localized content gives us a clear competitive edge.' }
    ],
    readingTitle: 'Why Great Founders Pitch Problems Before Products',
    readingPassage:
      'Amateur pitches often begin with an exhaustive tour of technical features, leaving investors wondering why anyone should care. Seasoned founders reverse that order: they open with a vivid human pain point that listeners immediately recognize. Once the urgency of the problem is undeniable, the product emerges naturally as the inevitable bridge to a better future—backed by clear traction and unit economics.',
    comprehensionQuestions: [
      'What mistake do amateur pitchers commonly make at the start?',
      'Why is establishing the user’s pain point first so persuasive?'
    ],
    speakingTask: {
      title: '90-Second Elevator Pitch + Investor Q&A',
      instructions: 'Presentasikan ide produk/jasa edukasi selama 60–90 detik (Hook → Problem → Solution → Edge), lalu hadapi 2 pertanyaan investor.',
      usefulPhrases: [
        'Imagine a world where...',
        'The core bottleneck we observed is...',
        'What differentiates us from incumbents is...'
      ],
      partnerPrompts: [
        'Ask: "How do you acquire your first 100 paying customers?"',
        'Ask: "What prevents a larger competitor from copying this?"'
      ]
    },
    miniQuiz: [
      {
        question: 'Which opening hook is most aligned with the reading passage?',
        options: [
          'Our app uses React version 19 and Tailwind CSS.',
          'Every week, English tutors waste 4 hours building slides manually—here is how we eliminate that.',
          'Thank you for reading slide one.',
          'We want one million dollars today.'
        ],
        answerIndex: 1
      },
      {
        question: 'What is the best meaning of "competitive edge"?',
        options: ['A sharp desk corner', 'A distinct advantage over rivals', 'High marketing expenses', 'A legal dispute'],
        answerIndex: 1
      }
    ]
  }
];
