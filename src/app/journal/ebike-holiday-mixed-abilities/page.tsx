import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "An Atlas holiday for riders of different speeds";
const description = "How to plan four days together when some riders climb faster than others.";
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
      <img src={photo("/cycling-trips/trip/atlas-e-bike-journey-4-day/", "view6.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>Agree on the part you want to share</h2>
          <p>For some couples the point is riding side by side through the villages. Others are happy climbing separately if everyone meets at the pass. Decide which stretches matter before choosing a route. Electric assistance can narrow a gap uphill, while confidence on rough descents can still differ widely.</p>
          <h2>Use the first stage as a rehearsal</h2>
          <p>On the ascent from Asni towards Imlil, compare comfortable speeds and see where conversation becomes difficult. Choose a landmark for the next pause. Let the last arrival decide when to leave so the rider who worked hardest also gets a real break.</p>
          <h2>Review the next day over dinner</h2>
          <p>The four-day journey moves from mountain climbs to the Kik Plateau and Agafay. A rider who found the long ascent difficult may enjoy shorter rises. Discuss the next surface, check charging arrangements and agree on a shared finish rather than using the fastest rider’s time as the target.</p>
          <RouteNotes slugs={["atlas-e-bike-journey-4-day", "toubkal-e-mtb-from-marrakech-1-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/e-mtb-range-atlas/">How far can an E-MTB go in the Atlas? ↗</a></p>
          <p><a href="/journal/agafay-or-toubkal-ebike/">Agafay or Toubkal for a first e-bike ride? ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/ebike-holiday-mixed-abilities/");
