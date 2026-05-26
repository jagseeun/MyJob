const tagLabels: Record<string, string> = {
  technology: "기술",
  logic: "논리",
  product: "서비스 기획",
  people: "사람 중심",
  communication: "소통",
  care: "돌봄",
  creative: "창의",
  media: "콘텐츠",
  visual: "시각화",
  society: "사회 문제",
  analysis: "분석",
  impact: "임팩트",
  research: "탐구",
  maker: "제작",
  leadership: "리더십",
  business: "비즈니스",
  education: "교육",
  data: "데이터"
};

export function formatTag(tag: string) {
  return tagLabels[tag] ?? tag;
}

export function formatTags(tags: string[]) {
  return tags.map(formatTag);
}
