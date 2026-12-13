import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "Pacing the road climb to Tizi n’Test";
const description = "Plan a 95 km Atlas road day around the approach, the high point and the return.";
const topic = "Road cycling";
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
      <img src={photo("/cycling-trips/trip/tizi-ntest-road-climb-1-day/", "view5.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>Read the whole profile</h2>
          <p>The road itinerary lists 1,850 m of climbing across 95 km. Dividing those figures gives a measure of work over the whole ride, including descents. It cannot tell you the gradient of the steepest uphill kilometre. Ask for the longest uninterrupted climb before choosing your gearing.</p>
          <h2>Make the approach count</h2>
          <p>The stretch around Tinmel gives you a landmark to break up the morning. Compare your effort here with the first hour of a long club ride at home. A group that likes riding together can pick a visible meeting place before the climbing speeds begin to diverge.</p>
          <h2>Two ways across the pass</h2>
          <p>The gravel itinerary reaches the same landmark over several days and continues towards Taroudant. Its crossing day begins after a substantial approach the previous afternoon. Compare starting points before wondering why two itineraries carrying the same pass name have such different ascent figures.</p>
          <RouteNotes slugs={["tizi-ntest-road-climb-1-day", "tizi-ntest-gravel-crossing-5-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/atlantic-road-casablanca-safi/">Casablanca to Safi by road bike ↗</a></p>
          <p><a href="/journal/imperial-cities-by-bike/">Cycling to Rabat, Meknes and Fes ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/road-bike-tizi-ntest/");
