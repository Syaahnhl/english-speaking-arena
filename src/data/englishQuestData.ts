import { QuestTile, QuestQuestion, QuestTileType } from '../types';

export interface QuestCategoryTheme {
  label: string;
  badge: string;
  bg: string;
  headerBg: string;
  border: string;
  glow: string;
  text: string;
  hex: string;
}

export const QUEST_TILE_THEMES: Record<QuestTileType, QuestCategoryTheme> = {
  speaking: {
    label: 'Speaking',
    badge: 'bg-rose-100 text-rose-800 border-rose-300',
    bg: 'bg-rose-50',
    headerBg: 'bg-rose-600',
    border: 'border-rose-400',
    glow: 'ring-4 ring-rose-400/30',
    text: 'text-rose-700',
    hex: '#E11D48'
  },
  reading: {
    label: 'Reading',
    badge: 'bg-blue-100 text-blue-800 border-blue-300',
    bg: 'bg-blue-50',
    headerBg: 'bg-blue-600',
    border: 'border-blue-400',
    glow: 'ring-4 ring-blue-400/30',
    text: 'text-blue-700',
    hex: '#2563EB'
  },
  listening: {
    label: 'Listening',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    bg: 'bg-emerald-50',
    headerBg: 'bg-emerald-600',
    border: 'border-emerald-400',
    glow: 'ring-4 ring-emerald-400/30',
    text: 'text-emerald-700',
    hex: '#059669'
  },
  writing: {
    label: 'Writing',
    badge: 'bg-amber-100 text-amber-900 border-amber-300',
    bg: 'bg-amber-50',
    headerBg: 'bg-amber-500',
    border: 'border-amber-400',
    glow: 'ring-4 ring-amber-400/30',
    text: 'text-amber-800',
    hex: '#F59E0B'
  },
  grammar: {
    label: 'Grammar',
    badge: 'bg-purple-100 text-purple-800 border-purple-300',
    bg: 'bg-purple-50',
    headerBg: 'bg-purple-600',
    border: 'border-purple-400',
    glow: 'ring-4 ring-purple-400/30',
    text: 'text-purple-700',
    hex: '#9333EA'
  },
  vocabulary: {
    label: 'Vocabulary',
    badge: 'bg-orange-100 text-orange-800 border-orange-300',
    bg: 'bg-orange-50',
    headerBg: 'bg-orange-500',
    border: 'border-orange-400',
    glow: 'ring-4 ring-orange-400/30',
    text: 'text-orange-700',
    hex: '#EA580C'
  },
  mixed: {
    label: 'Mixed Challenge',
    badge: 'bg-cyan-100 text-cyan-800 border-cyan-300',
    bg: 'bg-cyan-50',
    headerBg: 'bg-cyan-600',
    border: 'border-cyan-400',
    glow: 'ring-4 ring-cyan-400/30',
    text: 'text-cyan-700',
    hex: '#0891B2'
  },
  start: {
    label: 'START',
    badge: 'bg-sky-100 text-sky-800 border-sky-300',
    bg: 'bg-sky-50',
    headerBg: 'bg-sky-600',
    border: 'border-sky-500',
    glow: 'ring-4 ring-sky-400/30',
    text: 'text-sky-700',
    hex: '#0284C7'
  },
  chance: {
    label: 'CHANCE',
    badge: 'bg-pink-100 text-pink-800 border-pink-300',
    bg: 'bg-pink-50',
    headerBg: 'bg-pink-600',
    border: 'border-pink-400',
    glow: 'ring-4 ring-pink-400/30',
    text: 'text-pink-700',
    hex: '#DB2777'
  },
  bonus: {
    label: 'BONUS',
    badge: 'bg-teal-100 text-teal-800 border-teal-300',
    bg: 'bg-teal-50',
    headerBg: 'bg-teal-600',
    border: 'border-teal-400',
    glow: 'ring-4 ring-teal-400/30',
    text: 'text-teal-700',
    hex: '#0D9488'
  },
  challenge: {
    label: 'CHALLENGE',
    badge: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    bg: 'bg-indigo-50',
    headerBg: 'bg-indigo-700',
    border: 'border-indigo-500',
    glow: 'ring-4 ring-indigo-400/30',
    text: 'text-indigo-700',
    hex: '#4338CA'
  },
  rest: {
    label: 'REST ZONE',
    badge: 'bg-slate-200 text-slate-800 border-slate-300',
    bg: 'bg-slate-100',
    headerBg: 'bg-slate-700',
    border: 'border-slate-400',
    glow: 'ring-4 ring-slate-300/40',
    text: 'text-slate-700',
    hex: '#475569'
  },
  mystery: {
    label: 'MYSTERY',
    badge: 'bg-violet-100 text-violet-800 border-violet-300',
    bg: 'bg-violet-50',
    headerBg: 'bg-violet-600',
    border: 'border-violet-400',
    glow: 'ring-4 ring-violet-400/30',
    text: 'text-violet-700',
    hex: '#7C3AED'
  }
};

// 36 Tiles arranged around a 10x10 Monopoly perimeter
export const QUEST_BOARD_TILES: QuestTile[] = [
  { index: 0, label: 'START', shortLabel: 'START', type: 'start', isSpecial: true, description: 'Collect +100 Bonus XP every time you pass or land on START!' },
  { index: 1, label: 'Grammar Gate', shortLabel: 'Grammar', type: 'grammar', isSpecial: false, description: 'Master tenses, prepositions, and sentence accuracy.' },
  { index: 2, label: 'Vocab Valley', shortLabel: 'Vocab', type: 'vocabulary', isSpecial: false, description: 'Unlock synonyms, idioms, and context clues.' },
  { index: 3, label: 'CHANCE', shortLabel: 'Chance', type: 'chance', isSpecial: true, description: 'Draw a random Chance event card!' },
  { index: 4, label: 'Speaking Stage', shortLabel: 'Speak', type: 'speaking', isSpecial: false, description: 'Express ideas aloud and build fluency.' },
  { index: 5, label: 'Reading Ridge', shortLabel: 'Read', type: 'reading', isSpecial: false, description: 'Analyze passages and spot main ideas.' },
  { index: 6, label: 'Listening Lagoon', shortLabel: 'Listen', type: 'listening', isSpecial: false, description: 'Listen carefully to spoken audio prompts.' },
  { index: 7, label: 'Writing Workshop', shortLabel: 'Write', type: 'writing', isSpecial: false, description: 'Construct clear and accurate English sentences.' },
  { index: 8, label: 'Grammar Plaza', shortLabel: 'Grammar', type: 'grammar', isSpecial: false, description: 'Tackle subject-verb agreement and modals.' },
  { index: 9, label: 'REST ZONE', shortLabel: 'Rest', type: 'rest', isSpecial: true, description: 'Take a breather! Skip the question and recharge.' },

  { index: 10, label: 'Vocabulary Vault', shortLabel: 'Vocab', type: 'vocabulary', isSpecial: false, description: 'Explore phrasal verbs and precise word choices.' },
  { index: 11, label: 'Speaking Studio', shortLabel: 'Speak', type: 'speaking', isSpecial: false, description: 'Describe scenes or answer open-ended prompts.' },
  { index: 12, label: 'BONUS', shortLabel: 'Bonus', type: 'bonus', isSpecial: true, description: 'Instant +120 XP & +40 Coins reward!' },
  { index: 13, label: 'Listening Lab', shortLabel: 'Listen', type: 'listening', isSpecial: false, description: 'Identify speaker intentions and spoken details.' },
  { index: 14, label: 'Reading Express', shortLabel: 'Read', type: 'reading', isSpecial: false, description: 'Interpret short stories and details.' },
  { index: 15, label: 'Mixed Arena', shortLabel: 'Mixed', type: 'mixed', isSpecial: false, description: 'Surprise multi-skill English challenge!' },
  { index: 16, label: 'Writing Corner', shortLabel: 'Write', type: 'writing', isSpecial: false, description: 'Fix sentence structures and write short messages.' },
  { index: 17, label: 'Grammar Tower', shortLabel: 'Grammar', type: 'grammar', isSpecial: false, description: 'Conquer conditionals and passive voice.' },
  { index: 18, label: 'CHANCE', shortLabel: 'Chance', type: 'chance', isSpecial: true, description: 'Draw a random Chance event card!' },

  { index: 19, label: 'Speaking Spotlight', shortLabel: 'Speak', type: 'speaking', isSpecial: false, description: 'Share opinions or tell a quick story.' },
  { index: 20, label: 'Vocab Market', shortLabel: 'Vocab', type: 'vocabulary', isSpecial: false, description: 'Match definitions, antonyms, and idioms.' },
  { index: 21, label: 'MYSTERY', shortLabel: 'Mystery', type: 'mystery', isSpecial: true, description: 'Trigger a Mystery Box effect: Double XP, Bonus Move, or Risk!' },
  { index: 22, label: 'Reading Harbor', shortLabel: 'Read', type: 'reading', isSpecial: false, description: 'Find main ideas and infer meaning from context.' },
  { index: 23, label: 'Listening Lounge', shortLabel: 'Listen', type: 'listening', isSpecial: false, description: 'Dictation and spoken comprehension.' },
  { index: 24, label: 'Writing Bridge', shortLabel: 'Write', type: 'writing', isSpecial: false, description: 'Rearrange words and craft paragraphs.' },
  { index: 25, label: 'Mixed Summit', shortLabel: 'Mixed', type: 'mixed', isSpecial: false, description: 'Combined skill challenge with extra XP!' },
  { index: 26, label: 'Grammar Mastery', shortLabel: 'Grammar', type: 'grammar', isSpecial: false, description: 'Spot errors and refine grammar accuracy.' },
  { index: 27, label: 'CHALLENGE', shortLabel: 'Challenge', type: 'challenge', isSpecial: true, description: 'High-stakes question! Win +200 XP if correct!' },

  { index: 28, label: 'Vocab Peak', shortLabel: 'Vocab', type: 'vocabulary', isSpecial: false, description: 'Context vocabulary and collocations.' },
  { index: 29, label: 'Speaking Arena', shortLabel: 'Speak', type: 'speaking', isSpecial: false, description: 'Situational dialogue and pronunciation.' },
  { index: 30, label: 'BONUS', shortLabel: 'Bonus', type: 'bonus', isSpecial: true, description: 'Instant +120 XP & +40 Coins reward!' },
  { index: 31, label: 'Reading Peak', shortLabel: 'Read', type: 'reading', isSpecial: false, description: 'Critical reading and comprehension.' },
  { index: 32, label: 'Listening Studio', shortLabel: 'Listen', type: 'listening', isSpecial: false, description: 'Audio announcements and conversations.' },
  { index: 33, label: 'MYSTERY', shortLabel: 'Mystery', type: 'mystery', isSpecial: true, description: 'Trigger a Mystery Box effect!' },
  { index: 34, label: 'Writing Studio', shortLabel: 'Write', type: 'writing', isSpecial: false, description: 'Expressive descriptive writing.' },
  { index: 35, label: 'Mixed Finale', shortLabel: 'Mixed', type: 'mixed', isSpecial: false, description: 'Final stretch multi-skill English challenge!' }
];

export interface QuestSpecialEvent {
  id: string;
  title: string;
  description: string;
  kind: 'xp-bonus' | 'bonus-move' | 'double-xp' | 'free-retry' | 'lose-turn' | 'xp-penalty';
  value: number;
  isPositive: boolean;
}

export const QUEST_CHANCE_EVENTS: QuestSpecialEvent[] = [
  { id: 'ch-1', title: 'Vocabulary Treasure!', description: 'You found an ancient English dictionary! Gain +120 XP and +30 Coins.', kind: 'xp-bonus', value: 120, isPositive: true },
  { id: 'ch-2', title: 'Express Train!', description: 'Your pronunciation impressed the conductor! Move forward +3 tiles.', kind: 'bonus-move', value: 3, isPositive: true },
  { id: 'ch-3', title: 'Double XP Boost!', description: 'Your next 2 correct answers award DOUBLE XP!', kind: 'double-xp', value: 2, isPositive: true },
  { id: 'ch-4', title: 'Coffee Break Delay', description: 'You spilled coffee on your notes! Lose 1 turn while cleaning up.', kind: 'lose-turn', value: 1, isPositive: false },
  { id: 'ch-5', title: 'Grammar Fine', description: 'Forgot a period at the end of a sentence! Lose 30 score points.', kind: 'xp-penalty', value: 30, isPositive: false }
];

export const QUEST_MYSTERY_EVENTS: QuestSpecialEvent[] = [
  { id: 'my-1', title: 'Golden Retry Shield!', description: 'You unlocked a Free Retry shield for your next tough question!', kind: 'free-retry', value: 1, isPositive: true },
  { id: 'my-2', title: 'Double XP Aura!', description: 'Mystery crystal activated! Your next 2 turns give DOUBLE XP.', kind: 'double-xp', value: 2, isPositive: true },
  { id: 'my-3', title: 'Teleport Leap!', description: 'A sudden gust of wind carries you forward +4 tiles!', kind: 'bonus-move', value: 4, isPositive: true },
  { id: 'my-4', title: 'Time Freeze!', description: 'Mystery hourglass paused you. Skip your next turn!', kind: 'lose-turn', value: 1, isPositive: false },
  { id: 'my-5', title: 'Surprise Scholarship!', description: 'The Quest Academy rewards your curiosity with +150 XP!', kind: 'xp-bonus', value: 150, isPositive: true }
];

// Comprehensive Question Bank across all 7 categories, 3 levels, and 10 question types
export const ENGLISH_QUEST_QUESTIONS: QuestQuestion[] = [
  // ================= GRAMMAR (PURPLE) =================
  {
    id: 'eq-gram-1',
    category: 'grammar',
    difficulty: 'beginner',
    type: 'fill-blank',
    prompt: 'She _____ to school every morning.',
    options: ['go', 'goes', 'going', 'gone'],
    correctAnswer: 1,
    explanation: 'With a singular third-person subject ("She") in Simple Present Tense, we add "-es" to "go" -> "goes". "go" is for plural/I/you; "going" needs "is"; "gone" is past participle.',
    xpReward: 100,
    estimatedSeconds: 30,
    tags: ['simple-present', 'subject-verb-agreement']
  },
  {
    id: 'eq-gram-2',
    category: 'grammar',
    difficulty: 'beginner',
    type: 'multiple-choice',
    prompt: 'We _____ a great movie at the cinema last night.',
    options: ['watch', 'watches', 'watched', 'watching'],
    correctAnswer: 2,
    explanation: '"Last night" indicates a finished past action, so we use the Simple Past form "watched".',
    xpReward: 100,
    estimatedSeconds: 30,
    tags: ['simple-past']
  },
  {
    id: 'eq-gram-3',
    category: 'grammar',
    difficulty: 'beginner',
    type: 'true-false',
    prompt: 'True or False: The sentence "There is five apples on the table" is grammatically correct.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation: 'False. Because "five apples" is plural, the correct verb is "are": "There are five apples on the table."',
    xpReward: 100,
    estimatedSeconds: 25,
    tags: ['there-is-are', 'error-identification']
  },
  {
    id: 'eq-gram-4',
    category: 'grammar',
    difficulty: 'intermediate',
    type: 'fill-blank',
    prompt: 'If I _____ enough money, I would travel around Japan next summer.',
    options: ['have', 'had', 'will have', 'having'],
    correctAnswer: 1,
    explanation: 'This is a Second Conditional sentence (hypothetical situation): "If + Simple Past (had), ... would + base verb".',
    xpReward: 120,
    estimatedSeconds: 35,
    tags: ['conditionals']
  },
  {
    id: 'eq-gram-5',
    category: 'grammar',
    difficulty: 'intermediate',
    type: 'multiple-choice',
    prompt: 'The new bridge _____ by local engineers last year.',
    options: ['built', 'was built', 'is building', 'has built'],
    correctAnswer: 1,
    explanation: 'Passive voice in Simple Past requires "was/were + past participle": "The new bridge was built...".',
    xpReward: 120,
    estimatedSeconds: 35,
    tags: ['passive-voice']
  },
  {
    id: 'eq-gram-6',
    category: 'grammar',
    difficulty: 'advanced',
    type: 'multiple-choice',
    prompt: 'Neither the manager nor the employees _____ aware of the sudden policy change.',
    options: ['was', 'were', 'is', 'has been'],
    correctAnswer: 1,
    explanation: 'With "neither... nor...", the verb agrees with the closer subject ("the employees" -> plural), so "were" is correct.',
    xpReward: 150,
    estimatedSeconds: 40,
    tags: ['subject-verb-agreement', 'correlative-conjunctions']
  },
  {
    id: 'eq-gram-7',
    category: 'grammar',
    difficulty: 'advanced',
    type: 'fill-blank',
    prompt: 'Had she studied harder, she _____ the scholarship easily.',
    options: ['will win', 'would win', 'would have won', 'won'],
    correctAnswer: 2,
    explanation: 'Inverted Third Conditional ("Had she studied...") requires "would have + past participle" ("would have won") in the main clause.',
    xpReward: 150,
    estimatedSeconds: 40,
    tags: ['inverted-conditional']
  },

  // ================= VOCABULARY (ORANGE) =================
  {
    id: 'eq-voc-1',
    category: 'vocabulary',
    difficulty: 'beginner',
    type: 'matching',
    prompt: 'Match each English word on the left with its correct synonym or meaning on the right.',
    matchingPairs: [
      { left: 'Happy', right: 'Joyful' },
      { left: 'Fast', right: 'Quick' },
      { left: 'Big', right: 'Large' },
      { left: 'Cold', right: 'Chilly' }
    ],
    explanation: 'Happy = Joyful, Fast = Quick, Big = Large, and Cold = Chilly.',
    xpReward: 110,
    estimatedSeconds: 45,
    tags: ['synonyms']
  },
  {
    id: 'eq-voc-2',
    category: 'vocabulary',
    difficulty: 'beginner',
    type: 'text-input',
    prompt: 'Type the opposite (antonym) of the word "EXPENSIVE":',
    correctAnswer: 'cheap',
    explanation: '"Cheap" (or "inexpensive") is the direct antonym of "expensive".',
    xpReward: 100,
    estimatedSeconds: 30,
    tags: ['antonyms']
  },
  {
    id: 'eq-voc-3',
    category: 'vocabulary',
    difficulty: 'intermediate',
    type: 'multiple-choice',
    prompt: 'What does the phrasal verb "give up" mean in: "Never give up on your dreams"?',
    options: ['To donate something', 'To stop trying / quit', 'To wake up early', 'To celebrate'],
    correctAnswer: 1,
    explanation: '"Give up" means to stop trying or surrender.',
    xpReward: 120,
    estimatedSeconds: 30,
    tags: ['phrasal-verbs']
  },
  {
    id: 'eq-voc-4',
    category: 'vocabulary',
    difficulty: 'intermediate',
    type: 'matching',
    prompt: 'Match each phrasal verb with its correct meaning.',
    matchingPairs: [
      { left: 'Look after', right: 'Take care of' },
      { left: 'Put off', right: 'Postpone' },
      { left: 'Run out of', right: 'Have none left' },
      { left: 'Find out', right: 'Discover' }
    ],
    explanation: 'Look after = Take care of; Put off = Postpone; Run out of = Have none left; Find out = Discover.',
    xpReward: 130,
    estimatedSeconds: 50,
    tags: ['phrasal-verbs', 'matching']
  },
  {
    id: 'eq-voc-5',
    category: 'vocabulary',
    difficulty: 'advanced',
    type: 'multiple-choice',
    prompt: 'What does the idiom "hit the nail on the head" mean?',
    options: [
      'To make a careless mistake',
      'To describe something with exact accuracy',
      'To build furniture quickly',
      'To hurt someone accidentally'
    ],
    correctAnswer: 1,
    explanation: '"Hit the nail on the head" means to say or do something that is completely accurate.',
    xpReward: 150,
    estimatedSeconds: 35,
    tags: ['idioms']
  },
  {
    id: 'eq-voc-6',
    category: 'vocabulary',
    difficulty: 'advanced',
    type: 'multiple-choice',
    prompt: 'Choose the closest synonym for "METICULOUS":',
    options: ['Careless', 'Extremely thorough and detailed', 'Loud and energetic', 'Temporary'],
    correctAnswer: 1,
    explanation: '"Meticulous" means showing great attention to detail; very careful and precise.',
    xpReward: 150,
    estimatedSeconds: 35,
    tags: ['synonyms', 'advanced-vocab']
  },

  // ================= READING (BLUE) =================
  {
    id: 'eq-read-1',
    category: 'reading',
    difficulty: 'beginner',
    type: 'reading-passage',
    passage: 'Mia rides her blue bicycle to the city library every Saturday morning. She loves borrowing adventure books and reading them under the big oak tree in the park.',
    prompt: 'Where does Mia like to read the books she borrows?',
    options: [
      'Inside the school bus',
      'Under the big oak tree in the park',
      'At a noisy restaurant',
      'In her kitchen'
    ],
    correctAnswer: 1,
    explanation: 'The passage explicitly says she loves reading them "under the big oak tree in the park".',
    xpReward: 100,
    estimatedSeconds: 40,
    tags: ['reading-comprehension', 'details']
  },
  {
    id: 'eq-read-2',
    category: 'reading',
    difficulty: 'beginner',
    type: 'true-false',
    passage: 'Penguins are birds that have wings, but they cannot fly in the sky. Instead, their strong flippers help them swim very fast underwater to catch fish.',
    prompt: 'True or False: Penguins use their wings to fly high above the ocean.',
    options: ['True', 'False'],
    correctAnswer: 1,
    explanation: 'False. Penguins cannot fly in the sky; they use their flippers to swim underwater.',
    xpReward: 100,
    estimatedSeconds: 35,
    tags: ['reading-comprehension', 'true-false']
  },
  {
    id: 'eq-read-3',
    category: 'reading',
    difficulty: 'intermediate',
    type: 'reading-passage',
    passage: 'Urban rooftop gardens are transforming concrete cities into greener spaces. Beyond growing fresh vegetables locally, these elevated gardens absorb rainwater and lower building temperatures during hot summer months.',
    prompt: 'What is the main idea of this short passage?',
    options: [
      'Rooftop gardens are too expensive for modern cities',
      'Rooftop gardens provide both food and environmental benefits to cities',
      'Concrete buildings should be replaced with forests',
      'Summer temperatures are dropping worldwide'
    ],
    correctAnswer: 1,
    explanation: 'The passage highlights two key benefits of urban rooftop gardens: growing fresh food and improving the urban environment (absorbing rainwater and cooling buildings).',
    xpReward: 120,
    estimatedSeconds: 45,
    tags: ['main-idea']
  },
  {
    id: 'eq-read-4',
    category: 'reading',
    difficulty: 'advanced',
    type: 'reading-passage',
    passage: 'While automation initially raised fears of widespread unemployment, historical economic transitions demonstrate that technological revolutions often shift human labor from repetitive manual tasks toward creative, interpersonal, and strategic roles—provided educational systems adapt rapidly.',
    prompt: 'According to the author, what condition is necessary for workers to benefit from technological transitions?',
    options: [
      'Banning automation in factories',
      'Rapid adaptation of educational systems',
      'Eliminating all strategic roles',
      'Reducing interpersonal communication'
    ],
    correctAnswer: 1,
    explanation: 'The author concludes with "provided educational systems adapt rapidly", indicating education must evolve alongside technology.',
    xpReward: 150,
    estimatedSeconds: 50,
    tags: ['critical-reading', 'inference']
  },

  // ================= LISTENING (GREEN) =================
  {
    id: 'eq-list-1',
    category: 'listening',
    difficulty: 'beginner',
    type: 'audio',
    audioText: 'Excuse me, could you tell me where the train station is? Walk straight for two blocks, then turn left at the bakery.',
    prompt: 'Listen to the audio and answer: Where should the person turn left?',
    options: ['At the hospital', 'At the bakery', 'At the school', 'At the park'],
    correctAnswer: 1,
    explanation: 'The speaker says: "Walk straight for two blocks, then turn left at the bakery."',
    xpReward: 110,
    estimatedSeconds: 40,
    tags: ['listening', 'directions']
  },
  {
    id: 'eq-list-2',
    category: 'listening',
    difficulty: 'beginner',
    type: 'audio',
    audioText: 'Attention passengers! Flight 204 to Singapore is now boarding at Gate 7. Please have your boarding pass ready.',
    prompt: 'Which gate is Flight 204 boarding at?',
    options: ['Gate 4', 'Gate 7', 'Gate 12', 'Gate 20'],
    correctAnswer: 1,
    explanation: 'The announcement states: "Flight 204 to Singapore is now boarding at Gate 7."',
    xpReward: 110,
    estimatedSeconds: 35,
    tags: ['listening', 'announcements']
  },
  {
    id: 'eq-list-3',
    category: 'listening',
    difficulty: 'intermediate',
    type: 'audio',
    audioText: 'I would love to join the hiking trip this Sunday, but my cousin is visiting from Bali, so I have to stay in town and show her around.',
    prompt: 'Why can the speaker NOT join the hiking trip?',
    options: [
      'The weather is too rainy',
      'Their cousin is visiting from Bali',
      'They lost their hiking boots',
      'They have an exam on Monday'
    ],
    correctAnswer: 1,
    explanation: 'The speaker explains: "my cousin is visiting from Bali, so I have to stay in town".',
    xpReward: 125,
    estimatedSeconds: 40,
    tags: ['listening-comprehension']
  },
  {
    id: 'eq-list-4',
    category: 'listening',
    difficulty: 'advanced',
    type: 'audio',
    audioText: 'Although the quarterly sales figures exceeded expectations, the board remains cautious due to rising supply chain costs in the upcoming quarter.',
    prompt: 'What is the board\'s attitude toward the upcoming quarter?',
    options: [
      'Completely carefree and overconfident',
      'Cautious because of rising supply chain costs',
      'Disappointed by last quarter\'s sales',
      'Planning to close all factories'
    ],
    correctAnswer: 1,
    explanation: 'The speaker states the board "remains cautious due to rising supply chain costs".',
    xpReward: 150,
    estimatedSeconds: 45,
    tags: ['listening', 'business-context']
  },

  // ================= WRITING (YELLOW) =================
  {
    id: 'eq-write-1',
    category: 'writing',
    difficulty: 'beginner',
    type: 'rearrange',
    prompt: 'Arrange the words in the correct order to form a natural English sentence:',
    rearrangeWords: ['every', 'drinks', 'coffee', 'morning', 'He'],
    correctAnswer: ['He', 'drinks', 'coffee', 'every', 'morning'],
    explanation: 'Standard English word order is Subject (He) + Verb (drinks) + Object (coffee) + Time (every morning).',
    xpReward: 110,
    estimatedSeconds: 40,
    tags: ['sentence-structure', 'rearrange']
  },
  {
    id: 'eq-write-2',
    category: 'writing',
    difficulty: 'beginner',
    type: 'writing',
    prompt: 'Write 2–3 clear English sentences describing your favorite room at home (what is inside it and why you like it).',
    explanation: 'Self/Teacher Rubric Check: Clear subject-verb agreement, descriptive adjectives, and complete punctuation.',
    xpReward: 120,
    estimatedSeconds: 60,
    tags: ['descriptive-writing']
  },
  {
    id: 'eq-write-3',
    category: 'writing',
    difficulty: 'intermediate',
    type: 'rearrange',
    prompt: 'Rearrange the words into a polite request:',
    rearrangeWords: ['window', 'you', 'please', 'Could', 'the', 'open'],
    correctAnswer: ['Could', 'you', 'please', 'open', 'the', 'window'],
    explanation: 'Polite modal question structure: "Could + subject (you) + please + base verb (open) + object (the window)?"',
    xpReward: 125,
    estimatedSeconds: 45,
    tags: ['rearrange', 'polite-requests']
  },
  {
    id: 'eq-write-4',
    category: 'writing',
    difficulty: 'intermediate',
    type: 'writing',
    prompt: 'Write a short, polite message (3–4 sentences) to your teacher explaining that you will arrive 15 minutes late tomorrow due to a doctor\'s appointment.',
    explanation: 'Check for polite greeting, clear reason, specific time, and courteous closing.',
    xpReward: 135,
    estimatedSeconds: 75,
    tags: ['short-message', 'functional-writing']
  },
  {
    id: 'eq-write-5',
    category: 'writing',
    difficulty: 'advanced',
    type: 'writing',
    prompt: 'Write a well-structured persuasive mini-paragraph (4–5 sentences) arguing why schools should teach financial literacy to teenagers.',
    explanation: 'Check for a clear topic sentence, supporting evidence/example, cohesive transitions (Furthermore, Consequently), and a concluding thought.',
    xpReward: 160,
    estimatedSeconds: 90,
    tags: ['persuasive-writing', 'paragraph']
  },

  // ================= SPEAKING (RED) =================
  {
    id: 'eq-spk-1',
    category: 'speaking',
    difficulty: 'beginner',
    type: 'speaking',
    prompt: 'Introduce yourself in English for 30 seconds! Mention your name, favorite hobby, and one food you love.',
    explanation: 'Evaluate using the speaking rubric: Grammar, Fluency, Pronunciation, Vocabulary, and Intonation.',
    xpReward: 110,
    estimatedSeconds: 45,
    tags: ['daily-conversation', 'self-intro']
  },
  {
    id: 'eq-spk-2',
    category: 'speaking',
    difficulty: 'beginner',
    type: 'speaking',
    prompt: 'Name 5 animals in English and describe what one of them looks like in 2 simple sentences!',
    explanation: 'Check clear pronunciation of animal names and simple descriptive sentences ("It has...", "It is...").',
    xpReward: 110,
    estimatedSeconds: 45,
    tags: ['vocabulary-speaking', 'animals']
  },
  {
    id: 'eq-spk-3',
    category: 'speaking',
    difficulty: 'intermediate',
    type: 'speaking',
    prompt: 'Tell a quick 45-second story about a memorable trip or weekend you had recently. Use Past Tense verbs!',
    explanation: 'Check consistent use of Past Tense, smooth storytelling flow, and expressive intonation.',
    xpReward: 130,
    estimatedSeconds: 60,
    tags: ['storytelling']
  },
  {
    id: 'eq-spk-4',
    category: 'speaking',
    difficulty: 'intermediate',
    type: 'speaking',
    prompt: 'Express your opinion: Do you prefer studying alone in a quiet room or studying in a group with friends? Give 2 reasons.',
    explanation: 'Look for opinion starters ("In my opinion...", "Firstly...") and clear supporting reasons.',
    xpReward: 130,
    estimatedSeconds: 60,
    tags: ['opinion']
  },
  {
    id: 'eq-spk-5',
    category: 'speaking',
    difficulty: 'advanced',
    type: 'speaking',
    prompt: 'Impromptu Challenge: If you could redesign the global education system for the year 2035, what is the #1 change you would implement and why?',
    explanation: 'Assess advanced vocabulary, persuasive intonation, logical structure, and minimal hesitation.',
    xpReward: 160,
    estimatedSeconds: 75,
    tags: ['critical-thinking', 'impromptu']
  },

  // ================= MIXED CHALLENGE (CYAN) =================
  {
    id: 'eq-mix-1',
    category: 'mixed',
    difficulty: 'beginner',
    type: 'text-input',
    prompt: 'Fill in the missing preposition: "My birthday is _____ May." (Type: in, on, or at)',
    correctAnswer: 'in',
    explanation: 'We use "in" for months, years, and seasons (e.g., in May, in 2026).',
    xpReward: 120,
    estimatedSeconds: 25,
    tags: ['prepositions']
  },
  {
    id: 'eq-mix-2',
    category: 'mixed',
    difficulty: 'intermediate',
    type: 'rearrange',
    prompt: 'Timed Word Puzzle! Rearrange into a correct Present Perfect sentence:',
    rearrangeWords: ['already', 'finished', 'homework', 'have', 'I', 'my'],
    correctAnswer: ['I', 'have', 'already', 'finished', 'my', 'homework'],
    explanation: '"already" sits between the auxiliary verb ("have") and the past participle ("finished").',
    xpReward: 140,
    estimatedSeconds: 35,
    tags: ['present-perfect', 'rearrange']
  },
  {
    id: 'eq-mix-3',
    category: 'mixed',
    difficulty: 'intermediate',
    type: 'multiple-choice',
    prompt: 'Spot the error in this sentence: "She suggested me to take the earlier train."',
    options: [
      '"suggested me to take" should be "suggested that I take" (or "advised me to take")',
      '"earlier" should be "more early"',
      '"train" should be "trains"',
      'There is no error'
    ],
    correctAnswer: 0,
    explanation: 'The verb "suggest" does not take "object + to-infinitive". Use "suggested that I take..." or "suggested taking...".',
    xpReward: 145,
    estimatedSeconds: 40,
    tags: ['error-identification', 'mixed']
  },
  {
    id: 'eq-mix-4',
    category: 'mixed',
    difficulty: 'advanced',
    type: 'multiple-choice',
    prompt: 'Choose the best word to complete this formal sentence: "The committee reached a _____ decision after six hours of intense deliberation."',
    options: ['unanimous', 'fragile', 'redundant', 'ambiguous'],
    correctAnswer: 0,
    explanation: '"Unanimous" means fully in agreement—everyone on the committee agreed.',
    xpReward: 165,
    estimatedSeconds: 35,
    tags: ['vocabulary-in-context', 'advanced']
  }
];
