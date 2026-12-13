import {tours} from "./data/tours";
import type {Metadata} from "next";
import {photo} from "./data/photos";
export const origin=new URL(process.env.SITE_URL || "https://cycling-tours-morocco.com").origin;
const titles:Record<string,string>={
 "/":"Cycling Tours Morocco | Guided MTB, E-Bike, Gravel & Road Tours",
 "/cycling-trips/mtb/":"Mountain Bike Tours in Morocco | Atlas Trails & Singletrack",
 "/cycling-trips/e-mtb/":"E-MTB Tours in Morocco | Electric Mountain Bike Holidays",
 "/cycling-trips/gravel/":"Gravel Cycling Tours in Morocco | Atlas & Desert Routes",
 "/cycling-trips/road-cycling/":"Road Cycling Tours in Morocco | Atlas Passes & Atlantic Coast"
};
export function withCyclingSEO(data:{title:string;description:string},route:string):Metadata{
 const oldTitle=titles[route] || (route.startsWith("/destinations/") && route!=="/destinations/" ?
 data.title.split(" |")[0]+" Cycling Tours | Morocco by Bike" : data.title);
 
const url=origin+route
const t=tours.find(x=>route==="/cycling-trips/trip/"+x.slug+"/")

const title=t
 ? t.name+" | "+t.stages.length+
 (t.stages.length===1?" day":" days")+
 (/Morocco/i.test(t.name)?"":" in Morocco")
 : oldTitle

const description=t
 ? t.description+" "+t.type+" · "+t.level+
 (t.km?" · "+t.km+" km":"")
 : data.description

 const image=new URL(photo(route,"atlas.webp"),origin).href;
 return {...data,title,alternates:{canonical:url},
 openGraph:{type:route.startsWith("/journal/")&&route!=="/journal/"?"article":"website",
 title,description,url,siteName:"Cycling Tours Morocco",images:[image]},
 twitter:{card:"summary_large_image",title,description,images:[image]}};
}