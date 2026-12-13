import TourPage, {
  Timeline,
  RideGallery,
  Elevation,
} from "@/components/TourPage";
import { getTour } from "@/data/tours";
const tour = getTour("atlas-electric-bike-adventure-5-day");
const originalMetadata = {
  title: "Atlas Mountains Electric Bike Adventure · 5 days | Cycling Tours Morocco",
  description: "Follow two mountain passes, the olive country around Amizmiz and the tracks into Agafay over five riding days.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <TourPage tour={tour}>
        <h2 id="overview">Highlights</h2>
        <ul>
          <li>Ourika and Asni</li>
          <li>Tamatert and Imenane</li>
          <li>Imi Oughlad and Tizi n’Tacht</li>
          <li>Ouirgane to Amizmiz</li>
        </ul>
        <h2>What awaits you</h2>
        <p>The week builds from a riverside approach to a crossing into Ouirgane. Beyond the pass, the surface changes again as you follow farm tracks between olive groves. Keep some assistance in reserve for the short climbs across Agafay on the last afternoon.</p>
        <p>Imlil → Tizi n’Tacht → Amizmiz → Agafay</p>
        <h2>Day-by-day itinerary</h2>
        <Timeline tour={tour} />
        <p className="fine">
          Ask for the current distance and climbing estimate. The final route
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
              <li>E-MTB hire and personal equipment</li>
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
              <a href="/destinations/toubkal/">Toubkal</a> ·{" "}
              <a href="/destinations/agafay/">Agafay</a>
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
          <summary>Does this trip include a night in the desert?</summary>
          <p>The final day crosses Agafay before returning to Marrakech. The six-day luxury itinerary is the option with a proposed desert camp.</p>
        </details>
        <details>
          <summary>Is an E-MTB included?</summary>
          <p>Request a separate rental quote with the bike model, frame size and battery capacity. Include your height and preferred pedals in the enquiry.</p>
        </details>
        <details>
          <summary>How should I plan battery use?</summary>
          <p>Confirm charging access at each overnight stop and who carries the charger. Ask about extra batteries for the longest stage.</p>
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
export const metadata = withCyclingSEO(originalMetadata,"/cycling-trips/trip/atlas-electric-bike-adventure-5-day/");
