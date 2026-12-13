
const article = {
  "slug": "high-atlas-singletrack-or-enduro",
  "title": "Singletrack or Enduro in the High Atlas?",
  "image": "/images/ride0.webp",
  "category": "Mountain Biking",
  "intro": "Discover the differences between singletrack mountain biking and enduro riding in Morocco’s High Atlas Mountains.",
  "sections": [
    [
      "Singletrack mountain biking in Morocco",
      "The High Atlas offers an exceptional network of mountain paths, traditional village trails and rocky valley crossings. Singletrack riding combines physical endurance, technical skills and the opportunity to discover remote Amazigh villages."
    ],
    [
      "What makes enduro different?",
      "Enduro riding concentrates on technical descending. Riders encounter rocky passages, steep gradients, loose surfaces and challenging corners. The experience is particularly suited to confident mountain bikers who enjoy demanding descents."
    ],
    [
      "Where to ride in the High Atlas",
      "Imlil, the Azzaden Valley, Tizi n’Tamatert and the surrounding mountain valleys offer contrasting terrain. Each area provides a different combination of elevation, trail character and mountain scenery."
    ],
    [
      "Choosing the right mountain bike",
      "A versatile full-suspension mountain bike is an excellent choice for rocky singletrack. Enduro riders generally prefer longer suspension travel, powerful brakes and tyres designed for demanding terrain."
    ],
    [
      "Which experience should you choose?",
      "Choose singletrack if you enjoy exploring different valleys and combining climbing with descending. Choose enduro if technical descents are the main reason you travel with your mountain bike."
    ],
    [
      "Frequently asked questions",
      "Can I combine singletrack and enduro? Yes. A personalised itinerary can combine both riding styles according to your experience, available time and preferred terrain."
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
export const metadata = withCyclingSEO(originalMetadata,"/journal/high-atlas-singletrack-or-enduro/");
