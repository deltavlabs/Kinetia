import type { AcademicLevelId, ModuleId, SubjectId } from '../types';
import type { LanguageCode, LocalizedText } from '../locales/translations';

export type { LanguageCode, LocalizedText };
export { resolveLocalizedText } from '../locales/translations';

export type LessonWidgetId =
  | 'ballistic_decomp'
  | 'gravity_compare'
  | 'wave_phasor'
  | 'interference_demo'
  | 'ohm_slider'
  | 'torque_lever'
  | 'vector_sum'
  | 'slope_tangent'
  | 'fraction_visual'
  | 'atom_builder'
  | 'gas_piston'
  | 'ph_scale'
  | 'matrix_scale';

export interface LessonCheckQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface WorkedExample {
  problem: string;
  steps: string[];
  answer: string;
}

export interface InteractiveLesson {
  id: string;
  title: string;
  durationMin: number;
  summary: string;
  conceptSteps: string[];
  workedExample?: WorkedExample;
  widgetId: LessonWidgetId;
  widgetPrompt: string;
  formula: string;
  sourceTag?: string;
  questions: LessonCheckQuestion[];
}

export interface CourseBranch {
  id: string;
  levelId: AcademicLevelId;
  subjectId: SubjectId;
  blockLabel?: string;
  title: string;
  description: string;
  minigameId: ModuleId;
  minigameTitle: string;
  minigameDescription: string;
  lessons: InteractiveLesson[];
}

export interface SubjectCourse {
  id: SubjectId;
  levelId: AcademicLevelId;
  title: string;
  tagline: string;
  accent: 'sky' | 'emerald' | 'amber' | 'rose' | 'indigo';
  isBilingual?: boolean;
  branches: CourseBranch[];
}

export interface FlashcardItem {
  id: string;
  levelId: AcademicLevelId;
  subjectId: SubjectId;
  topic: string;
  front: string;
  back: string;
  formula?: string;
}
