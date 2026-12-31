import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { findOrCreateGoogleUser, createSession } from "@/lib/auth";

export async function GET(req: NextRequest, { params }: { params: Promise<{ provider: string }> }) {
    const { provider } = await params;
    if (provider !== "google") return NextResponse.redirect(new URL("/login?error=provider", process.env.NEXT_PUBLIC_SITE_URL || req.url));

    const url = new URL(req.url);
    const code = url.searchParams.get("code");
    const state = url.searchParams.get("state");
    const jar = await cookies();
    const savedState = jar.get("oauth_state")?.value;
    jar.delete("oauth_state");

    if (!code || !state || !savedState || state !== savedState) {
        return NextResponse.redirect(new URL("/login?error=state", process.env.NEXT_PUBLIC_SITE_URL || req.url));
    }

    try {
        const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                code,
                client_id: process.env.GOOGLE_CLIENT_ID!,
                client_secret: process.env.GOOGLE_CLIENT_SECRET!,
                redirect_uri: `${process.env.NEXT_PUBLIC_SITE_URL || url.origin}/api/auth/google/callback`,
                grant_type: "authorization_code",
            }),
        });
        if (!tokenRes.ok) return NextResponse.redirect(new URL("/login?error=token", process.env.NEXT_PUBLIC_SITE_URL || req.url));
        const { access_token } = await tokenRes.json();

        const infoRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
            headers: { Authorization: `Bearer ${access_token}` },
        });
        const profile = await infoRes.json();
        if (!profile.email || profile.email_verified !== true) {
            return NextResponse.redirect(new URL("/login?error=email", process.env.NEXT_PUBLIC_SITE_URL || req.url));
        }

        const user = await findOrCreateGoogleUser({
            email: profile.email,
            name: profile.name,
            picture: profile.picture,
        });
        await createSession(user.id);
    } catch {
        return NextResponse.redirect(new URL("/login?error=oauth", process.env.NEXT_PUBLIC_SITE_URL || req.url));
    }

    return NextResponse.redirect(new URL("/dashboard", process.env.NEXT_PUBLIC_SITE_URL || req.url));
}