import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "What makes the Azzaden crossing technical?";
const description = "A closer look at the approach to Tizi n’Mzik and the trail on the far side.";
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
      <img src={photo("/cycling-trips/trip/tizi-nmzik-and-azzaden-enduro-1-day/", "ride0.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>A village across the ridge</h2>
          <p>From the Imlil side of the mountains, the neighbouring valley is hidden by a steep shoulder. Reaching the saddle changes the view in a moment. Terraced slopes appear below and sections of the path vanish behind folds of rock. The trail follows the terrain closely, which makes the descent hard to judge from a profile.</p>
          <h2>Time off the bike</h2>
          <p>Some approaches require walking with the bike. Find out whether that means pushing up a broad incline or carrying over steps. A few minutes of each feel quite different, particularly in stiff cycling shoes or with a heavy electric bike.</p>
          <h2>One day or three</h2>
          <p>The enduro day concentrates the crossing into a single outing. The longer Toubkal itinerary puts Mzik between a forest day and the Nfiss Valley. If you are still getting used to rocky trails, that first day gives you and your guide a chance to discuss the ground before the pass.</p>
          <RouteNotes slugs={["tizi-nmzik-and-azzaden-enduro-1-day", "toubkal-trails-via-imlil-and-azzaden-3-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/middle-atlas-cedar-forest-cycling/">Five days among the Middle Atlas cedars ↗</a></p>
          <p><a href="/journal/kik-plateau-ride/">Why the Kik Plateau feels hillier than it looks ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/azzaden-mountain-bike-crossing/");
