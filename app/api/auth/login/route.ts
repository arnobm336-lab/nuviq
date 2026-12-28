import {NextResponse} from "next/server";
import {store,verifyPassword,createSession,publicUser,rateLimited,recordFail} from "@/lib/auth";
export async function POST(req:Request){
 const b=await req.json().catch(()=>({}));const email=String(b.email||"").toLowerCase();
 const generic=NextResponse.json({error:"Invalid email or password."},{status:401});
 if(rateLimited(email))return NextResponse.json({error:"Too many attempts. Please try again later."},{status:429});
 const u=store.users.get(email);
 if(!u||typeof b.password!=="string"||!verifyPassword(b.password,u.passwordHash)){recordFail(email);return generic}
 await createSession(u.id);return NextResponse.json({user:publicUser(u)});
}
