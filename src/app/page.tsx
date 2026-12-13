import Hero from "@/components/Hero";
import TourCard from "@/components/TourCard";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Guided bike tours in Morocco | Cycling Tours Morocco",
  description:
    "Explore Morocco by mountain bike, E-MTB, gravel or road bike. Compare guided rides through the Atlas Mountains, Agafay and the Atlantic coast.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <Hero />
      <section className="rideChoice" aria-labelledby="chooseRide">
        <div className="choiceLabel">Start here</div>
        <h2 id="chooseRide">Choose your Morocco cycling trip</h2>
        <p>Four ways to ride Morocco. Choose the trip that fits your dates, your group and the way you like to ride.</p>
        <div className="choiceGrid">
          {[
            ["Cycling holidays","Spend several days riding Atlas trails, desert tracks or coastal roads by mountain bike, e-bike, gravel bike or road bike.","Browse cycling holidays","/cycling-trips/","M2 20 10 5l4 8 3-5 6 12H2Zm5-9 3 2 2-3"],
            ["Day rides","Have a day free in Marrakech? Compare a climb above Imlil, a family ride near Asni and an e-bike trip through Agafay.","Explore day rides","/journal/day-trips-from-marrakech/","M2 19h20M4 22h16M6 16a6 6 0 0 1 12 0M12 3v4M3 7l3 3m15-3-3 3M1 15h2m18 0h2"],
            ["Private trips","Pick your dates, daily distance and preferred terrain. Plan a route for yourself, your partner or a small group of friends.","Plan a private trip","/tailor-made/","M7 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM7 6h11a3 3 0 0 1 0 6H6a3 3 0 0 0 0 6h11m5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z"],
            ["Group tours","Organising a ride for a club or a larger group? Share your rider numbers, experience and bike rental needs for a group quote.","Request a group quote","/contact/","M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M17 4a4 4 0 0 1 0 7m1 3q4 1 4 6"]
          ].map(([name,copy,label,href,icon])=>(
            <a key={href} href={href}>
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icon}/></svg>
              <h3>{name}</h3><p>{copy}</p><span>{label} <b aria-hidden="true">→</b></span>
            </a>
          ))}
        </div>
        <div className="choiceNote">Have specific dates in mind? <a href="/plan-your-trip/">Check availability with our team</a></div>
        <style>{`
        .rideChoice{background:white;color:#1c1916;padding:clamp(50px,6vw,110px) max(4%,(100% - 1600px)/2)}
        .rideChoice .choiceLabel,.choiceGrid span{display:flex;align-items:center;gap:12px;text-transform:uppercase;letter-spacing:.13em;font:700 12px/1.5 Arial;color:#ae401b;letter-spacing:.13em}
        .rideChoice .choiceLabel:before{content:"";width:40px;height:1px;background:currentColor}
        .rideChoice h2{margin:20px 0 22px;font:750 clamp(36px,3.75vw,66px)/1.08 Arial;letter-spacing:-.045em;color:inherit}
        .rideChoice p,.rideChoice .choiceNote{margin:0;color:#70675e;font:400 clamp(16px,1.13vw,20px)/1.62 Arial}
        .rideChoice>p{font-size:clamp(18px,1.5vw,25px);max-width:36em}
        .rideChoice .choiceGrid{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(15px,1.3vw,26px);margin:clamp(30px,3.5vw,62px) 0 28px}
        .choiceGrid>a{display:flex;flex-direction:column;padding:clamp(22px,2vw,38px);border:1px solid #e4d8c4;background:#f7f2e8;border-radius:5px;transition:background .2s,border-color .2s}
        .choiceGrid>a:hover,.choiceGrid>a:focus-visible{background:#fff8eb;border-color:#b84b21}
        .choiceGrid svg{color:#bb4920}
        .choiceGrid h3{color:#1c1916;font:700 clamp(23px,1.65vw,30px)/1.15 Arial;letter-spacing:-.03em;margin:24px 0 15px}
        .choiceGrid span{margin-top:auto;padding-top:38px;gap:8px;font-size:clamp(11px,.8vw,14px)}
        .choiceGrid b{font:22px/1 Arial}
        .choiceNote a{color:#af421b;font:inherit;text-decoration:underline;text-underline-offset:4px}
        @media(max-width:1100px){.rideChoice .choiceGrid{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:620px){.rideChoice .choiceGrid{grid-template-columns:1fr}.rideChoice{padding-inline:6%}.choiceGrid span{padding-top:24px}}
        `}</style>
      </section>
      <section className="welcome">
        <div>
          <div className="tag">Cycling Tours Morocco</div>
          <h2>From the High Atlas to the Atlantic</h2>
        </div>
        <div>
          <p>
            From Marrakech, you can see the High Atlas long before you reach the
            first climb. By bike, you notice where the plain ends. The road
            starts to follow the river, orchards fill the valley floor and the
            shortest way between two villages is often a narrow trail across the
            hillside. That choice between the winding road and the direct trail
            is part of what makes Morocco such a rewarding place to cycle.
          </p>
          <p>
            Around Imlil, mountain bikers can climb on wide dirt tracks and
            descend on rocky paths between terraces. A road cyclist in the same
            mountains might spend the morning climbing a single pass, with every
            bend opening a wider view back down the valley. For riders who like
            a little of both, a gravel bike connects the paved roads with the
            old tracks that run beyond the villages.
          </p>
          <p>
            The landscape changes again south of the High Atlas. Near Tafraoute,
            pink granite boulders rise above almond groves. Farther east, the
            dark ridges of Jebel Saghro give way to the palms of the Drâa
            Valley. Along the Atlantic, fishing harbours and stretches of open
            coast break up the ride, and the direction of the wind can matter as
            much as the hills.
          </p>
          <p>
            When planning a cycling holiday in Morocco, start with a day you
            enjoyed on your bike at home. How long did you spend climbing? Did
            you look forward to the rough sections or prefer a smooth descent?
            Those details help us suggest the right terrain, whether you have a
            day outside Marrakech or a week to ride from one valley to the next.
          </p>
        </div>
      </section>
      <section>
        <div className="tag">The collection</div>
        <h2>Signature cycling tours</h2>
        <div className="grid">
          <TourCard slug="imlil-and-tizi-ntamatert-1-day" />
          <TourCard slug="toubkal-trails-via-imlil-and-azzaden-3-day" />
          <TourCard slug="atlas-e-bike-journey-4-day" />
          <TourCard slug="tizi-ntest-gravel-crossing-5-day" />
          <TourCard slug="anti-atlas-from-tafraoute-to-ait-mansour-7-day" />
          <TourCard slug="atlas-to-sahara-expedition-10-day" />
        </div>
        <br />
        <a className="btn" href="/cycling-trips/">
          All cycling trips <b>→</b>
        </a>
      </section>
      <section className="places">
        <h2>Pick your cycling destination</h2>
        <p>
          Follow the trails above Imlil, cross the stone desert or ride beside
          the Atlantic. Explore nine places to cycle in Morocco.
        </p>
        <div className="mosaic">
          <a href="/destinations/atlas-mountains/">
            <img
              loading="lazy"
              src={photo("/destinations/atlas-mountains/", "/atlas.webp")}
              alt=""
            />
            <span>
              Atlas Mountains<small>Explore &nbsp; ↗</small>
            </span>
          </a>
          <a href="/destinations/toubkal/">
            <img
              loading="lazy"
              src={photo("/destinations/toubkal/", "/ride0.webp")}
              alt=""
            />
            <span>
              Toubkal<small>Explore &nbsp; ↗</small>
            </span>
          </a>
          <a href="/destinations/agafay/">
            <img
              loading="lazy"
              src={photo("/destinations/agafay/", "/view7.webp")}
              alt=""
            />
            <span>
              Agafay<small>Explore &nbsp; ↗</small>
            </span>
          </a>
          <a href="/destinations/imlil/">
            <img
              loading="lazy"
              src={photo("/destinations/imlil/", "/ride3.webp")}
              alt=""
            />
            <span>
              Imlil<small>Explore &nbsp; ↗</small>
            </span>
          </a>
          <a href="/destinations/marrakech/">
            <img
              loading="lazy"
              src={photo("/destinations/marrakech/", "/view1.webp")}
              alt=""
            />
            <span>
              Marrakech<small>Explore &nbsp; ↗</small>
            </span>
          </a>
          <a href="/destinations/essaouira/">
            <img
              loading="lazy"
              src={photo("/destinations/essaouira/", "/view0.webp")}
              alt=""
            />
            <span>
              Essaouira<small>Explore &nbsp; ↗</small>
            </span>
          </a>
          <a href="/destinations/atlantic-coast/">
            <img
              loading="lazy"
              src={photo("/destinations/atlantic-coast/", "/ride2.webp")}
              alt=""
            />
            <span>
              Atlantic Coast<small>Explore &nbsp; ↗</small>
            </span>
          </a>
          <a href="/destinations/anti-atlas/">
            <img
              loading="lazy"
              src={photo("/destinations/anti-atlas/", "/view4.webp")}
              alt=""
            />
            <span>
              Anti Atlas<small>Explore &nbsp; ↗</small>
            </span>
          </a>
          <a href="/destinations/desert/">
            <img
              loading="lazy"
              src={photo("/destinations/desert/", "/view2.webp")}
              alt=""
            />
            <span>
              Desert<small>Explore &nbsp; ↗</small>
            </span>
          </a>
        </div>
      </section>
      <section className="collection">
        <div className="tag">01 / 05 · Cycling trips</div>
        <div className="row">
          <h2>Day rides</h2>
          <a href="/cycling-trips/">All tours ↗</a>
        </div>
        <p>
          A single day in the Atlas can mean an easy morning among the orchards
          of Asni or hours of careful riding on the rocky paths above Azzaden.
          If you only have a day, choose by the kind of descent you enjoy. A
          short, steep trail can take longer to ride than a wide track twice its
          length.
        </p>
        <div className="grid">
          <TourCard slug="imlil-and-tizi-ntamatert-1-day" />
          <TourCard slug="kik-plateau-to-ouirgane-1-day" />
          <TourCard slug="tizi-nmzik-and-azzaden-enduro-1-day" />
          <TourCard slug="oukaimeden-to-ourika-1-day" />
          <TourCard slug="asni-family-valley-ride-1-day" />
          <TourCard slug="tafraoute-painted-rocks-1-day" />
          <TourCard slug="asni-amizmiz-valley-mtb-1-day" />
          <TourCard slug="imlil-enduro-day-marrakech-1-day" />
          <TourCard slug="ourika-valley-cycling-adventure-1-day" />
        </div>
      </section>
      <section className="collection">
        <div className="tag">02 / 05 · Cycling trips</div>
        <div className="row">
          <h2>E-MTB tours</h2>
          <a href="/cycling-trips/e-mtb/">All E-MTB tours ↗</a>
        </div>
        <p>
          In Agafay, each dry riverbed brings a short climb back onto the ridge.
          Above Asni, the uphill stretches can last for kilometres. Electric
          assistance lets you adjust your effort as the ground changes, making
          it easier for friends who climb at different speeds to stay together
          and enjoy the views from the top.
        </p>
        <div className="grid">
          <TourCard slug="agafay-and-lake-lalla-takerkoust-by-e-bike-1-day" />
          <TourCard slug="toubkal-e-mtb-from-marrakech-1-day" />
          <TourCard slug="atlas-e-bike-journey-4-day" />
          <TourCard slug="atlas-berber-valley-e-bike-2-day" />
          <TourCard slug="luxury-agafay-atlas-e-bike-6-day" />
          <TourCard slug="south-morocco-e-bike-adventure-8-day" />
        </div>
      </section>
      <section className="collection">
        <div className="tag">03 / 05 · Cycling trips</div>
        <div className="row">
          <h2>Gravel cycling</h2>
          <a href="/cycling-trips/">All tours ↗</a>
        </div>
        <p>
          In Morocco, a piste is an unpaved road. Some are smooth enough to ride
          side by side for miles, while others narrow into stony tracks as they
          climb away from the valley. A gravel bike gives you the freedom to
          follow those roads between villages and settle back into a steady
          rhythm when the tarmac returns.
        </p>
        <div className="grid">
          <TourCard slug="tizi-ntest-gravel-crossing-5-day" />
        </div>
      </section>
      <section className="collection">
        <div className="tag">04 / 05 · Cycling trips</div>
        <div className="row">
          <h2>Multi-day mountain biking</h2>
          <a href="/cycling-trips/mtb/">All MTB tours ↗</a>
        </div>
        <p>
          Crossing the Atlas by mountain bike gives you time to get to know a
          valley from both sides. You might spend the afternoon descending
          through juniper and loose rock, then look back at the same trail from
          the opposite slope the next morning. For a longer trip, consider how
          many days in a row you enjoy technical riding.
        </p>
        <div className="grid">
          <TourCard slug="toubkal-trails-via-imlil-and-azzaden-3-day" />
          <TourCard slug="essaouira-argan-forest-and-atlantic-coast-4-day" />
          <TourCard slug="high-atlas-singletrack-5-day" />
          <TourCard slug="middle-atlas-cedar-forests-5-day" />
          <TourCard slug="ait-bouguemez-happy-valley-6-day" />
          <TourCard slug="atlas-enduro-week-7-day" />
          <TourCard slug="anti-atlas-from-tafraoute-to-ait-mansour-7-day" />
          <TourCard slug="grand-atlas-traverse-to-ait-ben-haddou-8-day" />
          <TourCard slug="jebel-saghro-and-dades-gorge-8-day" />
          <TourCard slug="atlas-to-sahara-expedition-10-day" />
          <TourCard slug="atlas-mountains-mtb-2-day" />
          <TourCard slug="saghro-mtb-challenge-7-day" />
          <TourCard slug="atlas-mountains-to-atlantic-mtb-9-day" />
          <TourCard slug="atlas-mountains-sahara-mtb-9-day" />
          <TourCard slug="atlas-mountains-luxury-cycling-9-day" />
        </div>
      </section>
      <section className="collection">
        <div className="tag">05 / 05 · Cycling trips</div>
        <div className="row">
          <h2>Road cycling tours</h2>
          <a href="/cycling-trips/road-cycling/">All road tours ↗</a>
        </div>
        <p>
          On the road to Tizi n’Test, the challenge is finding a pace you can
          hold all the way to the pass. In the Dadès Gorge, a series of hairpins
          packs the climbing into a few tight bends. For riders who prefer long
          stretches at a steady pace, the Atlantic coast offers rolling roads
          between fishing towns, with the sea breeze often setting the tempo.
        </p>
        <div className="grid">
          <TourCard slug="tizi-ntest-road-climb-1-day" />
          <TourCard slug="dades-gorge-road-ride-1-day" />
          <TourCard slug="around-toubkal-by-road-bike-6-day" />
          <TourCard slug="marrakech-and-atlas-road-cycling-3-day" />
          <TourCard slug="casablanca-to-safi-by-road-bike-4-day" />
          <TourCard slug="imperial-cities-road-cycling-4-day" />
          <TourCard slug="atlas-marrakech-road-cycling-2-day" />
          <TourCard slug="atlas-mountains-road-cycling-4-day" />
          <TourCard slug="atlas-mountains-to-atlantic-coast-road-cycling-9-day" />
        </div>
      </section>
      <section id="about">
        <img
          src={photo("team", "/ride3.webp")}
          alt="Atlas village among green terraces"
        />
        <div>
          <div className="tag">Cycling Tours Morocco</div>
          <h2>From village to valley</h2>
          <p>
            Our favourite part of riding in Morocco is the stretch between
            villages. A gravel track slips through walnut groves, a tight bend
            reveals a whole valley, and there’s time to stop for tea before the
            next climb.
          </p>
          <p>
            Choose a day ride from Marrakech or plan a longer trip around your
            group’s pace, preferred terrain and time in the saddle.
          </p>
          <a className="btn" href="/plan-your-trip/">
            Design my ride →
          </a>
        </div>
      </section>
      <section id="guide">
        <div className="tag">Travel guide</div>
        <h2>Before you ride</h2>
        <details>
          <summary>Which bike suits my route?</summary>
          <p>
            Choose a mountain bike for rocky Atlas trails, a gravel bike for the
            wider Agafay tracks or a road bike for paved coastal routes. An
            e-MTB adds assistance on long climbs.
          </p>
        </details>
        <details>
          <summary>How difficult are the rides?</summary>
          <p>
            Moderate routes focus on steady riding and wider tracks.
            Intermediate trips add sustained climbs or loose surfaces. Choose
            advanced rides if you regularly descend rocky singletrack. Check the
            total distance and ascent on each tour.
          </p>
        </details>
        <details>
          <summary>Can we design a private itinerary?</summary>
          <p>
            Yes. Start with your dates, group size and a typical ride at home.
            Add the places you want to visit and whether you need bikes.
          </p>
          <a className="btn" href="/plan-your-trip/">
            Plan your ride
          </a>
        </details>
      </section>
      <section className="beyond">
        <img loading="lazy" src={photo("banner", "/atlas.webp")} alt="" />
        <h2>
          More adventures
          <br /> beyond mountain biking
        </h2>
        <p>
          Leave a day free for a walk through the terraces above Imlil, a
          morning in the souks of Marrakech or an afternoon beside the fishing
          boats in Essaouira.
        </p>
        <a className="btn" href="/activities/">
          Explore activities <b>→</b>
        </a>
      </section>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/");
