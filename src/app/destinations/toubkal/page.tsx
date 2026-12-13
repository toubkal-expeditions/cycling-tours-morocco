import styles from "../destination.module.css";
import TourCard from "@/components/TourCard";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Toubkal | Cycling Tours Morocco",
  description: "Explore the mountain villages and ridgelines below Toubkal by MTB or electric mountain bike.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img src={photo("/destinations/toubkal/", "/ride0.webp")} alt="" />
        <div>
          <div className="tag">Destinations</div>
          <h1>Toubkal</h1>
          <p>
            Explore the mountain villages and ridgelines below Toubkal by MTB or
            electric mountain bike.
          </p>
        </div>
      </div>
      <section className={styles.guide}>
        <div>
          <div className="tag">Destination guide</div>
          <h2>Riding the valleys of Toubkal</h2>
        </div>
        <div>
          <p>
            Toubkal rises to 4,167 metres, but much of the interest for cyclists
            lies well below the summit. On the northern side of the massif, bands
            of cultivated land follow the streams. Above them, the slopes open
            into rock and scrub. From a high saddle you can often trace the next
            hour of riding all the way down to a village.
          </p>
          <h3>
            Two sides of the massif
          </h3>
          <p>
            From Imlil, a crossing towards Imenane brings long views over fields
            cut into steep slopes. West towards Azzaden, narrow paths wrap around
            folds in the mountainside. Two villages can look close across a ravine
            yet take most of a morning to connect by bike. The shape of the ridge
            matters more than the straight-line distance.
          </p>
          <h3>
            Choosing between MTB and electric assistance
          </h3>
          <p>
            An E-MTB makes sustained climbs on broad mountain tracks more
            accessible. On a route with frequent stone steps or long sections on
            foot, the extra weight becomes a disadvantage. Ask how much of the
            approach you can pedal and whether the descent follows a wide track or
            a steep footpath.
          </p>
          <h3>
            Combining walking and riding
          </h3>
          <p>
            A day on foot lets you explore paths beyond the rideable tracks. If
            the summit is part of your plans, allow separate trekking days and
            confirm local arrangements before travelling. Spring conditions vary
            with elevation, and the upper mountain can still be snowy when the
            orchards below are in flower.
          </p>
        </div>
      </section>
      <section>
        <div className="tag">Explore the routes</div>
        <h2>Toubkal tours</h2>
        <div className="grid">
          <TourCard slug="imlil-and-tizi-ntamatert-1-day" />
          <TourCard slug="tizi-nmzik-and-azzaden-enduro-1-day" />
          <TourCard slug="toubkal-e-mtb-from-marrakech-1-day" />
          <TourCard slug="toubkal-trails-via-imlil-and-azzaden-3-day" />
          <TourCard slug="high-atlas-singletrack-5-day" />
          <TourCard slug="around-toubkal-by-road-bike-6-day" />
          <TourCard slug="atlas-mountains-day-marrakech-1-day" />
          <TourCard slug="imlil-enduro-day-marrakech-1-day" />
          <TourCard slug="atlas-mountains-mtb-2-day" />
          <TourCard slug="luxury-atlas-morocco-mtb-4-day" />
          <TourCard slug="atlas-mountains-bike-adventure-4-day" />
          <TourCard slug="atlas-marrakech-mountain-bike-5-day" />
          <TourCard slug="atlas-mountains-bike-adventure-week-7-day" />
          <TourCard slug="atlas-enduro-trail-adventure-8-day" />
          <TourCard slug="epic-morocco-atlas-singletrack-8-day" />
          <TourCard slug="atlas-mountains-luxury-cycling-9-day" />
          <TourCard slug="imlil-ikkiss-electric-bike-day-1-day" />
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
        <a className="btn" href="/tailor-made/?area=toubkal">
          Customise a trip <b>→</b>
        </a>
      </section>
      <section className={styles.faq}>
        <div>
          <div className="tag">Before you ride</div>
          <h2>Toubkal FAQs</h2>
        </div>
        <div>
          <details>
            <summary>
              Do the cycling routes reach the summit?
            </summary>
            <p>
              No. The cycling routes explore the surrounding valleys and passes.
              The summit is a separate mountaineering or trekking objective.
            </p>
          </details>
          <details>
            <summary>
              Where do rides usually begin?
            </summary>
            <p>
              Imlil is a useful starting point for the northern valleys. Check the
              exact trailhead for your chosen crossing.
            </p>
          </details>
          <details>
            <summary>
              Is every Toubkal ride technical?
            </summary>
            <p>
              No. Wide approach tracks are an option, while the narrower descents
              towards Azzaden require more experience.
            </p>
          </details>
          <details>
            <summary>
              Can a group mix electric and regular bikes?
            </summary>
            <p>
              Yes, on a suitable route. Agree on regrouping points and consider
              how much carrying the crossing involves.
            </p>
          </details>
          <details>
            <summary>
              What should I ask about a high pass?
            </summary>
            <p>
              Ask about current trail access, snow, the length of any walking
              sections and the surface on the far side.
            </p>
          </details>
          <details>
            <summary>
              How is this different from staying in Imlil?
            </summary>
            <p>
              Imlil is a village base. The wider Toubkal area includes several
              valleys that can be linked over successive days.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/destinations/toubkal/");
