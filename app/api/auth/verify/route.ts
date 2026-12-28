import {NextResponse} from "next/server";import {store,useToken} from "@/lib/auth";
export async function POST(req:Request){
 const b=await req.json().catch(()=>({}));const uid=useToken(String(b.token||""),"verify");
 if(!uid)return NextResponse.json({error:"This verification link is invalid or expired."},{status:400});
 const u=[...store.users.values()].find(x=>x.id===uid);if(u)u.emailVerified=true;
 return NextResponse.json({ok:true});
}
