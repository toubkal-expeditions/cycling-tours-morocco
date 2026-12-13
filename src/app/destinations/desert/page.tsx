import styles from "../destination.module.css";
import TourCard from "@/components/TourCard";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Desert | Cycling Tours Morocco",
  description: "Ride the rocky country of Jebel Saghro, follow the Drâa oases and explore the approaches to the Sahara.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img src={photo("/destinations/desert/", "/view2.webp")} alt="" />
        <div>
          <div className="tag">Destinations</div>
          <h1>Desert</h1>
          <p>
            Ride the rocky country of Jebel Saghro, follow the Drâa oases and
            explore the approaches to the Sahara.
          </p>
        </div>
      </div>
      <section className={styles.guide}>
        <div>
          <div className="tag">Destination guide</div>
          <h2>Cycling in southern Morocco</h2>
        </div>
        <div>
          <p>
            The transition from the Atlas to the Sahara takes place over many
            kilometres. Red valleys widen into open plains, dark volcanic ridges
            rise above stony tracks and a line of palms marks the course of a
            river long before you see water. Much of the best riding lies where
            these landscapes meet.
          </p>
          <h3>
            The rocky south
          </h3>
          <p>
            Jebel Saghro rewards riders who enjoy long stretches of rough ground.
            Loose stones collect in the dips and the track can climb steadily
            between dark rock formations. A mountain bike gives you more control
            over broken surfaces, especially late in the day when the repeated
            jolts begin to tire your hands.
          </p>
          <h3>
            Following the oases
          </h3>
          <p>
            Near Agdz, the Drâa Valley offers a change of pace. Paths pass between
            earthen walls, date palms and irrigated plots. These lanes are working
            spaces shared with residents. Stay on established public tracks and
            leave room for people moving between the fields. A stop in the shade
            lets you appreciate how narrow the cultivated strip is beside the
            surrounding hills.
          </p>
          <h3>
            Planning for sand and distance
          </h3>
          <p>
            Deep dunes are difficult to pedal on conventional bikes. Most journeys
            use firmer approaches and leave the soft sand for an evening walk.
            Cooler months are generally more comfortable for the exposed stages.
            Look closely at the distance between villages, the length of transfers
            and where each day ends before deciding how much ground to cover.
          </p>
        </div>
      </section>
      <section>
        <div className="tag">Explore the routes</div>
        <h2>Desert tours</h2>
        <div className="grid">
          <TourCard slug="grand-atlas-traverse-to-ait-ben-haddou-8-day" />
          <TourCard slug="jebel-saghro-and-dades-gorge-8-day" />
          <TourCard slug="atlas-to-sahara-expedition-10-day" />
          <TourCard slug="saghro-mtb-challenge-7-day" />
          <TourCard slug="atlas-mountains-sahara-mtb-9-day" />
          <TourCard slug="south-morocco-e-bike-adventure-8-day" />
        </div>
        <br />
        <a className="btn" href="/tailor-made/?area=desert">
          Customise a trip <b>→</b>
        </a>
      </section>
      <section className={styles.faq}>
        <div>
          <div className="tag">Before you ride</div>
          <h2>Desert FAQs</h2>
        </div>
        <div>
          <details>
            <summary>
              Does every southern route reach sand dunes?
            </summary>
            <p>
              No. Saghro is rocky mountain country, while the Drâa is known for
              its palm groves. Check the final destination if dunes are a
              priority.
            </p>
          </details>
          <details>
            <summary>
              Can I start in Marrakech for a day trip?
            </summary>
            <p>
              For a single day consider Agafay. Reaching the Saharan dune regions
              from Marrakech requires a longer journey.
            </p>
          </details>
          <details>
            <summary>
              Which tyres suit the rocky tracks?
            </summary>
            <p>
              Generous tyre volume and a durable casing help on sharp stones. Ask
              about the roughest stage before choosing a setup.
            </p>
          </details>
          <details>
            <summary>
              What changes after sunset?
            </summary>
            <p>
              Open desert areas cool quickly. Pack a warm layer for evenings and
              early departures, particularly in winter.
            </p>
          </details>
          <details>
            <summary>
              Are there shops along the way?
            </summary>
            <p>
              Villages can be far apart. Confirm the planned water, food and
              support stops for each remote stage.
            </p>
          </details>
          <details>
            <summary>
              How can I tell how much time is spent cycling?
            </summary>
            <p>
              Compare the riding distance and transfer time for each day. A long
              journey across the south can include substantial vehicle sections.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/destinations/desert/");
