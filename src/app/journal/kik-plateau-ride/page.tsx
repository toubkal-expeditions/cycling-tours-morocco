import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "Why the Kik Plateau feels hillier than it looks";
const description = "Read the rolling terrain between the Atlas foothills and Ouirgane.";
const topic = "MTB";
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
      <img src={photo("/cycling-trips/trip/kik-plateau-to-ouirgane-1-day/", "atlas.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>What the skyline hides</h2>
          <p>Across the plateau, a distant ridge can appear level for kilometres. The track between you and that ridge has to cross the shallow valleys that drain it. Each dip is small enough to disappear in a wide photograph, yet the ride towards Ouirgane adds up to 750 m of climbing.</p>
          <h2>Where to spend your time</h2>
          <p>The open views are a good reason to stop before the descent begins. Look for the contrast between the water around Lalla Takerkoust and the cultivated slopes closer to Ouirgane. A pause here gives the group a shared view before everyone starts looking down at the track again.</p>
          <h2>Is it a good second ride?</h2>
          <p>Compare the plateau with the Asni orchard circuit. The distance roughly doubles while the climbing increases almost fourfold. Riders who finished Asni with plenty to spare can use that difference to decide whether they want the longer day or another valley loop.</p>
          <RouteNotes slugs={["kik-plateau-to-ouirgane-1-day", "asni-family-valley-ride-1-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/a-day-above-imlil/">A day above Imlil ↗</a></p>
          <p><a href="/journal/high-atlas-singletrack-or-enduro/">Singletrack or enduro in the High Atlas? ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/kik-plateau-ride/");
