"use client";import {useState} from "react";
export default function ProfileForm({user}:{user:any}){
 const [name,setName]=useState(user.name);const [msg,setMsg]=useState("");
 const [cur,setCur]=useState("");const [next,setNext]=useState("");
 async function call(url:string,opts:any){const r=await fetch(url,opts);const j=await r.json().catch(()=>({}));
   setMsg(r.ok?"Saved.":(j.error||"Something went wrong."));return r.ok}
 return <div className="dash-profile">
  <div className="dash-empty">
   <span className="nav-avatar dash-avatar-lg">{user.avatarUrl?<img src={user.avatarUrl} alt=""/>:<span>{(user.name||"U")[0].toUpperCase()}</span>}</span>
   <p>{user.email} · {user.role}{user.emailVerified?" · verified":" · not verified"}</p>
   <label className="btn btn-ghost">Upload photo<input type="file" accept="image/jpeg,image/png,image/webp" hidden
     onChange={async e=>{const f=e.target.files?.[0];if(!f)return;
       if(f.size>2*1024*1024){setMsg("Image must be 2 MB or smaller.");return}
       const fd=new FormData();fd.set("avatar",f);
       if(await call("/api/profile",{method:"POST",body:fd}))location.reload()}}/></label>
   <button className="btn btn-ghost" onClick={async()=>{if(await call("/api/profile",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({avatarUrl:null})}))location.reload()}}>Remove photo</button>
  </div>
  <form className="dash-form" onSubmit={async e=>{e.preventDefault();await call("/api/profile",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({name})})}}>
   <label>Full name<input value={name} onChange={e=>setName(e.target.value)} required/></label>
   <button className="btn btn-gold">Save name</button></form>
  <form className="dash-form" onSubmit={async e=>{e.preventDefault();await call("/api/profile",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({currentPassword:cur,newPassword:next})})}}>
   <label>Current password<input type="password" value={cur} onChange={e=>setCur(e.target.value)} required/></label>
   <label>New password<input type="password" value={next} onChange={e=>setNext(e.target.value)} required minLength={8}/></label>
   <button className="btn btn-gold">Change password</button></form>
  {msg&&<p className="auth-msg">{msg}</p>}
  <div className="dash-danger"><h3>Delete account</h3><p>This permanently deletes your account.</p>
   <button className="btn btn-ghost" onClick={async()=>{if(confirm("Delete your account permanently?")){await fetch("/api/profile",{method:"DELETE"});window.location.href="/"}}}>Delete account</button></div>
 </div>;
}
