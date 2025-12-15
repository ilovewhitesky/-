export enum Gender {
  MALE = '남학생',
  FEMALE = '여학생',
}

export interface UserData {
  name: string;
  grade: number; // 3-6
  gender: Gender;
  height: number; // cm
  weight: number; // kg
  shuttleRun: number; // count
  sitAndReach: number; // cm
  gripStrength: number; // kg
  standingLongJump: number; // cm
}

export interface MetricEvaluation {
  metric: string;
  value: number;
  score: number; // 1-5 scale for radar chart (1 is low, 5 is high)
  grade: string; // e.g., "1등급", "2등급", "노력요함"
  comment: string;
}

export interface ActivityItem {
  id: string;
  activity: string;
  frequency: string;
  duration: string;
  completed: boolean;
}

export interface ExercisePlan {
  shortTerm: ActivityItem[]; // 1-2 weeks
  midTerm: ActivityItem[];   // 1-2 months
  longTerm: ActivityItem[];  // 6 months+
}

export interface AnalysisResult {
  evaluations: MetricEvaluation[];
  overallOpinion: string;
  plans: ExercisePlan;
}
