import TourCard from "@/components/TourCard";
import { photo } from "@/data/photos";

const originalMetadata = {
  title: "Cycling Trips | Cycling Tours Morocco",
  description:
    "Compare routes by bike, distance and climbing. Choose a day out or a multi-day journey.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <div className="hero inner">
        <img src={photo("/cycling-trips/", "/atlas.webp")} alt="" />
        <div>
          <div className="tag">Cycling Tours Morocco</div>
          <h1>Cycling Trips</h1>
          <p>
            Compare routes by bike, distance and climbing. Choose a day out or a
            multi-day journey.
          </p>
        </div>
      </div>
      <section>
        <div className="tag">Find your ride</div>
        <h2>All cycling trips</h2>
        <a className="btn" href="/cycling-trips/mtb/">
          MTB <b>→</b>
        </a>{" "}
        <a className="btn" href="/cycling-trips/e-mtb/">
          E-MTB <b>→</b>
        </a>{" "}
        <a className="btn" href="/cycling-trips/gravel/">
          Gravel <b>→</b>
        </a>{" "}
        <a className="btn" href="/cycling-trips/road-cycling/">
          Road cycling <b>→</b>
        </a>
        <br />
        <br />
        <div className="grid">
          <TourCard slug="imlil-and-tizi-ntamatert-1-day" />
          <TourCard slug="kik-plateau-to-ouirgane-1-day" />
          <TourCard slug="agafay-and-lake-lalla-takerkoust-by-e-bike-1-day" />
          <TourCard slug="tizi-nmzik-and-azzaden-enduro-1-day" />
          <TourCard slug="oukaimeden-to-ourika-1-day" />
          <TourCard slug="asni-family-valley-ride-1-day" />
          <TourCard slug="tafraoute-painted-rocks-1-day" />
          <TourCard slug="toubkal-e-mtb-from-marrakech-1-day" />
          <TourCard slug="toubkal-trails-via-imlil-and-azzaden-3-day" />
          <TourCard slug="atlas-e-bike-journey-4-day" />
          <TourCard slug="agafay-desert-e-bike-marrakech-1-day" />
          <TourCard slug="asni-amizmiz-kik-e-bike-1-day" />
          <TourCard slug="ouirgane-valley-e-bike-marrakech-1-day" />
          <TourCard slug="imlil-ikkiss-electric-bike-day-1-day" />
          <TourCard slug="atlas-berber-valley-e-bike-2-day" />
          <TourCard slug="atlas-mountains-e-bike-adventure-3-day" />
          <TourCard slug="morocco-e-bike-adventure-4-day" />
          <TourCard slug="atlas-electric-bike-adventure-5-day" />
          <TourCard slug="luxury-agafay-atlas-e-bike-6-day" />
          <TourCard slug="atlas-marrakech-e-bike-week-7-day" />
          <TourCard slug="atlas-mountains-tnirte-electric-bike-8-day" />
          <TourCard slug="luxury-atlas-mountains-e-bike-8-day" />
          <TourCard slug="south-morocco-e-bike-adventure-8-day" />
          <TourCard slug="high-atlas-e-bike-singletrack-8-day" />
          <TourCard slug="essaouira-argan-forest-and-atlantic-coast-4-day" />
          <TourCard slug="high-atlas-singletrack-5-day" />
          <TourCard slug="middle-atlas-cedar-forests-5-day" />
          <TourCard slug="tizi-ntest-gravel-crossing-5-day" />
          <TourCard slug="ait-bouguemez-happy-valley-6-day" />
          <TourCard slug="atlas-enduro-week-7-day" />
          <TourCard slug="anti-atlas-from-tafraoute-to-ait-mansour-7-day" />
          <TourCard slug="grand-atlas-traverse-to-ait-ben-haddou-8-day" />
          <TourCard slug="jebel-saghro-and-dades-gorge-8-day" />
          <TourCard slug="atlas-to-sahara-expedition-10-day" />
          <TourCard slug="asni-amizmiz-valley-mtb-1-day" />
          <TourCard slug="atlas-mountains-day-marrakech-1-day" />
          <TourCard slug="imlil-enduro-day-marrakech-1-day" />
          <TourCard slug="ourika-valley-cycling-adventure-1-day" />
          <TourCard slug="atlas-mountains-mtb-2-day" />
          <TourCard slug="atlas-morocco-cycling-adventure-3-day" />
          <TourCard slug="atlas-mountains-enduro-3-day" />
          <TourCard slug="atlas-mountain-biking-trails-3-day" />
          <TourCard slug="marrakech-atlas-mtb-4-day" />
          <TourCard slug="luxury-atlas-morocco-mtb-4-day" />
          <TourCard slug="atlas-mountains-bike-adventure-4-day" />
          <TourCard slug="atlas-marrakech-mountain-bike-5-day" />
          <TourCard slug="deluxe-atlas-mountains-mtb-7-day" />
          <TourCard slug="saghro-mtb-challenge-7-day" />
          <TourCard slug="atlas-mountains-bike-adventure-week-7-day" />
          <TourCard slug="atlas-enduro-trail-adventure-8-day" />
          <TourCard slug="atlas-mountains-mtb-adventure-8-day" />
          <TourCard slug="epic-morocco-atlas-singletrack-8-day" />
          <TourCard slug="morocco-singletrail-imlil-ijoukak-8-day" />
          <TourCard slug="atlas-mountains-luxury-cycling-9-day" />
          <TourCard slug="atlas-mountains-to-atlantic-mtb-9-day" />
          <TourCard slug="atlas-mountains-sahara-mtb-9-day" />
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
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/cycling-trips/");
