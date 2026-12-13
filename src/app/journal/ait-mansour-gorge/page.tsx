import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "From Tafraoute to the palms of Aït Mansour";
const description = "See how water changes the landscape on an Anti-Atlas cycling journey.";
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
      <img src={photo("/cycling-trips/trip/anti-atlas-from-tafraoute-to-ait-mansour-7-day/", "view4.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>Above the gorge</h2>
          <p>The hills outside Tafraoute offer long views across pale stone. From a distance, the narrow strip of cultivation below can be easy to miss. Look for the way the green follows each bend in the gorge and disappears abruptly where the rock closes in.</p>
          <h2>At valley level</h2>
          <p>Below the cliffs, the scale of the landscape changes. Individual garden walls, palm trunks and paths come into focus. The lane is a shared working space. Pause where there is room for people to pass, and ask before photographing someone tending a plot or standing by a doorway.</p>
          <h2>The return to Tafraoute</h2>
          <p>The week-long itinerary separates the gorge visit and the return to Tafraoute into successive stages. Ask where the overnight stop sits relative to the climb out. This is particularly useful for riders comparing a long single-day excursion with a slower journey through the mountains.</p>
          <RouteNotes slugs={["anti-atlas-from-tafraoute-to-ait-mansour-7-day", "tafraoute-painted-rocks-1-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/atlas-to-sahara-by-bike/">What riding from the Atlas to the Sahara involves ↗</a></p>
          <p><a href="/journal/jebel-saghro-vs-high-atlas/">Jebel Saghro or the High Atlas? ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/ait-mansour-gorge/");
