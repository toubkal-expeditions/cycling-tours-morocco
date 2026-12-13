import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "Reading the terraces of Aït Bouguemez";
const description = "Take a closer look at the cultivated valley at the centre of a six-day Atlas ride.";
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
      <img src={photo("/cycling-trips/trip/ait-bouguemez-happy-valley-6-day/", "atlas.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>Look across the valley first</h2>
          <p>From a high approach, the boundaries between fields form a pattern that changes with the slope. The broadest plots lie close to the valley floor. Higher up, smaller terraces follow the contour of the land. Pick out a line of trees and see whether you can trace it down towards the water.</p>
          <h2>A village at cycling speed</h2>
          <p>A lane that appears wide on the approach may narrow quickly between walls. Slow down where paths meet and leave space for people leading animals. If you stop to photograph the fields, choose a public viewpoint and keep the track clear for people who use it every day.</p>
          <h2>Beyond the cultivated ground</h2>
          <p>The itinerary continues towards Aït Bouli and Zaouiat Ahansal before Cathedral Rock and Bin el Ouidane. This sequence gives the journey its contrast. If your main interest is the cultivated valley, ask how much time is available there before the group moves on to the next landscape.</p>
          <RouteNotes slugs={["ait-bouguemez-happy-valley-6-day", "toubkal-trails-via-imlil-and-azzaden-3-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/ounila-valley-ait-ben-haddou/">The Ounila Valley on the way to Aït Ben Haddou ↗</a></p>
          <p><a href="/journal/four-days-on-the-atlantic/">Four days on the Atlantic ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/ait-bouguemez-cycling/");
