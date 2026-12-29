"use client";
import Link from "next/link";
import LogoMark from "./LogoMark";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { RATES, useCurrency, CurrencyCode } from "./Currency";
import { DASHBOARD_ROUTES } from "@/lib/dashboard-routes";

const LINKS = [["Work", "/work"], ["Services", "/services"], ["Pricing", "/pricing"], ["Studio", "/studio"], ["Concepts", "/concepts"]];

export default function Navbar() {
  const pathname = usePathname();
  const { currency, setCurrency } = useCurrency();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [curOpen, setCurOpen] = useState(false);
  const [mode, setMode] = useState("light");
  const [user, setUser] = useState<any>(null);
  const [userOpen, setUserOpen] = useState(false);
  const userRef = useRef<HTMLDivElement>(null);
  useEffect(() => { fetch("/api/auth/me").then(r => r.json()).then(j => setUser(j.user)).catch(() => { }); }, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setUserOpen(false); };
    const onClick = (e: MouseEvent) => { if (userRef.current && !userRef.current.contains(e.target as Node)) setUserOpen(false); };
    addEventListener("keydown", onKey); addEventListener("mousedown", onClick);
    return () => { removeEventListener("keydown", onKey); removeEventListener("mousedown", onClick); };
  }, []);
  const signOut = async () => { await fetch("/api/auth/logout", { method: "POST" }); setUser(null); setUserOpen(false); window.location.href = "/"; };
  useEffect(() => {
    const m = localStorage.getItem("nuviq-mode") || "light"; // light first, per Saf
    setMode(m); document.documentElement.dataset.mode = m;
    document.documentElement.dataset.theme = "taupe"; // dark = champagne/charcoal (Press Play)
  }, []);
  const toggleMode = () => {
    const m = mode === "light" ? "dark" : "light";
    setMode(m); localStorage.setItem("nuviq-mode", m); document.documentElement.dataset.mode = m;
  };
  const lastY = useRef(0);
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const [beam, setBeam] = useState({ x: 0, y: 0, len: 0, angle: 0, on: false });
  const hoveredRef = useRef<HTMLAnchorElement | null>(null);
  const computeBeam = (target: HTMLAnchorElement) => {
    const header = headerRef.current, logo = logoRef.current;
    if (!header || !logo) return;
    const h = header.getBoundingClientRect(), l = logo.getBoundingClientRect(), t = target.getBoundingClientRect();
    const capsule = header.classList.contains("nav-scrolled");
    const fx = capsule ? 0.30 : 0.46, fy = capsule ? 0.28 : 0.20; // beam origin: capsule vs normal navbar
    const ox = l.left - h.left + l.width * fx, oy = l.top - h.top + l.height * fy; // logo lamp light
    const tx = t.left - h.left + t.width / 2, ty = t.top - h.top + t.height / 2;
    setBeam({ x: ox, y: oy, len: Math.hypot(tx - ox, ty - oy), angle: Math.atan2(ty - oy, tx - ox) * 180 / Math.PI, on: true });
  };
  const aimBeam = (e: React.MouseEvent<HTMLAnchorElement>) => {
    hoveredRef.current = e.currentTarget;
    computeBeam(e.currentTarget);
  };
  // Keep the beam glued to the hovered link every frame, so it follows
  // smoothly through capsule<->normal morphs, scrolling and page changes.
  useEffect(() => {
    if (!beam.on) return;
    let raf = 0;
    const loop = () => {
      const target = hoveredRef.current;
      if (target && target.isConnected) computeBeam(target);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [beam.on]);

  useEffect(() => {
    const onScroll = () => {
      const y = scrollY;
      setScrolled(y > 90); // default nav at top, pill only once scrolling down
      setHidden(false);
      lastY.current = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setMenu(false); setCurOpen(false); }, [pathname]);
  useEffect(() => { // beam coordinates go stale on resize — hide until next hover
    const off = () => setBeam(b => ({ ...b, on: false }));
    addEventListener("resize", off);
    return () => removeEventListener("resize", off);
  }, []);

  return (
    <>
      <header ref={headerRef} className={`nav ${scrolled ? "nav-scrolled" : ""} ${hidden && !menu ? "nav-hidden" : ""}`}>
        <Link ref={logoRef} href="/" className="nav-logo" aria-label="NUVIQ home">
          <LogoMark width={150} />
        </Link>
        <span className={`nav-beam ${beam.on ? "on" : ""}`} style={{ left: beam.x, top: beam.y, width: beam.len, transform: `rotate(${beam.angle}deg)` }} aria-hidden="true" />
        <nav className="nav-links" onMouseLeave={() => { hoveredRef.current = null; setBeam(b => ({ ...b, on: false })); }}>
          {LINKS.map(([label, href]) => (
            <Link key={href} href={href} onMouseEnter={aimBeam} className={pathname === href ? "active" : ""}><span>{label}</span></Link>
          ))}
        </nav>
        <div className="nav-actions">
          <button className={`mode-toggle ${mode}`} onClick={toggleMode} aria-label="Toggle dark mode" title={mode === "light" ? "Switch to dark mode" : "Switch to light mode"}>
            <span className="mode-knob">{mode === "light" ? "☾" : "☀"}</span>
            <span className="mode-label">{mode === "light" ? "Dark" : "Light"}</span>
          </button>
          <div className="currency">
            <button className="currency-btn" onClick={() => setCurOpen(!curOpen)} aria-haspopup="listbox" aria-expanded={curOpen}>
              {RATES[currency].label} <i className={curOpen ? "chev up" : "chev"}></i>
            </button>
            <div className={`currency-menu ${curOpen ? "open" : ""}`} role="listbox">
              {(Object.keys(RATES) as CurrencyCode[]).map((c) => (
                <button key={c} role="option" aria-selected={c === currency}
                  className={c === currency ? "selected" : ""}
                  onClick={() => { setCurrency(c); setCurOpen(false); }}>
                  {RATES[c].label}{c === currency && <span>●</span>}
                </button>
              ))}
              <p>Prices update instantly, site-wide.</p>
            </div>
          </div>
          {user ? (
            <div className="nav-user" ref={userRef}>
              <button className="nav-avatar" aria-haspopup="menu" aria-expanded={userOpen} aria-label="Account menu" onClick={() => setUserOpen(!userOpen)}>
                {user.avatarUrl ? <img src={user.avatarUrl} alt="" /> : <span>{(user.name || user.email || "U").trim()[0].toUpperCase()}</span>}
              </button>
              <div className={`nav-user-menu ${userOpen ? "open" : ""}`} role="menu">
                <div className="nav-user-head"><b>{user.name}</b><span>{user.email}</span></div>
                {DASHBOARD_ROUTES.map(r => <Link key={r.href} href={r.href} role="menuitem" onClick={() => setUserOpen(false)}>{r.label}</Link>)}
                <hr />
                <button role="menuitem" onClick={signOut}>Sign out</button>
              </div>
            </div>
          ) : <Link href="/login" className="btn btn-ghost nav-login">Login</Link>}
          <Link href="/contact" className="btn btn-gold nav-cta">Book a call ↗</Link>
          <button className={`burger ${menu ? "open" : ""}`} onClick={() => setMenu(!menu)} aria-label="Menu"><span /><span /></button>
        </div>
      </header>
      <div className={`mobile-menu ${menu ? "open" : ""}`}>
        <button className={`mode-toggle menu-mode-toggle ${mode}`} onClick={toggleMode} aria-label="Toggle dark mode">
          <span className="mode-knob">{mode === "light" ? "☾" : "☀"}</span>
          <span className="mode-label">{mode === "light" ? "Dark" : "Light"}</span>
        </button>
        {LINKS.map(([label, href], i) => (
          <Link key={href} href={href} style={{ transitionDelay: `${i * 60}ms` }}>{label}<span>↗</span></Link>
        ))}
        <Link href="/contact" className="btn btn-gold">Book a call ↗</Link>
      </div>
    </>
  );
}
