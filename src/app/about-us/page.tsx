import { photo } from "@/data/photos";
import styles from "./about.module.css";

const title = "About Cycling Tours Morocco | Guided Rides & Private Trips";
const description = "Meet Cycling Tours Morocco and see how we plan guided mountain bike, e-bike, gravel and road holidays across the Atlas, the desert and the Atlantic coast.";
const originalMetadata = {
  title, description, openGraph: { title, description, type: "website" },
  icons: { icon: "/logo.svg" },
};

const rides = [
  ["mtb", "Mountain biking", "ride0", "Follow village paths through Azzaden or spend a week linking rocky descents in the High Atlas. We’ll talk through the narrowest trails and any sections on foot."],
  ["e-mtb", "Electric MTB", "ride1", "Ride together even when you climb at different speeds. From Agafay’s short rises to the long ascent above Imlil, we plan around the terrain and the battery range."],
  ["gravel", "Gravel cycling", "view7", "Link the dirt roads of the Kik Plateau with longer stretches of tarmac. A good fit if you like covering distance and taking the quieter road between villages."],
  ["road-cycling", "Road cycling", "view5", "Settle into a long climb towards Tizi n’Test or follow the coast from one fishing town to the next. We look at the length of each climb alongside the total distance."],
];

const regions = [
  ["The mountain valleys", "atlas-mountains", "atlas", [
    ["atlas-mountains", "Atlas Mountains", "Choose a gentle ride among orchards near Asni or cross a ridge into the next valley."],
    ["imlil", "Imlil", "Stay among walnut terraces and start the climb to Tizi n’Tamatert straight from the village."],
    ["toubkal", "Toubkal", "Explore the passes below the summit, with the option to spend a separate day on foot."],
  ]],
  ["The city and the south", "agafay", "view6", [
    ["marrakech", "Marrakech", "Use a riad as your base for day rides and return to the medina for dinner."],
    ["agafay", "Agafay", "Ride pale stone ridges and dry valleys within a day’s reach of Marrakech."],
    ["desert", "Desert", "Follow the palm groves of the Drâa and the rocky tracks on the approaches to the Sahara."],
  ]],
  ["The coast and Anti-Atlas", "atlantic-coast", "view8", [
    ["essaouira", "Essaouira", "Combine a morning in the argan woodland with an afternoon at the old harbour."],
    ["atlantic-coast", "Atlantic Coast", "Trace the shoreline between El Jadida, Oualidia and Safi, with time to stop by the lagoon."],
    ["anti-atlas", "Anti-Atlas", "Ride beneath Tafraoute’s pink granite formations and descend into the palms of Aït Mansour."],
  ]],
] as const;

const questions = [
  ["Who will I ride with?", "We organise guided cycling trips with local riders in Morocco. Tell us whether you’re travelling alone, as a couple or with a club. Ask about the guide, language and group arrangements for your preferred dates."],
  ["How do you choose a route for my group?", "We ask about a recent ride, the steepest climb you enjoyed and how comfortable you are on loose ground. For mixed groups we start with the least experienced rider and look for places where stronger riders can add distance and meet up again."],
  ["Can you organise a private cycling holiday?", "Yes. We can plan around your dates, preferred terrain, overnight stops and time off the bike. If part of your group wants a walking day or time in Marrakech, mention it when you share your plans."],
  ["Is there a suitable ride for beginners or families?", "The 18 km Asni orchard ride is a useful starting point. Share each rider’s age, height and experience so we can discuss bike sizes, surfaces and a shorter return option before you choose."],
  ["When is the best time to cycle in Morocco?", "Spring and autumn are good starting points for the Atlas foothills. The Anti-Atlas and southern valleys suit cooler months. In summer, consider the Atlantic or higher valleys. Conditions on high passes can change, so check the route close to departure."],
  ["Can I bring my own bike or hire one?", "Both are options to discuss. For hire, send your height, usual frame size and pedal preference. Ask for the bike model and rental cost in your quote. For an E-MTB, confirm the battery capacity, charger and overnight charging arrangements."],
  ["What support and accommodation are included?", "Arrangements vary by itinerary. Check your written quote for guide services, vehicle access, luggage transfers, meals, bike hire and room types. Some mountain paths are accessible only on foot or by bike, so ask where the vehicle can meet you."],
  ["Can I combine the Atlas Mountains with the coast or desert?", "Yes. For the ocean, look at the crossing towards Imsouane and Essaouira. For the south, consider the Drâa Valley or Erg Chebbi. We can help you balance riding days with the driving time between regions."],
  ["How do I request a price and confirm my trip?", "Use Plan Your Trip to prepare an enquiry with dates, rider numbers and bike preferences. Share it with us for a quote. Saving the draft does not reserve a place. Wait for written confirmation of availability, price and booking terms before making arrangements."],
];

function Arrow() {
  return <svg width="17" height="17" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 17 17 3M4 3h13v13"/></svg>;
}

export default function AboutPage() {
  return <div className={styles.about}>
    <div className={styles.hero}>
      <img src={photo("/about-us/", "/ride3.webp")} alt="" fetchPriority="high" />
      <div>
        <div className="tag">About us</div>
        <h1>Cycling Tours <em>Morocco</em></h1>
        <p>Guided rides with local cyclists, from the village paths of the High Atlas to the Atlantic shore.</p>
        <a href="#our-story">Get to know us <span aria-hidden="true">↓</span></a>
      </div>
    </div>
    <section id="our-story" className={styles.story}>
      <div>
        <div className="tag">Who we are</div>
        <h2>It starts with a ride you love.</h2>
        <p>We’re Cycling Tours Morocco. We plan guided day rides and multi-day cycling holidays for families, friends, solo riders and cycling clubs. Our work starts with a question we ask every group. What was the last ride you’d happily do again?</p>
        <p>One rider might remember a long climb with a view at every bend. Another might talk about a rocky descent or the village café where everyone stopped for lunch. Those details help us choose a route, a bike and a pace that suit the people coming along.</p>
        <p>Take Imlil. From the same village, we can plan a steady climb to a viewpoint or a full crossing into the Imenane Valley. The difference is often the trail on the far side of the pass. That’s the part we like to talk through before you decide.</p>
        <a className={styles.more} href="/tailor-made/">Explore tailor-made trips <Arrow /></a>
      </div>
      <img loading="lazy" src={photo("team", "/atlas.webp")} alt="Village landscape in the Moroccan Atlas" />
    </section>
    <section className={styles.method}>
      <div className="tag">Our approach</div>
      <h2>How we plan your cycling holiday</h2>
      <div className={styles.three}>
        <div><small>01</small><h3>Read the terrain</h3><p>We look at the surface, the longest climb and the most demanding descent. A short trail with stone steps can take more energy than a long valley road.</p></div>
        <div><small>02</small><h3>Plan the whole day</h3><p>We work backwards from where you want to finish, allowing for the drive to the trail, lunch and regrouping. On longer trips we discuss where you’ll sleep and how your bags will travel.</p></div>
        <div><small>03</small><h3>Make time for Morocco</h3><p>Leave an afternoon to walk through a palm grove or explore Essaouira’s port. In the villages we share paths with families and muleteers, give way and ask before taking portraits.</p></div>
      </div>
    </section>
    <section>
      <div className="tag">Our cycling tours</div>
      <h2>Four ways to ride Morocco</h2>
      <div className={styles.four}>{rides.map(([slug,name,image,copy])=>{
        const href="/cycling-trips/"+slug+"/";
        return <a key={slug} className={styles.card} href={href}>
          <img loading="lazy" src={photo(href,image+".webp")} alt=""/>
          <div><h3>{name} <span aria-hidden="true"><Arrow /></span></h3><p>{copy}</p></div>
        </a>
      })}</div>
      <a className={styles.more} href="/cycling-trips/">Browse all cycling trips <Arrow /></a>
    </section>
    <section className={styles.regions}>
      <div className="tag">Where we ride</div>
      <h2>Nine cycling destinations</h2>
      <div className={styles.three}>{regions.map(([title,slug,image,places])=>
        <div key={slug}>
          <img loading="lazy" src={photo("/destinations/"+slug+"/",image+".webp")} alt=""/>
          <h3>{title}</h3>
          {places.map(([path,name,copy])=><a key={path} href={"/destinations/"+path+"/"}>
            {name} <span aria-hidden="true"><Arrow /></span><p>{copy}</p>
          </a>)}
        </div>
      )}</div>
      <a className={styles.more} href="/destinations/">Compare destinations <Arrow /></a>
    </section>
    <section className={styles.faq}>
      <div>
        <div className="tag">FAQs</div>
        <h2>Before you ride</h2>
        <p>Start with the questions riders ask when choosing a cycling holiday in Morocco.</p>
        <a className={styles.more} href="/journal/">Read the cycling journal <Arrow /></a>
      </div>
      <div>{questions.map(([q,a],i)=><details key={q} name="about-faq">
        <summary><small>{String(i+1).padStart(2,"0")}</small>{q}<span aria-hidden="true"/></summary>
        <p>{a}</p>
      </details>)}</div>
    </section>
    <section className={styles.finish}>
      <div><div className="tag">Plan your trip</div><h2>Tell us about your favourite ride.</h2>
      <p>Share your dates, group size and the kind of ground you enjoy. We’ll help you choose a route in Morocco.</p></div>
      <a className="btn" href="/plan-your-trip/">Plan Your Trip <Arrow /></a>
    </section>
  </div>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/about-us/");
