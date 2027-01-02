import { NextResponse } from "next/server";
import { store, verifyPassword, createSession, publicUser, rateLimited, recordFail, validEmail } from "@/lib/auth";
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const email = String(b.email || "").trim().toLowerCase();
  if (!validEmail(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (typeof b.password !== "string" || !b.password) return NextResponse.json({ error: "Please enter your password." }, { status: 400 });
  if (rateLimited(email)) return NextResponse.json({ error: "Too many failed attempts. Please wait 15 minutes and try again." }, { status: 429 });
  const u = [...store.users.values()].find(x => x.email === email);
  if (!u) { recordFail(email); return NextResponse.json({ error: "No account found with this email. Please sign up first." }, { status: 401 }); }
  if (!u.passwordHash) return NextResponse.json({ error: "This account uses Gmail login. Please continue with Gmail." }, { status: 401 });
  if (!verifyPassword(b.password, u.passwordHash)) { recordFail(email); return NextResponse.json({ error: "Incorrect password. Please check and try again." }, { status: 401 }); }
  if (!u.emailVerified) return NextResponse.json({ error: "Your email is not verified yet. Please sign up again to get a verification code." }, { status: 403 });
  await createSession(u.id);
  return NextResponse.json({ user: publicUser(u) });
}
