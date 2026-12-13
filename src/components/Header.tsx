"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import s from "./Header.module.css";

const menus = [
  {
    label: "Cycling Trips", path: "/cycling-trips/", caption: "Choose your riding style",
    image: "/images/ride3.webp", action: "All cycling trips",
    items: [
      ["MTB", "mtb", "Mountain trails and singletrack"],
      ["E-MTB", "e-mtb", "Electric mountain biking"],
      ["Gravel", "gravel", "Pistes and quiet backroads"],
      ["Road cycling", "road-cycling", "Passes and coastal roads"],
    ],
  },
  {
    label: "Destinations", path: "/destinations/", caption: "Explore Morocco",
    image: "/images/atlas.webp", action: "All destinations",
    items: [
      ["Atlas Mountains", "atlas-mountains"], ["Imlil", "imlil"], ["Toubkal", "toubkal"],
      ["Agafay", "agafay"], ["Marrakech", "marrakech"], ["Essaouira", "essaouira"],
      ["Atlantic Coast", "atlantic-coast"], ["Anti Atlas", "anti-atlas"], ["Desert", "desert"],
    ],
  },
];

function Arrow() {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 19 19 5M6 5h13v13"/></svg>;
}

export default function Header() {
  const path = (usePathname() || "/").replace(/\/*$/, "/");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  function close() { setActive(-1); setOpen(false); }
  useEffect(() => { close(); }, [path]);
  useEffect(() => {
    const outside = (e: Event) => { if (!bar.current?.contains(e.target as Node)) close(); };
    const media = window.matchMedia("(max-width: 1150px)");
    media.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      media.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  useEffect(() => {
    function escape(e: KeyboardEvent) {
      if(e.key!=="Escape") return;
      hovered.current=-1;
      if(active>=0){triggers.current[active]?.focus(); setActive(-1);}
      else if(open){toggle.current?.focus(); close();}
    }
    document.addEventListener("keydown",escape);
    return ()=>document.removeEventListener("keydown",escape);
  },[active,open]);
  const hovered = useRef(-1);
  function link(label: string, href: string) {
    return <a className={s.link} href={href} onFocus={()=>setActive(-1)}
      aria-current={path===href?"page":undefined}
      data-current={href==="/"?path==="/":path.startsWith(href)}>{label}</a>;
  }
  return <header className={s.bar} ref={bar} onClick={e=>{if((e.target as Element).closest("a")) close();}}>
    <a className={s.brand} href="/" onFocus={close}>
      <img src="/morocco.svg" width="202" height="56" alt="Cycling Tours Morocco"/>
    </a>
    <button className={s.toggle} type="button" ref={toggle} aria-controls="site-navigation"
      aria-label={open?"Close menu":"Open menu"} aria-expanded={open}
      onClick={()=>{setOpen(!open);setActive(-1);}}>
      <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d={open?"M5 5L19 19M19 5L5 19":"M2 6H22M2 12H22M2 18H16"}/>
      </svg>
    </button>
    <nav className={s.nav} data-open={open} aria-label="Main" id="site-navigation">
      {link("Home","/")}
      {menus.map((m,i)=><div className={s.group} key={m.path}
        onPointerEnter={e=>{if(e.pointerType==="mouse"&&!window.matchMedia("(max-width: 1150px)").matches && active!==i){hovered.current=i;setActive(i);}}}
        onPointerLeave={e=>{if(e.pointerType==="mouse"&&!open&&!e.currentTarget.contains(document.activeElement))setActive(-1);}}
        onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)&&active===i)setActive(-1);}}>
        <a href={m.path} className={s.link} data-current={path.startsWith(m.path)||active===i}
          aria-current={path===m.path?"page":undefined}>{m.label}</a>
        <button className={s.chevron} ref={el=>{triggers.current[i]=el;}}
          aria-label={"Toggle "+m.label} aria-expanded={active===i} aria-controls={"panel-"+i}
          onClick={e=>{setActive(active===i && !(e.detail && hovered.current===i && !open)?-1:i);hovered.current=-1;}}>
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="m3 6 5 5 5-5"/></svg>
        </button>
        <div id={"panel-"+i} className={s.panel} hidden={active!==i}>
          <div>
            <div className={s.label}>{m.caption}</div>
            <div className={i?s.places:s.rides}>
              {m.items.map(([name,slug,description])=>{
                const href=m.path+slug+"/";
                return <a key={slug} href={href} aria-current={path===href?"page":undefined}>
                  {name}{description&&<small>{description}</small>}
                </a>;
              })}
            </div>
          </div>
          <a className={s.feature} href={m.path}>
            <img src={m.image} alt=""/><span>{m.action}<Arrow/></span>
          </a>
        </div>
      </div>)}
      {link("Tailor-made","/tailor-made/")}
      {link("About Us","/about-us/")}
      {link("Journal","/journal/")}
      {link("Contact","/contact/")}
    </nav>
    <a href="/plan-your-trip/" className={s.plan} onFocus={close}>Plan Your Trip <Arrow/></a>
  </header>;
}
