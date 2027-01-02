import {NextResponse} from "next/server";import {currentUser,store} from "@/lib/auth";
export const dynamic="force-dynamic";
export async function GET(){const u=await currentUser();if(!u)return NextResponse.json({error:"Unauthorized"},{status:401});
 return NextResponse.json({items:(store.data["quotations"]||[]).filter((x:any)=>x.userId===u.id)})}
export async function POST(req:Request){const u=await currentUser();if(!u)return NextResponse.json({error:"Unauthorized"},{status:401});
 const b=await req.json().catch(()=>({}));const {id:_id,userId:_uid,...safe}=b;const item={...safe,id:Date.now().toString(),userId:u.id,createdAt:new Date().toISOString()};
 (store.data["quotations"]=store.data["quotations"]||[]).push(item);return NextResponse.json({item})}
