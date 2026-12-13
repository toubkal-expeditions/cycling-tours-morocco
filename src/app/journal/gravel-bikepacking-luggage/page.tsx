import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "What to carry on a Moroccan gravel crossing";
const description = "Plan luggage around the stretches where your bike and your overnight bag travel separately.";
const topic = "Gravel";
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
      <img src={photo("/cycling-trips/trip/tizi-ntest-gravel-crossing-5-day/", "view7.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>Draw a line at the next meeting point</h2>
          <p>Imagine leaving Amizmiz in the morning and seeing your overnight luggage again in Ouirgane. Lay out everything you would want between those points. Now ask where the support vehicle, if included, can actually reach the track. A lunchtime meeting can make a difference to what you carry.</p>
          <h2>Give each pocket a job</h2>
          <p>Keep items you use repeatedly in the same place every day. A small top tube bag works for a snack and a folded route note. A frame bag can take denser items, provided it leaves space to remove the bottles. Pack evening clothes separately so a search for a layer never empties the whole bag.</p>
          <h2>Test the roughest combination</h2>
          <p>Try the loaded setup with both bottles full and your jacket packed. A bag that sits quietly on smooth tarmac can rub a tyre or rattle on broken ground. Listen for movement and adjust the straps before the first stage. Check again after the first hour on dirt.</p>
          <RouteNotes slugs={["tizi-ntest-gravel-crossing-5-day", "atlas-e-bike-journey-4-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/gravel-pistes-morocco/">How to read a Moroccan gravel route ↗</a></p>
          <p><a href="/journal/tizi-ntest-gravel-stages/">The hardest day on a Tizi n’Test gravel crossing ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/gravel-bikepacking-luggage/");
