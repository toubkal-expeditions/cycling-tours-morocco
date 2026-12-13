import styles from "../guide.module.css";
import TourCard from "@/components/TourCard";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "E-MTB | Cycling Tours Morocco",
  description: "Climb beyond the orchards of the High Atlas and cross the rolling ridges of Agafay with as much pedal assistance as you need.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img src={photo("/cycling-trips/e-mtb/", "/view7.webp")} alt="" />
        <div>
          <div className="tag">Cycling Trips</div>
          <h1>E-MTB</h1>
          <p>Climb beyond the orchards of the High Atlas and cross the rolling ridges of Agafay with as much pedal assistance as you need.</p>
        </div>
      </div>
      <section className={styles.guide}>
        <div>
          <div className="tag">Riding guide</div>
          <h2>Electric mountain biking in Morocco</h2>
        </div>
        <div>
          <p>From the valley floor near Asni, you can often see a village high above the last bend in the road. Getting there may mean a sustained climb followed by a steep final ramp between houses. On an electric mountain bike you can keep a comfortable rhythm on the approach, add support for the ramp and still have energy to explore the tracks beyond the village.</p>
          <h3>Where does electric assistance make a difference?</h3>
          <p>In the foothills of Toubkal, most of the climbing can come in one long stretch. On the Kik Plateau, the effort builds over a succession of dips and rises. Agafay has its own surprises. The broad landscape looks gentle from a distance, but each dry streambed can mean a short, sharp climb back onto the ridge.</p>
          <h3>Who will enjoy riding an E-MTB?</h3>
          <p>Couples and friends who climb at different speeds can choose their own assistance settings and spend more of the day together. Strong riders can also use the extra power to explore a second valley. If you are new to off-road riding, choose wide tracks first. Loose corners and rocky descents still call for confident handling, especially with the extra weight of the bike.</p>
          <h3>Planning around battery range</h3>
          <p>Ask about total ascent and the longest stretch between charging opportunities. A short day climbing steep tracks above Imlil can use more battery than a longer ride on firm, rolling ground. For overnight stays, confirm where the battery can be charged and whether the correct charger will travel with you.</p>
        </div>
      </section>
      <section>
        <div className="tag">Explore the routes</div>
        <h2>E-MTB tours</h2>
        <div className="grid">
          <TourCard slug="agafay-and-lake-lalla-takerkoust-by-e-bike-1-day" />
          <TourCard slug="toubkal-e-mtb-from-marrakech-1-day" />
          <TourCard slug="agafay-desert-e-bike-marrakech-1-day" />
          <TourCard slug="asni-amizmiz-kik-e-bike-1-day" />
          <TourCard slug="ouirgane-valley-e-bike-marrakech-1-day" />
          <TourCard slug="imlil-ikkiss-electric-bike-day-1-day" />
          <TourCard slug="asni-amizmiz-valley-mtb-1-day" />
          <TourCard slug="atlas-berber-valley-e-bike-2-day" />
          <TourCard slug="atlas-mountains-e-bike-adventure-3-day" />
          <TourCard slug="atlas-e-bike-journey-4-day" />
          <TourCard slug="morocco-e-bike-adventure-4-day" />
          <TourCard slug="atlas-electric-bike-adventure-5-day" />
          <TourCard slug="luxury-agafay-atlas-e-bike-6-day" />
          <TourCard slug="atlas-marrakech-e-bike-week-7-day" />
          <TourCard slug="atlas-mountains-tnirte-electric-bike-8-day" />
          <TourCard slug="luxury-atlas-mountains-e-bike-8-day" />
          <TourCard slug="south-morocco-e-bike-adventure-8-day" />
          <TourCard slug="high-atlas-e-bike-singletrack-8-day" />
          <TourCard slug="atlas-mountains-luxury-cycling-9-day" />
        </div>
        <br />
        <a className="btn" href="/tailor-made/?area=e-mtb">
          Customise a trip <b>→</b>
        </a>
      </section>
      <section className={styles.faq}>
        <div>
          <div className="tag">Before you ride</div>
          <h2>E-MTB FAQs</h2>
        </div>
        <div>
          <details>
            <summary>Do I still need to pedal an E-MTB?</summary>
            <p>
              Yes. The motor supports your pedalling. You control the effort by
              choosing a gear, a level of assistance and a comfortable pace.
            </p>
          </details>
          <details>
            <summary>Which E-MTB tour is best for a beginner?</summary>
            <p>
              The Agafay lakeside circuit has less climbing
              than the Toubkal route, though you should still be comfortable
              steering and braking on unpaved tracks.
            </p>
          </details>
          <details>
            <summary>How far will one battery charge take me?</summary>
            <p>
              Range varies with the battery, rider and luggage weight, surface,
              climbing and assistance level. Ask for a range estimate based on
              the actual bike and the steepest stage of your itinerary.
            </p>
          </details>
          <details>
            <summary>How does charging work on multi-day tours?</summary>
            <p>
              Confirm where the battery can be charged each night, who carries
              the charger and what support is available if a battery runs low.
              If you bring your own bike, include the battery model and capacity
              in your enquiry.
            </p>
          </details>
          <details>
            <summary>Is an electric bike included in the price?</summary>
            <p>
              Select the electric bike rental option when requesting a quote.
              Ask for the bike model, frame size, charger and rental cost to be
              listed separately so you know what is covered.
            </p>
          </details>
          <details>
            <summary>
              Can our group mix E-MTBs and regular mountain bikes?
            </summary>
            <p>
              Request a private itinerary and tell us how many riders will use
              each bike type. A shared route should allow for the climbing pace
              of the unassisted riders and the battery needs of the electric
              bikes.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/cycling-trips/e-mtb/");
