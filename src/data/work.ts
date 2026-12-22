// Every project, in the order it appears on the site. Best work first.
// Each one gets its own page at /work/<slug>. Edit text or reorder freely.

import { xrDrafts } from "./xr-drafts";

export type Media =
  | { type: "image"; src: string; w: number; h: number; title: string }
  | { type: "youtube"; id: string; w: number; h: number; poster: string; title: string }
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
    slug: "aurelia-waterfront-residences",
    title: "Aurelia Waterfront Residences",
    category: "Architectural Visualization",
    also: ["Animation"],
    subtitle: "Architectural film: towers, amenities and residence",
    published: "2026-12-19",
    description: [
      "Aurelia is a fictional waterfront development, shown the way a buyer would meet it: the towers from the water, the pool deck and grand lobby, then the rooms of one residence.",
      "I built the towers and interiors in Blender, then dressed, lit and filmed them in D5 Render. Natural light does most of the work. Low sun crosses the floors by day, and the same building glows over the water at dusk.",
      "The result is a short film and ten stills that share one design language, from the facade to the bedside lamp.",
    ],
    software: ["Blender", "D5 Render"],
    cover: LOCAL + "aurelia/waterfront-hero.webp", // the towers from the water; the aerial stays inside the project
    artstation: AS + "8v1weG",
    media: [
      {
        type: "youtube",
        id: "kmbRlLqFyxg",
        w: 1920,
        h: 1080,
        poster: LOCAL + "aurelia/waterfront-hero.webp",
        title: "Aurelia, the film",
      },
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
    slug: "the-forgotten-district",
    title: "The Forgotten District",
    category: "Environment Design",
    subtitle: "Dystopian environment, from Blender to Unreal Engine",
    published: "2025-04-22",
    description: [
      "A district that the city left behind: rusted container homes, patched apartment blocks, tangled power lines and rooftop water tanks, slowly being taken back by time.",
      "I built the environment as a kit of modular buildings and props in Blender, including container houses, apartment blocks, roof sheets, water tanks, AC units, ladders, electric poles, crates and sandbags. I baked them to PBR textures, then assembled, lit and shot the scene in Unreal Engine with Sequencer.",
      "The goal was environmental storytelling. Every corner should hint at who lived here and why they left.",
      "My role: concept, modelling, texturing and baking, level layout, lighting, cinematics and edit.",
    ],
    software: ["Blender", "Substance 3D Painter", "Unreal Engine", "Premiere Pro", "Photoshop"],
    cover: A + "087/248/082/large/naren-sq1-0080.jpg",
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
      img(B + "087/252/603/large/naren-highresscreenshot00008.jpg", 1924, 1084, "Assets"),
      img(A + "087/252/616/large/naren-highresscreenshot00011.jpg", 1924, 1084, "Assets"),
      img(B + "087/252/595/large/naren-highresscreenshot00006.jpg", 1924, 1084, "Assets"),
    ],
  },
  {
    slug: "voidborn",
    title: "Voidborn",
    category: "Environment Design",
    subtitle: "Surreal environment and cinematic lighting",
    published: "2026-10-20",
    description: [
      "Voidborn explores the boundary between consciousness and the unknown through the image of a solitary figure suspended in meditation above an endless geometric landscape. A glowing golden sigil emerges from the darkness behind him, creating a mysterious focal point that suggests a connection to something beyond the physical world.",
      "The scene contrasts the warmth of the luminous symbols and floating embers with the cold, abstract structures beneath the figure. Through dramatic lighting, atmospheric depth, and carefully composed camera angles, the artwork creates a sense of isolation, transcendence, and otherworldly energy.",
      "With this piece, I wanted to create a surreal visual experience that leaves room for interpretation, inviting viewers to question whether the figure has escaped reality, discovered an inner world, or entered something entirely unknown.",
      "Focus: Environment composition, lighting, atmosphere, and cinematic rendering.",
    ],
    software: ["Blender", "After Effects", "Photoshop"],
    cover: B + "103/369/139/large/naren-cover-2.webp",
    artstation: AS + "Y884xb",
    media: [
      img(B + "103/368/957/large/naren-cover-image.webp", 3840, 2140, "Render 1"),
      img(B + "103/369/139/large/naren-cover-2.webp", 3840, 2160, "Render 2"),
      img(B + "103/369/325/large/naren-5.webp", 3840, 1600, "Render 3"),
      img(B + "103/369/335/large/naren-6.webp", 3840, 2160, "Render 4"),
      img(B + "103/369/577/large/naren-cover-4.webp", 3840, 2160, "Render 5"),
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
    slug: "boult-airpods",
    title: "Boult AirPods: Product Film",
    category: "Product Visualization",
    also: ["Animation"],
    subtitle: "Product film and stills",
    published: "2024-12-08",
    description: [
      "A short advertising-style film and stills for Boult wireless earbuds. I modelled the case and buds to match the real product, built the materials (soft-touch plastic, gloss and metal accents), and lit them like a studio commercial against a graphic ring light.",
      "My role: modelling, materials, lighting, animation and rendering.",
      "Fan work, not affiliated with Boult.",
    ],
    software: ["Blender"],
    cover: B + "082/678/447/large/naren-earbuds.jpg",
    artstation: AS + "0lBOB8",
    media: [
      img(B + "082/678/447/large/naren-earbuds.jpg", 2560, 1440, "Render 01"),
      {
        type: "video",
        src: "https://cdn.artstation.com/p/video_sources/002/318/627/vid.mp4",
        w: 1920,
        h: 1086,
        poster: "https://cdnb.artstation.com/p/assets/video_clips/images/082/678/449/large/naren-thumb.jpg",
        title: "Product animation",
      },
      img(B + "082/678/443/large/naren-screenshot-2024-12-08-100222-qdv-rvuwo-transformed.jpg", 4000, 2248, "Render 02"),
      img(B + "082/678/445/large/naren-screenshot-2024-12-08-100135-transformed.jpg", 4000, 2248, "Render 03"),
    ],
  },
  {
    slug: "realme-earphones",
    title: "Realme Buds Wired",
    category: "Product Visualization",
    subtitle: "Product modelling and studio lighting",
    published: "2024-10-29",
    description: [
      "A studio render study of Realme wired earphones: magnetic earbuds, the cable and the three-button remote. I matched the shapes from real reference photos and focused on clean hard-surface topology, believable rubber and plastic materials, and dramatic low-key lighting.",
      "Fan work, not affiliated with Realme.",
    ],
    software: ["Blender"],
    cover: B + "081/434/537/large/naren-4-2.jpg",
    artstation: AS + "K3RxYW",
    media: [
      img(B + "081/434/537/large/naren-4-2.jpg", 1920, 1080),
      img(B + "081/434/527/large/naren-1-2.jpg", 1920, 1080),
      img(A + "081/434/534/large/naren-3.jpg", 1080, 1920),
      img(B + "081/434/531/large/naren-2.jpg", 1920, 1080),
      img(A + "081/434/540/large/naren-5.jpg", 1920, 1080),
      img(B + "081/434/545/large/naren-7.jpg", 1080, 1920),
      img(B + "082/309/661/large/naren-screenshot-2024-11-26-222917.jpg", 1919, 1056, "Viewport"),
      img(B + "082/309/527/large/naren-screenshot-2024-11-26-222428.jpg", 1919, 1056, "Viewport"),
    ],
  },
  {
    slug: "the-last-delivery",
    title: "The Last Delivery",
    category: "Environment Design",
    subtitle: "Environment and robot design",
    published: "2024-12-10",
    description: [
      "A small delivery robot rolls through the empty backstreets of a city at dusk. No one is left to sign for the parcel. Is this its last delivery?",
      "I designed and modelled the single-wheel robot and built the alley around it: brick facades, roller shutters, AC units, bins, warm practical lamps and layered graffiti. Lighting contrasts the cold dusk sky with small pools of warm lamp light, to keep the robot's world quiet and lonely.",
      "My role: robot design, environment modelling, texturing, lighting, composition and post-production.",
    ],
    software: ["Blender", "Photoshop"],
    cover: LOCAL + "last-delivery/r1.webp",
    coverPosition: "center 85%",
    artstation: AS + "JrbRNa",
    media: [
      img(LOCAL + "last-delivery/b1.webp", 1920, 1080, "The robot"),
      img(LOCAL + "last-delivery/r1.webp", 1080, 1080, "The alley"),
      img(LOCAL + "last-delivery/b2.webp", 1080, 1080, "Robot close-up"),
      img(LOCAL + "last-delivery/r2.webp", 1080, 1080, "Street view"),
      img(LOCAL + "last-delivery/r3.webp", 1080, 1080, "Street view"),
      img(LOCAL + "last-delivery/r4.webp", 1080, 1080, "Street view"),
      img(LOCAL + "last-delivery/r5.webp", 1080, 1080, "Street view"),
      img(LOCAL + "last-delivery/r6.webp", 1080, 1080, "Street view"),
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
    subtitle: "Advertising packshot",
    published: "2025-02-11",
    description: [
      "A packshot of a Motolube 4T 20W-40 engine oil bottle, made for advertising use. I modelled the bottle and cap from reference, applied the label artwork with correct curvature, and set up soft studio lighting to show the plastic's satin finish and the red cap.",
      "Fan work, not affiliated with Motolube.",
    ],
    software: ["Blender"],
    cover: A + "084/802/374/large/naren-out.jpg",
    artstation: AS + "4NP0Z4",
    media: [
      img(A + "084/802/374/large/naren-out.jpg", 2560, 1440, "Final render"),
      img(B + "084/802/379/large/naren-screenshot-2025-02-11-131302.jpg", 1919, 1031, "Viewport 1"),
      img(B + "084/802/383/large/naren-screenshot-2025-02-11-131405.jpg", 1110, 811, "Viewport 2"),
      img(B + "084/802/387/large/naren-screenshot-2025-02-11-131542.jpg", 1919, 1026, "Viewport 3"),
    ],
  },
  {
    slug: "road-safety",
    title: "Speed Thrills, But Kills",
    category: "Animation",
    subtitle: "Road safety film",
    published: "2026-12-21",
    description: [
      "A 52-second road safety film about one crossing. A man walks into town, a speeding car doesn't stop, and the ambulance comes.",
      "The edit cuts between his unhurried walk and a camera fixed to the car, so the two meet before he knows it. The sound keeps the same contrast: engine and tyres on the car, then near silence just before the impact.",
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
    subtitle: "Early interior study",
    published: "2024-11-26",
    description: [
      "An early interior study of a family living hall, with a sofa, coffee table, TV wall and decor, modelled and lit in Blender. It's the starting point for my later luxury interior work in D5 Render.",
    ],
    software: ["Blender"],
    cover: A + "088/023/106/large/naren-5555555.jpg",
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
    subtitle: "2D digital painting",
    published: "2024-10-30",
    description: [
      "This 2D digital painting is a concept art piece depicting a rising hero standing amidst the ruins of an ancient Chola city. The central figure, inspired by the valor and spirit of ancient heroes, stands tall upon the remains of the city, looking towards the future. The project takes its primary inspiration and visual reference from the movie Aayirathil Oruvan.",
      "The backdrop presents a detailed representation of a Chola city in ruins, symbolizing the passage of time and the fall of a once-powerful civilization. Yet, amidst the broken structures and ruins, the city's rich architectural heritage continues to stand as a testament to the grandeur, history, and legacy of the Chola Empire.",
      "Through this artwork, I aimed to capture a sense of loss, resilience, and hope — showing a hero rising from the remains of a forgotten empire while carrying its legacy towards the future.",
    ],
    software: [],
    cover: B + "081/439/263/large/naren-1.jpg",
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
