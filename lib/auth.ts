import crypto from "crypto";
import { cookies } from "next/headers";
// Demo in-memory store fallback (no DB/env needed to build/run).
// Production: swap these functions for Prisma queries (see prisma/schema.prisma + README-BACKEND.md).
export type User = { id: string; name: string; email: string; passwordHash: string; role: "USER" | "ADMIN"; emailVerified: boolean; avatarUrl: string | null; createdAt: number };
type Store = { users: Map<string, User>; sessions: Map<string, { userId: string; exp: number }>; tokens: Map<string, { userId: string; exp: number; kind: string }>; fails: Map<string, { n: number; until: number }>; data: Record<string, any[]> };
const g = globalThis as any;
export const store: Store = g.__nuviqStore || (g.__nuviqStore = { users: new Map(), sessions: new Map(), tokens: new Map(), fails: new Map(), data: { calls: [], applications: [], documents: [], quotations: [] } });
export const hashPassword = (pw: string) => { const salt = crypto.randomBytes(16).toString("hex"); const h = crypto.scryptSync(pw, salt, 64).toString("hex"); return `scrypt$${salt}$${h}` };
export const verifyPassword = (pw: string, stored: string) => { const [, salt, h] = stored.split("$"); if (!salt || !h) return false; const c = crypto.scryptSync(pw, salt, 64); return crypto.timingSafeEqual(c, Buffer.from(h, "hex")) };
const sha = (s: string) => crypto.createHash("sha256").update(s).digest("hex");
export const publicUser = (u: User) => ({ id: u.id, name: u.name, email: u.email, role: u.role, emailVerified: u.emailVerified, avatarUrl: u.avatarUrl });
// Stateless signed session cookie: survives server restarts / auto-deploys
// (the in-memory store alone logged everyone out on every restart).
const sessionSecret = () => process.env.AUTH_SECRET || process.env.GOOGLE_CLIENT_SECRET || process.env.RESEND_API_KEY || "nuviq-dev-secret";
const sign = (data: string) => crypto.createHmac("sha256", sessionSecret()).update(data).digest("base64url");
export async function createSession(userId: string) {
  const user = [...store.users.values()].find(u => u.id === userId);
  const payload = Buffer.from(JSON.stringify({
    id: userId, name: user?.name || "", email: user?.email || "",
    role: user?.role || "USER", avatarUrl: user?.avatarUrl || null,
    exp: Date.now() + 30 * 864e5,
  })).toString("base64url");
  const token = `${payload}.${sign(payload)}`;
  store.sessions.set(sha(token), { userId, exp: Date.now() + 30 * 864e5 });
  (await cookies()).set("nuviq_session", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 30 * 86400 });
}
export async function currentUser(): Promise<User | null> {
  const t = (await cookies()).get("nuviq_session")?.value; if (!t) return null;
  const [payload, sig] = t.split(".");
  if (payload && sig && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(sign(payload)))) {
    try {
      const d = JSON.parse(Buffer.from(payload, "base64url").toString());
      if (!d.exp || d.exp < Date.now()) return null;
      let user = [...store.users.values()].find(u => u.id === d.id);
      if (!user) { // server restarted: rebuild the user from the signed cookie
        user = { id: d.id, name: d.name, email: d.email, passwordHash: "", role: d.role === "ADMIN" ? "ADMIN" : "USER", emailVerified: true, avatarUrl: d.avatarUrl || null, createdAt: Date.now() };
        store.users.set(user.id, user);
      }
      return user;
    } catch { return null; }
  }
  const s = store.sessions.get(sha(t)); if (!s || s.exp < Date.now()) return null;
  return [...store.users.values()].find(u => u.id === s.userId) || null;
}
export async function clearSession() {
  const c = await cookies(); const t = c.get("nuviq_session")?.value;
  if (t) store.sessions.delete(sha(t));
  c.set("nuviq_session", "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 0 });
}
export function makeToken(userId: string, kind: string) { const t = crypto.randomBytes(32).toString("hex"); store.tokens.set(sha(t), { userId, kind, exp: Date.now() + 3600e3 }); return t }
export function useToken(t: string, kind: string) { const r = store.tokens.get(sha(t)); if (!r || r.kind !== kind || r.exp < Date.now()) return null; store.tokens.delete(sha(t)); return r.userId }
export function rateLimited(key: string) { const f = store.fails.get(key); return !!(f && f.until > Date.now()) }
export function recordFail(key: string) { const f = store.fails.get(key) || { n: 0, until: 0 }; f.n++; if (f.n >= 5) { f.until = Date.now() + 15 * 60e3; f.n = 0 } store.fails.set(key, f) }
export const validEmail = (e: any) => typeof e === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length < 254;
export async function findOrCreateGoogleUser(p: { email: string; name?: string; picture?: string }) {
  const email = p.email.trim().toLowerCase();
  let user = [...store.users.values()].find((u) => u.email.toLowerCase() === email);
  if (!user) {
    user = {
      id: crypto.randomUUID(),
      name: (p.name || email.split("@")[0]).slice(0, 80),
      email,
      passwordHash: "", // Google-only account: password login is impossible
      role: "USER",
      emailVerified: true,
      avatarUrl: p.picture || null,
      createdAt: Date.now(),
    };
    store.users.set(user.id, user);
    return user;
  }
  if (!user.emailVerified) {
    // Someone may have pre-registered this email with a password without owning it.
    // Wipe that password so only the real Google owner controls the account.
    user.passwordHash = "";
    user.emailVerified = true;
  }
  if (!user.avatarUrl && p.picture) user.avatarUrl = p.picture;
  return user;
}
// --- Email verification code (stateless signed pending cookie) ---
export const RESEND_COOLDOWNS = [60, 70, 90, 120, 180, 300]; // seconds, max 6 resends
export type Pending = { name: string; email: string; passwordHash: string; codeHash: string; exp: number; resends: number; nextAt: number };
export const newCode = () => String(crypto.randomInt(100000, 1000000));
export const codeHash = (email: string, code: string) => sha(`${email}:${code}:${sessionSecret()}`);
export async function setPending(p: Pending) {
  const payload = Buffer.from(JSON.stringify(p)).toString("base64url");
  (await cookies()).set("nuviq_pending", `${payload}.${sign(payload)}`, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 3600 });
}
export async function getPending(): Promise<Pending | null> {
  const t = (await cookies()).get("nuviq_pending")?.value; if (!t) return null;
  const [payload, sig] = t.split(".");
  if (!payload || !sig || sig.length !== sign(payload).length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(sign(payload)))) return null;
  try { return JSON.parse(Buffer.from(payload, "base64url").toString()); } catch { return null; }
}
export async function clearPending() {
  (await cookies()).set("nuviq_pending", "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 0 });
}
