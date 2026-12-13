import styles from "../destination.module.css";
import TourCard from "@/components/TourCard";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Atlantic Coast | Cycling Tours Morocco",
  description: "Compare coastal road cycling between Casablanca and Safi with off-road riding around Essaouira.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img
          src={photo("/destinations/atlantic-coast/", "/ride2.webp")}
          alt=""
        />
        <div>
          <div className="tag">Destinations</div>
          <h1>Atlantic Coast</h1>
          <p>
            Compare coastal road cycling between Casablanca and Safi with off-road
            riding around Essaouira.
          </p>
        </div>
      </div>
      <section className={styles.guide}>
        <div>
          <div className="tag">Destination guide</div>
          <h2>Cycling Morocco’s Atlantic Coast</h2>
        </div>
        <div>
          <p>
            The Atlantic coast offers two very different ways to travel by bike.
            On a road bike, the distance between harbours gives each day a clear
            destination. On a mountain bike, turning inland for a few kilometres
            reveals a quieter landscape of farms and woodland before the sea comes
            back into view.
          </p>
          <h3>
            From Casablanca towards Safi
          </h3>
          <p>
            The coastline south of Casablanca passes through a succession of
            working towns. El Jadida offers a chance to explore the old Portuguese
            fortifications. Farther south, the lagoon at Oualidia brings a
            sheltered stretch of water into view before the coastline rises again
            towards Safi. Some roads run inland, so check where the day actually
            meets the ocean.
          </p>
          <h3>
            Coastal trails around Essaouira
          </h3>
          <p>
            For a slower pace, the tracks behind the beaches near Essaouira offer
            a mix of compact dirt, stone and occasional sand. In a single morning
            you can move between open headlands and the shelter of argan trees.
            This is a good option for riders who prefer exploring from a base to
            packing up each morning.
          </p>
          <h3>
            Planning a point-to-point ride
          </h3>
          <p>
            A coastal profile can hide repeated climbs out of river mouths and
            fishing villages. Factor in the wind, especially on long open
            stretches where there is little shelter. When planning several days,
            compare the riding distance with the time you want to spend exploring
            each stop. A short stage can leave an afternoon for the lagoon or
            harbour.
          </p>
        </div>
      </section>
      <section>
        <div className="tag">Explore the routes</div>
        <h2>Atlantic Coast tours</h2>
        <div className="grid">
          <TourCard slug="essaouira-argan-forest-and-atlantic-coast-4-day" />
          <TourCard slug="casablanca-to-safi-by-road-bike-4-day" />
          <TourCard slug="atlas-mountains-to-atlantic-coast-road-cycling-9-day" />
          <TourCard slug="atlas-mountains-to-atlantic-mtb-9-day" />
        </div>
        <br />
        <a className="btn" href="/tailor-made/?area=atlantic-coast">
          Customise a trip <b>→</b>
        </a>
      </section>
      <section className={styles.faq}>
        <div>
          <div className="tag">Before you ride</div>
          <h2>Atlantic Coast FAQs</h2>
        </div>
        <div>
          <details>
            <summary>
              Is the entire route beside the water?
            </summary>
            <p>
              No. Some stretches follow inland roads between coastal towns and
              return to the water near a port or beach.
            </p>
          </details>
          <details>
            <summary>
              Which direction is easier?
            </summary>
            <p>
              It depends on the forecast. Check the wind for each stage before
              assuming that riding south will give a tailwind.
            </p>
          </details>
          <details>
            <summary>
              Is there a continuous cycle path?
            </summary>
            <p>
              Plan for shared roads, town traffic and occasional rural tracks.
              Confirm the surface of each stage.
            </p>
          </details>
          <details>
            <summary>
              Where can I break up a longer road ride?
            </summary>
            <p>
              El Jadida and Oualidia offer contrasting stops for history and
              lagoon scenery on the way towards Safi.
            </p>
          </details>
          <details>
            <summary>
              Should I choose a road bike or MTB?
            </summary>
            <p>
              A road bike suits paved stages between towns. Choose an MTB for
              rocky tracks and sandy patches near Essaouira.
            </p>
          </details>
          <details>
            <summary>
              Can I stay in one place?
            </summary>
            <p>
              Yes. Base yourself in Essaouira for shorter loops or choose a point-
              to-point journey to experience several ports.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/destinations/atlantic-coast/");
