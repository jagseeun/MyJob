import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  ClipboardList,
  Compass,
  GraduationCap,
  Sparkles,
  Target
} from "lucide-react";

const journey = [
  { title: "성향 입력", description: "흥미, 강점, 가치관을 5문항으로 정리합니다.", icon: ClipboardList },
  { title: "직업 매칭", description: "응답을 태그 점수로 변환해 적합 직업을 계산합니다.", icon: Target },
  { title: "성장 로드맵", description: "직업별 학습 방향을 체크리스트로 관리합니다.", icon: GraduationCap }
];

const previewJobs = [
  { title: "소프트웨어 개발자", score: 98, tags: ["기술", "논리", "제작"] },
  { title: "데이터 분석가", score: 88, tags: ["데이터", "분석", "탐구"] },
  { title: "AI 서비스 기획자", score: 78, tags: ["서비스 기획", "소통", "기술"] }
];

const highlights = ["성향 요약", "추천 근거", "성장 로드맵"];

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-copy">
          <div>
            <p className="eyebrow">개인 맞춤 진로 탐색</p>
            <h1 className="hero-title">
              <span>성향에 맞는</span>
              <span className="hero-title-accent">진로 로드맵</span>
            </h1>
          </div>
          <p className="lead">
            MyJob은 학생의 관심사와 일하는 방식을 분석해 어울리는 직업을 추천하고, 추천 이유와 다음 학습
            방향을 함께 보여주는 진로 탐색 웹앱입니다.
          </p>
          <div className="hero-actions">
            <Link className="button primary" href="/survey?reset=1">
              새 설문 시작
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link className="button secondary" href="/recommendations">
              추천 결과 보기
              <Compass aria-hidden="true" />
            </Link>
          </div>
          <div className="hero-proof" aria-label="서비스 요약">
            {highlights.map((item) => (
              <span key={item}>
                <Sparkles aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <aside className="home-preview insight-panel" aria-label="진로 추천 미리보기">
          <div className="preview-top">
            <div>
              <p className="page-kicker">추천 미리보기</p>
              <h2>추천 결과 예시</h2>
            </div>
            <span className="map-badge">
              <BrainCircuit aria-hidden="true" />
              규칙+AI
            </span>
          </div>

          <div className="match-card-primary">
            <div className="map-row">
              <div>
                <strong>소프트웨어 개발자</strong>
                <p className="muted">기술, 논리, 제작 성향과 가장 높은 연결성</p>
              </div>
              <span className="score compact">98</span>
            </div>
            <div className="meter" aria-hidden="true">
              <span style={{ width: "98%" }} />
            </div>
          </div>

          <div className="preview-job-list">
            {previewJobs.map((job, index) => (
              <div className="preview-job" key={job.title}>
                <span className="step-number">{index + 1}</span>
                <div>
                  <strong>{job.title}</strong>
                  <div className="tags">
                    {job.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="preview-score">{job.score}</span>
              </div>
            ))}
          </div>

          <div className="activity-preview home-activity">
            <span className="tag rose">성장 로드맵</span>
            <strong>개인 웹앱 제작 체크</strong>
            <span className="muted">추천 직업별 학습 단계를 저장하고 진행률을 확인합니다.</span>
          </div>
        </aside>
      </section>

      <section className="home-section" aria-label="서비스 방식">
        <div className="section-head compact">
          <div className="page-title">
            <p className="page-kicker">서비스 흐름</p>
            <h2>추천 결과를 이해하고 다음 단계를 관리합니다</h2>
          </div>
        </div>
        <div className="journey-grid">
          {journey.map((item) => {
            const Icon = item.icon;
            return (
              <article className="journey-card" key={item.title}>
                <span className="card-icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{item.title}</h3>
                <p className="muted">{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="home-insight-band">
        <div>
          <p className="page-kicker">핵심 차별점</p>
          <h2>공모전 시연에 맞춘 핵심 차별점</h2>
        </div>
        <div className="insight-metrics">
          <span>
            <BarChart3 aria-hidden="true" />
            점수 기반 추천 근거
          </span>
          <span>
            <GraduationCap aria-hidden="true" />
            학습 방향 제안
          </span>
          <span>
            <Target aria-hidden="true" />
            직업별 성장 체크리스트
          </span>
        </div>
      </section>
    </>
  );
}
