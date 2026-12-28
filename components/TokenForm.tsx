"use client";import {useState} from "react";import Link from "next/link";import {useSearchParams} from "next/navigation";
export default function TokenForm({mode}:{mode:"forgot"|"reset"|"verify"}){
 const [msg,setMsg]=useState("");const token=useSearchParams().get("token")||"";
 const title=mode==="forgot"?"Forgot password.":mode==="reset"?"Reset password.":"Verify email.";
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();const fd=new FormData(e.currentTarget);setMsg("Please wait…");
  const url=mode==="forgot"?"/api/auth/forgot":mode==="reset"?"/api/auth/reset":"/api/auth/verify";
  const body=mode==="forgot"?{email:fd.get("email")}:mode==="reset"?{token:fd.get("token")||token,password:fd.get("password")}:{token:fd.get("token")||token};
  const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
  const j=await r.json().catch(()=>({}));
  setMsg(r.ok?(j.message||"Done. You can now log in.")+(j.resetToken?` Demo reset token: ${j.resetToken}`:""):(j.error||"Something went wrong."));
 }
 return <section className="auth-section"><div className="wrap"><div className="auth-card">
  <p className="eyebrow">NUVIQ AI Studio</p><h1>{title}</h1>
  <form onSubmit={submit}>
   {mode==="forgot"&&<input required name="email" type="email" placeholder="Email address" autoComplete="email"/>}
   {mode!=="forgot"&&<input required name="token" defaultValue={token} placeholder="Token from your email"/>}
   {mode==="reset"&&<input required name="password" type="password" placeholder="New password" minLength={8} autoComplete="new-password"/>}
   <button className="btn btn-gold auth-submit">{mode==="forgot"?"Send reset link":mode==="reset"?"Reset password":"Verify email"} ↗</button>
  </form>
  {msg&&<p className="auth-msg">{msg}</p>}
  <p className="auth-switch"><Link href="/login">Back to login</Link></p>
 </div></div></section>;
}
