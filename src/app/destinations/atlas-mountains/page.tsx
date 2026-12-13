import styles from "../destination.module.css";
import TourCard from "@/components/TourCard";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Atlas Mountains | Cycling Tours Morocco",
  description: "Compare valley roads, high passes and singletrack from Asni to the Azzaden Valley.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img
          src={photo("/destinations/atlas-mountains/", "/atlas.webp")}
          alt=""
        />
        <div>
          <div className="tag">Destinations</div>
          <h1>Atlas Mountains</h1>
          <p>
            Compare valley roads, high passes and singletrack from Asni to the
            Azzaden Valley.
          </p>
        </div>
      </div>
      <section className={styles.guide}>
        <div>
          <div className="tag">Destination guide</div>
          <h2>Cycling in the Atlas Mountains</h2>
        </div>
        <div>
          <p>
            The view from Marrakech compresses the High Atlas into a single wall
            of peaks. On a bike the range opens up into a succession of valleys,
            each with its own network of roads and paths. A river can lead you
            gently uphill for an hour before the road swings away from the water
            and starts climbing in earnest.
          </p>
          <h3>
            The foothills around Asni and Ouirgane
          </h3>
          <p>
            Orchards, red earth and terraced fields line the lower valleys. Broad
            tracks here give riders room to ride together and stop in the shade.
            On the Kik Plateau the trees thin out and the horizon opens towards
            the mountains. The plateau rolls more than its name suggests, with
            repeated dips into small valleys.
          </p>
          <h3>
            Crossing the high passes
          </h3>
          <p>
            Above Imlil, Tizi n’Tamatert opens a view into the Imenane Valley. The
            appeal of a crossing is the contrast between the two sides. You can
            spend the morning on a steady approach and the afternoon picking lines
            through loose stones. Experienced mountain bikers looking for tighter
            turns and steeper ground should explore the approaches to Azzaden.
          </p>
          <h3>
            Choosing your season and base
          </h3>
          <p>
            Spring brings colour to the lower terraces while snow may still cover
            high ground. In autumn the lower valleys cool down again. Base
            yourself near Asni if you want a choice of lower loops, or stay in
            Imlil to spend more of your morning above the valley floor. A second
            night gives you time to explore a neighbouring valley without moving
            your bags.
          </p>
        </div>
      </section>
      <section>
        <div className="tag">Explore the routes</div>
        <h2>Atlas Mountains tours</h2>
        <div className="grid">
          <TourCard slug="imlil-and-tizi-ntamatert-1-day" />
          <TourCard slug="kik-plateau-to-ouirgane-1-day" />
          <TourCard slug="tizi-nmzik-and-azzaden-enduro-1-day" />
          <TourCard slug="oukaimeden-to-ourika-1-day" />
          <TourCard slug="asni-family-valley-ride-1-day" />
          <TourCard slug="toubkal-e-mtb-from-marrakech-1-day" />
          <TourCard slug="toubkal-trails-via-imlil-and-azzaden-3-day" />
          <TourCard slug="atlas-e-bike-journey-4-day" />
          <TourCard slug="high-atlas-singletrack-5-day" />
          <TourCard slug="tizi-ntest-gravel-crossing-5-day" />
          <TourCard slug="ait-bouguemez-happy-valley-6-day" />
          <TourCard slug="atlas-enduro-week-7-day" />
          <TourCard slug="grand-atlas-traverse-to-ait-ben-haddou-8-day" />
          <TourCard slug="atlas-to-sahara-expedition-10-day" />
          <TourCard slug="tizi-ntest-road-climb-1-day" />
          <TourCard slug="around-toubkal-by-road-bike-6-day" />
          <TourCard slug="marrakech-and-atlas-road-cycling-3-day" />
          <TourCard slug="atlas-marrakech-road-cycling-2-day" />
          <TourCard slug="atlas-mountains-road-cycling-4-day" />
          <TourCard slug="atlas-mountains-to-atlantic-coast-road-cycling-9-day" />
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
          <TourCard slug="agafay-desert-e-bike-marrakech-1-day" />
          <TourCard slug="asni-amizmiz-kik-e-bike-1-day" />
          <TourCard slug="ouirgane-valley-e-bike-marrakech-1-day" />
          <TourCard slug="imlil-ikkiss-electric-bike-day-1-day" />
          <TourCard slug="atlas-berber-valley-e-bike-2-day" />
          <TourCard slug="atlas-mountains-e-bike-adventure-3-day" />
          <TourCard slug="morocco-e-bike-adventure-4-day" />
          <TourCard slug="atlas-electric-bike-adventure-5-day" />
          <TourCard slug="luxury-agafay-atlas-e-bike-6-day" />
          <TourCard slug="atlas-marrakech-e-bike-week-7-day" />
          <TourCard slug="atlas-mountains-tnirte-electric-bike-8-day" />
          <TourCard slug="luxury-atlas-mountains-e-bike-8-day" />
          <TourCard slug="south-morocco-e-bike-adventure-8-day" />
          <TourCard slug="high-atlas-e-bike-singletrack-8-day" />
        </div>
        <br />
        <a className="btn" href="/tailor-made/?area=atlas-mountains">
          Customise a trip <b>→</b>
        </a>
      </section>
      <section className={styles.faq}>
        <div>
          <div className="tag">Before you ride</div>
          <h2>Atlas Mountains FAQs</h2>
        </div>
        <div>
          <details>
            <summary>
              Can I visit from Marrakech in a day?
            </summary>
            <p>
              Yes. Focus on one valley and check how much of the day is spent
              driving to the trailhead.
            </p>
          </details>
          <details>
            <summary>
              Where should a new mountain biker start?
            </summary>
            <p>
              Look for wide orchard tracks near Asni and ask about the steepest
              descent before choosing a loop.
            </p>
          </details>
          <details>
            <summary>
              Can I ride a road bike in the Atlas?
            </summary>
            <p>
              Yes. Choose a paved valley road or a surfaced pass and verify any
              unpaved links on the return.
            </p>
          </details>
          <details>
            <summary>
              How does winter affect the routes?
            </summary>
            <p>
              Snow can interrupt high crossings even when the foothills are clear.
              Keep a lower alternative in mind.
            </p>
          </details>
          <details>
            <summary>
              Will I need to carry my bike?
            </summary>
            <p>
              Some footpaths include steps and awkward rock sections. Check the
              amount of walking on any high crossing.
            </p>
          </details>
          <details>
            <summary>
              How many days should I allow?
            </summary>
            <p>
              Two or three days let you combine a valley ride with a pass and
              leave time for a village walk.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/destinations/atlas-mountains/");
