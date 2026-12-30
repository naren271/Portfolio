// Every project, in the order it appears on the site. Best work first.
// Each one gets its own page at /work/<slug>. Edit text or reorder freely.

import { xrDrafts } from "./xr-drafts";

export type Media =
  | { type: "image"; src: string; w: number; h: number; title: string }
  | { type: "youtube"; id: string; w: number; h: number; poster: string; title: string; half?: true }
  | { type: "video"; src: string; w: number; h: number; poster: string; title: string };

export type Work = {
  slug: string;
  title: string;
  category: string;
  also?: string[]; // more Portfolio categories this project appears under, e.g. a film under Animation
  listed?: false; // false: keeps its page, but stays out of the Portfolio lists
  subtitle: string;
  published: string; // YYYY-MM-DD, or "" to leave the date out
  description: string[];
  software: string[];
  cover: string; // the image people click to open the project
  coverPosition?: string; // which part of the cover to keep in view, e.g. "center 30%"
  artstation?: string;
  live?: { href: string; label: string }; // something to open and try: a button under the title and beside the text
  media: Media[];
};

const AS = "https://naren27.artstation.com/projects/";
const A = "https://cdna.artstation.com/p/assets/images/images/";
const B = "https://cdnb.artstation.com/p/assets/images/images/";

// Files in /public/work
const LOCAL = `${process.env.NEXT_PUBLIC_BASE_PATH}/work/`;

const img = (src: string, w: number, h: number, title = ""): Media => ({ type: "image", src, w, h, title });

export const works: Work[] = [
  {
    slug: "barchan",
    title: "Barchan: Interactive Architectural Website",
    category: "Architectural Visualization",
    subtitle: "Turn the building, open a floor and walk through its rooms",
    published: "2026-12-30",
    description: [
      "Barchan is a concept residence at the edge of the Dubai desert, eight floors under a curve shaped like a dune. You can explore it in the browser, on a computer or a phone.",
      "Turn the building, open any floor and step inside. From there you look around in 360 degrees and walk from room to room. Outside, five views change between day, sunset and night.",
      "I built the residence in Blender and rendered the views in D5 Render. The website itself runs on three.js.",
    ],
    software: ["Blender", "D5 Render", "three.js"],
    cover: LOCAL + "barchan/residence.webp",
    coverPosition: "center 0%", // keeps the top of the curve in view
    live: { href: "https://naren271.github.io/Barchan/", label: "Open the interactive website" }, // its own GitHub project, also called Barchan
    media: [
      img(LOCAL + "barchan/residence.webp", 1920, 1080, "The residence from the garden"),
      img(LOCAL + "barchan/lake.webp", 1920, 1080, "Across the lake"),
      img(LOCAL + "barchan/entrance.webp", 1920, 1080, "Entrance"),
      img(LOCAL + "barchan/majlis.webp", 1920, 1080, "Majlis"),
      img(LOCAL + "barchan/dining.webp", 1920, 1080, "Dining and kitchen"),
      img(LOCAL + "barchan/bedroom.webp", 1920, 1080, "Main bedroom"),
      img(LOCAL + "barchan/bedroom3.webp", 1920, 1080, "Bedroom 3"),
      img(LOCAL + "barchan/court.webp", 1920, 1080, "Pool court at sunset"),
      img(LOCAL + "barchan/night.webp", 1920, 1080, "The residence at night"),
    ],
  },
  {
    slug: "aurelia-waterfront-residences",
    title: "Aurelia Waterfront Residences",
    category: "Architectural Visualization",
    also: ["Animation"],
    subtitle: "Making a waterfront address feel real before it exists",
    published: "2026-12-19",
    description: [
      "Off-plan buyers have to trust a place they can’t visit. Aurelia is a fictional development I created to work on that problem. The launch film follows the order a buyer would meet it: the towers from the water, the lobby, the living spaces and suites, then the gym and the terraces.",
      "I modelled the towers and interiors in Blender, then dressed, lit and filmed them in D5 Render. Natural light carries the argument. Low sun across the floors shows depth and material by day, and at dusk the lit windows show the building as somewhere people live.",
      "The result is a launch film, two fast-cut reels and ten stills in a single design language, from the facade to the bedside lamp.",
    ],
    software: ["Blender", "D5 Render"],
    cover: LOCAL + "aurelia/waterfront-hero.webp", // the towers from the water; the aerial stays inside the project
    artstation: AS + "8v1weG",
    media: [
      { type: "youtube", id: "12Pi6MkPUbM", w: 1920, h: 1080, poster: LOCAL + "aurelia/launch-film.webp", title: "The launch film" },
      { type: "youtube", id: "m3E1k8z0ssg", w: 1920, h: 1080, poster: LOCAL + "aurelia/reel-1.webp", title: "Reel 1: Day to night", half: true },
      { type: "youtube", id: "z0QyGCJnWyQ", w: 1920, h: 1080, poster: LOCAL + "aurelia/reel-2.webp", title: "Reel 2: Curated interiors to sunset", half: true },
      img(LOCAL + "aurelia/waterfront-hero.webp", 1920, 1080, "The towers from the water"),
      img(LOCAL + "aurelia/aerial.webp", 1920, 1080, "Aerial view"),
      img(LOCAL + "aurelia/pool-deck.webp", 1920, 1080, "Pool deck"),
      img(LOCAL + "aurelia/grand-lobby.webp", 1920, 1080, "Grand lobby"),
      img(LOCAL + "aurelia/fitness-center.webp", 1920, 1080, "Fitness center"),
      img(LOCAL + "aurelia/living-room.webp", 1920, 1080, "Living room"),
      img(LOCAL + "aurelia/kitchen.webp", 1920, 1080, "Kitchen"),
      img(LOCAL + "aurelia/master-bedroom.webp", 1920, 1080, "Master bedroom"),
      img(LOCAL + "aurelia/master-bathroom.webp", 1920, 1080, "Master bathroom"),
      img(LOCAL + "aurelia/dusk.webp", 1920, 1080, "Dusk"),
    ],
  },
  {
    slug: "the-swing-house",
    title: "The Swing House",
    category: "Architectural Visualization",
    also: ["Animation"],
    subtitle: "A warm Indian family home that feels lived in",
    published: "2026-12-23",
    description: [
      "Many interior renders look finished but empty. I wanted this two-storey house to feel like it belongs to someone, so I designed it around one object: a teak swing on brass chains by the living room window.",
      "A tight palette holds the rooms together: teak, brass, cane and lime plaster, with green and terracotta as accents. The details place it in an Indian home, with patterned tiles in the dining area, kolam art in the halls and a mango leaf toran over the inner door.",
      "I built the house in Blender, then lit and filmed it in D5 Render. Low evening sun rakes across the plaster and wood, so the texture shows. Some furniture and plants come from the BlenderKit and D5 libraries.",
    ],
    software: ["Blender", "D5 Render"],
    cover: LOCAL + "swing-house/outside.webp",
    media: [
      { type: "video", src: LOCAL + "swing-house/film.mp4", w: 1920, h: 1080, poster: LOCAL + "swing-house/outside.webp", title: "The film" },
      img(LOCAL + "swing-house/outside.webp", 1920, 1080, "The house in evening sun"),
      img(LOCAL + "swing-house/waiting-area.webp", 1920, 1080, "Waiting area"),
      img(LOCAL + "swing-house/swing.webp", 1920, 1080, "The swing"),
      img(LOCAL + "swing-house/living-room.webp", 1920, 1080, "Living room"),
      img(LOCAL + "swing-house/dining.webp", 1920, 1080, "Dining"),
      img(LOCAL + "swing-house/kitchen.webp", 1920, 1080, "Kitchen"),
      img(LOCAL + "swing-house/green-bedroom.webp", 1920, 1080, "Green bedroom"),
      img(LOCAL + "swing-house/terracotta-bedroom.webp", 1920, 1080, "Terracotta bedroom"),
      img(LOCAL + "swing-house/teak-bedroom.webp", 1920, 1080, "Teak bedroom"),
      img(LOCAL + "swing-house/hanging-chair.webp", 1920, 1080, "Hanging chair"),
    ],
  },
  {
    slug: "the-forgotten-district",
    title: "The Forgotten District",
    category: "Environment Design",
    subtitle: "A whole district from one modular kit, Blender to Unreal Engine",
    published: "2025-04-22",
    description: [
      "The brief I set myself: every corner should hint at who lived here and why they left. Rusted container homes, patched apartment blocks, tangled power lines and rooftop water tanks do the talking.",
      "Modelling a district building by building doesn’t scale, so I built a kit in Blender: container houses, apartment blocks, roof sheets, water tanks, AC units, ladders, electric poles, crates and sandbags. The risk with any kit is visible repetition. I broke it up through layout, layering and props.",
      "I baked the kit to PBR textures, then assembled, lit and shot the scene in Unreal Engine with Sequencer.",
      "My role: concept, modelling, texturing and baking, level layout, lighting, cinematics and edit.",
    ],
    software: ["Blender", "Substance 3D Painter", "Unreal Engine", "Premiere Pro", "Photoshop"],
    cover: LOCAL + "covers/the-forgotten-district.webp",
    artstation: AS + "6LXJKw",
    media: [
      {
        type: "youtube",
        id: "kMZ00IcynCM",
        w: 1280,
        h: 720,
        poster: "https://cdnb.artstation.com/p/assets/videos/images/087/252/259/large/naren-maxresdefault.jpg",
        title: "Greed City — a Dystopian Alley",
      },
      img(A + "087/248/082/large/naren-sq1-0080.jpg", 3840, 2160, "Beauty Shot 01"),
      img(B + "087/248/101/large/naren-sq2-0001.jpg", 3840, 2160, "Beauty Shot 02"),
      img(A + "087/248/426/large/naren-sq6-0168.jpg", 3840, 2160, "Beauty Shot 03"),
      img(B + "087/248/501/large/naren-sq7-0103.jpg", 3840, 2160, "Beauty Shot 04"),
      img(B + "087/248/771/large/naren-sq10-0134.jpg", 3840, 2160, "Beauty Shot 05"),
      img(B + "087/252/603/large/naren-highresscreenshot00008.jpg", 1924, 1084, "Props and street kit"),
      img(A + "087/252/616/large/naren-highresscreenshot00011.jpg", 1924, 1084, "Apartment blocks"),
      img(B + "087/252/595/large/naren-highresscreenshot00006.jpg", 1924, 1084, "Container houses"),
    ],
  },
  {
    slug: "voidborn",
    title: "Voidborn",
    category: "Environment Design",
    subtitle: "Holding the eye on one small figure in an endless space",
    published: "2026-10-20",
    description: [
      "The challenge in Voidborn was scale: how to keep a small meditating figure the most important thing in a landscape that never ends.",
      "I solved it with colour temperature and contrast. A golden sigil opens behind him, the warmest and brightest point in the frame, while the geometry below stays cold and dark. The eye lands on him first, then discovers how far down the rest goes.",
      "The story stays open on purpose. Has he escaped reality, found an inner world, or entered something unknown?",
      "My focus: composition, lighting, atmosphere and cinematic rendering.",
    ],
    software: ["Blender", "After Effects", "Photoshop"],
    cover: LOCAL + "covers/voidborn.webp",
    artstation: AS + "Y884xb",
    media: [
      img(B + "103/368/957/large/naren-cover-image.webp", 3840, 2140, "The full scene"),
      img(B + "103/369/139/large/naren-cover-2.webp", 3840, 2160, "The structures below"),
      img(B + "103/369/325/large/naren-5.webp", 3840, 1600, "The figure"),
      img(B + "103/369/335/large/naren-6.webp", 3840, 2160, "The sigil"),
      img(B + "103/369/577/large/naren-cover-4.webp", 3840, 2160, "Embers and symbols"),
      img(A + "103/370/634/large/naren-screenshot-2026-10-20-124712.webp", 1912, 1022, "Process"),
      {
        type: "youtube",
        id: "D252DMiZvVo",
        w: 1280,
        h: 720,
        poster: "https://cdnb.artstation.com/p/assets/videos/images/103/369/501/large/naren-maxresdefault.jpg",
        title: "Meditating monk",
      },
      {
        type: "video",
        src: "https://cdn.artstation.com/p/video_sources/003/530/214/take-01-copy.mp4",
        w: 1920,
        h: 1080,
        poster: "https://cdna.artstation.com/p/assets/video_clips/images/103/369/734/large/naren-thumb.jpg",
        title: "Animation",
      },
    ],
  },
  {
    slug: "boult-earbuds",
    title: "Boult Earbuds: Product Film",
    category: "Product Visualization",
    also: ["Animation"],
    subtitle: "A studio commercial, made without a studio",
    published: "2024-12-08",
    description: [
      "A short advertising-style film and stills for Boult wireless earbuds, made to show how far a product launch can go before a camera is booked.",
      "I modelled the case and buds to match the real product, then built soft-touch plastic, gloss and metal as separate materials. Small glossy products live or die by their reflections, so I lit them with a graphic ring light that draws a clean edge around each form.",
      "My role: modelling, materials, lighting, animation and rendering.",
      "Fan work, not affiliated with Boult.",
    ],
    software: ["Blender"],
    cover: LOCAL + "covers/boult-earbuds.webp",
    artstation: AS + "0lBOB8",
    media: [
      img(B + "082/678/447/large/naren-earbuds.jpg", 2560, 1440, "Final render"),
      {
        type: "video",
        src: "https://cdn.artstation.com/p/video_sources/002/318/627/vid.mp4",
        w: 1920,
        h: 1086,
        poster: "https://cdnb.artstation.com/p/assets/video_clips/images/082/678/449/large/naren-thumb.jpg",
        title: "Product animation",
      },
      img(B + "082/678/443/large/naren-screenshot-2024-12-08-100222-qdv-rvuwo-transformed.jpg", 4000, 2248, "The case opening"),
      img(B + "082/678/445/large/naren-screenshot-2024-12-08-100135-transformed.jpg", 4000, 2248, "Earbuds and case"),
    ],
  },
  {
    slug: "realme-earphones",
    title: "Realme Buds Wired",
    category: "Product Visualization",
    subtitle: "Making a simple product worth a second look",
    published: "2024-10-29",
    description: [
      "Wired earphones are small, dark and familiar, which makes them hard to light. Too little light and the shape disappears. Too much and black rubber turns grey.",
      "I matched the magnetic earbuds, cable and three-button remote to reference photos and kept the hard-surface topology clean so highlights run smoothly. Low-key lighting does the rest: rubber and plastic separate by how sharp their highlights are.",
      "Fan work, not affiliated with Realme.",
    ],
    software: ["Blender"],
    cover: LOCAL + "covers/realme-earphones.webp",
    artstation: AS + "K3RxYW",
    media: [
      img(B + "081/434/537/large/naren-4-2.jpg", 1920, 1080, "Material detail"),
      img(B + "081/434/527/large/naren-1-2.jpg", 1920, 1080, "The earbuds"),
      img(A + "081/434/534/large/naren-3.jpg", 1080, 1920, "The full set"),
      img(B + "081/434/531/large/naren-2.jpg", 1920, 1080, "Three-button remote and jack"),
      img(A + "081/434/540/large/naren-5.jpg", 1920, 1080, "Magnetic earbuds, joined"),
      img(B + "081/434/545/large/naren-7.jpg", 1080, 1920, "The full set, second angle"),
      img(B + "082/309/661/large/naren-screenshot-2024-11-26-222917.jpg", 1919, 1056, "The model in Blender"),
      img(B + "082/309/527/large/naren-screenshot-2024-11-26-222428.jpg", 1919, 1056, "Studio lighting setup"),
    ],
  },
  {
    slug: "the-last-delivery",
    title: "The Last Delivery",
    category: "Environment Design",
    subtitle: "One robot, one alley, one question",
    published: "2024-12-10",
    description: [
      "A small delivery robot rolls through the empty backstreets of a city at dusk. No one is left to sign for the parcel. Is this its last delivery?",
      "The robot had to earn sympathy without a face, so posture, size and setting do that work. I designed and modelled it on a single wheel, then built the alley to explain its world: brick facades, roller shutters, AC units, bins and layered graffiti. A cold dusk sky against small pools of warm lamp light keeps it quiet and lonely.",
      "My role: robot design, environment modelling, texturing, lighting, composition and post-production.",
    ],
    software: ["Blender", "Photoshop"],
    cover: LOCAL + "covers/the-last-delivery.webp",
    coverPosition: "center 85%",
    artstation: AS + "JrbRNa",
    media: [
      img(LOCAL + "last-delivery/b1.webp", 1920, 1080, "The robot"),
      img(LOCAL + "last-delivery/r1.webp", 1080, 1080, "The alley"),
      img(LOCAL + "last-delivery/b2.webp", 1080, 1080, "Robot close-up"),
      img(LOCAL + "last-delivery/r2.webp", 1080, 1080, "The robot at the door"),
      img(LOCAL + "last-delivery/r3.webp", 1080, 1080, "Brick facades and AC units"),
      img(LOCAL + "last-delivery/r4.webp", 1080, 1080, "Lamp light"),
      img(LOCAL + "last-delivery/r5.webp", 1080, 1080, "Roller shutter and graffiti layers"),
      img(LOCAL + "last-delivery/r6.webp", 1080, 1080, "The alley from above"),
      img(A + "082/739/352/large/naren-3.jpg", 1080, 1080, "Process"),
      img(A + "082/739/412/large/naren-photo-collage-png.jpg", 1920, 1080, "Main inspiration"),
      img(A + "082/739/372/large/naren-screenshot-2024-12-10-105501.jpg", 1919, 1079, "Blender viewport"),
      img(A + "082/739/378/large/naren-screenshot-2024-12-10-113101.jpg", 1919, 1079, "Blender wireframe view"),
    ],
  },
  {
    slug: "motolube-oil-bottle",
    title: "Motolube 4T: Packaging Render",
    category: "Product Visualization",
    subtitle: "An advertising packshot where the label stays true",
    published: "2025-02-11",
    description: [
      "On a packshot, the label is the product. It has to read perfectly on a curved bottle, without stretching at the edges.",
      "I modelled the Motolube 4T 20W-40 bottle and cap from reference and fitted the label artwork to the curve. Soft studio lighting shows the satin plastic without glare across the text, and lets the red cap stand out.",
      "Fan work, not affiliated with Motolube.",
    ],
    software: ["Blender"],
    cover: LOCAL + "covers/motolube-oil-bottle.webp",
    artstation: AS + "4NP0Z4",
    media: [
      img(A + "084/802/374/large/naren-out.jpg", 2560, 1440, "Final render"),
      img(B + "084/802/379/large/naren-screenshot-2025-02-11-131302.jpg", 1919, 1031, "Camera view in Blender"),
      img(B + "084/802/383/large/naren-screenshot-2025-02-11-131405.jpg", 1110, 811, "The bottle model"),
      img(B + "084/802/387/large/naren-screenshot-2025-02-11-131542.jpg", 1919, 1026, "Studio lighting setup"),
    ],
  },
  {
    slug: "road-safety",
    title: "Speed Thrills, But Kills",
    category: "Animation",
    subtitle: "A 52-second film that lands before the impact",
    published: "2026-12-21",
    description: [
      "People tune out road safety messages, so this film doesn’t lecture. A man walks into town, a speeding car doesn’t stop, and the ambulance comes.",
      "The tension comes from the edit. It cuts between his unhurried walk and a camera fixed to the car, so the viewer knows before he does. The sound follows the same contrast: engine and tyres on the car, then near silence just before the impact.",
      "It ends on one message: drive slow, stop at crossings, save lives.",
    ],
    software: ["Blender", "Premiere Pro"],
    cover: LOCAL + "road-safety/car.webp",
    coverPosition: "left center",
    artstation: AS + "zzXQ82",
    media: [
      { type: "video", src: LOCAL + "road-safety/film.mp4", w: 1920, h: 1080, poster: LOCAL + "road-safety/car.webp", title: "The film" },
      img(LOCAL + "road-safety/walk.webp", 1920, 1080, "The walk"),
      img(LOCAL + "road-safety/crossing.webp", 1920, 1080, "The crossing"),
      img(LOCAL + "road-safety/street.webp", 1920, 1080, "The car leaves"),
      img(LOCAL + "road-safety/paramedics.webp", 1920, 1080, "Paramedics at the crossing"),
      img(LOCAL + "road-safety/ambulance.webp", 1920, 1080, "The ambulance"),
      img(LOCAL + "road-safety/clay-car.webp", 1920, 1042, "Blender viewport: the car"),
      img(LOCAL + "road-safety/clay-ambulance.webp", 1920, 1042, "Blender viewport: the ambulance"),
      img(LOCAL + "road-safety/clay-paramedics.webp", 1920, 1042, "Blender viewport: the paramedics"),
    ],
  },
  {
    slug: "interior-design",
    title: "Living Hall: Interior Study",
    category: "Architectural Visualization",
    subtitle: "The early study my interior work grew from",
    published: "2024-11-26",
    description: [
      "A family living hall with a sofa, coffee table, TV wall and decor, modelled and lit in Blender. I keep it here to show the starting point. The questions it raised about light and scale are the ones I answered later in Aurelia and The Swing House.",
    ],
    software: ["Blender"],
    cover: LOCAL + "covers/interior-design.webp",
    artstation: AS + "6Lwy36",
    media: [
      img(A + "088/023/106/large/naren-5555555.jpg", 1908, 1068, "Render 1"),
      img(A + "082/306/982/large/naren-1.jpg", 1920, 1080, "Render 2"),
      img(B + "082/306/987/large/naren-2.jpg", 1920, 1080, "Render 3"),
      img(B + "088/023/133/large/naren-4444444444.jpg", 1910, 1068, "Render 4"),
      img(A + "082/308/922/large/naren-interior.jpg", 5120, 2880, "Another version"),
      img(B + "082/309/695/large/naren-screenshot-2024-11-26-222753.jpg", 1919, 1049, "Viewport"),
    ],
  },
  {
    slug: "echoes-of-the-chola-empire",
    title: "Echoes of the Chola Empire",
    category: "Concept Art",
    subtitle: "A 2D concept painting about what survives",
    published: "2024-10-30",
    description: [
      "A hero stands in the ruins of an ancient Chola city, looking towards the future. The film Aayirathil Oruvan was my main inspiration and visual reference.",
      "The composition carries the idea. The broken city shows how much time has passed, while its architecture still proves what the empire built. The figure stands on those remains, so loss and hope share one frame.",
      "I drew the character and the city as separate outlines first, so each silhouette worked alone before I brought them together in the final painting.",
    ],
    software: [],
    cover: LOCAL + "covers/echoes-of-the-chola-empire.webp",
    coverPosition: "center 30%",
    artstation: AS + "YG8w4w",
    media: [
      img(B + "081/439/263/large/naren-1.jpg", 2356, 2356, "Final"),
      img(B + "081/439/239/large/naren-character-final-out-transformed.jpg", 2826, 4000, "Character"),
      img(A + "081/439/248/large/naren-character-outline.jpg", 2480, 3508, "Character outline"),
      img(B + "081/439/231/large/naren-2.jpg", 2480, 2480, "City outline"),
    ],
  },
  ...xrDrafts, // local preview only
];

/** The Portfolio, best first: every public ArtStation project. AURELIA, The Forgotten District and Voidborn lead. */
export const listed = works.filter((w) => w.listed !== false);
export const inCategory = (w: Work, c: string) => w.category === c || Boolean(w.also?.includes(c));
// Graphic Design is ready for public samples: a category shows only once it has a project
export const categories = ["Architectural Visualization", "XR", "Product Visualization", "Environment Design", "Concept Art", "Animation", "Graphic Design"].filter((c) =>
  listed.some((w) => inCategory(w, c)),
);
export const getWork = (slug: string) => works.find((w) => w.slug === slug);
