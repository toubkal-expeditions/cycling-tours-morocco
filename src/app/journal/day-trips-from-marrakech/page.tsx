import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "One free day in Marrakech";
const description = "Choose a cycling day by the time you have, the terrain you enjoy and where you want to finish.";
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
      <img src={photo("/cycling-trips/trip/agafay-and-lake-lalla-takerkoust-by-e-bike-1-day/", "view7.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>Count the hours away from your riad</h2>
          <p>Write down the time you need to be back, then work backwards through the return drive, bike handover, lunch and riding time. A ride advertised as a morning on the bike can occupy much of the day if it starts high in the Atlas. Confirm the pickup square if your accommodation sits inside a pedestrian lane.</p>
          <h2>For a short introduction to the foothills</h2>
          <p>Asni offers a compact ride among cultivated fields. The 18 km orchard circuit leaves room for a tea stop and for a less experienced rider to settle in. For a more open landscape, consider Agafay. Its pale ridges come with short steep dips, so ask about the ground as well as the distance.</p>
          <h2>For a full mountain day</h2>
          <p>Start in Imlil if a pass is the reason you brought your cycling shoes. The crossing towards Asni uses two different valleys, which means the vehicle meeting you at the finish matters as much as the one taking you to the start. Leave a generous gap before an evening reservation.</p>
          <RouteNotes slugs={["agafay-and-lake-lalla-takerkoust-by-e-bike-1-day", "asni-family-valley-ride-1-day", "imlil-and-tizi-ntamatert-1-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/guided-or-independent-cycling/">Guided or independent cycling in Morocco? ↗</a></p>
          <p><a href="/journal/morocco-cycling-difficulty/">How hard is a Moroccan cycling holiday? ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/day-trips-from-marrakech/");
