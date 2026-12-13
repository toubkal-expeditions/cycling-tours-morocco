"use client";
import {responsive} from "@/data/photos";
import {useState} from "react";
import s from "./journal.module.css";
type Card = {slug:string,title:string,topic:string,description:string,image:string,terms:string};
const clean=(v:string)=>v.normalize("NFD").replace(/[\u0300-\u036f’']/g,"").toLowerCase();
export default function Archive({items}:{items:Card[]}) {
  const [query,setQuery]=useState("");
  const [topic,setTopic]=useState("All");
  const topics=["All",...new Set(items.map(x=>x.topic))];
  const shown=items.filter(x=>(topic==="All"||topic===x.topic)&&clean(query.trim()).split(/\s+/).every(word=>clean([x.title,x.topic,x.description,x.terms].join(" ")).includes(word)));
  return <section>
    <div className="tag">Field notes</div>
    <h2>Explore the journal</h2>
    <div className={s.tools}>
      <input type="search" aria-label="Search the journal" placeholder="Search by place, bike or topic…" value={query} onChange={e=>setQuery(e.target.value)}/>
      {topics.map(t=><button key={t} aria-pressed={topic===t} onClick={()=>setTopic(t)}>{t}</button>)}
    </div>
    <p role="status">{shown.length} {shown.length===1?"article":"articles"}</p>
    {!shown.length&&<button className="btn" onClick={()=>{setTopic("All");setQuery("")}}>Clear filters</button>}
    <div className="grid">{shown.map(x=><a className="card" key={x.slug} href={"/journal/"+x.slug+"/"}>
      <img loading="lazy" {...responsive(x.image,"(max-width:740px) 95vw, 32vw")} alt=""/>
      <div className="pad"><small>{x.topic}</small><h3>{x.title}</h3><p>{x.description}</p><strong className={s.read}>Read article ↗</strong></div>
    </a>)}</div>
  </section>
}
