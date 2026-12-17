import { useEffect, useRef, useState } from "react";
import { LightPage } from "@/components/light/LightSite";
import { S27_PROGRAMS } from "@/lib/s27-programs";
import { pad, useCountdown } from "./use-countdown";
import { Button } from "@/components/ui/button";
import { ArrowDownRight } from "lucide-react";
import { HackerHouseIntroduction } from "./HackerHouseIntroduction";
import { HackerHouseApplication } from "./HackerHouseApplication";
import houseObject from "@/assets/hacker-house-sticker-house.webp.asset.json";

const program = S27_PROGRAMS.hackerHouse;

const GREETING = "WELCOME TO THE ROOM!";

/** One continuous cable. It runs behind the house, loops round and comes back across the front. */
const CABLE =
  "M110 380 C110 470 200 470 300 450 C480 425 700 380 840 400 C960 420 985 540 880 585 C760 640 520 570 330 610 C180 640 150 800 330 820 C560 845 800 800 1010 840";

function Cable() {
  return (
    <g mask="url(#hh-cable-reveal)">
      <path d={CABLE} className="hh-cable__edge" />
      <path d={CABLE} className="hh-cable__body" />
      <path d={CABLE} className="hh-cable__stitch" />
    </g>
  );
}

/**
 * A real, sticker-covered house with a drawn cable wrapped around it. The plug on the end of the
 * cable has eyes that follow the pointer; pressing the art opens a greeting bubble for a few seconds.
 */
function HouseArt() {
  const plugRef = useRef<SVGGElement>(null);
  // Counts greetings, so each press shows the bubble afresh.
  const [greeting, setGreeting] = useState(0);

  useEffect(() => {
    if (!greeting) return;
    const timer = window.setTimeout(() => setGreeting(0), 4500);
    return () => window.clearTimeout(timer);
  }, [greeting]);

  useEffect(() => {
    const plug = plugRef.current;
    if (!plug) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = { x: 0, y: 0 };
    let current = { x: 0, y: 0 };
    let raf = 0;
    let lastMove = 0;

    const aim = (clientX: number, clientY: number) => {
      const face = plug.getBoundingClientRect();
      const dx = clientX - (face.left + face.width / 2);
      const dy = clientY - (face.top + face.height / 2);
      const distance = Math.hypot(dx, dy) || 1;
      // Eyes reach their limit a few plug-widths away, so they settle rather than snap.
      const reach = Math.min(1, distance / (face.width * 3));
      target = { x: (dx / distance) * reach, y: (dy / distance) * reach };
      lastMove = performance.now();
    };
    const onPointer = (event: PointerEvent) => aim(event.clientX, event.clientY);
    const loop = (time: number) => {
      // With no pointer for a while, the plug looks around on its own.
      if (!reduced && time - lastMove > 3200) {
        const t = time / 1000;
        target = { x: Math.sin(t * 0.7) * 0.8, y: Math.sin(t * 0.45) * 0.4 };
      }
      current = {
        x: current.x + (target.x - current.x) * 0.14,
        y: current.y + (target.y - current.y) * 0.14,
      };
      plug.style.setProperty("--look-x", current.x.toFixed(3));
      plug.style.setProperty("--look-y", current.y.toFixed(3));
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  return (
    <button
      type="button"
      className="hh-art"
      aria-label="Say hello to the house"
      aria-expanded={greeting > 0}
      onClick={() => setGreeting((count) => count + 1)}
    >
      <svg viewBox="0 0 1000 900" aria-hidden="true">
        <defs>
          <mask id="hh-cable-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="1100" height="900">
            <path d={CABLE} pathLength={1} className="hh-cable__reveal" />
          </mask>
          {/* Below this line the cable passes in front of the house; above it, behind. */}
          <clipPath id="hh-cable-front">
            <rect x="0" y="505" width="1100" height="395" />
          </clipPath>
        </defs>
        <Cable />
        <g className="hh-art__house">
          <image href={houseObject.url} x="300" y="110" width="480" height="583" transform="rotate(-7 540 400)" />
        </g>
        <g clipPath="url(#hh-cable-front)">
          <Cable />
        </g>
        <g transform="translate(110 380) rotate(-9)">
          <g ref={plugRef} className="hh-plug">
            <rect className="hh-plug__metal" x="-27" y="-178" width="15" height="56" rx="4" />
            <rect className="hh-plug__metal" x="12" y="-178" width="15" height="56" rx="4" />
            <rect className="hh-plug__shape" x="-21" y="-34" width="42" height="40" rx="9" />
            <rect className="hh-plug__shape" x="-48" y="-130" width="96" height="106" rx="24" />
            <circle className="hh-plug__eye" cx="-19" cy="-88" r="14" />
            <circle className="hh-plug__eye" cx="19" cy="-88" r="14" />
            <circle className="hh-plug__pupil" cx="-19" cy="-88" r="6" />
            <circle className="hh-plug__pupil" cx="19" cy="-88" r="6" />
            <path className="hh-plug__smile" d="M-11 -58 Q0 -49 11 -58" />
          </g>
        </g>
      </svg>
      <span className="hh-art__bubble-slot" aria-live="polite">
        {greeting > 0 ? (
          <span key={greeting} className="hh-bubble">
            {GREETING}
          </span>
        ) : null}
      </span>
    </button>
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
        <section className="hh-hero" aria-labelledby="hh-title">
          <div className="hh-hero__copy">
            <span className="hh-sticker hh-sticker--green">S27 / Residency</span>
            <h1 id="hh-title" className="hh-title">
              <span>The Room</span>
              <span>
                <em>Hacker House</em>
              </span>
            </h1>
            <p className="hh-intro-line">7–9 founders. One home. One year to build.</p>
            {/* The two facts that matter most: when applications open, and how long until then. */}
            <div className="hh-key">
              <p className="hh-key__label">Applications open</p>
              <p className="hh-key__count" role="timer" aria-label="Time until applications open">
                {countdown}
              </p>
              <p className="hh-key__value">{program.openingStamp}</p>
            </div>
            <dl className="hh-table">
              {rows.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div className="hh-screen-actions"><Button asChild className="hh-apply-button" size="lg"><a href="#hh-application">Apply to the house <ArrowDownRight aria-hidden="true" /></a></Button><Button asChild variant="ghost" className="hh-explore-button" size="lg"><a href="#hh-explore">Meet the house <ArrowDownRight aria-hidden="true" /></a></Button></div>
          </div>
          <HouseArt />
        </section>
        <HackerHouseIntroduction />
        <HackerHouseApplication />
      </main>
    </LightPage>
  );
}
