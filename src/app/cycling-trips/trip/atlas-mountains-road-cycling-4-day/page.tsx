import TourPage, {
  Timeline,
  RideGallery,
  Elevation,
} from "@/components/TourPage";
import { getTour } from "@/data/tours";
const tour = getTour("atlas-mountains-road-cycling-4-day");
const originalMetadata = {
  title: "Atlas Mountains Road Cycling · 4 days | Cycling Tours Morocco",
  description:
    "Ride the Oukaïmeden mountain road, climb towards Tizi n’Test and cross the Kik Plateau on the way back to Marrakech.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <TourPage tour={tour}>
        <h2 id="overview">Highlights</h2>
        <ul className="">
          <li>Oukaïmeden at approximately 2,600 m</li>
          <li>The descent through Sidi Fares</li>
          <li>Tinmel and the road to Tizi n’Test</li>
          <li>Ouirgane and the Kik Plateau</li>
          <li>Intermediate · Road bike</li>
        </ul>
        <h2>What awaits you</h2>
        <p>The first and third days are the centrepieces of this mountain itinerary. Oukaïmeden puts you high above the Ourika Valley on the opening afternoon. Two days later the road beyond Tinmel twists towards a saddle overlooking the southern slopes.</p>
        <p>Between those efforts the road passes through Asni and the valleys around Ouirgane. Riders planning a club trip should compare the longest climbs with their usual weekend rides and agree on regrouping points before setting out.</p>
        <h2>Day-by-day itinerary</h2>
        <Timeline tour={tour} />
        <p className="fine">
          Stage distances and ascent are available on request. The final route
          depends on trail conditions and your group.
        </p>
        <h2>Route</h2>
        <p>Starting area · Marrakech</p>
        <iframe
          title="Starting area near Marrakech"
          loading="lazy"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-8.520,31.380,-7.460,31.880&amp;layer=mapnik&amp;marker=31.63,-7.99"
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
            <dd>Marrakech</dd>
          </div>
          <div>
            <dt>Destinations</dt>
            <dd>
              <a href="/destinations/atlas-mountains/">Atlas Mountains</a> ·{" "}
              <a href="/destinations/marrakech/">Marrakech</a>
            </dd>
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
              Intermediate · Experience on paved climbs and descents recommended.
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
          <summary>Is Tizi n’Test the highest point?</summary>
          <p>The Oukaïmeden road reaches around 2,600 m on day one. Tizi n’Test is lower, but its long approach makes day three demanding.</p>
        </details>
        <details>
          <summary>How difficult is this ride?</summary>
          <p>Intermediate with significant mountain climbing. You should be comfortable riding on four consecutive days and descending winding roads.</p>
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
            The suggested start is Marrakech. Ask for the exact meeting point
            and any hotel transfer costs in your quote.
          </p>
        </details>
      </TourPage>
    </>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/cycling-trips/trip/atlas-mountains-road-cycling-4-day/");
