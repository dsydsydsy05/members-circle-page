import type { CSSProperties, MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import type { EventRow } from "@/lib/use-site-content";

const editorialCovers = [
  "/images/events/community-opening.jpg",
  "/images/events/funding-conversation.jpg",
  "/images/events/public-company.jpg",
];

const upcomingCoverByTitle: Record<string, string> = {
  "The Room Opening: Our First Guest": editorialCovers[0],
  "How to Raise Funding": editorialCovers[1],
  "How to Take a Company Public": editorialCovers[2],
};

/**
 * The canonical light-theme event presentation. The home and Events page use
 * this same component so event content has one public display format.
 */
export function LightEventStudies({
  events,
  overlayLabel = "Coming soon",
  onSelect,
}: {
  events: EventRow[];
  overlayLabel?: string;
  onSelect?: (event: EventRow, trigger: HTMLElement) => void;
}) {
  return (
    <div
      className={`light-event-studies${events.every((event) => event.status.toLowerCase() !== "past") ? " light-event-studies--upcoming" : ""}`}
    >
      {events.map((event, index) => {
        const isPast = event.status.toLowerCase() === "past";
        const coverSrc =
          event.cover_url ||
          (isPast
            ? editorialCovers[index % editorialCovers.length]
            : upcomingCoverByTitle[event.title] || editorialCovers[index % editorialCovers.length]);
        const isPoster =
          event.cover_display === "poster" || coverSrc.includes("waic-founders-dinner");
        const content = (
          <>
            <span className="light-event-study__index">
              {isPast ? "Past event" : "Event"} /{" "}
              {String(isPast ? (event.archive_number ?? index + 1) : index + 1).padStart(2, "0")}
            </span>
            <span
              className={`light-event-study__visual ${
                isPoster ? "light-event-study__visual--poster" : ""
              }`}
            >
              <img
                className={`light-event-study__image ${
                  isPoster ? "light-event-study__image--poster" : ""
                }`}
                src={coverSrc}
                alt={isPoster ? `${event.title} invitation poster` : event.title}
              />
              {overlayLabel ? (
                <span className="light-event-study__coming">{overlayLabel}</span>
              ) : null}
            </span>
            <span className="light-event-study__copy">
              <time>{event.date_label}</time>
              <strong>{event.title}</strong>
              <span>
                {event.city || "Location TBA"}
                <b>View event ↗</b>
              </span>
            </span>
          </>
        );
        const style = { "--event-delay": `${index * 100}ms` } as CSSProperties;

        const studyClass = `light-event-study${isPast ? " light-event-study--past" : ""}${event.slug === "ultimate-entrepreneurial-challenge-2026-11-14" ? " light-event-study--challenge" : ""}`;

        if (onSelect) {
          return (
            <button
              key={event.id}
              type="button"
              className={studyClass}
              style={style}
              onClick={(mouseEvent: MouseEvent<HTMLButtonElement>) =>
                onSelect(event, mouseEvent.currentTarget)
              }
            >
              {content}
            </button>
          );
        }

        return (
          <Link key={event.id} to="/events" className={studyClass} style={style}>
            {content}
          </Link>
        );
      })}
    </div>
  );
}
