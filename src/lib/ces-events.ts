import cesEventData from "@/data/ces-events.json";
import englishEventData from "@/data/ces-events-en.json";

export type CesLanguage = "en" | "zh";
export const DEFAULT_CES_LANGUAGE: CesLanguage = "en";
export type CesEventText = Pick<CesEvent, "time" | "title" | "venue" | "category" | "description" | "ratingReason">;
const englishEvents: Record<string, CesEventText> = englishEventData;

export function cesEventText(event: CesEvent, language: CesLanguage): CesEventText {
  return language === "en" ? englishEvents[event.id] ?? event : event;
}

export const CES_CATEGORY_LABELS: Record<string, string> = {
  "Breakfast & brunch": "早餐与早午餐", "Dinners": "晚餐与晚宴", "Media events": "媒体活动",
  "Parties & after events": "派对与场外活动", "Talks & summits": "论坛与峰会",
  "Demos & showcases": "演示与展示", "Receptions & mixers": "酒会与交流", "Networking & meetups": "社交与聚会",
};

export interface CesEvent {
  id: string;
  date: string;
  startMinute: number;
  time: string;
  title: string;
  venue: string;
  category: string;
  description: string;
  ratingReason: string;
  rating: number;
  ai: boolean;
  chinese: boolean;
  url?: string;
}

export const CES_EVENTS: CesEvent[] = cesEventData;

export function cesCategoryGroup(category: string): string {
  if (/早餐|早午餐|早间/.test(category)) return "Breakfast & brunch";
  if (/晚宴|晚餐/.test(category)) return "Dinners";
  if (/媒体/.test(category)) return "Media events";
  if (/派对|Party|成人俱乐部|VIP 体验|主题体验/.test(category)) return "Parties & after events";
  if (/峰会|论坛|会议|培训|简报|演讲|大赛|招聘/.test(category)) return "Talks & summits";
  if (/演示|展示|展位|Open House|硬件|Demo/.test(category)) return "Demos & showcases";
  if (/招待|Happy Hour|Mixer|酒会/.test(category)) return "Receptions & mixers";
  return "Networking & meetups";
}

export const CES_DATES = [4, 5, 6, 7, 8, 9].map((day) => ({
  value: `2027-01-0${day}`,
  label: `Jan ${day}`,
  weekday: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][day - 4] ?? "",
}));

export interface CesFilters {
  query: string;
  date: string;
  rating: string;
  category: string;
  ai: boolean;
  chinese: boolean;
  sort: string;
}

export const DEFAULT_CES_FILTERS: CesFilters = {
  query: "", date: "all", rating: "all", category: "all",
  ai: false, chinese: false, sort: "time",
};

export function filterCesEvents(events: CesEvent[], filters: CesFilters): CesEvent[] {
  const query = filters.query.trim().toLocaleLowerCase();
  return events.filter((event) =>
    (filters.date === "all" || event.date === filters.date) &&
    (filters.rating === "all" || event.rating === Number(filters.rating)) &&
    (filters.category === "all" || cesCategoryGroup(event.category) === filters.category) &&
    (!filters.ai || event.ai) && (!filters.chinese || event.chinese) &&
    (!query || [event.title, event.venue, event.description, event.category,
      ...Object.values(cesEventText(event, "en"))]
      .some((value) => value.toLocaleLowerCase().includes(query))),
  ).sort((a, b) => {
    if (filters.sort === "rating" && a.rating !== b.rating) return b.rating - a.rating;
    return a.date.localeCompare(b.date) || a.startMinute - b.startMinute || a.title.localeCompare(b.title);
  });
}