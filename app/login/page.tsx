"use client";
import { useState } from "react";
import Link from "next/link";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
    const [msg, setMsg] = useState("");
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
                <form onSubmit={async e => {
                    e.preventDefault(); setMsg("Please wait…");
                    const fd = new FormData(e.currentTarget);
                    const r = await fetch(isLogin ? "/api/auth/login" : "/api/auth/signup", {
                        method: "POST", headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ name: fd.get("name"), email: fd.get("email"), password: fd.get("password") })
                    });
                    const j = await r.json().catch(() => ({}));
                    if (!r.ok) { setMsg(j.error || "Something went wrong. Please try again."); return; }
                    window.location.href = "/dashboard";
                }}>
                    {!isLogin && <input required name="name" placeholder="Full name" autoComplete="name" />}
                    <input required name="email" type="email" placeholder="Email address" autoComplete="email" />
                    <input required name="password" type="password" placeholder="Password" autoComplete={isLogin ? "current-password" : "new-password"} minLength={8} />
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
