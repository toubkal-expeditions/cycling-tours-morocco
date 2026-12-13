import styles from "../destination.module.css";
import TourCard from "@/components/TourCard";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Essaouira | Cycling Tours Morocco",
  description: "Combine argan woodland, village tracks and Atlantic views with a stay beside the old harbour.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img src={photo("/destinations/essaouira/", "/view0.webp")} alt="" />
        <div>
          <div className="tag">Destinations</div>
          <h1>Essaouira</h1>
          <p>
            Combine argan woodland, village tracks and Atlantic views with a stay
            beside the old harbour.
          </p>
        </div>
      </div>
      <section className={styles.guide}>
        <div>
          <div className="tag">Destination guide</div>
          <h2>Cycling around Essaouira</h2>
        </div>
        <div>
          <p>
            Essaouira is a compact base for riders who enjoy exploring at an
            unhurried pace. From the ramparts you can watch waves breaking over
            the rocks. A little inland, the salt air gives way to dry farmland,
            low stone walls and the broad, twisted branches of argan trees.
          </p>
          <h3>
            Inland through the argan country
          </h3>
          <p>
            The countryside around Essaouira is a patchwork of small fields and
            scattered settlements. Tracks change character as they pass from firm
            earth into sandy hollows and sections of loose limestone. A mountain
            bike is comfortable across those changes. Gravel riders can favour
            wider lanes with short links on tarmac.
          </p>
          <h3>
            Following the coast
          </h3>
          <p>
            South towards Sidi Kaouki, the landscape opens towards long beaches
            and low headlands. The most enjoyable riding often lies a little way
            back from the shore, where the surface is firmer. Allow time to leave
            the bikes and walk down to the water rather than counting on riding
            across soft beach sand.
          </p>
          <h3>
            A day shaped by the wind
          </h3>
          <p>
            The Atlantic breeze can change how a familiar loop feels. Look at the
            wind direction before choosing whether to ride inland or along the
            coast first. An early return leaves time for lunch near the fishing
            port, a walk through the medina and a visit to the woodworking shops
            tucked inside the old walls.
          </p>
        </div>
      </section>
      <section>
        <div className="tag">Explore the routes</div>
        <h2>Essaouira tours</h2>
        <div className="grid">
          <TourCard slug="essaouira-argan-forest-and-atlantic-coast-4-day" />
          <TourCard slug="atlas-mountains-to-atlantic-coast-road-cycling-9-day" />
          <TourCard slug="atlas-mountains-to-atlantic-mtb-9-day" />
        </div>
        <br />
        <a className="btn" href="/tailor-made/?area=essaouira">
          Customise a trip <b>→</b>
        </a>
      </section>
      <section className={styles.faq}>
        <div>
          <div className="tag">Before you ride</div>
          <h2>Essaouira FAQs</h2>
        </div>
        <div>
          <details>
            <summary>
              Can I ride directly from town?
            </summary>
            <p>
              Some routes begin on the outskirts. Check the first few kilometres
              if you prefer to avoid busy streets.
            </p>
          </details>
          <details>
            <summary>
              Is Essaouira flat?
            </summary>
            <p>
              The seafront is fairly level, but inland tracks roll over low hills
              and the wind can add considerable effort.
            </p>
          </details>
          <details>
            <summary>
              Can I cycle on the beach?
            </summary>
            <p>
              Soft sand makes progress difficult on ordinary tyres. Choose firm
              inland tracks and visit the beach on foot.
            </p>
          </details>
          <details>
            <summary>
              Is the argan countryside suitable for beginners?
            </summary>
            <p>
              Wide farm lanes can suit new riders. Ask about sandy sections and
              rough stone before selecting a loop.
            </p>
          </details>
          <details>
            <summary>
              Can I combine cycling with the medina?
            </summary>
            <p>
              Yes. Arrange secure storage after the ride and explore the narrow
              shopping lanes on foot.
            </p>
          </details>
          <details>
            <summary>
              How long should I stay?
            </summary>
            <p>
              Two nights give you a full riding day. Add another day to explore
              both the inland tracks and the coast.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/destinations/essaouira/");
