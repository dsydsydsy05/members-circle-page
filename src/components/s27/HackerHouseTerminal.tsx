import { useEffect, useRef, type CSSProperties } from "react";
import { LightPage } from "@/components/light/LightSite";
import { S27_PROGRAMS } from "@/lib/s27-programs";
import { pad, useCountdown } from "./use-countdown";
import { Button } from "@/components/ui/button";
import { ArrowDownRight } from "lucide-react";
import { HackerHouseIntroduction } from "./HackerHouseIntroduction";
import { HackerHouseApplication } from "./HackerHouseApplication";
import heroWide from "@/assets/hacker-house/hero-wide-2400.webp";
import heroWideSmall from "@/assets/hacker-house/hero-wide-1440.webp";
import heroTall from "@/assets/hacker-house/hero-tall-925.webp";
import cloud from "@/assets/hacker-house/cloud.webp";
import leaves from "@/assets/hacker-house/leaves.webp";

const program = S27_PROGRAMS.hackerHouse;

/** Where the string-light bulbs sit in each painting, as [left %, top %]. */
const WIDE_LIGHTS: [number, number][] = [
  [1.64, 65.77], [4.78, 65.17], [7.02, 66.84], [9.6, 68.12], [12.34, 69.05], [15.07, 69.43], [17.76, 69.25],
  [20.61, 68.77], [22.88, 67.98], [25.28, 66.94], [26.71, 66.01], [28.11, 65.09],
];
const TALL_LIGHTS: [number, number][] = [
  [1.44, 72.98], [6.16, 72.76], [9.58, 73.68], [13.42, 74.33], [17.45, 74.76], [21.9, 74.89], [26.15, 74.75],
  [30.23, 74.43], [33.9, 73.92], [36.87, 73.33], [39.35, 72.76],
];

function Lights({ bulbs, className }: { bulbs: [number, number][]; className: string }) {
  return (
    <span className={`hh-hero__lights ${className}`} aria-hidden="true">
      {bulbs.map(([left, top], index) => (
        <i key={index} style={{ left: `${left}%`, top: `${top}%`, "--i": index } as CSSProperties} />
      ))}
    </span>
  );
}

/** The illustrated scene. The pointer shifts its layers a few pixels against each other. */
function HouseScene() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let target = { x: 0, y: 0 };
    let current = { x: 0, y: 0 };
    let raf = 0;
    const loop = () => {
      current = { x: current.x + (target.x - current.x) * 0.06, y: current.y + (target.y - current.y) * 0.06 };
      hero.style.setProperty("--mx", current.x.toFixed(4));
      hero.style.setProperty("--my", current.y.toFixed(4));
      raf = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.002 ? requestAnimationFrame(loop) : 0;
    };
    const onPointer = (event: PointerEvent) => {
      const box = hero.getBoundingClientRect();
      target = {
        x: Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width) * 2 - 1)),
        y: Math.max(-1, Math.min(1, ((event.clientY - box.top) / box.height) * 2 - 1)),
      };
      if (!raf) raf = requestAnimationFrame(loop);
    };
    hero.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <section ref={heroRef} className="hh-hero" aria-labelledby="hh-title">
      <div className="hh-hero__stage">
        <div className="hh-hero__scene">
          <picture>
            <source media="(max-aspect-ratio: 9/10)" srcSet={heroTall} />
            <img
              src={heroWide}
              srcSet={`${heroWideSmall} 1440w, ${heroWide} 2400w`}
              sizes="max(100vw, 150svh)"
              width={2400}
              height={1605}
              fetchPriority="high"
              alt="Illustration of a sunny butter-yellow family house: founders working in the windows, friends sharing dinner in the garden, a newcomer arriving with a moving box, and a small green ghost waving from the attic."
            />
          </picture>
          <Lights bulbs={WIDE_LIGHTS} className="hh-hero__lights--wide" />
          <Lights bulbs={TALL_LIGHTS} className="hh-hero__lights--tall" />
        </div>
        <div className="hh-hero__clouds" aria-hidden="true">
          <img src={cloud} alt="" width={520} height={350} fetchPriority="low" />
          <img src={cloud} alt="" width={520} height={350} fetchPriority="low" />
        </div>
        <span className="hh-hero__shade" aria-hidden="true" />
        <div className="hh-hero__copy">
          <p className="hh-hero__eyebrow">The Room Hacker House</p>
          <h1 id="hh-title" className="hh-hero__headline">
            WELCOME <span>HOME</span>
          </h1>
          <p className="hh-hero__tagline">7–9 founders. One home. One year to build.</p>
          <div className="hh-hero__actions">
            <Button asChild className="hh-hero__button hh-hero__button--apply" size="lg">
              <a href="#hh-application">Apply to the house <ArrowDownRight aria-hidden="true" /></a>
            </Button>
            <Button asChild variant="ghost" className="hh-hero__button hh-hero__button--explore" size="lg">
              <a href="#hh-explore">Meet the house <ArrowDownRight aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
      </div>
      <img className="hh-hero__leaves" src={leaves} alt="" aria-hidden="true" width={560} height={485} fetchPriority="low" />
    </section>
  );
}

export function HackerHouseTerminal() {
  const parts = useCountdown(program.opensAt);
  const countdown = parts
    ? parts.reached
      ? "Open now"
      : `${parts.days}d ${pad(parts.hours)}:${pad(parts.minutes)}:${pad(parts.seconds)}`
    : "--d --:--:--";
  const rows: [string, string][] = [
    ["where", program.location],
    ["when", program.programDates],
    ["closes", program.closingLabel],
  ];

  return (
    <LightPage className="s27-reveal-page hh-page">
      <main>
        <HouseScene />
        <section className="hh-details" aria-label="Application details">
          <dl className="hh-details__inner">
            <div className="hh-details__open">
              <dt>applications open</dt>
              <dd>
                <span>{program.openingStamp}</span>
                <span className="hh-details__count" role="timer" aria-label="Time until applications open">
                  {countdown}
                </span>
              </dd>
            </div>
            {rows.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <HackerHouseIntroduction />
        <HackerHouseApplication />
      </main>
    </LightPage>
  );
}
