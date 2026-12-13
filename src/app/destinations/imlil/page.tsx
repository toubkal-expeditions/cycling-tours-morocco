import styles from "../destination.module.css";
import TourCard from "@/components/TourCard";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Imlil | Cycling Tours Morocco",
  description: "Ride from the walnut terraces of Imlil towards Tizi n’Tamatert and the neighbouring Imenane Valley.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img src={photo("/destinations/imlil/", "/ride3.webp")} alt="" />
        <div>
          <div className="tag">Destinations</div>
          <h1>Imlil</h1>
          <p>
            Ride from the walnut terraces of Imlil towards Tizi n’Tamatert and the
            neighbouring Imenane Valley.
          </p>
        </div>
      </div>
      <section className={styles.guide}>
        <div>
          <div className="tag">Destination guide</div>
          <h2>Cycling around Imlil</h2>
        </div>
        <div>
          <p>
            Imlil sits at about 1,740 metres, where the road up from Asni reaches
            a cluster of mountain villages. Water runs through narrow channels
            beside the paths, feeding orchards laid out in steps across the slope.
            In a few bends you can climb from the shade of walnut trees to open
            ground with a clear view back to the village.
          </p>
          <h3>
            The climb to Tizi n’Tamatert
          </h3>
          <p>
            At roughly 2,279 metres, the pass stands more than 500 metres above
            Imlil. The steady gain makes this a useful benchmark for your first
            morning. At the top, look across to the villages of the Imenane
            Valley. Returning towards Imlil keeps the day compact, while dropping
            into the next valley turns the climb into a point-to-point journey.
          </p>
          <h3>
            The western trails towards Azzaden
          </h3>
          <p>
            The paths towards Tizi n’Mzik ask a different question of the rider.
            Can you stay relaxed through a succession of tight corners on uneven
            ground? Some sections involve walking with the bike. The reward for
            experienced riders is a long change of scenery as the trail drops
            towards red-earth villages and terraced slopes.
          </p>
          <h3>
            Life in the village
          </h3>
          <p>
            Early mornings bring walkers, muleteers and supplies through the
            centre. Give people space on the narrow paths and pause before
            entering a busy lane. Staying overnight leaves time for a walk among
            the nearby hamlets, a slow breakfast and an early start before the day
            visitors arrive.
          </p>
        </div>
      </section>
      <section>
        <div className="tag">Explore the routes</div>
        <h2>Imlil tours</h2>
        <div className="grid">
          <TourCard slug="imlil-and-tizi-ntamatert-1-day" />
          <TourCard slug="tizi-nmzik-and-azzaden-enduro-1-day" />
          <TourCard slug="toubkal-e-mtb-from-marrakech-1-day" />
          <TourCard slug="toubkal-trails-via-imlil-and-azzaden-3-day" />
          <TourCard slug="atlas-e-bike-journey-4-day" />
          <TourCard slug="high-atlas-singletrack-5-day" />
          <TourCard slug="atlas-enduro-week-7-day" />
          <TourCard slug="grand-atlas-traverse-to-ait-ben-haddou-8-day" />
          <TourCard slug="atlas-to-sahara-expedition-10-day" />
          <TourCard slug="atlas-mountains-day-marrakech-1-day" />
          <TourCard slug="imlil-enduro-day-marrakech-1-day" />
          <TourCard slug="atlas-mountains-mtb-2-day" />
          <TourCard slug="atlas-morocco-cycling-adventure-3-day" />
          <TourCard slug="marrakech-atlas-mtb-4-day" />
          <TourCard slug="luxury-atlas-morocco-mtb-4-day" />
          <TourCard slug="atlas-mountains-bike-adventure-4-day" />
          <TourCard slug="atlas-marrakech-mountain-bike-5-day" />
          <TourCard slug="deluxe-atlas-mountains-mtb-7-day" />
          <TourCard slug="atlas-mountains-bike-adventure-week-7-day" />
          <TourCard slug="atlas-enduro-trail-adventure-8-day" />
          <TourCard slug="atlas-mountains-mtb-adventure-8-day" />
          <TourCard slug="epic-morocco-atlas-singletrack-8-day" />
          <TourCard slug="morocco-singletrail-imlil-ijoukak-8-day" />
          <TourCard slug="atlas-mountains-luxury-cycling-9-day" />
          <TourCard slug="atlas-mountains-to-atlantic-mtb-9-day" />
          <TourCard slug="imlil-ikkiss-electric-bike-day-1-day" />
          <TourCard slug="atlas-berber-valley-e-bike-2-day" />
          <TourCard slug="atlas-mountains-e-bike-adventure-3-day" />
          <TourCard slug="morocco-e-bike-adventure-4-day" />
          <TourCard slug="atlas-electric-bike-adventure-5-day" />
          <TourCard slug="luxury-agafay-atlas-e-bike-6-day" />
          <TourCard slug="atlas-marrakech-e-bike-week-7-day" />
          <TourCard slug="atlas-mountains-tnirte-electric-bike-8-day" />
          <TourCard slug="luxury-atlas-mountains-e-bike-8-day" />
          <TourCard slug="high-atlas-e-bike-singletrack-8-day" />
        </div>
        <br />
        <a className="btn" href="/tailor-made/?area=imlil">
          Customise a trip <b>→</b>
        </a>
      </section>
      <section className={styles.faq}>
        <div>
          <div className="tag">Before you ride</div>
          <h2>Imlil FAQs</h2>
        </div>
        <div>
          <details>
            <summary>
              Is Imlil a good base without a car?
            </summary>
            <p>
              Yes, several climbs begin in the village. Arrange a return transfer
              in advance if you finish down the valley.
            </p>
          </details>
          <details>
            <summary>
              How much climbing is there to the pass?
            </summary>
            <p>
              Tizi n’Tamatert is about 540 metres above the village. Extra dips
              and detours increase total ascent.
            </p>
          </details>
          <details>
            <summary>
              Can I ride to Asni from Imlil?
            </summary>
            <p>
              The road descends towards Asni. Off-road alternatives can add a
              substantial climb before the descent.
            </p>
          </details>
          <details>
            <summary>
              Which bike suits the village tracks?
            </summary>
            <p>
              A mountain bike gives useful grip on loose paths. Electric
              assistance helps with the repeated uphill sections.
            </p>
          </details>
          <details>
            <summary>
              What is the difference between the two passes?
            </summary>
            <p>
              Tamatert offers a steadier approach towards Imenane. The Mzik
              crossing towards Azzaden involves rougher trails and more walking.
            </p>
          </details>
          <details>
            <summary>
              What should I check before an overnight stay?
            </summary>
            <p>
              Ask about secure bike storage, charging if needed and breakfast
              times for an early departure.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/destinations/imlil/");
