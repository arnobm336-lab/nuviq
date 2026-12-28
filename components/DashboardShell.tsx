"use client";
import Link from "next/link";import {usePathname,useRouter} from "next/navigation";
import {useEffect,useRef,useState} from "react";
import LogoMark from "./LogoMark";
import {DASHBOARD_ROUTES,QUICK_LINKS} from "@/lib/dashboard-routes";
export default function DashboardShell({user,children}:{user:any;children:React.ReactNode}){
 const pathname=usePathname();const router=useRouter();
 const [collapsed,setCollapsed]=useState(false);const [drawer,setDrawer]=useState(false);
 const [palette,setPalette]=useState(false);const [query,setQuery]=useState("");const [clock,setClock]=useState("");
 useEffect(()=>{const tick=()=>setClock(new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}));tick();const i=setInterval(tick,1000);return()=>clearInterval(i)},[]);
 useEffect(()=>{const onKey=(e:KeyboardEvent)=>{
   if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();setPalette(p=>!p)}
   if(e.key==="Escape")setPalette(false)};addEventListener("keydown",onKey);return()=>removeEventListener("keydown",onKey)},[]);
 const results=DASHBOARD_ROUTES.filter(r=>r.label.toLowerCase().includes(query.toLowerCase()));
 const signOut=async()=>{await fetch("/api/auth/logout",{method:"POST"});window.location.href="/"};
 return <div className={`dash ${collapsed?"dash-collapsed":""}`}>
  <aside className={`dash-side ${drawer?"open":""}`}>
   <div className="dash-logo"><Link href="/"><LogoMark width={130}/></Link>
    <button aria-label="Collapse sidebar" onClick={()=>setCollapsed(!collapsed)}>◧</button></div>
   <button className="dash-search" onClick={()=>setPalette(true)}>⌕ Search <kbd>⌘K</kbd></button>
   <p className="dash-sec">General</p>
   <nav>{DASHBOARD_ROUTES.map(r=><Link key={r.href} href={r.href} onClick={()=>setDrawer(false)}
     className={pathname===r.href?"dash-link active":"dash-link"}><i>{r.icon}</i>{r.label}</Link>)}</nav>
   <p className="dash-sec">Quick links</p>
   <nav>{QUICK_LINKS.map(l=>l.href.startsWith("http")
     ?<a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="dash-link">{l.label} ↗</a>
     :<Link key={l.label} href={l.href} className="dash-link">{l.label} ↗</Link>)}</nav>
   <button className="dash-link dash-signout" onClick={signOut}>Sign out</button>
  </aside>
  <div className="dash-main">
   <header className="dash-top">
    <button className="dash-burger" aria-label="Open menu" onClick={()=>setDrawer(!drawer)}>☰</button>
    <button className="dash-topsearch" onClick={()=>setPalette(true)}>⌕ Search…</button>
    <div className="dash-clock"><b>{clock}</b><span>Hope your day is going well</span></div>
    <button className="dash-bell" aria-label="Notifications">🔔</button>
    <div className="dash-user"><span className="nav-avatar">{user.avatarUrl?<img src={user.avatarUrl} alt=""/>:<span>{(user.name||"U")[0].toUpperCase()}</span>}</span><b>{user.name}</b></div>
   </header>
   <main className="dash-body">{children}</main>
  </div>
  {palette&&<div className="dash-palette-backdrop" onClick={()=>setPalette(false)}>
    <div className="dash-palette" role="dialog" aria-label="Command palette" onClick={e=>e.stopPropagation()}>
     <input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search dashboard…"
       onKeyDown={e=>{if(e.key==="Enter"&&results[0]){setPalette(false);router.push(results[0].href)}}}/>
     {results.map(r=><Link key={r.href} href={r.href} onClick={()=>setPalette(false)}>{r.icon} {r.label}</Link>)}
     {!results.length&&<p>No matches.</p>}
    </div></div>}
 </div>;
}
