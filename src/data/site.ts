// ✏️ EDIT YOUR PORTFOLIO CONTENT HERE.
// Images: ArtStation links work directly, or put files in /public/images and use "/images/file.jpg".

const ARTSTATION = "https://naren27.artstation.com";

export const site = {
  heroName: "Naren", // the name on the first screen
  fullName: "Naren R",
  title: "3D Artist",
  tagline: "Imagined in 3D. Made to feel real.",

  projectsLead: "Architecture, products, environments and films, made to feel real.",

  email: "naren271r@gmail.com",
  location: "Based in India",
  artstation: ARTSTATION,
  linkedin: "https://www.linkedin.com/in/naren-r-492597352",

  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/naren-r-492597352" },
    { label: "ArtStation", href: ARTSTATION },
  ],

  experience: [
    {
      role: "3D Artist",
      place: "Next XR India",
      when: "May 2025 – Nov 2026",
      note: "Led 3D asset production on 30+ XR projects, contributing to the successful delivery of 45+ projects overall.",
    },
    { role: "Freelance 3D and Multimedia", place: "", when: "", note: "Completed 10+ paid freelance projects across 3D and multimedia." },
  ],
  education: [
    { role: "MSc Game Technology", place: "ICAT Design and Media College, Bangalore", when: "2023 – 2025" },
    { role: "B.Voc Multimedia Production Technology", place: "Gandhigram Rural Institute (Deemed University)", when: "2020 – 2023" },
  ],

  // What the client gets. Software belongs in Tools and on the project pages.
  services: [
    { title: "Architectural Visualization", summary: "Photorealistic interior and exterior renders that show how a space will look and feel before it’s built." },
    { title: "XR Asset Production", summary: "3D equipment, props, and training environments built to look believable and run smoothly in immersive simulations." },
    { title: "Product Visualization", summary: "Studio renders, packaging visuals, and close-ups that highlight a product’s materials, finish, and details." },
    { title: "Environment Art & Level Layout", summary: "Game environments, modular kits, and props, with layouts that guide the eye and make spaces easy to read." },
    { title: "3D Asset Modeling & Texturing", summary: "Detailed hard-surface models of machinery, products, and props, with clean UVs and realistic PBR textures." },
    { title: "3D Animation & Films", summary: "Cinematic architectural walkthroughs and short product films, from camera movement and shot selection through editing and colour grading." },
  ],

};
