"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, LogOut, ShieldCheck } from "lucide-react";
import { clearDemoUser, getDemoUser, setDemoUser } from "@/lib/storage";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("demo@myjob.kr");
  const [password, setPassword] = useState("demo1234");
  const [name, setName] = useState("데모 학생");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const user = getDemoUser();
    if (user) {
      setEmail(user.email);
      setName(user.name);
    }
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        const signUpResult = await supabase.auth.signUp({ email, password, options: { data: { name } } });
        if (signUpResult.error) {
          setMessage(signUpResult.error.message);
          return;
        }
      }
    }

    setDemoUser({ email, name });
    router.push("/survey");
  }

  function handleLogout() {
    clearDemoUser();
    if (isSupabaseConfigured && supabase) {
      void supabase.auth.signOut();
    }
    setMessage("로그아웃되었습니다.");
  }

  return (
    <section className="two-column">
      <aside className="career-map">
        <div className="map-header">
          <div>
            <p className="page-kicker">데모 계정</p>
            <h1>바로 시연할 수 있는 로그인</h1>
          </div>
          <span className="map-badge">
            <ShieldCheck aria-hidden="true" />
            Demo
          </span>
        </div>
        <p className="muted">
          Supabase 설정 전에는 로컬 데모 계정으로 동작합니다. 발표 환경에서도 네트워크 설정에 막히지 않고
          설문과 추천 흐름을 보여줄 수 있습니다.
        </p>
        <div className="map-card featured">
          <strong>추천 시연 계정</strong>
          <p className="muted">demo@myjob.kr / demo1234</p>
        </div>
      </aside>

      <section className="panel">
        <div className="section-head">
          <div className="page-title">
            <p className="page-kicker">로그인</p>
            <h1>로그인</h1>
            <p className="muted">이름과 이메일만 확인하고 성향 설문으로 이동합니다.</p>
          </div>
        </div>

        {message ? <p className="notice">{message}</p> : null}

        <form className="form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="name">이름</label>
            <input id="name" className="input" value={name} onChange={(event) => setName(event.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="email">이메일</label>
            <input
              id="email"
              className="input"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="password">비밀번호</label>
            <input
              id="password"
              className="input"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={6}
            />
          </div>
          <div className="actions">
            <button className="button primary" type="submit">
              시작하기
              <ArrowRight aria-hidden="true" />
            </button>
            <button className="button secondary" type="button" onClick={handleLogout}>
              <LogOut aria-hidden="true" />
              로그아웃
            </button>
          </div>
        </form>
      </section>
    </section>
  );
}
