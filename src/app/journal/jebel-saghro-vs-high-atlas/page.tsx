import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "Jebel Saghro or the High Atlas?";
const description = "Compare two mountain landscapes by the way a riding day unfolds.";
const topic = "Places";
const originalMetadata = {
  title: title + " | Cycling Tours Morocco",
  description,
  openGraph: {type:"article", title, description},
  icons:{icon:"/logo.svg"}
};
const schema = {
  "@context":"https://schema.org", "@type":"BlogPosting", headline:title,
  description, articleSection:topic, inLanguage:"en",
  publisher:{"@type":"Organization", name:"Cycling Tours Morocco"}
};
export default function Page(){
  return <>
    <div className="hero inner">
      <img src={photo("/cycling-trips/trip/jebel-saghro-and-dades-gorge-8-day/", "view3.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>The rhythm of a High Atlas valley</h2>
          <p>Around Imlil you can often see where a path leads by following the edges of cultivated terraces. There is a natural rhythm to the day as the track passes houses, rises above the fields and drops into a neighbouring settlement. Narrow corners and stone steps tend to break up the descent.</p>
          <h2>The long view in Saghro</h2>
          <p>On the crossing south of the Dadès Valley, dark volcanic formations stand out against wide expanses of lighter ground. A landmark can stay in sight for a surprisingly long time. The challenge is sustaining attention over rough track while the view changes slowly.</p>
          <h2>Choose the kind of remoteness you enjoy</h2>
          <p>Some riders like a tight path above a village where every corner asks a question. Others prefer the scale of a long crossing between settlements. Ask about distances between regrouping places and how much time the group spends away from a surfaced road. Those answers reveal more than a scenery photograph.</p>
          <RouteNotes slugs={["jebel-saghro-and-dades-gorge-8-day", "high-atlas-singletrack-5-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/ait-bouguemez-cycling/">Reading the terraces of Aït Bouguemez ↗</a></p>
          <p><a href="/journal/ounila-valley-ait-ben-haddou/">The Ounila Valley on the way to Aït Ben Haddou ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/jebel-saghro-vs-high-atlas/");
