"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Circle,
  ExternalLink,
  Layers3,
  TrendingUp
} from "lucide-react";
import { getActivitiesForJob, getJobById } from "@/lib/recommendation";
import { getCompletedRoadmapSteps, getSavedJobIds, toggleRoadmapStep, toggleSavedJob } from "@/lib/storage";
import { formatTag } from "@/lib/tag-labels";

export default function JobDetailPage() {
  const params = useParams<{ id: string }>();
  const job = useMemo(() => getJobById(params.id), [params.id]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);

  useEffect(() => {
    setSavedIds(getSavedJobIds());
    if (job) {
      setCompletedSteps(getCompletedRoadmapSteps(job.id));
    }
  }, [job]);

  if (!job) {
    return (
      <section className="empty">
        <h1>직업 정보를 찾을 수 없습니다.</h1>
        <p className="muted">추천 결과에서 다시 직업을 선택해주세요.</p>
        <Link className="button primary" href="/recommendations">
          추천 결과로 이동
        </Link>
      </section>
    );
  }

  const activities = getActivitiesForJob(job.id);
  const saved = savedIds.includes(job.id);
  const roadmapProgress = Math.round((completedSteps.length / job.learningPath.length) * 100);

  return (
    <section className="two-column">
      <article className="panel">
        <div className="section-head">
          <div className="page-title">
            <p className="page-kicker">직업 상세</p>
            <h1>{job.title}</h1>
            <p className="muted">{job.summary}</p>
          </div>
          <button
            className={saved ? "button secondary is-selected" : "button secondary"}
            type="button"
            onClick={() => setSavedIds(toggleSavedJob(job.id))}
          >
            {saved ? <BookmarkCheck aria-hidden="true" /> : <Bookmark aria-hidden="true" />}
            {saved ? "저장됨" : "관심 저장"}
          </button>
        </div>

        <p>{job.description}</p>

        <h2>성향 키워드</h2>
        <div className="tags">
          {job.tags.slice(0, 6).map((tag) => (
            <span className="tag" key={tag}>
              {formatTag(tag)}
            </span>
          ))}
        </div>

        <h2>필요 역량</h2>
        <div className="tags">
          {job.skills.map((skill) => (
            <span className="tag accent" key={skill}>
              {skill}
            </span>
          ))}
        </div>

        <h2>성장 로드맵</h2>
        <div className="roadmap-progress">
          <div className="map-row">
            <strong>{roadmapProgress}% 완료</strong>
            <span className="muted">
              {completedSteps.length}/{job.learningPath.length}
            </span>
          </div>
          <div className="meter" aria-hidden="true">
            <span style={{ width: `${roadmapProgress}%` }} />
          </div>
        </div>
        <ul className="roadmap-list">
          {job.learningPath.map((item) => (
            <li key={item}>
              <button
                className={completedSteps.includes(item) ? "roadmap-check done" : "roadmap-check"}
                type="button"
                onClick={() => setCompletedSteps(toggleRoadmapStep(job.id, item))}
              >
                {completedSteps.includes(item) ? <CheckCircle2 aria-hidden="true" /> : <Circle aria-hidden="true" />}
                <span>{item}</span>
              </button>
            </li>
          ))}
        </ul>

        <h2>전망</h2>
        <p className="meta-row">
          <TrendingUp aria-hidden="true" />
          {job.outlook}
        </p>

        <div className="actions">
          <Link className="button primary" href="/recommendations">
            <ArrowLeft aria-hidden="true" />
            추천 결과로
          </Link>
          <Link className="button secondary" href="/saved">
            관심 직업 보기
            <Bookmark aria-hidden="true" />
          </Link>
        </div>
      </article>

      <aside className="panel">
        <div className="section-head">
          <div>
            <p className="page-kicker">참고 자료</p>
            <h2>관련 활동</h2>
          </div>
          <span className="map-badge">
            <Layers3 aria-hidden="true" />
            {activities.length}개
          </span>
        </div>
        <ul className="activity-list">
          {activities.map((activity) => (
            <li className="activity-item" key={activity.id}>
              <div className="meta-row">
                <span className="tag rose">{activity.type}</span>
                <span className="muted">{activity.period}</span>
              </div>
              <strong>{activity.title}</strong>
              <p className="muted">{activity.description}</p>
              <a className="button ghost" href={activity.url} target="_blank" rel="noreferrer">
                활동 링크 열기
                <ExternalLink aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}
