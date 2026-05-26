"use client";

import type { RecommendationResult, SurveyAnswers } from "./types";

const USER_KEY = "myjob:user";
const ANSWERS_KEY = "myjob:survey-answers";
const RESULT_KEY = "myjob:recommendation-result";
const SAVED_JOBS_KEY = "myjob:saved-jobs";
const ROADMAP_KEY_PREFIX = "myjob:roadmap:";

export type DemoUser = {
  email: string;
  name: string;
};

export function getDemoUser(): DemoUser | null {
  return readJson<DemoUser>(USER_KEY);
}

export function setDemoUser(user: DemoUser) {
  writeJson(USER_KEY, user);
}

export function clearDemoUser() {
  localStorage.removeItem(USER_KEY);
}

export function getSurveyAnswers() {
  return readJson<SurveyAnswers>(ANSWERS_KEY);
}

export function setSurveyAnswers(answers: SurveyAnswers) {
  writeJson(ANSWERS_KEY, answers);
}

export function clearSurveyProgress() {
  localStorage.removeItem(ANSWERS_KEY);
  localStorage.removeItem(RESULT_KEY);
}

export function getRecommendationResult() {
  return readJson<RecommendationResult>(RESULT_KEY);
}

export function setRecommendationResult(result: RecommendationResult) {
  writeJson(RESULT_KEY, result);
}

export function getSavedJobIds() {
  return readJson<string[]>(SAVED_JOBS_KEY) ?? [];
}

export function toggleSavedJob(jobId: string) {
  const current = getSavedJobIds();
  const next = current.includes(jobId) ? current.filter((id) => id !== jobId) : [...current, jobId];
  writeJson(SAVED_JOBS_KEY, next);
  return next;
}

export function getCompletedRoadmapSteps(jobId: string) {
  return readJson<string[]>(`${ROADMAP_KEY_PREFIX}${jobId}`) ?? [];
}

export function toggleRoadmapStep(jobId: string, step: string) {
  const key = `${ROADMAP_KEY_PREFIX}${jobId}`;
  const current = getCompletedRoadmapSteps(jobId);
  const next = current.includes(step) ? current.filter((item) => item !== step) : [...current, step];
  writeJson(key, next);
  return next;
}

function readJson<T>(key: string): T | null {
  if (typeof window === "undefined") {
    return null;
  }

  const rawValue = localStorage.getItem(key);
  if (!rawValue) {
    return null;
  }

  try {
    return JSON.parse(rawValue) as T;
  } catch {
    localStorage.removeItem(key);
    return null;
  }
}

function writeJson<T>(key: string, value: T) {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.setItem(key, JSON.stringify(value));
}
