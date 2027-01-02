import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/email";
export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const esc = (v: unknown) => String(v ?? "").replace(/[<>&"]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c]!));
  const row = (k: string, v: unknown) => v ? `<tr><td style="padding:10px 14px;color:#A69B8A;border-bottom:1px solid #333">${k}</td><td style="padding:10px 14px;color:#F3EEE5;border-bottom:1px solid #333">${esc(v)}</td></tr>` : "";
  const html = `<div style="font-family:Georgia,serif;background:#1C1C1C;padding:40px;border-radius:16px;max-width:640px;margin:auto">
    <h2 style="color:#D6C6A8;margin:0 0 6px">New booking — NUVIQ AI Studio</h2>
    <p style="color:#A69B8A;margin:0 0 24px">A client booked a call from the website.</p>
    <table style="width:100%;border-collapse:collapse;font-family:Arial,sans-serif;font-size:15px">
    ${row("Name", b.name)}${row("Email", b.email)}${row("Brand", b.brand)}${row("WhatsApp", b.whatsapp)}
    ${row("Service / plan", b.plan || b.service)}${row("Booked date", b.bookedDate)}${row("Booked time", b.bookedTime)}
    ${row("Timezone", b.timezone)}${row("Description", b.project)}</table></div>`;
  const sent = await sendEmail("info.nuviqaistudio@gmail.com", `New booking: ${b.brand || b.name || "NUVIQ client"}${b.bookedDate ? ` — ${b.bookedDate} ${b.bookedTime || ""}` : ""}`, html);
  return NextResponse.json({ ok: sent }, { status: sent ? 200 : 502 });
}
