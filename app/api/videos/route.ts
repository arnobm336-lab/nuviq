import {NextResponse} from "next/server";
import {work} from "@/lib/data";
// Vimeo oEmbed, cached via fetch revalidate. Only the Vimeo ID is stored (lib/data.ts / DB Video.vimeoId).
export async function GET(){
 const videos=await Promise.all(work.map(async(w:any)=>{
   let title=w.title,thumbnail=w.poster;
   if(w.vimeoId){try{
     const r=await fetch(`https://vimeo.com/api/oembed.json?url=https://vimeo.com/${w.vimeoId}`,{next:{revalidate:86400}});
     if(r.ok){const j=await r.json();title=j.title||title;thumbnail=j.thumbnail_url||thumbnail}
   }catch{}}
   return {vimeoId:w.vimeoId||null,title,thumbnail,category:w.category,ratio:w.ratio||"16:9"};
 }));
 return NextResponse.json({videos});
}
