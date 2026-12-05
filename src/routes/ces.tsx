import { Fragment, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Languages, Search, SlidersHorizontal, Star, X } from "lucide-react";
import { LightPage } from "@/components/light/LightSite";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CES_DATES, CES_EVENTS, CES_CATEGORY_LABELS, DEFAULT_CES_FILTERS, DEFAULT_CES_LANGUAGE, cesCategoryGroup, cesEventText, filterCesEvents, type CesFilters, type CesLanguage } from "@/lib/ces-events";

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
  const [language, setLanguage] = useState<CesLanguage>(DEFAULT_CES_LANGUAGE);
  const zh = language === "zh";
  const t = (en: string, chinese: string) => zh ? chinese : en;
  const dateLabel = (date: typeof CES_DATES[number]) => zh ? `1月${Number(date.value.slice(-2))}日` : date.label;
  const [filters, setFilters] = useState<CesFilters>(DEFAULT_CES_FILTERS);
  const update = <K extends keyof CesFilters>(key: K, value: CesFilters[K]) => setFilters((previous) => ({ ...previous, [key]: value }));
  const events = filterCesEvents(CES_EVENTS, filters);
  const categories = [...new Set(CES_EVENTS.map((event) => cesCategoryGroup(event.category)))].sort();
  const active = Object.keys(DEFAULT_CES_FILTERS).some((key) => filters[key as keyof CesFilters] !== DEFAULT_CES_FILTERS[key as keyof CesFilters]);
  const dateCounts = filterCesEvents(CES_EVENTS, { ...filters, date: "all" });
  const groups = filters.sort === "rating" ? [{ value: "ranking", label: t("Highest rated", "评分从高到低"), weekday: "", events }] : CES_DATES.map((date, index) => ({ ...date, label: dateLabel(date), weekday: zh ? ["周一", "周二", "周三", "周四", "周五", "周六"][index] ?? "" : date.weekday, events: events.filter((event) => event.date === date.value) })).filter((group) => group.events.length > 0);

  return <LightPage className="ces-page">
    <main className="ces-main" lang={zh ? "zh-CN" : "en"}>
      <header className="ces-heading">
        <div className="ces-heading__top"><span>The Room / {t("Las Vegas", "拉斯维加斯")}</span><span>{t("January 04—09, 2027", "2027年1月4—9日")}</span></div>
        <div className="ces-title-row"><h1>{t("CES Side Events.", "CES 场外活动。")}</h1><div className="ces-language" role="group" aria-label={t("Display language", "显示语言")}><Languages size={18} aria-hidden="true" /><Button variant={!zh ? "default" : "ghost"} aria-pressed={!zh} onClick={() => setLanguage("en")}>English</Button><Button variant={zh ? "default" : "ghost"} aria-pressed={zh} onClick={() => setLanguage("zh")}>中文</Button></div></div>
        <p>{t(`CES 2027 · Las Vegas · ${CES_EVENTS.length} side events · Curated by The Room · All times Pacific`, `CES 2027 · 拉斯维加斯 · ${CES_EVENTS.length} 场活动 · The Room 整理 · 时间均为太平洋时间`)}</p>
      </header>
      <section aria-label={t("Filter events", "筛选活动")}>
        <div className="ces-filters">
          <label className="ces-search"><Search size={17} aria-hidden="true" /><input aria-label={t("Search events", "搜索活动")} placeholder={t("Search events, venues, descriptions", "搜索活动、地点、介绍")} maxLength={200} value={filters.query} onChange={(event) => update("query", event.target.value)} /></label>
          <FilterSelect label={t("Star rating", "星级评分")} value={filters.rating} onChange={(value) => update("rating", value)} options={[{ value: "all", label: t("All ratings", "所有评分") }, ...[5, 4, 3, 2, 1].map((rating) => ({ value: String(rating), label: t(`${rating} stars`, `${rating} 星`) }))]} />
          <FilterSelect label={t("Sort events", "活动排序")} value={filters.sort} onChange={(value) => update("sort", value)} options={[{ value: "time", label: t("By time", "按时间") }, { value: "rating", label: t("Highest rated", "评分从高到低") }]} />
          <FilterSelect label={t("Event type", "活动类型")} value={filters.category} onChange={(value) => update("category", value)} options={[{ value: "all", label: t("All event types", "所有活动类型") }, ...categories.map((value) => ({ value, label: zh ? CES_CATEGORY_LABELS[value] ?? value : value }))]} />
        </div>
        <div className="ces-filter-options">
          <label className="ces-check"><Checkbox checked={filters.ai} onCheckedChange={(value) => update("ai", value === true)} />{t("AI related", "AI 相关")}</label>
          <label className="ces-check"><Checkbox checked={filters.chinese} onCheckedChange={(value) => update("chinese", value === true)} />{t("Chinese community events", "华人社区活动")}</label>
          {active && <Button variant="ghost" size="sm" className="ces-reset" onClick={() => setFilters(DEFAULT_CES_FILTERS)}><X />{t("Clear filters", "清除筛选")}</Button>}
        </div>
        <div className="ces-dates" aria-label={t("Event dates", "活动日期")}>
          <Button className="ces-date" variant={filters.date === "all" ? "default" : "outline"} aria-pressed={filters.date === "all"} onClick={() => update("date", "all")}>{t("All dates", "所有日期")} <span>{dateCounts.length}</span></Button>
          {CES_DATES.map((date) => <Button key={date.value} className="ces-date" variant={filters.date === date.value ? "default" : "outline"} aria-pressed={filters.date === date.value} onClick={() => update("date", date.value)}>{dateLabel(date)} <span>{dateCounts.filter((event) => event.date === date.value).length}</span></Button>)}
        </div>
      </section>
      <div className="ces-results"><span role="status" aria-live="polite">{events.length} / {CES_EVENTS.length} {t("events", "场活动")}</span><a href="https://claude.ai/artifact/TxF6kR6EAysbReCDpuLzRs" target="_blank" rel="noopener noreferrer">{t("Original guide", "原始活动表")} <ArrowUpRight size={13} /></a></div>
      <table className="ces-table" aria-label={t("CES side events", "CES 场外活动")}>
        <thead><tr><th scope="col">{t("Rating", "评分")}</th><th scope="col">{t("Time / PT", "时间 / PT")}</th><th scope="col">{t("Event", "活动")}</th><th scope="col">{t("Venue", "地点")}</th><th scope="col">{t("Type", "类型")}</th></tr></thead>
        <tbody>
          {groups.map((group) => <Fragment key={group.value}>
            <tr className="ces-group"><td colSpan={5}>{group.label} {group.weekday}<span>{group.events.length} {t("events", "场活动")}</span></td></tr>
            {group.events.map((event) => { const text = cesEventText(event, language); return <tr key={event.id}>
              <td><span className="ces-stars" aria-label={t(`${event.rating} out of 5 stars`, `${event.rating} / 5 星`)}>{[1, 2, 3, 4, 5].map((star) => <Star size={14} key={star} aria-hidden="true" fill={star <= event.rating ? "currentColor" : "none"} className={star > event.rating ? "ces-stars__empty" : ""} />)}</span></td>
              <td><span className="ces-time">{text.time}</span>{filters.sort === "rating" && <p className="ces-reason">{t(`Jan ${Number(event.date.slice(-2))}`, `1月${Number(event.date.slice(-2))}日`)}</p>}</td>
              <td><h2 className="ces-event-title">{event.url ? <a href={event.url} target="_blank" rel="noopener noreferrer">{text.title} ↗</a> : text.title}</h2><p>{text.description}</p>{text.ratingReason && <p className="ces-reason">{text.ratingReason}</p>}</td>
              <td>{text.venue}</td><td>{text.category}</td>
            </tr>; })}
          </Fragment>)}
          {events.length === 0 && <tr><td className="ces-empty" colSpan={5}><SlidersHorizontal size={24} className="mx-auto mb-4" /><h2>{t("No matching events.", "没有匹配的活动。")}</h2><p>{t("Try another date or fewer filters.", "试试其他日期或减少筛选条件。")}</p><Button variant="outline" onClick={() => setFilters(DEFAULT_CES_FILTERS)}>{t("Clear filters", "清除筛选")}</Button></td></tr>}
        </tbody>
      </table>
    </main>
  </LightPage>;
}