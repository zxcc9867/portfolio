import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Wonjin Park — Cloud to Field",
    short_name: "Wonjin Park",
    description: "Cloud Engineer building toward Forward Deployed Engineering.",
    start_url: "/ja",
    display: "standalone",
    background_color: "#06100d",
    theme_color: "#06100d",
  };
}
