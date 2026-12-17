import { memo, useEffect, useRef, type CSSProperties } from "react";
import { ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import houseLarge from "@/assets/hacker-house/house-unlit-2560.webp";
import houseSmall from "@/assets/hacker-house/house-unlit-1440.webp";
import houseNight from "@/assets/hacker-house/house-night.webp";
import backdrop from "@/assets/hacker-house/backdrop.png";
import doorLight from "@/assets/hacker-house/door.webp";
import window1 from "@/assets/hacker-house/window-1.webp";
import window2 from "@/assets/hacker-house/window-2.webp";
import window3 from "@/assets/hacker-house/window-3.webp";
import window4 from "@/assets/hacker-house/window-4.webp";
import window5 from "@/assets/hacker-house/window-5.webp";
import window6 from "@/assets/hacker-house/window-6.webp";
import window7 from "@/assets/hacker-house/window-7.webp";
import window8 from "@/assets/hacker-house/window-8.webp";
import window9 from "@/assets/hacker-house/window-9.webp";
import { CHIMNEY, DOOR_THRESHOLD, HOUSE_DOOR, HOUSE_WINDOWS, type LightBox } from "./hacker-house-scene-data";
import { OPENINGS } from "./hacker-house-tour-data";

const WINDOW_IMAGES = [window1, window2, window3, window4, window5, window6, window7, window8, window9];
/** The order the windows switch on in: it wanders across the facade instead of reading row by row. */
const SWITCH_ORDER = [6, 1, 8, 3, 0, 5, 7, 2, 4];

type Flake = { x: number; y: number; r: number; vy: number; phase: number; depth: 0 | 1 | 2 };

/** Snow depths: far, middle, near. Near flakes are larger, a little faster and softer. */
const DEPTHS = [
  { r: [0.5, 1.0], vy: [9, 16], wind: 0.5, alpha: 0.42, share: 0.56 },
  { r: [1.0, 1.7], vy: [16, 26], wind: 0.85, alpha: 0.6, share: 0.32 },
  { r: [2.0, 3.4], vy: [28, 42], wind: 1.3, alpha: 0.5, share: 0.12 },
] as const;

const between = (range: readonly [number, number], t: number) => range[0] + (range[1] - range[0]) * t;
const place = (box: LightBox): CSSProperties => ({
  left: `${box.x}%`,
  top: `${box.y}%`,
  width: `${box.w}%`,
  height: `${box.h}%`,
});

function HouseSceneInner() {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!hero || !canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const context = canvas.getContext("2d");
    const small = () => window.innerWidth < 760;

    // One soft round flake, drawn once and stamped for every snowflake.
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 32;
    const spriteContext = sprite.getContext("2d");
    if (spriteContext) {
      const gradient = spriteContext.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, "rgba(240,245,255,1)");
      gradient.addColorStop(0.45, "rgba(240,245,255,0.55)");
      gradient.addColorStop(1, "rgba(240,245,255,0)");
      spriteContext.fillStyle = gradient;
      spriteContext.fillRect(0, 0, 32, 32);
    }

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = 0;
    let visible = true;
    let pointerX = 0;
    let pointerY = 0;
    let easedX = 0;
    let easedY = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, small() ? 1.25 : 1.5);
      width = hero.clientWidth;
      height = hero.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context?.setTransform(ratio, 0, 0, ratio, 0, 0);
      // Sparse on purpose, and sparser still on phones.
      const total = Math.round(Math.min(150, (width * height) / 9000) * (small() ? 0.6 : 1));
      flakes = [];
      DEPTHS.forEach((depth, index) => {
        const count = Math.round(total * depth.share);
        for (let i = 0; i < count; i += 1) {
          flakes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: between(depth.r, Math.random()),
            vy: between(depth.vy, Math.random()),
            phase: Math.random() * Math.PI * 2,
            depth: index as 0 | 1 | 2,
          });
        }
      });
    };

    const draw = (now: number) => {
      frame = 0;
      if (!visible || reduced.matches) return;
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      const time = now / 1000;
      easedX += (pointerX - easedX) * Math.min(1, dt * 2.2);
      easedY += (pointerY - easedY) * Math.min(1, dt * 2.2);
      hero.style.setProperty("--mx", easedX.toFixed(4));
      hero.style.setProperty("--my", easedY.toFixed(4));
      if (context) {
        context.clearRect(0, 0, width, height);
        const breeze = 5 + Math.sin(time * 0.17) * 4 + easedX * 9;
        for (const flake of flakes) {
          const depth = DEPTHS[flake.depth];
          // A slow curl, so the flakes drift in soft arcs rather than straight lines.
          const curl = Math.sin(flake.y * 0.011 + time * 0.5 + flake.phase) * 7 + Math.sin(time * 0.23 + flake.phase * 2) * 4;
          flake.x += (breeze + curl) * depth.wind * dt;
          flake.y += flake.vy * dt;
          if (flake.y > height + 8) {
            flake.y = -8;
            flake.x = Math.random() * width;
          }
          if (flake.x > width + 8) flake.x = -8;
          else if (flake.x < -8) flake.x = width + 8;
          const size = flake.r * (flake.depth === 2 ? 4 : 3.4);
          context.globalAlpha = depth.alpha * (0.75 + 0.25 * Math.sin(time * 0.9 + flake.phase));
          context.drawImage(sprite, flake.x - size / 2, flake.y - size / 2, size, size);
        }
        context.globalAlpha = 1;
      }
      frame = requestAnimationFrame(draw);
    };

    const start = () => {
      if (frame || !visible || reduced.matches || document.hidden) return;
      last = 0;
      frame = requestAnimationFrame(draw);
    };
    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };
    const sync = () => {
      const running = visible && !document.hidden && hero.dataset["off"] !== "1";
      hero.classList.toggle("is-paused", !running);
      if (running) start();
      else stop();
    };

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = hero.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };
    const onMotionChange = () => {
      if (reduced.matches) {
        stop();
        context?.clearRect(0, 0, width, height);
        hero.style.setProperty("--mx", "0");
        hero.style.setProperty("--my", "0");
      } else start();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(hero);
    const resizer = new ResizeObserver(resize);
    resizer.observe(hero);
    resize();
    sync();
    hero.addEventListener("pointermove", onPointer);
    hero.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", sync);
    hero.addEventListener("hh:toggle", sync);
    reduced.addEventListener("change", onMotionChange);
    return () => {
      stop();
      observer.disconnect();
      resizer.disconnect();
      hero.removeEventListener("pointermove", onPointer);
      hero.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", sync);
      hero.removeEventListener("hh:toggle", sync);
      reduced.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <section ref={heroRef} className="hh-hero" aria-labelledby="hh-title">
      <div className="hh-hero__world" aria-hidden="true">
        <div className="hh-hero__backdrop" style={{ backgroundImage: `url(${backdrop})` }} />
        <div className="hh-house">
          <span className="hh-smoke" style={{ left: `${CHIMNEY.x}%`, top: `${CHIMNEY.y}%` }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <i key={i} style={{ "--i": i } as CSSProperties} />
            ))}
          </span>
          <img
            className="hh-house__stone"
            src={houseLarge}
            srcSet={`${houseSmall} 1440w, ${houseLarge} 2560w`}
            sizes="(max-aspect-ratio: 1/1) 146vw, 110vh"
            alt=""
            width={2560}
            height={1440}
            fetchPriority="high"
            decoding="async"
          />
          <img className="hh-house__night" src={houseNight} alt="" width={1280} height={720} decoding="async" />
          {HOUSE_WINDOWS.map((box, index) => (
            <img
              key={index}
              className="hh-glow"
              src={WINDOW_IMAGES[index]}
              alt=""
              decoding="async"
              style={{ ...place(box), "--n": SWITCH_ORDER.indexOf(index) } as CSSProperties}
            />
          ))}
          {/* The window the tour walks through. */}
          <i
            className="hh-house__way"
            style={{
              left: `${OPENINGS.facade.box[0] * 100}%`,
              top: `${OPENINGS.facade.box[1] * 100}%`,
              width: `${OPENINGS.facade.box[2] * 100}%`,
              height: `${OPENINGS.facade.box[3] * 100}%`,
            }}
          />
          <img
            className="hh-glow hh-glow--door"
            src={doorLight}
            alt=""
            decoding="async"
            style={{ ...place(HOUSE_DOOR), "--cut": `${100 - DOOR_THRESHOLD}%` } as CSSProperties}
          />
          <img
            className="hh-glow hh-glow--blade"
            src={doorLight}
            alt=""
            decoding="async"
            style={{ ...place(HOUSE_DOOR), "--cut": `${DOOR_THRESHOLD}%` } as CSSProperties}
          />
        </div>
      </div>
      <div className="hh-hero__ground" aria-hidden="true" />
      <div className="hh-hero__drift" aria-hidden="true" />
      <canvas ref={canvasRef} className="hh-hero__snow" aria-hidden="true" />
      <div className="hh-hero__grain" aria-hidden="true" />

      <div className="hh-hero__copy">
        <p className="hh-hero__eyebrow">The Room Hacker House</p>
        <h1 id="hh-title" className="hh-hero__headline">
          WELCOME HOME
        </h1>
        <p className="hh-hero__tagline">7–9 founders. One home. One year to build.</p>
        <div className="hh-hero__actions">
          <Button asChild className="hh-hero__button hh-hero__button--apply">
            <a href="#hh-application">
              Apply to the house <ArrowDownRight aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="ghost" className="hh-hero__button hh-hero__button--explore">
            <a href="#hh-explore">
              Meet the house <ArrowDownRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

/** The snowy evening scene at the top of the Hacker House page: architecture only, no characters. */
export const HouseScene = memo(HouseSceneInner);
