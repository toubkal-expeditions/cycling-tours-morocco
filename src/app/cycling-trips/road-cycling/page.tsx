import styles from "../guide.module.css";
import TourCard from "@/components/TourCard";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Road cycling | Cycling Tours Morocco",
  description: "Settle into the long climbs of the High Atlas, follow the bends of the Dadès Gorge or ride the Atlantic roads around Essaouira.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img
          src={photo("/cycling-trips/road-cycling/", "/view5.webp")}
          alt=""
        />
        <div>
          <div className="tag">Cycling Trips</div>
          <h1>Road cycling</h1>
          <p>Settle into the long climbs of the High Atlas, follow the bends of the Dadès Gorge or ride the Atlantic roads around Essaouira.</p>
        </div>
      </div>
      <section className={styles.guide}>
        <div>
          <div className="tag">Riding guide</div>
          <h2>Road cycling in Morocco</h2>
        </div>
        <div>
          <p>South of Marrakech, the road rises gradually across the plain before the first foothills bring the mountains into sharp relief. The bends draw closer together, the air cools and the villages you passed earlier come into view far below. For riders who love climbing, one of the great pleasures of the High Atlas is seeing an entire morning’s effort laid out beneath the pass.</p>
          <h3>Why choose Morocco for a road cycling holiday?</h3>
          <p>The character of the riding changes from one region to the next. On the approach to Tizi n’Test, the challenge is to find a pace you can sustain through a long ascent. In the Dadès Gorge, the road folds into a tight series of hairpins between red rock walls. Along the Atlantic, the hills are gentler in places, but a steady headwind outside Essaouira can turn the return leg into the hardest part of the day.</p>
          <h3>Which roads suit your riding level?</h3>
          <p>If you enjoy weekend club rides on rolling roads, the foothills around Asni are a good place to build up to a full mountain day. Experienced climbers can look for sustained ascents and long descents across the High Atlas. Compare the length of the longest climb with one you know at home. A thousand metres of climbing spread over several hills feels very different from gaining it in one continuous effort.</p>
          <h3>When to ride and what to expect</h3>
          <p>Spring and autumn bring comfortable riding temperatures to much of the foothills. Higher passes can still be cold, so leave room for a layer on the descent. Road surfaces and traffic vary, particularly near towns and along major crossings. Check the latest road conditions before committing to a mountain pass.</p>
        </div>
      </section>
      <section>
        <div className="tag">Explore the routes</div>
        <h2>Road cycling tours</h2>
        <div className="grid">
          <TourCard slug="tizi-ntest-road-climb-1-day" />
          <TourCard slug="dades-gorge-road-ride-1-day" />
          <TourCard slug="around-toubkal-by-road-bike-6-day" />
          <TourCard slug="marrakech-and-atlas-road-cycling-3-day" />
          <TourCard slug="casablanca-to-safi-by-road-bike-4-day" />
          <TourCard slug="imperial-cities-road-cycling-4-day" />
          <TourCard slug="atlas-marrakech-road-cycling-2-day" />
          <TourCard slug="atlas-mountains-road-cycling-4-day" />
          <TourCard slug="atlas-mountains-to-atlantic-coast-road-cycling-9-day" />
        </div>
        <br />
        <a className="btn" href="/tailor-made/?area=road-cycling">
          Customise a trip <b>→</b>
        </a>
      </section>
      <section className={styles.faq}>
        <div>
          <div className="tag">Before you ride</div>
          <h2>Road cycling FAQs</h2>
        </div>
        <div>
          <details>
            <summary>
              Which road tours have the least mountain climbing?
            </summary>
            <p>
              The Casablanca to Safi and Imperial Cities tours are both graded
              moderate. The coastal route has the lower listed high point. Ask
              for daily ascent figures if you want to compare the effort of
              individual stages.
            </p>
          </details>
          <details>
            <summary>
              What is the difference between high point and elevation gain?
            </summary>
            <p>
              High point is the maximum altitude reached above sea level.
              Elevation gain adds together all the uphill sections. A rolling
              stage can accumulate a lot of climbing without reaching a high
              pass.
            </p>
          </details>
          <details>
            <summary>Can I do a road cycling day trip from Marrakech?</summary>
            <p>
              The Tizi n’Test ride begins in Ouirgane. Ask for a Marrakech
              pickup and return transfer in your quote. The Dadès Gorge ride
              starts much farther away in Boumalne Dadès.
            </p>
          </details>
          <details>
            <summary>Are all six days around Toubkal full riding days?</summary>
            <p>
              Day one is for arrival and bike preparation. Days two through five
              cover the main crossing. The last day allows for a short ride or
              transfer from Ouirgane depending on your departure plans.
            </p>
          </details>
          <details>
            <summary>What gearing should I bring for the Atlas passes?</summary>
            <p>
              Think about the lowest gear you use on a sustained climb at home.
              Send your chainring and cassette sizes with a description of a
              climb you ride comfortably so you can discuss the gearing for your
              route.
            </p>
          </details>
          <details>
            <summary>
              Can I request a rental road bike and vehicle support?
            </summary>
            <p>
              Yes. Include your height, usual frame size, pedal system and
              preferred riding dates. Ask for rental, support vehicle coverage
              and transfers to be itemised in your quote.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/cycling-trips/road-cycling/");
