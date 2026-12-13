import styles from "./destination.module.css";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Destinations | Cycling Tours Morocco",
  description: "Compare nine Moroccan cycling destinations by terrain, season and the time you have available.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img src={photo("/destinations/", "/ride3.webp")} alt="" />
        <div>
          <div className="tag">Cycling Tours Morocco</div>
          <h1>Destinations</h1>
          <p>
            Compare nine Moroccan cycling destinations by terrain, season and the
            time you have available.
          </p>
        </div>
      </div>
      <section className={styles.guide}>
        <div>
          <div className="tag">Destination guide</div>
          <h2>Where to cycle in Morocco</h2>
        </div>
        <div>
          <p>
            A good way to choose a region is to picture the part of a ride you
            most look forward to. For a winding climb that lasts all morning,
            explore the Atlas Mountains. For a stretch of open road between
            fishing towns, follow the Atlantic. For a track that disappears
            between palms and canyon walls, look south to the Anti-Atlas.
          </p>
          <h3>
            One base or a journey between villages
          </h3>
          <p>
            Marrakech gives you a choice of day rides across several landscapes.
            Imlil puts you close to the climbing and the trails around Toubkal.
            Essaouira pairs short inland loops with time beside the ocean. If you
            like waking up somewhere different each day, consider a longer
            crossing through the southern valleys.
          </p>
          <h3>
            Choosing by season
          </h3>
          <p>
            Cooler months favour the exposed hills of Agafay and the south. As
            temperatures rise, explore higher valleys or the coast. Wind, snow and
            the condition of unpaved roads can change the best choice for a
            particular week.
          </p>
        </div>
      </section>
      <section>
        <div className="tag">Explore Morocco</div>
        <h2>Nine places to ride</h2>
        <div className="grid">
          <a className="card" href="/destinations/atlas-mountains/">
            <img
              loading="lazy"
              src={photo("/destinations/atlas-mountains/", "/atlas.webp")}
              alt=""
            />
            <div className="pad">
              <small>Destination</small>
              <h3>Atlas Mountains ↗</h3>
              <p>Compare high passes, valley tracks and multi-day crossings.</p>
            </div>
          </a>
          <a className="card" href="/destinations/imlil/">
            <img
              loading="lazy"
              src={photo("/destinations/imlil/", "/ride3.webp")}
              alt=""
            />
            <div className="pad">
              <small>Destination</small>
              <h3>Imlil ↗</h3>
              <p>
                Start in the walnut groves and follow the trails above Imlil.
              </p>
            </div>
          </a>
          <a className="card" href="/destinations/toubkal/">
            <img
              loading="lazy"
              src={photo("/destinations/toubkal/", "/ride0.webp")}
              alt=""
            />
            <div className="pad">
              <small>Destination</small>
              <h3>Toubkal ↗</h3>
              <p>Ride the valleys beneath Toubkal.</p>
            </div>
          </a>
          <a className="card" href="/destinations/agafay/">
            <img
              loading="lazy"
              src={photo("/destinations/agafay/", "/view7.webp")}
              alt=""
            />
            <div className="pad">
              <small>Destination</small>
              <h3>Agafay ↗</h3>
              <p>Explore the stony ridges around Lake Lalla Takerkoust.</p>
            </div>
          </a>
          <a className="card" href="/destinations/marrakech/">
            <img
              loading="lazy"
              src={photo("/destinations/marrakech/", "/view1.webp")}
              alt=""
            />
            <div className="pad">
              <small>Destination</small>
              <h3>Marrakech ↗</h3>
              <p>Choose a day trip or a longer journey from Marrakech.</p>
            </div>
          </a>
          <a className="card" href="/destinations/essaouira/">
            <img
              loading="lazy"
              src={photo("/destinations/essaouira/", "/view0.webp")}
              alt=""
            />
            <div className="pad">
              <small>Destination</small>
              <h3>Essaouira ↗</h3>
              <p>Ride from the coast into argan country.</p>
            </div>
          </a>
          <a className="card" href="/destinations/atlantic-coast/">
            <img
              loading="lazy"
              src={photo("/destinations/atlantic-coast/", "/ride2.webp")}
              alt=""
            />
            <div className="pad">
              <small>Destination</small>
              <h3>Atlantic Coast ↗</h3>
              <p>Explore the paths and villages around Essaouira.</p>
            </div>
          </a>
          <a className="card" href="/destinations/anti-atlas/">
            <img
              loading="lazy"
              src={photo("/destinations/anti-atlas/", "/view4.webp")}
              alt=""
            />
            <div className="pad">
              <small>Destination</small>
              <h3>Anti Atlas ↗</h3>
              <p>Choose a short ride or a week around Tafraoute.</p>
            </div>
          </a>
          <a className="card" href="/destinations/desert/">
            <img
              loading="lazy"
              src={photo("/destinations/desert/", "/view2.webp")}
              alt=""
            />
            <div className="pad">
              <small>Destination</small>
              <h3>Desert ↗</h3>
              <p>Follow the southern tracks towards the oases and dunes.</p>
            </div>
          </a>
        </div>
      </section>
      <section className={styles.faq}>
        <div>
          <div className="tag">Before you ride</div>
          <h2>Choosing a destination FAQs</h2>
        </div>
        <div>
          <details>
            <summary>
              Which destination suits a first cycling holiday?
            </summary>
            <p>
              Consider lower valley tracks near Asni or shorter inland loops
              around Essaouira. Ask about surface and ascent.
            </p>
          </details>
          <details>
            <summary>
              How do I choose between Agafay and the Sahara?
            </summary>
            <p>
              Agafay offers rocky desert scenery near Marrakech. Allow several
              days for the journey south towards the dunes.
            </p>
          </details>
          <details>
            <summary>
              Where can I combine mountain biking and walking?
            </summary>
            <p>
              Imlil makes a convenient base for separate rides and walks in the
              Toubkal area.
            </p>
          </details>
          <details>
            <summary>
              Where should road cyclists look first?
            </summary>
            <p>
              Explore the Atlas for sustained climbs and the Atlantic Coast for
              longer rolling stages.
            </p>
          </details>
          <details>
            <summary>
              Can I combine two regions?
            </summary>
            <p>
              Yes. Marrakech and the Atlas pair easily. For a mountain and coast
              combination, allow time for the transfer.
            </p>
          </details>
          <details>
            <summary>
              What information helps with a custom trip?
            </summary>
            <p>
              Share your dates, preferred surface, a typical ride at home and how
              much time you want off the bike.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/destinations/");
