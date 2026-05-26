export type SurveyChoice = {
  id: string;
  label: string;
  tags: string[];
};

export type SurveyQuestion = {
  id: string;
  title: string;
  description: string;
  choices: SurveyChoice[];
};

export type Job = {
  id: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  skills: string[];
  learningPath: string[];
  outlook: string;
};

export type ActivityType = "공모전" | "직업체험" | "대외활동" | "교육 프로그램";

export type Activity = {
  id: string;
  title: string;
  type: ActivityType;
  period: string;
  url: string;
  tags: string[];
  description: string;
};

export type SurveyAnswers = Record<string, string>;

export type Recommendation = {
  job: Job;
  score: number;
  matchedTags: string[];
  reason: string;
  nextStep: string;
  activities: Activity[];
};

export type RecommendationResult = {
  answers: SurveyAnswers;
  profileTags: string[];
  recommendations: Recommendation[];
  generatedAt: string;
  llmEnhanced: boolean;
};
