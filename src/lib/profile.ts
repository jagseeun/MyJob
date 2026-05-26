import { surveyQuestions } from "./data";
import { formatTag } from "./tag-labels";
import type { SurveyAnswers } from "./types";

export function getAnswerSummary(answers: SurveyAnswers) {
  return surveyQuestions
    .map((question) => {
      const choice = question.choices.find((item) => item.id === answers[question.id]);
      if (!choice) {
        return null;
      }

      return {
        questionId: question.id,
        title: question.title,
        answer: choice.label,
        tags: choice.tags.map(formatTag)
      };
    })
    .filter(Boolean) as Array<{ questionId: string; title: string; answer: string; tags: string[] }>;
}

export function getDominantTraits(tags: string[], limit = 5) {
  const counts = tags.reduce<Record<string, number>>((acc, tag) => {
    acc[tag] = (acc[tag] ?? 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([tag, count]) => ({
      label: formatTag(tag),
      count
    }));
}
