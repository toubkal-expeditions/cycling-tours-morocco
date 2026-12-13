import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "Cycling to Rabat, Meknes and Fes";
const description = "Balance time on the road with the places you want to explore once the bikes are parked.";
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
      <img src={photo("/cycling-trips/trip/imperial-cities-road-cycling-4-day/", "view8.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>Choose one stop to linger over</h2>
          <p>A point-to-point ride through several cities is easier to plan when everyone names one place they would like to explore slowly. A waterfront evening in Rabat and a morning in the lanes of Fes suit different schedules. Put those moments on the itinerary before adding extra kilometres.</p>
          <h2>The rural link to Meknes</h2>
          <p>The farmland between cities is a substantial part of the experience. A road that appears to be a simple connection on the map can become the day when the group rides together longest. Ask where the riding starts outside busy streets and how the final approach to the hotel works.</p>
          <h2>Allow time at Volubilis</h2>
          <p>The stage towards Fes includes Volubilis. A visit on foot takes time for parking bikes, changing shoes and exploring the site. Confirm whether admission and a visit are included or whether the route simply passes nearby. Keep the final morning in Fes flexible for the medina.</p>
          <RouteNotes slugs={["imperial-cities-road-cycling-4-day", "casablanca-to-safi-by-road-bike-4-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/marrakech-road-cycling-weekend/">Three road rides from Marrakech ↗</a></p>
          <p><a href="/journal/road-cycling-dades-gorge/">Beyond the hairpins of the Dadès Gorge ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/imperial-cities-by-bike/");
