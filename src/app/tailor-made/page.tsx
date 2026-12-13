import { PlannerLink } from "@/components/Interactions";
import { photo } from "@/data/photos";
import s from "./tailor.module.css";

const title = "Tailor-Made Cycling Holidays in Morocco | Private Bike Tours";
const description = "Plan a private MTB, e-bike, gravel or road cycling trip in Morocco. Compare sample itineraries, choose your pace and explore options for bikes, stays and support.";
const originalMetadata = {
  title, description, openGraph: {title, description, type: "website"},
  icons: {icon: "/logo.svg"},
};

const ideas = [
  ["1 day · E-MTB", "Agafay from Marrakech", "agafay", "view7",
   "Start near Lake Lalla Takerkoust and follow the tracks into the stone desert. Keep the loop short for a first outing on an electric bike, or add a longer stretch along the ridges. Leave time for lunch before returning to Marrakech."],
  ["3 days · Mountain biking", "A base in Imlil", "imlil", "ride3",
   "Use the first afternoon to explore the village tracks. Spend the second day riding towards Tizi n’Tamatert and the Imenane Valley. On the last morning, choose a short walk or a ride down towards Asni before your transfer."],
  ["7 days · Road & gravel", "Atlas to Atlantic", "atlantic-coast", "view8",
   "Ride the foothills around Asni and the Kik Plateau, then allow a transfer day to Essaouira. Explore the argan woodland on gravel or stay on paved coastal roads. Keep the last afternoon free for the fishing port and the medina."],
];

const questions = [
  ["Can I adapt one of your existing cycling tours?", "Yes. Include its name in the Preferences box and tell us what you would change. You might add a second night in Imlil, replace a technical descent with a wider track or shorten a stage to leave time for a village lunch."],
  ["Can I plan a private trip for just one or two riders?", "You can request a private itinerary for a solo rider, a couple or a larger group. Tell us how many people will ride and how many will travel without bikes. Costs such as a guide and vehicle are shared differently depending on group size."],
  ["How do you plan for different fitness levels?", "Describe a comfortable ride for each person, including the least experienced rider. We can look for shared starts, shorter return options and meeting points for lunch. An E-MTB can help on climbs, while the descent still needs to suit everyone’s handling skills."],
  ["Can families and non-cyclists come along?", "Include children’s ages, heights and cycling experience in your request. For anyone who prefers walking or sightseeing, tell us which stops you want to share. We can discuss shorter loops, time off the bike and the transfers needed to meet again."],
  ["Should I bring my own bike or request a rental?", "If you have a familiar bike for long days, tell us its model and how you plan to transport it. For hire, share your height, usual frame size and pedal preference. Ask for the proposed model, rental charge and, for an e-bike, battery and charging arrangements."],
  ["Can we choose where we stay?", "Tell us whether you prefer a village guesthouse, a riad, a hotel with a pool or a mix. Include your room arrangements and any accessibility needs. Ask for the proposed properties in your quote, particularly in smaller villages where choices can be limited."],
  ["Will a support vehicle follow us all day?", "Vehicle access depends on the route. A driver may be able to follow a paved climb but meet a mountain trail only at the next village. Ask which stages have support, where the meeting points are and whether luggage transfers are included."],
  ["When should we ride in Morocco?", "Spring and autumn are useful starting points for the Atlas foothills. In cooler months, consider the Anti-Atlas and southern valleys. In warmer months, look at the coast or higher valleys. If your dates are fixed, tell us how flexible you are about the destination."],
  ["How much does a tailor-made cycling trip cost?", "The main variables are group size, riding days, transfers, accommodation, bike hire and vehicle support. Share a budget per person, the currency and what you want it to cover. Ask for an itemised quote so you can compare the cost of changing a hotel or adding a riding day."],
  ["How do I request an itinerary and confirm a booking?", "Select Build my itinerary and enter your preferred date, destination and rider count. Add your riding experience and requests under Preferences. Download the enquiry and share it with us separately. The download only saves a draft. Wait for written confirmation of dates, price, inclusions and booking terms before making travel arrangements."],
];

export default function TailorMadePage(){
  return <div className={s.custom}>
    <div className={s.hero}>
      <img src={photo("/tailor-made/", "/atlas.webp")} alt="" fetchPriority="high"/>
      <div>
        <div className="tag">Private cycling holidays</div>
        <h1>Tailor-made cycling <em>in Morocco</em></h1>
        <p>Choose the days you want to spend in the saddle, the places you want to linger and the people you want to ride with.</p>
        <PlannerLink />
      </div>
    </div>
    <section className={s.story}>
      <div>
        <div className="tag">Your kind of ride</div>
        <h2>What would make it a great day?</h2>
        <p>Perhaps you want the whole morning for a single Atlas climb. Your partner would rather stop in the valley for tea, and you both want to reach the riad in time for a late lunch. That’s a useful place to start planning.</p>
        <p>At Cycling Tours Morocco, we build private trips around the way your group rides. We look at the time you have, the ground you enjoy and how much climbing feels comfortable on consecutive days. Then we work out where a shorter loop, a different bike or a transfer could bring everyone together.</p>
        <p>You can start with a day from Marrakech, choose a village as a base for several rides or travel between regions. If a tour in our collection already feels close, send its name and the two or three things you’d like to change.</p>
        <a className={s.more} href="/cycling-trips/">Browse the tour collection →</a>
      </div>
      <img loading="lazy" src={photo("team","/ride3.webp")} alt="The Atlas Mountains in Morocco"/>
    </section>
    <section className={s.method}>
      <div className="tag">Planning together</div>
      <h2>From first idea to daily itinerary</h2>
      <div className={s.three}>
        <div><small>01</small><h3>Describe a recent ride</h3><p>Share the distance, climbing and time you spent riding. Was the loose descent the best part of the day or the section you would have skipped? Tell us how the rest of your group felt, too.</p></div>
        <div><small>02</small><h3>Shape the route</h3><p>Pick the places you most want to see. We’ll look at how the stages fit together, where the bike ride starts and ends, and how much time you’ll spend travelling between regions.</p></div>
        <div><small>03</small><h3>Review the details</h3><p>Check the proposed stages, overnight stops and costs with your group. Confirm bike sizes, meals, transfers and support arrangements in writing before committing to dates.</p></div>
      </div>
    </section>
    <section className={s.ideas}>
      <div className="tag">Sample itineraries</div>
      <h2>Three ways to spend your time</h2>
      <div className={s.three}>{ideas.map(([duration,name,slug,image,copy])=>{
        const href="/destinations/"+slug+"/";
        return <div key={slug}>
          <img loading="lazy" src={photo(href,image+".webp")} alt=""/>
          <small>{duration}</small><h3>{name}</h3><p>{copy}</p>
          <a href={href} className={s.more}>Explore {slug==="atlantic-coast"?"the Atlantic Coast":slug==="imlil"?"Imlil":"Agafay"} →</a>
        </div>
      })}</div>
    </section>
    <section className={s.options}>
      <div>
        <div className="tag">Personal touches</div>
        <h2>What can you customise?</h2>
        <a className={s.more} href="/destinations/">Compare all nine destinations →</a>
      </div>
      <div>
        <div><h3>Bike and terrain</h3><p>Choose a mountain bike for rocky village trails, an E-MTB for assisted climbs, gravel for mixed surfaces or a road bike for long paved passes. If you want to change bikes during the trip, let us know which stages matter most.</p></div>
        <div><h3>Daily rhythm</h3><p>A family might prefer a short morning loop and a picnic. A club might want consecutive climbing days with a lighter coastal stage at the end. Give us your preferred hours on the bike and any fixed arrival or departure times.</p></div>
        <div><h3>Stays, meals and luggage</h3><p>Ask about guesthouses in the mountains, riads in town and luggage transfers on point-to-point routes. Share dietary needs and room preferences early so we can check what’s available at each stop.</p></div>
        <div><h3>Days off the bike</h3><p>Walk the terraces above Imlil, spend a morning exploring Marrakech or stay another night in Essaouira. A rest day between regions can double as a chance to explore somewhere you might otherwise pass through.</p></div>
      </div>
    </section>
    <section id="faqs" className={s.faq}>
      <div><div className="tag">FAQs</div><h2>Planning a private trip</h2>
        <p>Practical answers about bikes, accommodation, group sizes and what goes into your quote.</p>
        <a className={s.more} href="/journal/">Read our cycling guides →</a>
      </div>
      <div>{questions.map(([q,a],i)=><details key={q} name="tailor-faq">
        <summary><small>{String(i+1).padStart(2,"0")}</small>{q}<span aria-hidden="true"/></summary>
        <p>{a}</p>
      </details>)}</div>
    </section>
    <section className={s.finish}>
      <div><div className="tag">Your itinerary</div><h2>Give us a starting point.</h2>
        <p>Try this in the Preferences box. “Four riders, five days in May. We like 30 km on gravel, prefer gentle descents and would love a night in Imlil. Two of us need e-bikes.”</p>
      </div>
      <PlannerLink/>
    </section>
  </div>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/tailor-made/");
