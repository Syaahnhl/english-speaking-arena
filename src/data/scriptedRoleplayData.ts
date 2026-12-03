import { ScriptedRoleplayDialog } from '../types';

export const SCRIPTED_ROLEPLAY_DIALOGS: ScriptedRoleplayDialog[] = [
  {
    id: 'srd-2p-1',
    title: 'Ordering at a Cozy Café (Berdua)',
    level: 'beginner',
    participantsCount: 2,
    context: 'Seorang pelanggan memesan kopi dan camilan di kafe yang ramai sambil menanyakan rekomendasi barista.',
    roles: [
      { speaker: 'A', name: 'Customer' },
      { speaker: 'B', name: 'Barista' }
    ],
    keyExpressions: ['Could I have...', 'What do you recommend?', 'For here or to go?', 'That sounds great'],
    lines: [
      { speaker: 'B', roleName: 'Barista', text: 'Good morning! Welcome to Sunny Bean Café. What can I get for you today?', emotion: 'Ramah & ceria' },
      { speaker: 'A', roleName: 'Customer', text: 'Good morning! I am looking for something refreshing. What do you recommend?', emotion: 'Penasaran' },
      { speaker: 'B', roleName: 'Barista', text: 'Our iced caramel latte is very popular, or you could try our fresh mango smoothie.', emotion: 'Antusias' },
      { speaker: 'A', roleName: 'Customer', text: 'The iced caramel latte sounds great! Could I have a medium size with less sugar, please?', emotion: 'Sopan' },
      { speaker: 'B', roleName: 'Barista', text: 'Sure thing! One medium iced caramel latte, less sugar. Would you like any pastry with that?', emotion: 'Membantu' },
      { speaker: 'A', roleName: 'Customer', text: 'Yes, one chocolate croissant, please. Is it for here? Yes, I will sit by the window.', emotion: 'Senang' },
      { speaker: 'B', roleName: 'Barista', text: 'Perfect! Your total is eight dollars. Please take a seat and I will call your name shortly!', emotion: 'Profesional' }
    ]
  },
  {
    id: 'srd-2p-2',
    title: 'Doctor & Patient Consultation (Berdua)',
    level: 'intermediate',
    participantsCount: 2,
    context: 'Pasien datang ke klinik karena sakit tenggorokan dan kelelahan setelah lembur seminggu penuh.',
    roles: [
      { speaker: 'A', name: 'Patient' },
      { speaker: 'B', name: 'Doctor' }
    ],
    keyExpressions: ['Since when have you felt...', 'Sore throat', 'Make sure to stay hydrated', 'Take this twice a day'],
    lines: [
      { speaker: 'B', roleName: 'Doctor', text: 'Hello, please have a seat. What brings you into the clinic today?', emotion: 'Tenang & peduli' },
      { speaker: 'A', roleName: 'Patient', text: 'Thank you, Doctor. I have had a terrible sore throat and a mild fever for the past three days.', emotion: 'Lemas' },
      { speaker: 'B', roleName: 'Doctor', text: 'I see. Have you also been experiencing any headaches or difficulty sleeping?', emotion: 'Teliti' },
      { speaker: 'A', roleName: 'Patient', text: 'Yes, my head feels heavy, especially in the evening, and I have been working late all week.', emotion: 'Mengeluh ringan' },
      { speaker: 'B', roleName: 'Doctor', text: 'It looks like a mild throat infection combined with exhaustion. You really need proper rest.', emotion: 'Tegas tapi lembut' },
      { speaker: 'A', roleName: 'Patient', text: 'Should I take any specific medicine? I have an important presentation on Friday.', emotion: 'Khawatir' },
      { speaker: 'B', roleName: 'Doctor', text: 'Take these lozenges and vitamin C twice a day, drink plenty of warm water, and sleep at least eight hours.', emotion: 'Meyakinkan' }
    ]
  },
  {
    id: 'srd-3p-1',
    title: 'Planning a Weekend Trip Together (Bertiga)',
    level: 'beginner',
    participantsCount: 3,
    context: 'Tiga sahabat berdiskusi memilih destinasi liburan akhir pekan antara pantai, gunung, atau wisata kuliner kota.',
    roles: [
      { speaker: 'A', name: 'Maya (Beach Lover)' },
      { speaker: 'B', name: 'Leo (Mountain Hiker)' },
      { speaker: 'C', name: 'Nadia (Foodie)' }
    ],
    keyExpressions: ['How about going to...', 'That might be too far', 'Let us compromise', 'Count me in!'],
    lines: [
      { speaker: 'A', roleName: 'Maya', text: 'Hey guys! The long weekend is finally coming. How about going to the beach on Saturday?', emotion: 'Bersemangat' },
      { speaker: 'B', roleName: 'Leo', text: 'The beach is nice, but the weather forecast says it might be super hot. Why don’t we hike up to Pine Hill?', emotion: 'Mengusulkan' },
      { speaker: 'C', roleName: 'Nadia', text: 'Hold on! Both sound tiring. What if we stay in town and try the new night food market instead?', emotion: 'Santai' },
      { speaker: 'A', roleName: 'Maya', text: 'Hmm, I really want to see some nature though. Let us compromise!', emotion: 'Diplomatis' },
      { speaker: 'B', roleName: 'Leo', text: 'What if we go to Lakeview Park? It has cool mountain air AND a scenic lakeside walk for Maya!', emotion: 'Antusias' },
      { speaker: 'C', roleName: 'Nadia', text: 'Wait, doesn’t Lakeview Park also have that famous lakeside seafood restaurant?', emotion: 'Tertarik' },
      { speaker: 'A', roleName: 'Maya', text: 'Yes, it does! Nature, cool breeze, and great food. Problem solved! Count me in!', emotion: 'Gembira' },
      { speaker: 'C', roleName: 'Nadia', text: 'Awesome! I will bring snacks for the road trip. Let’s leave at 7 AM sharp!', emotion: 'Kompak' }
    ]
  },
  {
    id: 'srd-3p-2',
    title: 'Group Project Rescue Meeting (Bertiga)',
    level: 'intermediate',
    participantsCount: 3,
    context: 'Tiga anggota kelompok sekolah membagi tugas presentasi yang harus dikumpulkan besok pagi.',
    roles: [
      { speaker: 'A', name: 'Team Leader' },
      { speaker: 'B', name: 'Slide Designer' },
      { speaker: 'C', name: 'Researcher' }
    ],
    keyExpressions: ['We are running out of time', 'I can take charge of...', 'Let’s double check', 'By tonight'],
    lines: [
      { speaker: 'A', roleName: 'Team Leader', text: 'Alright team, our science presentation is due tomorrow morning, and we still need to finalize the slides.', emotion: 'Fokus' },
      { speaker: 'C', roleName: 'Researcher', text: 'Don’t worry! I have already gathered all the climate data and charts we need for the main section.', emotion: 'Percaya diri' },
      { speaker: 'B', roleName: 'Slide Designer', text: 'Great! If you send me the summary points right now, I can design the visual slides within two hours.', emotion: 'Sigap' },
      { speaker: 'A', roleName: 'Team Leader', text: 'Perfect. While you build the slides, I will write the opening speech and prepare Q&A answers.', emotion: 'Terorganisir' },
      { speaker: 'C', roleName: 'Researcher', text: 'Should we practice presenting together on a video call at 8 PM tonight?', emotion: 'Kooperatif' },
      { speaker: 'B', roleName: 'Slide Designer', text: 'Yes! Let’s double check everything tonight so we can speak smoothly in front of the class tomorrow.', emotion: 'Optimis' }
    ]
  },
  {
    id: 'srd-3p-3',
    title: 'Startup Pitch to Investors (Bertiga)',
    level: 'advanced',
    participantsCount: 3,
    context: 'Dua pendiri startup edukasi mempresentasikan ide aplikasi mereka kepada seorang investor kritis.',
    roles: [
      { speaker: 'A', name: 'CEO / Founder' },
      { speaker: 'B', name: 'CTO / Tech Lead' },
      { speaker: 'C', name: 'Angel Investor' }
    ],
    keyExpressions: ['Our value proposition', 'Scalability', 'Return on investment', 'What differentiates you'],
    lines: [
      { speaker: 'A', roleName: 'CEO', text: 'Thank you for meeting us. Our platform helps rural students practice English speaking with real-time AI feedback.', emotion: 'Meyakinkan' },
      { speaker: 'C', roleName: 'Investor', text: 'Education tech is very crowded right now. What differentiates you from existing language apps?', emotion: 'Kritis' },
      { speaker: 'B', roleName: 'CTO', text: 'Great question. Unlike other apps, our lightweight engine works smoothly even on low-bandwidth 3G connections.', emotion: 'Tenang & teknis' },
      { speaker: 'A', roleName: 'CEO', text: 'Furthermore, we partner directly with local schools, giving us a clear, sustainable B2B revenue model.', emotion: 'Strategis' },
      { speaker: 'C', roleName: 'Investor', text: 'Low-bandwidth optimization is definitely a strong competitive edge. What is your target for the next 12 months?', emotion: 'Tertarik' },
      { speaker: 'B', roleName: 'CTO', text: 'With your seed funding, we aim to onboard 200 partner schools and reach 50,000 active monthly learners.', emotion: 'Ambisius' }
    ]
  },
  {
    id: 'srd-beg-3',
    title: 'Buying Movie Tickets at the Cinema (Berdua)',
    level: 'beginner',
    participantsCount: 2,
    context: 'Seorang teman membeli dua tiket bioskop untuk film komedi dan memilih kursi bersama petugas kasir.',
    roles: [
      { speaker: 'A', name: 'Movie Goer' },
      { speaker: 'B', name: 'Ticket Counter Staff' }
    ],
    keyExpressions: ['Two tickets for', 'Which row', 'Popcorn combo', 'Enjoy the movie'],
    lines: [
      { speaker: 'A', roleName: 'Movie Goer', text: 'Hello! I would like two tickets for the 7 PM comedy movie, please.', emotion: 'Ramah' },
      { speaker: 'B', roleName: 'Staff', text: 'Sure! Would you prefer seats in the middle row or near the back?', emotion: 'Membantu' },
      { speaker: 'A', roleName: 'Movie Goer', text: 'Middle row, please. Are seats G5 and G6 still available?', emotion: 'Antusias' },
      { speaker: 'B', roleName: 'Staff', text: 'Yes, both seats are open! Would you like to add a medium popcorn combo?', emotion: 'Ceria' },
      { speaker: 'A', roleName: 'Movie Goer', text: 'Yes, one caramel popcorn and two iced teas, please. Here is my card.', emotion: 'Senang' },
      { speaker: 'B', roleName: 'Staff', text: 'Thank you! Here are your tickets and receipt. Enjoy the movie!', emotion: 'Sopan' }
    ]
  },
  {
    id: 'srd-int-3',
    title: 'Planning a Weekend Class Trip (Bertiga)',
    level: 'intermediate',
    participantsCount: 3,
    context: 'Tiga siswa berdiskusi memilih destinasi wisata edukasi untuk kegiatan akhir semester kelas.',
    roles: [
      { speaker: 'A', name: 'Class President' },
      { speaker: 'B', name: 'Budget Coordinator' },
      { speaker: 'C', name: 'Activity Planner' }
    ],
    keyExpressions: ['Considering our budget', 'What if we', 'Sound like a plan', 'Majority agrees'],
    lines: [
      { speaker: 'A', roleName: 'Class President', text: 'Thanks for joining! We need to finalize our weekend class trip destination by Friday.', emotion: 'Fokus' },
      { speaker: 'C', roleName: 'Activity Planner', text: 'I suggest visiting the Science Museum and Botanical Garden. Both have interactive English tours.', emotion: 'Semangat' },
      { speaker: 'B', roleName: 'Budget Coordinator', text: 'That sounds interesting, but considering our budget, can we afford the bus and entrance tickets?', emotion: 'Teliti' },
      { speaker: 'C', roleName: 'Activity Planner', text: 'Yes! Student groups get a 30% discount if we book before Wednesday.', emotion: 'Meyakinkan' },
      { speaker: 'A', roleName: 'Class President', text: 'Awesome! Let us share the itinerary in the class group tonight so everyone can vote.', emotion: 'Optimis' }
    ]
  },
  {
    id: 'srd-adv-2',
    title: 'Handling a PR Crisis in a Tech Company (Berdua)',
    level: 'advanced',
    participantsCount: 2,
    context: 'Communications Director dan Product Lead menyusun pernyataan resmi setelah aplikasi mengalami gangguan selama 2 jam.',
    roles: [
      { speaker: 'A', name: 'Communications Director' },
      { speaker: 'B', name: 'Product Lead' }
    ],
    keyExpressions: ['Root cause', 'Full transparency', 'Preventive measures', 'Restore user trust'],
    lines: [
      { speaker: 'A', roleName: 'Comms Director', text: 'Users are flooding social media after the two-hour outage. Do we have a confirmed root cause yet?', emotion: 'Serius' },
      { speaker: 'B', roleName: 'Product Lead', text: 'Yes, a database migration triggered an unexpected bottleneck. All services are now 100% restored.', emotion: 'Tenang' },
      { speaker: 'A', roleName: 'Comms Director', text: 'Good. We should publish an apology with full transparency and explain our preventive measures.', emotion: 'Tegas' },
      { speaker: 'B', roleName: 'Product Lead', text: 'Agreed. Let us also offer a free 7-day Pro extension to restore user trust immediately.', emotion: 'Proaktif' }
    ]
  },
  {
    id: 'srd-adv-3',
    title: 'Editorial Board Debate on City Green Policy (Bertiga)',
    level: 'advanced',
    participantsCount: 3,
    context: 'Tiga jurnalis muda memperdebatkan sudut pandang artikel utama tentang zona bebas kendaraan di pusat kota.',
    roles: [
      { speaker: 'A', name: 'Chief Editor' },
      { speaker: 'B', name: 'Urban Reporter' },
      { speaker: 'C', name: 'Business Analyst' }
    ],
    keyExpressions: ['Long-term sustainability', 'Short-term disruption', 'Empirical data', 'Balanced perspective'],
    lines: [
      { speaker: 'A', roleName: 'Chief Editor', text: 'Our lead article tomorrow covers the car-free downtown policy. How should we frame the headline?', emotion: 'Analitis' },
      { speaker: 'B', roleName: 'Urban Reporter', text: 'Empirical data shows air quality improved by 22% in just three months—this is a major win for public health.', emotion: 'Antusias' },
      { speaker: 'C', roleName: 'Business Analyst', text: 'True, yet small shop owners reported a 15% dip in deliveries. We need a balanced perspective.', emotion: 'Kritis' },
      { speaker: 'A', roleName: 'Chief Editor', text: 'Excellent point. Let us highlight both long-term sustainability and practical solutions for local businesses.', emotion: 'Bijaksana' }
    ]
  }
];
