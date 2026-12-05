import { createApplicationSchema, emptyApplicationAnswers, type ApplicationSection } from "./hacker-house-application";
import { S27_PROGRAMS } from "./s27-programs";

export const DALI_SECTIONS: ApplicationSection[] = [
  { title: "About You", fields: [
    { number: 1, id: "full_name", label: "Full name", type: "text", required: true, max: 100 },
    { number: 2, id: "email", label: "Email", type: "email", required: true, max: 255 },
    { number: 3, id: "phone", label: "Phone / WhatsApp", type: "phone", required: true, max: 30 },
    { number: 4, id: "wechat", label: "WeChat ID (if you have one)", type: "text", max: 100 },
    { number: 5, id: "current_location", label: "Where are you currently based? City and country", type: "text", required: true, max: 200 },
    { number: 6, id: "time_zone", label: "Time zone you'll mostly be working in during the program", type: "text", required: true, max: 100 },
    { number: 7, id: "linkedin", label: "LinkedIn URL", type: "url", required: true, max: 500 },
    { number: 8, id: "other_links", label: "Other links: website, X, GitHub, Instagram, portfolio", type: "textarea", max: 1000 },
    { number: 9, id: "age_18", label: "Are you 18 or older?", type: "choice", required: true, options: ["Yes", "No"] },
  ] },
  { title: "Your Startup", fields: [
    { number: 10, id: "company_name", label: "Company / project name", type: "text", required: true, max: 150 },
    { number: 11, id: "one_sentence", label: "Describe what you're building in one sentence", type: "text", required: true, max: 150 },
    { number: 12, id: "product_link", label: "Website, demo, or product link", type: "url", max: 500 },
    { number: 13, id: "industry", label: "Industry", type: "multi", required: true, options: ["AI/ML", "SaaS/B2B", "Consumer", "Fintech", "Health/Bio", "Climate/Energy", "Hardware/Robotics", "Creator/Media", "Education", "E-commerce", "Travel/Hospitality", "Other"] },
    { number: 14, id: "stage", label: "Stage", type: "choice", required: true, options: ["Idea + building a prototype", "MVP built, finding first users", "Launched with users", "Revenue-generating", "Raised funding"] },
    { number: 15, id: "problem", label: "What problem are you solving, and why does it matter?", type: "textarea", required: true, max: 800 },
    { number: 16, id: "traction", label: "What traction or progress do you have so far?", type: "textarea", required: true, max: 600 },
    { number: 17, id: "team", label: "Team: are you solo or do you have co-founders? Is anyone else applying with you?", type: "textarea", max: 1000 },
  ] },
  { title: "Your 15 Days in Dali", fields: [
    { number: 18, id: "goal", label: 'What exactly do you want to get done between July 1 and July 15? Be specific, like "launch v2", "close 3 pilots", or "finish fundraising deck."', type: "textarea", required: true, max: 800 },
    { number: 19, id: "blocking", label: "What's the biggest thing blocking you right now?", type: "textarea", required: true, max: 500 },
    { number: 20, id: "remote", label: "Can you work fully remotely for the 15 days?", type: "choice", required: true, options: ["Yes", "Mostly, I'll have some live calls across time zones", "Not sure"] },
    { number: 21, id: "tools", label: "Which online tools and services does your work depend on? For example Google Workspace, Slack, Notion, GitHub, OpenAI, Zoom. This helps us set up internet access for you.", type: "textarea", required: true, max: 1000 },
    { number: 22, id: "resources", label: "What resources or connections in China would be most valuable to you?", type: "multi", required: true, options: ["AI companies and founders", "Investors", "Manufacturing and supply chain", "Hardware", "E-commerce", "Consumer market insights", "Content and creator scene", "Local Dali community", "Not sure yet", "Other"] },
    { number: 23, id: "contribution", label: "What could you help other founders in the house with? Skills, expertise, network.", type: "textarea", required: true, max: 600 },
    { number: 24, id: "why_program", label: "Why do you want to join this program?", type: "textarea", required: true, max: 600 },
  ] },
  { title: "Travel & Visa", fields: [
    { number: 25, id: "passport_country", label: "Which passport(s) will you travel on?", type: "text", required: true, max: 200, helper: "Country" },
    { number: 26, id: "entry_status", label: "What's your China entry status?", type: "choice", required: true, options: ["I'm eligible for visa-free entry", "I already have a valid China visa", "I'll need to apply for a visa", "Not sure"] },
    { number: 27, id: "visa_agency", label: "Would you like us to recommend a third-party visa agency?", type: "choice", required: true, options: ["Yes", "No, I'm handling it myself"] },
    { number: 28, id: "china_experience", label: "Have you been to China before?", type: "choice", required: true, options: ["Never", "Once", "Several times", "I've lived there"] },
    { number: 29, id: "mandarin", label: "Do you speak any Mandarin?", type: "choice", required: true, options: ["None", "A little", "Conversational", "Fluent", "Native"] },
    { number: 30, id: "flying_from", label: "Where will you be flying in from?", type: "text", max: 200 },
    { number: 31, id: "full_program", label: "Can you be in Dali for the full program, July 1–15?", type: "choice", required: true, options: ["Yes", "Mostly, I may arrive late or leave early. Please explain below", "No"] },
    { number: 32, id: "attendance_dates", label: "If you can't attend the full program, tell us your dates.", type: "text", max: 300 },
  ] },
  { title: "Living Together", fields: [
    { number: 33, id: "altitude", label: "Dali is at about 2,000 m (6,600 ft). Have you had altitude sickness before, or any health condition we should know about?", type: "choice", required: true, options: ["No issues", "I've had mild altitude symptoms before", "I have a condition I'd like to discuss"] },
    { number: 34, id: "dietary", label: "Any dietary restrictions or allergies? (For our chef)", type: "textarea", max: 500 },
    { number: 35, id: "activities", label: "Which local activities interest you?", type: "multi", options: ["Wild mushroom foraging", "Hiking Cangshan", "Cycling around Erhai Lake", "Old towns and local markets", "Bai ethnic culture and crafts", "Tea", "Cooking local food", "Other"] },
    { number: 36, id: "coliving", label: "Have you lived with others or done a co-living or retreat program before? How did it go?", type: "textarea", max: 400 },
    { number: 37, id: "waic", label: "Are you interested in joining us at WAIC in Shanghai after the program? (This is optional and self-arranged.)", type: "choice", options: ["Yes", "Maybe", "No"] },
  ] },
  { title: "Logistics & Confirm", fields: [
    { number: 38, id: "cost", label: "The program costs $2,000 per person. That covers your own room, meals at the house, supplies, group transportation, and activities. Does that work for you?", type: "choice", required: true, options: ["Yes", "I'd need to discuss it"] },
    { number: 39, id: "source", label: "How did you hear about us?", type: "choice", required: true, options: ["The Room community or event", "Friend or referral", "Instagram", "LinkedIn", "X", "Xiaohongshu (RED)", "WeChat", "Other"] },
    { number: 40, id: "referral", label: "Were you referred by someone? Who?", type: "text", max: 250 },
    { number: 41, id: "anything_else", label: "Anything else you'd like us to know?", type: "textarea", max: 1000 },
    { number: 42, id: "travel_responsibility", label: "I understand that visas, flights, and travel insurance are my own responsibility, and that I travel at my own risk.", type: "confirm", required: true },
    { number: 43, id: "altitude_responsibility", label: "I understand that Dali is at about 2,000 m altitude, and that I'm responsible for checking it's safe for me.", type: "confirm", required: true },
    { number: 44, id: "accurate", label: "I confirm that the information in this application is true and accurate.", type: "confirm", required: true },
    { number: 45, id: "mailing_list", label: "Add me to The Room's mailing list for future programs and events.", type: "confirm" },
  ] },
];

export const daliApplicationSchema = createApplicationSchema(DALI_SECTIONS);
export const emptyDaliAnswers = () => emptyApplicationAnswers(DALI_SECTIONS);
export const daliApplicationsOpen = (now: number) => now >= Date.parse(S27_PROGRAMS.dali.opensAt);