import { memo, useEffect, useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import streetLitAsset from "@/assets/hacker-house/street-lit-2400.webp.asset.json";
import streetLitSmallAsset from "@/assets/hacker-house/street-lit-1200.webp.asset.json";
import streetDimAsset from "@/assets/hacker-house/street-dim-2400.webp.asset.json";
import streetDimSmallAsset from "@/assets/hacker-house/street-dim-1200.webp.asset.json";
import { OPENINGS } from "./hacker-house-tour-data";

const streetLit = streetLitAsset.url;
const streetLitSmall = streetLitSmallAsset.url;
const streetDim = streetDimAsset.url;
const streetDimSmall = streetDimSmallAsset.url;

/** The hero picture, for the page to preload. */
export const HERO_IMAGE = { src: streetDim, srcSet: `${streetDimSmall} 1200w, ${streetDim} 2400w`, sizes: "(max-width: 760px) 600px, max(100vw, 120svh)" };
const LIT_SET = `${streetLitSmall} 1200w, ${streetLit} 2400w`;

type Flake = { x: number; y: number; r: number; vy: number; drift: number; phase: number };

/**
 * The street at dusk: one painting of the whole street, the same painting with its lamps and windows lit fading in
 * over it, and one light layer of snow. Rendered inside the first scene of the tour.
 */
function HouseSceneInner() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const scene = canvas?.closest<HTMLElement>(".hh-tour__scene");
    const context = canvas?.getContext("2d");
    if (!canvas || !scene || !context) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = 0;
    let visible = true;

    const resize = () => {
      const phone = window.innerWidth <= 760;
      const ratio = Math.min(window.devicePixelRatio || 1, phone ? 1 : 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      flakes = Array.from({ length: phone ? 25 : 60 }, (_, index) => {
        const depth = (index % 3) / 2;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.7 + depth * 1.1 + Math.random() * 0.5,
          vy: 12 + depth * 22 + Math.random() * 8,
          drift: 4 + depth * 8,
          phase: Math.random() * 6.28,
        };
      });
    };
    const draw = (now: number) => {
      frame = 0;
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      context.clearRect(0, 0, width, height);
      context.fillStyle = "rgba(238,243,255,0.72)";
      context.beginPath();
      for (const flake of flakes) {
        flake.y += flake.vy * dt;
        flake.x += (5 + Math.sin(now / 1900 + flake.phase) * flake.drift) * dt;
        if (flake.y > height + 4) {
          flake.y = -4;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 4) flake.x = -4;
        context.moveTo(flake.x + flake.r, flake.y);
        context.arc(flake.x, flake.y, flake.r, 0, 6.2832);
      }
      context.fill();
      frame = requestAnimationFrame(draw);
    };
    const sync = () => {
      scene.dataset["hidden"] = document.hidden ? "1" : "0";
      const run = visible && !document.hidden && !reduced.matches && scene.dataset["off"] !== "1";
      if (run && !frame) {
        last = 0;
        frame = requestAnimationFrame(draw);
      } else if (!run && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      if (reduced.matches) context.clearRect(0, 0, width, height);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      sync();
    });
    observer.observe(canvas);
    const resizer = new ResizeObserver(resize);
    resizer.observe(canvas);
    resize();
    sync();
    document.addEventListener("visibilitychange", sync);
    scene.addEventListener("hh:toggle", sync);
    reduced.addEventListener("change", sync);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      resizer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      scene.removeEventListener("hh:toggle", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  const size = { width: OPENINGS.facade.w, height: OPENINGS.facade.h };
  return (
    <>
      <div className="hh-room__layer">
        <img className="hh-room__img hh-street" src={HERO_IMAGE.src} srcSet={HERO_IMAGE.srcSet} sizes={HERO_IMAGE.sizes} alt="" {...size} fetchPriority="high" decoding="async" />
        <img
          className="hh-room__img hh-street hh-street--lit"
          src={streetLit}
          srcSet={LIT_SET}
          sizes={HERO_IMAGE.sizes}
          alt="A snowy residential street at dusk: one curved limestone family house with lit windows and a carved wooden front door, between darker neighbouring houses, bare trees and street lamps."
          {...size}
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="hh-hero" data-fade>
        <div className="hh-hero__ground" aria-hidden="true" />
        <canvas ref={canvasRef} className="hh-hero__snow" aria-hidden="true" />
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
      </div>
    </>
  );
}

export const HouseScene = memo(HouseSceneInner);
