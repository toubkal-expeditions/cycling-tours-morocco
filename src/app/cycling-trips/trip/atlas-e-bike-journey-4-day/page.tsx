import TourPage, {
  Timeline,
  RideGallery,
  Elevation,
} from "@/components/TourPage";
import { getTour } from "@/data/tours";
const tour = getTour("atlas-e-bike-journey-4-day");
const originalMetadata = {
  title: "Atlas E-Bike Journey | Cycling Tours Morocco",
  description:
    "Ride from the walnut groves of Asni to the open desert at Agafay.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <TourPage tour={tour}>
        <h2 id="overview">Highlights</h2>
        <ul className="">
          <li>Asni to Imlil</li>
          <li>Tamatert pass</li>
          <li>Kik Plateau</li>
          <li>Village tracks and unpaved lanes</li>
          <li>Moderate riding · Electric mountain bike</li>
        </ul>
        <h2>What awaits you</h2>
        <p>
          {tour.description} The ride starts in Asni and covers around 148 km
          with 3,100 m of climbing.
        </p>
        <p>
          The itinerary includes 4 riding days. Electric assistance helps on
          climbs. The surface still matters on the way down. Tell us about your
          off-road experience and ask about battery range and charging for your
          dates.
        </p>
        <h2>Day-by-day itinerary</h2>
        <Timeline tour={tour} />
        <p className="fine">
          Distances and ascent are estimates. The final route depends on trail
          conditions and your group.
        </p>
        <h2>Route</h2>
        <p>Starting area · Asni</p>
        <iframe
          title="Starting area near Asni"
          loading="lazy"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-8.510,31.000,-7.450,31.500&amp;layer=mapnik&amp;marker=31.25,-7.98"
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
              <li>Accommodation and luggage transfers</li>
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
              <li>Single room supplements</li>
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
            <dd>Asni</dd>
          </div>
          <div>
            <dt>Destinations</dt>
            <dd>
              <a href="/destinations/atlas-mountains/">Atlas Mountains</a> ·{" "}
              <a href="/destinations/imlil/">Imlil</a> ·{" "}
              <a href="/destinations/agafay/">Agafay</a>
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
            <dd>Moderate · Steady riding with time to regroup.</dd>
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
            Moderate. Steady riding with time to regroup. The most climbing on a
            single day is about 1,000 m.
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
            The suggested start is Asni. Ask for the exact meeting point and any
            hotel transfer costs in your quote.
          </p>
        </details>
      </TourPage>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/cycling-trips/trip/atlas-e-bike-journey-4-day/");
