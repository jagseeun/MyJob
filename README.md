<p align="center">
  <img src="./public/logo.svg" alt="MyJob logo" width="520" />
</p>

<p align="center">
  <strong>AI 기반 맞춤형 진로 탐색 MVP</strong>
</p>

<p align="center">
  <img alt="Built with Codex" src="https://img.shields.io/badge/Built%20with-Codex-234E70?style=for-the-badge" />
</p>

# MyJob

학생의 성향 설문을 바탕으로 어울리는 직업을 추천하고, 추천 이유와 다음 학습 방향을 함께 보여주는 진로 탐색 서비스입니다.

Supabase 환경 변수가 없으면 브라우저 저장소 기반 데모 모드로 동작합니다. `OPENAI_API_KEY`와 `OPENAI_MODEL`이 있으면 추천 이유와 다음 단계 문구를 LLM으로 보강하고, 없으면 규칙 기반 템플릿 설명을 사용합니다.

## 주요 기능

- 데모 로그인과 Supabase Auth 확장 구조
- 5문항 성향 설문
- 태그 점수 기반 직업 추천
- 선택적 OpenAI 추천 설명 보강
- 추천 직업 상세, 필요 역량, 학습 경로, 전망 제공
- 관련 활동과 교육 프로그램 연결
- 관심 직업 저장
- 직업별 로드맵 단계 완료 체크

## 기술 스택

| 구분 | 기술 |
| --- | --- |
| Framework | Next.js 14, React 18, TypeScript |
| UI | CSS Modules/global CSS, Lucide React |
| Auth/DB 확장 | Supabase |
| AI 선택 기능 | OpenAI Chat Completions API |
| State | Browser localStorage fallback |

## 실행 방법

### 1. 설치

```bash
npm install
```

### 2. 환경 변수 설정

필요하면 `.env.example`을 복사해 `.env.local`을 만듭니다.

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

OPENAI_API_KEY=
OPENAI_MODEL=
```

- Supabase 값이 없으면 데모 로그인과 브라우저 저장소만으로 실행됩니다.
- OpenAI 값이 모두 있을 때만 `/api/recommendations`가 추천 문구를 LLM으로 보강합니다.

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

## 주요 스크립트

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드 결과 실행 |
| `npm run lint` | Next.js lint 실행 |
| `npm run typecheck` | TypeScript 타입 검사 |

## 화면 흐름

1. `/login`에서 데모 계정으로 시작
2. `/survey`에서 5문항 응답
3. `/recommendations`에서 추천 직업 목록 확인
4. `/jobs/[id]`에서 직업 상세와 학습 로드맵 확인
5. 관심 직업 저장 후 `/saved`에서 모아보기

## Supabase 연결

`supabase/schema.sql`을 Supabase SQL Editor에서 실행하면 MVP용 테이블과 RLS 정책을 만들 수 있습니다.

생성되는 주요 테이블:

- `profiles`
- `survey_responses`
- `jobs`
- `activities`
- `saved_jobs`

현재 기본 데이터는 `src/lib/data.ts`에 있는 정적 seed를 사용합니다. 운영 버전에서는 `jobs`, `activities`, `saved_jobs`, `survey_responses`를 Supabase CRUD로 연결하면 됩니다.

## 프로젝트 구조

```text
MyJob/
├─ src/app/
│  ├─ api/recommendations/    # 추천 생성 API
│  ├─ jobs/[id]/              # 직업 상세
│  ├─ login/                  # 데모 로그인
│  ├─ recommendations/        # 추천 결과
│  ├─ saved/                  # 저장한 직업
│  └─ survey/                 # 성향 설문
├─ src/lib/
│  ├─ data.ts                 # 직업/활동/설문 seed
│  ├─ recommendation.ts       # 규칙 기반 추천 엔진
│  ├─ storage.ts              # localStorage fallback
│  ├─ supabase.ts             # Supabase Client
│  └─ types.ts
├─ supabase/schema.sql        # 테이블과 RLS 정책
└─ public/logo.svg
```

## 배포 메모

- 정적 seed와 로컬 저장소만으로도 시연은 가능합니다.
- 운영 배포에서 LLM 보강을 켜는 경우 `/api/recommendations` 호출량 제한을 별도로 두는 것이 좋습니다.
- Supabase Auth를 실제 로그인으로 연결하면 관심 직업과 설문 응답을 여러 기기에서 이어볼 수 있습니다.
