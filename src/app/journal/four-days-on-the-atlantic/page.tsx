import styles from "../journal.module.css";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Cycling Essaouira | 4-Day Atlantic Coast MTB Itinerary",
  description: "Explore a four-day mountain bike itinerary near Essaouira, from Diabat and Cap Sim to argan woodland, Sidi Kaouki and the foothills of Jbel Hadid.",
  openGraph: {
    type: "article",
    title: "Cycling Essaouira | 4-Day Atlantic Coast MTB Itinerary",
    description: "Explore a four-day mountain bike itinerary near Essaouira, from Diabat and Cap Sim to argan woodland, Sidi Kaouki and the foothills of Jbel Hadid.",
  },
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img
          src={photo("/journal/four-days-on-the-atlantic/", "/ride2.webp")}
          alt=""
        />
        <div>
          <div className="tag">Journal</div>
          <h1>Four days on the Atlantic</h1>
          <p>Four days, 135 km and 1,650 m of climbing around Essaouira, from the dunes of Cap Sim to the foothills of Jbel Hadid.</p>
        </div>
      </div>
      <section>
        <a className={styles.back} href="/journal/">← Morocco Cycling Journal</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BlogPosting", "headline": "Four days on the Atlantic", "description": "Explore a four-day mountain bike itinerary near Essaouira, from Diabat and Cap Sim to argan woodland, Sidi Kaouki and the foothills of Jbel Hadid.", "inLanguage": "en", "publisher": {"@type": "Organization", "name": "Cycling Tours Morocco"}}) }} />
        <article className={styles.story}>
          <h2>How the four days fit together</h2>
          <p>Stand on the ramparts of <a href="/destinations/essaouira/">Essaouira</a> and the obvious direction to follow is the shoreline. Some of the most interesting riding here lies a few kilometres inland. Between the ocean and the foothills, the ground changes from loose sand to hard earth, pale stone and narrow lanes through argan country.</p>
          <p>The stages alternate between coast and countryside. The longest comes on the second day and the most climbing comes on the last. That makes the short opening ride a useful chance to get the bike comfortable before the distances increase.</p>
          <h2>Day 1 · Diabat and Cap Sim</h2>
          <strong>20 km · 150 m of ascent</strong>
          <p>Leave time in the morning for the fishing port before heading south towards Diabat. The first stretch gives you a chance to check the saddle position and get used to the way the front wheel feels when a firm track breaks into patches of sand.</p>
          <p>Around Cap Sim, the dunes are part of the scenery. The most rideable ground often lies behind them. If you want to spend time by the water, plan a stop on foot and keep the bike on firmer approaches. This is the shortest stage, with room to linger before the longer inland circuit.</p>
          <h2>Day 2 · The argan woodland circuit</h2>
          <strong>45 km · 500 m of ascent</strong>
          <p>The horizon closes in as you move among low, spreading argan trees. Stone boundaries divide small fields and the track bends around farm plots. What looked like a gentle landscape from the coast turns into a succession of small rises.</p>
          <p>This is the day to pay attention to the effort those rises add up to. A quick push over each one feels easy in the morning. By the last hour, a steadier rhythm leaves more energy to enjoy the changing ground. Agree on a refill stop before setting out on the circuit.</p>
          <h2>Day 3 · Back to the ocean at Sidi Kaouki</h2>
          <strong>38 km · 450 m of ascent</strong>
          <p>The approach to Sidi Kaouki brings the Atlantic back into view. The first glimpse of open water can make the beach feel close, even when several rolling kilometres remain. Check the wind direction before the exposed stretch and leave some flexibility around lunch.</p>
          <p>A beach stop is a good reason to build a little extra time into this stage. Watch the line of the waves for a few minutes and you will often see why the effort changed so suddenly as you came out of the shelter of the fields.</p>
          <h2>Day 4 · The foothills of Jbel Hadid</h2>
          <strong>32 km · 550 m of ascent</strong>
          <p>The last stage squeezes more climbing into fewer kilometres than the woodland circuit. Allow a full riding morning even though the distance looks modest. The foothills give you a final perspective on the land behind Essaouira, with the smaller ridges that shaped the previous days much easier to read from above.</p>
          <p>If you have onward travel booked, confirm the finish location and transfer time. The shortest distance on a map rarely tells you how much time a group will spend regrouping or stopping for photographs.</p>
          <h2>Choosing a coastal ride</h2>
          <p>This is a moderate mountain bike itinerary. If you picture long paved stretches between fishing towns, compare it with the <a href="/destinations/atlantic-coast/">Atlantic Coast road options</a>. If you enjoy changing surfaces and quieter inland lanes, the mix around Essaouira is a good fit.</p>
          <h2>Frequently asked questions</h2>
          <details>
            <summary>Do we ride all four days on the beach?</summary>
            <p>No. Most riding is on tracks and lanes, with coastal stops on the first and third days. Deep sand is easier to explore on foot.</p>
          </details>
          <details>
            <summary>Which day is the hardest?</summary>
            <p>Day two is the longest. Day four has the most ascent. A headwind on the Sidi Kaouki stage can change which day feels toughest.</p>
          </details>
          <details>
            <summary>What bike suits the woodland tracks?</summary>
            <p>A hardtail mountain bike is a useful starting point for the mix of stone and loose ground. See the <a href="/journal/choosing-between-gravel-and-mtb/">gravel and MTB comparison</a> for more detail.</p>
          </details>
        </article>
        <a
          className="btn"
          href="/cycling-trips/trip/essaouira-argan-forest-and-atlantic-coast-4-day/"
        >
          Essaouira Argan Forest and Atlantic Coast · 4 days <b>→</b>
        </a>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/four-days-on-the-atlantic/");
