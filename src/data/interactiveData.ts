import { TabooCard, YesAndPrompt, FourThreeTwoTopic, SpeedTalkingTopic, ShadowingLesson, VisualStoryPrompt, TongueTwisterItem } from '../types';
export type { FourThreeTwoTopic };

// 1. TABOO / HOT SEAT
export const TABOO_CARDS: TabooCard[] = [
  {
    id: 'taboo-1',
    word: 'AIRPLANE',
    level: 'beginner',
    category: 'Travel & Transport',
    forbiddenWords: ['Fly', 'Sky', 'Airport', 'Wings', 'Pilot'],
    hints: 'Describe how people travel between distant countries in just a few hours.'
  },
  {
    id: 'taboo-2',
    word: 'SMARTPHONE',
    level: 'beginner',
    category: 'Technology',
    forbiddenWords: ['Call', 'Screen', 'Apple', 'Mobile', 'App'],
    hints: 'A pocket-sized electronic gadget that everyone stares at all day.'
  },
  {
    id: 'taboo-3',
    word: 'COFFEE',
    level: 'beginner',
    category: 'Food & Drink',
    forbiddenWords: ['Drink', 'Morning', 'Black', 'Caffeine', 'Cup'],
    hints: 'A dark, aromatic hot liquid made from roasted beans that wakes people up.'
  },
  {
    id: 'taboo-4',
    word: 'PROCRASTINATION',
    level: 'intermediate',
    category: 'Psychology',
    forbiddenWords: ['Delay', 'Later', 'Lazy', 'Work', 'Deadline'],
    hints: 'The habit of putting off important assignments until the last possible hour.'
  },
  {
    id: 'taboo-5',
    word: 'PARADIGM SHIFT',
    level: 'advanced',
    category: 'Business & Philosophy',
    forbiddenWords: ['Change', 'Idea', 'Model', 'New', 'Revolution'],
    hints: 'A fundamental transformation in the basic concepts and experimental practices of a scientific discipline or culture.'
  },
  {
    id: 'taboo-6',
    word: 'DEADLINE',
    level: 'intermediate',
    category: 'Work & Study',
    forbiddenWords: ['Time', 'Late', 'Finish', 'Date', 'Due'],
    hints: 'The final moment by which an assignment or project must be submitted.'
  },
  {
    id: 'taboo-7',
    word: 'CONFERENCE',
    level: 'intermediate',
    category: 'Business & Events',
    forbiddenWords: ['Meeting', 'Speak', 'Stage', 'People', 'Room'],
    hints: 'A large formal gathering where professionals discuss ideas and listen to speakers.'
  },
  {
    id: 'taboo-8',
    word: 'RESILIENCE',
    level: 'advanced',
    category: 'Character & Mindset',
    forbiddenWords: ['Strong', 'Fail', 'Recover', 'Back', 'Tough'],
    hints: 'The capacity to adapt positively and bounce forward after significant setbacks.'
  },
  {
    id: 'taboo-9',
    word: 'CONSENSUS',
    level: 'advanced',
    category: 'Debate & Leadership',
    forbiddenWords: ['Agree', 'Vote', 'Group', 'Same', 'Decision'],
    hints: 'General agreement reached collaboratively among diverse members of a team.'
  }
];

// 2. YES, AND... IMPROVISATION
export const YES_AND_PROMPTS: YesAndPrompt[] = [
  {
    id: 'ya-1',
    scenario: 'Unexpected Discovery in the Attic',
    starterLine: 'I climbed up to my grandfather\'s dusty attic and discovered a glowing wooden chest hidden behind an old mirror.',
    level: 'beginner',
    suggestedTwists: [
      'Yes, and inside there was an ancient map showing our backyard!',
      'Yes, and the chest began playing a music box melody that I recognized from my childhood.',
      'Yes, and when I touched the lock, all the lights in the house turned violet.'
    ]
  },
  {
    id: 'ya-2',
    scenario: 'The Secret Chef at the Luxury Hotel',
    starterLine: 'The head chef suddenly walked out of the kitchen right before the food critic arrived, and you are the only one holding an apron.',
    level: 'intermediate',
    suggestedTwists: [
      'Yes, and we only have three unusual ingredients left: honey, avocado, and chili paste!',
      'Yes, and the critic just asked to see the chef personally to compliment the soup!',
      'Yes, and a food TV camera crew just entered the dining room live on air.'
    ]
  },
  {
    id: 'ya-3',
    scenario: 'Emergency Space Station Airlock',
    starterLine: 'Telemetry indicates an asteroid fragment breached solar array panel four, cutting off main generator life support.',
    level: 'advanced',
    suggestedTwists: [
      'Yes, and our backup batteries have exactly twenty minutes of reserve oxygen.',
      'Yes, and ground control reports an atmospheric interference blocking radio transmission.',
      'Yes, and we have to manually venture outside without tether assistance.'
    ]
  },
  {
    id: 'ya-4',
    scenario: 'The Talking Backpack at School',
    starterLine: 'I opened my school backpack during English class, and my notebook suddenly asked for a cup of tea.',
    level: 'beginner',
    suggestedTwists: [
      'Yes, and my pencil started dancing on the desk!',
      'Yes, and the teacher looked surprised and smiled at the notebook!',
      'Yes, and my lunchbox offered to share a cookie.'
    ]
  },
  {
    id: 'ya-5',
    scenario: 'Lost Puppy in the Park',
    starterLine: 'While jogging in the park this morning, a tiny white puppy carrying a blue envelope ran right up to my shoes.',
    level: 'beginner',
    suggestedTwists: [
      'Yes, and the envelope had a map to a nearby bakery!',
      'Yes, and the puppy wore a collar with a silver bell.',
      'Yes, and we found its owner waiting near the fountain.'
    ]
  },
  {
    id: 'ya-6',
    scenario: 'Double-Booked Wedding Venue',
    starterLine: 'We just arrived to decorate the hall for our school festival, but a wedding planner insists she booked the exact same room.',
    level: 'intermediate',
    suggestedTwists: [
      'Yes, and the guests are already arriving in fifteen minutes!',
      'Yes, and we decided to combine both events with a creative theme.',
      'Yes, and the venue manager just offered us the rooftop garden instead.'
    ]
  },
  {
    id: 'ya-7',
    scenario: 'Mystery Package Delivered to the Office',
    starterLine: 'A locked silver briefcase with no return address was placed on the reception desk five minutes before our big presentation.',
    level: 'intermediate',
    suggestedTwists: [
      'Yes, and a sticky note on top had our team’s initials on it.',
      'Yes, and inside was the prototype everyone thought was lost!',
      'Yes, and a quiet countdown timer started blinking.'
    ]
  },
  {
    id: 'ya-8',
    scenario: 'City-Wide Digital Blackout',
    starterLine: 'At 9:00 AM sharp, every smartphone, traffic light, and payment terminal in the financial district froze simultaneously.',
    level: 'advanced',
    suggestedTwists: [
      'Yes, and paper maps suddenly became the most valuable asset on the street.',
      'Yes, and our emergency broadcast van is the only working communication hub.',
      'Yes, and we discovered the outage originated from an outdated satellite relay.'
    ]
  },
  {
    id: 'ya-9',
    scenario: 'Negotiating with an Autonomous AI Judge',
    starterLine: 'The city council replaced small-claims court with an AI mediator, and today it ruled against its own programmer.',
    level: 'advanced',
    suggestedTwists: [
      'Yes, and reporters are demanding to inspect the decision algorithm live.',
      'Yes, and the programmer must now appeal using purely human ethical arguments.',
      'Yes, and the AI cited a 200-year-old precedent nobody remembered.'
    ]
  }
];

// 3. 4/3/2 TECHNIQUE PROMPTS
export const FOUR_THREE_TWO_TOPICS: FourThreeTwoTopic[] = [
  {
    id: 'ftt-1',
    title: 'The Most Impactful Teacher or Mentor in Your Life',
    level: 'beginner',
    description: 'Round 1 (4 mins): Tell the full story with all details. Round 2 (3 mins): Sharpen the narrative, removing pauses. Round 3 (2 mins): Deliver the punchy, high-impact essence.',
    outline: [
      'Who this mentor was and where you met',
      'One specific lesson or challenge they guided you through',
      'How that interaction permanently altered your mindset today'
    ]
  },
  {
    id: 'ftt-2',
    title: 'A Critical Turning Point When a Mistake Led to Success',
    level: 'intermediate',
    description: 'Compress a complex narrative from 4 minutes down to 2 minutes while maintaining vivid emotional delivery.',
    outline: [
      'The initial ambitious goal and what went catastrophically wrong',
      'The immediate emotional reaction and how you recalibrated',
      'The unexpected breakthrough that emerged solely because of the failure'
    ]
  },
  {
    id: 'ftt-3',
    title: 'How Emerging Technology Will Reshape Human Empathy by 2040',
    level: 'advanced',
    description: 'A structured analytical speech. Focus on precision vocabulary and elimination of filler phrases across the 3 rounds.',
    outline: [
      'Current trends in hyper-digital isolation vs virtual connection',
      'The psychological dilemma of AI companion relationships',
      'A philosophical framework for safeguarding authentic human vulnerability'
    ]
  },
  {
    id: 'ftt-4',
    title: 'My Favorite Weekend Routine & Why It Recharges Me',
    level: 'beginner',
    description: 'Speak naturally about your weekend habits, tightening your sentences each round.',
    outline: [
      'Morning activities you look forward to',
      'Who you spend time with and what you eat',
      'Why this routine makes Monday easier'
    ]
  },
  {
    id: 'ftt-5',
    title: 'A Memorable Family Meal or Celebration',
    level: 'beginner',
    description: 'Describe a happy gathering with simple past tense verbs and clear feelings.',
    outline: [
      'When and where the celebration happened',
      'The best food or funniest moment',
      'Why you still remember it fondly'
    ]
  },
  {
    id: 'ftt-6',
    title: 'Why Every Student Should Learn One Practical Life Skill',
    level: 'intermediate',
    description: 'Present a persuasive talk from 4 minutes down to a crisp 2-minute pitch.',
    outline: [
      'Which skill matters most (cooking, budgeting, or first aid)',
      'A real situation where that skill saves the day',
      'How schools or courses can teach it practically'
    ]
  },
  {
    id: 'ftt-7',
    title: 'The Hidden Benefits of Traveling Alone at Least Once',
    level: 'intermediate',
    description: 'Balance personal storytelling with clear supporting reasons across all 3 timed rounds.',
    outline: [
      'Common fears before taking a solo trip',
      'Confidence gained from solving small problems alone',
      'One piece of advice for first-time solo travelers'
    ]
  },
  {
    id: 'ftt-8',
    title: 'The Economics of Attention in Modern Media',
    level: 'advanced',
    description: 'Synthesize complex ideas concisely while eliminating hesitation fillers.',
    outline: [
      'How short-form algorithms monetize human focus',
      'Long-term cognitive costs for deep reading and patience',
      'Practical digital habits to reclaim intentional attention'
    ]
  },
  {
    id: 'ftt-9',
    title: 'Urban Sustainability: Designing Cities Around People, Not Cars',
    level: 'advanced',
    description: 'Deliver an executive-level policy argument across 4, 3, and 2 minutes.',
    outline: [
      'Hidden costs of car-centric urban planning',
      'Successful examples of walkable green neighborhoods',
      'Economic and health gains for future generations'
    ]
  }
];

// 4. SPEED TALKING / FISHBOWL
export const SPEED_TALKING_TOPICS: SpeedTalkingTopic[] = [
  {
    id: 'st-1',
    topic: 'What makes a true friend versus an acquaintance?',
    category: 'Relationships',
    level: 'beginner',
    guideQuestions: [
      'Do you prefer having a large circle or 2-3 deep friends?',
      'What is an absolute deal-breaker in friendship for you?'
    ]
  },
  {
    id: 'st-2',
    topic: 'If you had unlimited funding to solve one global issue, which would you pick?',
    category: 'Global Vision',
    level: 'intermediate',
    guideQuestions: [
      'Would you focus on clean drinking water, education, or climate renewal?',
      'What immediate action would you take in your first 100 days?'
    ]
  },
  {
    id: 'st-3',
    topic: 'Is absolute privacy a fundamental human right, or must it yield to national security?',
    category: 'Ethics & Law',
    level: 'advanced',
    guideQuestions: [
      'How do you view government backdoors in encrypted messaging?',
      'Where is the dividing line between public safety and totalitarian surveillance?'
    ]
  },
  {
    id: 'st-4',
    topic: 'Morning person or night owl: which schedule works better for you?',
    category: 'Lifestyle',
    level: 'beginner',
    guideQuestions: [
      'What time do you usually wake up and feel most energetic?',
      'What is your favorite thing to do in the morning or late at night?'
    ]
  },
  {
    id: 'st-5',
    topic: 'If you could visit any country for 3 days, where would you go and why?',
    category: 'Travel',
    level: 'beginner',
    guideQuestions: [
      'What famous food or landmark would you try first?',
      'Who would you invite to travel with you?'
    ]
  },
  {
    id: 'st-6',
    topic: 'Should homework be replaced by hands-on creative projects?',
    category: 'Education',
    level: 'intermediate',
    guideQuestions: [
      'Do traditional worksheets help memory or just create stress?',
      'What kind of project helps students learn English fastest?'
    ]
  },
  {
    id: 'st-7',
    topic: 'How has online shopping changed the way people save or spend money?',
    category: 'Modern Habits',
    level: 'intermediate',
    guideQuestions: [
      'Have you ever bought something impulsively because of a flash sale?',
      'What is one rule you use to shop smarter online?'
    ]
  },
  {
    id: 'st-8',
    topic: 'Should corporations be legally accountable for the environmental footprint of their suppliers?',
    category: 'Global Policy',
    level: 'advanced',
    guideQuestions: [
      'How can supply-chain transparency be enforced fairly across borders?',
      'Would stricter rules raise consumer prices too much?'
    ]
  },
  {
    id: 'st-9',
    topic: 'Can universal basic income (UBI) foster entrepreneurship or reduce motivation to work?',
    category: 'Economics',
    level: 'advanced',
    guideQuestions: [
      'Which industries are most vulnerable to automation?',
      'What pilot results would convince skeptics either way?'
    ]
  }
];

// 5. SHADOWING PRACTICE LESSONS
export const SHADOWING_LESSONS: ShadowingLesson[] = [
  {
    id: 'shad-1',
    title: 'Mastering Warm Conversational Openers',
    level: 'beginner',
    speaker: 'Emma (US Accent)',
    accent: 'American - Friendly',
    topic: 'Everyday Politeness & Greeting',
    sentences: [
      {
        id: 's1',
        text: 'Good morning! It is really wonderful to finally connect with you in person today.',
        emphasisWords: ['wonderful', 'finally', 'connect', 'person'],
        phoneticTips: 'Link "finally connect" smoothly; do not pause after "is".'
      },
      {
        id: 's2',
        text: 'How has your week been treating you so far? I hope things have not been too hectic.',
        emphasisWords: ['week', 'treating', 'hectic'],
        phoneticTips: 'Soften the "t" in "treating you" like "treatin-you".'
      },
      {
        id: 's3',
        text: 'I would love to grab a cup of coffee and hear all about your latest project.',
        emphasisWords: ['love', 'coffee', 'latest', 'project'],
        phoneticTips: 'Drop the heavy "d" in "I\'d love" into a gentle glottal stop.'
      }
    ]
  },
  {
    id: 'shad-2',
    title: 'Delivering an Inspiring Keynote Opening',
    level: 'intermediate',
    speaker: 'David (UK Accent)',
    accent: 'British - Authoritative',
    topic: 'Public Speaking & Executive Presence',
    sentences: [
      {
        id: 's4',
        text: 'The greatest obstacle to authentic communication is the comforting illusion that it has already taken place.',
        emphasisWords: ['obstacle', 'authentic', 'illusion', 'taken place'],
        phoneticTips: 'Crisp British "t" on "obstacle" and "authentic". Keep pitch deliberate.'
      },
      {
        id: 's5',
        text: 'When we dare to listen with open curiosity rather than defensive anticipation, true collaboration begins.',
        emphasisWords: ['curiosity', 'defensive', 'collaboration', 'begins'],
        phoneticTips: 'Rise on "curiosity", dip slightly on "defensive", then land firmly on "begins".'
      }
    ]
  },
  {
    id: 'shad-3',
    title: 'The Art of Persuasive Executive Negotiation',
    level: 'advanced',
    speaker: 'Victoria (Neutral International)',
    accent: 'International - Crisp & Strategic',
    topic: 'High-Stakes Corporate Negotiations',
    sentences: [
      {
        id: 's6',
        text: 'Our strategic priority is not simply closing a transaction, but establishing an enduring partnership characterized by reciprocal transparency.',
        emphasisWords: ['transaction', 'enduring partnership', 'reciprocal transparency'],
        phoneticTips: 'Sustain cadence through "reciprocal transparency"; do not rush the multisyllabic terms.'
      },
      {
        id: 's7',
        text: 'If we align our core incentives around long-term customer retention, both organizations will realize exponential enterprise value.',
        emphasisWords: ['incentives', 'retention', 'exponential', 'value'],
        phoneticTips: 'Punch the consonants in "core incentives" and "exponential".'
      }
    ]
  },
  {
    id: 'shad-4',
    title: 'Ordering Smoothly at a Restaurant',
    level: 'beginner',
    speaker: 'Emma (US Accent)',
    accent: 'American - Polite',
    topic: 'Food & Hospitality',
    sentences: [
      {
        id: 's8',
        text: 'Excuse me, could we take a look at the lunch menu and two glasses of water, please?',
        emphasisWords: ['excuse me', 'lunch menu', 'please'],
        phoneticTips: 'Keep rising polite intonation at the end of the request.'
      },
      {
        id: 's9',
        text: 'Everything tastes delicious! Thank you so much for the quick and friendly service.',
        emphasisWords: ['delicious', 'thank you', 'friendly'],
        phoneticTips: 'Smile slightly while speaking to sound naturally warm.'
      }
    ]
  },
  {
    id: 'shad-5',
    title: 'Asking for Directions in a New City',
    level: 'beginner',
    speaker: 'Oliver (UK Accent)',
    accent: 'British - Clear',
    topic: 'Travel & Navigation',
    sentences: [
      {
        id: 's10',
        text: 'Pardon me, is the central train station within walking distance from this corner?',
        emphasisWords: ['pardon me', 'central', 'walking distance'],
        phoneticTips: 'Stress "central" and "walking distance" clearly.'
      },
      {
        id: 's11',
        text: 'Go straight ahead for two blocks, then turn left right after the green bookstore.',
        emphasisWords: ['straight ahead', 'turn left', 'bookstore'],
        phoneticTips: 'Pause briefly at the comma so directions are easy to follow.'
      }
    ]
  },
  {
    id: 'shad-6',
    title: 'Presenting a Weekly Team Update',
    level: 'intermediate',
    speaker: 'Maya (US Accent)',
    accent: 'American - Professional',
    topic: 'Workplace Updates',
    sentences: [
      {
        id: 's12',
        text: 'This week our team completed the user survey and identified three priorities for next Monday.',
        emphasisWords: ['completed', 'identified', 'three priorities'],
        phoneticTips: 'Articulate the "-ed" ending cleanly in "completed".'
      },
      {
        id: 's13',
        text: 'Before we wrap up, does anyone have feedback or blockers we should address today?',
        emphasisWords: ['wrap up', 'feedback', 'blockers'],
        phoneticTips: 'Link "wrap up" smoothly as one rhythmic phrase.'
      }
    ]
  },
  {
    id: 'shad-7',
    title: 'Telling an Engaging Travel Story',
    level: 'intermediate',
    speaker: 'Liam (UK Accent)',
    accent: 'British - Storytelling',
    topic: 'Narrative Intonation',
    sentences: [
      {
        id: 's14',
        text: 'Just as we thought the last ferry had departed, the captain waved us onto the deck.',
        emphasisWords: ['last ferry', 'departed', 'waved'],
        phoneticTips: 'Build suspense in the first clause, then brighten your tone on "waved".'
      }
    ]
  },
  {
    id: 'shad-8',
    title: 'Summarizing Research Findings Concisely',
    level: 'advanced',
    speaker: 'Dr. Clara (US Accent)',
    accent: 'American - Academic',
    topic: 'Academic & Analytical Speech',
    sentences: [
      {
        id: 's15',
        text: 'Although the preliminary dataset appeared inconclusive, longitudinal analysis revealed a statistically significant correlation.',
        emphasisWords: ['preliminary', 'longitudinal', 'statistically significant'],
        phoneticTips: 'Pace multisyllabic words evenly without dropping middle syllables.'
      }
    ]
  },
  {
    id: 'shad-9',
    title: 'Diplomatically Disagreeing in a Boardroom',
    level: 'advanced',
    speaker: 'Arthur (UK Accent)',
    accent: 'British - Diplomatic',
    topic: 'Executive Communication',
    sentences: [
      {
        id: 's16',
        text: 'I appreciate the ambition behind that timeline; however, we must safeguard quality before scaling globally.',
        emphasisWords: ['appreciate', 'however', 'safeguard quality'],
        phoneticTips: 'Use a calm downward inflection on "however" to sound composed and persuasive.'
      }
    ]
  }
];

// 6. VISUAL STORYTELLING PROMPTS
export const VISUAL_STORY_PROMPTS: VisualStoryPrompt[] = [
  {
    id: 'vis-1',
    title: 'The Old Clockmaker\'s Secret Blueprint',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
    level: 'beginner',
    promptQuestions: [
      'What is happening at this workbench right now?',
      'Who is the craftsman and what rare tool is he holding?',
      'What happened right before this moment?',
      'What miraculous event might happen once the clock ticks midnight?'
    ],
    suggestedVocab: ['Intricate gears', 'Magnifying glass', 'Antique timepiece', 'Whispering tick-tock', 'Masterpiece']
  },
  {
    id: 'vis-2',
    title: 'The Solitary Hiker on the Mist-Covered Ridge',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    level: 'intermediate',
    promptQuestions: [
      'Who is this solitary traveler standing above the clouds?',
      'Why did they embark on this solitary climb?',
      'What difficult decision are they contemplating on this summit?',
      'What will they discover when they descend into the opposite valley?'
    ],
    suggestedVocab: ['Breathtaking panoramic view', 'Dense alpine fog', 'Perseverance', 'Solitude', 'Turning point']
  },
  {
    id: 'vis-3',
    title: 'Late Night High-Tech Laboratory Breakthrough',
    imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80',
    level: 'advanced',
    promptQuestions: [
      'What high-stakes experiment reached a critical threshold at 2:00 AM?',
      'What conflicting pressures are weighing on the scientist\'s conscience?',
      'Who funded this research and what are their covert motivations?',
      'How could this scientific revelation destabilize global industries tomorrow?'
    ],
    suggestedVocab: ['Breakthrough discovery', 'Fluorescent luminescence', 'Ethical dilemma', 'Spectrometry reading', 'Irreversible consequences']
  },
  {
    id: 'vis-4',
    title: 'Sunny Morning at the Neighborhood Bakery',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    level: 'beginner',
    promptQuestions: [
      'What fresh pastries can you see on the counter?',
      'Who is the first customer entering the shop this morning?',
      'What delicious smell fills the street outside?'
    ],
    suggestedVocab: ['Freshly baked', 'Warm croissant', 'Friendly baker', 'Golden crust', 'Morning rush']
  },
  {
    id: 'vis-5',
    title: 'Rainy Afternoon Reading by the Window',
    imageUrl: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=800&q=80',
    level: 'beginner',
    promptQuestions: [
      'What kind of book is the reader enjoying?',
      'What sounds can be heard outside the window?',
      'How does the room feel on a rainy afternoon?'
    ],
    suggestedVocab: ['Cozy blanket', 'Raindrops', 'Quiet afternoon', 'Cup of tea', 'Favorite chapter']
  },
  {
    id: 'vis-6',
    title: 'Bustling Night Market in Asia',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    level: 'intermediate',
    promptQuestions: [
      'What sights, sounds, and aromas greet visitors entering this street?',
      'Describe a lively conversation between a vendor and a curious traveler.',
      'What unexpected treasure or dish did the traveler discover?'
    ],
    suggestedVocab: ['Vibrant lanterns', 'Sizzling street food', 'Bargaining', 'Bustling crowd', 'Authentic flavor']
  },
  {
    id: 'vis-7',
    title: 'Two Photographers Waiting for Golden Hour',
    imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
    level: 'intermediate',
    promptQuestions: [
      'How long have they waited for the light to change?',
      'What story are they trying to capture in one single frame?',
      'What happens in the final five minutes before sunset?'
    ],
    suggestedVocab: ['Golden hour', 'Horizon', 'Patience', 'Shutter click', 'Dramatic silhouette']
  },
  {
    id: 'vis-8',
    title: 'Abandoned Library Reclaimed by Nature',
    imageUrl: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80',
    level: 'advanced',
    promptQuestions: [
      'What historical event caused this grand archive to be left untouched for decades?',
      'What forgotten manuscript does the protagonist hope to recover?',
      'How does the contrast between decay and knowledge shape the story’s theme?'
    ],
    suggestedVocab: ['Architectural decay', 'Forgotten archive', 'Sunbeams', 'Preserved wisdom', 'Melancholic beauty']
  },
  {
    id: 'vis-9',
    title: 'Global Summit at a Glass Skyscraper',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    level: 'advanced',
    promptQuestions: [
      'What high-stakes treaty is being negotiated behind these glass walls?',
      'Describe the tension between economic ambition and environmental responsibility.',
      'What decisive announcement surprises the press outside?'
    ],
    suggestedVocab: ['Skyline', 'Diplomatic tension', 'Unprecedented treaty', 'Stakeholders', 'Turning point']
  }
];

// 7. TONGUE TWISTERS
export const TONGUE_TWISTERS: TongueTwisterItem[] = [
  {
    id: 'tt-1',
    title: 'Seashells by the Seashore',
    text: 'She sells seashells by the seashore. The shells she sells are surely seashells.',
    level: 'beginner',
    focusSound: '/s/ vs /ʃ/ (sh)',
    targetSeconds: 10,
    tips: 'Bedakan bunyi desis tipis "s" dan bunyi tebal "sh" secara jelas tanpa terburu-buru.'
  },
  {
    id: 'tt-2',
    title: 'Red Lorry, Yellow Lorry',
    text: 'Red lorry, yellow lorry, red lorry, yellow lorry, red lorry, yellow lorry.',
    level: 'beginner',
    focusSound: '/r/ vs /l/',
    targetSeconds: 8,
    tips: 'Latih kelenturan lidah berpindah dari posisi "r" (lidah melengkung) ke "l" (ujung lidah menyentuh langit-langit).'
  },
  {
    id: 'tt-3',
    title: 'Peter Piper Picked',
    text: 'Peter Piper picked a peck of pickled peppers. A peck of pickled peppers Peter Piper picked.',
    level: 'intermediate',
    focusSound: 'Aspirated /p/',
    targetSeconds: 12,
    tips: 'Berikan letupan udara ringan di setiap huruf "p" agar terdengar tajam dan natural.'
  },
  {
    id: 'tt-4',
    title: 'Betty Botter’s Bitter Butter',
    text: 'Betty Botter bought some butter, but she said the butter’s bitter. If I put it in my batter, it will make my batter bitter.',
    level: 'intermediate',
    focusSound: '/b/ & /t/',
    targetSeconds: 15,
    tips: 'Jaga ritme tetap stabil dan perjelas vokal pendek pada "butter", "bitter", dan "batter".'
  },
  {
    id: 'tt-5',
    title: 'How Much Wood Would a Woodchuck Chuck',
    text: 'How much wood would a woodchuck chuck if a woodchuck could chuck wood? He would chuck as much wood as a woodchuck could.',
    level: 'advanced',
    focusSound: '/w/ & /tʃ/ (ch)',
    targetSeconds: 14,
    tips: 'Bulatkan bibir saat mengucapkan "wood" dan "would", lalu hentakkan bunyi "ch" pada "chuck".'
  },
  {
    id: 'tt-6',
    title: 'Unique New York & Irish Wristwatch',
    text: 'Unique New York, you know you need unique New York. Truly rural Irish wristwatch.',
    level: 'advanced',
    focusSound: 'Cluster /r/, /j/, & /ʃw/',
    targetSeconds: 12,
    tips: 'Fokus pada artikulasi suku kata akhir agar tidak melebur saat diucapkan cepat.'
  },
  {
    id: 'tt-7',
    title: 'Fresh Fried Fish',
    text: 'Fresh fried fish, fish fresh fried, fried fish fresh, fish fried fresh.',
    level: 'beginner',
    focusSound: '/f/ & /ʃ/ (sh)',
    targetSeconds: 9,
    tips: 'Sentuhkan gigi atas ke bibir bawah dengan lembut untuk bunyi "f" dan jaga ritme tetap santai.'
  },
  {
    id: 'tt-8',
    title: 'Fuzzy Wuzzy Was a Bear',
    text: 'Fuzzy Wuzzy was a bear. Fuzzy Wuzzy had no hair. Fuzzy Wuzzy wasn’t very fuzzy, was he?',
    level: 'intermediate',
    focusSound: '/z/ vs /w/',
    targetSeconds: 10,
    tips: 'Getarkan pita suara pada bunyi "z" di kata "Fuzzy" dan "was".'
  },
  {
    id: 'tt-9',
    title: 'The Sixth Sick Sheikh’s Sixth Sheep',
    text: 'The sixth sick sheikh’s sixth sheep’s sick.',
    level: 'advanced',
    focusSound: 'Cluster /ksθ/ & /ʃ/',
    targetSeconds: 10,
    tips: 'Ucapkan perlahan dulu di putaran pertama agar lidah terbiasa berpindah antara "s", "th", dan "sh".'
  }
];
