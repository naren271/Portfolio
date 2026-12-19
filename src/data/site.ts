// ✏️ EDIT YOUR PORTFOLIO CONTENT HERE.
// Images: ArtStation links work directly, or put files in /public/images and use "/images/file.jpg".

const ARTSTATION = "https://naren27.artstation.com";

export const site = {
  heroName: "Naren", // the name on the first screen
  fullName: "Naren R",
  title: "3D Artist",
  intro: ["Environments you can step into.", "Objects you can almost touch."],

  projectsLead: "Architecture, environments, products and concept art.",

  email: "naren271r@gmail.com",
  // Delivery goes to the address registered with this access key.
  formKey: "80eb354e-ccc2-4592-bb6e-ab09765ac816",
  location: "Dubai, UAE",
  availability: "Open to opportunities",
  artstation: ARTSTATION,

  socials: [{ label: "ArtStation", href: ARTSTATION }],

  services: [
    {
      title: "Architectural Visualization",
      tools: "Blender, D5 Render",
      summary: "I model, light and film exteriors and interiors, from full towers to single rooms.",
    },
    {
      title: "3D Assets for XR Training",
      tools: "Blender, Substance 3D Painter, Unity",
      summary: "I build virtual labs, environments and equipment models optimized for real-time use in Unity and VR.",
    },
    {
      title: "VR Optimization and Asset Review",
      tools: "Blender, Substance 3D Painter, Unity",
      summary: "I bring down polygon counts and texture load so scenes run smoothly in VR, and check models and textures before delivery.",
    },
    {
      title: "Environment Art",
      tools: "Blender, Substance 3D Painter, Unreal Engine",
      summary: "I build modular environments and props, then lay them out, light them and film them in engine.",
    },
    {
      title: "Product and Hard-Surface Modelling",
      tools: "Blender",
      summary: "I model products and machines from reference: earphones, packaging, gearbox cutaways, industrial equipment.",
    },
    {
      title: "UV Mapping and PBR Texturing",
      tools: "Blender, Substance 3D Painter",
      summary: "I unwrap, bake and texture assets so they hold up in a close-up and still load fast.",
    },
    {
      title: "3D Animation and Product Films",
      tools: "Blender",
      summary: "I animate products and machines for short ad films and 360° showcases.",
    },
    {
      title: "Video Editing and Post-Production",
      tools: "Premiere Pro, After Effects, Photoshop",
      summary: "I cut my own 3D films and finish them with colour grading and compositing.",
    },
  ],
};
