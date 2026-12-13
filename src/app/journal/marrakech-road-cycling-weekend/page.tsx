import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "Three road rides from Marrakech";
const description = "Build a short training break around Asni, Ourika and the mountain road to Oukaïmeden.";
const topic = "Road cycling";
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
      <img src={photo("/cycling-trips/trip/marrakech-and-atlas-road-cycling-3-day/", "view5.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>First day towards Asni</h2>
          <p>The Tahanaout to Asni stretch gives a group arriving from different places a chance to find a comfortable pace together. Use the first climb to see how widely the group spreads and agree on a place to meet before the next one.</p>
          <h2>An orchard day in Ourika</h2>
          <p>The valley road follows cultivated land towards steeper slopes. A village stop works well here, especially if you want a lighter middle day. Ask how far up the valley the route continues and where it turns back. A destination name alone leaves considerable room for variation.</p>
          <h2>The Oukaïmeden finish</h2>
          <p>The mountain road gives the final day a different character. If the strongest climb of the break matters most to you, leave enough time after it for the descent, bike return and packing. Confirm stage lengths before booking a flight on the final evening.</p>
          <RouteNotes slugs={["marrakech-and-atlas-road-cycling-3-day", "around-toubkal-by-road-bike-6-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/road-cycling-dades-gorge/">Beyond the hairpins of the Dadès Gorge ↗</a></p>
          <p><a href="/journal/road-bike-tizi-ntest/">Pacing the road climb to Tizi n’Test ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/marrakech-road-cycling-weekend/");
