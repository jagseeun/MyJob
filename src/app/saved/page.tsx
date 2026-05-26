"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, BookmarkX, BriefcaseBusiness, Compass, Scale } from "lucide-react";
import { jobs } from "@/lib/data";
import { getSavedJobIds, toggleSavedJob } from "@/lib/storage";
import { formatTag } from "@/lib/tag-labels";

export default function SavedPage() {
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    setSavedIds(getSavedJobIds());
  }, []);

  const savedJobs = useMemo(() => jobs.filter((job) => savedIds.includes(job.id)), [savedIds]);
  const commonTags = useMemo(() => {
    const counts = savedJobs
      .flatMap((job) => job.tags)
      .reduce<Record<string, number>>((acc, tag) => {
        acc[tag] = (acc[tag] ?? 0) + 1;
        return acc;
      }, {});

    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([tag]) => tag);
  }, [savedJobs]);

  if (savedJobs.length === 0) {
    return (
      <section className="empty">
        <Compass aria-hidden="true" />
        <h1>저장한 관심 직업이 없습니다.</h1>
        <p className="muted">추천 결과에서 마음에 드는 직업을 저장해보세요.</p>
        <Link className="button primary" href="/recommendations">
          추천 결과 보기
          <ArrowRight aria-hidden="true" />
        </Link>
      </section>
    );
  }

  return (
    <section className="saved-layout">
      <div className="section-head">
        <div className="page-title">
          <p className="page-kicker">관심 직업 관리</p>
          <h1>관심 직업</h1>
          <p className="muted">저장한 직업을 모아 키워드, 필요 역량, 학습 방향을 비교합니다.</p>
        </div>
        <span className="map-badge">{savedJobs.length}개 저장</span>
      </div>

      <section className="saved-summary">
        <article className="analysis-card">
          <p className="page-kicker">공통 키워드</p>
          <h2>공통 관심 키워드</h2>
          <div className="tags">
            {commonTags.map((tag) => (
              <span className="tag accent" key={tag}>
                {formatTag(tag)}
              </span>
            ))}
          </div>
        </article>
        <article className="analysis-card">
          <p className="page-kicker">직업 비교</p>
          <h2>빠른 비교</h2>
          <div className="compare-list">
            {savedJobs.slice(0, 4).map((job) => (
              <Link className="compare-row" href={`/jobs/${job.id}`} key={job.id}>
                <Scale aria-hidden="true" />
                <span>{job.title}</span>
                <strong>{job.skills.slice(0, 2).join(" · ")}</strong>
              </Link>
            ))}
          </div>
        </article>
      </section>

      <div className="grid">
        {savedJobs.map((job) => (
          <article className="card" key={job.id}>
            <div className="card-top">
              <span className="card-icon">
                <BriefcaseBusiness aria-hidden="true" />
              </span>
            </div>
            <h3>{job.title}</h3>
            <p className="muted">{job.summary}</p>
            <div className="tags">
              {job.tags.slice(0, 4).map((tag) => (
                <span className="tag" key={tag}>
                  {formatTag(tag)}
                </span>
              ))}
            </div>
            <div className="actions">
              <Link className="button primary" href={`/jobs/${job.id}`}>
                상세 보기
                <ArrowRight aria-hidden="true" />
              </Link>
              <button className="button secondary" type="button" onClick={() => setSavedIds(toggleSavedJob(job.id))}>
                <BookmarkX aria-hidden="true" />
                저장 해제
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
