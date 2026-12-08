import type { DashboardSummary, JournalEntry, MoodTrendPoint, WeeklyReflection } from '../types';

const now = new Date();
const daysAgo = (d: number) => new Date(now.getTime() - d * 86400000).toISOString();
const dateLabel = (d: number) => new Date(now.getTime() - d * 86400000).toISOString().slice(0, 10);

export const DEMO_ENTRIES: JournalEntry[] = [
  {
    id: 'demo-entry-1',
    title: 'College Presentation & Quiet Confidence',
    content:
      'Aaj mera college mein presentation tha aur mujhe bahut confidence feel hua. Shuru mein thoda nervous tha, lekin jab maine bolna shuru kiya toh sab smooth chala gaya. Mujhe lagta hai ki main apne goals ki taraf improve kar rahi hoon.',
    moodRating: 5,
    sleepTag: '7-8 hrs',
    exerciseTag: 'Evening walk',
    tags: ['college', 'growth', 'confidence'],
    isDraft: false,
    source: 'VOICE',
    analysisStatus: 'COMPLETED',
    analysis: {
      id: 'demo-an-1',
      primaryEmotion: 'proud',
      intensity: 4,
      themes: ['academics', 'self-growth', 'confidence'],
      summary:
        'You felt a strong sense of accomplishment after delivering your college presentation smoothly despite initial nervousness.',
      reflectionQuestion: 'What preparation habit helped you move past the initial nervousness today?',
      suggestion: 'Take a moment to acknowledge this milestone and carry the same calm pacing into your next project.',
      distressFlagged: false,
      modelUsed: 'gemini-2.5-flash (Demo)',
      analyzedAt: daysAgo(0),
    },
    createdAt: daysAgo(0),
    updatedAt: daysAgo(0),
  },
  {
    id: 'demo-entry-2',
    title: 'Rainy Evening & Chai',
    content:
      'Subah se kaafi workload tha, par shaam ko baarish ke saath ek cup adrak chai ne mood kaafi calm kar diya. Sometimes slowing down for 20 minutes changes the entire evening.',
    moodRating: 4,
    sleepTag: '6-7 hrs',
    exerciseTag: 'Stretching',
    tags: ['mindfulness', 'self-care', 'evening'],
    isDraft: false,
    source: 'TYPED',
    analysisStatus: 'COMPLETED',
    analysis: {
      id: 'demo-an-2',
      primaryEmotion: 'calm',
      intensity: 3,
      themes: ['self-care', 'work-life balance'],
      summary: 'After a busy morning, taking a quiet pause in the evening helped restore a sense of calm.',
      reflectionQuestion: 'How can you protect a small 20-minute pause on busier weekdays?',
      suggestion: 'Keep honoring these small sensory rituals when work feels heavy.',
      distressFlagged: false,
      modelUsed: 'gemini-2.5-flash (Demo)',
      analyzedAt: daysAgo(1),
    },
    createdAt: daysAgo(1),
    updatedAt: daysAgo(1),
  },
  {
    id: 'demo-entry-3',
    title: 'Project Deadline Pressure',
    content:
      'Aaj thoda overwhelmed feel ho raha hai kyunki submission paas aa raha hai aur bugs resolve karne mein time lag raha hai. Taking it one module at a time.',
    moodRating: 2,
    sleepTag: '5-6 hrs',
    exerciseTag: 'None',
    tags: ['studies', 'deadline', 'stress'],
    isDraft: false,
    source: 'TYPED',
    analysisStatus: 'COMPLETED',
    analysis: {
      id: 'demo-an-3',
      primaryEmotion: 'anxious',
      intensity: 4,
      themes: ['studies', 'stress-management'],
      summary: 'Upcoming project deadlines and debugging hurdles created temporary overwhelm.',
      reflectionQuestion: 'Which single task, if finished first, would give you the most relief tonight?',
      suggestion: 'Break the remaining work into 25-minute focused blocks and prioritize rest tonight.',
      distressFlagged: false,
      modelUsed: 'gemini-2.5-flash (Demo)',
      analyzedAt: daysAgo(3),
    },
    createdAt: daysAgo(3),
    updatedAt: daysAgo(3),
  },
  {
    id: 'demo-entry-4',
    title: 'Morning Walk & Clarity',
    content:
      'Went for an early morning walk without my phone. Felt grounded and grateful for supportive friends.',
    moodRating: 4,
    sleepTag: '8+ hrs',
    exerciseTag: '30 min walk',
    tags: ['gratitude', 'health', 'friends'],
    isDraft: false,
    source: 'TYPED',
    analysisStatus: 'COMPLETED',
    analysis: {
      id: 'demo-an-4',
      primaryEmotion: 'grateful',
      intensity: 4,
      themes: ['health', 'gratitude', 'relationships'],
      summary: 'A phone-free morning walk brought mental clarity and appreciation for close friendships.',
      reflectionQuestion: 'What made that quiet morning walk feel different from a usual morning?',
      suggestion: 'Try keeping the first 15 minutes of tomorrow screen-free as well.',
      distressFlagged: false,
      modelUsed: 'gemini-2.5-flash (Demo)',
      analyzedAt: daysAgo(5),
    },
    createdAt: daysAgo(5),
    updatedAt: daysAgo(5),
  },
];

export const DEMO_TRENDS_7: MoodTrendPoint[] = [
  { date: dateLabel(6), averageMood: 3.5, entryCount: 1, dominantEmotion: 'calm' },
  { date: dateLabel(5), averageMood: 4.0, entryCount: 1, dominantEmotion: 'grateful' },
  { date: dateLabel(4), averageMood: null, entryCount: 0 },
  { date: dateLabel(3), averageMood: 2.0, entryCount: 1, dominantEmotion: 'anxious' },
  { date: dateLabel(2), averageMood: 3.5, entryCount: 1, dominantEmotion: 'reflective' },
  { date: dateLabel(1), averageMood: 4.0, entryCount: 1, dominantEmotion: 'calm' },
  { date: dateLabel(0), averageMood: 5.0, entryCount: 1, dominantEmotion: 'proud' },
];

export const DEMO_WEEKLY_REFLECTION: WeeklyReflection = {
  id: 'demo-reflection-1',
  weekStartDate: dateLabel(6),
  weekEndDate: dateLabel(0),
  emotionalOverview:
    'This week showed a meaningful arc from mid-week deadline pressure toward renewed calm and self-confidence. You balanced academic effort with intentional pauses.',
  commonThemes: ['academics', 'self-care', 'self-growth', 'gratitude'],
  positivePatterns: [
    'Screen-free morning walks and evening tea breaks reliably restored your calm.',
    'Preparing steadily helped you turn initial presentation nerves into confidence.',
  ],
  difficultMoments: [
    'Debugging under a tight deadline mid-week lowered your energy and sleep.',
  ],
  reflectionQuestions: [
    'What helped you bounce back so effectively after Wednesday’s stress?',
    'Which small daily habit feels easiest to keep during exam or project weeks?',
  ],
  supportiveSuggestions: [
    'Protect your 7–8 hour sleep window before high-focus days.',
    'Continue using short voice reflections right after big milestones.',
  ],
  entryCount: 4,
  modelUsed: 'gemini-2.5-flash (Demo)',
  createdAt: daysAgo(0),
};

export const DEMO_SUMMARY: DashboardSummary = {
  averageMood: 3.8,
  totalEntries: 4,
  weeklyEntryCount: 4,
  topRecurringTheme: 'self-care',
  emotionBreakdown: [
    { emotion: 'calm', count: 2 },
    { emotion: 'proud', count: 1 },
    { emotion: 'grateful', count: 1 },
    { emotion: 'anxious', count: 1 },
  ],
  topThemes: [
    { theme: 'self-care', count: 3 },
    { theme: 'academics', count: 2 },
    { theme: 'self-growth', count: 2 },
    { theme: 'gratitude', count: 1 },
  ],
  recentEntries: DEMO_ENTRIES,
  latestWeeklyReflection: DEMO_WEEKLY_REFLECTION,
  aiConfigured: true,
};
