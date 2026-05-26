<p align="center">
  <img src="./public/logo.svg" alt="MyJob logo" width="520" />
</p>

<p align="center">
  <strong>AI 기반 맞춤형 진로 탐색 MVP</strong>
</p>

<p align="center">
  <img alt="Built with Codex" src="https://img.shields.io/badge/Built%20with-Codex-234E70?style=for-the-badge" />
</p>

## 소개

MyJob은 학생의 성향 설문을 바탕으로 어울리는 직업을 추천하고, 추천 이유와 다음 학습 방향을 함께 보여주는 진로 탐색 서비스입니다.

## 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 열면 됩니다. Supabase 환경변수가 없으면 로컬 저장소 기반 데모 모드로 동작합니다.

## 주요 기능

- 데모 로그인 및 Supabase Auth 확장 지원
- 5문항 성향 설문
- 규칙 기반 직업 추천
- 선택적 LLM 추천 설명 보강
- 직업 상세 정보와 관련 활동 연결
- 관심 직업 저장 및 관리

## 환경변수

`.env.example`을 참고해 `.env.local`을 만들 수 있습니다.

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `OPENAI_API_KEY`
- `OPENAI_MODEL`

`OPENAI_API_KEY`와 `OPENAI_MODEL`이 모두 있으면 추천 설명 보강이 실행됩니다. 없으면 기본 템플릿 설명으로 정상 동작합니다.

## Supabase

`supabase/schema.sql`을 Supabase SQL Editor에서 실행하면 MVP용 테이블과 RLS 정책을 만들 수 있습니다.

현재는 공모전 시연 안정성을 위해 정적 seed 데이터를 사용합니다. 운영 버전에서는 `jobs`, `activities`, `saved_jobs`, `survey_responses`를 Supabase CRUD로 연결하면 됩니다.

## 시연 흐름

1. `/login`에서 데모 계정으로 시작
2. `/survey`에서 5문항 응답
3. `/recommendations`에서 추천 직업 확인
4. 직업 상세에서 관련 활동 확인
5. 관심 직업 저장 후 `/saved`에서 비교
