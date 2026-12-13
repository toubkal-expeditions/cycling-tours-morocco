import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "What to pack for an Atlas cycling trip";
const description = "Separate what travels on the bike from what can wait at the guesthouse.";
const topic = "Gear";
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
      <img src={photo("/cycling-trips/trip/toubkal-trails-via-imlil-and-azzaden-3-day/", "ride3.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>Pack for the descent first</h2>
          <p>A layer that feels unnecessary outside a sunny guesthouse can be the first thing you reach for at the pass. Put a wind layer where you can reach it without emptying the bag. Carry glasses, gloves and the clothing you expect to need between luggage stops. Leave a dry change of clothes for the evening.</p>
          <h2>Check what fits your own bike</h2>
          <p>An unusual derailleur hanger or a specific brake pad can be harder to match than an ordinary inner tube. Make a list of the parts specific to your setup and compare it with the spares your group carries. If you rent, confirm the pedal system before packing cycling shoes.</p>
          <h2>Try the bag on a local climb</h2>
          <p>Load the bag exactly as you plan to ride and take it over rough ground. Listen for movement, check that you can reach both bottles and see whether the saddle bag gets in the way when you move back. A ten-minute test close to home makes it easy to change the arrangement.</p>
          <RouteNotes slugs={["toubkal-trails-via-imlil-and-azzaden-3-day", "high-atlas-singletrack-5-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/rent-or-bring-bike-morocco/">Hire a bike or bring your own? ↗</a></p>
          <p><a href="/journal/choosing-between-gravel-and-mtb/">Gravel or MTB in Morocco? ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/packing-for-atlas-cycling/");
