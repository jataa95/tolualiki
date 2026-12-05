/**
 * All copy and data for the site lives here.
 *
 * Facts come from the artist's own Instagram captions (titles, years, sizes,
 * stories). Anything marked TODO needs confirming with the studio before launch.
 */

export const site = {
  name: "Tolu Aliki",
  signature: "Aliki",
  role: "Contemporary Artist — Painter & Sculptor",
  city: "Lagos, Nigeria",
  studio: "The Art Studio",
  url: "https://tolualiki.vercel.app",
  /** TODO: add the studio email. While empty, enquiries are sent through Instagram DM. */
  email: "",
  instagram: "https://www.instagram.com/tolualiki/",
  instagramDm: "https://ig.me/m/tolualiki",
  threads: "https://www.threads.com/@tolualiki",
  wikipedia: "https://en.wikipedia.org/wiki/Tolu_Aliki",
  builtBy: { name: "oj.dzn", href: "https://ojdzn.vercel.app/?ref=tolualiki" },
};

/** sessionStorage key: the intro plays once per session. */
export const INTRO_KEY = "tolualiki-intro";

export type Theme = "Portraits" | "Scenes" | "Summer Memoirs";

export type Work = {
  slug: string;
  title: string;
  year: number;
  medium?: string;
  size?: string;
  theme: Theme;
  /** Main ground colour of the painting — drives the page colour around it. */
  accent: string;
  /** Text colour that reads on the accent. */
  on: string;
  w: number;
  h: number;
  alt: string;
  story: string[];
  note?: string;
};

const ACRYLIC = "Acrylic on canvas";

export const works: Work[] = [
  {
    slug: "guarded-peace",
    title: "Guarded Peace",
    year: 2026,
    theme: "Portraits",
    accent: "#C9191E",
    on: "#FFF4EC",
    w: 1080,
    h: 1255,
    alt: "A grey-faced figure with red-lidded eyes, set against a deep red ground, holding a small revolver close to the cheek.",
    story: [
      "Guarded Peace reflects on love, personal space and the importance of protecting one's inner peace. The figure is calm and watchful, comfortable with allowing closeness while still maintaining a sense of self.",
      "The work suggests that love can exist alongside healthy boundaries — choosing what we allow into our personal space, preserving our energy and creating room for relationships that bring warmth, trust and peace.",
      "At its heart, Guarded Peace is about loving while remaining at peace with yourself.",
    ],
  },
  {
    slug: "arrival",
    title: "Arrival",
    year: 2026,
    medium: ACRYLIC,
    size: "5 × 5 ft",
    theme: "Scenes",
    accent: "#E1579B",
    on: "#1A0E14",
    w: 1440,
    h: 1440,
    alt: "A man sits in a yellow vintage convertible while a couple in red and blue stands beside it, on a pink and maroon striped ground.",
    story: [
      "A man sits in the car while a couple stands beside it, gathered in a small moment before the journey continues. The scene suggests the simple intention of setting out to see loved ones — to check in on family and keep the bonds that hold people together.",
      "The car becomes a vessel for that quiet movement between homes and hearts, where care is shown not in grand gestures but in the decision to go, to visit and to remain connected.",
    ],
  },
  {
    slug: "crude-strategy",
    title: "Crude Strategy",
    year: 2026,
    medium: ACRYLIC,
    size: "4 × 4 ft",
    theme: "Portraits",
    accent: "#E0401B",
    on: "#FFF4EC",
    w: 1080,
    h: 1080,
    alt: "A suited figure holding a book titled Crude Deals & Strategy, framed in a black circle with oil tanks, a rig, a tanker and oil drums.",
    story: [
      "Behind every accomplished person is a younger version of themselves who once imagined what they might become. Crude Strategy reflects that journey of aspiration — finding one's place and eventually becoming part of the world once envisioned from afar.",
      "Created for a friend of the studio, a distinguished art collector and oil and gas leader, the work is a quiet portrait of ambition fulfilled, and a reminder that sometimes we find ourselves living inside dreams that began many years ago.",
    ],
    note: "Commission · Private collection",
  },
  {
    slug: "the-victor",
    title: "The Victor",
    year: 2026,
    medium: ACRYLIC,
    size: "4 × 3.5 ft",
    theme: "Portraits",
    accent: "#E3261C",
    on: "#FFF4EC",
    w: 1440,
    h: 1440,
    alt: "A figure in a purple ringed suit with a blue tie raises a gold trophy, inside a black circle on a red ground.",
    story: [
      "A portrait of achievement and quiet confidence. Holding the symbol of success, the figure reflects the rewards of perseverance, discipline and dedication.",
      "The work celebrates not only victory itself, but the journey required to earn it.",
    ],
  },
  {
    slug: "the-navigator",
    title: "The Navigator",
    year: 2026,
    medium: ACRYLIC,
    size: "4 × 3.5 ft",
    theme: "Portraits",
    accent: "#4DB2D5",
    on: "#08161C",
    w: 1080,
    h: 1080,
    alt: "A figure in a red striped jacket grips a ship's wheel, set inside a black circle on a sky-blue ground.",
    story: [
      "A portrait of quiet determination, focused on the possibilities that lie ahead.",
      "With steady hands at the helm and eyes fixed on the horizon, the figure becomes a symbol of purpose, direction, and the courage to chart one's own course.",
    ],
  },
  {
    slug: "presence",
    title: "Presence",
    year: 2026,
    theme: "Portraits",
    accent: "#D2161C",
    on: "#FFF4EC",
    w: 1440,
    h: 1482,
    alt: "A woman with large yellow-lidded eyes, flowing grey-striped hair and a black and white striped top holds a small green Ankara keyring, on a red ground.",
    story: [
      "The key image of Presence, shown in Abuja in June 2026.",
      "Bold, close and unhurried — a face that holds the room.",
    ],
  },
  {
    slug: "na-man-you-be",
    title: "Na Man You Be",
    year: 2026,
    theme: "Scenes",
    accent: "#EF5A15",
    on: "#1C0B03",
    w: 1440,
    h: 1440,
    alt: "A bearded man in a red cap, pink jacket and red sneakers sits on a bench reading a book titled Na Man You Be, under an orange sky by a wooden fence.",
    story: [
      "An unhurried evening: a man on a bench, a book in hand, the sun low behind the fence.",
      "The pidgin title on the cover — na man you be, you are a man — turns a quiet moment of reading into a small meditation on who we are becoming.",
    ],
  },
  {
    slug: "summer-memoirs",
    title: "Summer Memoirs",
    year: 2026,
    theme: "Summer Memoirs",
    accent: "#3CC43F",
    on: "#071A07",
    w: 1170,
    h: 1560,
    alt: "A woman in a bright green top leans on an orange table, eyes closed, against a beige sky with a pale moon and a speckled gold band.",
    story: [
      "There's something about summer the artist has always loved, especially the way women come alive in it — the colours, the sunshine, the little adventures, the freedom to dress up or do absolutely nothing.",
      "This series tries to capture those simple, beautiful moments that stay with us long after summer is gone. A little fun, a little nostalgia, and plenty of colour.",
    ],
  },
  {
    slug: "the-new-phase",
    title: "The New Phase",
    year: 2023,
    medium: ACRYLIC,
    size: "5 × 5 ft",
    theme: "Scenes",
    accent: "#B32A2B",
    on: "#FFF4EC",
    w: 1062,
    h: 1068,
    alt: "A family portrait: a boy with a ball reaches for his mother's hand, she in an orange floral dress, the father in a purple pinstripe jacket and bow tie, in a grey doorway on a red wall.",
    story: [
      "A family at a threshold — a boy reaching for his mother's hand, a father standing close behind, all three framed by an open doorway.",
      "A new chapter, entered together.",
    ],
  },
  {
    slug: "the-billionaires-club",
    title: "The Billionaires' Club",
    year: 2018,
    medium: ACRYLIC,
    theme: "Portraits",
    accent: "#B3171D",
    on: "#FFF4EC",
    w: 1080,
    h: 824,
    alt: "Five men in sharp suits with coloured lapels stand at a red striped table with red wine, a bottle and a cigar.",
    story: [
      "From The Billionaires' Club series — five men, five suits, one table.",
      "Commissioned in November 2018 and delivered in December 2018.",
    ],
    note: "Commission · Private collection",
  },
  {
    slug: "dreams",
    title: "Dreams",
    year: 2013,
    medium: ACRYLIC,
    size: "6 × 4 ft",
    theme: "Scenes",
    accent: "#DE9A22",
    on: "#1E1203",
    w: 1170,
    h: 1561,
    alt: "A winged figure in red embraces a woman in a green and black striped dress, each holding a yellow fruit, on an ochre ground.",
    story: [
      "An early work, painted in 2013 — a winged figure and a woman in green stripes, wrapped in an embrace.",
      "Many of the signatures that define the later work are already here: the oversized eyes, the stripes, the warmth.",
    ],
  },
];

export const themes: Theme[] = ["Portraits", "Scenes", "Summer Memoirs"];

export const getWork = (slug: string) => works.find((w) => w.slug === slug);
export const img = (folder: "works" | "studio", slug: string, small = false) => `/${folder}/${slug}${small ? "-sm" : ""}.webp`;

export const studio = [
  {
    slug: "artist-at-work",
    w: 1170,
    h: 1559,
    alt: "Tolu Aliki leaning over a table in a pink gingham shirt, painting turquoise into a line drawing of a reclining woman.",
    caption: "A random moment from the studio, working on the Summer Collection.",
  },
  {
    slug: "summer-memoirs-floor",
    w: 1170,
    h: 1170,
    alt: "Eight finished Summer Memoirs paintings laid out on a marble floor, with line drawings and a pair of feet in view.",
    caption: "Summer Memoirs, scattered on the studio floor.",
  },
  {
    slug: "before-they-find-their-walls",
    w: 1170,
    h: 1170,
    alt: "Large wrapped canvases lined up against a white studio wall on a marble floor, ready to leave.",
    caption: "Before They Find Their Walls — paintings waiting to begin new stories in different spaces.",
  },
];

export const process = [
  {
    n: "01",
    title: "Line first",
    body: "Each figure begins as a clean black drawing on the canvas — the pose, the tilt of the head, the oversized eyes.",
  },
  {
    n: "02",
    title: "Colour, flat and fearless",
    body: "Fields of red, orange, pink and green go down in bold, even layers. Playing with colour and watching everything slowly come together.",
  },
  {
    n: "03",
    title: "Signed and sent",
    body: "Signed “Aliki” with the year, wrapped, and lined up against the studio wall — waiting to find their walls.",
  },
];

export const exhibitions = [
  {
    title: "Presence",
    place: "Abuja",
    date: "June 2026",
    body: "A new body of portraits shown in Abuja — the faces of Presence and Essence.",
  },
  {
    title: "An evening with 41 Luxe",
    place: "Exhibition",
    date: "",
    body: "“An evening of meaningful conversations, beautiful art, and pieces finding new homes.” — 41 Luxe",
  },
];

export const words = ["Colour", "Presence", "Family", "Ambition", "Summer", "Love", "Boundaries", "Lagos", "Acrylic", "Joy"];

export const faqs = [
  {
    q: "Do you take commissions?",
    a: "Yes. Portraits like Crude Strategy and The Billionaires' Club series were made for collectors, built around their story. Share yours in the enquiry form and the studio will come back with ideas, a size and a timeline.",
  },
  {
    q: "Can I buy a work shown here?",
    a: "Availability changes as paintings find new homes. Enquire about any work and the studio will confirm whether it is available, or whether a related piece is.",
  },
  {
    q: "How large are the paintings?",
    a: "Recent canvases range from about 4 × 3.5 ft to 6 × 4 ft. Commissions can be scaled to your space.",
  },
  {
    q: "Where is the studio?",
    a: "Lagos, Nigeria. Delivery and shipping are arranged per work — ask for a quote to your city.",
  },
  {
    q: "Can I visit or exhibit the work?",
    a: "Galleries, collectors and press are welcome to get in touch about studio visits, loans and exhibitions.",
  },
];

/** Homepage text. Once the CMS is connected, these are only defaults: edit them at /studio → Homepage. */
export const home = {
  heroLede: "Big colour for quiet moments. Portraits of love, family and ambition — oversized eyes, clean black lines and grounds of red, pink and sky blue, painted in acrylic in Lagos.",
  words,
  featured: "crude-strategy",
  featuredQuote: "Behind every accomplished person is a younger version of themselves who once imagined what they might become.",
  featuredText: getWork("crude-strategy")!.story[1],
  artistLead: `Tolu Aliki is a contemporary Nigerian painter and sculptor working from ${site.studio} in Lagos.`,
  artistBio: [
    "Aliki’s figures are instantly recognisable: heavy-lidded, oversized eyes, clean black outlines, and grounds of saturated red, orange, pink and sky blue. Out of that bold language come quiet subjects — a couple before a journey, a family at a doorway, a woman doing absolutely nothing on a summer afternoon, a collector holding the book of his life's work.",
    "Across more than a decade of painting, the themes return: love and the boundaries that protect it, family and the effort to stay connected, ambition and the long road to it. The colour is joyful; the feeling underneath is tender.",
  ],
  pullQuote: "Love can exist alongside",
  pullQuoteHighlight: "healthy boundaries.",
  pullQuoteWork: "guarded-peace",
};

export const exhibitionPhoto = {
  slug: "exhibition-gallery",
  w: 1440,
  h: 1440,
  alt: "A white-walled gallery with track lighting showing four large Aliki paintings and three sculpted heads on plinths.",
};
