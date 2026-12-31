import {NextResponse} from "next/server";import crypto from "crypto";
import {store,hashPassword,createSession,publicUser,validEmail,makeToken} from "@/lib/auth";
export async function POST(req:Request){
 const b=await req.json().catch(()=>({}));
 if(!b.name||typeof b.name!=="string"||b.name.trim().length<2||!validEmail(b.email)||typeof b.password!=="string"||!(b.password.length>=8&&/[A-Z]/.test(b.password)&&/[a-z]/.test(b.password)&&/[0-9]/.test(b.password)&&/[^A-Za-z0-9]/.test(b.password)))
  return NextResponse.json({error:"Please provide a name, a valid email and a password with at least 8 characters, uppercase, lowercase, a number and a symbol."},{status:400});
 const email=b.email.toLowerCase();
 if(store.users.has(email))return NextResponse.json({error:"Unable to create account with those details."},{status:409});
 const user={id:crypto.randomUUID(),name:b.name.trim(),email,passwordHash:hashPassword(b.password),role:"USER" as const,emailVerified:false,avatarUrl:null,createdAt:Date.now()};
 store.users.set(email,user);
 const verifyToken=makeToken(user.id,"verify"); // TODO: email via Resend; returned only in demo mode
 await createSession(user.id);
 return NextResponse.json({user:publicUser(user),verifyToken:process.env.RESEND_API_KEY?undefined:verifyToken});
}
