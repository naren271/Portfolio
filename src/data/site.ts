// ✏️ EDIT YOUR PORTFOLIO CONTENT HERE.
// Images: ArtStation links work directly, or put files in /public/images and use "/images/file.jpg".

const ARTSTATION = "https://naren27.artstation.com";

export const site = {
  heroName: "Naren", // the name on the first screen
  fullName: "Naren R",
  title: "AI Integrated 3D Artist",
  focus: "for XR, real-time and visualization", // continues the title in the hero
  cv: `${process.env.NEXT_PUBLIC_BASE_PATH}/Naren-R-CV.pdf`, // the file in /public
  city: "Dubai, United Arab Emirates", // in the hero
  tagline: "**3D craft and AI tools** in one workflow, for work that looks real and holds up in production.",

  projectsLead: "Architecture, products, environments and films. Each one starts with the same question: what does the viewer need to believe?",

  email: "naren271r@gmail.com",
  location: "Based in the UAE",
  artstation: ARTSTATION,
  linkedin: "https://www.linkedin.com/in/naren-r-492597352",

  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/naren-r-492597352" },
    { label: "ArtStation", href: ARTSTATION },
    { label: "Instagram", href: "https://www.instagram.com/__na.r.en__" },
    { label: "WhatsApp", href: "https://wa.me/971582862572" },
  ],

  experience: [
    {
      role: "3D Artist",
      place: "Next XR India",
      when: "May 2025 – Nov 2026",
      note: "Led 3D asset production on 30+ XR projects and contributed to 45+ in total, across **VR, AR, MR and WebGL**. Guided artists, approved assets before developer handoff, and introduced a faster **Blender-to-Unity workflow** that the team adopted.",
    },
    { role: "Freelance 3D and Multimedia Artist", place: "", when: "", note: "Delivered 10+ paid projects across 3D and multimedia, working directly with clients from brief to final files." },
  ],
  education: [
    { role: "MSc Game Technology", place: "ICAT Design and Media College, Bangalore", when: "2023 – 2025" },
    { role: "B.Voc Multimedia Production Technology", place: "Gandhigram Rural Institute (Deemed University)", when: "2020 – 2023" },
  ],

  // What the client gets. Software belongs in Tools and on the project pages.
  services: [
    { title: "Architectural Visualization", summary: "Interiors and exteriors that let buyers judge a space before it is built. I set camera height, **daylight and materials to true scale**, so the rooms feel the size they will be." },
    { title: "XR Asset Production", summary: "Equipment, props and training environments for **VR, AR and MR**, where people walk right up to the model and the frame rate still has to hold. I put detail where the user looks, save it where they don’t, and deliver **Unity-ready prefabs**." },
    { title: "Product Visualization", summary: "Packshots and product films **without a studio booking**. I model from reference, build each finish as its own material, then light the product so its shape and surface read at a glance." },
    { title: "Environment Art & Level Layout", summary: "Game spaces built from **modular kits**, so a level can grow or change without being remodelled. Layout and light guide the player, and props tell them what happened there." },
    { title: "3D Asset Modeling & Texturing", summary: "Hard-surface models of machinery, products and props, with **clean topology, organised UVs and PBR textures**. Files are easy to open, edit and reuse." },
    { title: "3D Animation & Films", summary: "Walkthroughs and product films planned shot by shot before anything is animated. I handle **camera, lighting, edit and grade** myself, so the idea in the first storyboard is the one on screen." },
  ],

  // The workflow change at Next XR India
  impact: {
    title: "I removed the step everyone kept repeating.",
    lead: "In XR production, assets change right up to delivery. At Next XR India, even a small fix to a mesh, texture or animation sent the asset through the whole export loop again. So I worked on the loop.",
    before: ["Fix in Blender", "Export FBX", "Import to Unity", "Redo the setup", "Test"],
    after: ["Fix in Blender", "Save", "Test in Unity"],
    points: [
      { title: "The problem", text: "FBX was a manual step between two tools. Each correction meant a new export, a new import and repeated setup in Unity, for artists and developers alike." },
      { title: "What I changed", text: "I tested keeping the Blender file itself in the Unity project. Unity runs the conversion in the background, so **saving in Blender updates the asset**. The one requirement is Blender on each machine that imports it. I paired this with prefabs that had models, materials and animations already set up." },
      { title: "What it did", text: "The team adopted it. **Testing, corrections and handoffs got faster**, and developers spent less time on integration." },
    ],
  },

  // Names are set in type. To use logos, supply all twelve so the wall stays even.
  // Logos in /public/brands. size: the logo's height on its card, so all of them look equally big
  brands: [
    { name: "Mercedes-Benz", logo: "mercedes.webp", w: 387, h: 260, size: 0.74 },
    { name: "Maruti Suzuki", logo: "maruti.webp", w: 1000, h: 112, size: 0.32 },
    { name: "Tata Motors", logo: "tata.webp", w: 992, h: 105, size: 0.31 },
    { name: "BITS Pilani", logo: "bits.webp", w: 290, h: 84, size: 0.51 },
    { name: "Dubai Culture & Arts Authority", logo: "dubai-culture.webp", w: 520, h: 260, size: 0.67 },
    { name: "GMR Group", logo: "gmr.webp", w: 705, h: 260, size: 0.58 },
    { name: "AjnaLens", logo: "ajnalens.webp", w: 992, h: 185, size: 0.41 },
    { name: "Amphenol Automotive", logo: "amphenol.webp", w: 731, h: 260, size: 0.57 },
    { name: "Government of Karnataka", logo: "karnataka.webp", w: 290, h: 260, size: 0.72 },
    { name: "Logemann Brothers", logo: "logemann.webp", w: 167, h: 200, size: 0.72 },
    { name: "Paytm", logo: "paytm.webp", w: 1000, h: 314, size: 0.50 },
    { name: "Cad Mech Engineering Private Limited", logo: "cadmech.webp", w: 372, h: 133, size: 0.57 },
  ],

};
