import styles from "../journal.module.css";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Imlil to Asni by MTB via Tizi n’Tamatert | Morocco",
  description: "Plan a 32 km mountain bike ride from Imlil over Tizi n’Tamatert to Asni, with 650 m of climbing, village trails and a descent through the Imenane Valley.",
  openGraph: {
    type: "article",
    title: "Imlil to Asni by MTB via Tizi n’Tamatert | Morocco",
    description: "Plan a 32 km mountain bike ride from Imlil over Tizi n’Tamatert to Asni, with 650 m of climbing, village trails and a descent through the Imenane Valley.",
  },
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img src={photo("/journal/a-day-above-imlil/", "/ride3.webp")} alt="" />
        <div>
          <div className="tag">Journal</div>
          <h1>A day above Imlil</h1>
          <p>A 32 km mountain bike crossing from Imlil to Asni, with 650 m of climbing and a long descent through the Imenane Valley.</p>
        </div>
      </div>
      <section>
        <a className={styles.back} href="/journal/">← Morocco Cycling Journal</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BlogPosting", "headline": "A day above Imlil", "description": "Plan a 32 km mountain bike ride from Imlil over Tizi n’Tamatert to Asni, with 650 m of climbing, village trails and a descent through the Imenane Valley.", "inLanguage": "en", "publisher": {"@type": "Organization", "name": "Cycling Tours Morocco"}}) }} />
        <article className={styles.story}>
          <h2>The morning climb through the terraces</h2>
          <p>The first sound you notice above <a href="/destinations/imlil/">Imlil</a> may be water. Narrow irrigation channels run alongside the paths, carrying water between walnut trees and small plots of cultivated land. A few bends higher, the edges of the terraces line up like contours on a map. You can pick out the roofs beside the morning meeting point long after leaving the village.</p>
          <p>This is a good stretch to settle into a comfortable gear. The climb is the most obvious effort on the route profile, but the far side of the pass needs fresh hands and concentration. Leave time for a pause where the trees thin out and the view opens back towards the valley.</p>
          <h2>Why the route gains more than 500 metres</h2>
          <p>Imlil sits at about 1,740 m and Tizi n’Tamatert reaches roughly 2,279 m. Subtract the two and you get 539 m. The full route lists 650 m of ascent because a bike computer adds every uphill stretch, including the smaller rises that follow a descent.</p>
          <p>That distinction matters if you are comparing this ride with a familiar climb at home. A steady 540 m ascent on a quiet road gives you a useful starting point. Add the effort of riding uneven ground and the time spent slowing down and accelerating out of bends to get a better sense of the day.</p>
          <h2>At Tizi n’Tamatert</h2>
          <p>From the saddle, look into the Imenane Valley before setting off again. The cultivated ground follows the water, while the paths above it trace long diagonals across the hillside. Looking at the opposite slope gives you a sense of why a village that seems almost within reach can take a considerable time to ride to.</p>
          <p>This is also where the geography changes your plans. Turning back towards Imlil would bring you down the familiar approach. Crossing into Imenane commits the day to a different valley and a finish near Asni. Arrange the return journey before leaving your starting point.</p>
          <h2>Following the village paths towards Asni</h2>
          <p>The open track gives way to narrower stretches. Loose stones and tight turns make this the part of the ride where previous experience on natural trails helps most. Riders used to smooth forest roads may find the descent more tiring than the climb.</p>
          <p>These are shared paths. Allow space for people walking between villages and for loaded mules, especially where walls close in on both sides. If you want to photograph the terraces, wait for a wider spot where the group can stop clear of the trail.</p>
          <h2>Planning the day from Marrakech</h2>
          <p>If you are staying in <a href="/destinations/marrakech/">Marrakech</a>, ask for two timings when you arrange the day. Find out when you expect to start pedalling in Imlil and when you expect to finish in Asni. That gives you a clearer picture of the time available for riding, lunch and stops than a single hotel departure time.</p>
          <p>Spring and autumn are useful starting points for planning. Check the pass conditions close to departure, particularly after rain or snow. Staying overnight in Imlil gives you an earlier start and time to explore the village on foot before the ride.</p>
          <h2>Frequently asked questions</h2>
          <details>
            <summary>Is this a loop back to Imlil?</summary>
            <p>No. The described crossing finishes in Asni. Confirm your pickup location and where any luggage will be waiting.</p>
          </details>
          <details>
            <summary>Can I ride it on a gravel bike?</summary>
            <p>The narrower descent is the main consideration. Our itinerary is graded intermediate MTB. Read the <a href="/journal/choosing-between-gravel-and-mtb/">bike comparison</a> if you are weighing up the options.</p>
          </details>
          <details>
            <summary>Does the trail go up Mount Toubkal?</summary>
            <p>The route crosses Tizi n’Tamatert. The <a href="/destinations/toubkal/">Toubkal area guide</a> explains how the cycling valleys relate to the summit and walking routes.</p>
          </details>
        </article>
        <a
          className="btn"
          href="/cycling-trips/trip/imlil-and-tizi-ntamatert-1-day/"
        >
          Imlil and Tizi n’Tamatert · 1 day <b>→</b>
        </a>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/a-day-above-imlil/");
