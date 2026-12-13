import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "A family ride among the orchards of Asni";
const description = "Build a day around the least experienced rider, with a short loop and time to explore.";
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
      <img src={photo("/cycling-trips/trip/asni-family-valley-ride-1-day/", "view6.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>Begin with a familiar distance</h2>
          <p>The Asni family circuit covers 18 km with about 200 m of climbing. Compare that with a ride your family already enjoys. A child who loves an hour on a smooth riverside path may find stones, slopes and frequent starts more demanding than the distance suggests.</p>
          <h2>Make the stops part of the ride</h2>
          <p>Look for the small channels bringing water to the orchards. Invite younger riders to spot where a channel splits or disappears beneath a path. This gives the next pause a purpose and a chance to look around without adding a separate sightseeing excursion. Keep to public paths and leave gates and irrigation channels as you find them.</p>
          <h2>Arrange a shorter option</h2>
          <p>Ask where you can turn back together if the group wants a shorter day. Before reserving bikes, share each rider’s height and check the available sizes and minimum ages. The Kik Plateau is an appealing next step for experienced families, but its 750 metres of ascent make it a considerable jump from Asni.</p>
          <RouteNotes slugs={["asni-family-valley-ride-1-day", "kik-plateau-to-ouirgane-1-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/best-time-to-cycle-morocco/">When to cycle in Morocco ↗</a></p>
          <p><a href="/journal/day-trips-from-marrakech/">One free day in Marrakech ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/family-cycling-asni/");
