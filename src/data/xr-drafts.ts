import type { Work } from "./work";

// ✏️ XR PROJECTS, WAITING FOR REAL MATERIAL. They show only in the local preview: a published build leaves this list out.
// To publish one: fill in its details, then move the whole { ... } block into `works` in work.ts, at the place it should appear.

const placeholderCover = () => `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900"><defs><pattern id="g" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M80 0H0V80" fill="none" stroke="#2a3f8f" stroke-width="2"/></pattern></defs><rect width="1600" height="900" fill="#0b1230"/><rect width="1600" height="900" fill="url(#g)" opacity=".5"/><text x="800" y="470" text-anchor="middle" font-family="sans-serif" font-size="60" fill="#9fb4ff">Placeholder: add cover image</text></svg>',
)}`;

const draft = (n: number): Work => ({
  slug: `xr-project-${n}`,
  title: `XR project ${n} (placeholder)`,
  category: "XR",
  subtitle: "Placeholder: add a one-line summary",
  published: "", // YYYY-MM-DD
  description: ["Placeholder: add what the project is, what you made and the tools you used."],
  software: [],
  cover: placeholderCover(), // e.g. LOCAL + "xr-name/cover.webp"
  media: [{ type: "image", src: placeholderCover(), w: 1600, h: 900, title: "Placeholder" }],
});

export const xrDrafts: Work[] = process.env.NODE_ENV === "production" ? [] : [draft(1), draft(2), draft(3)];
