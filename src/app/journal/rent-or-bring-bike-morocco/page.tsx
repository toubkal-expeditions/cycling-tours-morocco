import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "Hire a bike or bring your own?";
const description = "Compare the fit, travel costs and time involved in each option for a Moroccan riding holiday.";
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
      <img src={photo("/cycling-trips/trip/marrakech-and-atlas-road-cycling-3-day/", "view5.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>Compare the whole journey</h2>
          <p>Add the return transport charge, the cost of a box or case and any larger vehicle needed for the airport pickup. Ask where an empty case will stay if the ride finishes in another town. For a short break those details can outweigh the benefit of a familiar bike.</p>
          <h2>Send measurements that mean something</h2>
          <p>Frame labels vary between manufacturers. Share your height, your usual model and size, and the distance from the centre of the crank to the top of your saddle. A photograph of the riding position can help explain whether you prefer an upright fit or a longer reach. Confirm the actual bike offered for your dates.</p>
          <h2>Consider the first morning</h2>
          <p>A rider spending a week on technical trails may value familiar brakes and suspension. On a three-day road break, a well-matched hire bike can leave more time for riding. Either way, keep a short adjustment window before the first long climb and agree where the bike will be returned.</p>
          <RouteNotes slugs={["marrakech-and-atlas-road-cycling-3-day", "atlas-enduro-week-7-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/choosing-between-gravel-and-mtb/">Gravel or MTB in Morocco? ↗</a></p>
          <p><a href="/journal/packing-for-atlas-cycling/">What to pack for an Atlas cycling trip ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/rent-or-bring-bike-morocco/");
