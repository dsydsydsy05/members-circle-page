import { z } from "zod";

export type ApplicationValue = string | string[] | boolean;
export type HackerHouseAnswers = Record<string, ApplicationValue>;
export type ApplicationField = {
  id: string;
  number: number;
  label: string;
  type: "text" | "email" | "phone" | "url" | "textarea" | "choice" | "multi" | "confirm";
  required?: boolean;
  max?: number;
  options?: readonly string[];
  helper?: string;
};
export type ApplicationSection = { title: string; fields: ApplicationField[] };

export const HACKER_HOUSE_SECTIONS: ApplicationSection[] = [
  { title: "About You", fields: [
    { number: 1, id: "full_name", label: "Full name", type: "text", required: true, max: 100 },
    { number: 2, id: "email", label: "Email", type: "email", required: true, max: 255 },
    { number: 3, id: "phone", label: "Phone", type: "phone", required: true, max: 30 },
    { number: 4, id: "current_location", label: "Where are you currently based?", type: "text", required: true, max: 200 },
    { number: 5, id: "linkedin", label: "LinkedIn URL", type: "url", required: true, max: 500 },
    { number: 6, id: "other_links", label: "Other links: website, X, GitHub, portfolio", type: "textarea", max: 1000 },
    { number: 7, id: "student_status", label: "Are you currently a student?", type: "choice", required: true, options: ["Yes, undergrad", "Yes, graduate, MBA, or PhD", "No", "Took time off or left school to build"] },
    { number: 8, id: "school", label: "If you're a student: school and expected graduation year", type: "text", max: 250 },
    { number: 9, id: "age_18", label: "Are you 18 or older?", type: "choice", required: true, options: ["Yes", "No"], helper: "Only needed for the lease. There's no other age requirement." },
  ] },
  { title: "Your Startup", fields: [
    { number: 10, id: "company_name", label: "Company / project name", type: "text", required: true, max: 150 },
    { number: 11, id: "one_sentence", label: "Describe what you're building in one sentence", type: "text", required: true, max: 150 },
    { number: 12, id: "product_link", label: "Website, demo, or product link", type: "url", max: 500 },
    { number: 13, id: "industry", label: "Industry", type: "multi", required: true, options: ["AI/ML", "SaaS/B2B", "Consumer", "Fintech", "Health/Bio", "Climate/Energy", "Hardware/Robotics", "Creator/Media", "Education", "Marketplace", "Deep Tech", "Other"] },
    { number: 14, id: "stage", label: "Stage", type: "choice", required: true, options: ["Idea + building a prototype", "MVP built, finding first users", "Launched with users", "Revenue-generating", "Raised funding"] },
    { number: 15, id: "problem", label: "What problem are you solving, and why does it matter?", type: "textarea", required: true, max: 1000 },
    { number: 16, id: "right_team", label: "Why are you the right person or team to build this?", type: "textarea", required: true, max: 800 },
    { number: 17, id: "traction", label: "What traction or progress do you have so far? Users, revenue, waitlist, pilots, growth.", type: "textarea", required: true, max: 800 },
    { number: 18, id: "fundraising", label: "Have you raised money? How much, and from whom?", type: "textarea", max: 1000 },
    { number: 19, id: "full_time", label: "Are you working on this full-time?", type: "choice", required: true, options: ["Yes", "Not yet, I plan to by May 2027", "Part-time alongside school or work"] },
    { number: 20, id: "cofounders", label: "Co-founders: names, roles, and whether they're applying too", type: "textarea", max: 1000 },
    { number: 21, id: "challenge", label: "What's the biggest challenge your startup faces right now?", type: "textarea", required: true, max: 600 },
  ] },
  { title: "You as a Founder", fields: [
    { number: 22, id: "impressive", label: "What's the most impressive thing you've built or done? It doesn't have to be a startup.", type: "textarea", required: true, max: 1000 },
    { number: 23, id: "failure", label: "Tell us about a time you failed or got stuck. What did you do next?", type: "textarea", required: true, max: 800 },
    { number: 24, id: "belief", label: "What do you know or believe that most people don't?", type: "textarea", required: true, max: 600 },
    { number: 25, id: "goal", label: "Where do you want your company to be by May 2028?", type: "textarea", required: true, max: 600 },
    { number: 26, id: "intro_video", label: "Intro video, 1–2 minutes (optional, strongly encouraged): a link to YouTube, Loom, or Google Drive", type: "url", max: 500 },
  ] },
  { title: "Life in the House", fields: [
    { number: 27, id: "why_house", label: "Why do you want to join The Room Hacker House?", type: "textarea", required: true, max: 800 },
    { number: 28, id: "contribution", label: "What will you bring to the other founders in the house?", type: "textarea", required: true, max: 800 },
    { number: 29, id: "roommates", label: "Have you lived with roommates before? How do you handle disagreements in shared spaces?", type: "textarea", required: true, max: 600 },
    { number: 30, id: "workday", label: "Describe your typical workday and weekly rhythm", type: "textarea", required: true, max: 500 },
    { number: 31, id: "studio", label: "How would you use the studio?", type: "multi", options: ["Product demos or launch videos", "Podcast", "Short-form content", "Founder brand", "Pitch recordings", "Not sure yet", "Other"] },
    { number: 32, id: "camera", label: "We regularly film life in the house and publish it as content. How comfortable are you on camera?", type: "choice", required: true, options: ["Love it", "Comfortable being featured sometimes", "Prefer to stay mostly behind the scenes", "Not comfortable being filmed"] },
    { number: 33, id: "weekend", label: "Which Founder Weekend Club activities interest you?", type: "multi", options: ["Skiing or snowboarding", "Golf", "Hackathons", "Hiking or outdoors", "Collabs with other clubs", "Workshops", "Social nights", "Other"] },
    { number: 34, id: "speaker", label: "Is there anyone you'd love to hear from as a guest speaker?", type: "textarea", max: 500 },
    { number: 35, id: "dietary", label: "Any dietary restrictions or allergies? (For our chef)", type: "textarea", max: 500 },
  ] },
  { title: "Logistics", fields: [
    { number: 36, id: "year_commitment", label: "The residency runs 12 months, starting May 2027. Can you commit to the full year?", type: "choice", required: true, options: ["Yes", "Probably, I have a question", "No"] },
    { number: 37, id: "monthly_cost", label: "Monthly cost is about $2,000, including 5 chef-cooked dinners per week. Does that work for you?", type: "choice", required: true, options: ["Yes", "I'd need to discuss it"] },
    { number: 38, id: "logistics", label: "Anything about timing, logistics, or cost we should know?", type: "textarea", max: 1000 },
    { number: 39, id: "source", label: "How did you hear about us?", type: "choice", required: true, options: ["The Room community or event", "Friend or referral", "Instagram", "LinkedIn", "X", "TikTok", "YouTube", "School club", "Other"] },
    { number: 40, id: "referral", label: "Were you referred by someone? Who?", type: "text", max: 250 },
    { number: 41, id: "anything_else", label: "Anything else you'd like us to know?", type: "textarea", max: 1000 },
  ] },
  { title: "Confirm", fields: [
    { number: 42, id: "accurate", label: "I confirm that the information in this application is true and accurate.", type: "confirm", required: true },
    { number: 43, id: "understand", label: "I understand that submitting does not guarantee a spot, and that The Room may contact me for an interview.", type: "confirm", required: true },
    { number: 44, id: "mailing_list", label: "Add me to The Room's mailing list for founder dinners and events.", type: "confirm" },
  ] },
];

export const HACKER_HOUSE_FIELDS = HACKER_HOUSE_SECTIONS.flatMap((section) => section.fields);

function fieldSchema(field: ApplicationField): z.ZodTypeAny {
  if (field.type === "confirm") {
    return field.required ? z.literal(true, { errorMap: () => ({ message: "Please confirm before submitting." }) }) : z.boolean();
  }
  if (field.type === "multi") {
    return z.array(z.string().refine((value) => field.options?.includes(value), "Choose a listed option."))
      .min(field.required ? 1 : 0, "Choose at least one option.")
      .max(field.options?.length ?? 20)
      .refine((values) => new Set(values).size === values.length, "Select each option only once.");
  }
  if (field.type === "choice") {
    return z.string().refine((value) => (!field.required && value === "") || field.options?.includes(value), "Choose an option.");
  }
  let text: z.ZodType<string> = z.string().trim().max(field.max ?? 1000, `Use no more than ${field.max ?? 1000} characters.`)
    .refine((value) => !/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value), "Remove unsupported characters.");
  if (field.required) text = text.refine((value) => value.length > 0, "This answer is required.");
  if (field.type === "email") text = text.refine((value) => z.string().email().safeParse(value).success, "Enter a valid email address.");
  if (field.type === "phone") text = text.refine((value) => /^[+\d\s().-]+$/.test(value) && value.replace(/\D/g, "").length >= 7, "Enter a valid phone number, including country code.");
  if (field.type === "url") text = text.refine((value) => {
    if (!value && !field.required) return true;
    try {
      const url = new URL(value);
      return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password && Boolean(url.hostname);
    } catch { return false; }
  }, "Enter a full link starting with https:// or http://.");
  return text;
}

export function createApplicationSchema(sections: ApplicationSection[]) {
  return z.object(Object.fromEntries(sections.flatMap((section) => section.fields).map((field) => [field.id, fieldSchema(field)])))
    .strict().transform((answers): HackerHouseAnswers => answers as HackerHouseAnswers);
}

export const hackerHouseApplicationSchema = createApplicationSchema(HACKER_HOUSE_SECTIONS);

export function emptyApplicationAnswers(sections: ApplicationSection[]): HackerHouseAnswers {
  return Object.fromEntries(sections.flatMap((section) => section.fields).map((field) => [field.id, field.type === "multi" ? [] : field.type === "confirm" ? false : ""]));
}

export function emptyHackerHouseAnswers(): HackerHouseAnswers {
  return emptyApplicationAnswers(HACKER_HOUSE_SECTIONS);
}

export function validateApplicationSection(section: ApplicationSection, answers: HackerHouseAnswers) {
  const errors: Record<string, string> = {};
  for (const field of section.fields) {
    const result = fieldSchema(field).safeParse(answers[field.id]);
    if (!result.success) errors[field.id] = result.error.issues[0]?.message ?? "Check this answer.";
  }
  return errors;
}