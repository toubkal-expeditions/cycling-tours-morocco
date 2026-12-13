import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "Casablanca to Safi by road bike";
const description = "A coastal journey in four chapters, from the waterfront at El Jadida to the cliffs above Safi.";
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
      <img src={photo("/cycling-trips/trip/casablanca-to-safi-by-road-bike-4-day/", "view8.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>Make room for El Jadida</h2>
          <p>The first stage brings you to a waterfront with the old Portuguese city close by. Finish early enough to put the bikes away and walk along the fortifications. Seeing the harbour from above gives you a different perspective on the coast you have just followed.</p>
          <h2>A quieter stretch at Oualidia</h2>
          <p>The lagoon creates a sheltered landscape between stretches of open Atlantic. Leave space in the day to sit by the water and watch the shoreline change with the tide. When comparing itineraries, ask how much of this stage follows the sea and where the road turns inland.</p>
          <h2>Cliffs and a final morning</h2>
          <p>The road towards Safi brings more exposed ground. Wind can change the time needed for the last stretch, so check the planned finish before arranging dinner. A short final spin leaves time to pack the bikes. Confirm daily distances for your dates if you are coordinating a club group.</p>
          <RouteNotes slugs={["casablanca-to-safi-by-road-bike-4-day", "essaouira-argan-forest-and-atlantic-coast-4-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/imperial-cities-by-bike/">Cycling to Rabat, Meknes and Fes ↗</a></p>
          <p><a href="/journal/marrakech-road-cycling-weekend/">Three road rides from Marrakech ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/atlantic-road-casablanca-safi/");
