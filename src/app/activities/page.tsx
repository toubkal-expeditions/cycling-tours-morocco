import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Beyond cycling | Cycling Tours Morocco",
  description: "Plan a rest day around the places you pass on your ride.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img src={photo("/activities/", "/ride3.webp")} alt="" />
        <div>
          <div className="tag">Cycling Tours Morocco</div>
          <h1>Beyond cycling</h1>
          <p>Plan a rest day around the places you pass on your ride.</p>
        </div>
      </div>
      <section>
        <div className="tag">Off the bike</div>
        <h2>Three ways to spend a day</h2>
        <div className="grid">
          <a className="card" href="/destinations/imlil/">
            <img
              loading="lazy"
              src={photo("/destinations/imlil/", "/ride3.webp")}
              alt=""
            />
            <div className="pad">
              <small>Imlil</small>
              <h3>Walk the terraces ↗</h3>
              <p>
                Follow the village paths towards Aroumd and stop for lunch
                overlooking the valley.
              </p>
            </div>
          </a>
          <a className="card" href="/destinations/marrakech/">
            <img
              loading="lazy"
              src={photo("/destinations/marrakech/", "/view1.webp")}
              alt=""
            />
            <div className="pad">
              <small>Marrakech</small>
              <h3>Explore the medina ↗</h3>
              <p>
                Visit the workshops and spice stalls in the cool of the morning,
                then find a roof terrace for tea.
              </p>
            </div>
          </a>
          <a className="card" href="/destinations/essaouira/">
            <img
              loading="lazy"
              src={photo("/destinations/essaouira/", "/view0.webp")}
              alt=""
            />
            <div className="pad">
              <small>Essaouira</small>
              <h3>Spend a day by the sea ↗</h3>
              <p>
                Walk the harbour and ramparts, then head to the beach for a slow
                afternoon.
              </p>
            </div>
          </a>
        </div>
        <br />
        <a className="btn" href="/tailor-made/">
          Plan a private trip <b>→</b>
        </a>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/activities/");
