import { describe, expect, test } from "bun:test";
import { CES_EVENTS, DEFAULT_CES_FILTERS, DEFAULT_CES_LANGUAGE, cesCategoryGroup, cesEventText, filterCesEvents } from "../src/lib/ces-events";

describe("CES workbook and combined filters", () => {
  test("defaults to English", () => {
    expect(DEFAULT_CES_LANGUAGE).toBe("en");
  });
  test("has English content for every imported event without changing Chinese source data", () => {
    expect(CES_EVENTS.filter((event) => cesEventText(event, "en") !== event).length).toBe(104);
    expect(CES_EVENTS.every((event) => cesEventText(event, "zh") === event)).toBe(true);
  });
  test("searches equivalent English and Chinese descriptions while keeping filters", () => {
    const en = filterCesEvents(CES_EVENTS, { ...DEFAULT_CES_FILTERS, query: "Official CES media preview event", rating: "3" });
    const zh = filterCesEvents(CES_EVENTS, { ...DEFAULT_CES_FILTERS, query: "CES 官方媒体预览活动", rating: "3" });
    expect(en.map((event) => event.id)).toEqual(["ces-1"]);
    expect(zh.map((event) => event.id)).toEqual(["ces-1"]);
    expect(filterCesEvents(CES_EVENTS, { ...DEFAULT_CES_FILTERS, query: "Official CES media preview event", rating: "5" })).toEqual([]);
  });
  test("imports all 104 source listings and registration links", () => {
    expect(CES_EVENTS.length).toBe(104);
    expect(CES_EVENTS.filter((event) => event.url?.startsWith("https://")).length).toBe(104);
  });
  test("preserves the six source date counts", () => {
    expect([4,5,6,7,8,9].map((day) => filterCesEvents(CES_EVENTS, { ...DEFAULT_CES_FILTERS, date: `2027-01-0${day}` }).length)).toEqual([2,20,29,35,15,3]);
  });
  test("search matches venues case-insensitively and combines with rating", () => {
    const result = filterCesEvents(CES_EVENTS, { ...DEFAULT_CES_FILTERS, query: " HOP NUTS ", rating: "2" });
    expect(result.map((event) => event.id)).toEqual(["ces-2"]);
    expect(filterCesEvents(CES_EVENTS, { ...DEFAULT_CES_FILTERS, query: "Hop Nuts", rating: "5" })).toEqual([]);
  });
  test("AI and Chinese toggles intersect rather than replace each other", () => {
    expect(filterCesEvents(CES_EVENTS, { ...DEFAULT_CES_FILTERS, ai: true }).length).toBe(14);
    expect(filterCesEvents(CES_EVENTS, { ...DEFAULT_CES_FILTERS, chinese: true }).length).toBe(5);
    expect(filterCesEvents(CES_EVENTS, { ...DEFAULT_CES_FILTERS, ai: true, chinese: true }).length).toBe(2);
  });
  test("rating sort is descending and time sort preserves day order", () => {
    const ranked = filterCesEvents(CES_EVENTS, { ...DEFAULT_CES_FILTERS, sort: "rating" });
    expect(ranked[0]?.rating).toBe(5);
    expect(ranked.every((event, i) => i === 0 || (ranked[i-1]?.rating ?? 0) >= event.rating)).toBe(true);
    expect(filterCesEvents(CES_EVENTS, DEFAULT_CES_FILTERS)[0]?.id).toBe("ces-1");
  });
  test("event type combines with date and leaves original descriptions intact", () => {
    const result = filterCesEvents(CES_EVENTS, { ...DEFAULT_CES_FILTERS, category: "Breakfast & brunch", date: "2027-01-07" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((event) => event.date === "2027-01-07" && cesCategoryGroup(event.category) === "Breakfast & brunch")).toBe(true);
    expect(CES_EVENTS[0]?.description).toBe("CES 官方媒体预览活动");
  });
});