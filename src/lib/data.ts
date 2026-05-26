import type { Activity, Job, SurveyQuestion } from "./types";

export const surveyQuestions: SurveyQuestion[] = [
  {
    id: "interest",
    title: "가장 흥미로운 분야",
    description: "오래 탐구해도 쉽게 지치지 않을 주제를 고르세요.",
    choices: [
      { id: "tech", label: "기술과 디지털 제품", tags: ["technology", "logic", "product"] },
      { id: "people", label: "사람의 마음과 관계", tags: ["people", "communication", "care"] },
      { id: "design", label: "디자인과 콘텐츠", tags: ["creative", "media", "visual"] },
      { id: "society", label: "사회 문제와 정책", tags: ["society", "analysis", "impact"] }
    ]
  },
  {
    id: "work_style",
    title: "선호하는 일하는 방식",
    description: "과제를 해결할 때 가장 편한 방식을 선택하세요.",
    choices: [
      { id: "analyze", label: "자료를 분석하고 구조화하기", tags: ["analysis", "logic", "research"] },
      { id: "build", label: "직접 만들고 실험하기", tags: ["maker", "technology", "product"] },
      { id: "present", label: "사람을 설득하고 발표하기", tags: ["communication", "leadership", "business"] },
      { id: "support", label: "문제를 듣고 도와주기", tags: ["care", "people", "education"] }
    ]
  },
  {
    id: "strength",
    title: "스스로 강하다고 느끼는 역량",
    description: "친구들이 자주 인정해주는 장점을 떠올려보세요.",
    choices: [
      { id: "logic", label: "논리적으로 판단하기", tags: ["logic", "analysis", "data"] },
      { id: "creative", label: "새로운 아이디어 내기", tags: ["creative", "visual", "media"] },
      { id: "empathy", label: "상대방 입장 이해하기", tags: ["people", "care", "education"] },
      { id: "drive", label: "목표를 세우고 밀어붙이기", tags: ["leadership", "business", "impact"] }
    ]
  },
  {
    id: "value",
    title: "일에서 가장 중요하게 생각하는 가치",
    description: "직업을 고를 때 포기하기 어려운 기준입니다.",
    choices: [
      { id: "impact", label: "사회에 긍정적 영향 주기", tags: ["impact", "society", "education"] },
      { id: "growth", label: "계속 배우고 성장하기", tags: ["research", "technology", "data"] },
      { id: "expression", label: "나만의 관점 표현하기", tags: ["creative", "media", "visual"] },
      { id: "stability", label: "전문성을 쌓아 안정적으로 일하기", tags: ["care", "analysis", "education"] }
    ]
  },
  {
    id: "environment",
    title: "잘 맞는 환경",
    description: "가장 몰입이 잘 되는 환경을 고르세요.",
    choices: [
      { id: "lab", label: "조용히 실험하고 검증하는 환경", tags: ["research", "logic", "data"] },
      { id: "studio", label: "빠르게 시도하고 피드백 받는 환경", tags: ["creative", "product", "maker"] },
      { id: "field", label: "현장에서 사람을 만나는 환경", tags: ["people", "communication", "impact"] },
      { id: "classroom", label: "설명하고 함께 성장하는 환경", tags: ["education", "care", "leadership"] }
    ]
  }
];

export const jobs: Job[] = [
  {
    id: "ai-product-manager",
    title: "AI 서비스 기획자",
    summary: "사용자 문제를 정의하고 AI 기능을 제품으로 설계하는 직업",
    description: "AI 서비스 기획자는 사용자 요구, 데이터 가능성, 비즈니스 목표를 연결해 실제 제품 기능을 설계합니다.",
    tags: ["technology", "product", "analysis", "communication", "business"],
    skills: ["문제 정의", "데이터 이해", "화면 설계", "협업 커뮤니케이션"],
    learningPath: ["AI 서비스 사례 분석", "노코드 프로토타입 제작", "사용자 인터뷰 연습"],
    outlook: "AI를 업무와 서비스에 적용하려는 기업이 늘면서 수요가 꾸준히 커지고 있습니다."
  },
  {
    id: "data-analyst",
    title: "데이터 분석가",
    summary: "데이터에서 패턴을 찾고 의사결정에 필요한 근거를 제시하는 직업",
    description: "데이터 분석가는 수집된 데이터를 정리하고 분석해 문제의 원인과 개선 방향을 찾아냅니다.",
    tags: ["data", "analysis", "logic", "research", "business"],
    skills: ["통계 기초", "SQL", "시각화", "가설 검증"],
    learningPath: ["공공데이터 분석", "스프레드시트 대시보드 만들기", "SQL 기초 학습"],
    outlook: "대부분의 산업에서 데이터 기반 의사결정이 중요해져 활용 범위가 넓습니다."
  },
  {
    id: "ux-designer",
    title: "UX/UI 디자이너",
    summary: "사용자가 이해하기 쉽고 편하게 쓰는 디지털 경험을 설계하는 직업",
    description: "UX/UI 디자이너는 사용자 조사와 화면 설계를 바탕으로 앱과 웹의 사용 경험을 개선합니다.",
    tags: ["creative", "visual", "product", "people", "communication"],
    skills: ["사용자 관찰", "와이어프레임", "프로토타이핑", "디자인 시스템"],
    learningPath: ["앱 화면 리디자인", "Figma 프로토타입 제작", "사용성 테스트 진행"],
    outlook: "디지털 서비스 경쟁이 치열해지며 사용 경험을 개선하는 역할의 중요성이 높아지고 있습니다."
  },
  {
    id: "content-marketer",
    title: "콘텐츠 마케터",
    summary: "브랜드 메시지를 콘텐츠로 만들고 사람들의 반응을 분석하는 직업",
    description: "콘텐츠 마케터는 글, 이미지, 영상 등으로 브랜드와 제품을 알리고 성과를 측정합니다.",
    tags: ["creative", "media", "communication", "business", "analysis"],
    skills: ["카피라이팅", "콘텐츠 기획", "성과 분석", "트렌드 리서치"],
    learningPath: ["SNS 캠페인 분석", "숏폼 콘텐츠 제작", "콘텐츠 캘린더 작성"],
    outlook: "온라인 채널이 다양해지며 콘텐츠를 통해 고객과 만나는 역량이 계속 필요합니다."
  },
  {
    id: "counselor",
    title: "청소년 상담사",
    summary: "청소년의 고민을 듣고 정서적·진로적 성장을 돕는 직업",
    description: "청소년 상담사는 심리, 관계, 학업, 진로 문제를 함께 탐색하며 적절한 지원을 제공합니다.",
    tags: ["people", "care", "education", "communication", "impact"],
    skills: ["경청", "상담 이론", "윤리 의식", "관찰 기록"],
    learningPath: ["상담 사례 읽기", "또래 상담 활동", "심리학 기초 학습"],
    outlook: "학교와 지역사회에서 청소년 정서 지원의 필요성이 커지고 있습니다."
  },
  {
    id: "education-planner",
    title: "교육 프로그램 기획자",
    summary: "학습자가 성장할 수 있는 교육 과정과 체험 프로그램을 설계하는 직업",
    description: "교육 프로그램 기획자는 대상자의 수준과 목표에 맞춰 수업, 워크숍, 캠프를 기획하고 운영합니다.",
    tags: ["education", "people", "impact", "leadership", "communication"],
    skills: ["커리큘럼 설계", "운영 관리", "퍼실리테이션", "성과 평가"],
    learningPath: ["워크숍 기획안 작성", "멘토링 활동 참여", "교육 봉사 경험"],
    outlook: "평생교육과 진로교육 시장이 확대되며 실무형 교육 기획 역량이 중요해지고 있습니다."
  },
  {
    id: "social-innovator",
    title: "소셜벤처 창업가",
    summary: "사회 문제를 비즈니스 방식으로 해결하는 직업",
    description: "소셜벤처 창업가는 환경, 교육, 지역 문제 등 사회적 과제를 지속 가능한 사업 모델로 풀어냅니다.",
    tags: ["society", "impact", "business", "leadership", "creative"],
    skills: ["문제 발견", "사업 모델 설계", "팀 빌딩", "피칭"],
    learningPath: ["사회문제 리서치", "비즈니스 모델 캔버스 작성", "창업 경진대회 참여"],
    outlook: "ESG와 임팩트 투자 확대로 사회적 가치를 만드는 창업 기회가 늘고 있습니다."
  },
  {
    id: "software-engineer",
    title: "소프트웨어 개발자",
    summary: "문제를 해결하는 웹, 앱, 시스템을 코드로 구현하는 직업",
    description: "소프트웨어 개발자는 사용자가 쓰는 서비스와 이를 움직이는 시스템을 설계하고 개발합니다.",
    tags: ["technology", "logic", "maker", "product", "data"],
    skills: ["프로그래밍", "문제 해결", "버전 관리", "테스트"],
    learningPath: ["개인 웹앱 제작", "알고리즘 문제 풀이", "오픈소스 코드 읽기"],
    outlook: "산업 전반의 디지털 전환으로 개발 역량은 다양한 분야에서 활용됩니다."
  }
];

export const activities: Activity[] = [
  {
    id: "k-startup-junior",
    title: "청소년 창업 아이디어 경진대회",
    type: "공모전",
    period: "상시 공고 확인",
    url: "https://www.k-startup.go.kr",
    tags: ["business", "impact", "leadership", "creative"],
    description: "문제 정의, 해결 아이디어, 사업 모델을 발표하며 창업 역량을 경험합니다."
  },
  {
    id: "public-data-contest",
    title: "공공데이터 활용 공모전",
    type: "공모전",
    period: "연 1회 모집",
    url: "https://www.data.go.kr",
    tags: ["data", "analysis", "society", "technology"],
    description: "공공데이터를 활용해 사회 문제를 해결하는 서비스 아이디어를 제안합니다."
  },
  {
    id: "career-experience",
    title: "꿈길 진로체험 프로그램",
    type: "직업체험",
    period: "지역별 상시 운영",
    url: "https://www.ggoomgil.go.kr",
    tags: ["education", "people", "technology", "media", "care"],
    description: "학교와 지역 기관이 제공하는 다양한 직업 체험 프로그램을 탐색할 수 있습니다."
  },
  {
    id: "ai-basic-course",
    title: "AI 기초 프로젝트 캠프",
    type: "교육 프로그램",
    period: "방학 시즌 모집",
    url: "https://www.software.kr",
    tags: ["technology", "logic", "data", "product"],
    description: "AI 개념을 배우고 간단한 모델 또는 서비스를 만들어보는 입문형 과정입니다."
  },
  {
    id: "design-sprint",
    title: "UX 디자인 스프린트 워크숍",
    type: "교육 프로그램",
    period: "월별 모집",
    url: "https://www.onoffmix.com",
    tags: ["creative", "visual", "product", "people"],
    description: "사용자 문제를 발견하고 빠르게 화면 아이디어를 검증하는 과정을 실습합니다."
  },
  {
    id: "youth-mentor",
    title: "청소년 멘토링 봉사단",
    type: "대외활동",
    period: "학기별 모집",
    url: "https://www.1365.go.kr",
    tags: ["education", "care", "people", "communication", "impact"],
    description: "학습 지원과 멘토링 활동을 통해 교육·상담 분야의 현장 감각을 기릅니다."
  }
];
