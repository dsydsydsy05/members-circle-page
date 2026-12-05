import { createFileRoute } from "@tanstack/react-router";
import { DaliReveal } from "@/components/s27/DaliReveal";

export const Route = createFileRoute("/dali")({
  head: () => ({
    meta: [
      { title: "Dali Hacker House · The Room" },
      {
        name: "description",
        content:
          "The Room Dali Hacker House: 15 days with 10 founders, July 1–15, 2027. Private rooms, chef-cooked meals, and real progress in Dali, China.",
      },
      { property: "og:title", content: "Dali Hacker House · The Room" },
      {
        property: "og:description",
        content:
          "July 1–15, 2027. 10 founders. $2,000 per person. Applications open February 1 and close June 15, 2027.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DaliReveal,
});
