import { createFileRoute } from "@tanstack/react-router";
import { HackerHouseTerminal } from "@/components/s27/HackerHouseTerminal";
import { HERO_IMAGE } from "@/components/s27/HackerHouseScene";

export const Route = createFileRoute("/hacker-house")({
  head: () => ({
    meta: [
      { title: "S27 Hacker House · The Room" },
      {
        name: "description",
        content:
          "Apply to The Room Hacker House: a one-year live-in residency for 7–9 founders in Newton, MA, starting May 2027.",
      },
      { property: "og:title", content: "S27 Hacker House · The Room" },
      {
        property: "og:description",
        content: "Live and build with 7–9 founders near Boston. A one-year residency starting May 2027, with chef-cooked dinners and a creator studio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Bodoni+Moda:wght@500&family=Pinyon+Script&display=swap" }, { rel: "preload", as: "image", href: HERO_IMAGE.src, imageSrcSet: HERO_IMAGE.srcSet, imageSizes: HERO_IMAGE.sizes, fetchPriority: "high" }],
  }),
  component: HackerHouseTerminal,
});
