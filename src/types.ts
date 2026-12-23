export type IslandId = 'm39' | 'm51' | 'm59' | 'm60' | 'prek09' | 't27p1' | 'sci1' | 'sci2';

export type Subject = 'math' | 'thai' | 'science';

export type VisualKind =
  | 'length-compare'
  | 'length-units'
  | 'length-ruler'
  | 'length-estimate'
  | 'length-bars'
  | 'length-convert'
  | 'geom-3d'
  | 'geom-3d-count'
  | 'geom-2d'
  | 'geom-2d-sides'
  | 'geom-object-outline'
  | 'geom-pattern'
  | 'geom-odd-one'
  | 'pos-row'
  | 'pos-seating-3x3'
  | 'pos-cabinet'
  | 'pos-lanes'
  | 'pos-store'
  | 'pos-seats-grid'
  | 'pos-medals'
  | 'pos-wins'
  | 'num-blocks'
  | 'num-place'
  | 'num-expand'
  | 'num-compare'
  | 'num-order'
  | 'num-sequence'
  | 'num-chart-slice'
  | 'thai-pic'
  | 'thai-pics-choice'
  | 'thai-word-card'
  | 'thai-triyang'
  | 'thai-sentence'
  | 'thai-blank'
  | 'sci-plant-diagram'
  | 'sci-body-card'
  | 'sci-habitat'
  | 'sci-sink-tank'
  | 'sci-sound-wave'
  | 'sci-rock-card'
  | 'sci-sky-scene'
  | 'sci-material-card';

export interface QuestionVisual {
  kind: VisualKind;
  data: Record<string, any>;
}

export interface QuizChoice {
  label: string;
  /** Optional custom Thai speech text so TTS doesn't leak answers or misread symbols */
  speak?: string;
  /** Optional SVG mini-illustration key for picture choices */
  picKey?: string;
  /** Optional shape/color spec for visual choice buttons */
  shapeSpec?: {
    shape: 'circle' | 'oval' | 'triangle' | 'square' | 'rect' | 'sphere' | 'box' | 'cylinder' | 'cone';
    color: string;
    size?: 'sm' | 'md' | 'lg';
  };
  /** Optional sub-label like ก. ข. badge */
  badge?: string;
}

export interface QuizQuestion {
  id: string;
  islandId: IslandId;
  stageId: string;
  prompt: string;
  /** Text read aloud by Thai TTS when student taps speaker or auto-read is enabled */
  speakPrompt?: string;
  /** Should choices be read aloud? False for letter-sound/visual recognition questions */
  readChoices?: boolean;
  /** Optional visual stimulus (SVG cartoon / ruler / blocks / pattern / picture clue) */
  visual?: QuestionVisual;
  /** 2 to 4 answer choices */
  choices: QuizChoice[];
  /** Index of the right choice (0-based) */
  answerIndex: number;
  /** Short encouraging explanation shown right after answering */
  explanation: string;
  /** Friendly optional hint when student asks for help */
  hint?: string;
  /** Original worksheet/set tag e.g. "ใบงานที่ 11" or "ชุดที่ 1 ข้อ 1" */
  sourceRef?: string;
}

export type MiniGameType =
  | 'paintbox-m39'
  | 'pattern-builder-m51'
  | 'shape-canvas-m51'
  | 'cabinet-tap-m59'
  | 'hundred-slice-m60'
  | 'basket-sort-prek09'
  | 'consonant-board-prek09'
  | 'sink-float-sci1'
  | 'material-sort-sci2';

export interface StageDef {
  id: string;
  stageId?: string;
  islandId: IslandId;
  title: string;
  subtitle: string;
  emoji: string;
  badgeColor: string;
  questions: QuizQuestion[];
  /** Optional mini-game launched instead of or alongside standard quiz */
  miniGame?: MiniGameType;
  /** How many questions to sample per play (default: all if <= 10, else 10) */
  playCount?: number;
}

export interface StudyCard {
  title: string;
  color: string;
  emoji: string;
  bullets: string[];
  example?: string;
  speak?: string;
}

export interface IslandDef {
  id: IslandId;
  subject: Subject;
  order: number;
  name: string;
  shortName: string;
  pdfTitle: string;
  description: string;
  emoji: string;
  theme: {
    bg: string;
    card: string;
    border: string;
    shadow: string;
    accent: string;
    pill: string;
    text: string;
  };
  stages: StageDef[];
  studyCards: StudyCard[];
  bonusGames?: {
    id: MiniGameType;
    title: string;
    desc: string;
    emoji: string;
  }[];
}

export interface AudioSettings {
  sfxEnabled: boolean;
  voiceEnabled: boolean;
  autoRead: boolean;
  musicEnabled: boolean;
  speechRate: number;
}

export interface StageRecord {
  bestScore: number;
  total: number;
  stars: number; // 0..3
  plays: number;
  lastPlayedAt: string;
}

export interface ProgressState {
  playerName: string;
  totalStars: number;
  bestStreak: number;
  totalAnswered: number;
  totalCorrect: number;
  stageRecords: Record<string, StageRecord>;
  unlockedStickers: string[];
  mockExamsTaken: number;
  mockBestPercent: number;
  miniGamesCompleted: string[];
  settings: AudioSettings;
}

export interface StickerDef {
  id: string;
  title: string;
  desc: string;
  emoji: string;
  color: string;
  condition: (p: ProgressState) => boolean;
}

export type AppView =
  | { name: 'home' }
  | { name: 'island'; islandId: IslandId }
  | { name: 'study'; islandId: IslandId }
  | { name: 'quiz'; title: string; subtitle: string; questions: QuizQuestion[]; stageId: string; islandId?: IslandId; isMock?: boolean; timerSeconds?: number }
  | { name: 'result'; title: string; score: number; total: number; starsEarned: number; maxStreak: number; wrongQuestions: QuizQuestion[]; islandId?: IslandId; stageId: string; isMock?: boolean; newlyUnlocked: string[]; nextStage?: StageDef }
  | { name: 'minigame'; game: MiniGameType; islandId: IslandId; title: string }
  | { name: 'mock-setup' }
  | { name: 'stickers' }
  | { name: 'parent' };
