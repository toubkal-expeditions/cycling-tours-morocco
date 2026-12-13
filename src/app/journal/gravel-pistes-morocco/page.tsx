import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "How to read a Moroccan gravel route";
const description = "Three questions that reveal more about a piste than the percentage of unpaved road.";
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
          <h2>How continuous is the rough ground?</h2>
          <p>A route with twenty kilometres of dirt could have a firm track running through the whole valley. It could also have ten separate detours across rough streambeds. Ask where the longest unbroken section starts and ends. That tells you whether the day will feel like a long cruise or repeated changes of pace.</p>
          <h2>What happens after the pass?</h2>
          <p>A loose climb might cost you a few minutes of walking. The same ground descending for several kilometres can dominate the afternoon. Ask for a description of the far side, especially on an itinerary that connects two valleys. A photo of the summit alone rarely helps with bike choice.</p>
          <h2>When did someone last ride it?</h2>
          <p>Rain, grading and farm traffic can change a track between seasons. Ask for a recent description of the section that matters most to you. If the surface has changed, a short paved connection may preserve the rest of the day without losing the village you hoped to visit.</p>
          <RouteNotes slugs={["tizi-ntest-gravel-crossing-5-day", "kik-plateau-to-ouirgane-1-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/tizi-ntest-gravel-stages/">The hardest day on a Tizi n’Test gravel crossing ↗</a></p>
          <p><a href="/journal/gravel-bikepacking-luggage/">What to carry on a Moroccan gravel crossing ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/gravel-pistes-morocco/");
