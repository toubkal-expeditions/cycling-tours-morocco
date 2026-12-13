import styles from "../journal.module.css";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Gravel vs Mountain Bike in Morocco | A Rider’s Guide",
  description: "Compare gravel and mountain bikes for Morocco’s pistes, Atlas passes and rocky descents using routes near Agafay, Imlil and Tizi n’Test.",
  openGraph: {
    type: "article",
    title: "Gravel vs Mountain Bike in Morocco | A Rider’s Guide",
    description: "Compare gravel and mountain bikes for Morocco’s pistes, Atlas passes and rocky descents using routes near Agafay, Imlil and Tizi n’Test.",
  },
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img
          src={photo(
            "/journal/choosing-between-gravel-and-mtb/",
            "/ride0.webp",
          )}
          alt=""
        />
        <div>
          <div className="tag">Journal</div>
          <h1>Gravel or MTB in Morocco?</h1>
          <p>A gravel bike or a mountain bike for the Atlas? The answer often lies on the far side of the pass.</p>
        </div>
      </div>
      <section>
        <a className={styles.back} href="/journal/">← Morocco Cycling Journal</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "BlogPosting", "headline": "Gravel or MTB in Morocco?", "description": "Compare gravel and mountain bikes for Morocco’s pistes, Atlas passes and rocky descents using routes near Agafay, Imlil and Tizi n’Test.", "inLanguage": "en", "publisher": {"@type": "Organization", "name": "Cycling Tours Morocco"}}) }} />
        <article className={styles.story}>
          <h2>Start with the descent</h2>
          <p>Imagine two riders climbing the same wide dirt road above a village. One plans to follow the road as it winds down the other side. The other wants to turn onto a narrow path that cuts across the switchbacks. They share a starting point, a climb and a view. They have good reasons to bring different bikes.</p>
          <p>If you enjoy covering long stretches of tarmac between unpaved roads, a gravel bike makes those connections feel like part of the ride. If you spend the climb looking for a rocky line back down, the wider tyres, suspension and flat bars of a mountain bike will earn their keep.</p>
          <h2>What does “piste” mean in Morocco?</h2>
          <p>A piste is an unpaved road. That description tells you very little about how fast you can ride it. Around <a href="/destinations/agafay/">Agafay</a>, a firm strip of packed earth can cross a shallow channel filled with loose stones. In the mountains, a road used by vehicles may have two worn wheel tracks with a ridge of rock between them.</p>
          <p>Ask for a recent photograph of the roughest stretch. Look for the size of the loose stones, the depth of any ruts and whether a continuous strip of firm ground runs through the picture. Then ask how long that section lasts. Walking a bike across one washed-out bend is a small interruption. Doing it every few minutes changes the whole day.</p>
          <h2>Two Atlas rides put the choice in perspective</h2>
          <p>The Tizi n’Test gravel crossing covers 257 km over five days. The third stage gains 1,000 m in 45 km on the approach past Tinmel. The following day covers 85 km with 550 m of climbing. Low gears matter on the shorter day, while a comfortable position for several hours in the saddle matters on the longer one.</p>
          <p>Now look at the <a href="/journal/a-day-above-imlil/">ride from Imlil to Asni</a>. At 32 km it is shorter than either stage. The deciding factor is the descent through the Imenane Valley. On narrow, uneven paths, a mountain bike gives you room to move around the bike and lets the front wheel absorb repeated knocks.</p>
          <h2>How to check the bike before you travel</h2>
          <p>For a gravel bike, start with the lowest gear. Think about a steep climb you know well and whether you could pedal it seated with a small bag on the bike. On loose ground, standing up to force a big gear can cost you traction. Check tyre clearance too, especially if you plan to fit wider tyres before leaving home.</p>
          <p>For an MTB, a hardtail is a practical choice for broad tracks and occasional rocky sections. If your week includes repeated technical descents, rear suspension can make a difference to how fresh you feel at the end of each day. When hiring, share your usual frame size, saddle height and pedal preference.</p>
          <h2>A useful test for mixed groups</h2>
          <p>Ask everyone to name the part of a familiar ride they would happily repeat. If one person picks the fast lane home and another picks the rough descent, look for a route with a choice of lines or a road alternative. Compare the <a href="/cycling-trips/gravel/">gravel routes</a> and <a href="/cycling-trips/mtb/">mountain bike routes</a> with that conversation in mind.</p>
          <h2>Frequently asked questions</h2>
          <details>
            <summary>Can I use a hardtail on a gravel holiday?</summary>
            <p>Often, yes. Check how much of the day is on tarmac and what pace the group expects. Fast-rolling tyres can make long paved links more comfortable.</p>
          </details>
          <details>
            <summary>Is an intermediate gravel ride like an intermediate MTB ride?</summary>
            <p>The two grades can describe different challenges. Ask for the longest climb on the gravel ride and the most technical descent on the MTB ride.</p>
          </details>
          <details>
            <summary>What if I am comfortable on gravel but new to singletrack?</summary>
            <p>Choose a route with broad dirt roads and short uneven sections first. A full afternoon of narrow mountain paths calls for a different set of skills.</p>
          </details>
        </article>
        <a
          className="btn"
          href="/cycling-trips/trip/tizi-ntest-gravel-crossing-5-day/"
        >
          Tizi n’Test Gravel Crossing · 5 days <b>→</b>
        </a>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/choosing-between-gravel-and-mtb/");
