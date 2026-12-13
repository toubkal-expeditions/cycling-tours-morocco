import styles from "../destination.module.css";
import TourCard from "@/components/TourCard";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Marrakech | Cycling Tours Morocco",
  description: "Choose between the Ourika Valley, the Kik Plateau and the desert tracks of Agafay from a single city base.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img src={photo("/destinations/marrakech/", "/view1.webp")} alt="" />
        <div>
          <div className="tag">Destinations</div>
          <h1>Marrakech</h1>
          <p>
            Choose between the Ourika Valley, the Kik Plateau and the desert
            tracks of Agafay from a single city base.
          </p>
        </div>
      </div>
      <section className={styles.guide}>
        <div>
          <div className="tag">Destination guide</div>
          <h2>Cycling from Marrakech</h2>
        </div>
        <div>
          <p>
            Marrakech sits on the Haouz plain, with the High Atlas rising to the
            south. Staying in the city gives you a choice each morning. Follow a
            river towards the foothills, head west to the pale ridges of Agafay or
            travel higher into the mountains to start among the walnut trees of
            Imlil.
          </p>
          <h3>
            Where the riding begins
          </h3>
          <p>
            A departure from Marrakech can mean meeting in the city and travelling
            to a rural starting point. This is particularly useful for mountain
            bikers who want to spend their riding time on trails. Road cyclists
            may prefer a longer approach across the plain. Check the first and
            last kilometres when comparing the options.
          </p>
          <h3>
            Choosing a direction
          </h3>
          <p>
            The Ourika Valley suits riders who enjoy a gradual change from
            farmland to steeper mountain scenery. The Kik Plateau offers open
            views and rolling climbs above Lake Lalla Takerkoust. For a more
            technical day, start higher near Imlil and follow a mountain crossing
            into a neighbouring valley.
          </p>
          <h3>
            Making time for the city
          </h3>
          <p>
            Leave room between the return journey and your evening plans. A late
            afternoon walk through the souks or a meal near Jemaa el-Fna is easier
            to enjoy once the bike is stored. If several days begin in the same
            mountain valley, spending a night there can save repeated drives
            across the plain.
          </p>
        </div>
      </section>
      <section>
        <div className="tag">Explore the routes</div>
        <h2>Marrakech tours</h2>
        <div className="grid">
          <TourCard slug="imlil-and-tizi-ntamatert-1-day" />
          <TourCard slug="kik-plateau-to-ouirgane-1-day" />
          <TourCard slug="agafay-and-lake-lalla-takerkoust-by-e-bike-1-day" />
          <TourCard slug="tizi-nmzik-and-azzaden-enduro-1-day" />
          <TourCard slug="oukaimeden-to-ourika-1-day" />
          <TourCard slug="asni-family-valley-ride-1-day" />
          <TourCard slug="toubkal-e-mtb-from-marrakech-1-day" />
          <TourCard slug="toubkal-trails-via-imlil-and-azzaden-3-day" />
          <TourCard slug="high-atlas-singletrack-5-day" />
          <TourCard slug="tizi-ntest-gravel-crossing-5-day" />
          <TourCard slug="ait-bouguemez-happy-valley-6-day" />
          <TourCard slug="atlas-enduro-week-7-day" />
          <TourCard slug="grand-atlas-traverse-to-ait-ben-haddou-8-day" />
          <TourCard slug="jebel-saghro-and-dades-gorge-8-day" />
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
        <a className="btn" href="/tailor-made/?area=marrakech">
          Customise a trip <b>→</b>
        </a>
      </section>
      <section className={styles.faq}>
        <div>
          <div className="tag">Before you ride</div>
          <h2>Marrakech FAQs</h2>
        </div>
        <div>
          <details>
            <summary>
              Do I cycle through the medina?
            </summary>
            <p>
              Many countryside rides start outside the city. Check the meeting
              point and whether a transfer is involved.
            </p>
          </details>
          <details>
            <summary>
              Where can I meet a driver if I stay in a riad?
            </summary>
            <p>
              Ask your host for the closest vehicle-accessible gate or square and
              share the exact meeting point.
            </p>
          </details>
          <details>
            <summary>
              Which area works for a shorter outing?
            </summary>
            <p>
              Agafay is a practical choice for a compact loop. Compare the total
              time away from your hotel as well as riding time.
            </p>
          </details>
          <details>
            <summary>
              Can I ride on consecutive days from one hotel?
            </summary>
            <p>
              Yes. Combine the foothills with a desert day to vary the terrain
              without changing accommodation.
            </p>
          </details>
          <details>
            <summary>
              When is an early start useful?
            </summary>
            <p>
              In warm months it helps you cover exposed ground before midday and
              leaves more time in the city afterwards.
            </p>
          </details>
          <details>
            <summary>
              Should I stay in Marrakech or Imlil?
            </summary>
            <p>
              Choose Marrakech for varied day trips and city evenings. Imlil works
              well for repeated high mountain starts.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/destinations/marrakech/");
