"use client";
import { useState } from "react";
import Link from "next/link";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [msg, setMsg] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [pw, setPw] = useState("");
  const rules = [ ["At least 8 characters", pw.length >= 8], ["One uppercase letter (A-Z)", /[A-Z]/.test(pw)], ["One lowercase letter (a-z)", /[a-z]/.test(pw)], ["One number (0-9)", /[0-9]/.test(pw)], ["One symbol (!@#$%^&*)", /[^A-Za-z0-9]/.test(pw)] ] as const;
  const isLogin = mode === "login";
  const social = (provider: string) => {
    // OAuth entry points — connect Facebook/Google app credentials in env to go live.
    window.location.href = `/api/auth/${provider}`;
  };
  return (
    <section className="auth-section"><div className="wrap">
      <div className="auth-card" data-reveal>
        <p className="eyebrow">NUVIQ AI Studio</p>
        <h1>{isLogin ? "Welcome back." : "Create your account."}</h1>
        <p className="auth-sub">{isLogin ? "Login to track your films and orders." : "Sign up to start your first AI ad."}</p>
        <button className="auth-social auth-google" onClick={() => social("google")}>
          <span className="auth-g">G</span> Continue with Gmail
        </button>
        <button className="auth-social auth-facebook" onClick={() => social("facebook")}>
          <span className="auth-f">f</span> Continue with Facebook
        </button>
        <button className="auth-social auth-x" onClick={() => social("twitter")}>
          <span className="auth-xlogo">𝕏</span> Continue with X
        </button>
        <div className="auth-divider"><span>or with email</span></div>
        <form onSubmit={async e => { e.preventDefault(); setMsg("Please wait…");
          const fd = new FormData(e.currentTarget);
          if (!isLogin) { const p = String(fd.get("password") || ""); if (p !== String(fd.get("confirm") || "")) { setMsg("Passwords do not match."); return; } if (!rules.every(r => r[1])) { setMsg("Please meet all password requirements below."); return; } }
          const r = await fetch(isLogin ? "/api/auth/login" : "/api/auth/signup", { method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: fd.get("name"), email: fd.get("email"), password: fd.get("password") }) });
          const j = await r.json().catch(() => ({}));
          if (!r.ok) { setMsg(j.error || "Something went wrong. Please try again."); return; }
          if (!isLogin) { setMsg(j.emailSent ? "Account created. Please check your email and click the verification link." : `Account created. Email service is not connected yet — verify here: /verify-email?token=${j.verifyToken}`); return; }
          window.location.href = "/dashboard"; }}>
          {!isLogin && <input required name="name" placeholder="Full name" autoComplete="name" />}
          <input required name="email" type="email" placeholder="Email address" autoComplete="email" />
          <div className="pw-wrap">
            <input required name="password" type={showPw ? "text" : "password"} placeholder="Password" autoComplete={isLogin ? "current-password" : "new-password"} minLength={8} value={pw} onChange={e => setPw(e.target.value)} />
            <button type="button" className="pw-eye" aria-label={showPw ? "Hide password" : "Show password"} onClick={() => setShowPw(v => !v)}>{showPw ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z"/><circle cx="12" cy="12" r="3"/></svg> : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9.9 4.6A10.8 10.8 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.2 3.2M6.6 6.6C3.2 8.7 1 12 1 12s4 8 11 8c1.5 0 2.9-.3 4.1-.9"/><path d="m2 2 20 20"/><path d="M9.9 9.9a3 3 0 1 0 4.2 4.2"/></svg>}</button>
          </div>
          {!isLogin && <>
            <div className="pw-wrap">
              <input required name="confirm" type={showConfirm ? "text" : "password"} placeholder="Confirm password" autoComplete="new-password" minLength={8} />
              <button type="button" className="pw-eye" aria-label={showConfirm ? "Hide password" : "Show password"} onClick={() => setShowConfirm(v => !v)}>{showConfirm ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z"/><circle cx="12" cy="12" r="3"/></svg> : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9.9 4.6A10.8 10.8 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.2 3.2M6.6 6.6C3.2 8.7 1 12 1 12s4 8 11 8c1.5 0 2.9-.3 4.1-.9"/><path d="m2 2 20 20"/><path d="M9.9 9.9a3 3 0 1 0 4.2 4.2"/></svg>}</button>
            </div>
            <ul className="pw-rules">{rules.map(([label, ok]) => <li key={label} className={ok ? "ok" : ""}><span className="pw-bullet">•</span> {label}</li>)}</ul>
          </>}
          <button className="btn btn-gold auth-submit">{isLogin ? "Login" : "Sign up"} ↗</button>
        </form>
        {msg && <p className="auth-msg">{msg}</p>}
        {isLogin && <p className="auth-switch"><Link href="/forgot-password">Forgot password?</Link></p>}
        <p className="auth-switch">
          {isLogin ? <>New to NUVIQ? <Link href="/signup">Sign up</Link></> : <>Already have an account? <Link href="/login">Login</Link></>}
        </p>
      </div>
    </div></section>
  );
}
