// Every project from https://naren27.artstation.com, with all of its images and videos.
// Each one gets its own page at /work/<slug>. Edit text or reorder freely.

export type Media =
  | { type: "image"; src: string; w: number; h: number; title: string }
  | { type: "youtube"; id: string; w: number; h: number; poster: string; title: string }
  | { type: "video"; src: string; w: number; h: number; poster: string; title: string };

export type Work = {
  slug: string;
  title: string;
  category: string;
  subtitle?: string;
  published: string; // YYYY-MM-DD
  description: string[];
  software: string[];
  cover: string; // used on the All Work grid
  artstation: string;
  media: Media[];
};

const AS = "https://naren27.artstation.com/projects/";
const A = "https://cdna.artstation.com/p/assets/images/images/";
const B = "https://cdnb.artstation.com/p/assets/images/images/";

const img = (src: string, w: number, h: number, title = ""): Media => ({ type: "image", src, w, h, title });

export const works: Work[] = [
  {
    slug: "voidborn",
    title: "Voidborn",
    category: "Environment & Level Design",
    subtitle: "Surreal 3D Artwork | Atmospheric Environment & Lighting",
    published: "2026-10-20",
    description: [
      "Voidborn explores the boundary between consciousness and the unknown through the image of a solitary figure suspended in meditation above an endless geometric landscape. A glowing golden sigil emerges from the darkness behind him, creating a mysterious focal point that suggests a connection to something beyond the physical world.",
      "The scene contrasts the warmth of the luminous symbols and floating embers with the cold, abstract structures beneath the figure. Through dramatic lighting, atmospheric depth, and carefully composed camera angles, the artwork creates a sense of isolation, transcendence, and otherworldly energy.",
      "With this piece, I wanted to create a surreal visual experience that leaves room for interpretation, inviting viewers to question whether the figure has escaped reality, discovered an inner world, or entered something entirely unknown.",
      "Focus: Environment composition, lighting, atmosphere, and cinematic rendering.",
    ],
    software: [],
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
    slug: "the-forgotten-district",
    title: "The Forgotten District",
    category: "Environment & Level Design",
    published: "2025-04-22",
    description: [
      "The Forgotten District is a dystopian urban environment inspired by abandoned city spaces, industrial decay, and the atmosphere of forgotten streets.",
      "The project focuses on creating a believable environment through environmental storytelling, detailed props, weathered materials, and cinematic lighting. Every element was designed to contribute to the feeling of a once-active district that has slowly been abandoned and consumed by time.",
      "My focus for this project was environment modeling, prop creation, texturing, composition, and lighting.",
    ],
    software: ["Blender", "Substance Painter", "Unreal Engine"],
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
    slug: "the-last-delivery",
    title: "The Last Delivery",
    category: "Environment & Level Design",
    published: "2024-12-10",
    description: [
      "The Last Delivery is a futuristic urban environment that follows a delivery robot moving through the quiet backstreets of a city. With no people in sight, the scene raises a simple question — what happened here, and could this really be its last delivery?",
      "The project focuses on creating a believable futuristic environment through environmental storytelling, modular architecture, detailed props, weathered materials, and atmospheric lighting. The contrast between the active delivery robot and the silent surroundings helps create a sense of mystery and tells a story within a single scene.",
      "My focus for this project was environment modeling, prop creation, texturing, composition, lighting, and environmental storytelling.",
    ],
    software: ["Blender", "Substance Painter"],
    cover: A + "082/739/362/large/naren-r1.jpg",
    artstation: AS + "JrbRNa",
    media: [
      img(A + "082/739/362/large/naren-r1.jpg", 1080, 1080, "Render 1"),
      img(A + "082/739/356/large/naren-b2.jpg", 1080, 1080, "Robot view 1"),
      img(B + "082/739/365/large/naren-r2.jpg", 1080, 1080, "Render 2"),
      img(B + "082/739/367/large/naren-r3.jpg", 1080, 1080, "Environment view 1"),
      img(A + "082/739/370/large/naren-r5.jpg", 1080, 1080, "Environment view 2"),
      img(B + "082/739/369/large/naren-r4.jpg", 1080, 1080, "Environment view 3"),
      img(B + "082/739/371/large/naren-r6.jpg", 1080, 1080, "Environment view 4"),
      img(A + "082/739/352/large/naren-3.jpg", 1080, 1080, "Process"),
      img(B + "082/739/353/large/naren-b1.jpg", 1920, 1080, "Robot view 2"),
      img(A + "082/739/412/large/naren-photo-collage-png.jpg", 1920, 1080, "Main inspiration"),
      img(A + "082/739/372/large/naren-screenshot-2024-12-10-105501.jpg", 1919, 1079, "Blender viewport"),
      img(A + "082/739/378/large/naren-screenshot-2024-12-10-113101.jpg", 1919, 1079, "Blender wireframe view"),
    ],
  },
  {
    slug: "realme-earphones",
    title: "Realme Earphones",
    category: "Product Design",
    subtitle: "3D Product Model",
    published: "2024-10-29",
    description: [
      "This 3D model of Realme earphones is created using Blender, with the aim to mimic the real-life product as closely as possible. The model includes key components such as the earbuds, the wire, and the 3-button remote, and an effort to replicate the design, textures, and materials of the actual product.",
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
    slug: "motolube-oil-bottle",
    title: "Motolube 4T Oil Bottle",
    category: "Product Design",
    subtitle: "Realistic 3D Product Model",
    published: "2025-02-11",
    description: [
      "This 3D model of a Motolube 4T engine oil bottle is created using Blender, with a focus on achieving high realism. The model captures key details, including the bottle shape, cap, label design, and material properties.",
      "Efforts were made to replicate the plastic texture, reflective surface, and printed branding to match a real-life product as closely as possible. The lighting and rendering were set up to enhance the presentation, making it suitable for product visualization and advertisement purposes.",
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
    slug: "boult-airpods",
    title: "Boult AirPods",
    category: "Product Design",
    subtitle: "3D Product Model & Animation",
    published: "2024-12-08",
    description: [
      "This 3D model of Boult AirPods is created using Blender, with a focus on accurately replicating the design, textures, and materials of the actual product.",
      "The animation is designed to resemble a high-end advertisement, capturing the sleek design and premium feel of the actual product — perfect for showcasing the product's design and style.",
    ],
    software: ["Blender"],
    cover: B + "082/678/443/large/naren-screenshot-2024-12-08-100222-qdv-rvuwo-transformed.jpg",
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
    slug: "interior-design",
    title: "Living Hall Interior",
    category: "Interior Design",
    subtitle: "3D Interior Design",
    published: "2024-11-26",
    description: [
      "This 3D model of a cozy hall interior is created using Blender, with the aim to accurately represent the real-life space as closely as possible. The model includes key elements such as a plush couch, a tea table, a modern TV, and various decorative items.",
      "An effort has been made to replicate the design, textures, and materials of a typical living hall, aiming to create a realistic and immersive atmosphere.",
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
    subtitle: "2D Digital Painting",
    published: "2024-10-30",
    description: [
      "This 2D digital painting is a concept art piece depicting a rising hero standing amidst the ruins of an ancient Chola city. The central figure, inspired by the valor and spirit of ancient heroes, stands tall upon the remains of the city, looking towards the future. The project takes its primary inspiration and visual reference from the movie Aayirathil Oruvan.",
      "The backdrop presents a detailed representation of a Chola city in ruins, symbolizing the passage of time and the fall of a once-powerful civilization. Yet, amidst the broken structures and ruins, the city's rich architectural heritage continues to stand as a testament to the grandeur, history, and legacy of the Chola Empire.",
      "Through this artwork, I aimed to capture a sense of loss, resilience, and hope — showing a hero rising from the remains of a forgotten empire while carrying its legacy towards the future.",
    ],
    software: [],
    cover: B + "081/439/263/large/naren-1.jpg",
    artstation: AS + "YG8w4w",
    media: [
      img(B + "081/439/263/large/naren-1.jpg", 2356, 2356, "Final"),
      img(B + "081/439/239/large/naren-character-final-out-transformed.jpg", 2826, 4000, "Character"),
      img(A + "081/439/248/large/naren-character-outline.jpg", 2480, 3508, "Character outline"),
      img(B + "081/439/231/large/naren-2.jpg", 2480, 2480, "City outline"),
    ],
  },
];

export const categories = [...new Set(works.map((w) => w.category))];
export const getWork = (slug: string) => works.find((w) => w.slug === slug);
