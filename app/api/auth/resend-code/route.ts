import { NextResponse } from "next/server";
import { getPending, setPending, newCode, codeHash, RESEND_COOLDOWNS } from "@/lib/auth";
import { sendEmail } from "@/lib/email";
export async function POST() {
  const p = await getPending();
  if (!p) return NextResponse.json({ error: "No verification in progress. Please sign up again." }, { status: 400 });
  if (p.resends >= RESEND_COOLDOWNS.length) return NextResponse.json({ error: "Maximum resends reached. Please sign up again." }, { status: 429 });
  const wait = Math.ceil((p.nextAt - Date.now()) / 1000);
  if (wait > 0) return NextResponse.json({ error: `Please wait ${wait}s before resending.`, resendIn: wait }, { status: 429 });
  const code = newCode();
  const resends = p.resends + 1;
  const cooldown = RESEND_COOLDOWNS[Math.min(resends, RESEND_COOLDOWNS.length - 1)];
  await setPending({ ...p, codeHash: codeHash(p.email, code), exp: Date.now() + 60e3, resends, nextAt: Date.now() + cooldown * 1000 });
  const sent = await sendEmail(p.email, "Your NUVIQ AI Studio verification code", `<div style="font-family:Georgia,serif;background:#1C1C1C;color:#F3EEE5;padding:40px;border-radius:16px"><h2 style="color:#D6C6A8;margin:0 0 12px">NUVIQ AI Studio</h2><p>Your new verification code:</p><p style="font-size:36px;letter-spacing:10px;font-weight:bold;color:#D4AF37">${code}</p><p style="color:#A69B8A">This code expires in 1 minute. Enter it quickly.</p></div>`);
  return NextResponse.json({ emailSent: sent, resendIn: cooldown, resendsLeft: RESEND_COOLDOWNS.length - resends });
}
