import {responsive} from "@/data/photos";
import stories from "@/app/journal/stories.json";
const icons = [
  "M9 2h6M12 5v2M12 11v5l3 1M5 7l2 2M20 15a8 8 0 1 1-16 0 8 8 0 1 1 16 0",
  "M5 19L19 5M6 5h13v13",
  "M2 20L10 5l5 9 3-5 5 11zM7 11l3 2 3-2",
  "M5 22V3l14 4-14 5",
  "M2 18h4l4-9 5 6 4-11h3",
  "M12 22S4 14 4 9a8 8 0 1 1 16 0q0 5-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
];
import { getTour, photo } from "@/data/tours";
import { Enquiry, Gallery } from "./Interactions";
import TourCard from "./TourCard";
type Props = { tour: ReturnType<typeof getTour> };
export function Timeline({ tour }: Props) {
  return (
    <ol className="timeline">
      {tour.stages.map((s, i) => (
        <li key={i}>
          <small>Day {i + 1}</small>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          <div className="chips">
            {s.km === 0 ? (
              <span>No riding</span>
            ) : s.km === null ? (
              <span>
                {s.text.includes("Choose") ? "Optional ride" : tour.type}
              </span>
            ) : (
              <>
                <span>{s.km} km</span>
                {s.ascent !== null && <span>↗ {s.ascent.toLocaleString("en-US")} m ascent</span>}
                <span>{tour.type}</span>
              </>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
export function RideGallery({tour}:Props){
      return (
        <Gallery
          photos={[1,2,3].map(i =>
            photo(tour.path+"#"+i,tour.image)
          )}
        />
      );
    }
export {default as Elevation} from "./RouteProfile";
export default function TourPage({
  tour,
  children,
}: Props & { children: React.ReactNode }) {
  const { name, type, duration, level, km, start, ascent, description } = tour;
  
const guide=stories.find(x=>x.source===tour.path)
 ||stories.find(x=>x.slug===(
 type==="E-MTB"?"e-mtb-range-atlas":
 type==="Gravel"?"gravel-pistes-morocco":
 type==="Road cycling"?"rent-or-bring-bike-morocco":
 "morocco-cycling-difficulty"))

const region=[
 "agafay","essaouira","anti-atlas",
 "toubkal","imlil","marrakech",
 "atlantic-coast","atlas-mountains"
].find(x=>tour.slug.includes(x))

const cat = "/cycling-trips/" + type.toLowerCase().replaceAll(" ", "-") + "/";
  const bike =
    type === "MTB"
      ? "Mountain bike"
      : type === "E-MTB"
        ? "Electric mountain bike"
        : type === "Gravel"
          ? "Gravel bike"
          : "Road bike";
  const surface =
    type === "Road cycling"
      ? "Paved roads"
      : type === "Gravel"
        ? "Gravel tracks and connecting roads"
        : type === "MTB"
          ? "Rocky trails and unpaved tracks"
          : "Village tracks and unpaved lanes";
  const stats = [
    [
      "Duration",
      duration + (km === 95 ? " · 7 h" : km === 110 ? " · 8 h" : ""),
    ],
    km === null
      ? tour.high == null ? ["Distance", "On request"] : ["High point", tour.high.toLocaleString("en-US") + " m"]
      : ["Distance", km + " km"],
    ascent === null
      ? ["Difficulty", level]
      : ["Ascent", ascent.toLocaleString("en-US") + " m"],
    ["Bike", type],
    ["Terrain", surface],
    ["Start", start],
  ];
  return (
    <div className="ride">
      <div className="mast">
        <div className="wrap split">
          <div className="lead">
            <div className="crumb">
              <a href="/">Home</a> / <a href="/cycling-trips/">Cycling Trips</a>{" "}
              / <a href={cat}>{type}</a>
            </div>
            <div className="pills">
              <a href={cat}>{bike}</a>
              <span>
                {tour.stages.length === 1 ? "Day ride" : "Multi-day tour"}
              </span>
            </div>
            <h1>{name}</h1>
            <strong>
              {duration} · {type} from {start}
            </strong>
            <p>{description}</p>
            <div className="cost">
              Price on request{" "}
              <span>
                <i>
                  {"◆".repeat(
                    [
                      "Easy",
                      "Moderate",
                      "Intermediate",
                      "Challenging",
                      "Expert",
                    ].indexOf(level === "Advanced" ? "Expert" : level.startsWith("Beginner") ? "Easy" : level.startsWith("Intermediate") ? "Intermediate" : level) + 1,
                  )}
                </i>{" "}
                {level}
              </span>
            </div>
            <div className="actions">
              <a className="btn" href="#dates">
                Request a booking
              </a>
              <a className="btn ghost" href="#overview">
                Tour details
              </a>
            </div>
          </div>
          <img className="arch" fetchPriority="high" {...responsive(photo(tour.path, tour.image),"(max-width:850px) 95vw, 48vw")} alt={name} />
        </div>
      </div>
      <div className="ride-band">
        <dl className="wrap">
          {stats.map(([key, val], j) => (
            <div key={key}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={icons[j]} />
              </svg>
              <dt>{key}</dt>
              <dd>{val}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="wrap layout">
        <div className="copy">{children}</div>
        <aside>
          <Enquiry tour={name}>
            <div className="rate">Price on request</div>
            <p>
              {duration} · {type} · {level}
            </p>
            <h3>Request a quote</h3>
            <input type="hidden" name="Tour" value={tour.name} />
            <div className="fields">
              <label>
                Start date
                <input name="Start date" type="date" required />
              </label>
              <label>
                Riders
                <input
                  name="Riders"
                  type="number"
                  min="1"
                  defaultValue={2}
                  required
                />
              </label>
            </div>
            <label>
              Full name
              <input
                name="Full name"
                type="text"
                required
                autoComplete="name"
              />
            </label>
            <label>
              Email
              <input name="Email" type="email" required autoComplete="email" />
            </label>
            <label>
              Country
              <input name="Country" type="text" autoComplete="country-name" />
            </label>
            <label>
              Phone (optional)
              <input name="Phone (optional)" type="tel" autoComplete="tel" />
            </label>
            <label>
              Bike
              <select name="Bike">
                <option>Not sure yet</option>
                <option>Rent {bike.toLowerCase()}</option>
                <option>Bringing my own bike</option>
              </select>
            </label>
            <label>
              Message
              <textarea
                rows={3}
                name="Notes"
                placeholder="Experience, transfers or questions"
              ></textarea>
            </label>
            <button className="btn" type="submit">
              Download enquiry ↓
            </button>
          </Enquiry>
        </aside>
      </div>
      <div className="suggest">
        <div className="wrap">
          
<div aria-label="Plan this ride"
 role="navigation"
 style={{marginBottom:24}}>

{region&&
 <a style={{textDecoration:"underline",marginRight:20}}
 href={"/destinations/"+region+"/"}>
 {region.replaceAll("-"," ").toUpperCase()} cycling guide
 </a>
}

{guide&&
 <a style={{textDecoration:"underline"}}
 href={"/journal/"+guide.slug+"/"}>
 {guide.title}
 </a>
}

</div>

<script type="application/ld+json"
 dangerouslySetInnerHTML={{__html:JSON.stringify({
 "@context":"https://schema.org",
 "@type":"BreadcrumbList",
 itemListElement:[
 ["Home","/"],
 ["Cycling Trips","/cycling-trips/"],
 [type,cat],
 [name,tour.path]
 ].map(([n,u],i)=>({
 "@type":"ListItem",
 position:i+1,
 name:n,
 item:"https://cycling-tours-morocco.com"+u
 }))
 }).replaceAll("<","&lt;")}}/>

<h2>More rides you may like</h2>
          <div className="others">
            {tour.related.map((slug,i) => (
              <TourCard key={slug} slug={slug} override={photo(tour.path+"#"+(4+i),getTour(slug).image)} related />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
