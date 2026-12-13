import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "The hardest day on a Tizi n’Test gravel crossing";
const description = "Look beyond the 85 km stage to understand how the five days build towards Taroudant.";
const topic = "Gravel";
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
      <img src={photo("/cycling-trips/trip/tizi-ntest-gravel-crossing-5-day/", "view7.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>The opening pair</h2>
          <p>Agafay to Amizmiz covers 65 km and gains 750 m. The following day across Kik is 23 km shorter yet adds another 100 m of climbing compared with the opener. That shift is easy to miss when you skim the distances over breakfast.</p>
          <h2>The climb before the pass</h2>
          <p>The approach past Tinmel packs 1,000 m of ascent into 45 km. Divide the total climbing by the distance and you get about 22 m of ascent for each kilometre ridden. This describes how concentrated the work is across the day. Individual ramps can be much steeper.</p>
          <h2>The long road south</h2>
          <p>The 85 km crossing towards Taroudant gains 550 m. Here the challenge shifts to time in the saddle after three consecutive riding days. Save time for the view across the southern slopes. The short final circuit by the ramparts gives you a chance to look around town before departure.</p>
          <RouteNotes slugs={["tizi-ntest-gravel-crossing-5-day", "tizi-ntest-road-climb-1-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/gravel-bikepacking-luggage/">What to carry on a Moroccan gravel crossing ↗</a></p>
          <p><a href="/journal/gravel-pistes-morocco/">How to read a Moroccan gravel route ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/tizi-ntest-gravel-stages/");
