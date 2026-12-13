
let minute=0;
let count=0;

export async function POST(req:Request){

 const fail=(status:number)=>
   Response.json({ok:false},{status});

 if(req.headers.get("content-type")!=="application/json")
   return fail(415);

 const size=Number(req.headers.get("content-length"));

 if(!size||size>16000)return fail(413);

 const d=await req.json().catch(()=>null);

 if(
   !d||
   d.Website||
   typeof d.Name!=="string"||
   !d.Name.trim()||
   typeof d.Email!=="string"||
   !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(d.Email)
 ){
   return fail(400);
 }

 const key=process.env.RESEND_API_KEY;

 if(!key)return fail(503);

 const now=Math.floor(Date.now()/60000);

 if(now!==minute){
   minute=now;
   count=0;
 }

 if(++count>20)return fail(429);

 const text=Object.entries(d)
   .filter(([,v])=>v)
   .map(([k,v])=>k+": "+v)
   .join("\n");

 try{

   const r=await fetch("https://api.resend.com/emails",{
     method:"POST",
     signal:AbortSignal.timeout(12000),

     headers:{
       Authorization:"Bearer "+key,
       "Content-Type":"application/json"
     },

     body:JSON.stringify({

       from:process.env.BOOKING_EMAIL_FROM||
         "Cycling Tours Morocco <website@cycling-tours-morocco.com>",

       to:["info@cycling-tours-morocco.com"],

       reply_to:d.Email,

       subject:"New cycling enquiry",

       text
     })
   });

   if(r.ok&&(await r.json()).id){
     return Response.json({ok:true});
   }

 }catch{}

 return fail(502);
}
