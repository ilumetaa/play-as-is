import { createFileRoute } from "@tanstack/react-router";
import App from "../App";

const description =
  "Smash Wen's House to pieces in a first-person voxel demolition sandbox. Sledgehammer, shotgun, rockets, fire and TNT, right in your browser.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SMASHDOWN - Voxel Demolition" },
      { name: "description", content: description },
      { name: "theme-color", content: "#0b0c11" },
      { property: "og:title", content: "SMASHDOWN - Voxel Demolition" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap",
      },
    ],
  }),
  component: App,
});
