import { memo, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import houseLit from "@/assets/hacker-house/house-lit-2560.webp";
import houseLitSmall from "@/assets/hacker-house/house-lit-1600.webp";
import houseDark from "@/assets/hacker-house/house-dark-1600.webp";
import farTown from "@/assets/hacker-house/far-town.webp";
import fir from "@/assets/hacker-house/fir.webp";
import atticFrame from "@/assets/hacker-house/attic-frame.webp";
import guitarist from "@/assets/hacker-house/guitarist.webp";
import dogSprite from "@/assets/hacker-house/dog.webp";
import walkerSprite from "@/assets/hacker-house/walker.webp";
import { HOUSE_LIGHTS, PORCH_BULBS } from "./hacker-house-scene-data";

type Flake = { x: number; y: number; r: number; vy: number; sway: number; phase: number; depth: 0 | 1 | 2 };

/** Snow depths: far, middle, near. Near flakes are bigger, faster and catch more wind. */
const DEPTHS = [
  { r: [0.6, 1.3], vy: [16, 30], wind: 0.45, alpha: 0.5 },
  { r: [1.3, 2.3], vy: [34, 56], wind: 0.8, alpha: 0.75 },
  { r: [2.6, 4.4], vy: [70, 112], wind: 1.35, alpha: 0.9 },
] as const;

const between = (range: readonly [number, number], t: number) => range[0] + (range[1] - range[0]) * t;
const easeInOut = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2;

/** The dog: rests, hops across the yard in six bounds, rests, hops back. Lengths are in painting widths (cqw). */
function poseDog(time: number) {
  const cycle = 10;
  const t = (time % cycle) / cycle;
  const distance = 13.2;
  const run = (p: number) => {
    const hops = 6;
    const hop = (p * hops) % 1;
    const done = Math.floor(p * hops);
    return {
      travelled: ((done + easeInOut(hop)) / hops) * distance,
      lift: 4 * hop * (1 - hop) * 1.7,
      air: hop > 0.14 && hop < 0.86,
      tilt: (0.5 - hop) * 18,
      squash: hop < 0.1 || hop > 0.9 ? 0.9 : 1,
    };
  };
  const rest = { lift: 0, air: false, tilt: 0, squash: 1 + Math.sin(time * 5) * 0.015 };
  if (t < 0.08) return { ...rest, x: 0, facing: 1 };
  if (t < 0.44) {
    const r = run((t - 0.08) / 0.36);
    return { ...r, x: r.travelled, facing: 1 };
  }
  if (t < 0.54) return { ...rest, x: distance, facing: t < 0.49 ? 1 : -1 };
  if (t < 0.9) {
    const r = run((t - 0.54) / 0.36);
    return { ...r, x: distance - r.travelled, facing: -1 };
  }
  return { ...rest, x: 0, facing: t < 0.95 ? -1 : 1 };
}

/** The arriving resident: walks up the path from the bottom of the picture and steps inside. */
function poseWalker(time: number) {
  const cycle = 18;
  const t = (time % cycle) / cycle;
  const p = Math.min(1, t / 0.74);
  const stride = time * 2.3;
  const step = Math.abs(Math.sin(stride * Math.PI));
  return {
    x: 51.6 + 1.2 * p,
    y: 57.7 - 9.95 * p,
    scale: 1 - 0.41 * p,
    frame: Math.floor(stride) % 2,
    bob: step * 0.22,
    lean: Math.sin(stride * Math.PI) * 1.6,
    opacity: t < 0.03 ? t / 0.03 : t < 0.72 ? 1 : Math.max(0, 1 - (t - 0.72) / 0.05),
  };
}

function Ghost() {
  return (
    <svg className="hh-ghost" viewBox="0 0 64 72" aria-hidden="true">
      <g className="hh-ghost__arm">
        <ellipse cx="58" cy="34" rx="5.5" ry="10" fill="#6c9335" />
      </g>
      <path
        d="M8 70V32a24 24 0 0 1 48 0v38l-8-7-8 7-8-7-8 7-8-7z"
        fill="#7ba23f"
      />
      <path d="M8 70V32a24 24 0 0 1 9-18.7C13 20 12.5 28 12.5 36v30.5z" fill="#6c9335" opacity="0.55" />
      <ellipse cx="24" cy="31" rx="4.6" ry="7.2" fill="#fffdf6" />
      <ellipse cx="40" cy="31" rx="4.6" ry="7.2" fill="#fffdf6" />
    </svg>
  );
}

function Cat() {
  return (
    <svg className="hh-cat" viewBox="0 0 60 60" aria-hidden="true">
      <g className="hh-cat__tail">
        <path d="M22 55C10 55 5 46 8 37c2-6 8-7 9-13" fill="none" stroke="#27303b" strokeWidth="5" strokeLinecap="round" />
      </g>
      <path d="M20 57c-2-14 2-24 10-28l-3-10 8 5c3-1 6-1 9 0l8-5-3 10c5 5 6 15 4 28z" fill="#27303b" />
    </svg>
  );
}

function HouseSceneInner() {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const litRef = useRef<HTMLImageElement>(null);
  const dogRef = useRef<HTMLSpanElement>(null);
  const walkerRef = useRef<HTMLSpanElement>(null);
  const [greeting, setGreeting] = useState(false);

  // The lights come on once the lit painting has arrived.
  useEffect(() => {
    const hero = heroRef.current;
    const lit = litRef.current;
    if (!hero || !lit) return;
    const start = () => {
      hero.style.setProperty("--hh-lit", `url("${lit.currentSrc || lit.src}")`);
      hero.classList.add("is-ready");
    };
    if (lit.complete && lit.naturalWidth > 0) {
      start();
      return;
    }
    lit.addEventListener("load", start, { once: true });
    return () => lit.removeEventListener("load", start);
  }, []);

  // Snow, the dog, the arriving resident and the parallax share one frame loop.
  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!hero || !canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dogSpriteEl = dogRef.current?.querySelector<HTMLElement>(".hh-dog__sprite");
    const dogShadow = dogRef.current?.querySelector<HTMLElement>(".hh-dog__shadow");
    const walkerSpriteEl = walkerRef.current?.querySelector<HTMLElement>(".hh-walker__sprite");

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let seed = 20261217;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    const resize = () => {
      const box = hero.getBoundingClientRect();
      width = box.width;
      height = box.height;
      const small = width < 700;
      const ratio = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(Math.min(small ? 90 : 300, Math.max(50, (width * height) / (small ? 5200 : 4200))));
      flakes = Array.from({ length: count }, (_, index) => {
        const share = index / count;
        const depth = share < 0.5 ? 0 : share < 0.85 ? 1 : 2;
        const d = DEPTHS[depth];
        return {
          x: random() * width,
          y: random() * height,
          r: between(d.r, random()),
          vy: between(d.vy, random()),
          sway: 0.5 + random() * 1.2,
          phase: random() * Math.PI * 2,
          depth,
        };
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const depth of [0, 1, 2] as const) {
        ctx.fillStyle = `rgba(240, 246, 252, ${DEPTHS[depth].alpha})`;
        ctx.beginPath();
        for (const flake of flakes) {
          if (flake.depth !== depth) continue;
          ctx.moveTo(flake.x + flake.r, flake.y);
          ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    };

    const placeActors = (time: number) => {
      const dog = poseDog(time);
      if (dogRef.current && dogSpriteEl) {
        dogRef.current.style.transform = `translate3d(${dog.x.toFixed(3)}cqw, 0, 0)`;
        dogSpriteEl.style.transform = `translateY(${(-dog.lift).toFixed(3)}cqw) scale(${dog.facing}, ${dog.squash.toFixed(3)}) rotate(${dog.tilt.toFixed(2)}deg)`;
        dogSpriteEl.style.backgroundPosition = dog.air ? "100% 0" : "0 0";
        if (dogShadow) dogShadow.style.transform = `scale(${(1 - dog.lift * 0.22).toFixed(3)})`;
      }
      const walker = poseWalker(time);
      if (walkerRef.current && walkerSpriteEl) {
        walkerRef.current.style.transform = `translate3d(${walker.x.toFixed(3)}cqw, ${walker.y.toFixed(3)}cqw, 0) translate(-50%, -100%) scale(${walker.scale.toFixed(4)})`;
        walkerRef.current.style.opacity = walker.opacity.toFixed(3);
        walkerSpriteEl.style.transform = `translateY(${(-walker.bob).toFixed(3)}cqw) rotate(${walker.lean.toFixed(2)}deg)`;
        walkerSpriteEl.style.backgroundPosition = walker.frame ? "100% 0" : "0 0";
      }
    };

    const pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    let scrolled = 0;
    let wind = 0;
    let clock = 0;
    let last = 0;
    let frame = 0;
    let visible = true;

    const tick = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      clock += dt;
      eased.x += (pointer.x - eased.x) * 0.06;
      eased.y += (pointer.y - eased.y) * 0.06;
      hero.style.setProperty("--mx", eased.x.toFixed(4));
      hero.style.setProperty("--my", eased.y.toFixed(4));
      hero.style.setProperty("--sy", scrolled.toFixed(4));
      const gust = Math.sin(clock * 0.23) * 12 + Math.sin(clock * 0.71) * 5;
      wind += (gust + pointer.x * 60 - wind) * Math.min(1, dt * 1.1);
      for (const flake of flakes) {
        const d = DEPTHS[flake.depth];
        flake.x += (wind * d.wind + Math.sin(flake.phase + clock * flake.sway) * 9 * d.wind) * dt;
        flake.y += flake.vy * dt;
        if (flake.y > height + 6) {
          flake.y = -6;
          flake.x = random() * width;
        }
        if (flake.x > width + 6) flake.x = -6;
        else if (flake.x < -6) flake.x = width + 6;
      }
      draw();
      placeActors(clock);
      frame = requestAnimationFrame(tick);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      const moving = visible && !document.hidden && !reduce.matches;
      hero.classList.toggle("is-paused", !moving && !reduce.matches);
      if (moving) frame = requestAnimationFrame(tick);
      else if (reduce.matches) {
        // A complete still picture: snow hanging in the air, everyone in place.
        draw();
        placeActors(4.2);
      }
    };

    const onPointer = (event: PointerEvent) => {
      const box = hero.getBoundingClientRect();
      pointer.x = Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width) * 2 - 1));
      pointer.y = Math.max(-1, Math.min(1, ((event.clientY - box.top) / box.height) * 2 - 1));
    };
    const onLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    const onScroll = () => {
      const box = hero.getBoundingClientRect();
      scrolled = Math.max(0, Math.min(1, -box.top / Math.max(1, box.height)));
    };
    const onResize = () => {
      resize();
      onScroll();
      sync();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      sync();
    });

    resize();
    onScroll();
    sync();
    observer.observe(hero);
    hero.addEventListener("pointermove", onPointer, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      hero.removeEventListener("pointermove", onPointer);
      hero.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!greeting) return;
    const timer = window.setTimeout(() => setGreeting(false), 2800);
    return () => window.clearTimeout(timer);
  }, [greeting]);

  /** A tapped window glows brighter for a moment (hover does the same through CSS). */
  const brighten = (event: ReactPointerEvent<HTMLElement>) => {
    const target = event.currentTarget;
    target.classList.add("is-bright");
    window.setTimeout(() => target.classList.remove("is-bright"), 1400);
  };

  return (
    <section ref={heroRef} className="hh-hero" data-nav-tone="dark" aria-labelledby="hh-title">
      <div className="hh-hero__far" aria-hidden="true">
        <img src={farTown} alt="" width={1600} height={522} />
      </div>
      <span className="hh-hero__dusk" aria-hidden="true" />

      <div className="hh-hero__world">
        <img className="hh-world__dark" src={houseDark} alt="" width={1600} height={900} fetchPriority="high" />
        <img
          ref={litRef}
          className="hh-world__lit"
          src={houseLit}
          srcSet={`${houseLitSmall} 1600w, ${houseLit} 2560w`}
          sizes="(max-aspect-ratio: 1/1) 160vw, 100vw"
          width={2560}
          height={1440}
          fetchPriority="high"
          alt="Illustration of a snowy evening street near Boston. Every window of a big slate-blue house glows amber: founders coding, playing guitar, working at a whiteboard, reading with a cat and sharing dinner. Outside, friends build a snowman, a dog jumps in the snow and a newcomer walks up to the open green front door."
        />

        <div className="hh-lights" aria-hidden="true">
          {HOUSE_LIGHTS.map(([name, left, top, width, height, delay], index) => (
            <span
              key={index}
              className={`hh-light hh-light--${name}`}
              onPointerDown={brighten}
              style={
                {
                  left: `${left}%`,
                  top: `${top}%`,
                  width: `${width}%`,
                  height: `${height}%`,
                  "--x": left,
                  "--y": top,
                  "--d": `${delay}s`,
                  "--f": `${-((index * 1.37) % 5).toFixed(2)}s`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <div className="hh-smoke hh-smoke--left" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((puff) => <i key={puff} style={{ "--i": puff } as CSSProperties} />)}
        </div>
        <div className="hh-smoke hh-smoke--right" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((puff) => <i key={puff} style={{ "--i": puff } as CSSProperties} />)}
        </div>

        <div className="hh-room hh-room--music" aria-hidden="true">
          <img className="hh-guitarist" src={guitarist} alt="" width={199} height={300} />
        </div>
        <div className="hh-room hh-room--cat" aria-hidden="true">
          <Cat />
        </div>

        <button
          type="button"
          className={`hh-attic ${greeting ? "is-greeting" : ""}`}
          aria-label="Say hello to the house ghost"
          onClick={() => setGreeting(true)}
        >
          <span className="hh-attic__pane">
            <Ghost />
          </span>
          <img className="hh-attic__frame" src={atticFrame} alt="" width={192} height={194} />
        </button>
        <span className={`hh-bubble ${greeting ? "is-open" : ""}`} role="status">
          {greeting ? "WELCOME HOME" : ""}
        </span>

        <div className="hh-bulbs" aria-hidden="true">
          {PORCH_BULBS.map(([left, top], index) => (
            <i key={index} style={{ left: `${left}%`, top: `${top}%`, "--i": index } as CSSProperties} />
          ))}
        </div>

        <div className="hh-actors" aria-hidden="true">
          <span ref={dogRef} className="hh-dog">
            <span className="hh-dog__shadow" />
            <span className="hh-dog__sprite" style={{ backgroundImage: `url(${dogSprite})` }} />
          </span>
          <span ref={walkerRef} className="hh-walker">
            <span className="hh-walker__shadow" />
            <span className="hh-walker__sprite" style={{ backgroundImage: `url(${walkerSprite})` }} />
          </span>
        </div>
      </div>

      <canvas ref={canvasRef} className="hh-hero__snow" aria-hidden="true" />
      <img className="hh-hero__fir hh-hero__fir--left" src={fir} alt="" aria-hidden="true" width={900} height={846} fetchPriority="low" />
      <img className="hh-hero__fir hh-hero__fir--right" src={fir} alt="" aria-hidden="true" width={900} height={846} fetchPriority="low" />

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
    </section>
  );
}

/** The animated winter scene at the top of the Hacker House page. */
export const HouseScene = memo(HouseSceneInner);
