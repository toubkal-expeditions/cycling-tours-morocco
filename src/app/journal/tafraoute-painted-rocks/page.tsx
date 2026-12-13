import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "A slow morning at the Painted Rocks";
const description = "Take a closer look at the short granite-country ride outside Tafraoute.";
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
      <img src={photo("/cycling-trips/trip/tafraoute-painted-rocks-1-day/", "view4.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>A landscape that changes with the light</h2>
          <p>The first surprise around Tafraoute is how many colours the bare rock already contains. A rounded boulder can be pink along one edge and grey in its own shadow. The painted formations make a striking contrast, but leave a little time to look at the unpainted hills behind them.</p>
          <h2>A short loop with room to stop</h2>
          <p>The day circuit covers 22 km with 220 m of ascent. For photographers that modest distance is part of the appeal. Pick one formation and look at it from a different angle on the return. A bicycle in the foreground gives a sense of scale that can be difficult to capture among the boulders.</p>
          <h2>Where to ride next</h2>
          <p>The longer Anti-Atlas journey adds the Ameln Valley and Aït Mansour. If the open ground around the Painted Rocks makes you curious about the villages beneath the cliffs, spend the next day exploring the valley before heading into the gorge.</p>
          <RouteNotes slugs={["tafraoute-painted-rocks-1-day", "anti-atlas-from-tafraoute-to-ait-mansour-7-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/ait-mansour-gorge/">From Tafraoute to the palms of Aït Mansour ↗</a></p>
          <p><a href="/journal/atlas-to-sahara-by-bike/">What riding from the Atlas to the Sahara involves ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/tafraoute-painted-rocks/");
