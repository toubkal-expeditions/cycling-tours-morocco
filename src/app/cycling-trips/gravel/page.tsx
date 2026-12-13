import styles from "../guide.module.css";
import TourCard from "@/components/TourCard";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Gravel | Cycling Tours Morocco",
  description: "Link the dirt roads of the Atlas, the open tracks of Agafay and quiet stretches of tarmac on a gravel bike.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img src={photo("/cycling-trips/gravel/", "/view7.webp")} alt="" />
        <div>
          <div className="tag">Cycling Trips</div>
          <h1>Gravel</h1>
          <p>Link the dirt roads of the Atlas, the open tracks of Agafay and quiet stretches of tarmac on a gravel bike.</p>
        </div>
      </div>
      <section className={styles.guide}>
        <div>
          <div className="tag">Riding guide</div>
          <h2>Gravel cycling in Morocco</h2>
        </div>
        <div>
          <p>Some of the most rewarding gravel riding in Morocco starts where a paved village road ends. A dirt track continues past the last houses, follows an irrigation channel and climbs towards a saddle. On the other side, a surfaced road carries you down into the next valley. Being able to join those stretches together gives you an extraordinary choice of ways through the mountains.</p>
          <h3>What are Moroccan pistes like?</h3>
          <p>A piste is an unpaved road. Around Agafay, firm earth can give way to loose stones in a dry riverbed. In the central High Atlas around Aït Bouguemez, farm tracks run beside cultivated fields before climbing onto rockier, more exposed ground. A heavily corrugated stretch can slow the whole group, even when the elevation profile looks almost flat.</p>
          <h3>Who will enjoy gravel riding here?</h3>
          <p>Road cyclists who enjoy covering distance and mountain bikers who like long, steady climbs often feel equally at home on these roads. For a first gravel holiday, look for a mix of tarmac and compact dirt. If your favourite days involve hours away from towns, the longer crossings between Atlas valleys offer more solitude and fewer places to refill bottles.</p>
          <h3>Choosing a bike for the surface</h3>
          <p>Ask which part of the ride has the roughest ground. Wide tyres with room to absorb repeated bumps make a bigger difference on stony pistes than a few extra gears for fast road sections. If the route involves long stretches of broken rock or narrow stepped paths, a mountain bike may be the more comfortable choice.</p>
        </div>
      </section>
      <section>
        <div className="tag">Explore the routes</div>
        <h2>Gravel tours</h2>
        <div className="grid">
          <TourCard slug="tizi-ntest-gravel-crossing-5-day" />
        </div>
        <br />
        <a className="btn" href="/tailor-made/?area=gravel">
          Customise a trip <b>→</b>
        </a>
      </section>
      <section className={styles.faq}>
        <div>
          <div className="tag">Before you ride</div>
          <h2>Gravel cycling FAQs</h2>
        </div>
        <div>
          <details>
            <summary>How much of the crossing is off-road?</summary>
            <p>
              The itinerary combines gravel tracks with paved connecting roads.
              The exact split depends on the chosen alignment and current track
              conditions. Request a surface breakdown for each stage if you have
              a preference.
            </p>
          </details>
          <details>
            <summary>How far is the five-day gravel trip?</summary>
            <p>
              The listed stages total approximately 257 km and 3,210 m of
              ascent. Daily distances are 65 km, 42 km, 45 km, 85 km and 20 km.
            </p>
          </details>
          <details>
            <summary>Can I ride the route on a road bike?</summary>
            <p>
              Narrow road tyres can be limiting on loose or stony tracks. For an
              all-tarmac option, see the{" "}
              <a href="/cycling-trips/trip/tizi-ntest-road-climb-1-day/">
                Tizi n’Test Road Climb
              </a>
              .
            </p>
          </details>
          <details>
            <summary>What should I check on my gravel bike?</summary>
            <p>
              Consider tyre clearance, tread and your lowest climbing gear. Give
              the guide your bike model and current tyre width so you can
              discuss the roughest stretches before packing.
            </p>
          </details>
          <details>
            <summary>Is this a self-supported bikepacking trip?</summary>
            <p>
              The route description does not specify a luggage arrangement. Ask
              whether bags travel separately and how much you will need to carry
              on the bike each day.
            </p>
          </details>
          <details>
            <summary>How do I get back to Marrakech from Taroudant?</summary>
            <p>
              The listed ride ends in Taroudant. Include your onward destination
              and preferred departure time in your enquiry so a return transfer
              can be discussed and priced.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/cycling-trips/gravel/");
