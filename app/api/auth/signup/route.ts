import {NextResponse} from "next/server";import crypto from "crypto";
import {store,hashPassword,createSession,publicUser,validEmail,makeToken} from "@/lib/auth";
import {sendEmail} from "@/lib/email";
export async function POST(req:Request){
 const b=await req.json().catch(()=>({}));
 if(!b.name||typeof b.name!=="string"||b.name.trim().length<2||!validEmail(b.email)||typeof b.password!=="string"||!(b.password.length>=8&&/[A-Z]/.test(b.password)&&/[a-z]/.test(b.password)&&/[0-9]/.test(b.password)&&/[^A-Za-z0-9]/.test(b.password)))
  return NextResponse.json({error:"Please provide a name, a valid email and a password with at least 8 characters, uppercase, lowercase, a number and a symbol."},{status:400});
 const email=b.email.toLowerCase();
 if(store.users.has(email))return NextResponse.json({error:"Unable to create account with those details."},{status:409});
 const user={id:crypto.randomUUID(),name:b.name.trim(),email,passwordHash:hashPassword(b.password),role:"USER" as const,emailVerified:false,avatarUrl:null,createdAt:Date.now()};
 store.users.set(email,user);
 const verifyToken=makeToken(user.id,"verify");
 const site=process.env.NEXT_PUBLIC_SITE_URL||"https://nuviqaistudio.com";
 const sent=await sendEmail(email,"Verify your NUVIQ AI Studio account",`<h2>Welcome to NUVIQ AI Studio</h2><p>Please verify your email:</p><p><a href="${site}/verify-email?token=${verifyToken}">Verify my email</a></p><p>This link expires in 1 hour.</p>`);
 await createSession(user.id);
 return NextResponse.json({user:publicUser(user),verifyToken:sent?undefined:verifyToken,emailSent:sent});
}
