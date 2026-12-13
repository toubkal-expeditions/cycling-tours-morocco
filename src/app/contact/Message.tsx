"use client";

import s from "./contact.module.css";

function choice(label: string, options: string[]) {
  return (
    <label>
      {label}
      <select name={label} defaultValue="">
        <option value="">Choose an option</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}


import {useState} from "react";

export default function Message(){

 const [status,set]=useState("");
 const busy=status==="Sending…";

 return (
 <form
   method="post"
   className={s.form}
   onSubmit={async e=>{

   e.preventDefault();

   if(busy)return;

   const form=e.currentTarget;

   set("Sending…");

   try{

     const res=await fetch("/api/contact/",{
       method:"POST",
       headers:{"Content-Type":"application/json"},
       body:JSON.stringify(
         Object.fromEntries(new FormData(form))
       )
     });

     if(res.status===503){
       set("Email service is not configured.");
       return;
     }

     if(!res.ok||!(await res.json()).ok){
       throw Error();
     }

     form.reset();

     set("Thank you. Your enquiry was sent successfully.");

   }catch{

     set("Sending failed. Please email info@cycling-tours-morocco.com.");

   }

 }}>

 <h2>Your trip enquiry</h2>

 <p>Tell us about your cycling trip in Morocco.</p>

 <input hidden name="Website" autoComplete="off"/>

<fieldset>
        <legend>01　Your details</legend>
        <div className={s.fields}>
          <label>
            Full name *
            <input
              required
              pattern=".*\S.*"
              name="Name"
              autoComplete="name"
              maxLength={80}
            />
          </label>
          <label>
            Email *
            <input
              required type="email"
              name="Email"
              autoComplete="email"
              maxLength={100}
            />
          </label>
          <label>
            Phone or WhatsApp
            <input
              type="tel"
              name="Phone"
              autoComplete="tel"
              placeholder="+212 …"
              maxLength={30}
            />
          </label>
          <label>
            Country
            <input name="Country" autoComplete="country-name" maxLength={60} />
          </label>
        </div>
      </fieldset>
      <fieldset>
        <legend>02　Your ride</legend>
        <div className={s.fields}>
          {choice("Enquiry", [
            "Tour availability",
            "Private trip",
            "Tailor-made trip",
            "Bike rental",
            "Existing booking",
            "General question",
          ])}
          {choice("Cycling style", [
            "MTB",
            "E-MTB",
            "Gravel",
            "Road cycling",
            "Enduro",
            "Mixed styles",
            "Help me choose",
          ])}
          {choice("Destination", [
            "Atlas Mountains",
            "Imlil",
            "Toubkal",
            "Agafay",
            "Marrakech",
            "Essaouira",
            "Atlantic Coast",
            "Anti Atlas",
            "Desert",
            "Multiple regions",
            "Open to suggestions",
          ])}
          {choice("Riding level", [
            "Beginner",
            "Intermediate",
            "Advanced",
            "Expert",
            "Mixed group",
          ])}
          <label>
            Preferred start
            <input type="date" name="Start date" />
          </label>
          <label>
            Number of days
            <input type="number" min="1" name="Days" placeholder="e.g. 5" />
          </label>
          <label>
            Number of riders
            <input type="number" min="1" name="Riders" placeholder="e.g. 2" />
          </label>
          {choice("Bike rental", [
            "Rent bikes",
            "Bring our own",
            "Some rentals",
            "Need advice",
          ])}
        </div>
      </fieldset>
      <label>
        Your message
        <textarea
          name="Message"
          maxLength={700}
          rows={4}
          placeholder="Tell us the tour name, flexible dates, budget or any questions."
        />
      </label>
      

 <div className={s.actions}>

   <button
     type="submit"
     disabled={busy}
     style={{
       width:"100%",
       background:"#123c30",
       color:"#ffffff",
       padding:"18px 24px",
       borderRadius:"8px",
       fontSize:"17px",
       fontWeight:700,
       cursor:busy?"wait":"pointer"
     }}
   >
     {busy?"Sending…":"Send"}
   </button>

 </div>

 <p role="status" aria-live="polite">
   {status}
 </p>

 </form>
 );
}
