export type UserRole = 'student' | 'teacher';

export type TextbookSeries =
  | 'Kết nối tri thức với cuộc sống'
  | 'Chân trời sáng tạo'
  | 'Cánh diều'
  | 'Custom / Other';

export type GradeLevel = 'Grade 10' | 'Grade 11' | 'Grade 12';

export interface LessonMetadataInput {
  school: string;
  department: string;
  teacherName: string;
  grade: GradeLevel;
  textbookSeries: TextbookSeries;
  durationPeriods: number;
}

export interface ActivityStep5512 {
  stepTitle:
    | 'Step 1: Task Assignment'
    | 'Step 2: Task Execution'
    | 'Step 3: Reporting & Discussion'
    | 'Step 4: Conclusion & Evaluation';
  teacherAction: string;
  studentAction: string;
  keyNote?: string;
}

export interface Activity5512 {
  activityNumber: 1 | 2 | 3 | 4;
  title: string;
  vietnameseTitle: string;
  durationMinutes: number;
  objective: string;
  content: string;
  expectedProduct: string;
  implementationSteps: ActivityStep5512[];
}

export interface LessonPlan5512 {
  header: {
    school: string;
    department: string;
    teacherName: string;
    lessonTitle: string;
    subjectAndGrade: string;
    textbookSeries: string;
    duration: string;
    academicYear: string;
  };
  objectives: {
    knowledge: string[];
    competencies: {
      general: string[];
      subjectSpecific: string[];
    };
    qualities: string[];
  };
  equipmentAndMaterials: {
    teacher: string[];
    students: string[];
  };
  teachingProgression: Activity5512[];
}

export interface ConceptNode {
  id: string;
  label: string;
  category: string;
  severity: 'High' | 'Medium' | 'Elevated';
  summary: string;
  example: string;
  prevention: string;
}

export interface ComparisonRow {
  name: string;
  subtype: string;
  hostDependency: 'Requires Host File' | 'Standalone' | 'Disguised App' | 'Covert Monitor';
  spreadVector: string;
  stealthMechanism: string;
  primaryImpact: string;
  defenseTip: string;
  accentTone: 'navy' | 'teal' | 'amber' | 'slate';
}

export interface PracticalScanMode {
  id: string;
  name: string;
  durationLabel: string;
  scopePercent: number;
  depthPercent: number;
  speedPercent: number;
  whatItScans: string;
  whenToUse: string;
  navigationPath: string;
}

export interface StoryboardSlide {
  chapter: string;
  durationSec: number;
  headline: string;
  narration: string;
  bullets: string[];
  visualTag: 'shield' | 'risks' | 'malware' | 'defender' | 'ethics';
}

export interface AudioSection {
  id: string;
  title: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  number: number;
  cognitiveLevel: 'Remember' | 'Understand' | 'Apply' | 'Analyze';
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  hint: string;
  explanation: string;
}

export interface StudentSummaryData {
  overview: string;
  keyTakeaways: string[];
  vocabulary: Array<{ term: string; definition: string }>;
  practiceSteps: Array<{ step: string; detail: string }>;
}

export interface LessonPackage {
  id: string;
  isSample: boolean;
  sourceLabel: string;
  generatedAt: string;
  lessonPlan: LessonPlan5512;
  studentSummary: StudentSummaryData;
  diagrams: {
    conceptMapTitle: string;
    conceptMapSubtitle: string;
    conceptCenterLabel: string;
    concepts: ConceptNode[];
    comparisonTitle: string;
    comparisonSubtitle: string;
    comparisonRows: ComparisonRow[];
    practiceTitle: string;
    practiceSubtitle: string;
    practiceModes: PracticalScanMode[];
  };
  video: {
    title: string;
    description: string;
    suggestedUrl: string;
    storyboard: StoryboardSlide[];
  };
  audioSections: AudioSection[];
  quiz: QuizQuestion[];
}

export interface AttachedFileRecord {
  id: string;
  name: string;
  size: number;
  kind: 'pdf' | 'image' | 'docx' | 'doc' | 'text';
  mimeType: string;
  base64?: string;
  extractedText?: string;
  status: 'ready' | 'processing' | 'warning';
  statusNote?: string;
}
