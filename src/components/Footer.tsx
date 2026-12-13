import {company} from "@/data/contact";
export default function Footer() {
  return (
    <>
      <div className="sky"></div>
      <footer className="end">
        <div>
          <a className="logo" href="/">
            <img src="/morocco-light.svg" width="218" height="60" style={{maxWidth:"100%",height:"auto"}} alt="Cycling Tours Morocco"/>
          </a>
          <p>
            Guided mountain bike, e-bike, gravel and road cycling trips across
            Morocco.
          </p>
          <a href="/about-us/">About Us</a>
          <h3>Cycling trips</h3>
          <a href="/cycling-trips/mtb/">MTB</a>
          <a href="/cycling-trips/e-mtb/">E-MTB</a>
          <a href="/cycling-trips/gravel/">Gravel</a>
          <a href="/cycling-trips/road-cycling/">Road cycling</a>
        </div>
        <div>
          <h3>Destinations</h3>
          <a href="/destinations/atlas-mountains/">Atlas Mountains</a>
          <a href="/destinations/imlil/">Imlil</a>
          <a href="/destinations/toubkal/">Toubkal</a>
          <a href="/destinations/agafay/">Agafay</a>
          <a href="/destinations/marrakech/">Marrakech</a>
          <a href="/destinations/essaouira/">Essaouira</a>
          <a href="/destinations/atlantic-coast/">Atlantic Coast</a>
          <a href="/destinations/anti-atlas/">Anti Atlas</a>
          <a href="/destinations/desert/">Desert</a>
        </div>
        <div>
          <h3>Travel guide</h3>
          <a href="/journal/">Journal</a>
          <a href="/journal/choosing-between-gravel-and-mtb/">
            Gravel or mountain bike?
          </a>
          <a href="/journal/a-day-above-imlil/">A day above Imlil</a>
          <a href="/journal/four-days-on-the-atlantic/">Riding the Atlantic</a>
          <a href="/activities/">Beyond cycling</a>
          <a href="/#guide">FAQs</a>
        </div>
        <div>
          <h3><a href="/contact/">Contact us</a></h3>
          <p>{company.name}<br/>{company.street}<br/>{company.city}</p>
          <a href={company.tel}>{company.phone}</a>
          <a href={company.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
          <a style={{overflowWrap:"anywhere",maxWidth:"100%"}} href={"mailto:"+company.email}>{company.email}</a>
          <a href="/tailor-made/">Tailor-made trips</a>
          <a className="btn" href="/plan-your-trip/">
            Plan Your Trip <b>→</b>
          </a>
        </div>
      </footer>
    </>
  );
}
