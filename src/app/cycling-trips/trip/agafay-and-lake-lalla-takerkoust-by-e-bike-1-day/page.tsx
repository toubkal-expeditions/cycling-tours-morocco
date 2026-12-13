import TourPage, {
  Timeline,
  RideGallery,
  Elevation,
} from "@/components/TourPage";
import { getTour } from "@/data/tours";
const tour = getTour("agafay-and-lake-lalla-takerkoust-by-e-bike-1-day");
const originalMetadata = {
  title: "Agafay and Lake Lalla Takerkoust by E-Bike | Cycling Tours Morocco",
  description:
    "Combine the pale ridges of the stone desert with a lakeside ride.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <TourPage tour={tour}>
        <h2 id="overview">Highlights</h2>
        <ul className="">
          <li>Agafay lakeside circuit</li>
          <li>Village tracks and unpaved lanes</li>
          <li>Easy riding · Electric mountain bike</li>
        </ul>
        <h2>What awaits you</h2>
        <p>
          {tour.description} The ride starts in Agafay and covers around 35 km
          with 450 m of climbing.
        </p>
        <p>
          Electric assistance helps on climbs. The surface still matters on the
          way down. Tell us about your off-road experience and ask about battery
          range and charging for your dates.
        </p>
        <h2>Day-by-day itinerary</h2>
        <Timeline tour={tour} />
        <p className="fine">
          Distances and ascent are estimates. The final route depends on trail
          conditions and your group.
        </p>
        <h2>Route</h2>
        <p>Starting area · Agafay</p>
        <iframe
          title="Starting area near Agafay"
          loading="lazy"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-8.740,31.230,-7.680,31.730&amp;layer=mapnik&amp;marker=31.48,-8.21"
        ></iframe>
        <p className="fine">
          Approximate starting area only. Confirm the meeting point with your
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
              <li>Bike rental and personal equipment</li>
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
            <p>Consider the cooler months from October to April.</p>
          </div>
        </div>
        <h2>Practical details</h2>
        <dl className="info">
          <div>
            <dt>Starting area</dt>
            <dd>Agafay</dd>
          </div>
          <div>
            <dt>Destinations</dt>
            <dd>
              <a href="/destinations/agafay/">Agafay</a> ·{" "}
              <a href="/destinations/marrakech/">Marrakech</a>
            </dd>
          </div>
          <div>
            <dt>Terrain</dt>
            <dd>Village tracks and unpaved lanes</dd>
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
            <dd>Easy · Short stages with gentle climbs.</dd>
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
          <summary>How difficult is this ride?</summary>
          <p>
            Easy. Short stages with gentle climbs. The most climbing on a single
            day is about 450 m.
          </p>
        </details>
        <details>
          <summary>Can I bring my own bike?</summary>
          <p>
            Select “Bringing my own bike” below and include the model and tyre
            size in your notes. The proposed bike for this route is a electric
            mountain bike.
          </p>
        </details>
        <details>
          <summary>Where do we meet?</summary>
          <p>
            The suggested start is Agafay. Ask for the exact meeting point and
            any hotel transfer costs in your quote.
          </p>
        </details>
      </TourPage>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/cycling-trips/trip/agafay-and-lake-lalla-takerkoust-by-e-bike-1-day/");
