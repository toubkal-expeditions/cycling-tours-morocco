import styles from "../destination.module.css";
import TourCard from "@/components/TourCard";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Anti Atlas | Cycling Tours Morocco",
  description: "Discover the granite hills of Tafraoute, the Ameln Valley and the palm-lined gorge of Aït Mansour.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img src={photo("/destinations/anti-atlas/", "/view4.webp")} alt="" />
        <div>
          <div className="tag">Destinations</div>
          <h1>Anti Atlas</h1>
          <p>
            Discover the granite hills of Tafraoute, the Ameln Valley and the
            palm-lined gorge of Aït Mansour.
          </p>
        </div>
      </div>
      <section className={styles.guide}>
        <div>
          <div className="tag">Destination guide</div>
          <h2>Cycling the Anti-Atlas</h2>
        </div>
        <div>
          <p>
            Around Tafraoute, pink granite rises in rounded stacks above small
            fields and houses. The rocks change colour as the sun moves, and a
            track that looked hidden in the morning can stand out clearly on the
            way back. The town makes a useful base for short loops before
            venturing farther into the mountains.
          </p>
          <h3>
            Granite tracks and almond groves
          </h3>
          <p>
            The Painted Rocks are a distinctive landmark on the open ground
            outside Tafraoute. Nearby tracks wind around boulders and cross
            pockets of loose sand. In the Ameln Valley, villages sit beneath a
            much steeper mountain face. Linking the two landscapes gives you a
            sense of the region without committing to a long crossing.
          </p>
          <h3>
            Descending into Aït Mansour
          </h3>
          <p>
            The approach to the gorge crosses exposed hills before the road drops
            between walls of rock. Palms crowd the valley floor and small
            cultivated plots follow the water. If you ride down from high ground,
            check how you will leave the gorge. A return by the same road puts a
            substantial climb late in the day.
          </p>
          <h3>
            The cooler months in southern Morocco
          </h3>
          <p>
            Autumn through spring offers a useful alternative when the higher
            Atlas passes are affected by snow. Mornings can be chilly before the
            sun reaches the valley. Almond blossom sometimes colours the terraces
            in late winter, although the timing changes each year. Allow time for
            stops in the villages as well as the open mountain sections.
          </p>
        </div>
      </section>
      <section>
        <div className="tag">Explore the routes</div>
        <h2>Anti Atlas tours</h2>
        <div className="grid">
          <TourCard slug="tafraoute-painted-rocks-1-day" />
          <TourCard slug="anti-atlas-from-tafraoute-to-ait-mansour-7-day" />
          <TourCard slug="around-toubkal-by-road-bike-6-day" />
          <TourCard slug="atlas-mountains-to-atlantic-coast-road-cycling-9-day" />
        </div>
        <br />
        <a className="btn" href="/tailor-made/?area=anti-atlas">
          Customise a trip <b>→</b>
        </a>
      </section>
      <section className={styles.faq}>
        <div>
          <div className="tag">Before you ride</div>
          <h2>Anti Atlas FAQs</h2>
        </div>
        <div>
          <details>
            <summary>
              Where is the best base for short loops?
            </summary>
            <p>
              Tafraoute puts you close to the granite landscapes and gives access
              to the Ameln Valley.
            </p>
          </details>
          <details>
            <summary>
              Can I see the Painted Rocks on a short ride?
            </summary>
            <p>
              Yes. Focus on the area outside Tafraoute and check the length of the
              sandy approaches.
            </p>
          </details>
          <details>
            <summary>
              Is Aït Mansour a flat oasis ride?
            </summary>
            <p>
              The valley floor has gentler sections, but reaching it from the
              surrounding hills can involve substantial elevation changes.
            </p>
          </details>
          <details>
            <summary>
              Does a gravel bike work here?
            </summary>
            <p>
              It suits firm village tracks and paved connections. An MTB is more
              comfortable on loose, broken ground.
            </p>
          </details>
          <details>
            <summary>
              Can I plan a visit for almond blossom?
            </summary>
            <p>
              Late winter is a possibility. Check local flowering conditions close
              to your dates because the timing varies.
            </p>
          </details>
          <details>
            <summary>
              How does it compare with the High Atlas?
            </summary>
            <p>
              Expect more exposed rocky hills and oasis valleys. Lower elevations
              still allow for long, demanding climbs.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/destinations/anti-atlas/");
