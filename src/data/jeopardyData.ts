import { ProficiencyLevel } from '../types';

export interface JeopardyQuestion {
  id: string;
  category: 'Grammar' | 'Vocabulary' | 'Speaking' | 'Listening' | 'Idiom & Culture';
  points: 100 | 200 | 300 | 400;
  level: ProficiencyLevel;
  prompt: string;
  audioText?: string;
  answer: string;
  explanation: string;
}

export const JEOPARDY_CATEGORIES: JeopardyQuestion['category'][] = [
  'Grammar',
  'Vocabulary',
  'Speaking',
  'Listening',
  'Idiom & Culture'
];

export const JEOPARDY_POINTS: (100 | 200 | 300 | 400)[] = [100, 200, 300, 400];

export const JEOPARDY_QUESTIONS: JeopardyQuestion[] = [
  // ================= BEGINNER =================
  // Grammar
  { id: 'jep-beg-g1', category: 'Grammar', points: 100, level: 'beginner', prompt: 'Lengkapi kalimat: "She ____ to school every morning." (go / goes)', answer: 'goes', explanation: 'Subjek tunggal "She" pada Simple Present Tense memakai verb + s/es (goes).' },
  { id: 'jep-beg-g2', category: 'Grammar', points: 200, level: 'beginner', prompt: 'Ubah menjadi kalimat tanya: "They are happy today."', answer: 'Are they happy today?', explanation: 'Untuk to be "are", pindahkan "Are" ke depan kalimat.' },
  { id: 'jep-beg-g3', category: 'Grammar', points: 300, level: 'beginner', prompt: 'Pilih yang benar: "I ____ a movie yesterday." (watch / watched)', answer: 'watched', explanation: 'Keterangan waktu "yesterday" memakai Past Tense (V2: watched).' },
  { id: 'jep-beg-g4', category: 'Grammar', points: 400, level: 'beginner', prompt: 'Perbaiki kesalahan: "He don’t like spicy food."', answer: 'He doesn’t like spicy food.', explanation: 'Subjek "He" memakai auxiliary "doesn’t", bukan "don’t".' },

  // Vocabulary
  { id: 'jep-beg-v1', category: 'Vocabulary', points: 100, level: 'beginner', prompt: 'Apa bahasa Inggrisnya "Perpustakaan"?', answer: 'Library', explanation: 'Library = perpustakaan (tempat meminjam dan membaca buku).' },
  { id: 'jep-beg-v2', category: 'Vocabulary', points: 200, level: 'beginner', prompt: 'Sebutkan lawan kata (antonym) dari "Expensive"!', answer: 'Cheap / Inexpensive', explanation: 'Expensive (mahal) berlawanan dengan Cheap (murah).' },
  { id: 'jep-beg-v3', category: 'Vocabulary', points: 300, level: 'beginner', prompt: 'Sebutkan 3 kata sifat (adjectives) untuk mendeskripsikan makanan lezat!', answer: 'Delicious, Tasty, Yummy, Savory', explanation: 'Contoh kata sifat makanan: delicious, tasty, yummy, fresh.' },
  { id: 'jep-beg-v4', category: 'Vocabulary', points: 400, level: 'beginner', prompt: 'Apa arti kata "Borrow" dan bedanya dengan "Lend"?', answer: 'Borrow = meminjam, Lend = meminjamkan', explanation: 'You borrow something FROM someone; you lend something TO someone.' },

  // Speaking
  { id: 'jep-beg-s1', category: 'Speaking', points: 100, level: 'beginner', prompt: 'Perkenalkan dirimu dalam 2 kalimat bahasa Inggris (nama & hobi)!', answer: 'Contoh: "Hi, my name is... My hobby is..."', explanation: 'Dinilai guru berdasarkan kejelasan ucapan dan struktur kalimat dasar.' },
  { id: 'jep-beg-s2', category: 'Speaking', points: 200, level: 'beginner', prompt: 'Ucapkan 1 kalimat sopan untuk memesan segelas es teh di kafe!', answer: 'Contoh: "Can I have a glass of iced tea, please?"', explanation: 'Gunakan "Can I have..." atau "I would like..." + "please".' },
  { id: 'jep-beg-s3', category: 'Speaking', points: 300, level: 'beginner', prompt: 'Ceritakan rutinitas pagimu dalam 3 kalimat berurutan (First, Then, Finally)!', answer: 'Contoh: "First I wake up at 6 AM. Then I..."', explanation: 'Melatih penggunaan sequence words secara lisan.' },
  { id: 'jep-beg-s4', category: 'Speaking', points: 400, level: 'beginner', prompt: 'Jelaskan kota atau tempat wisata favoritmu selama 20 detik tanpa berhenti!', answer: 'Penilaian kelancaran berbicara tim selama 20 detik.', explanation: 'Fokus pada keberanian berbicara terus-menerus.' },

  // Listening
  { id: 'jep-beg-l1', category: 'Listening', points: 100, level: 'beginner', prompt: 'Dengarkan audio lalu sebutkan jam berapa kereta berangkat!', audioText: 'Attention please, the morning train to Jakarta will depart at seven thirty.', answer: '7:30 (Seven thirty)', explanation: 'Audio menyebut: "...will depart at seven thirty."' },
  { id: 'jep-beg-l2', category: 'Listening', points: 200, level: 'beginner', prompt: 'Dengarkan audio lalu sebutkan warna tas yang hilang!', audioText: 'Excuse me, I lost my small blue backpack near the cafeteria.', answer: 'Blue (Biru)', explanation: 'Audio menyebut: "small blue backpack".' },
  { id: 'jep-beg-l3', category: 'Listening', points: 300, level: 'beginner', prompt: 'Dengarkan audio lalu sebutkan apa yang dipesan pelanggan!', audioText: 'Hello, I would like two chicken sandwiches and one orange juice, please.', answer: 'Two chicken sandwiches and one orange juice', explanation: 'Pelanggan memesan 2 sandwich ayam dan 1 jus jeruk.' },
  { id: 'jep-beg-l4', category: 'Listening', points: 400, level: 'beginner', prompt: 'Dengarkan audio lalu ulangi kalimatnya dengan pengucapan yang tepat!', audioText: 'Practice makes progress, so never be afraid to speak English every day.', answer: 'Practice makes progress, so never be afraid to speak English every day.', explanation: 'Melatih ketajaman mendengar dan meniru intonasi.' },

  // Idiom & Culture
  { id: 'jep-beg-i1', category: 'Idiom & Culture', points: 100, level: 'beginner', prompt: 'Apa arti ungkapan sehari-hari "Good luck!"?', answer: 'Semoga berhasil / Semoga beruntung!', explanation: 'Digunakan untuk menyemangati seseorang sebelum ujian atau tampil.' },
  { id: 'jep-beg-i2', category: 'Idiom & Culture', points: 200, level: 'beginner', prompt: 'Jika seseorang berkata "Thank you very much", sebutkan 2 balasan yang sopan!', answer: 'You’re welcome / My pleasure / No problem / Anytime', explanation: 'Balasan sopan paling umum dalam percakapan sehari-hari.' },
  { id: 'jep-beg-i3', category: 'Idiom & Culture', points: 300, level: 'beginner', prompt: 'Apa arti ungkapan "Piece of cake"?', answer: 'Sesuatu yang sangat mudah dilakukan!', explanation: '"The English quiz was a piece of cake!" = Kuisnya sangat mudah.' },
  { id: 'jep-beg-i4', category: 'Idiom & Culture', points: 400, level: 'beginner', prompt: 'Apa arti ungkapan "Break a leg" saat teman mau tampil di panggung?', answer: 'Semoga sukses tampilnya!', explanation: 'Idiom populer di dunia pertunjukan yang berarti mendoakan keberhasilan.' },

  // ================= INTERMEDIATE =================
  // Grammar
  { id: 'jep-int-g1', category: 'Grammar', points: 100, level: 'intermediate', prompt: 'Lengkapi Present Perfect: "She ____ lived in Bandung for five years." (has / have)', answer: 'has', explanation: 'Subjek "She" menggunakan "has + V3 (lived)".' },
  { id: 'jep-int-g2', category: 'Grammar', points: 200, level: 'intermediate', prompt: 'Ubah ke kalimat pasif: "The chef cooked a delicious meal."', answer: 'A delicious meal was cooked by the chef.', explanation: 'Passive Past Tense: Object + was/were + V3 + by Subject.' },
  { id: 'jep-int-g3', category: 'Grammar', points: 300, level: 'intermediate', prompt: 'Lengkapi Conditional Type 2: "If I ____ rich, I would travel around the world."', answer: 'were (atau was dalam informal)', explanation: 'Conditional Type 2 (khayalan masa kini) menggunakan Simple Past / "were".' },
  { id: 'jep-int-g4', category: 'Grammar', points: 400, level: 'intermediate', prompt: 'Perbaiki kalimat: "Despite of the heavy rain, we arrived on time."', answer: 'Despite the heavy rain, we arrived on time. (atau In spite of...)', explanation: '"Despite" tidak diikuti "of". Gunakan "Despite" atau "In spite of".' },

  // Vocabulary
  { id: 'jep-int-v1', category: 'Vocabulary', points: 100, level: 'intermediate', prompt: 'Apa sinonim kata "Huge" atau "Enormous"?', answer: 'Gigantic / Massive / Immense', explanation: 'Semua kata tersebut berarti sangat besar.' },
  { id: 'jep-int-v2', category: 'Vocabulary', points: 200, level: 'intermediate', prompt: 'Apa arti kata "Postpone" dalam konteks jadwal rapat?', answer: 'Menunda', explanation: 'Sinonimnya adalah "put off" atau "delay".' },
  { id: 'jep-int-v3', category: 'Vocabulary', points: 300, level: 'intermediate', prompt: 'Lengkapi kolokasi yang tepat: "____ a decision" (do / make)', answer: 'make a decision', explanation: 'Dalam bahasa Inggris, kolokasi yang benar adalah "make a decision".' },
  { id: 'jep-int-v4', category: 'Vocabulary', points: 400, level: 'intermediate', prompt: 'Jelaskan perbedaan antara "Affect" dan "Effect"!', answer: 'Affect = kata kerja (memengaruhi), Effect = kata benda (dampak/efek)', explanation: 'Contoh: "Rain affects traffic" vs "The effect of rain".' },

  // Speaking
  { id: 'jep-int-s1', category: 'Speaking', points: 100, level: 'intermediate', prompt: 'Sampaikan pendapatmu dengan sopan: lebih pilih belajar pagi atau malam?', answer: 'Contoh: "In my opinion, studying in the morning is better because..."', explanation: 'Gunakan frasa pendapat + 1 alasan jelas.' },
  { id: 'jep-int-s2', category: 'Speaking', points: 200, level: 'intermediate', prompt: 'Tolak ajakan teman dengan sopan dan tawarkan waktu pengganti!', answer: 'Contoh: "I’d love to, but I’m busy today. How about tomorrow?"', explanation: 'Menolak sopan disertai alternatif jadwal.' },
  { id: 'jep-int-s3', category: 'Speaking', points: 300, level: 'intermediate', prompt: 'Ceritakan pengalaman tak terduga saat bepergian dalam 30 detik!', answer: 'Penilaian alur cerita (awal, kejadian, akhir) dalam Past Tense.', explanation: 'Gunakan Past Tense dengan transisi yang jelas.' },
  { id: 'jep-int-s4', category: 'Speaking', points: 400, level: 'intermediate', prompt: 'Promosikan sebuah produk fiktif (misal: pena ajaib) selama 30 detik agar kelas tertarik membelinya!', answer: 'Pitching persuasif dengan minimal 3 keunggulan produk.', explanation: 'Melatih persuasi dan intonasi antusias.' },

  // Listening
  { id: 'jep-int-l1', category: 'Listening', points: 100, level: 'intermediate', prompt: 'Dengarkan pengumuman lalu sebutkan gerbang keberangkatan yang baru!', audioText: 'Passengers on flight GA 402, please note that boarding has moved from Gate 5 to Gate 12.', answer: 'Gate 12', explanation: 'Boarding dipindahkan dari Gate 5 ke Gate 12.' },
  { id: 'jep-int-l2', category: 'Listening', points: 200, level: 'intermediate', prompt: 'Dengarkan audio lalu sebutkan mengapa rapat dipindahkan ke hari Kamis!', audioText: 'Since our marketing director is attending a conference on Wednesday, we decided to reschedule the meeting to Thursday morning.', answer: 'Karena marketing director menghadiri konferensi di hari Rabu.', explanation: 'Alasan perubahan jadwal dijelaskan di klausa pertama.' },
  { id: 'jep-int-l3', category: 'Listening', points: 300, level: 'intermediate', prompt: 'Dengarkan audio lalu sebutkan 2 saran yang diberikan pembicara!', audioText: 'To improve your speaking fluency, try recording yourself for two minutes daily and shadowing native speakers.', answer: 'Rekam suara sendiri 2 menit setiap hari & lakukan shadowing.', explanation: 'Dua tips praktis: recording yourself & shadowing.' },
  { id: 'jep-int-l4', category: 'Listening', points: 400, level: 'intermediate', prompt: 'Dengarkan audio dan simpulkan inti pesannya dalam 1 kalimat bahasa Inggris!', audioText: 'Success rarely comes from one dramatic moment; instead, it grows quietly from small consistent habits.', answer: 'Consistency / small daily habits lead to success.', explanation: 'Melatih kemampuan merangkum ide pokok dari audio.' },

  // Idiom & Culture
  { id: 'jep-int-i1', category: 'Idiom & Culture', points: 100, level: 'intermediate', prompt: 'Apa arti idiom "Hit the books"?', answer: 'Belajar dengan giat / serius belajar!', explanation: 'Contoh: "I have an exam tomorrow, so I need to hit the books tonight."' },
  { id: 'jep-int-i2', category: 'Idiom & Culture', points: 200, level: 'intermediate', prompt: 'Apa arti idiom "Once in a blue moon"?', answer: 'Sangat jarang terjadi!', explanation: 'Digunakan untuk hal yang hampir tidak pernah atau sangat jarang dilakukan.' },
  { id: 'jep-int-i3', category: 'Idiom & Culture', points: 300, level: 'intermediate', prompt: 'Apa arti idiom "Under the weather"?', answer: 'Merasa kurang sehat / agak sakit.', explanation: '"I am feeling a bit under the weather today."' },
  { id: 'jep-int-i4', category: 'Idiom & Culture', points: 400, level: 'intermediate', prompt: 'Apa arti idiom "Bite the bullet"?', answer: 'Memberanikan diri menghadapi situasi sulit yang tak terhindarkan.', explanation: 'Dipakai saat harus melakukan hal berat dengan berani.' },

  // ================= ADVANCED =================
  // Grammar
  { id: 'jep-adv-g1', category: 'Grammar', points: 100, level: 'advanced', prompt: 'Lengkapi Inversion: "Never ____ I seen such an inspiring presentation."', answer: 'have', explanation: 'Inversion setelah kata negatif di awal kalimat: Never + auxiliary (have) + Subject + V3.' },
  { id: 'jep-adv-g2', category: 'Grammar', points: 200, level: 'advanced', prompt: 'Ubah ke Third Conditional: "He missed the flight because he woke up late."', answer: 'If he hadn’t woken up late, he wouldn’t have missed the flight.', explanation: 'Third Conditional (If + had V3, would have + V3) untuk penyesalan masa lalu.' },
  { id: 'jep-adv-g3', category: 'Grammar', points: 300, level: 'advanced', prompt: 'Perbaiki dangling modifier: "Walking down the street, the skyscrapers looked enormous."', answer: 'Walking down the street, I saw that the skyscrapers looked enormous.', explanation: 'Subjek klausa utama harus pelaku dari aksi "Walking down the street".' },
  { id: 'jep-adv-g4', category: 'Grammar', points: 400, level: 'advanced', prompt: 'Buat 1 kalimat menggunakan Subjunctive setelah "It is essential that..."!', answer: 'Contoh: "It is essential that every student submit the report on time."', explanation: 'Subjunctive memakai bare infinitive (submit, tanpa -s) setelah "that".' },

  // Vocabulary
  { id: 'jep-adv-v1', category: 'Vocabulary', points: 100, level: 'advanced', prompt: 'Apa arti kata "Ubiquitous"?', answer: 'Ada di mana-mana / sangat umum ditemukan.', explanation: 'Contoh: "Smartphones have become ubiquitous in modern society."' },
  { id: 'jep-adv-v2', category: 'Vocabulary', points: 200, level: 'advanced', prompt: 'Berikan 1 sinonim formal untuk kata "Solve" (masalah)!', answer: 'Mitigate / Resolve / Rectify / Alleviate', explanation: 'Kosakata akademik untuk menyampaikan penyelesaian masalah.' },
  { id: 'jep-adv-v3', category: 'Vocabulary', points: 300, level: 'advanced', prompt: 'Apa arti kata "Pragmatic" dan berikan 1 contoh kalimatnya!', answer: 'Praktis, realistis, berorientasi hasil nyata.', explanation: 'Lawan dari terlalu teoritis atau idealis tanpa eksekusi.' },
  { id: 'jep-adv-v4', category: 'Vocabulary', points: 400, level: 'advanced', prompt: 'Jelaskan perbedaan nuansa antara "Frugal" dan "Stingy"!', answer: 'Frugal = hemat secara bijak (positif); Stingy = pelit/kikir (negatif).', explanation: 'Penting dalam pemilihan diksi (connotation) bahasa Inggris tingkat lanjut.' },

  // Speaking
  { id: 'jep-adv-s1', category: 'Speaking', points: 100, level: 'advanced', prompt: 'Berikan 1 kalimat diplomatis untuk tidak setuju dengan ide rekan kerja di rapat!', answer: 'Contoh: "I see your point; however, have we considered..."', explanation: 'Menjaga kesopanan profesional saat menyampaikan sanggahan.' },
  { id: 'jep-adv-s2', category: 'Speaking', points: 200, level: 'advanced', prompt: 'Jelaskan kelebihan dan risiko AI dalam pendidikan dalam 30 detik!', answer: 'Penilaian argumen seimbang (pros & cons) dengan transisi formal.', explanation: 'Melatih critical thinking & balanced argument.' },
  { id: 'jep-adv-s3', category: 'Speaking', points: 300, level: 'advanced', prompt: 'Berikan pidato pembuka 30 detik sebagai pembicara utama di konferensi pemuda!', answer: 'Pembukaan kuat dengan hook, tujuan, dan ajakan inspiratif.', explanation: 'Fokus pada retorika, jeda dramatis, dan diksi.' },
  { id: 'jep-adv-s4', category: 'Speaking', points: 400, level: 'advanced', prompt: 'Lakukan 1 sanggahan (rebuttal) cepat terhadap pernyataan: "Grades are the only measure of intelligence."', answer: 'Sanggahan logis disertai 1 contoh nyata (kreativitas, EQ, dll).', explanation: 'Melatih respons debat spontan tingkat lanjut.' },

  // Listening
  { id: 'jep-adv-l1', category: 'Listening', points: 100, level: 'advanced', prompt: 'Dengarkan pernyataan berikut dan sebutkan fokus utamanya!', audioText: 'While automation boosts operational efficiency, long-term competitiveness still hinges on human creativity and adaptability.', answer: 'Efisiensi oleh otomasi tetap membutuhkan kreativitas & adaptasi manusia.', explanation: 'Menguji pemahaman kalimat kontras ("While...").' },
  { id: 'jep-adv-l2', category: 'Listening', points: 200, level: 'advanced', prompt: 'Dengarkan audio lalu sebutkan risiko yang disebutkan pembicara!', audioText: 'Expanding too aggressively without validating unit economics often leads promising startups into unsustainable cash burn.', answer: 'Cash burn yang tidak berkelanjutan akibat ekspansi terlalu cepat.', explanation: 'Fokus pada istilah bisnis "unit economics" dan "cash burn".' },
  { id: 'jep-adv-l3', category: 'Listening', points: 300, level: 'advanced', prompt: 'Dengarkan audio lalu sebutkan nada (tone) pembicaranya: optimis, skeptis, atau netral?', audioText: 'Although the preliminary policy sounds ambitious on paper, past implementation gaps give us strong reasons to remain cautious.', answer: 'Skeptis / Hati-hati (Cautious)', explanation: 'Kata kunci: "implementation gaps", "remain cautious".' },
  { id: 'jep-adv-l4', category: 'Listening', points: 400, level: 'advanced', prompt: 'Dengarkan audio lalu parafrasekan ide utamanya dengan kata-katamu sendiri!', audioText: 'True leadership is measured not by how loudly one commands in calm waters, but by how steadily one navigates uncertainty.', answer: 'Kepemimpinan sejati terlihat dari ketenangan menghadapi ketidakpastian.', explanation: 'Melatih kemampuan parafrase dan pemahaman metafora.' },

  // Idiom & Culture
  { id: 'jep-adv-i1', category: 'Idiom & Culture', points: 100, level: 'advanced', prompt: 'Apa arti idiom bisnis "Think outside the box"?', answer: 'Berpikir kreatif dan inovatif di luar cara-cara biasa.', explanation: 'Sering dipakai dalam sesi brainstorming tim.' },
  { id: 'jep-adv-i2', category: 'Idiom & Culture', points: 200, level: 'advanced', prompt: 'Apa arti ungkapan "The devil is in the details"?', answer: 'Hal-hal kecil/detail yang sering terlewat bisa menentukan keberhasilan atau masalah besar.', explanation: 'Mengingatkan agar teliti pada rincian kontrak atau rencana.' },
  { id: 'jep-adv-i3', category: 'Idiom & Culture', points: 300, level: 'advanced', prompt: 'Apa arti idiom "Throw caution to the wind"?', answer: 'Mengambil risiko besar tanpa terlalu khawatir akan akibatnya.', explanation: 'Dipakai saat seseorang bertindak berani dan spontan.' },
  { id: 'jep-adv-i4', category: 'Idiom & Culture', points: 400, level: 'advanced', prompt: 'Apa arti idiom "A double-edged sword"?', answer: 'Sesuatu yang membawa manfaat sekaligus risiko/dampak negatif.', explanation: 'Contoh: "Social media is a double-edged sword for teenagers."' }
];
