import {photo} from "@/data/photos";
import s from "../journal.module.css";
import RouteNotes from "../RouteNotes";
const title = "Agafay or Toubkal for a first e-bike ride?";
const description = "Choose between an open desert landscape and a sustained climb through the Atlas foothills.";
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
      <img src={photo("/cycling-trips/trip/agafay-and-lake-lalla-takerkoust-by-e-bike-1-day/", "view7.webp")} alt=""/>
      <div><div className="tag">Journal · {topic}</div><h1>{title}</h1><p>{description}</p></div>
    </div>
    <section>
      <a className={s.back} href="/journal/">← All journal articles</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
      <article className={s.story}>
          <h2>The appeal of Agafay</h2>
          <p>You can see the line of a track far ahead as it follows a pale ridge. Then the track drops from sight and reappears on the other side of a dip. For a first experience of assistance, those repeated changes of gradient give you plenty of chances to compare support settings.</p>
          <h2>The appeal of Toubkal</h2>
          <p>In the foothills, the reward comes from gaining height steadily. Look back after several bends and a whole group of village roofs comes into view. Riders who enjoy settling into a rhythm may prefer this kind of climbing, even though the total elevation gain is higher.</p>
          <h2>Decide by the descent</h2>
          <p>Ask about the width of the track and how loose the corners are. A confident road cyclist trying an electric mountain bike for the first time may prefer a broad return road. A regular trail rider might welcome a more varied descent. Tell the guide which of those descriptions fits you before choosing.</p>
          <RouteNotes slugs={["agafay-and-lake-lalla-takerkoust-by-e-bike-1-day", "toubkal-e-mtb-from-marrakech-1-day"]}/>
          <h2>Further reading</h2>
          <p><a href="/journal/ebike-holiday-mixed-abilities/">An Atlas holiday for riders of different speeds ↗</a></p>
          <p><a href="/journal/e-mtb-range-atlas/">How far can an E-MTB go in the Atlas? ↗</a></p>
      </article>
    </section>
  </>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/agafay-or-toubkal-ebike/");
