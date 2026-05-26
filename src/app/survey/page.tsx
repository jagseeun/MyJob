"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, CircleDot, ClipboardList, Sparkles } from "lucide-react";
import { surveyQuestions } from "@/lib/data";
import { buildRecommendations } from "@/lib/recommendation";
import { clearSurveyProgress, getSurveyAnswers, setRecommendationResult, setSurveyAnswers } from "@/lib/storage";
import type { RecommendationResult, SurveyAnswers } from "@/lib/types";

export default function SurveyPage() {
  const router = useRouter();
  const [answers, setAnswers] = useState<SurveyAnswers>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const currentQuestion = surveyQuestions[currentIndex];
  const answeredCount = surveyQuestions.filter((question) => Boolean(answers[question.id])).length;
  const progress = Math.round((answeredCount / surveyQuestions.length) * 100);
  const isLastQuestion = currentIndex === surveyQuestions.length - 1;
  const currentAnswer = answers[currentQuestion.id];
  const isComplete = useMemo(
    () => surveyQuestions.every((question) => Boolean(answers[question.id])),
    [answers]
  );

  useEffect(() => {
    const shouldReset = new URLSearchParams(window.location.search).has("reset");
    if (shouldReset) {
      clearSurveyProgress();
      setAnswers({});
      setCurrentIndex(0);
      window.history.replaceState(null, "", "/survey");
      return;
    }

    setAnswers(getSurveyAnswers() ?? {});
  }, []);

  function selectAnswer(choiceId: string) {
    setAnswers((current) => ({ ...current, [currentQuestion.id]: choiceId }));
    setError("");
  }

  function goNext() {
    if (!currentAnswer) {
      setError("답변을 하나 선택해주세요.");
      return;
    }

    setError("");
    setCurrentIndex((index) => Math.min(index + 1, surveyQuestions.length - 1));
  }

  function goPrevious() {
    setError("");
    setCurrentIndex((index) => Math.max(index - 1, 0));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!currentAnswer) {
      setError("답변을 하나 선택해주세요.");
      return;
    }
    if (!isComplete) {
      goNext();
      return;
    }

    setError("");
    setIsSubmitting(true);
    setSurveyAnswers(answers);

    try {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers })
      });

      if (!response.ok) {
        throw new Error("추천 결과 생성 실패");
      }

      const result = (await response.json()) as RecommendationResult;
      setRecommendationResult(result);
    } catch {
      setRecommendationResult(buildRecommendations(answers));
    } finally {
      setIsSubmitting(false);
      router.push("/recommendations");
    }
  }

  return (
    <section className="survey-shell">
      <aside className="survey-aside">
        <p className="page-kicker">성향 기반 진로 설문</p>
        <h1>성향 설문</h1>
        <p className="muted">한 번에 하나씩 고르면 MyJob이 관심사, 강점, 가치관을 조합해 추천을 만듭니다.</p>

        <div className="progress-card">
          <div className="map-row">
            <span className="map-badge">
              <ClipboardList aria-hidden="true" />
              {answeredCount}/{surveyQuestions.length} 완료
            </span>
            <strong>{progress}%</strong>
          </div>
          <div className="meter" aria-hidden="true">
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>

        <ol className="survey-steps" aria-label="설문 단계">
          {surveyQuestions.map((question, index) => {
            const answered = Boolean(answers[question.id]);
            const active = index === currentIndex;
            return (
              <li className={active ? "active" : answered ? "done" : ""} key={question.id}>
                <span>{answered ? <Check aria-hidden="true" /> : index + 1}</span>
                {question.title}
              </li>
            );
          })}
        </ol>
      </aside>

      <form className="survey-card insight-panel" onSubmit={handleSubmit}>
        <div className="survey-question-stage" key={currentQuestion.id}>
          <div className="survey-question-head">
            <span className="tag accent">Question {currentIndex + 1}</span>
            <h2>{currentQuestion.title}</h2>
            <p className="muted">{currentQuestion.description}</p>
          </div>

          <div className="choice-grid">
            {currentQuestion.choices.map((choice) => {
              const active = currentAnswer === choice.id;
              return (
                <button
                  className={active ? "choice active" : "choice"}
                  key={choice.id}
                  type="button"
                  onClick={() => selectAnswer(choice.id)}
                  aria-pressed={active}
                >
                  <span className="choice-icon">
                    {active ? <Check aria-hidden="true" /> : <CircleDot aria-hidden="true" />}
                  </span>
                  <span>
                    <strong>{choice.label}</strong>
                  </span>
                </button>
              );
            })}
          </div>

          {error ? <p className="notice">{error}</p> : null}
        </div>

        <div className="survey-footer">
          <button className="button secondary" type="button" onClick={goPrevious} disabled={currentIndex === 0}>
            <ArrowLeft aria-hidden="true" />
            이전
          </button>
          {isLastQuestion ? (
            <button className="button primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "추천 생성 중" : "추천 생성"}
              <Sparkles aria-hidden="true" />
            </button>
          ) : (
            <button className="button primary" type="button" onClick={goNext}>
              다음
              <ArrowRight aria-hidden="true" />
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
