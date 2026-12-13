import TourPage, {
  Timeline,
  RideGallery,
  Elevation,
} from "@/components/TourPage";
import { getTour } from "@/data/tours";
const tour = getTour("atlas-berber-valley-e-bike-2-day");
const originalMetadata = {
  title: "Atlas Berber Valley E-Bike Tour · 2 days | Cycling Tours Morocco",
  description: "Ride from Imlil through Azzaden, sleep in Ouirgane and cross the plateau towards Agafay.",
  icons: { icon: "/logo.svg" },
};
export default function Page() {
  return (
    <>
      <TourPage tour={tour}>
        <h2 id="overview">Highlights</h2>
        <ul>
          <li>Imlil to Ouirgane via Azzaden</li>
          <li>Ouirgane to Agafay via Tizi Ouadou</li>
        </ul>
        <h2>What awaits you</h2>
        <p>The first morning takes you into cultivated valleys below the High Atlas. The second opens onto a limestone plateau with long views towards the mountains. A night in Ouirgane divides the two landscapes and gives you a chance to recharge before the rolling desert tracks.</p>
        <p>Imlil → Tinzert → Ouirgane → Agafay</p>
        <h2>Day-by-day itinerary</h2>
        <Timeline tour={tour} />
        <p className="fine">
          Ask for the current distance and climbing estimate. The final route
          depends on trail conditions and your group.
        </p>
        <h2>Route</h2>
        <p>Route area · Imlil</p>
        <iframe
          title="Route area near Imlil"
          loading="lazy"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-8.449,30.886,-7.389,31.386&amp;layer=mapnik&amp;marker=31.136,-7.919"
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
          <summary>Is this the Atlas Mountains Electric Bike Tour?</summary>
          <p>Yes. Both names refer to the same two-day itinerary with a night in Ouirgane and a finish in Agafay.</p>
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
export const metadata = withCyclingSEO(originalMetadata,"/cycling-trips/trip/atlas-berber-valley-e-bike-2-day/");
