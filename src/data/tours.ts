import eBikeAdditions from "./eBikeAdditions.json";
import mtbAdditions from "./mtbAdditions.json";
export { photo } from "./photos";
export type Stage = {
  title: string;
  text: string;
  km: number | null;
  ascent: number | null;
};
export type Tour = {
  slug: string;
  name: string;
  type: string;
  level: string;
  description: string;
  km: number | null;
  ascent: number | null;
  high: number | null;
  image: string;
  start: string;
  stages: Stage[];
  related: string[];
  profile?: { labels: string[][]; heights: number[] };
};
export const tours: Tour[] = [
  {
    slug: "imlil-and-tizi-ntamatert-1-day",
    name: "Imlil and Tizi n’Tamatert",
    type: "MTB",
    level: "Intermediate",
    description:
      "Climb out of Imlil and descend the far side of the pass towards Asni.",
    km: 32,
    ascent: 650,
    high: null,
    image: "ride3.webp",
    start: "Imlil",
    stages: [
      {
        title: "Tamatert pass and Asni",
        text: "Cross Tizi n’Tamatert and ride the Imenane valley trails to Asni.",
        km: 32,
        ascent: 650,
      },
    ],
    related: [
      "toubkal-trails-via-imlil-and-azzaden-3-day",
      "high-atlas-singletrack-5-day",
      "tizi-nmzik-and-azzaden-enduro-1-day",
    ],
  },
  {
    slug: "kik-plateau-to-ouirgane-1-day",
    name: "Kik Plateau to Ouirgane",
    type: "MTB",
    level: "Moderate",
    description:
      "Ride from open grazing land to the wooded slopes above Ouirgane.",
    km: 38,
    ascent: 750,
    high: null,
    image: "atlas.webp",
    start: "Kik Plateau",
    stages: [
      {
        title: "Kik to Ouirgane",
        text: "Cross the Kik Plateau and descend towards the Ouirgane basin.",
        km: 38,
        ascent: 750,
      },
    ],
    related: [
      "imlil-and-tizi-ntamatert-1-day",
      "tizi-nmzik-and-azzaden-enduro-1-day",
      "oukaimeden-to-ourika-1-day",
    ],
  },
  {
    slug: "agafay-and-lake-lalla-takerkoust-by-e-bike-1-day",
    name: "Agafay and Lake Lalla Takerkoust by E-Bike",
    type: "E-MTB",
    level: "Easy",
    description:
      "Combine the pale ridges of the stone desert with a lakeside ride.",
    km: 35,
    ascent: 450,
    high: null,
    image: "view7.webp",
    start: "Agafay",
    stages: [
      {
        title: "Agafay lakeside circuit",
        text: "Follow the rolling Agafay tracks to Lake Lalla Takerkoust.",
        km: 35,
        ascent: 450,
      },
    ],
    related: [
      "toubkal-e-mtb-from-marrakech-1-day",
      "atlas-e-bike-journey-4-day",
      "tizi-ntest-gravel-crossing-5-day",
    ],
  },
  {
    slug: "tizi-nmzik-and-azzaden-enduro-1-day",
    name: "Tizi n’Mzik and Azzaden Enduro",
    type: "MTB",
    level: "Challenging",
    description: "Tackle a high pass and a technical descent into Azzaden.",
    km: 30,
    ascent: 780,
    high: null,
    image: "ride0.webp",
    start: "Imlil",
    stages: [
      {
        title: "Azzaden descent",
        text: "Reach Tizi n’Mzik before taking the rocky descent into the valley.",
        km: 30,
        ascent: 780,
      },
    ],
    related: [
      "imlil-and-tizi-ntamatert-1-day",
      "toubkal-trails-via-imlil-and-azzaden-3-day",
      "high-atlas-singletrack-5-day",
    ],
  },
  {
    slug: "oukaimeden-to-ourika-1-day",
    name: "Oukaïmeden to Ourika",
    type: "MTB",
    level: "Challenging",
    description:
      "Leave the high ski slopes for the orchards of the Ourika Valley.",
    km: 34,
    ascent: 350,
    high: null,
    image: "view3.webp",
    start: "Oukaïmeden",
    stages: [
      {
        title: "Ourika descent",
        text: "Ride down from the Oukaïmeden plateau towards the Ourika River.",
        km: 34,
        ascent: 350,
      },
    ],
    related: [
      "tizi-nmzik-and-azzaden-enduro-1-day",
      "imlil-and-tizi-ntamatert-1-day",
      "kik-plateau-to-ouirgane-1-day",
    ],
  },
  {
    slug: "asni-family-valley-ride-1-day",
    name: "Asni Family Valley Ride",
    type: "MTB",
    level: "Easy",
    description:
      "A short village ride with gentle climbs for families and first-time trail riders.",
    km: 18,
    ascent: 200,
    high: null,
    image: "view6.webp",
    start: "Asni",
    stages: [
      {
        title: "Asni orchards",
        text: "Explore the orchards and village tracks surrounding Asni.",
        km: 18,
        ascent: 200,
      },
    ],
    related: [
      "imlil-and-tizi-ntamatert-1-day",
      "kik-plateau-to-ouirgane-1-day",
      "tizi-nmzik-and-azzaden-enduro-1-day",
    ],
  },
  {
    slug: "tafraoute-painted-rocks-1-day",
    name: "Tafraoute Painted Rocks",
    type: "MTB",
    level: "Easy",
    description:
      "Explore pink granite formations and painted boulders on a short loop.",
    km: 22,
    ascent: 220,
    high: null,
    image: "view4.webp",
    start: "Tafraoute",
    stages: [
      {
        title: "Granite country",
        text: "Ride out to the painted rocks and return through the granite hills.",
        km: 22,
        ascent: 220,
      },
    ],
    related: [
      "anti-atlas-from-tafraoute-to-ait-mansour-7-day",
      "asni-family-valley-ride-1-day",
      "imlil-and-tizi-ntamatert-1-day",
    ],
  },
  {
    slug: "toubkal-e-mtb-from-marrakech-1-day",
    name: "Toubkal E-MTB from Marrakech",
    type: "E-MTB",
    level: "Moderate",
    description:
      "Spend a day on electric mountain bikes in the valleys beneath Toubkal.",
    km: 35,
    ascent: 700,
    high: null,
    image: "view6.webp",
    start: "Marrakech",
    stages: [
      {
        title: "Toubkal foothills",
        text: "Transfer to the mountains and ride above Imlil towards Tizi n’Tamatert.",
        km: 35,
        ascent: 700,
      },
    ],
    related: [
      "atlas-e-bike-journey-4-day",
      "imlil-and-tizi-ntamatert-1-day",
      "tizi-nmzik-and-azzaden-enduro-1-day",
    ],
  },
  {
    slug: "toubkal-trails-via-imlil-and-azzaden-3-day",
    name: "Toubkal Trails via Imlil and Azzaden",
    type: "MTB",
    level: "Intermediate",
    description:
      "Link forest paths around Imlil with a high crossing and a finish in Ouirgane.",
    km: 72,
    ascent: 1730,
    high: null,
    image: "ride3.webp",
    start: "Marrakech",
    stages: [
      {
        title: "Tidli forest",
        text: "Warm up in Tidli forest after the drive to Imlil.",
        km: 16,
        ascent: 450,
      },
      {
        title: "Mzik pass",
        text: "Cross Tizi n’Mzik into Azzaden.",
        km: 22,
        ascent: 780,
      },
      {
        title: "Nfiss Valley",
        text: "Follow the Nfiss towards Ouirgane.",
        km: 34,
        ascent: 500,
      },
    ],
    related: [
      "imlil-and-tizi-ntamatert-1-day",
      "high-atlas-singletrack-5-day",
      "tizi-nmzik-and-azzaden-enduro-1-day",
    ],
  },
  {
    slug: "atlas-e-bike-journey-4-day",
    name: "Atlas E-Bike Journey",
    type: "E-MTB",
    level: "Moderate",
    description:
      "Ride from the walnut groves of Asni to the open desert at Agafay.",
    km: 148,
    ascent: 3100,
    high: null,
    image: "view6.webp",
    start: "Asni",
    stages: [
      {
        title: "Asni to Imlil",
        text: "Climb the valley road from Asni to Imlil.",
        km: 28,
        ascent: 1000,
      },
      {
        title: "Tamatert pass",
        text: "Cross Tizi n’Tamatert and continue to Ouirgane.",
        km: 42,
        ascent: 800,
      },
      {
        title: "Kik Plateau",
        text: "Reach Amizmiz by way of the Kik Plateau.",
        km: 40,
        ascent: 950,
      },
      {
        title: "Agafay finish",
        text: "Pass Lake Lalla Takerkoust on the way to Agafay.",
        km: 38,
        ascent: 350,
      },
    ],
    related: [
      "toubkal-e-mtb-from-marrakech-1-day",
      "agafay-and-lake-lalla-takerkoust-by-e-bike-1-day",
      "imlil-and-tizi-ntamatert-1-day",
    ],
  },
  {
    slug: "essaouira-argan-forest-and-atlantic-coast-4-day",
    name: "Essaouira Argan Forest and Atlantic Coast",
    type: "MTB",
    level: "Moderate",
    description:
      "Alternate between coastal tracks, argan woodland and the foothills inland.",
    km: 135,
    ascent: 1650,
    high: null,
    image: "ride2.webp",
    start: "Essaouira",
    stages: [
      {
        title: "Cap Sim dunes",
        text: "Explore Diabat and the dunes near Cap Sim.",
        km: 20,
        ascent: 150,
      },
      {
        title: "Argan woodland",
        text: "Follow a circuit through the argan forest.",
        km: 45,
        ascent: 500,
      },
      {
        title: "Sidi Kaouki",
        text: "Return to the ocean at Sidi Kaouki.",
        km: 38,
        ascent: 450,
      },
      {
        title: "Jbel Hadid",
        text: "Climb into the foothills of Jbel Hadid.",
        km: 32,
        ascent: 550,
      },
    ],
    related: [
      "kik-plateau-to-ouirgane-1-day",
      "middle-atlas-cedar-forests-5-day",
      "imlil-and-tizi-ntamatert-1-day",
    ],
  },
  {
    slug: "high-atlas-singletrack-5-day",
    name: "High Atlas Singletrack",
    type: "MTB",
    level: "Intermediate",
    description:
      "Connect the Imenane and Azzaden valleys before crossing the Kik Plateau.",
    km: 149,
    ascent: 3400,
    high: null,
    image: "ride0.webp",
    start: "Marrakech",
    stages: [
      {
        title: "Imlil warm-up",
        text: "Transfer to Imlil for a short opening loop.",
        km: 14,
        ascent: 400,
      },
      {
        title: "Tamatert to Imi Oughlad",
        text: "Ride over Tamatert towards Imi Oughlad.",
        km: 28,
        ascent: 700,
      },
      {
        title: "Upper Azzaden",
        text: "Traverse the upper slopes into Azzaden.",
        km: 26,
        ascent: 900,
      },
      {
        title: "Ijoukak trails",
        text: "Continue via Ijoukak towards Ouirgane.",
        km: 36,
        ascent: 450,
      },
      {
        title: "Kik to the lake",
        text: "Finish beside Lake Lalla Takerkoust after crossing Kik.",
        km: 45,
        ascent: 950,
      },
    ],
    related: [
      "imlil-and-tizi-ntamatert-1-day",
      "toubkal-trails-via-imlil-and-azzaden-3-day",
      "tizi-nmzik-and-azzaden-enduro-1-day",
    ],
  },
  {
    slug: "middle-atlas-cedar-forests-5-day",
    name: "Middle Atlas Cedar Forests",
    type: "MTB",
    level: "Moderate",
    description:
      "Ride between cedar woods, lakes and springs on a loop from Fes.",
    km: 189,
    ascent: 3030,
    high: null,
    image: "ride3.webp",
    start: "Fes",
    stages: [
      {
        title: "Ifrane",
        text: "Transfer to Ifrane for a forest circuit.",
        km: 26,
        ascent: 450,
      },
      {
        title: "The lakes route",
        text: "Link Dayet Aoua with Azrou via Michlifen.",
        km: 45,
        ascent: 600,
      },
      {
        title: "Azrou cedars",
        text: "Explore the cedar trails around Azrou.",
        km: 48,
        ascent: 880,
      },
      {
        title: "Aguelmame Azigza",
        text: "Ride from Aïn Leuh to Lake Aguelmame Azigza.",
        km: 40,
        ascent: 750,
      },
      {
        title: "Oum Er-Rbia",
        text: "Visit the Oum Er-Rbia springs before returning to Fes.",
        km: 30,
        ascent: 350,
      },
    ],
    related: [
      "kik-plateau-to-ouirgane-1-day",
      "essaouira-argan-forest-and-atlantic-coast-4-day",
      "imlil-and-tizi-ntamatert-1-day",
    ],
  },
  {
    slug: "tizi-ntest-gravel-crossing-5-day",
    name: "Tizi n’Test Gravel Crossing",
    type: "Gravel",
    level: "Intermediate",
    description:
      "Cross the High Atlas from Marrakech to Taroudant on gravel tracks and pass roads.",
    km: 257,
    ascent: 3210,
    high: null,
    image: "view7.webp",
    start: "Marrakech",
    stages: [
      {
        title: "Agafay to Amizmiz",
        text: "Reach Amizmiz through Agafay.",
        km: 65,
        ascent: 750,
      },
      {
        title: "Kik Plateau",
        text: "Traverse Kik towards Ouirgane.",
        km: 42,
        ascent: 850,
      },
      {
        title: "Tinmel approach",
        text: "Climb past Tinmel to the foot of the pass.",
        km: 45,
        ascent: 1000,
      },
      {
        title: "Tizi n’Test crossing",
        text: "Crest Tizi n’Test and descend to Taroudant.",
        km: 85,
        ascent: 550,
      },
      {
        title: "Taroudant",
        text: "Circle the ramparts before departure.",
        km: 20,
        ascent: 60,
      },
    ],
    related: [
      "imlil-and-tizi-ntamatert-1-day",
      "toubkal-trails-via-imlil-and-azzaden-3-day",
      "high-atlas-singletrack-5-day",
    ],
  },
  {
    slug: "ait-bouguemez-happy-valley-6-day",
    name: "Aït Bouguemez Happy Valley",
    type: "MTB",
    level: "Intermediate",
    description:
      "Explore the central High Atlas from Demnate to the shores of Bin el Ouidane.",
    km: 165,
    ascent: 2700,
    high: null,
    image: "atlas.webp",
    start: "Marrakech",
    stages: [
      {
        title: "Imi n’Ifri",
        text: "Ride near Demnate and the natural bridge of Imi n’Ifri.",
        km: 18,
        ascent: 350,
      },
      {
        title: "Happy Valley",
        text: "Transfer into Aït Bouguemez for an easy spin.",
        km: 22,
        ascent: 250,
      },
      {
        title: "Aït Bouli",
        text: "Link Sidi Moussa with Aït Bouli via Iouaridène.",
        km: 30,
        ascent: 500,
      },
      {
        title: "Zaouiat Ahansal",
        text: "Cross the pass into Zaouiat Ahansal.",
        km: 42,
        ascent: 900,
      },
      {
        title: "Cathedral Rock",
        text: "Ride towards Cathedral Rock.",
        km: 38,
        ascent: 500,
      },
      {
        title: "Bin el Ouidane",
        text: "Finish at Bin el Ouidane before the drive to Marrakech.",
        km: 15,
        ascent: 200,
      },
    ],
    related: [
      "imlil-and-tizi-ntamatert-1-day",
      "toubkal-trails-via-imlil-and-azzaden-3-day",
      "high-atlas-singletrack-5-day",
    ],
  },
  {
    slug: "atlas-enduro-week-7-day",
    name: "Atlas Enduro Week",
    type: "MTB",
    level: "Expert",
    description:
      "Six riding days on steep lines from Oukaïmeden to the Kik Plateau.",
    km: 190,
    ascent: 3700,
    high: null,
    image: "view3.webp",
    start: "Marrakech",
    stages: [
      {
        title: "Marrakech arrival",
        text: "Arrive in Marrakech for bike preparation.",
        km: 0,
        ascent: 0,
      },
      {
        title: "Ourika descent",
        text: "Descend from Oukaïmeden into Ourika.",
        km: 34,
        ascent: 350,
      },
      {
        title: "Tamatert laps",
        text: "Ride several lines below Tizi n’Tamatert.",
        km: 30,
        ascent: 600,
      },
      {
        title: "Mzik pass",
        text: "Cross Mzik for the descent into Azzaden.",
        km: 24,
        ascent: 750,
      },
      {
        title: "Ijoukak ridges",
        text: "Follow the ridges to Ijoukak.",
        km: 30,
        ascent: 800,
      },
      {
        title: "Ouirgane trails",
        text: "Drop from Tizi n’Test towards Ouirgane.",
        km: 40,
        ascent: 500,
      },
      {
        title: "Kik finale",
        text: "Finish on Kik before returning to Marrakech.",
        km: 32,
        ascent: 700,
      },
    ],
    related: [
      "imlil-and-tizi-ntamatert-1-day",
      "tizi-nmzik-and-azzaden-enduro-1-day",
      "toubkal-trails-via-imlil-and-azzaden-3-day",
    ],
  },
  {
    slug: "anti-atlas-from-tafraoute-to-ait-mansour-7-day",
    name: "Anti Atlas from Tafraoute to Aït Mansour",
    type: "MTB",
    level: "Intermediate",
    description:
      "Five days of riding through granite country, palm gardens and kasbah villages.",
    km: 185,
    ascent: 3200,
    high: null,
    image: "view4.webp",
    start: "Agadir",
    stages: [
      {
        title: "Arrival in Agadir",
        text: "Transfer from Agadir to Tafraoute.",
        km: 0,
        ascent: 0,
      },
      {
        title: "Painted rocks",
        text: "Loop around the painted boulders.",
        km: 30,
        ascent: 400,
      },
      {
        title: "Ammeln Valley",
        text: "Explore villages beneath the Ammeln cliffs.",
        km: 38,
        ascent: 850,
      },
      {
        title: "Aït Mansour",
        text: "Descend into Aït Mansour gorge.",
        km: 32,
        ascent: 450,
      },
      {
        title: "Tafraoute return",
        text: "Climb back towards Tafraoute.",
        km: 40,
        ascent: 800,
      },
      {
        title: "Tizourgane",
        text: "Ride to the kasbah at Tizourgane.",
        km: 45,
        ascent: 700,
      },
      {
        title: "Agadir departure",
        text: "Return by road to Agadir.",
        km: 0,
        ascent: 0,
      },
    ],
    related: [
      "tafraoute-painted-rocks-1-day",
      "imlil-and-tizi-ntamatert-1-day",
      "toubkal-trails-via-imlil-and-azzaden-3-day",
    ],
  },
  {
    slug: "grand-atlas-traverse-to-ait-ben-haddou-8-day",
    name: "Grand Atlas Traverse to Aït Ben Haddou",
    type: "MTB",
    level: "Intermediate",
    description:
      "Trace a route from Imlil through the Ounila Valley to the oases of southern Morocco.",
    km: 193,
    ascent: 2800,
    high: null,
    image: "atlas.webp",
    start: "Marrakech",
    stages: [
      {
        title: "Marrakech arrival",
        text: "Arrive in Marrakech.",
        km: 0,
        ascent: 0,
      },
      {
        title: "Tidli forest",
        text: "Ride the Tidli trails above Imlil.",
        km: 20,
        ascent: 550,
      },
      {
        title: "Tacheddirt",
        text: "Cross to Tacheddirt and the Imenane Valley.",
        km: 30,
        ascent: 900,
      },
      {
        title: "Telouet",
        text: "Ride from Tichka towards Telouet.",
        km: 26,
        ascent: 250,
      },
      {
        title: "Ounila Valley",
        text: "Follow the Ounila to Tamdaght.",
        km: 42,
        ascent: 450,
      },
      {
        title: "Aït Ben Haddou",
        text: "Link Aït Ben Haddou with Fint oasis.",
        km: 40,
        ascent: 400,
      },
      {
        title: "Skoura",
        text: "Explore Skoura before returning to Marrakech.",
        km: 35,
        ascent: 250,
      },
      { title: "Departure", text: "Depart from Marrakech.", km: 0, ascent: 0 },
    ],
    related: [
      "atlas-to-sahara-expedition-10-day",
      "imlil-and-tizi-ntamatert-1-day",
      "toubkal-trails-via-imlil-and-azzaden-3-day",
    ],
  },
  {
    slug: "jebel-saghro-and-dades-gorge-8-day",
    name: "Jebel Saghro and Dadès Gorge",
    type: "MTB",
    level: "Intermediate",
    description:
      "Cross volcanic mountain country between the Dadès and the Draa palm groves.",
    km: 244,
    ascent: 3500,
    high: null,
    image: "view3.webp",
    start: "Marrakech",
    stages: [
      {
        title: "Marrakech arrival",
        text: "Arrive in Marrakech.",
        km: 0,
        ascent: 0,
      },
      {
        title: "Skoura",
        text: "Transfer over Tichka and ride around Skoura.",
        km: 20,
        ascent: 150,
      },
      {
        title: "Valley of Roses",
        text: "Reach Dadès through the Valley of Roses.",
        km: 48,
        ascent: 650,
      },
      {
        title: "Dadès Gorge",
        text: "Loop through the gorge.",
        km: 36,
        ascent: 650,
      },
      {
        title: "Ikniouen",
        text: "Climb from Boumalne to Ikniouen.",
        km: 45,
        ascent: 900,
      },
      {
        title: "Saghro crossing",
        text: "Cross Tazazert and pass Bab n’Ali on the descent to N’Kob.",
        km: 55,
        ascent: 700,
      },
      {
        title: "Draa Valley",
        text: "Continue to the palm gardens at Agdz.",
        km: 40,
        ascent: 450,
      },
      {
        title: "Return to Marrakech",
        text: "Drive back to Marrakech.",
        km: 0,
        ascent: 0,
      },
    ],
    related: [
      "grand-atlas-traverse-to-ait-ben-haddou-8-day",
      "atlas-to-sahara-expedition-10-day",
      "imlil-and-tizi-ntamatert-1-day",
    ],
  },
  {
    slug: "atlas-to-sahara-expedition-10-day",
    name: "Atlas to Sahara Expedition",
    type: "MTB",
    level: "Intermediate",
    description:
      "Travel from the trails around Imlil to the dunes at Erg Chebbi via Dadès and Saghro.",
    km: 335,
    ascent: 4050,
    high: null,
    image: "view2.webp",
    start: "Marrakech",
    stages: [
      {
        title: "Marrakech arrival",
        text: "Meet in Marrakech.",
        km: 0,
        ascent: 0,
      },
      {
        title: "Imlil",
        text: "Start riding in the Imlil valley.",
        km: 22,
        ascent: 600,
      },
      {
        title: "Ounila Valley",
        text: "Follow the Ounila from Telouet to Aït Ben Haddou.",
        km: 50,
        ascent: 500,
      },
      {
        title: "Fint oasis",
        text: "Ride between Fint and Skoura.",
        km: 35,
        ascent: 300,
      },
      {
        title: "Valley of Roses",
        text: "Cross the Valley of Roses towards Dadès.",
        km: 48,
        ascent: 650,
      },
      { title: "Ikniouen", text: "Climb to Ikniouen.", km: 45, ascent: 900 },
      {
        title: "Tazazert pass",
        text: "Cross Tazazert to reach N’Kob.",
        km: 55,
        ascent: 700,
      },
      {
        title: "Tazzarine",
        text: "Follow the southern tracks to Tazzarine.",
        km: 50,
        ascent: 300,
      },
      {
        title: "Erg Chebbi",
        text: "Ride to the edge of Erg Chebbi.",
        km: 30,
        ascent: 100,
      },
      {
        title: "Desert sunrise",
        text: "Watch sunrise over the dunes before departure.",
        km: 0,
        ascent: 0,
      },
    ],
    related: [
      "grand-atlas-traverse-to-ait-ben-haddou-8-day",
      "imlil-and-tizi-ntamatert-1-day",
      "toubkal-trails-via-imlil-and-azzaden-3-day",
    ],
  },
  {
    slug: "tizi-ntest-road-climb-1-day",
    name: "Tizi n’Test Road Climb",
    type: "Road cycling",
    level: "Challenging",
    description:
      "Ride from Ouirgane past Tinmel and tackle the long series of bends to the pass.",
    km: 95,
    ascent: 1850,
    high: 2092,
    image: "view5.webp",
    start: "Ouirgane",
    stages: [
      {
        title: "Tinmel and the summit",
        text: "Follow the Nfis valley to Tinmel. Settle into a steady cadence on the hairpins above the village, then stop at the pass for views south before returning by vehicle.",
        km: 95,
        ascent: 1850,
      },
    ],
    related: [
      "around-toubkal-by-road-bike-6-day",
      "marrakech-and-atlas-road-cycling-3-day",
      "dades-gorge-road-ride-1-day",
    ],
  },
  {
    slug: "dades-gorge-road-ride-1-day",
    name: "Dadès Gorge Road Ride",
    type: "Road cycling",
    level: "Challenging",
    description:
      "Climb the stacked bends of Tissadrine and follow the gorge towards Msemrir.",
    km: 110,
    ascent: 1600,
    high: null,
    image: "view5.webp",
    start: "Boumalne Dadès",
    stages: [
      {
        title: "Tissadrine switchbacks",
        text: "Start in Boumalne and ride upstream between the red cliffs. After the tight bends at Tissadrine, continue towards Msemrir for lunch and retrace the route down the gorge.",
        km: 110,
        ascent: 1600,
      },
    ],
    related: [
      "tizi-ntest-road-climb-1-day",
      "around-toubkal-by-road-bike-6-day",
      "marrakech-and-atlas-road-cycling-3-day",
    ],
  },
  {
    slug: "around-toubkal-by-road-bike-6-day",
    name: "Around Toubkal by Road Bike",
    type: "Road cycling",
    level: "Challenging",
    description:
      "Circle the Toubkal massif via two mountain passes, the Ounila Valley and the saffron fields of Taliouine.",
    km: null,
    ascent: null,
    high: 2260,
    image: "view5.webp",
    start: "Marrakech",
    stages: [
      {
        title: "Marrakech arrival",
        text: "Meet in Marrakech, adjust the bike fit and review the mountain stages.",
        km: 0,
        ascent: 0,
      },
      {
        title: "Tizi n’Tichka and Aït Ben Haddou",
        text: "Climb to the Tichka pass and follow the descent into the Ounila Valley towards the earthen walls of Aït Ben Haddou.",
        km: null,
        ascent: null,
      },
      {
        title: "On to Tazenakht",
        text: "Pass Ouarzazate and head across the open southern plateau to the weaving town of Tazenakht.",
        km: null,
        ascent: null,
      },
      {
        title: "Saffron country",
        text: "Follow the rolling foothills west to Taliouine, breaking up the ride with stops in the villages.",
        km: null,
        ascent: null,
      },
      {
        title: "Tizi n’Test and Tinmel",
        text: "Cross the western High Atlas at Tizi n’Test and descend past Tinmel towards Ouirgane.",
        km: null,
        ascent: null,
      },
      {
        title: "Return to Marrakech",
        text: "Choose a final spin or a transfer from Ouirgane according to your flight time.",
        km: null,
        ascent: null,
      },
    ],
    related: [
      "tizi-ntest-road-climb-1-day",
      "marrakech-and-atlas-road-cycling-3-day",
      "tizi-nmzik-and-azzaden-enduro-1-day",
    ],
  },
  {
    slug: "marrakech-and-atlas-road-cycling-3-day",
    name: "Marrakech and Atlas Road Cycling",
    type: "Road cycling",
    level: "Challenging",
    description:
      "Work up to the Oukaïmeden climb over three days of riding through Asni and Ourika.",
    km: null,
    ascent: null,
    high: 2600,
    image: "view5.webp",
    start: "Marrakech",
    stages: [
      {
        title: "Tahanaout to Asni",
        text: "Leave Marrakech on the roads south to Tahanaout, then ride uphill into Asni.",
        km: null,
        ascent: null,
      },
      {
        title: "The orchards of Ourika",
        text: "Cross the foothills and descend between terraces into the Ourika Valley, pausing for coffee along the way.",
        km: null,
        ascent: null,
      },
      {
        title: "Oukaïmeden mountain road",
        text: "Take the long climb towards the plateau at your own pace. Descend to the meeting point for the drive back to Marrakech.",
        km: null,
        ascent: null,
      },
    ],
    related: [
      "tizi-ntest-road-climb-1-day",
      "around-toubkal-by-road-bike-6-day",
      "dades-gorge-road-ride-1-day",
    ],
  },
  {
    slug: "casablanca-to-safi-by-road-bike-4-day",
    name: "Casablanca to Safi by Road Bike",
    type: "Road cycling",
    level: "Moderate",
    description:
      "Follow the Atlantic south through El Jadida, Oualidia lagoon and the pottery town of Safi.",
    km: null,
    ascent: null,
    high: 150,
    image: "view8.webp",
    start: "Casablanca",
    stages: [
      {
        title: "El Jadida waterfront",
        text: "Ride south from Casablanca and leave time to walk inside the old coastal fortifications.",
        km: null,
        ascent: null,
      },
      {
        title: "The lagoon at Oualidia",
        text: "Start on flatter roads and follow the gentle rises to the lagoon for an evening by the water.",
        km: null,
        ascent: null,
      },
      {
        title: "Coastal cliffs to Safi",
        text: "Ride between farmland and sea cliffs before exploring the pottery quarter in Safi.",
        km: null,
        ascent: null,
      },
      {
        title: "Last coastal spin",
        text: "Take a short morning ride before the return transfer to Casablanca.",
        km: null,
        ascent: null,
      },
    ],
    related: [
      "imperial-cities-road-cycling-4-day",
      "tizi-ntest-road-climb-1-day",
      "dades-gorge-road-ride-1-day",
    ],
  },
  {
    slug: "imperial-cities-road-cycling-4-day",
    name: "Imperial Cities Road Cycling",
    type: "Road cycling",
    level: "Moderate",
    description:
      "Link Rabat, Meknes and Fes on rolling roads with a stop near the Roman ruins of Volubilis.",
    km: null,
    ascent: null,
    high: 700,
    image: "view8.webp",
    start: "Casablanca",
    stages: [
      {
        title: "Casablanca to Rabat",
        text: "Ride north towards Rabat and spend the afternoon near the oceanfront kasbah and the gardens of Chellah.",
        km: null,
        ascent: null,
      },
      {
        title: "Farmland to Meknes",
        text: "Leave the coast and cross the agricultural hills, stopping in a market town en route to Meknes.",
        km: null,
        ascent: null,
      },
      {
        title: "Volubilis and Fes",
        text: "Ride near the Roman site of Volubilis before continuing east to the lanes of the Fes medina.",
        km: null,
        ascent: null,
      },
      {
        title: "A morning in Fes",
        text: "Choose a short ride or explore the medina on foot before your onward transfer.",
        km: null,
        ascent: null,
      },
    ],
    related: [
      "casablanca-to-safi-by-road-bike-4-day",
      "tizi-ntest-road-climb-1-day",
      "dades-gorge-road-ride-1-day",
    ],
  },
{
  "slug": "atlas-marrakech-road-cycling-2-day",
  "name": "Atlas Marrakech Road Cycling",
  "type": "Road cycling",
  "level": "Intermediate",
  "description": "Climb from the Ourika Valley to Tizi n’Tadmamt, spend the night in Asni and return across the Kik Plateau.",
  "km": null,
  "ascent": null,
  "high": 1813,
  "image": "view5.webp",
  "start": "Marrakech",
  "stages": [
    {
      "title": "Marrakech to Asni via the Ourika Valley",
      "text": "Travel from Marrakech to the river road in Ourika. The first 10 km follow the water before the road turns uphill towards Tizi n’Tadmamt at about 1,813 m. Beyond the pass, follow the contour of the hillside through Sidi Fares, then descend to Asni for the night.",
      "km": null,
      "ascent": null
    },
    {
      "title": "Asni to Marrakech via the Kik Plateau",
      "text": "Climb out of the orchard valley onto the limestone plateau. Allow time on the ridge to look back towards the Toubkal massif before following the rolling road down towards the plain. Finish the journey back in Marrakech.",
      "km": null,
      "ascent": null
    }
  ],
  "related": [
    "marrakech-and-atlas-road-cycling-3-day",
    "around-toubkal-by-road-bike-6-day",
    "casablanca-to-safi-by-road-bike-4-day"
  ]
},
{
  "slug": "atlas-mountains-road-cycling-4-day",
  "name": "Atlas Mountains Road Cycling",
  "type": "Road cycling",
  "level": "Intermediate",
  "description": "Ride the Oukaïmeden mountain road, climb towards Tizi n’Test and cross the Kik Plateau on the way back to Marrakech.",
  "km": null,
  "ascent": null,
  "high": 2600,
  "image": "atlas.webp",
  "start": "Marrakech",
  "stages": [
    {
      "title": "Marrakech to Oukaïmeden via Ourika",
      "text": "Begin in the Ourika Valley after leaving Marrakech. Settle into the winding climb towards the ski station at roughly 2,600 m. The road opens above the villages as you gain height. Spend the night in Oukaïmeden.",
      "km": null,
      "ascent": null
    },
    {
      "title": "Ourika Valley to Asni",
      "text": "Return towards Ourika and follow the mountain road across the hillside. Look north across the Haouz plain before passing Sidi Fares. A long descent brings you into the orchards of Asni for the evening.",
      "km": null,
      "ascent": null
    },
    {
      "title": "Asni, Tinmel and the Tizi n’Test climb",
      "text": "Head towards the Nfis Valley and follow the road past Tinmel. The final bends lead towards Tizi n’Test, about 2,092 m above sea level. Regroup at the pass and finish the day in Ouirgane. Confirm the return transport and riding distance before departure.",
      "km": null,
      "ascent": null
    },
    {
      "title": "Ouirgane to Marrakech across the Kik Plateau",
      "text": "Leave the valley for the rising road to Kik. The open plateau gives a last view of the higher peaks before the route drops towards the Marrakech plain. Arrange the final meeting point around your onward travel.",
      "km": null,
      "ascent": null
    }
  ],
  "related": [
    "marrakech-and-atlas-road-cycling-3-day",
    "around-toubkal-by-road-bike-6-day",
    "casablanca-to-safi-by-road-bike-4-day"
  ]
},
{
  "slug": "atlas-mountains-to-atlantic-coast-road-cycling-9-day",
  "name": "Atlas Mountains to Atlantic Coast",
  "type": "Road cycling",
  "level": "Intermediate",
  "description": "Cross Tizi n’Test, ride through the granite hills of Tafraoute and follow the western valleys to the Atlantic and Essaouira.",
  "km": null,
  "ascent": null,
  "high": 2092,
  "image": "view8.webp",
  "start": "Marrakech",
  "stages": [
    {
      "title": "Arrival in Marrakech",
      "text": "Meet in Marrakech and leave time to assemble or collect your bike. Review the mountain stages and agree on the departure arrangements before spending the night in the city.",
      "km": 0,
      "ascent": null
    },
    {
      "title": "Marrakech to Asni via the Ourika foothills",
      "text": "Transfer towards Tadmamt to begin riding above the Ourika Valley. The undulating road leads into a long descent towards Asni. Follow the river past cultivated terraces and small bridges to the overnight stop.",
      "km": null,
      "ascent": null
    },
    {
      "title": "Asni to Oulad Berhil via Ouirgane",
      "text": "Ride towards Ouirgane and tackle the approach to Tizi n’Test. Pause at the pass before the winding descent towards the Souss plain. Citrus groves line the final approach to Oulad Berhil.",
      "km": null,
      "ascent": null
    },
    {
      "title": "Into the Anti-Atlas and Tafraoute",
      "text": "A morning transfer takes you into argan country. Ride through dry hills and granite formations before descending into Tafraoute. Leave time to walk around town as the late light reaches the surrounding rocks.",
      "km": null,
      "ascent": null
    },
    {
      "title": "Tafraoute to Aït Baha and Agadir",
      "text": "Follow the hillside roads past villages and fortified buildings. The proposed riding section covers about 70 km, with a descent towards the lake near Aït Baha. Transfer to Agadir for the evening.",
      "km": null,
      "ascent": null
    },
    {
      "title": "Agadir to Imouzzer through Paradise Valley",
      "text": "Turn inland from the ocean towards Paradise Valley. Follow the bends through the gorge and climb through the western foothills to Imouzzer, where the cooler upland air marks a change from the coast.",
      "km": null,
      "ascent": null
    },
    {
      "title": "Imouzzer towards Imsouane and Essaouira",
      "text": "Descend through palm-lined valleys and cross a series of rocky hills towards the coastal road near Imsouane. Finish cycling at the coast and transfer to Essaouira for a walk through the old town.",
      "km": null,
      "ascent": null
    },
    {
      "title": "Essaouira to Marrakech",
      "text": "Spend the morning exploring the fishing port and medina on foot. Travel inland to Marrakech for a final evening in the city.",
      "km": 0,
      "ascent": null
    },
    {
      "title": "Departure from Marrakech",
      "text": "Pack your equipment and arrange the transfer to the airport around your flight. Confirm space for a bike case if travelling with your own road bike.",
      "km": 0,
      "ascent": null
    }
  ],
  "related": [
    "marrakech-and-atlas-road-cycling-3-day",
    "around-toubkal-by-road-bike-6-day",
    "casablanca-to-safi-by-road-bike-4-day"
  ]
},
  ...mtbAdditions,
  ...eBikeAdditions,
];
export function getTour(slug: string) {
  const t = tours.find((t) => t.slug === slug);
  if (!t) throw Error("Unknown tour " + slug);
  return {
    ...t,
    path: "/cycling-trips/trip/" + slug + "/",
    duration: t.stages.length + (t.stages.length === 1 ? " day" : " days"),
  };
}
