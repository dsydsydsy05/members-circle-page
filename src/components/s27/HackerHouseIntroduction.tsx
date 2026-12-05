import { ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { S27_PROGRAMS } from "@/lib/s27-programs";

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

export function HackerHouseIntroduction() {
  return (
    <div className="hh-content">
      <section className="hh-band" aria-labelledby="hh-what">
        <div className="hh-section-heading"><span>01 / THE HOUSE</span><h2 id="hh-what">What is this?</h2></div>
        <div className="hh-prose">
          <p>The Room is a founders community in Boston. In May 2027 we're opening our first Hacker House: one home, one year, and a small group of founders who are all-in on what they're building.</p>
          <p>We set it up so you only have to think about your company. Dinner is cooked for you. The studio is already equipped. Every week you'll meet founders, operators, and investors at our own dinner table. The people living with you will push you, help you, and keep you honest.</p>
          <p>There's no industry filter and no age limit. You don't need to be from a particular school. You do need to be seriously building a startup.</p>
          <h3>At a glance</h3>
          <dl className="hh-facts">
            {[
              ["Where", "Newton, MA, minutes from Boston"], ["When", "12 months, starting May 2027"],
              ["Who", "7–9 founders, hand-picked"], ["Cost", "About $2,000/month, dinners included"],
              ["Open to", "Any industry, any age, any school (or none)"],
            ].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="hh-band" aria-labelledby="hh-included">
        <div className="hh-section-heading"><span>02 / BUILT IN</span><h2 id="hh-included">What's included</h2></div>
        <div className="hh-included-list">{included.map(([title, detail], index) => <article key={title}><span className="hh-item-index">{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{detail}</p></div></article>)}</div>
      </section>
      <section className="hh-band" aria-labelledby="hh-who">
        <div className="hh-section-heading"><span>03 / THE PEOPLE</span><h2 id="hh-who">Who we're looking for</h2></div>
        <div className="hh-prose">
          <ul className="hh-founder-list">
            <li>You're building a startup now, not just thinking about one.</li><li>You ship fast, and you have something to show for it.</li>
            <li>You give as much as you take.</li><li>You want to be around people who raise your bar.</li>
          </ul>
          <p>Every industry is welcome. Students, dropouts, career-switchers, and repeat founders all belong here. Age doesn't matter. Commitment does.</p>
        </div>
      </section>
      <section className="hh-band" aria-labelledby="hh-process">
        <div className="hh-section-heading"><span>04 / THE PROCESS</span><h2 id="hh-process">How it works</h2></div>
        <div className="hh-prose">
          <ol className="hh-process-list"><li>Apply (about 20–30 minutes)</li><li>Intro call with The Room team</li><li>Meet the house: a final conversation, and a visit or dinner if possible</li><li>Offer: you're in for May 2027</li></ol>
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