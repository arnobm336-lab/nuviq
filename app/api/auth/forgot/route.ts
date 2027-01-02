import {NextResponse} from "next/server";import {store,makeToken,validEmail} from "@/lib/auth";
export async function POST(req:Request){
 const b=await req.json().catch(()=>({}));
 // Same response whether or not the email exists.
 let resetToken:string|undefined;
 if(validEmail(b.email)){const u=[...store.users.values()].find(x=>x.email===b.email.toLowerCase());if(u){const t=makeToken(u.id,"reset");if(process.env.NODE_ENV!=="production")resetToken=t;}}
 return NextResponse.json({ok:true,message:"If an account exists for that email, a reset link has been sent.",resetToken});
}
