export type AcademicLevelId = 'primaria' | 'secundaria' | 'bachillerato' | 'universidad';

export type ModuleId =
  | 'ballistics'
  | 'circuits'
  | 'waves'
  | 'balance'
  | 'vectors'
  | 'chemistry'
  | 'thermo'
  | 'quiz'
  | 'blitz'
  | 'trivia'
  | 'daily'
  | 'duel';

export type SubjectId =
  | 'matematicas'
  | 'fisica'
  | 'quimica'
  | 'ingenieria'
  | 'computer_science'
  | 'electronics'
  | 'aerospace'
  | 'data_science';

export const ALL_SUBJECT_IDS: readonly SubjectId[] = [
  'matematicas',
  'fisica',
  'quimica',
  'ingenieria',
  'computer_science',
  'electronics',
  'aerospace',
  'data_science',
] as const;

export type LabId =
  | 'orbital'
  | 'circuits'
  | 'logic'
  | 'grapher'
  | 'formulas';

export type LegalPageId = 'about' | 'terms' | 'privacy' | 'cookies';

export type RouteId =
  | 'landing'
  | 'courses'
  | 'labs'
  | 'exams'
  | 'arcade'
  | 'ranking'
  | 'profile'
  | 'admin'
  | 'references'
  | 'verify'
  | 'about-creator'
  | 'legal-about'
  | 'legal-terms'
  | 'legal-privacy'
  | 'legal-cookies';

export type ViewId = 'home' | 'profile' | ModuleId;

export type Difficulty = 'facil' | 'medio' | 'reto';

export type LeagueId = 'bronce' | 'plata' | 'oro' | 'diamante';

export type AvatarColorId = 'sky' | 'emerald' | 'amber' | 'rose' | 'indigo' | 'violet';
export type AvatarIconId = 'orbit' | 'bolt' | 'wave' | 'compass' | 'atom' | 'rocket';

export interface AvatarConfig {
  color: AvatarColorId;
  icon: AvatarIconId;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
  moduleId?: ModuleId;
  accent: 'sky' | 'amber' | 'emerald' | 'rose' | 'indigo';
}

export type SubjectMastery = Record<SubjectId, number>;

export interface UserProgress {
  xp: number;
  coins: number;
  academicLevel: AcademicLevelId;
  completedLevels: Record<string, boolean>;
  completedLessons: Record<string, boolean>;
  subjectXp: SubjectMastery;
  streakDays: number;
  lastActiveDate: string | null;
  quizBestScore: number;
  quizTotalPlayed: number;
  blitzBestScore: number;
  dailyQuizCompletedDate: string | null;
  unlockedBadges: string[];
  triviaCharacters?: SubjectId[];
  dailyChallengeStreak?: number;
  theme: 'light' | 'dark';
}

export type AuthProviderId = 'email' | 'google' | 'github' | 'guest' | 'admin';

export interface UserAccount {
  id: string;
  username: string;
  displayName: string;
  email: string;
  isGuest: boolean;
  role?: 'user' | 'admin';
  provider?: AuthProviderId;
  friendCode: string;
  avatar: AvatarConfig;
  academicLevel: AcademicLevelId;
  createdAt: string;
}

export interface ModuleMeta {
  id: ModuleId;
  title: string;
  titleEn?: string;
  subtitle: string;
  subtitleEn?: string;
  area: string;
  areaEn?: string;
  description: string;
  descriptionEn?: string;
  accent: 'sky' | 'amber' | 'emerald' | 'rose' | 'indigo';
  levelCount: number;
  subject: SubjectId;
}

export interface CookiePreferences {
  necessary: boolean;
  preferences: boolean;
  analytics: boolean;
  decidedAt: string;
}
