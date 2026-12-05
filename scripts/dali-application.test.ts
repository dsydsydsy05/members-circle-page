import { describe, expect, it } from "bun:test";
import { DALI_SECTIONS, daliApplicationSchema, daliApplicationsOpen, emptyDaliAnswers } from "../src/lib/dali-application";
import { validateApplicationSection } from "../src/lib/hacker-house-application";

const fields = DALI_SECTIONS.flatMap((section) => section.fields);
function validAnswers() {
  const answers = emptyDaliAnswers();
  for (const field of fields) {
    if (!field.required) continue;
    answers[field.id] = field.type === "confirm" ? true : field.type === "multi" ? [field.options?.[0] ?? ""] : field.type === "choice" ? field.options?.[0] ?? "" : field.type === "email" ? "test@example.com" : field.type === "phone" ? "+1 617 555 0100" : field.type === "url" ? "https://linkedin.com/in/test-founder" : "Test answer";
  }
  return answers;
}

describe("Dali application rules", () => {
  it("opens February 1, 2027 at midnight China time, not before", () => {
    expect(daliApplicationsOpen(Date.parse("2027-01-31T15:59:59Z"))).toBe(false);
    expect(daliApplicationsOpen(Date.parse("2027-01-31T16:00:00Z"))).toBe(true);
    expect(daliApplicationsOpen(Date.parse("2026-12-05T06:45:00Z"))).toBe(false);
  });
  it("accepts optional questions unanswered, including optional WAIC interest", () => {
    expect(daliApplicationSchema.safeParse(validAnswers()).success).toBe(true);
    expect(daliApplicationSchema.parse(validAnswers())["waic"]).toBe("");
  });
  it("requires every starred answer and each travel/altitude/accuracy confirmation", () => {
    for (const field of fields.filter((item) => item.required)) {
      const answers = validAnswers();
      answers[field.id] = field.type === "confirm" ? false : field.type === "multi" ? [] : "";
      expect(daliApplicationSchema.safeParse(answers).success).toBe(false);
    }
  });
  for (const [field, limit] of [["one_sentence", 150], ["problem", 800], ["traction", 600], ["goal", 800], ["blocking", 500], ["contribution", 600], ["why_program", 600], ["coliving", 400]] as const) {
    it(`enforces ${field}'s supplied ${limit}-character limit`, () => {
      const answers = validAnswers(); answers[field] = "a".repeat(limit);
      expect(daliApplicationSchema.safeParse(answers).success).toBe(true);
      answers[field] = "a".repeat(limit + 1);
      expect(daliApplicationSchema.safeParse(answers).success).toBe(false);
    });
  }
  it("does not require AI industry, Mandarin, prior China experience or WAIC", () => {
    const answers = validAnswers(); answers["industry"] = ["Travel/Hospitality"]; answers["mandarin"] = "None"; answers["china_experience"] = "Never"; answers["waic"] = "No";
    expect(daliApplicationSchema.safeParse(answers).success).toBe(true);
  });
  it("keeps mailing-list opt-in off by default", () => {
    expect(emptyDaliAnswers()["mailing_list"]).toBe(false);
    expect(daliApplicationSchema.parse(validAnswers())["mailing_list"]).toBe(false);
  });
  it("rejects unsafe link schemes, malformed email/phone and extra privileged fields", () => {
    for (const [field, value] of [["linkedin", "javascript:alert(1)"], ["email", "broken"], ["phone", "abc"]] as const) {
      const answers = validAnswers(); answers[field] = value;
      expect(daliApplicationSchema.safeParse(answers).success).toBe(false);
    }
    expect(daliApplicationSchema.safeParse({ ...validAnswers(), user_id: "other", status: "accepted" }).success).toBe(false);
  });
  it("rejects unlisted selections and duplicated resources", () => {
    const answers = validAnswers(); answers["resources"] = ["Invented"];
    expect(daliApplicationSchema.safeParse(answers).success).toBe(false);
    answers["resources"] = ["Investors", "Investors"];
    expect(daliApplicationSchema.safeParse(answers).success).toBe(false);
  });
  it("allows discussion answers without inventing automatic admission rules", () => {
    const answers = validAnswers(); answers["entry_status"] = "Not sure"; answers["altitude"] = "I have a condition I'd like to discuss"; answers["cost"] = "I'd need to discuss it";
    expect(daliApplicationSchema.safeParse(answers).success).toBe(true);
  });
  it("validates each section independently", () => {
    for (const section of DALI_SECTIONS) {
      expect(validateApplicationSection(section, validAnswers())).toEqual({});
      expect(Object.keys(validateApplicationSection(section, emptyDaliAnswers())).length).toBeGreaterThan(0);
    }
  });
});