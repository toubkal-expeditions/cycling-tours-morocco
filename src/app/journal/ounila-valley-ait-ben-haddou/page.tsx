import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "The Ounila Valley on the way to Aït Ben Haddou";
const description = "Follow the changing colours of earth and architecture between Telouet and the ksar.";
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
      <img src={photo("/cycling-trips/trip/grand-atlas-traverse-to-ait-ben-haddou-8-day/", "atlas.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>Leaving Telouet</h2>
          <p>Watch the slopes as the valley opens. The earth changes colour from one fold to the next, and walls built from local material can be surprisingly difficult to distinguish from the hillside. Windows, rooflines and the shadows beneath them are often the first details to give a settlement away.</p>
          <h2>Why the approach deserves a day</h2>
          <p>The Grand Atlas itinerary gives the Ounila Valley its own stage between Telouet and Aït Ben Haddou. This leaves a different impression from arriving directly at the famous viewpoint. By the time you reach the ksar, you have already seen how fields, water and buildings fit together upstream.</p>
          <h2>Exploring the ksar on foot</h2>
          <p>A ksar is a fortified settlement. Leave enough time to put the bikes away and explore its lanes on foot. Ask which entrances are open to visitors and which lead to private spaces. For photographs, compare the view from the opposite bank with the close detail of the walls inside.</p>
          <RouteNotes slugs={["grand-atlas-traverse-to-ait-ben-haddou-8-day", "around-toubkal-by-road-bike-6-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/four-days-on-the-atlantic/">Four days on the Atlantic ↗</a></p>
          <p><a href="/journal/tafraoute-painted-rocks/">A slow morning at the Painted Rocks ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/ounila-valley-ait-ben-haddou/");
