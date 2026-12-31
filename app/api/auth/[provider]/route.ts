import { NextResponse } from "next/server";
import { randomBytes, createHash } from "crypto";

const cookieOpts = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 600,
};

export async function GET(req: Request, { params }: { params: Promise<{ provider: string }> }) {
  const { provider } = await params;
  const origin = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
  const state = randomBytes(16).toString("hex");
  let target: URL | null = null;
  let verifier: string | undefined;

  if (provider === "google" && process.env.GOOGLE_CLIENT_ID) {
    target = new URL("https://accounts.google.com/o/oauth2/v2/auth");
    target.searchParams.set("client_id", process.env.GOOGLE_CLIENT_ID);
    target.searchParams.set("redirect_uri", `${origin}/api/auth/google/callback`);
    target.searchParams.set("response_type", "code");
    target.searchParams.set("scope", "openid email profile");
  } else if (provider === "facebook" && process.env.FACEBOOK_CLIENT_ID) {
    target = new URL("https://www.facebook.com/v19.0/dialog/oauth");
    target.searchParams.set("client_id", process.env.FACEBOOK_CLIENT_ID);
    target.searchParams.set("redirect_uri", `${origin}/api/auth/facebook/callback`);
    target.searchParams.set("scope", "email,public_profile");
  } else if ((provider === "twitter" || provider === "x") && process.env.TWITTER_CLIENT_ID) {
    verifier = randomBytes(32).toString("base64url");
    const challenge = createHash("sha256").update(verifier).digest("base64url");
    target = new URL("https://twitter.com/i/oauth2/authorize");
    target.searchParams.set("client_id", process.env.TWITTER_CLIENT_ID);
    target.searchParams.set("redirect_uri", `${origin}/api/auth/twitter/callback`);
    target.searchParams.set("response_type", "code");
    target.searchParams.set("scope", "tweet.read users.read offline.access");
    target.searchParams.set("code_challenge", challenge);
    target.searchParams.set("code_challenge_method", "S256");
  }

  if (!target) return NextResponse.redirect(`${origin}/login?setup=${encodeURIComponent(provider)}`);

  target.searchParams.set("state", state);
  const res = NextResponse.redirect(target);
  res.cookies.set("oauth_state", state, cookieOpts);
  if (verifier) res.cookies.set("oauth_verifier", verifier, cookieOpts);
  return res;
}