import styles from "../destination.module.css";
import TourCard from "@/components/TourCard";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Agafay | Cycling Tours Morocco",
  description: "Explore the stony ridges southwest of Marrakech and the tracks around Lake Lalla Takerkoust.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img src={photo("/destinations/agafay/", "/view7.webp")} alt="" />
        <div>
          <div className="tag">Destinations</div>
          <h1>Agafay</h1>
          <p>
            Explore the stony ridges southwest of Marrakech and the tracks around
            Lake Lalla Takerkoust.
          </p>
        </div>
      </div>
      <section className={styles.guide}>
        <div>
          <div className="tag">Destination guide</div>
          <h2>Cycling in the Agafay Desert</h2>
        </div>
        <div>
          <p>
            Agafay looks deceptively smooth from a distance. Pale hills overlap
            all the way to the Atlas skyline, with few trees to give a sense of
            scale. Once you start riding, every fold in the landscape becomes a
            brief descent, a crossing over loose stones and a climb back into the
            light.
          </p>
          <h3>
            A desert of stone
          </h3>
          <p>
            The surface varies from hard earth to broken rock, with patches of
            finer material in dry channels. The broadest tracks suit gravel riders
            used to loose surfaces. Mountain bikes offer more comfort when the
            ground becomes rutted, especially on the short descents where rain has
            cut across a track.
          </p>
          <h3>
            From the ridges to the lake
          </h3>
          <p>
            Lake Lalla Takerkoust brings a change of colour and scale. From higher
            ground the water appears between ochre slopes, with the mountains
            beyond. Linking the lake and desert adds distance and may include
            paved stretches. A shorter ridge loop leaves more time for photography
            and a long stop overlooking the hills.
          </p>
          <h3>
            Timing your ride
          </h3>
          <p>
            The low angle of the morning sun brings out the contours of the hills.
            It also makes an early start appealing in warm weather, as shade is
            scarce. The cooler months generally give more flexibility for a longer
            ride. After rain, check which tracks are firm enough to use before
            settling on a route.
          </p>
        </div>
      </section>
      <section>
        <div className="tag">Explore the routes</div>
        <h2>Agafay tours</h2>
        <div className="grid">
          <TourCard slug="agafay-and-lake-lalla-takerkoust-by-e-bike-1-day" />
          <TourCard slug="atlas-e-bike-journey-4-day" />
          <TourCard slug="tizi-ntest-gravel-crossing-5-day" />
          <TourCard slug="agafay-desert-e-bike-marrakech-1-day" />
          <TourCard slug="atlas-berber-valley-e-bike-2-day" />
          <TourCard slug="atlas-electric-bike-adventure-5-day" />
          <TourCard slug="luxury-agafay-atlas-e-bike-6-day" />
          <TourCard slug="luxury-atlas-mountains-e-bike-8-day" />
        </div>
        <br />
        <a className="btn" href="/tailor-made/?area=agafay">
          Customise a trip <b>→</b>
        </a>
      </section>
      <section className={styles.faq}>
        <div>
          <div className="tag">Before you ride</div>
          <h2>Agafay FAQs</h2>
        </div>
        <div>
          <details>
            <summary>
              Will I see Sahara sand dunes?
            </summary>
            <p>
              Agafay is a rocky desert. Its defining features are dry valleys,
              gravel ridges and open views towards the Atlas.
            </p>
          </details>
          <details>
            <summary>
              Is Agafay suitable for a first e-bike ride?
            </summary>
            <p>
              A broad, gently rolling circuit can work well. Ask for a short
              practice section before the first loose descent.
            </p>
          </details>
          <details>
            <summary>
              Is the lake included in every ride?
            </summary>
            <p>
              No. Some loops stay entirely on the plateau. Check whether the route
              reaches the lake or overlooks it.
            </p>
          </details>
          <details>
            <summary>
              Can I fit Agafay into a short Marrakech stay?
            </summary>
            <p>
              Yes. Its proximity makes a day visit practical. Confirm transfer
              times before planning evening activities.
            </p>
          </details>
          <details>
            <summary>
              Why does a short loop involve so much climbing?
            </summary>
            <p>
              The track repeatedly drops into shallow valleys. Each individual
              rise is small, but they add up quickly.
            </p>
          </details>
          <details>
            <summary>
              Are there regular café stops?
            </summary>
            <p>
              Facilities are scattered. Agree on refill and lunch stops before
              leaving the main road.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/destinations/agafay/");
