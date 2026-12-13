import { photo } from "@/data/photos";
import { company } from "@/data/contact";
import Message from "./Message";
import s from "./contact.module.css";

const originalMetadata ={
  title:"Contact Cycling Tours Morocco | Imlil, High Atlas",
  description:"Contact our team in Imlil by WhatsApp, phone or email for cycling itineraries, private trips, bike rental questions and availability in Morocco.",
  icons:{icon:"/logo.svg"}
};

export default function ContactPage(){
  return <div className={s.page}>
    <div className={s.hero}>
      <img src={photo("/destinations/imlil/","atlas.webp")} alt="" fetchPriority="high"/>
      <div className="tag">Contact us · Imlil, Morocco</div>
      <h1>Let’s plan <em>your ride.</em></h1>
      <p>Ask about a mountain pass, a bike for your trip or the best way to fit a day of riding into your stay in Marrakech.</p>
    </div>
    <section className={s.split}>
      <div>
        <div className="tag">Get in touch</div>
        <h2>{company.name}</h2>
        <address>
          <div><small>Phone &amp; WhatsApp</small><a href={company.tel}>{company.phone}</a>
            <a className={s.chat} href={company.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp ↗</a></div>
          <div><small>Email</small><a href={"mailto:"+company.email}>{company.email}</a></div>
          <div><small>Our address</small>{company.street}<br/>{company.city}
            <a className={s.chat} href={company.map} target="_blank" rel="noopener noreferrer">View Imlil on Google Maps ↗</a>
          </div>
        </address>
      </div>
      <Message/>
    </section>
    <section className={s.bottom}>
      <div><div className="tag">Private cycling holidays</div><h2>Have a route in mind?</h2>
      <p>Explore sample itineraries and tell us what you’d like to change.</p></div>
      <a className="btn" href="/tailor-made/">Tailor-made trips →</a>
    </section>
  </div>
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/contact/");
