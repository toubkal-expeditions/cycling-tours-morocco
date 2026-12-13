import styles from "../guide.module.css";
import TourCard from "@/components/TourCard";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "MTB | Cycling Tours Morocco",
  description: "Follow the tracks between Atlas villages, ride rocky singletrack above Imlil or explore the granite landscapes of the Anti-Atlas.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img src={photo("/cycling-trips/mtb/", "/ride3.webp")} alt="" />
        <div>
          <div className="tag">Cycling Trips</div>
          <h1>MTB</h1>
          <p>Follow the tracks between Atlas villages, ride rocky singletrack above Imlil or explore the granite landscapes of the Anti-Atlas.</p>
        </div>
      </div>
      <section className={styles.guide}>
        <div>
          <div className="tag">Riding guide</div>
          <h2>Mountain biking in Morocco</h2>
        </div>
        <div>
          <p>In the High Atlas, many of the trails you ride are part of everyday village life. A broad track climbs past walnut trees and terraced fields, then a narrow path takes a more direct line down to the valley floor. You may meet people walking home or a mule carrying supplies. Leave time to give way, stop for tea and look back at the hillside you just crossed.</p>
          <h3>Why ride the Atlas by mountain bike?</h3>
          <p>Around Imlil and the Azzaden Valley, a single ridge separates two very different rides. The climb can be a steady effort on a winding dirt road. The descent may demand your full attention through tight bends, loose rock and stone steps. Farther south around Tafraoute, open tracks weave between granite outcrops and palm groves, with much longer views across the valley.</p>
          <h3>Which trails suit your experience?</h3>
          <p>If you usually ride forest roads, start with broad valley tracks where you can see the next bend and choose your line. Regular trail riders will find more variety on the narrow paths linking villages. For experienced enduro riders, the draw is a long, uninterrupted descent on natural terrain. Ask how much of the day involves pushing or carrying the bike, especially on high passes.</p>
          <h3>When to ride</h3>
          <p>Spring and autumn suit the lower Atlas valleys. In winter, snow can linger on the high crossings while the Anti-Atlas offers milder daytime riding. For a summer visit, look higher in the mountains and plan the longest climb for the cooler part of the morning.</p>
        </div>
      </section>
      <section>
        <div className="tag">Explore the routes</div>
        <h2>MTB tours</h2>
        <div className="grid">
          <TourCard slug="imlil-and-tizi-ntamatert-1-day" />
          <TourCard slug="kik-plateau-to-ouirgane-1-day" />
          <TourCard slug="tizi-nmzik-and-azzaden-enduro-1-day" />
          <TourCard slug="oukaimeden-to-ourika-1-day" />
          <TourCard slug="asni-family-valley-ride-1-day" />
          <TourCard slug="tafraoute-painted-rocks-1-day" />
          <TourCard slug="toubkal-trails-via-imlil-and-azzaden-3-day" />
          <TourCard slug="essaouira-argan-forest-and-atlantic-coast-4-day" />
          <TourCard slug="high-atlas-singletrack-5-day" />
          <TourCard slug="middle-atlas-cedar-forests-5-day" />
          <TourCard slug="ait-bouguemez-happy-valley-6-day" />
          <TourCard slug="atlas-enduro-week-7-day" />
          <TourCard slug="anti-atlas-from-tafraoute-to-ait-mansour-7-day" />
          <TourCard slug="grand-atlas-traverse-to-ait-ben-haddou-8-day" />
          <TourCard slug="jebel-saghro-and-dades-gorge-8-day" />
          <TourCard slug="atlas-to-sahara-expedition-10-day" />
          <TourCard slug="asni-amizmiz-valley-mtb-1-day" />
          <TourCard slug="atlas-mountains-day-marrakech-1-day" />
          <TourCard slug="imlil-enduro-day-marrakech-1-day" />
          <TourCard slug="ourika-valley-cycling-adventure-1-day" />
          <TourCard slug="atlas-mountains-mtb-2-day" />
          <TourCard slug="atlas-morocco-cycling-adventure-3-day" />
          <TourCard slug="atlas-mountains-enduro-3-day" />
          <TourCard slug="atlas-mountain-biking-trails-3-day" />
          <TourCard slug="marrakech-atlas-mtb-4-day" />
          <TourCard slug="luxury-atlas-morocco-mtb-4-day" />
          <TourCard slug="atlas-mountains-bike-adventure-4-day" />
          <TourCard slug="atlas-marrakech-mountain-bike-5-day" />
          <TourCard slug="deluxe-atlas-mountains-mtb-7-day" />
          <TourCard slug="saghro-mtb-challenge-7-day" />
          <TourCard slug="atlas-mountains-bike-adventure-week-7-day" />
          <TourCard slug="atlas-enduro-trail-adventure-8-day" />
          <TourCard slug="atlas-mountains-mtb-adventure-8-day" />
          <TourCard slug="epic-morocco-atlas-singletrack-8-day" />
          <TourCard slug="morocco-singletrail-imlil-ijoukak-8-day" />
          <TourCard slug="atlas-mountains-luxury-cycling-9-day" />
          <TourCard slug="atlas-mountains-to-atlantic-mtb-9-day" />
          <TourCard slug="atlas-mountains-sahara-mtb-9-day" />
        </div>
        <br />
        <a className="btn" href="/tailor-made/?area=mtb">
          Customise a trip <b>→</b>
        </a>
      </section>
      <section className={styles.faq}>
        <div>
          <div className="tag">Before you ride</div>
          <h2>Mountain biking FAQs</h2>
        </div>
        <div>
          <details>
            <summary>
              Which mountain bike tour suits a first off-road ride?
            </summary>
            <p>
              Asni is the shortest option at 18 km with about 200 m of climbing.
              Tafraoute offers a 22 km loop with about 220 m of climbing. Both
              are graded easy. Mention your experience on loose ground when
              choosing between them.
            </p>
          </details>
          <details>
            <summary>
              What is the difference between singletrack and enduro?
            </summary>
            <p>
              Singletrack describes a narrow trail that riders usually follow in
              single file. Enduro describes a style of riding focused on
              technical descents. An enduro day can include several runs on
              singletrack.
            </p>
          </details>
          <details>
            <summary>
              How much riding is there on the seven-day Atlas Enduro Week?
            </summary>
            <p>
              The first day is for arrival and bike preparation in Marrakech.
              The remaining six days include descents into Ourika and Azzaden,
              laps below Tamatert and a final ride on the Kik Plateau.
            </p>
          </details>
          <details>
            <summary>Will I need to walk or carry my bike?</summary>
            <p>
              Some pass crossings include steep or rocky stretches where riders
              may get off and walk. Ask which sections involve pushing or
              carrying and whether portage is available on your chosen dates.
            </p>
          </details>
          <details>
            <summary>Can I bring my own mountain bike?</summary>
            <p>
              The enquiry form lets you select your own bike. Include the model,
              suspension setup and tyre size so you can discuss how it suits the
              trails and which spares to bring.
            </p>
          </details>
          <details>
            <summary>What information helps you suggest a route?</summary>
            <p>
              Describe a recent ride, including distance, ascent and the hardest
              descent you enjoyed. For groups, describe the trails everyone is
              comfortable riding and any features you would prefer to avoid.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/cycling-trips/mtb/");
