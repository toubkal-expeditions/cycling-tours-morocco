import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "How hard is a Moroccan cycling holiday?";
const description = "Read distance, climbing and technical difficulty together before choosing a route.";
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
      <img src={photo("/cycling-trips/trip/oukaimeden-to-ourika-1-day/", "view3.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>Compare two similar distances</h2>
          <p>The descent from Oukaïmeden towards Ourika covers 34 km with 350 m of ascent. The Azzaden enduro day is four kilometres shorter but gains 780 m. Looking only at the distance puts them in the wrong order for someone who finds climbing the hardest part of riding.</p>
          <h2>Include the downhill effort</h2>
          <p>A long stretch of loose rock demands concentration and repeated changes of position. Ask whether the hardest feature is a single awkward step you can walk or a continuous narrow descent. Riders who happily cover long distances on the road can find a much shorter technical stage tiring.</p>
          <h2>Describe a recent ride</h2>
          <p>Give your organiser an example from the last month. Include elapsed time, the longest climb, the surface and how you felt the following morning. If your example was a special effort you could only manage once, say so. That helps distinguish the right level for a day out from a pace you can repeat for a week.</p>
          <RouteNotes slugs={["oukaimeden-to-ourika-1-day", "tizi-nmzik-and-azzaden-enduro-1-day", "tizi-ntest-road-climb-1-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/family-cycling-asni/">A family ride among the orchards of Asni ↗</a></p>
          <p><a href="/journal/best-time-to-cycle-morocco/">When to cycle in Morocco ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/morocco-cycling-difficulty/");
