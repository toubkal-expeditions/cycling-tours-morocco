import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "What riding from the Atlas to the Sahara involves";
const description = "Follow a ten-day journey from Imlil through the Ounila Valley to Erg Chebbi.";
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
      <img src={photo("/cycling-trips/trip/atlas-to-sahara-expedition-10-day/", "view2.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>Read the itinerary in landscapes</h2>
          <p>The first mountain stage is about gaining height above cultivated valleys. Beyond the Atlas, the Ounila Valley and Fint oasis bring a different pattern of settlement. Earthen walls and palm groves appear close to the water, separated by long stretches of open ground. Looking for those changes gives each day a focus beyond distance.</p>
          <h2>The rocky middle of the journey</h2>
          <p>The stages around Ikniouen and Tazazert are the ones to examine closely if you picture a desert holiday as gentle tracks across sand. Broken rock and pass crossings can demand more attention than the flatter approaches farther east. Ask how much of each connection is ridden and where transfers begin.</p>
          <h2>The last evening at Erg Chebbi</h2>
          <p>The dunes are a destination in their own right. Deep sand is difficult to cover on a conventional mountain bike, so leave time to explore on foot. When comparing the ten-day expedition with the shorter Saghro journey, decide whether that final evening among the dunes matters more to you than another mountain crossing.</p>
          <RouteNotes slugs={["atlas-to-sahara-expedition-10-day", "jebel-saghro-and-dades-gorge-8-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/jebel-saghro-vs-high-atlas/">Jebel Saghro or the High Atlas? ↗</a></p>
          <p><a href="/journal/ait-bouguemez-cycling/">Reading the terraces of Aït Bouguemez ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/atlas-to-sahara-by-bike/");
