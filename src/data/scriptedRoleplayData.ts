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
  }
];
