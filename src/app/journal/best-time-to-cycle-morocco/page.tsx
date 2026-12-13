
const article = {
  "slug": "best-time-to-cycle-morocco",
  "title": "Best Time to Cycle in Morocco",
  "image": "/images/atlas.webp",
  "category": "Cycling Travel Guide",
  "intro": "Explore Morocco’s cycling seasons and discover when to visit the Atlas Mountains, Atlantic Coast, desert and southern valleys.",
  "sections": [
    [
      "Spring cycling in Morocco",
      "March, April and May are popular months for cycling holidays in Morocco. The foothills become greener, almond trees blossom in parts of the country and temperatures are generally comfortable for longer rides."
    ],
    [
      "Summer in the Atlas Mountains",
      "During June, July and August, higher mountain valleys offer alternatives to the heat of the inland plains. Early morning departures and carefully selected routes help riders enjoy the mountain scenery."
    ],
    [
      "Autumn cycling holidays",
      "September, October and November offer rewarding opportunities for mountain biking, gravel adventures and road cycling. As temperatures fall, southern Morocco becomes increasingly attractive for multi-day journeys."
    ],
    [
      "Winter cycling in southern Morocco",
      "December, January and February are particularly interesting for exploring the Anti Atlas, Tafraoute, the Draa Valley and lower desert landscapes. Higher mountain passes can experience snow and changing weather conditions."
    ],
    [
      "Cycling along the Atlantic Coast",
      "Essaouira and the Atlantic coastline offer a different cycling experience. Coastal temperatures are often milder than inland areas, although wind direction and strength can influence daily riding conditions."
    ],
    [
      "When should you plan your trip?",
      "Spring and autumn are excellent starting points for many cycling holidays. The ideal dates depend on your destination, preferred altitude, cycling discipline and tolerance for heat or colder mountain conditions."
    ],
    [
      "Frequently asked questions",
      "Can you cycle in Morocco throughout the year? Yes. Choosing the appropriate region for the season makes it possible to organise cycling holidays across different months of the year."
    ]
  ]
};

const originalMetadata = {
  title: article.title + " | Cycling Tours Morocco",
  description: article.intro,
  openGraph: {
    type: "article" as const,
    title: article.title,
    description: article.intro
  }
};

export default function JournalArticle() {
  return (
    <div style={{background:"#fafaf6",color:"#163c31"}}>
      <div style={{
        position:"relative",
        minHeight:"460px",
        display:"flex",
        alignItems:"center",
        backgroundImage:"linear-gradient(90deg,rgba(8,40,31,.88),rgba(8,40,31,.25)), url("+article.image+")",
        backgroundColor:"#12392e",
        backgroundSize:"cover",
        backgroundPosition:"center",
        padding:"80px 7%"
      }}>
        <div style={{maxWidth:850}}>
          <div style={{
            color:"#efbd55",
            textTransform:"uppercase",
            letterSpacing:3,
            fontSize:13,
            fontWeight:700
          }}>
            Journal · {article.category}
          </div>

          <h1 style={{
            fontFamily:"Georgia, serif",
            fontSize:"clamp(42px,6vw,82px)",
            fontWeight:400,
            color:"white",
            lineHeight:1.08,
            margin:"24px 0"
          }}>
            {article.title}
          </h1>

          <p style={{
            fontSize:20,
            lineHeight:1.7,
            color:"white",
            maxWidth:690
          }}>
            {article.intro}
          </p>
        </div>
      </div>

      <article style={{
        maxWidth:900,
        margin:"0 auto",
        padding:"65px 6%"
      }}>
        <a href="/journal/" style={{
          color:"#176149",
          fontWeight:600,
          textDecoration:"underline"
        }}>
          ← Back to Journal
        </a>

        {article.sections.map(([heading,text],index)=>(
          <div key={index} style={{marginTop:44}}>
            <h2 style={{
              fontFamily:"Georgia, serif",
              fontSize:"clamp(27px,3vw,39px)",
              fontWeight:400,
              lineHeight:1.2,
              marginBottom:16,
              color:"#12392e"
            }}>
              {heading}
            </h2>

            <p style={{
              fontSize:18,
              lineHeight:1.9,
              color:"#43574f"
            }}>
              {text}
            </p>
          </div>
        ))}

        <div style={{
          background:"#12392e",
          borderRadius:20,
          padding:"40px 30px",
          marginTop:60
        }}>
          <h2 style={{
            color:"white",
            fontFamily:"Georgia, serif",
            fontSize:34,
            fontWeight:400,
            marginBottom:16
          }}>
            Plan your cycling adventure
          </h2>

          <p style={{
            color:"#e0ebe5",
            fontSize:17,
            lineHeight:1.7,
            marginBottom:28
          }}>
            Tell us about your preferred dates, cycling experience
            and the places you would like to discover in Morocco.
          </p>

          <a
            href="https://wa.me/212707222426"
            style={{
              background:"#efb532",
              color:"#12392e",
              padding:"15px 25px",
              borderRadius:8,
              display:"inline-block",
              fontWeight:700
            }}
          >
            Contact us on WhatsApp →
          </a>
        </div>
      </article>
    </div>
  );
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/journal/best-time-to-cycle-morocco/");
