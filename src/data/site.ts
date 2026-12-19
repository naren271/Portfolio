// ✏️ EDIT YOUR PORTFOLIO CONTENT HERE.
// Images: ArtStation links work directly, or put files in /public/images and use "/images/file.jpg".

export type Skill = {
  tools: string;
  title: string;
  summary: string;
  points: string[];
};

const ARTSTATION = "https://naren27.artstation.com";

export const site = {
  heroName: "Naren", // the big name on the first screen
  fullName: "Naren R",
  title: "3D Artist",
  intro: "I build architecture, environments and products in 3D, and light them until they feel real.",

  // From Naren's own words: "Pressure is privilege."
  philosophyTitle: "Pressure is privilege",
  philosophy:
    "A model becomes a place when someone could be living in it. So I look for the sun crossing the floor, the right scale, the small signs of everyday life. When an image still feels flat, I go back in until it comes alive.",
  philosophyImage:
    "https://cdnb.artstation.com/p/assets/images/images/103/368/957/large/naren-cover-image.webp",

  projectsLead: "Architecture, environments, products and concept art.",

  email: "naren271r@gmail.com",
  // Web3Forms access key: makes the contact form send straight to the email above.
  // Get one free at https://web3forms.com (sign up with that email). It is safe to keep in the site.
  // While this is empty, "Send Message" opens the visitor's email app instead.
  formKey: "80eb354e-ccc2-4592-bb6e-ab09765ac816",
  location: "Dubai, UAE",
  availability: "Open to opportunities",
  artstation: ARTSTATION,

  socials: [{ label: "ArtStation", href: ARTSTATION }],


  skills: [
    {
      tools: "Blender, D5 Render",
      title: "Architectural visualization",
      summary: "Complete projects from tower to bedside lamp, delivered as stills and short films.",
      points: ["Exterior and interior modelling", "Natural daylight and dusk lighting", "Camera work and film edit"],
    },
    {
      tools: "Blender, Substance 3D Painter, Unreal Engine",
      title: "Environment art",
      summary: "Modular worlds where every prop hints at who was there before you.",
      points: ["Modular building kits and props", "Baked PBR textures", "Level layout, lighting and cinematics"],
    },
    {
      tools: "Blender",
      title: "Product visualization",
      summary: "Models matched to the real product and lit like a studio commercial.",
      points: ["Modelling from reference", "Plastic, rubber and metal materials", "Ad-style animation"],
    },
    {
      tools: "Blender, Substance 3D Painter, Unity",
      title: "3D for XR training",
      summary: "At Next XR India (2025 to 2026) I led 3D asset work on XR training modules.",
      points: ["Reviewed models and textures before delivery", "Optimized assets for VR"],
    },
  ] satisfies Skill[],

  education: "MSc Game Technology, ICAT Bangalore. Multimedia Production Technology, GRI.",
};
