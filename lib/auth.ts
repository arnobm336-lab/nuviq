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
export async function createSession(userId: string) {
  const token = crypto.randomBytes(32).toString("hex");
  store.sessions.set(sha(token), { userId, exp: Date.now() + 7 * 864e5 });
  (await cookies()).set("nuviq_session", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 7 * 86400 });
}
export async function currentUser(): Promise<User | null> {
  const t = (await cookies()).get("nuviq_session")?.value; if (!t) return null;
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