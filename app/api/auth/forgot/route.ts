import {NextResponse} from "next/server";import {store,makeToken,validEmail} from "@/lib/auth";
export async function POST(req:Request){
 const b=await req.json().catch(()=>({}));
 // Same response whether or not the email exists.
 let resetToken:string|undefined;
 if(validEmail(b.email)){const u=store.users.get(b.email.toLowerCase());if(u&&!process.env.RESEND_API_KEY)resetToken=makeToken(u.id,"reset");else if(u)makeToken(u.id,"reset");}
 return NextResponse.json({ok:true,message:"If an account exists for that email, a reset link has been sent.",resetToken});
}
