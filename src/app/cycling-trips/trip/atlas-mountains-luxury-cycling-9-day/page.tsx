import TourPage, {
  Timeline,
  RideGallery,
  Elevation,
} from "@/components/TourPage";
import { getTour } from "@/data/tours";
const tour = getTour("atlas-mountains-luxury-cycling-9-day");
const originalMetadata = {
  title: "Atlas Mountains Luxury Cycling · 9 days | Cycling Tours Morocco",
  description:
    "Ride from Marrakech to the Atlas valleys, with a walking day in Imlil and two kasbah stops on the return.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <TourPage tour={tour}>
        <h2 id="overview">Highlights</h2>
        <ul>
          <li>Marrakech to Amizmiz</li>
          <li>Amizmiz to Ouirgane</li>
          <li>Ouirgane to Imlil</li>
          <li>Imlil to Kasbah Angour</li>
        </ul>
        <h2>What awaits you</h2>
        <p>The longest riding stage comes as you leave Marrakech. Shorter approaches into Ouirgane and Imlil follow, with a day on foot before the final three rides through the eastern foothills.</p>
        <p>The route combines six riding stages with a day on foot and two travel days.</p>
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
              <a href="/destinations/marrakech/">Marrakech</a> ·{" "}
              <a href="/destinations/atlas-mountains/">Atlas Mountains</a> ·{" "}
              <a href="/destinations/imlil/">Imlil</a> ·{" "}
              <a href="/destinations/toubkal/">Toubkal</a>
            </dd>
          </div>
          <div>
            <dt>Terrain</dt>
            <dd>Mountain tracks and connecting roads</dd>
          </div>
          <div>
            <dt>Group size</dt>
            <dd>
              Tell us how many riders are travelling for a tailored quote.
            </dd>
          </div>
          <div>
            <dt>Bike</dt>
            <dd>Mountain bike</dd>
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
          <summary>How much of the trip is spent cycling?</summary>
          <p>The six riding stages total about 296 km. The 12 km walk is separate. Ask about an electric bike option and confirm accommodation in the quote.</p>
        </details>
        <details>
          <summary>Can I bring my own bike?</summary>
          <p>
            Select “Bringing my own bike” below and include the model and tyre
            size in your notes. The proposed bike for this route is a mountain bike. Ask about electric assistance when requesting your quote.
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
export const metadata = withCyclingSEO(originalMetadata,"/cycling-trips/trip/atlas-mountains-luxury-cycling-9-day/");
