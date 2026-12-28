import {NextResponse} from "next/server";import {currentUser,publicUser,store,verifyPassword,hashPassword,clearSession} from "@/lib/auth";
export const dynamic="force-dynamic";
export async function PATCH(req:Request){
 const u=await currentUser();if(!u)return NextResponse.json({error:"Unauthorized"},{status:401});
 const b=await req.json().catch(()=>({}));
 if(b.name!==undefined){if(typeof b.name!=="string"||b.name.trim().length<2)return NextResponse.json({error:"Name is too short."},{status:400});u.name=b.name.trim()}
 if(b.avatarUrl===null)u.avatarUrl=null;
 if(b.newPassword!==undefined){
   if(!verifyPassword(String(b.currentPassword||""),u.passwordHash))return NextResponse.json({error:"Current password is incorrect."},{status:400});
   if(typeof b.newPassword!=="string"||b.newPassword.length<8)return NextResponse.json({error:"New password must be at least 8 characters."},{status:400});
   u.passwordHash=hashPassword(b.newPassword);
 }
 return NextResponse.json({user:publicUser(u)});
}
export async function POST(req:Request){ // avatar upload
 const u=await currentUser();if(!u)return NextResponse.json({error:"Unauthorized"},{status:401});
 const form=await req.formData().catch(()=>null);const file=form?.get("avatar") as File|null;
 if(!file)return NextResponse.json({error:"No file provided."},{status:400});
 if(!["image/jpeg","image/png","image/webp"].includes(file.type))return NextResponse.json({error:"Only JPG, PNG or WebP images are allowed."},{status:400});
 if(file.size>2*1024*1024)return NextResponse.json({error:"Image must be 2 MB or smaller."},{status:400});
 // Production: upload to Vercel Blob and store URL. Demo: data URL in memory.
 const buf=Buffer.from(await file.arrayBuffer());
 u.avatarUrl=`data:${file.type};base64,${buf.toString("base64")}`;
 return NextResponse.json({user:publicUser(u)});
}
export async function DELETE(){
 const u=await currentUser();if(!u)return NextResponse.json({error:"Unauthorized"},{status:401});
 store.users.delete(u.email);await clearSession();return NextResponse.json({ok:true});
}
