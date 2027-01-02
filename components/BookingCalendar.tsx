"use client";
import { useMemo, useState } from "react";

const TIMES = ["11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","8:00 PM","9:00 PM","10:00 PM","11:00 PM","12:00 AM","1:00 AM"];
const ZONES = ["Asia/Dhaka (GMT+6)", "Asia/Kolkata (GMT+5:30)", "Asia/Dubai (GMT+4)", "Europe/London (GMT+0)", "America/New_York (GMT-5)"];

export default function BookingCalendar({ onConfirm }: { onConfirm: (date: string, time: string, zone: string) => void }) {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [zone, setZone] = useState(ZONES[0]);
  const days = useMemo(() => {
    const out: { value: string; label: string; dow: string }[] = [];
    const now = new Date();
    for (let i = 1; i <= 30; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      out.push({ value: d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
        label: String(d.getDate()), dow: d.toLocaleDateString("en-GB", { weekday: "short" }) });
    }
    return out;
  }, []);
  return (
    <div>
      <button type="button" className="btn btn-gold" style={{ justifyContent: "center", width: "100%" }}
        onClick={() => setOpen(!open)} aria-expanded={open}>Book a date 📅</button>
      {open && (
        <div className="card" style={{ marginTop: 16 }}>
          <span className="chip">Book a call</span>
          <h3>Call us. Describe your idea. No pressure.</h3>
          <p style={{ color: "var(--muted)" }}>Pick a date and time that suits you — we will come prepared with ideas and a fixed quote.</p>
          <label style={{ display: "block", margin: "18px 0" }}>Timezone
            <select value={zone} onChange={e => setZone(e.target.value)} style={{ width: "100%", marginTop: 8 }}>
              {ZONES.map(z => <option key={z}>{z}</option>)}
            </select></label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(58px,1fr))", gap: 8 }} role="group" aria-label="Choose a date">
            {days.map(d => (
              <button key={d.value} type="button" aria-pressed={date === d.value} onClick={() => setDate(d.value)}
                style={{ minHeight: 54, borderRadius: 12, cursor: "pointer", font: "inherit",
                  border: `1px solid ${date === d.value ? "var(--gold)" : "var(--line)"}`,
                  background: date === d.value ? "linear-gradient(90deg,#E9D8A6,#D4AF37)" : "transparent",
                  color: date === d.value ? "#1C1C1C" : "var(--ink)", fontWeight: 700 }}>
                {d.label}<br /><small>{d.dow}</small></button>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 18 }} role="group" aria-label="Choose a time">
            {TIMES.map(t => (
              <button key={t} type="button" aria-pressed={time === t} onClick={() => setTime(t)}
                style={{ minHeight: 44, padding: "10px 16px", borderRadius: 999, cursor: "pointer", font: "inherit", fontWeight: 700,
                  border: `1px solid ${time === t ? "var(--gold)" : "var(--line)"}`,
                  background: time === t ? "linear-gradient(90deg,#E9D8A6,#D4AF37)" : "transparent",
                  color: time === t ? "#1C1C1C" : "var(--ink)" }}>{t}</button>
            ))}
          </div>
          <button type="button" className="btn btn-gold" disabled={!date || !time}
            style={{ justifyContent: "center", width: "100%", marginTop: 20 }}
            onClick={() => { onConfirm(date, time, zone); setOpen(false); }}>
            Confirm {date && time ? `— ${date}, ${time}` : "date & time"}</button>
        </div>
      )}
    </div>
  );
}
