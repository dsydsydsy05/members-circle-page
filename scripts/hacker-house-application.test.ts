import { describe, expect, it } from "bun:test";
import { emptyHackerHouseAnswers, HACKER_HOUSE_FIELDS, HACKER_HOUSE_SECTIONS, hackerHouseApplicationSchema, validateApplicationSection } from "../src/lib/hacker-house-application";

function validAnswers() {
  const answers = emptyHackerHouseAnswers();
  for (const field of HACKER_HOUSE_FIELDS) {
    if (!field.required) continue;
    answers[field.id] = field.type === "confirm" ? true : field.type === "multi" ? [field.options?.[0] ?? ""] : field.type === "choice" ? field.options?.[0] ?? "" : field.type === "email" ? "applicant@example.com" : field.type === "phone" ? "+1 617 555 0100" : field.type === "url" ? "https://www.linkedin.com/in/test-founder" : "Test answer";
  }
  return answers;
}

describe("Hacker House application validation", () => {
  it("accepts a complete application with optional answers blank", () => {
    expect(hackerHouseApplicationSchema.safeParse(validAnswers()).success).toBe(true);
  });
  it("requires every starred answer", () => {
    for (const field of HACKER_HOUSE_FIELDS.filter((item) => item.required)) {
      const answers = validAnswers();
      answers[field.id] = field.type === "confirm" ? false : field.type === "multi" ? [] : "";
      expect(hackerHouseApplicationSchema.safeParse(answers).success).toBe(false);
    }
  });
  for (const [field, max] of [
    ["one_sentence", 150], ["problem", 1000], ["right_team", 800], ["traction", 800],
    ["challenge", 600], ["impressive", 1000], ["failure", 800], ["belief", 600],
    ["goal", 600], ["why_house", 800], ["contribution", 800], ["roommates", 600], ["workday", 500],
  ] as const) {
    it(`enforces the supplied ${max}-character limit for ${field}`, () => {
      const answers = validAnswers();
      answers[field] = "a".repeat(max);
      expect(hackerHouseApplicationSchema.safeParse(answers).success).toBe(true);
      answers[field] = "a".repeat(max + 1);
      expect(hackerHouseApplicationSchema.safeParse(answers).success).toBe(false);
    });
  }
  it("validates email, phone, and link protocols", () => {
    for (const [field, value] of [["email", "bad-email"], ["phone", "abc123"], ["linkedin", "javascript:alert(1)"], ["product_link", "data:text/html,anything"], ["intro_video", "https://user:password@example.com"]]) {
      if (!field || !value) throw new Error("Missing test case");
      const answers = validAnswers(); answers[field] = value;
      expect(hackerHouseApplicationSchema.safeParse(answers).success).toBe(false);
    }
  });
  it("rejects unlisted choices and duplicate multi-selections", () => {
    const answers = validAnswers(); answers["industry"] = ["Invented"];
    expect(hackerHouseApplicationSchema.safeParse(answers).success).toBe(false);
    answers["industry"] = ["AI/ML", "AI/ML"];
    expect(hackerHouseApplicationSchema.safeParse(answers).success).toBe(false);
  });
  it("keeps mailing-list consent optional and off by default", () => {
    expect(emptyHackerHouseAnswers()["mailing_list"]).toBe(false);
    expect(hackerHouseApplicationSchema.parse(validAnswers())["mailing_list"]).toBe(false);
  });
  it("does not turn an age or logistics answer into an invented automatic rejection", () => {
    const answers = validAnswers(); answers["age_18"] = "No"; answers["year_commitment"] = "No"; answers["monthly_cost"] = "I'd need to discuss it";
    expect(hackerHouseApplicationSchema.safeParse(answers).success).toBe(true);
  });
  it("rejects extra privileged fields", () => {
    expect(hackerHouseApplicationSchema.safeParse({ ...validAnswers(), user_id: "someone-else", status: "accepted" }).success).toBe(false);
  });
  it("validates the current section independently", () => {
    const section = HACKER_HOUSE_SECTIONS[0];
    if (!section) throw new Error("Missing first section");
    expect(Object.keys(validateApplicationSection(section, emptyHackerHouseAnswers())).length).toBeGreaterThan(0);
    expect(validateApplicationSection(section, validAnswers())).toEqual({});
  });
});