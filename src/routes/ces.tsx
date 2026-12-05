import { Fragment, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Search, SlidersHorizontal, Star, X } from "lucide-react";
import { LightPage } from "@/components/light/LightSite";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CES_DATES, CES_EVENTS, DEFAULT_CES_FILTERS, cesCategoryGroup, filterCesEvents, type CesFilters } from "@/lib/ces-events";

export const Route = createFileRoute("/ces")({
  head: () => ({ meta: [
    { title: "CES 2027 Side Events · The Room" },
    { name: "description", content: "Explore 104 CES 2027 side events in Las Vegas, January 4–9. Filter by day, rating, event type, AI and Chinese-language events." },
    { property: "og:title", content: "CES 2027 Side Events · The Room" },
    { property: "og:description", content: "The Room's curated CES week directory: 104 side events, ratings and registration links." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: CesPage,
});

function FilterSelect({ label, value, onChange, options }: {
  label: string; value: string; onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return <Select value={value} onValueChange={onChange}>
    <SelectTrigger className="ces-select" aria-label={label}><SelectValue /></SelectTrigger>
    <SelectContent>{options.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}</SelectContent>
  </Select>;
}

function CesPage() {
  const [filters, setFilters] = useState<CesFilters>(DEFAULT_CES_FILTERS);
  const update = <K extends keyof CesFilters>(key: K, value: CesFilters[K]) => setFilters((previous) => ({ ...previous, [key]: value }));
  const events = filterCesEvents(CES_EVENTS, filters);
  const categories = [...new Set(CES_EVENTS.map((event) => cesCategoryGroup(event.category)))].sort();
  const active = Object.keys(DEFAULT_CES_FILTERS).some((key) => filters[key as keyof CesFilters] !== DEFAULT_CES_FILTERS[key as keyof CesFilters]);
  const dateCounts = filterCesEvents(CES_EVENTS, { ...filters, date: "all" });
  const groups = filters.sort === "rating" ? [{ value: "ranking", label: "Highest rated", weekday: "", events }] : CES_DATES.map((date) => ({ ...date, events: events.filter((event) => event.date === date.value) })).filter((group) => group.events.length > 0);

  return <LightPage className="ces-page">
    <main className="ces-main">
      <header className="ces-heading">
        <div className="ces-heading__top"><span>The Room / Las Vegas</span><span>January 04—09, 2027</span></div>
        <h1>CES Side Events.</h1>
        <p>CES 2027 · Las Vegas · {CES_EVENTS.length} side events · Curated by The Room · All times Pacific</p>
      </header>
      <section aria-label="Filter events">
        <div className="ces-filters">
          <label className="ces-search"><Search size={17} aria-hidden="true" /><input aria-label="Search events" placeholder="Search events, venues, descriptions" value={filters.query} onChange={(event) => update("query", event.target.value)} /></label>
          <FilterSelect label="Star rating" value={filters.rating} onChange={(value) => update("rating", value)} options={[{ value: "all", label: "All ratings" }, ...[5, 4, 3, 2, 1].map((rating) => ({ value: String(rating), label: `${rating} stars` }))]} />
          <FilterSelect label="Sort events" value={filters.sort} onChange={(value) => update("sort", value)} options={[{ value: "time", label: "By time" }, { value: "rating", label: "Highest rated" }]} />
          <FilterSelect label="Event type" value={filters.category} onChange={(value) => update("category", value)} options={[{ value: "all", label: "All event types" }, ...categories.map((value) => ({ value, label: value }))]} />
        </div>
        <div className="ces-filter-options">
          <label className="ces-check"><Checkbox checked={filters.ai} onCheckedChange={(value) => update("ai", value === true)} />AI related</label>
          <label className="ces-check"><Checkbox checked={filters.chinese} onCheckedChange={(value) => update("chinese", value === true)} />Chinese / 中文</label>
          {active && <Button variant="ghost" size="sm" className="ces-reset" onClick={() => setFilters(DEFAULT_CES_FILTERS)}><X />Clear filters</Button>}
        </div>
        <div className="ces-dates" aria-label="Event dates">
          <Button className="ces-date" variant={filters.date === "all" ? "default" : "outline"} aria-pressed={filters.date === "all"} onClick={() => update("date", "all")}>All dates <span>{dateCounts.length}</span></Button>
          {CES_DATES.map((date) => <Button key={date.value} className="ces-date" variant={filters.date === date.value ? "default" : "outline"} aria-pressed={filters.date === date.value} onClick={() => update("date", date.value)}>{date.label} <span>{dateCounts.filter((event) => event.date === date.value).length}</span></Button>)}
        </div>
      </section>
      <div className="ces-results"><span role="status" aria-live="polite">{events.length} / {CES_EVENTS.length} events</span><a href="https://claude.ai/artifact/TxF6kR6EAysbReCDpuLzRs" target="_blank" rel="noopener noreferrer">Original guide <ArrowUpRight size={13} /></a></div>
      <table className="ces-table" aria-label="CES side events">
        <thead><tr><th scope="col">Rating</th><th scope="col">Time / PT</th><th scope="col">Event</th><th scope="col">Venue</th><th scope="col">Type</th></tr></thead>
        <tbody>
          {groups.map((group) => <Fragment key={group.value}>
            <tr className="ces-group"><td colSpan={5}>{group.label} {group.weekday}<span>{group.events.length} events</span></td></tr>
            {group.events.map((event) => <tr key={event.id}>
              <td><span className="ces-stars" aria-label={`${event.rating} out of 5 stars`}>{[1, 2, 3, 4, 5].map((star) => <Star size={14} key={star} aria-hidden="true" fill={star <= event.rating ? "currentColor" : "none"} className={star > event.rating ? "ces-stars__empty" : ""} />)}</span></td>
              <td><span className="ces-time">{event.time}</span>{filters.sort === "rating" && <p className="ces-reason">Jan {Number(event.date.slice(-2))}</p>}</td>
              <td><h2 className="ces-event-title">{event.url ? <a href={event.url} target="_blank" rel="noopener noreferrer">{event.title} ↗</a> : event.title}</h2><p>{event.description}</p>{event.ratingReason && <p className="ces-reason">{event.ratingReason}</p>}</td>
              <td>{event.venue}</td><td>{event.category}</td>
            </tr>)}
          </Fragment>)}
          {events.length === 0 && <tr><td className="ces-empty" colSpan={5}><SlidersHorizontal size={24} className="mx-auto mb-4" /><h2>No matching events.</h2><p>Try another date or fewer filters.</p><Button variant="outline" onClick={() => setFilters(DEFAULT_CES_FILTERS)}>Clear filters</Button></td></tr>}
        </tbody>
      </table>
    </main>
  </LightPage>;
}