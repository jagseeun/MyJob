import Link from "next/link";

export default function NotFound() {
  return (
    <section className="empty">
      <h1>페이지를 찾을 수 없습니다.</h1>
      <p className="muted">요청한 직업 정보가 없거나 주소가 잘못되었습니다.</p>
      <Link className="button primary" href="/recommendations">
        추천 결과로 이동
      </Link>
    </section>
  );
}
