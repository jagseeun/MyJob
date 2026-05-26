import type { Metadata } from "next";
import Link from "next/link";
import { Bookmark, BriefcaseBusiness, ClipboardList, Compass, Sparkles } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "MyJob",
  description: "AI 기반 맞춤형 진로 탐색 플랫폼"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <div className="app-shell">
          <header className="topbar">
            <Link href="/" className="brand" aria-label="MyJob 홈">
              <span className="brand-mark">
                <Sparkles aria-hidden="true" />
              </span>
              <span>MyJob</span>
            </Link>
            <nav className="topnav" aria-label="주요 메뉴">
              <Link className="nav-link" href="/survey">
                <ClipboardList aria-hidden="true" />
                성향 설문
              </Link>
              <Link className="nav-link" href="/recommendations">
                <Compass aria-hidden="true" />
                추천 결과
              </Link>
              <Link className="nav-link" href="/saved">
                <Bookmark aria-hidden="true" />
                관심 직업
              </Link>
              <Link className="nav-link" href="/login">
                <BriefcaseBusiness aria-hidden="true" />
                로그인
              </Link>
            </nav>
          </header>
          <main className="main">{children}</main>
        </div>
      </body>
    </html>
  );
}
