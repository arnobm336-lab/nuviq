import { NextResponse } from "next/server";
import { store, hashPassword, validEmail, newCode, codeHash, setPending, RESEND_COOLDOWNS, rateLimited, recordFail } from "@/lib/auth";
import { sendEmail } from "@/lib/email";
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  if (!b.name || typeof b.name !== "string" || b.name.trim().length < 2)
    return NextResponse.json({ error: "Please enter your full name (at least 2 characters)." }, { status: 400 });
  if (!validEmail(b.email))
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (typeof b.password !== "string" || b.password.length < 8)
    return NextResponse.json({ error: "Password must be at least 8 characters long." }, { status: 400 });
  if (!/[A-Z]/.test(b.password)) return NextResponse.json({ error: "Password must contain an uppercase letter (A-Z)." }, { status: 400 });
  if (!/[a-z]/.test(b.password)) return NextResponse.json({ error: "Password must contain a lowercase letter (a-z)." }, { status: 400 });
  if (!/[0-9]/.test(b.password)) return NextResponse.json({ error: "Password must contain a number (0-9)." }, { status: 400 });
  if (!/[^A-Za-z0-9]/.test(b.password)) return NextResponse.json({ error: "Password must contain a symbol (e.g. !@#$)." }, { status: 400 });
  const email = b.email.toLowerCase();
  if (rateLimited("signup:" + email)) return NextResponse.json({ error: "Too many signup attempts for this email. Please wait 15 minutes and try again." }, { status: 429 });
  recordFail("signup:" + email);
  const existing = [...store.users.values()].find(u => u.email === email);
  if (existing && existing.emailVerified) return NextResponse.json({ error: "An account with this email already exists. Please log in instead." }, { status: 409 });
  const code = newCode();
  await setPending({ name: b.name.trim(), email, passwordHash: hashPassword(b.password), codeHash: codeHash(email, code), exp: Date.now() + 60e3, resends: 0, nextAt: Date.now() + RESEND_COOLDOWNS[0] * 1000 });
  const sent = await sendEmail(email, "Your NUVIQ AI Studio verification code", `<div style="font-family:Georgia,serif;background:#1C1C1C;color:#F3EEE5;padding:40px;border-radius:16px"><h2 style="color:#D6C6A8;margin:0 0 12px">Welcome to NUVIQ AI Studio</h2><p>Use this verification code to finish creating your account:</p><p style="font-size:36px;letter-spacing:10px;font-weight:bold;color:#D4AF37">${code}</p><p style="color:#A69B8A">This code expires in 1 minute. Enter it quickly. If you did not request it, ignore this email.</p></div>`);
  return NextResponse.json({ pending: true, email, emailSent: sent, resendIn: RESEND_COOLDOWNS[0] });
}
