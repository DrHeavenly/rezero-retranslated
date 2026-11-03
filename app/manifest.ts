import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Re:Zero Re:Translated", short_name: "Re:Translated", description: "The Re:Zero web novel in English.", start_url: "/", id: "/", display: "standalone", background_color: "#e9ece5", theme_color: "#e9ece5", icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }, { src: "/apple-icon.png", sizes: "180x180", type: "image/png" }] };
}
