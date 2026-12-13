import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "Beyond the hairpins of the Dadès Gorge";
const description = "What the famous bends leave out of a 110 km road cycling day.";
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
      <img src={photo("/cycling-trips/trip/dades-gorge-road-ride-1-day/", "view5.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>The photograph and the ride</h2>
          <p>Seen from above, the Tissadrine bends look like a ribbon folded into a narrow gap. From the saddle you see one wall, one bend and a short section of road ahead. The photograph compresses the climb into a single view. The riding day stretches far beyond the frame.</p>
          <h2>Account for both approaches</h2>
          <p>The full road itinerary covers 110 km and gains about 1,600 m. Find out where the bends fall in the day and how far you still have to ride afterwards. A long approach can turn the viewpoint into a useful lunch stop, while an early climb leaves more time to explore the valley.</p>
          <h2>Compare your climbing days</h2>
          <p>Tizi n’Test gains another 250 m over a shorter distance. If you enjoy building a rhythm on a mountain road, that sustained effort may appeal. Choose Dadès if the changing perspective through a narrow gorge is what you want to remember.</p>
          <RouteNotes slugs={["dades-gorge-road-ride-1-day", "tizi-ntest-road-climb-1-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/road-bike-tizi-ntest/">Pacing the road climb to Tizi n’Test ↗</a></p>
          <p><a href="/journal/atlantic-road-casablanca-safi/">Casablanca to Safi by road bike ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/road-cycling-dades-gorge/");
