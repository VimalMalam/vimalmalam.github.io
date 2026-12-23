import { siteConfig } from "@/content/site";

export default function manifest() {
  return {
    name: `${siteConfig.name} — ${siteConfig.roleTitle}`,
    short_name: siteConfig.name,
    description: siteConfig.seo.homeDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#0B1424",
    theme_color: "#0B1424",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "32x32",
        type: "image/x-icon",
      },
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
