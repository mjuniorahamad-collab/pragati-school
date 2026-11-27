import { updates } from "./content.js";

// The existing, user-approved public Vercel address. No new domain is required.
export const publicOrigin = "https://pragati-school-six.vercel.app";
export const publicPaths = [
  "/",
  "/our-school",
  "/learning",
  "/admissions",
  "/gallery",
  "/updates",
  "/contact",
  "/privacy",
  ...updates.map((story) => `/updates/${story.slug}`),
];
