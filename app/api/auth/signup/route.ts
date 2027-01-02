import { NextResponse } from "next/server";
import { store, hashPassword, validEmail, newCode, codeHash, setPending, RESEND_COOLDOWNS } from "@/lib/auth";
import { sendEmail } from "@/lib/email";
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  if (!b.name || typeof b.name !== "string" || b.name.trim().length < 2 || !validEmail(b.email) || typeof b.password !== "string" || !(b.password.length >= 8 && /[A-Z]/.test(b.password) && /[a-z]/.test(b.password) && /[0-9]/.test(b.password) && /[^A-Za-z0-9]/.test(b.password)))
    return NextResponse.json({ error: "Please provide a name, a valid email and a password with at least 8 characters, uppercase, lowercase, a number and a symbol." }, { status: 400 });
  const email = b.email.toLowerCase();
  const existing = [...store.users.values()].find(u => u.email === email);
  if (existing && existing.emailVerified) return NextResponse.json({ error: "Unable to create account with those details." }, { status: 409 });
  const code = newCode();
  await setPending({ name: b.name.trim(), email, passwordHash: hashPassword(b.password), codeHash: codeHash(email, code), exp: Date.now() + 15 * 60e3, resends: 0, nextAt: Date.now() + RESEND_COOLDOWNS[0] * 1000 });
  const sent = await sendEmail(email, "Your NUVIQ AI Studio verification code", `<div style="font-family:Georgia,serif;background:#1C1C1C;color:#F3EEE5;padding:40px;border-radius:16px"><h2 style="color:#D6C6A8;margin:0 0 12px">Welcome to NUVIQ AI Studio</h2><p>Use this verification code to finish creating your account:</p><p style="font-size:36px;letter-spacing:10px;font-weight:bold;color:#D4AF37">${code}</p><p style="color:#A69B8A">This code expires in 15 minutes. If you did not request it, ignore this email.</p></div>`);
  return NextResponse.json({ pending: true, email, emailSent: sent, resendIn: RESEND_COOLDOWNS[0] });
}
