import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { findOrCreateGoogleUser, createSession } from "@/lib/auth";

export async function GET(req: NextRequest, { params }: { params: Promise<{ provider: string }> }) {
  const { provider } = await params;
  const site = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
  const fail = (e: string) => NextResponse.redirect(new URL(`/login?error=${e}`, site));
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const jar = await cookies();
  const savedState = jar.get("oauth_state")?.value;
  const verifier = jar.get("oauth_verifier")?.value;
  jar.delete("oauth_state"); jar.delete("oauth_verifier");
  if (!code || !state || !savedState || state !== savedState) return fail("state");

  try {
    let profile: { email?: string; name?: string; picture?: string } = {};
    if (provider === "google") {
      const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ code, client_id: process.env.GOOGLE_CLIENT_ID!, client_secret: process.env.GOOGLE_CLIENT_SECRET!, redirect_uri: `${site}/api/auth/google/callback`, grant_type: "authorization_code" }),
      });
      if (!tokenRes.ok) return fail("token");
      const { access_token } = await tokenRes.json();
      const info = await (await fetch("https://openidconnect.googleapis.com/v1/userinfo", { headers: { Authorization: `Bearer ${access_token}` } })).json();
      if (!info.email || info.email_verified !== true) return fail("email");
      profile = { email: info.email, name: info.name, picture: info.picture };
    } else if (provider === "facebook") {
      const tokenUrl = new URL("https://graph.facebook.com/v19.0/oauth/access_token");
      tokenUrl.searchParams.set("client_id", process.env.FACEBOOK_CLIENT_ID!);
      tokenUrl.searchParams.set("client_secret", process.env.FACEBOOK_CLIENT_SECRET!);
      tokenUrl.searchParams.set("redirect_uri", `${site}/api/auth/facebook/callback`);
      tokenUrl.searchParams.set("code", code);
      const tokenRes = await fetch(tokenUrl);
      if (!tokenRes.ok) return fail("token");
      const { access_token } = await tokenRes.json();
      const info = await (await fetch(`https://graph.facebook.com/me?fields=id,name,email,picture&access_token=${access_token}`)).json();
      if (!info.email) return fail("email");
      profile = { email: info.email, name: info.name, picture: info.picture?.data?.url };
    } else if (provider === "twitter" || provider === "x") {
      const basic = Buffer.from(`${process.env.TWITTER_CLIENT_ID}:${process.env.TWITTER_CLIENT_SECRET}`).toString("base64");
      const tokenRes = await fetch("https://api.twitter.com/2/oauth2/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded", Authorization: `Basic ${basic}` },
        body: new URLSearchParams({ code, grant_type: "authorization_code", redirect_uri: `${site}/api/auth/twitter/callback`, code_verifier: verifier || "" }),
      });
      if (!tokenRes.ok) return fail("token");
      const { access_token } = await tokenRes.json();
      const info = await (await fetch("https://api.twitter.com/2/users/me?user.fields=profile_image_url", { headers: { Authorization: `Bearer ${access_token}` } })).json();
      const u = info.data;
      if (!u?.username) return fail("email");
      // X does not share email by default; use a stable placeholder tied to the X account.
      profile = { email: `${u.username.toLowerCase()}@x.nuviqaistudio.com`, name: u.name, picture: u.profile_image_url };
    } else return fail("provider");

    const user = await findOrCreateGoogleUser({ email: profile.email!, name: profile.name, picture: profile.picture });
    await createSession(user.id);
  } catch { return fail("oauth"); }
  return NextResponse.redirect(new URL("/dashboard", site));
}
