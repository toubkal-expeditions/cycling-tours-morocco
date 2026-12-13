import Archive from "./Archive";
import stories from "./stories.json";
import styles from "./journal.module.css";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Morocco Cycling Journal | Bike Choices, Routes and Itineraries",
  description: "Explore Moroccan cycling routes, gear advice and trip planning guides for MTB, gravel, electric mountain bikes and road cycling from the Atlas to the Atlantic.",
  openGraph: {
    type: "website",
    title: "Morocco Cycling Journal | Bike Choices, Routes and Itineraries",
    description: "Explore Moroccan cycling routes, gear advice and trip planning guides for MTB, gravel, electric mountain bikes and road cycling from the Atlas to the Atlantic.",
  },
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img src={photo("/journal/", "/ride2.webp")} alt="" />
        <div>
          <div className="tag">Cycling Tours Morocco</div>
          <h1>Morocco Cycling Journal</h1>
          <p>Local riding guides, bike comparisons and day-by-day itineraries from the High Atlas to the Atlantic.</p>
        </div>
      </div>
      <Archive items={stories.map(({source,fallback,...story})=>({...story,image:photo(source,fallback)}))}/>
      <section className={styles.intro}>
        <div className="tag">Trip planning</div>
        <h2>How to read a Moroccan cycling itinerary</h2>
        <p>Put two 32 km days side by side. The crossing from Imlil to Asni climbs 650 m before the day is over. The last stage around Essaouira gains 550 m in the foothills. The numbers are close, yet an uneven descent through mountain villages and a rolling day near the coast ask different things of a rider.</p>
        <p>Start with the surface you enjoy most. The <a href="/cycling-trips/gravel/">gravel guide</a> covers the dirt roads that link villages. The <a href="/cycling-trips/mtb/">mountain biking guide</a> looks at the skills needed on narrower paths. For a group that climbs at different speeds, explore <a href="/cycling-trips/e-mtb/">electric mountain biking</a>. If long paved ascents are your favourite part of a ride, begin with <a href="/cycling-trips/road-cycling/">road cycling in Morocco</a>.</p>
        <p>Once you have a riding style in mind, compare the <a href="/destinations/">nine cycling destinations</a> by season and terrain. Check where the bike ride starts and finishes, how much of the day involves a transfer and which stage has the most climbing.</p>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/");
