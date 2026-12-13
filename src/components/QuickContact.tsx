"use client";
import { useState, useEffect } from "react";
import { company } from "@/data/contact";
import s from "./QuickContact.module.css";

export default function QuickContact(){
  const [above,setAbove]=useState(false);
  useEffect(()=>{
    const check=()=>setAbove(window.scrollY>420);
    check();
    window.addEventListener("scroll",check,{passive:true});
    return ()=>window.removeEventListener("scroll",check);
  },[]);
  function top(){
    window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
    document.querySelector<HTMLElement>("header a")?.focus({preventScroll:true});
  }
  return <div className={s.tools}>
    {above&&<button type="button" onClick={top} aria-label="Back to top" title="Back to top">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 21V4M4 12l8-8 8 8"/></svg>
    </button>}
    <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp">
      <svg aria-hidden="true" viewBox="0 0 32 32" width="30" height="30" fill="none">
        <path d="M5 22a13 13 0 1 1 5 5L3 29Z" stroke="white" strokeWidth="2.3" strokeLinejoin="round"/>
        <path fill="white" d="M11 8q-3 1-3 5c1 5 6 10 12 11q4 0 5-4l-5-3-2 2q-4-1-6-5l2-2-2-4Z"/>
      </svg>
    </a>
  </div>
}
