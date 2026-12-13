import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "Guided or independent cycling in Morocco?";
const description = "Decide which parts of the journey you want to organise yourself, from finding a trail to moving your bags.";
const topic = "Planning";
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
      <img src={photo("/cycling-trips/trip/imlil-and-tizi-ntamatert-1-day/", "ride3.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>Think through one junction</h2>
          <p>A wide track reaches a village and forks. One branch descends to a courtyard, another skirts a field and a third climbs behind the houses. A line on a screen may tell you where an earlier rider passed. Local knowledge is useful for understanding which paths people currently use and where a group can pass without disturbing work.</p>
          <h2>Put a value on the logistics</h2>
          <p>For an independent loop from your hotel, the main tasks are choosing the line and bringing what you need. On a crossing that ends several valleys away, add bike transport, luggage, accommodation and a plan for a shortened stage. Compare those costs against an itemised guided quote for the same number of riders.</p>
          <h2>Ask what support means</h2>
          <p>A guide on a bike and a vehicle following a road play different roles. Ask where the vehicle can meet the trail, who handles luggage and whether a shorter option rejoins the group for lunch. Independent riders who enjoy navigation might still arrange a transfer for a single point-to-point day.</p>
          <RouteNotes slugs={["imlil-and-tizi-ntamatert-1-day", "grand-atlas-traverse-to-ait-ben-haddou-8-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/morocco-cycling-difficulty/">How hard is a Moroccan cycling holiday? ↗</a></p>
          <p><a href="/journal/family-cycling-asni/">A family ride among the orchards of Asni ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/guided-or-independent-cycling/");
