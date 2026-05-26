"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Bookmark, BookmarkCheck, BriefcaseBusiness, CalendarDays, RefreshCw, Sparkles } from "lucide-react";
import { getDominantTraits, getAnswerSummary } from "@/lib/profile";
import { buildRecommendations } from "@/lib/recommendation";
import {
  getRecommendationResult,
  getSavedJobIds,
  getSurveyAnswers,
  setRecommendationResult,
  toggleSavedJob
} from "@/lib/storage";
import { formatTag } from "@/lib/tag-labels";
import type { RecommendationResult } from "@/lib/types";

export default function RecommendationsPage() {
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    const storedResult = getRecommendationResult();
    const answers = getSurveyAnswers();

    const hasLegacyScore = storedResult?.recommendations.some((recommendation) => recommendation.score > 100);

    if (storedResult && !hasLegacyScore) {
      setResult(storedResult);
    } else if (answers) {
      const fallbackResult = buildRecommendations(answers);
      setRecommendationResult(fallbackResult);
      setResult(fallbackResult);
    }

    setSavedIds(getSavedJobIds());
  }, []);

  function handleSave(jobId: string) {
    setSavedIds(toggleSavedJob(jobId));
  }

  if (!result) {
    return (
      <section className="empty">
        <Sparkles aria-hidden="true" />
        <h1>아직 추천 결과가 없습니다.</h1>
        <p className="muted">성향 설문을 먼저 완료하면 직업 추천 결과가 생성됩니다.</p>
        <Link className="button primary" href="/survey">
          설문 시작
          <ArrowRight aria-hidden="true" />
        </Link>
      </section>
    );
  }

  const answerSummary = getAnswerSummary(result.answers);
  const dominantTraits = getDominantTraits(result.profileTags);

  return (
    <section>
      <div className="section-head">
        <div className="page-title">
          <p className="page-kicker">진로 추천</p>
          <h1>추천 결과</h1>
          <p className="muted">
            {result.llmEnhanced ? "AI 설명 보강이 적용되었습니다." : "규칙 기반 추천 결과입니다."}
          </p>
        </div>
        <Link className="button secondary" href="/survey?reset=1">
          다시 설문
          <RefreshCw aria-hidden="true" />
        </Link>
      </div>

      <section className="result-hero insight-panel">
        <div>
          <p className="page-kicker">최적 매칭</p>
          <h2>{result.recommendations[0]?.job.title ?? "추천 직업"}</h2>
          <p className="muted">
            선택한 답변을 바탕으로 가장 강하게 연결된 진로입니다. 아래 카드에서 이유, 시작 방향, 저장 여부를
            바로 확인할 수 있습니다.
          </p>
        </div>
        <div className="result-profile">
          {result.profileTags.slice(0, 6).map((tag) => (
            <span className="tag accent" key={tag}>
              {formatTag(tag)}
            </span>
          ))}
        </div>
      </section>

      <section className="analysis-grid" aria-label="성향 분석 요약">
        <article className="analysis-card">
          <p className="page-kicker">성향 분석</p>
          <h2>내 성향 요약</h2>
          <div className="answer-stack">
            {answerSummary.map((item) => (
              <div className="answer-row" key={item.questionId}>
                <span>{item.title}</span>
                <strong>{item.answer}</strong>
              </div>
            ))}
          </div>
        </article>
        <article className="analysis-card">
          <p className="page-kicker">추천 근거</p>
          <h2>추천 근거</h2>
          <p className="muted">반복해서 나타난 성향 키워드를 기준으로 직업 태그와 매칭했습니다.</p>
          <div className="trait-list">
            {dominantTraits.map((trait) => (
              <div className="trait-row" key={trait.label}>
                <span>{trait.label}</span>
                <div className="trait-meter" aria-hidden="true">
                  <span style={{ width: `${Math.min(100, trait.count * 34)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <div className="grid recommendation-grid">
        {result.recommendations.map((recommendation, index) => {
          const saved = savedIds.includes(recommendation.job.id);
          const meterValue = Math.min(recommendation.score, 100);

          return (
            <article className="card recommendation-card" key={recommendation.job.id}>
              <div className="card-top">
                <div className="meta-row">
                  <span className="card-icon">
                    <BriefcaseBusiness aria-hidden="true" />
                  </span>
                  <span className={index === 0 ? "tag accent" : "tag"}>Top {index + 1}</span>
                </div>
                <div aria-label={`매칭 점수 ${recommendation.score}점`}>
                  <span className="score">{recommendation.score}</span>
                </div>
              </div>

              <div>
                <h3>{recommendation.job.title}</h3>
                <p className="muted">{recommendation.job.summary}</p>
              </div>

              <div className="match-meter">
                <div className="meter" aria-hidden="true">
                  <span style={{ width: `${meterValue}%` }} />
                </div>
              </div>

              <p>{recommendation.reason}</p>
              <p className="muted">{recommendation.nextStep}</p>

              {recommendation.activities[0] ? (
                <div className="activity-preview">
                  <span className="tag rose">{recommendation.activities[0].type}</span>
                  <strong>{recommendation.activities[0].title}</strong>
                  <span className="muted">
                    <CalendarDays aria-hidden="true" />
                    {recommendation.activities[0].period}
                  </span>
                </div>
              ) : null}

              <div className="tags">
                {recommendation.matchedTags.map((tag) => (
                  <span className="tag" key={tag}>
                    {formatTag(tag)}
                  </span>
                ))}
              </div>

              <div className="actions">
                <Link className="button primary" href={`/jobs/${recommendation.job.id}`}>
                  상세 보기
                  <ArrowRight aria-hidden="true" />
                </Link>
                <button
                  className={saved ? "button secondary is-selected" : "button secondary"}
                  type="button"
                  onClick={() => handleSave(recommendation.job.id)}
                >
                  {saved ? <BookmarkCheck aria-hidden="true" /> : <Bookmark aria-hidden="true" />}
                  {saved ? "저장됨" : "관심 저장"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
