import { ArrowDownRight, ArrowUpRight, Utensils, Mic, Camera, Clapperboard, Mountain, Wine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { S27_PROGRAMS } from "@/lib/s27-programs";
import houseArtwork from "@/assets/hacker-house/interior.webp";

const included = [
  ["Chef-cooked dinners, 5 nights a week", "A private chef cooks dinner for the house Monday through Friday. You don't have to plan, shop, or cook."],
  ["Weekly Founders Dinner", "Every week we host a dinner at the house and invite Boston founders and operators from outside the residency."],
  ["Monthly Guest Speakers", "Every month a guest speaker comes to the house for an intimate, off-the-record session."],
  ["A $20,000+ Creator Studio", "Cameras, lighting, and audio gear for launch videos, podcasts, demos, and your founder brand."],
  ["Your story, told", "We document life in the Hacker House and publish it as video content, so residents get exposure to founders, investors, and early adopters."],
  ["Founder Weekend Club", "Skiing, golf, hackathons, collabs with other Boston clubs, and professional and social events."],
];
const faqs = [
  ["Is there an age requirement?", "No. You must be 18+ to sign the lease, and that's the only requirement."],
  ["Do I need to be a student at a Boston school?", "No. Students from any school are welcome, and so are people who aren't students."],
  ["What stage does my startup need to be at?", "Any stage, as long as you're actively building."],
  ["Can my co-founder and I both apply?", "Yes. Each person submits their own application."],
  ["What does the ~$2,000/month cover?", "Your room, 5 chef-cooked dinners a week, studio access, and all house programming. [Details to be confirmed]"],
  ["Is it a full-year commitment?", "Yes. 12 months, starting May 2027."],
  ["Do I have to be on camera?", "No. Tell us how comfortable you are in the application."],
];

const experiences = [
  { id: "dinner", label: "Dinner's ready", icon: Utensils, stamp: "MON—FRI", headline: "Less meal prep. More momentum.", item: included[0] },
  { id: "table", label: "At the table", icon: Wine, stamp: "EVERY WEEK", headline: "Your next connection lives at the dinner table.", item: included[1] },
  { id: "speakers", label: "New perspectives", icon: Mic, stamp: "EVERY MONTH", headline: "Big ideas. A small room.", item: included[2] },
  { id: "studio", label: "Make some noise", icon: Camera, stamp: "$20,000+ IN GEAR", headline: "From first demo to launch day.", item: included[3] },
  { id: "story", label: "Behind the scenes", icon: Clapperboard, stamp: "HOUSE LIFE", headline: "The building is part of the story.", item: included[4] },
  { id: "weekend", label: "Go off-script", icon: Mountain, stamp: "THE WEEKEND CLUB", headline: "Close the laptop. Open your world.", item: included[5] },
];

export function HackerHouseIntroduction() {
  return (
    <div className="hh-content">
      <section className="hh-overview" id="hh-explore" aria-labelledby="hh-what">
        <div className="hh-section-heading"><span>01 / A DIFFERENT KIND OF HOME</span><h2 id="hh-what">Live together.<br />Build your own thing.</h2></div>
        <p>One home near Boston. Founders who are all-in. Everything else, taken care of.</p>
        <dl className="hh-big-facts">
          <div><dt>HAND-PICKED FOUNDERS</dt><dd>7–9</dd></div>
          <div><dt>MONTHS · FROM MAY 2027</dt><dd>12</dd></div>
          <div><dt>NEWTON, MA</dt><dd>Boston<span>minutes away</span></dd></div>
          <div><dt>APPROX. / MONTH</dt><dd>$2,000<span>room + dinners + studio + programming</span></dd></div>
        </dl>
      </section>
      <section className="hh-house-explorer" aria-labelledby="hh-included">
        <div className="hh-explorer-heading"><div className="hh-section-heading"><span>02 / LIFE IN THE HOUSE</span><h2 id="hh-included">Not just a place to sleep.</h2></div><span className="hh-explorer-tag">BUILD / EAT / CONNECT / REPEAT</span></div>
        <Tabs defaultValue="dinner" className="hh-experience-tabs">
          <TabsList className="hh-experience-menu" aria-label="Life in the Hacker House">
            {experiences.map(({ id, label, icon: Icon }, index) => <TabsTrigger key={id} value={id} className="hh-experience-trigger"><span className="hh-item-index">0{index + 1}</span><Icon aria-hidden="true" /><span>{label}</span><ArrowUpRight className="hh-experience-arrow" aria-hidden="true" /></TabsTrigger>)}
          </TabsList>
          <div className="hh-experience-stage">
            <img src={houseArtwork} alt="Illustration of the empty dining room of the house: flowing plaster walls, a long wooden table set for nine, and snow outside the window" className="hh-experience-art" loading="lazy" width={1400} height={500} />
            {experiences.map(({ id, stamp, headline, item }) => <TabsContent key={id} value={id} className="hh-experience-panel"><span className="hh-experience-stamp">{stamp}</span><h3>{headline}</h3><p>{item?.[1]}</p>{id === "story" && <span className="hh-experience-note">Camera participation is optional.</span>}</TabsContent>)}
          </div>
        </Tabs>
      </section>
      <section className="hh-band" aria-labelledby="hh-who">
        <div className="hh-section-heading"><span>03 / YOUR PEOPLE</span><h2 id="hh-who">Different backgrounds.<br />Same drive.</h2></div>
        <div className="hh-prose">
          <ul className="hh-founder-list">
            <li>You're actively building, not just thinking about it.</li><li>You ship. You share. You raise the bar.</li>
          </ul>
          <p>Any industry. Any school (or none). Any age.<br />Commitment matters more than credentials.</p>
        </div>
      </section>
      <section className="hh-band" aria-labelledby="hh-process">
        <div className="hh-section-heading"><span>04 / THE PROCESS</span><h2 id="hh-process">How it works</h2></div>
        <div className="hh-prose">
          <ol className="hh-admission-steps"><li><span>01</span><strong>Apply</strong><p>20–30 minutes. Your story, your startup.</p></li><li><span>02</span><strong>Say hello</strong><p>An intro call with The Room team.</p></li><li><span>03</span><strong>Meet the house</strong><p>A final conversation; a visit or dinner if possible.</p></li><li><span>04</span><strong>Move in</strong><p>An offer for May 2027.</p></li></ol>
          <p>Application deadline: {S27_PROGRAMS.hackerHouse.closingLabel}. We review on a rolling basis, so apply early.</p>
        </div>
      </section>
      <section className="hh-band" aria-labelledby="hh-faq">
        <div className="hh-section-heading"><span>05 / GOOD QUESTIONS</span><h2 id="hh-faq">FAQ</h2></div>
        <div className="hh-faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
      </section>
      <div className="hh-closing"><p>7–9 seats. One year. Build something that matters, around people who do the same.</p><Button asChild className="hh-apply-button" size="lg"><a href="#hh-application">Apply to The Room Hacker House <ArrowDownRight aria-hidden="true" /></a></Button></div>
    </div>
  );
}