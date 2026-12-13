import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "Five days among the Middle Atlas cedars";
const description = "See how lakes, woodland and springs shape a mountain bike journey from Ifrane.";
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
      <img src={photo("/cycling-trips/trip/middle-atlas-cedar-forests-5-day/", "ride3.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>The first change of scenery</h2>
          <p>The approach through Ifrane introduces a different Morocco from the bare slopes above the High Atlas villages. In woodland the view often reaches only as far as the next bend. A clearing suddenly reveals a lake or a line of hills, and the scale of the plateau becomes easier to read.</p>
          <h2>A day under the cedars</h2>
          <p>Near Azrou the pleasure is in the details. Notice the change in the trail surface where the tree cover thickens, the light between the trunks and the way sound carries through a clearing. If wildlife appears, give it room and keep food packed away.</p>
          <h2>From lakes to springs</h2>
          <p>The later stages take in Aguelmame Azigza and Oum Er-Rbia. Look at the whole five-day distance when comparing this ride with High Atlas singletrack. The woodland journey covers 40 km more, even though it gains less height. It rewards riders who enjoy longer stretches of continuous pedalling.</p>
          <RouteNotes slugs={["middle-atlas-cedar-forests-5-day", "high-atlas-singletrack-5-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/kik-plateau-ride/">Why the Kik Plateau feels hillier than it looks ↗</a></p>
          <p><a href="/journal/a-day-above-imlil/">A day above Imlil ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/middle-atlas-cedar-forest-cycling/");
