import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Wonjin Park — Cloud to Field",
    short_name: "Wonjin Park",
    description: "Cloud Engineer building toward Forward Deployed Engineering.",
    start_url: "/ja",
    display: "standalone",
    background_color: "#070b14",
    theme_color: "#070b14",
    icons: [{ src: "/icon", sizes: "64x64", type: "image/png" }],
  };
}
