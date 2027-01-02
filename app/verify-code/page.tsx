"use client";
import { useEffect, useState } from "react";
export default function VerifyCodePage() {
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  const [wait, setWait] = useState(60);
  const [busy, setBusy] = useState(false);
  useEffect(() => { const t = setInterval(() => setWait(w => Math.max(0, w - 1)), 1000); return () => clearInterval(t); }, []);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setMsg("");
    const r = await fetch("/api/auth/verify-code", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { setMsg(j.error || "Something went wrong."); setBusy(false); return; }
    window.location.href = "/dashboard";
  };
  const resend = async () => {
    setBusy(true); setMsg("");
    const r = await fetch("/api/auth/resend-code", { method: "POST" });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (!r.ok) { setMsg(j.error || "Could not resend."); if (j.resendIn) setWait(j.resendIn); return; }
    setWait(j.resendIn || 60);
    setMsg(`A new code has been sent to your email.${typeof j.resendsLeft === "number" ? ` (${j.resendsLeft} resends left)` : ""}`);
  };
  return (
    <section className="auth-section"><div className="wrap">
      <div className="auth-card" data-reveal style={{ textAlign: "center" }}>
        <p className="eyebrow">NUVIQ AI Studio</p>
        <h1>Check your email.</h1>
        <p className="auth-sub">We have sent a 6-digit verification code to your email address. Enter it below to verify your account and continue to your dashboard.</p>
        <form onSubmit={submit}>
          <input value={code} onChange={e => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" placeholder="• • • • • •" aria-label="Verification code"
            style={{ width: "100%", textAlign: "center", fontSize: "1.8rem", letterSpacing: ".45em", padding: "16px 10px", borderRadius: 14, border: "1px solid rgba(214,198,168,.55)", background: "rgba(214,198,168,.07)", color: "inherit", outline: "none", margin: "10px 0 18px" }} />
          <button type="submit" className="btn btn-gold" disabled={busy || code.length !== 6} style={{ width: "100%" }}>{busy ? "Please wait…" : "Verify & continue"}</button>
        <p style={{ textAlign: "center", color: "var(--muted)", marginTop: 14 }}>You have 1 minute to enter the code before it expires.</p></form>
        {msg && <p className="auth-msg">{msg}</p>}
        <p className="auth-sub" style={{ marginTop: 22 }}>
          Didn&apos;t receive the code?{" "}
          {wait > 0 ? <span>Resend available in {Math.floor(wait / 60)}:{String(wait % 60).padStart(2, "0")}</span>
            : <button type="button" onClick={resend} disabled={busy} style={{ background: "none", border: 0, color: "var(--gold)", fontWeight: 700, cursor: "pointer", font: "inherit" }}>Resend code</button>}
        </p>
      </div>
    </div></section>
  );
}
