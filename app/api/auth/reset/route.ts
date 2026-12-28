import {NextResponse} from "next/server";import {store,useToken,hashPassword} from "@/lib/auth";
export async function POST(req:Request){
 const b=await req.json().catch(()=>({}));
 if(typeof b.password!=="string"||b.password.length<8)return NextResponse.json({error:"Password must be at least 8 characters."},{status:400});
 const uid=useToken(String(b.token||""),"reset");if(!uid)return NextResponse.json({error:"This reset link is invalid or expired."},{status:400});
 const u=[...store.users.values()].find(x=>x.id===uid);if(!u)return NextResponse.json({error:"This reset link is invalid or expired."},{status:400});
 u.passwordHash=hashPassword(b.password);return NextResponse.json({ok:true});
}
