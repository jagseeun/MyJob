import { activities, jobs, surveyQuestions } from "./data";
import { formatTags } from "./tag-labels";
import type { Recommendation, RecommendationResult, SurveyAnswers } from "./types";

type LlmCopy = {
  jobId: string;
  reason: string;
  nextStep: string;
};

export function getProfileTags(answers: SurveyAnswers) {
  const tags: string[] = [];

  for (const question of surveyQuestions) {
    const selectedChoice = question.choices.find((choice) => choice.id === answers[question.id]);
    if (selectedChoice) {
      tags.push(...selectedChoice.tags);
    }
  }

  return tags;
}

export function buildRecommendations(answers: SurveyAnswers, llmCopy: LlmCopy[] = []): RecommendationResult {
  const profileTags = getProfileTags(answers);
  const tagCounts = countTags(profileTags);

  const scoredJobs = jobs
    .map((job) => {
      const matchedTags = job.tags.filter((tag) => tagCounts[tag]);
      const weightedScore = matchedTags.reduce((sum, tag) => sum + tagCounts[tag], 0);
      const coverageBonus = matchedTags.length / Math.max(job.tags.length, 1);
      const rawScore = weightedScore + coverageBonus;
      const copy = llmCopy.find((item) => item.jobId === job.id);

      return {
        job,
        rawScore,
        matchedTags,
        reason: copy?.reason ?? defaultReason(job.title, matchedTags),
        nextStep: copy?.nextStep ?? defaultNextStep(job.learningPath[0]),
        activities: activities
          .filter((activity) => activity.tags.some((tag) => job.tags.includes(tag) || profileTags.includes(tag)))
          .slice(0, 3)
      };
    })
    .filter((item) => item.rawScore > 0)
    .sort((a, b) => b.rawScore - a.rawScore);

  const maxRawScore = scoredJobs[0]?.rawScore ?? 1;
  const recommendations: Recommendation[] = scoredJobs
    .map((item) => {
      const { rawScore, ...recommendation } = item;
      return {
        ...recommendation,
        score: Math.min(98, Math.max(62, Math.round(58 + (rawScore / maxRawScore) * 40)))
      };
    })
    .slice(0, 5);

  return {
    answers,
    profileTags: Array.from(new Set(profileTags)),
    recommendations,
    generatedAt: new Date().toISOString(),
    llmEnhanced: llmCopy.length > 0
  };
}

export function getJobById(id: string) {
  return jobs.find((job) => job.id === id);
}

export function getActivitiesForJob(jobId: string) {
  const job = getJobById(jobId);
  if (!job) {
    return [];
  }

  return activities.filter((activity) => activity.tags.some((tag) => job.tags.includes(tag))).slice(0, 4);
}

function countTags(tags: string[]) {
  return tags.reduce<Record<string, number>>((acc, tag) => {
    acc[tag] = (acc[tag] ?? 0) + 1;
    return acc;
  }, {});
}

function defaultReason(jobTitle: string, matchedTags: string[]) {
  const strengths = matchedTags.length > 0 ? formatTags(matchedTags).join(", ") : "선택한 성향";
  return `${jobTitle}은(는) ${strengths} 성향과 잘 맞아 추천되었습니다.`;
}

function defaultNextStep(firstLearningPath?: string) {
  return firstLearningPath
    ? `첫 단계로 '${firstLearningPath}'을(를) 시도하면 직업 적합성을 빠르게 확인할 수 있습니다.`
    : "작은 실습 과제를 하나 정해 실제 업무 방식을 확인해보세요.";
}
