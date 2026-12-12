// ✏️ EDIT YOUR PORTFOLIO CONTENT HERE.
// Images: ArtStation links work directly, or put files in /public/images and use "/images/file.jpg".

export type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  slug: string; // its page is /work/<slug> (see src/data/work.ts)
  github?: string;
  image?: string;
  imagePosition?: string; // which part of the image to keep in view, e.g. "center", "top"
  accent: "s1" | "s2" | "s3" | "s4";
};

export type Skill = {
  area: string;
  tools: string;
  title: string;
  summary: string;
  points: string[];
};

const ARTSTATION = "https://naren27.artstation.com";

export const site = {
  heroName: "NAREN", // big stretchy hero text
  fullName: "Naren R",
  initials: ["N", "R"],
  title: "3D Artist | Environment & Visualisation",
  tagline: "Building worlds, one frame at a time.",
  intro:
    "3D Artist crafting cinematic environments, product visuals and concept art — with a focus on lighting, atmosphere and storytelling.",
  heroLine: "Every scene tells a story.",

  philosophy:
    "I believe a single frame can tell an entire story. Through light, atmosphere and the small details of weathered materials, I build worlds that make you wonder what happened there — and what comes next.",
  philosophyImage:
    "https://cdnb.artstation.com/p/assets/images/images/103/368/957/large/naren-cover-image.webp",

  projectsLead:
    "From surreal dreamscapes to abandoned cities — environments, products and concept art crafted with light, mood and story.",

  email: "naren271r@gmail.com",
  // Web3Forms access key: makes the contact form send straight to the email above.
  // Get one free at https://web3forms.com (sign up with that email). It is safe to keep in the site.
  // While this is empty, "Send Message" opens the visitor's email app instead.
  formKey: "80eb354e-ccc2-4592-bb6e-ab09765ac816",
  location: "Dubai, UAE",
  availability: "Open to opportunities",
  artstation: ARTSTATION,

  socials: [{ label: "ArtStation", href: ARTSTATION }],

  projects: [
    {
      title: "Voidborn",
      category: "Surreal 3D Artwork",
      description:
        "A solitary figure suspended in meditation above an endless geometric landscape, with a glowing golden sigil rising from the dark. A study in isolation, transcendence and otherworldly energy.",
      tags: ["Lighting", "Atmosphere", "Cinematic Render"],
      slug: "voidborn",
      image: "https://cdnb.artstation.com/p/assets/images/images/103/369/139/large/naren-cover-2.webp",
      accent: "s1",
    },
    {
      title: "The Forgotten District",
      category: "Environment Design",
      description:
        "A dystopian urban environment inspired by abandoned city spaces and industrial decay — a once-busy district slowly consumed by time, told through props, weathered materials and cinematic light.",
      tags: ["Blender", "Substance Painter", "Unreal Engine"],
      slug: "the-forgotten-district",
      image: "https://cdna.artstation.com/p/assets/images/images/087/248/082/large/naren-sq1-0080.jpg",
      accent: "s4",
    },
    {
      title: "The Last Delivery",
      category: "Environment Design",
      description:
        "A delivery robot moves through the silent backstreets of a futuristic city with no people in sight. What happened here — and could this really be its last delivery?",
      tags: ["Blender", "Substance Painter", "Storytelling"],
      slug: "the-last-delivery",
      image: "https://cdna.artstation.com/p/assets/images/images/082/739/362/large/naren-r1.jpg",
      accent: "s2",
    },
    {
      title: "Boult AirPods",
      category: "Product Visualisation",
      description:
        "A product model and animation styled like a high-end advertisement, capturing the sleek design, materials and premium feel of the real earbuds.",
      tags: ["Blender", "Product Render", "Animation"],
      slug: "boult-airpods",
      image:
        "https://cdnb.artstation.com/p/assets/images/images/082/678/443/large/naren-screenshot-2024-12-08-100222-qdv-rvuwo-transformed.jpg",
      accent: "s3",
    },
    {
      title: "Echoes of the Chola Empire",
      category: "Concept Art",
      description:
        "A 2D digital painting of a hero rising amid the ruins of an ancient Chola city — capturing loss, resilience and hope as a forgotten empire's legacy is carried into the future.",
      tags: ["Digital Painting", "Concept Art", "Character"],
      slug: "echoes-of-the-chola-empire",
      image: "https://cdnb.artstation.com/p/assets/images/images/081/439/263/large/naren-1.jpg",
      imagePosition: "center 30%",
      accent: "s1",
    },
  ] satisfies Project[],

  skills: [
    {
      area: "Environment & Level Design",
      tools: "Blender · Substance Painter · Unreal Engine",
      title: "Environment Art",
      summary:
        "Believable worlds built through environmental storytelling — from abandoned districts to futuristic backstreets.",
      points: [
        "Modular architecture and detailed prop creation",
        "Weathered, story-driven materials and texturing",
        "Composition and cinematic lighting",
      ],
    },
    {
      area: "Product Design",
      tools: "Blender",
      title: "Product Visualisation",
      summary: "Photoreal product models and ad-style animations that mimic the real product as closely as possible.",
      points: [
        "Accurate modelling of shape, details and labels",
        "Realistic plastic, metal and reflective materials",
        "Advertisement-style renders and animation",
      ],
    },
    {
      area: "Concept Art & Interiors",
      tools: "Digital Painting · Blender",
      title: "Concept & Interior Design",
      summary: "Digital paintings that explore story and history, plus cosy, true-to-life interior scenes.",
      points: ["Character and environment concept painting", "Interior layout, furnishing and lighting"],
    },
  ] satisfies Skill[],
};
