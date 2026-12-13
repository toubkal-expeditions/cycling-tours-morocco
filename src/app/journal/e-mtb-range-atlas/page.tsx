import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "How far can an E-MTB go in the Atlas?";
const description = "Two Moroccan rides cover 35 km each. The difference in climbing changes the battery conversation.";
const topic = "E-MTB";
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
      <img src={photo("/cycling-trips/trip/agafay-and-lake-lalla-takerkoust-by-e-bike-1-day/", "view7.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>The same distance with 250 extra metres</h2>
          <p>The Agafay circuit gains around 450 m. The Toubkal foothills ride gains 700 m over the same distance. On the second outing the motor helps lift rider and bike through considerably more height. A range figure from a flat ride at home tells you little about the energy needed for either route.</p>
          <h2>Look at where the climbs fall</h2>
          <p>An opening climb followed by a long descent uses assistance differently from an afternoon of repeated short ramps. Ask for the profile and mark the last significant rise. On a rolling route it is easy to overlook the climb back out of the final dry channel.</p>
          <h2>Plan a battery check with the group</h2>
          <p>Agree on a place to compare remaining charge before the route divides. Riders on identical bikes can use different amounts of energy because of assistance choices, load and riding style. Ask what shorter return is available and confirm charging arrangements before a multi-day trip.</p>
          <RouteNotes slugs={["agafay-and-lake-lalla-takerkoust-by-e-bike-1-day", "toubkal-e-mtb-from-marrakech-1-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/agafay-or-toubkal-ebike/">Agafay or Toubkal for a first e-bike ride? ↗</a></p>
          <p><a href="/journal/ebike-holiday-mixed-abilities/">An Atlas holiday for riders of different speeds ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/e-mtb-range-atlas/");
