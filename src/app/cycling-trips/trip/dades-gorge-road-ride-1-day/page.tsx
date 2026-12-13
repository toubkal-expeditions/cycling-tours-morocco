import TourPage, {
  Timeline,
  RideGallery,
  Elevation,
} from "@/components/TourPage";
import { getTour } from "@/data/tours";
const tour = getTour("dades-gorge-road-ride-1-day");
const originalMetadata = {
  title: "Dadès Gorge Road Ride | Cycling Tours Morocco",
  description:
    "Climb the stacked bends of Tissadrine and follow the gorge towards Msemrir.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <TourPage tour={tour}>
        <h2 id="overview">Highlights</h2>
        <ul className="">
          <li>Tissadrine switchbacks</li>
          <li>Paved roads</li>
          <li>Challenging riding · Road bike</li>
        </ul>
        <h2>What awaits you</h2>
        <p>
          {tour.description} The ride starts in Boumalne Dadès and covers around
          110 km with 1,600 m of climbing.
        </p>
        <p>
          The route follows paved roads. Allow time for stops and a change of
          pace on exposed stretches. Tell us about your usual climbing days so
          we can suggest suitable gearing.
        </p>
        <h2>Day-by-day itinerary</h2>
        <Timeline tour={tour} />
        <p className="fine">
          Distances and ascent are estimates. The final route depends on trail
          conditions and your group.
        </p>
        <h2>Route</h2>
        <p>Starting area · Boumalne Dadès</p>
        <iframe
          title="Starting area near Boumalne Dadès"
          loading="lazy"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-6.520,31.120,-5.460,31.620&amp;layer=mapnik&amp;marker=31.37,-5.99"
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
            <dd>Boumalne Dadès</dd>
          </div>
          <div>
            <dt>Destinations</dt>
            <dd>Dadès Valley</dd>
          </div>
          <div>
            <dt>Terrain</dt>
            <dd>Paved roads</dd>
          </div>
          <div>
            <dt>Group size</dt>
            <dd>
              Tell us how many riders are travelling for a tailored quote.
            </dd>
          </div>
          <div>
            <dt>Bike</dt>
            <dd>Road bike</dd>
          </div>
          <div>
            <dt>Difficulty</dt>
            <dd>
              Challenging · Expect sustained paved climbs and long descents.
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
          <summary>How difficult is this ride?</summary>
          <p>
            Challenging. Expect sustained paved climbs and long descents. The
            most climbing on a single day is about 1,600 m.
          </p>
        </details>
        <details>
          <summary>Can I bring my own bike?</summary>
          <p>
            Select “Bringing my own bike” below and include the model and tyre
            size in your notes. The proposed bike for this route is a road bike.
          </p>
        </details>
        <details>
          <summary>Where do we meet?</summary>
          <p>
            The suggested start is Boumalne Dadès. Ask for the exact meeting
            point and any hotel transfer costs in your quote.
          </p>
        </details>
      </TourPage>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/cycling-trips/trip/dades-gorge-road-ride-1-day/");
