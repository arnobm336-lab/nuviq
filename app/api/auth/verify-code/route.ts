import { NextResponse } from "next/server"; import crypto from "crypto";
import { store, createSession, publicUser, getPending, clearPending, codeHash, rateLimited, recordFail } from "@/lib/auth";
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const p = await getPending();
  if (!p) return NextResponse.json({ error: "No verification in progress. Please sign up again." }, { status: 400 });
  if (p.exp < Date.now()) return NextResponse.json({ error: "Code expired. Please resend a new code." }, { status: 400 });
  if (rateLimited("code:" + p.email)) return NextResponse.json({ error: "Too many incorrect codes. Please wait 15 minutes and try again." }, { status: 429 });
  const code = String(b.code || "").trim();
  if (!/^\d{6}$/.test(code) || codeHash(p.email, code) !== p.codeHash) {
    recordFail("code:" + p.email);
    return NextResponse.json({ error: "Incorrect code. Please check your email and try again." }, { status: 400 });
  }
  let user = [...store.users.values()].find(u => u.email === p.email);
  if (!user) {
    user = { id: crypto.randomUUID(), name: p.name, email: p.email, passwordHash: p.passwordHash, role: "USER", emailVerified: true, avatarUrl: null, createdAt: Date.now() };
    store.users.set(user.id, user);
  } else { user.name = p.name; user.passwordHash = p.passwordHash; user.emailVerified = true; }
  await clearPending();
  await createSession(user.id);
  return NextResponse.json({ user: publicUser(user) });
}
