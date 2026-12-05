import { ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const included = [
  ["Your own room for all 15 days.", ""],
  ["Meals by our chef", "A chef cooks for the house, and all meals at the house are free. You're also welcome to cook and shop at the local markets yourself."],
  ["Supplies", "Drinking water, snacks, and basic work supplies are all provided."],
  ["Reliable internet", "We'll make sure you can work remotely and reach the global tools and services you rely on, so working from China won't slow you down."],
  ["Getting around", "A car for group trips, plus bikes and other simple ways to get around. Group outings are covered."],
  ["Nightly Assembly", "Every evening the house gets together. Everyone shares what they got done that day, and the group gives feedback and advice."],
  ["Local experiences", "On 1–2 afternoons we'll take a break for local activities, like wild mushroom foraging and cultural experiences you won't find in a guidebook."],
  ["Connections", "We'll connect you with people in China's AI and tech scene, and with local resources beyond tech."],
  ["English-speaking team", "The whole program runs in English. Bilingual team members live in the house and can translate whenever you head out."],
];
const faq = [
  ["Do I need to speak Chinese?", "No. The program runs entirely in English, and bilingual team members can help translate when you're out."],
  ["What about the altitude?", "Dali is at about 2,000 meters. Most people feel fine, but if you're very sensitive to altitude, this may not be the best fit. Check with your doctor if you're unsure."],
  ["Will my internet work? Can I use Google, Slack, and so on?", "Yes. We'll set up internet so you can work remotely and access the global services you need."],
  ["Do you help with visas?", "We don't handle visas, and getting one is your responsibility. We can share advice and recommend third-party agencies that can help. Many passport holders can now enter China visa-free, so check what applies to you."],
  ["Do I have to be an AI or tech founder?", "No. Any founder who can work remotely is welcome."],
  ["What's covered by the $2,000?", "Your private room for 15 days, all meals at the house, water, snacks and supplies, group transportation, local activities, and all programming."],
  ["Can I cook for myself?", "Absolutely. Our chef cooks for the house, but you're welcome to cook too."],
  ["Is WAIC part of the program?", "No. It happens right after the program and is optional. You'd arrange it yourself."],
];

export function DaliIntroduction() {
  return <div className="hh-content dali-content">
    <section className="hh-band" aria-labelledby="dali-what"><div className="hh-section-heading"><span>01 / THE HOUSE</span><h2 id="dali-what">What is this?</h2></div><div className="hh-prose">
      <p>The Room is a founders community based in Boston. This summer we're taking our Hacker House to Dali, China. We'll spend 15 days living and working together with 10 founders from around the world.</p>
      <p>The goal is simple: get the most out of two weeks. Ship real progress on your startup, keep each other accountable, and get fresh perspective from a diverse group of builders, all in a place that's hard to leave.</p>
      <p>You don't have to be in AI or tech. Founders in any industry are welcome, as long as you can work remotely.</p>
      <h3>Why Dali?</h3><p>Dali is where history meets nature. It sits at about 2,000 meters (6,600 ft) in Yunnan province, between Cangshan Mountain and Erhai Lake. It's not a big city. It's a place with deep cultural roots, old towns, clean air, and a pace of life that makes focus easy. Many people have never been to China, and Dali is one of the best places to start.</p>
      <h3>At a glance</h3><dl className="hh-facts">{[
        ["Where", "Dali, Yunnan, China"], ["When", "July 1–15, 2027 (15 days)"], ["Who", "10 founders from around the world, plus The Room team"],
        ["Cost", "$2,000 per person"], ["Rooms", "Everyone gets their own private room"], ["Language", "English"], ["Application deadline", "June 15, 2027"],
      ].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </div></section>
    <section className="hh-band" aria-labelledby="dali-included"><div className="hh-section-heading"><span>02 / BUILT IN</span><h2 id="dali-included">What's included</h2></div><div className="hh-included-list">{included.map(([title, detail], index) => <article key={title}><span className="hh-item-index">{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3>{detail ? <p>{detail}</p> : null}</div></article>)}</div></section>
    <section className="hh-band" aria-labelledby="dali-excluded"><div className="hh-section-heading"><span>03 / YOUR TRAVEL</span><h2 id="dali-excluded">Not included</h2></div><div className="hh-prose"><ul className="hh-founder-list"><li>Flights to and from Dali [confirm]</li><li>Visa fees and travel insurance</li><li>Transportation and expenses when you go out on your own</li></ul><h3>After the program: WAIC (optional)</h3><p>Right after the residency, the World Artificial Intelligence Conference (WAIC) takes place in Shanghai. The Room team will be there. This is outside the program and you'd arrange it yourself, but you're welcome to join us.</p></div></section>
    <section className="hh-band" aria-labelledby="dali-who"><div className="hh-section-heading"><span>04 / THE PEOPLE</span><h2 id="dali-who">Who we're looking for</h2></div><div className="hh-prose"><ul className="hh-founder-list"><li>You're actively building a startup, in any industry.</li><li>You can work fully remotely for two weeks.</li><li>You have a clear goal for what you want to get done in 15 days.</li><li>You're curious, open to new cultures, and generous with feedback.</li></ul></div></section>
    <section className="hh-band" aria-labelledby="dali-process"><div className="hh-section-heading"><span>05 / THE PROCESS</span><h2 id="dali-process">How it works</h2></div><div className="hh-prose"><ol className="hh-process-list"><li>Apply by June 15, 2027.</li><li>Short intro call with The Room team.</li><li>Get accepted and confirm your spot.</li><li>Sort out your visa and flights. We'll share guidance along the way.</li><li>Arrive in Dali on July 1.</li></ol></div></section>
    <section className="hh-band" aria-labelledby="dali-faq"><div className="hh-section-heading"><span>06 / GOOD QUESTIONS</span><h2 id="dali-faq">FAQ</h2></div><div className="hh-faq">{faq.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></section>
    <div className="hh-closing"><p>10 seats. 15 days. Real progress, new friends, and a side of China most people never see.</p><Button asChild className="hh-apply-button" size="lg"><a href="#dali-application">Apply to The Room Dali Hacker House <ArrowDownRight aria-hidden="true" /></a></Button></div>
  </div>;
}