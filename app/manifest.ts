import type { MetadataRoute } from "next";

// Web app manifest: gives Android / Chrome the site name and icon
// (used for "Add to home screen" and some share sheets).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Iqra, PharmD — Pharmacist & Marketing Consultant",
    short_name: "Iqra",
    description:
      "Patient-centred pharmacy care and healthcare marketing from Iqra, PharmD.",
    start_url: "/",
    display: "standalone",
    background_color: "#FCFDFB",
    theme_color: "#1F4B43",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
