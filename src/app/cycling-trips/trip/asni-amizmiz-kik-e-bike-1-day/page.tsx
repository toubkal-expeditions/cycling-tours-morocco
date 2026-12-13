import TourPage, {
  Timeline,
  RideGallery,
  Elevation,
} from "@/components/TourPage";
import { getTour } from "@/data/tours";
const tour = getTour("asni-amizmiz-kik-e-bike-1-day");
const originalMetadata = {
  title: "Asni to Amizmiz by E-Bike via Kik · 1 day | Cycling Tours Morocco",
  description: "Climb towards Tizi Ouadou, traverse Kik and ride down towards the Amizmiz reservoir.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <TourPage tour={tour}>
        <h2 id="overview">Highlights</h2>
        <ul>
          <li>Asni</li>
          <li>Tizi Ouadou</li>
          <li>Kik Plateau</li>
          <li>Amizmiz</li>
        </ul>
        <h2>What awaits you</h2>
        <p>This electric bike option gives you time to stop on the open plateau above Asni. A succession of dips and rises links the villages. Adjusting the assistance on each rise helps riders with different climbing speeds stay together.</p>
        <p>Asni → Tizi Ouadou → Kik Plateau → Amizmiz</p>
        <h2>Day-by-day itinerary</h2>
        <Timeline tour={tour} />
        <p className="fine">
          Ask for the current distance and climbing estimate. The final route
          depends on trail conditions and your group.
        </p>
        <h2>Route</h2>
        <p>Route area · Asni</p>
        <iframe
          title="Route area near Asni"
          loading="lazy"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-8.510,31.000,-7.450,31.500&amp;layer=mapnik&amp;marker=31.25,-7.98"
        ></iframe>
        <p className="fine">
          Area map only. Confirm the meeting point with your
          guide.
        </p>
        <Elevation tour={tour} />
        <h2>Ride gallery</h2>
        <RideGallery tour={tour} />
        <div className="inout">
          <div>
            <h2>What’s included</h2>
            <p>Request confirmation of these services in your quote.</p>
            <ul className="">
              <li>Local cycling guide</li>
              <li>Water and lunch stops</li>
              <li>Transfers to the riding area</li>
              <li>Mechanical support</li>
            </ul>
          </div>
          <div>
            <h2>Not included</h2>
            <p>Budget separately unless your quote includes them.</p>
            <ul className="minus">
              <li>Flights and travel insurance</li>
              <li>E-MTB hire and personal equipment</li>
              <li>Personal expenses and tips</li>
            </ul>
          </div>
        </div>
        <div className="inout">
          <div>
            <h2>What to bring</h2>
            <ul className="pack">
              <li>Cycling shoes and helmet</li>
              <li>Water bottles and snacks</li>
              <li>Windproof layer</li>
              <li>Sunglasses and sunscreen</li>
            </ul>
          </div>
          <div>
            <h2>Season</h2>
            <p>
              Consider spring or autumn. Check mountain pass conditions before
              fixing your dates.
            </p>
          </div>
        </div>
        <h2>Practical details</h2>
        <dl className="info">
          <div>
            <dt>Starting area</dt>
            <dd>Marrakech</dd>
          </div>
          <div>
            <dt>Destinations</dt>
            <dd>
              <a href="/destinations/marrakech/">Marrakech</a> ·{" "}
              <a href="/destinations/atlas-mountains/">Atlas Mountains</a>
            </dd>
          </div>
          <div>
            <dt>Terrain</dt>
            <dd>Village tracks and connecting roads</dd>
          </div>
          <div>
            <dt>Group size</dt>
            <dd>
              Tell us how many riders are travelling for a tailored quote.
            </dd>
          </div>
          <div>
            <dt>Bike</dt>
            <dd>Electric mountain bike</dd>
          </div>
          <div>
            <dt>Difficulty</dt>
            <dd>
              {tour.level} · Ask about the steepest climb and most technical descent.
            </dd>
          </div>
          <div>
            <dt>Best time</dt>
            <dd>
              Ask about conditions for your preferred month before fixing dates.
            </dd>
          </div>
        </dl>
        <h2>Questions about this tour</h2>
        <details>
          <summary>Can I request a conventional MTB instead?</summary>
          <p>The Asni to Amizmiz Valley listing also covers conventional bikes. Tell us which bike each rider prefers when requesting the itinerary.</p>
        </details>
        <details>
          <summary>Is an E-MTB included?</summary>
          <p>Request a separate rental quote with the bike model, frame size and battery capacity. Include your height and preferred pedals in the enquiry.</p>
        </details>
        <details>
          <summary>How should I plan battery use?</summary>
          <p>Check the longest climb and ask where you can regroup if the battery runs low.</p>
        </details>
        <details>
          <summary>Where do we meet?</summary>
          <p>
            The suggested start is Marrakech. Ask for the exact meeting point
            and any hotel transfer costs in your quote.
          </p>
        </details>
      </TourPage>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/cycling-trips/trip/asni-amizmiz-kik-e-bike-1-day/");
