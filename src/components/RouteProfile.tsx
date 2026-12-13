import type { Tour } from "@/data/tours";
import waypoints from "./waypoints.json";
import styles from "./RouteProfile.module.css";

// Schematic drawing coordinates only. The Imlil outline follows the supplied artwork.
const imlil = [[0,56],[3,58],[6.6,48],[8,50],[12,43],[16,46],[20,30],[23,34],[25,28],[27,29],[31.7,17],[34.5,24],[36.5,23],[42.5,43],[47,41],[48.7,46],[51,42],[57.6,58],[60,54],[64.2,63],[69,61],[72.5,68],[76,65],[80,74],[85,70],[89,79],[92.5,77],[100,88]];
const layouts:Record<string,number[]> = {
  "atlas-marrakech-road":[76,18,60,41],
  "atlas-mountains-road":[16,72,31,64],
  "atlas-mountains-to-atlantic":[54,16,48,85],
  "kik-plateau":[42,32,78], "agafay":[57,34,64], "tizi-nmzik":[55,16,69],
  "oukaimeden":[18,53,86], "asni":[67,45,63], "tafraoute":[61,38,57],
  "toubkal-e":[82,47,16], "toubkal-trails":[62,17,74], "atlas-e":[39,16,55,80],
  "essaouira":[77,46,79,28], "high-atlas":[42,16,38,58], "middle-atlas":[34,53,44,61],
  "tizi-ntest-gravel":[75,48,16,84], "ait-bouguemez":[65,24,43,76],
  "atlas-enduro":[64,16,67,46], "anti-atlas":[86,31,56,86], "grand-atlas":[78,17,58,62],
  "jebel":[65,41,23,76], "atlas-to":[37,66,17,74], "tizi-ntest-road":[78,52,17],
  "dades":[75,42,20,75], "around":[82,17,24,82], "marrakech":[60,70,16],
  "casablanca":[80,74,81,69], "imperial":[85,81,37,55]
};
export default function RouteProfile({tour}:{tour:Tour}){
  const labels = tour.profile?.labels ?? (waypoints as Record<string,string[][]>)[tour.slug];
  if(!labels) return null;
  const reference=tour.slug==="imlil-and-tizi-ntamatert-1-day";
  const heights=tour.profile?.heights ?? Object.entries(layouts).find(([key])=>tour.slug.startsWith(key))?.[1];
  const markers=reference?[imlil[0],imlil[10],imlil[19],imlil[27]]:
    labels.map((_,i)=>[100*i/(labels.length-1),heights?.[i]??60]);
  const outline=reference?imlil:markers.flatMap(([x,y],i)=>{
    if(!i) return [[x,y]];
    const [px,py]=markers[i-1];
    return [4,-3,1,-6,-3,4,0,-4,2,0].map((offset,j)=>{
      const f=(j+1)/10;
      return [px+(x-px)*f,py+(y-py)*f+(i%2?offset:-offset)];
    });
  });
  const line=outline.map(([x,y])=>x.toFixed(2)+","+y.toFixed(2)).join(" ");
  return <figure className={styles.frame} aria-label={tour.name+" route profile"}>
    <div className={styles.paper}>
      <div className={styles.plot}>
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polygon points={"0,100 "+line+" 100,100"} fill="#dbe4d4"/>
          <polyline points={line} stroke="#285f49" strokeLinejoin="round" strokeWidth="2.5" vectorEffect="non-scaling-stroke" fill="none"/>
        </svg>
        {markers.map(([x,y],i)=><div key={i} className={styles.dot} style={{left:x+"%",top:y+"%","--level":y*0.94+"px"} as React.CSSProperties}>
          <span><strong>{labels[i][0]}</strong>{labels[i][1]}</span>
        </div>)}
      </div>
    </div>
    <figcaption>{reference?"Illustrative elevation profile":"Selected waypoints · Schematic route, not to scale"}{tour.km?" · "+tour.km+" km":""}</figcaption>
  </figure>
}
