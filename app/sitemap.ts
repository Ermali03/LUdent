import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site-url";

const pages = [
  "",
  "/services",
  "/our-work",
  "/about",
  "/doctors",
  "/appointment",
];

// Keep in step with the services in app/services/[service]/page.tsx
const services = [
  "implants",
  "veneers",
  "orthodontics",
  "zirkon",
  "esthetic-fill",
  "whitening",
  "filler",
  "botox",
  "prosthetics",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...services.map((service) => `/services/${service}`)].map(
    (path) => ({ url: `${siteUrl}${path}` })
  );
}
