import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { HouseScene } from "./HackerHouseScene";
import { DOOR_LEAF, OPENINGS, type Opening } from "./hacker-house-tour-data";
import { S27_PROGRAMS } from "@/lib/s27-programs";
import livingAsset from "@/assets/hacker-house/tour/living-1536.webp.asset.json";
import livingSmallAsset from "@/assets/hacker-house/tour/living-960.webp.asset.json";
import diningAsset from "@/assets/hacker-house/tour/dining-1536.webp.asset.json";
import diningSmallAsset from "@/assets/hacker-house/tour/dining-960.webp.asset.json";
import salonAsset from "@/assets/hacker-house/tour/salon-1536.webp.asset.json";
import salonSmallAsset from "@/assets/hacker-house/tour/salon-960.webp.asset.json";
import studioAsset from "@/assets/hacker-house/tour/studio-1536.webp.asset.json";
import studioSmallAsset from "@/assets/hacker-house/tour/studio-960.webp.asset.json";
import mudroomAsset from "@/assets/hacker-house/tour/mudroom-1536.webp.asset.json";
import mudroomSmallAsset from "@/assets/hacker-house/tour/mudroom-960.webp.asset.json";
import stairAsset from "@/assets/hacker-house/tour/stair-1024.webp.asset.json";
import stairSmallAsset from "@/assets/hacker-house/tour/stair-720.webp.asset.json";
import doorOpenAsset from "@/assets/hacker-house/tour/door-open-1536.webp.asset.json";
import doorOpenSmallAsset from "@/assets/hacker-house/tour/door-open-960.webp.asset.json";
import doorClosedAsset from "@/assets/hacker-house/tour/door-1536.webp.asset.json";
import doorLeafAsset from "@/assets/hacker-house/tour/door-leaf.webp.asset.json";

const living = livingAsset.url;
const livingSmall = livingSmallAsset.url;
const dining = diningAsset.url;
const diningSmall = diningSmallAsset.url;
const salon = salonAsset.url;
const salonSmall = salonSmallAsset.url;
const studio = studioAsset.url;
const studioSmall = studioSmallAsset.url;
const mudroom = mudroomAsset.url;
const mudroomSmall = mudroomSmallAsset.url;
const stair = stairAsset.url;
const stairSmall = stairSmallAsset.url;
const doorOpen = doorOpenAsset.url;
const doorOpenSmall = doorOpenSmallAsset.url;
const doorClosed = doorClosedAsset.url;
const doorLeaf = doorLeafAsset.url;

type RoomId = "living" | "dining" | "salon" | "studio" | "mudroom" | "stair" | "door";
type Room = { id: RoomId; name: string; src: string; small: string; opening: Opening; alt: string; copy: ReactNode };

const closes = S27_PROGRAMS.hackerHouse.closingLabel;

/** One step of the application per landing: where it sits on the staircase picture (fractions of its width and height). */
const STEPS: { n: number; text: string; x: number; y: number }[] = [
  { n: 1, text: "Apply, 20–30 minutes", x: 0.77, y: 0.8 },
  { n: 2, text: "Intro call", x: 0.75, y: 0.61 },
  { n: 3, text: "Meet the house", x: 0.735, y: 0.43 },
  { n: 4, text: "Move in, May 2027", x: 0.735, y: 0.265 },
];

const ROOMS: Room[] = [
  {
    id: "living",
    name: "Living room",
    src: living,
    small: livingSmall,
    opening: OPENINGS.living,
    alt: "The empty living room: flowing sand-coloured plaster, a fire in a sculpted fireplace, snow outside the windows.",
    copy: (
      <>
        <h2>7–9 <em>founders</em></h2>
        <ul className="hh-lines">
          <li>12 months from May 2027</li>
          <li>Newton, MA, minutes from Boston</li>
          <li>about $2,000 a month: room, 5 dinners a week, studio, programming</li>
        </ul>
      </>
    ),
  },
  {
    id: "dining",
    name: "Dining room",
    src: dining,
    small: diningSmall,
    opening: OPENINGS.dining,
    alt: "The empty dining room: terracotta plaster and a long wooden table set for nine.",
    copy: (
      <>
        <h2><em>Dinner</em></h2>
        <p>A private chef, Monday to Friday. Once a week, Boston founders and operators join.</p>
      </>
    ),
  },
  {
    id: "salon",
    name: "Salon",
    src: salon,
    small: salonSmall,
    opening: OPENINGS.salon,
    alt: "The empty salon: deep green plaster, a low circle of chairs around one microphone and a lamp.",
    copy: (
      <>
        <h2>Guest <em>speakers</em></h2>
        <p>One every month, off the record.</p>
      </>
    ),
  },
  {
    id: "studio",
    name: "Studio",
    src: studio,
    small: studioSmall,
    opening: OPENINGS.studio,
    alt: "The empty studio: ink-blue plaster, a camera on a tripod, lights and audio gear in amber light.",
    copy: (
      <>
        <h2><em>Studio</em></h2>
        <p>$20,000+ in cameras, lighting and audio. We film life in the house; being on camera is optional.</p>
      </>
    ),
  },
  {
    id: "mudroom",
    name: "Mudroom",
    src: mudroom,
    small: mudroomSmall,
    opening: OPENINGS.mudroom,
    alt: "The empty mudroom: skis, golf clubs and coats beside a window full of snow.",
    copy: (
      <>
        <h2><em>Weekends</em></h2>
        <p>Skiing, golf, hackathons and events with other Boston clubs.</p>
      </>
    ),
  },
  {
    id: "stair",
    name: "Staircase",
    src: stair,
    small: stairSmall,
    opening: OPENINGS.stair,
    alt: "The spiral staircase: cream plaster and iron railings winding up past four landings.",
    copy: <h2>How to <em>apply</em></h2>,
  },
  {
    id: "door",
    name: "Front door",
    src: doorOpen,
    small: doorOpenSmall,
    opening: OPENINGS.door,
    alt: "The entrance hall seen from inside: a carved wooden front door set deep in the curved wall.",
    copy: (
      <>
        <h2>Any industry. Any school, or none. Any age, 18+ to sign the lease.</h2>
        <p>Applications close {closes}</p>
        <a className="hh-room__apply" href="#hh-application">Apply</a>
      </>
    ),
  },
];

/** Scenes in walking order: the facade, seven rooms, then the snow outside the green door. */
const SCENE_COUNT = ROOMS.length + 2;
/** How long the camera rests in each scene, in screen heights of scrolling. */
const HOLDS = [0.25, 1, 1, 1, 1, 1, 2.3, 1.1, 0.45];
const WALK = 1;
const PHONE = { hold: 0.72, walk: 0.8 };

function timeline(phone: boolean) {
  const holds = HOLDS.map((value) => value * (phone ? PHONE.hold : 1));
  const walk = WALK * (phone ? PHONE.walk : 1);
  const starts: number[] = [];
  let at = 0;
  holds.forEach((hold, index) => {
    starts.push(at);
    at += hold + (index < holds.length - 1 ? walk : 0);
  });
  return { holds, walk, starts, total: at };
}
const DESKTOP_TIMELINE = timeline(false);
const PHONE_TIMELINE = timeline(true);
/** Where a link to a room lands: a little way into its pause, when the text is fully readable. */
const anchorAt = (line: ReturnType<typeof timeline>, scene: number) =>
  (line.starts[scene] ?? 0) + (line.holds[scene] ?? 0) * (scene === 6 ? 0.12 : 0.4);

/* ------------------------------------------------------------------ Floor plan */
type Point = [number, number];
const PLAN_ROUTE: Point[] = [[30, 122], [30, 93], [81, 93], [134, 93], [134, 44], [81, 44], [36, 44], [12, 44], [0, 44]];
const STRIP_ROUTE: Point[] = Array.from({ length: SCENE_COUNT }, (_, index): Point => [6 + index * 17.25, 10]);
/** A slightly uneven outline, so the plan reads as drawn by hand. */
function wobbly(x: number, y: number, w: number, h: number) {
  const r = x + w;
  const b = y + h;
  return `M${x + 0.6} ${y + 0.4}C${x + w * 0.3} ${y - 0.9} ${x + w * 0.7} ${y + 0.8} ${r - 0.3} ${y}C${r + 0.8} ${y + h * 0.3} ${r - 0.6} ${y + h * 0.7} ${r + 0.2} ${b - 0.4}C${x + w * 0.7} ${b + 0.9} ${x + w * 0.3} ${b - 0.7} ${x} ${b + 0.3}C${x - 0.8} ${y + h * 0.7} ${x + 0.7} ${y + h * 0.3} ${x + 0.6} ${y + 0.4}Z`;
}
const PLAN_ROOMS: { d: string; hit: [number, number, number, number] }[] = [
  { d: wobbly(8, 74, 44, 38), hit: [8, 74, 44, 38] },
  { d: wobbly(58, 74, 46, 38), hit: [58, 74, 46, 38] },
  { d: wobbly(110, 74, 48, 38), hit: [110, 74, 48, 38] },
  { d: wobbly(110, 24, 48, 40), hit: [110, 24, 48, 40] },
  { d: wobbly(58, 24, 46, 40), hit: [58, 24, 46, 40] },
  { d: "M36 31.5C43.5 31 48.6 37 48.4 44.2C48.2 51.4 43 56.8 35.8 56.4C28.8 56 23.4 51 23.6 43.8C23.8 37 29 32 36 31.5Z", hit: [23, 31, 26, 26] },
  { d: wobbly(4, 28, 15, 32), hit: [2, 26, 20, 36] },
];
const pathOf = (points: Point[]) => points.map(([x, y], index) => `${index ? "L" : "M"}${x} ${y}`).join("");

function Plan({ variant }: { variant: "plan" | "strip" }) {
  const route = variant === "plan" ? PLAN_ROUTE : STRIP_ROUTE;
  return (
    <svg className={`hh-plan__svg hh-plan__svg--${variant}`} viewBox={variant === "plan" ? "0 0 166 124" : "0 0 150 20"} data-plan={variant}>
      {variant === "plan"
        ? PLAN_ROOMS.map((room, index) => <path key={index} className="hh-plan__room" d={room.d} data-room={index + 1} />)
        : ROOMS.map((room, index) => <circle key={room.id} className="hh-plan__room" cx={6 + (index + 1) * 17.25} cy={10} r={2.4} data-room={index + 1} />)}
      <path className="hh-plan__way" d={pathOf(route)} />
      <path className="hh-plan__walked" d={pathOf(route)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1} />
      <circle className="hh-plan__dot" r={variant === "plan" ? 3.2 : 2.6} cx={route[0]?.[0] ?? 0} cy={route[0]?.[1] ?? 0} />
      {ROOMS.map((room, index) => {
        const hit = variant === "plan" ? PLAN_ROOMS[index]?.hit : ([6 + (index + 1) * 17.25 - 8.6, 0, 17.2, 20] as const);
        if (!hit) return null;
        return (
          <a key={room.id} href={`#hh-room-${room.id}`} aria-label={`Walk to the ${room.name.toLowerCase()}`} data-room={index + 1}>
            <rect x={hit[0]} y={hit[1]} width={hit[2]} height={hit[3]} fill="transparent" />
          </a>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ Camera maths */
type View = { s: number; x: number; y: number };
type Geo = {
  pts: Point[];
  cx: number;
  cy: number;
  w: number;
  h: number;
  pan: number;
  /** Scale and anchor point of this scene when it is first seen through the doorway before it. */
  glimpse: number;
  ax: number;
  ay: number;
};
const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => {
  const t = clamp01(value);
  return t * t * t * (t * (t * 6 - 15) + 10);
};
/** Source sizes of the scenes, facade first, snow last; the staircase is seen as its lower two thirds. */
const SOURCES: { w: number; h: number }[] = [
  OPENINGS.facade,
  ...ROOMS.map((room) => (room.id === "stair" ? { w: room.opening.w, h: Math.floor(room.opening.w * 0.66) } : room.opening)),
  { w: 1536, h: 1024 },
];

export function HackerHouseTour() {
  const tourRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tour = tourRef.current;
    const stage = stageRef.current;
    if (!tour || !stage) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = Array.from(stage.querySelectorAll<HTMLElement>(".hh-tour__scene"));
    const layers = scenes.map((scene) => scene.querySelector<HTMLElement>(".hh-room__layer"));
    const copies = scenes.map((scene) => scene.querySelector<HTMLElement>(".hh-room__copy"));
    const heroFade = stage.querySelector<HTMLElement>("[data-fade]");
    const steps = Array.from(stage.querySelectorAll<HTMLElement>(".hh-step"));
    const leafWrap = stage.querySelector<HTMLElement>(".hh-tour__leaf");
    const leaf = leafWrap?.querySelector<HTMLElement>("img") ?? null;
    const plans = Array.from(stage.querySelectorAll<SVGSVGElement>(".hh-plan__svg")).map((svg) => {
      const route = svg.dataset["plan"] === "plan" ? PLAN_ROUTE : STRIP_ROUTE;
      const lengths = route.map((point, index) => {
        const before = route[index - 1];
        return before ? Math.hypot(point[0] - before[0], point[1] - before[1]) : 0;
      });
      return {
        route,
        lengths,
        total: lengths.reduce((sum, value) => sum + value, 0) || 1,
        dot: svg.querySelector<SVGCircleElement>(".hh-plan__dot"),
        walked: svg.querySelector<SVGPathElement>(".hh-plan__walked"),
        marks: Array.from(svg.querySelectorAll<SVGElement>("[data-room]")),
      };
    });

    let vw = 0;
    let vh = 0;
    let line = DESKTOP_TIMELINE;
    let geo: (Geo | null)[] = [];
    let leafBox = { x: 0, y: 0 };
    let current = -1;
    let target = 0;
    let frame = 0;
    let heroOff = false;
    let shown = -2;
    let moving = false;
    let inside = false;
    let room = -1;

    const layout = () => {
      vw = stage.clientWidth;
      vh = stage.clientHeight;
      const phone = vw <= 760;
      line = phone ? PHONE_TIMELINE : DESKTOP_TIMELINE;
      const scales: number[] = [];
      const widths: number[] = [];
      geo = scenes.map((scene, index) => {
        const opening = index === 0 ? OPENINGS.facade : ROOMS[index - 1]?.opening;
        if (!opening) {
          // The snow outside: no picture, the scene simply fills the screen.
          scales[index] = vw / 1536;
          widths[index] = vw;
          return { pts: [], cx: vw / 2, cy: vh / 2, w: vw, h: vh, pan: 0, glimpse: 1, ax: vw / 2, ay: vh / 2 };
        }
        const id = index === 0 ? "facade" : ROOMS[index - 1]?.id;
        const [bx, by, bw, bh] = opening.box;
        let w: number;
        let h: number;
        let top: number;
        let pan = 0;
        let focus = bx + bw / 2;
        if (id === "stair") {
          // Tall picture: wide enough to fill the screen, high enough to climb.
          w = Math.max(vw, vh);
          h = (w * opening.h) / opening.w;
          top = vh - h;
          pan = h - vh;
          if (phone) focus = 0.62;
        } else {
          const scale = Math.max(vw / opening.w, vh / opening.h);
          w = opening.w * scale;
          h = opening.h * scale;
          // The street keeps its pavement: only a little of the road is cropped, the rest comes off the sky.
          top = id === "facade" ? Math.min(0, vh - h + Math.min(h - vh, h * 0.09)) : (vh - h) / 2;
        }
        const left = Math.min(0, Math.max(vw - w, vw / 2 - focus * w));
        scene.querySelectorAll<HTMLElement>(".hh-room__img").forEach((img) => {
          img.style.width = `${w}px`;
          img.style.height = `${h}px`;
          img.style.left = `${left}px`;
          img.style.top = `${top}px`;
        });
        if (id === "stair") {
          steps.forEach((step) => {
            step.style.left = `${left + Number(step.dataset["x"] ?? 0) * w}px`;
            step.style.top = `${top + Number(step.dataset["y"] ?? 0) * h}px`;
          });
        }
        if (id === "door" && leaf) {
          leaf.style.width = `${DOOR_LEAF[2] * w}px`;
          leaf.style.height = `${DOOR_LEAF[3] * h}px`;
          leafBox = { x: left + DOOR_LEAF[0] * w, y: top + DOOR_LEAF[1] * h };
        }
        scales[index] = w / opening.w;
        widths[index] = w;
        return {
          pts: opening.poly.map(([x, y]): Point => [left + x * w, top + y * h]),
          cx: left + (bx + bw / 2) * w,
          cy: top + (by + bh / 2) * h,
          w: bw * w,
          h: bh * h,
          pan,
          glimpse: 1,
          ax: left + w / 2,
          ay: id === "stair" ? top + h - w * 0.33 : top + h / 2,
        };
      });
      // How large each scene is when first seen through the doorway before it: the size it is painted into that room.
      geo.forEach((scene, index) => {
        const before = index === 1 ? OPENINGS.facade : ROOMS[index - 2]?.opening;
        const source = SOURCES[index];
        if (!scene || !before || !source || index === 0) return;
        const ow = before.box[2] * before.w;
        const oh = before.box[3] * before.h;
        const k =
          index === 1
            ? 2.2 * Math.max(ow / source.w, oh / source.h)
            : Math.max((0.42 * before.w) / source.w, (1.25 * ow) / source.w, (1.25 * oh) / source.h);
        scene.glimpse = (k * source.w * (scales[index - 1] ?? 1)) / (widths[index] ?? vw);
      });
    };

    const css = (view: View) => `translate3d(${view.x.toFixed(2)}px,${view.y.toFixed(2)}px,0) scale(${view.s.toFixed(5)})`;
    const outline = (view: View, opening: Geo) => {
      const cx = view.x + view.s * opening.cx;
      const cy = view.y + view.s * opening.cy;
      return `polygon(${opening.pts
        .map(([px, py]) => `${(cx + (view.x + view.s * px - cx) * 1.03).toFixed(1)}px ${(cy + (view.y + view.s * py - cy) * 1.03).toFixed(1)}px`)
        .join(",")})`;
    };

    const render = (u: number) => {
      let i = 0;
      while (i < SCENE_COUNT - 1 && u >= (line.starts[i + 1] ?? Infinity)) i += 1;
      const start = line.starts[i] ?? 0;
      const hold = line.holds[i] ?? 1;
      const q = clamp01((u - start) / hold);
      const t = i < SCENE_COUNT - 1 ? clamp01((u - start - hold) / line.walk) : 0;
      const e = smooth(t);
      const here = geo[i];
      const next = geo[i + 1];

      // The room we are in and, during a walk, the room beyond its doorway.
      let active: View = { s: 1, x: 0, y: (here?.pan ?? 0) * q };
      let beyond: View | null = null;
      if (t > 0 && here && next) {
        const full = 1.9 * Math.max(vw / here.w, vh / here.h);
        const arrive = 1 - (1 - e) * (1 - e);
        const cx = here.cx + (vw / 2 - here.cx) * arrive;
        const cy = here.cy + here.pan + (vh / 2 - here.cy - here.pan) * arrive;
        const s = full ** e;
        active = { s, x: cx - s * here.cx, y: cy - s * here.cy };
        const fill = 1.08 * Math.max((s * here.w) / vw, (s * here.h) / vh);
        const screen = 1 + 2.2 * Math.max(Math.abs(cx - vw / 2) / vw, Math.abs(cy - vh / 2) / vh);
        const g = Math.min(Math.max(next.glimpse, fill), screen);
        const ax = next.ax + (vw / 2 - next.ax) * e;
        const ay = next.ay + (vh / 2 - next.ay) * e;
        beyond = { s: g, x: cx - g * ax, y: cy - g * ay };
      }

      if (i + 1 > shown) {
        // Pictures load one room ahead.
        shown = i + 1;
        scenes.forEach((scene, j) => scene.classList.toggle("is-ready", j <= shown));
      }
      if (moving !== t > 0) {
        moving = t > 0;
        stage.classList.toggle("is-moving", moving);
      }
      scenes.forEach((scene, j) => {
        const view = j === i ? active : j === i + 1 ? beyond : null;
        if (!view) {
          if (scene.style.visibility !== "hidden") scene.style.visibility = "hidden";
          return;
        }
        scene.style.visibility = "visible";
        scene.style.clipPath = j > i && here ? outline(active, here) : "none";
        scene.style.opacity = i === 0 && j === 1 ? smooth((t - 0.02) / 0.16).toFixed(3) : "1";
        const layer = layers[j];
        if (layer) layer.style.transform = view.s === 1 && view.x === 0 && view.y === 0 ? "none" : css(view);
        const copy = copies[j];
        if (copy) {
          const alpha = j === i && t === 0 ? smooth(q / 0.14) * (1 - smooth((q - 0.86) / 0.14)) : 0;
          copy.style.opacity = alpha.toFixed(3);
          copy.style.transform = `translate3d(0,${((1 - alpha) * 14).toFixed(1)}px,0)`;
          copy.style.pointerEvents = alpha > 0.5 ? "auto" : "none";
        }
      });
      if (heroFade) {
        const alpha = i === 0 ? 1 - smooth(t / 0.14) : 0;
        heroFade.style.opacity = alpha.toFixed(3);
        heroFade.style.pointerEvents = alpha > 0.5 ? "" : "none";
      }
      const off = i > 0 || t > 0.14;
      const facade = scenes[0];
      if (facade && off !== heroOff) {
        heroOff = off;
        facade.dataset["off"] = off ? "1" : "0";
        facade.dispatchEvent(new Event("hh:toggle"));
      }

      // Staircase: each step appears as its landing comes into view.
      steps.forEach((step) => {
        if (i !== 6) {
          if (step.style.opacity !== "0") step.style.opacity = "0";
          return;
        }
        const y = (active.y + active.s * parseFloat(step.style.top || "0")) / vh;
        const low = vw <= 760 ? 0.62 : 0.86;
        step.style.opacity = (smooth((y - 0.27) / 0.1) * (1 - smooth((y - low) / 0.08)) * (1 - smooth(t / 0.12))).toFixed(3);
      });

      // The front door: its leaf swings inwards as the camera reaches it.
      const doorView = i === 7 ? active : i === 6 ? beyond : null;
      if (leafWrap && leaf) {
        if (doorView) {
          const swing = i === 7 ? (t > 0 ? 8 + 76 * smooth(t / 0.5) : 8 * smooth((q - 0.72) / 0.28)) : 0;
          leafWrap.style.visibility = "visible";
          leafWrap.style.clipPath = scenes[7]?.style.clipPath ?? "none";
          leaf.style.opacity = i === 7 ? (1 - smooth((t - 0.4) / 0.14)).toFixed(3) : "1";
          leaf.style.transform = `translate3d(${(doorView.x + doorView.s * leafBox.x).toFixed(2)}px,${(doorView.y + doorView.s * leafBox.y).toFixed(2)}px,0) scale(${doorView.s.toFixed(5)}) perspective(1100px) rotateY(${(-swing).toFixed(2)}deg)`;
        } else if (leafWrap.style.visibility !== "hidden") leafWrap.style.visibility = "hidden";
      }

      // Floor plan: the walked line and the dot.
      const at = Math.min(SCENE_COUNT - 1, i + e);
      plans.forEach((plan) => {
        const index = Math.floor(at);
        const from = plan.route[index];
        const to = plan.route[index + 1] ?? from;
        if (!from || !to) return;
        const part = at - index;
        plan.dot?.setAttribute("cx", (from[0] + (to[0] - from[0]) * part).toFixed(2));
        plan.dot?.setAttribute("cy", (from[1] + (to[1] - from[1]) * part).toFixed(2));
        let walked = 0;
        for (let k = 1; k <= index; k += 1) walked += plan.lengths[k] ?? 0;
        walked += (plan.lengths[index + 1] ?? 0) * part;
        plan.walked?.setAttribute("stroke-dashoffset", (1 - walked / plan.total).toFixed(4));
      });
      if (Math.round(at) !== room) {
        room = Math.round(at);
        plans.forEach((plan) => plan.marks.forEach((mark) => mark.classList.toggle("is-here", Number(mark.dataset["room"]) === room)));
      }
      const within = u > (line.starts[1] ?? 0) - line.walk * 0.45 && !(i === 7 && t > 0.55) && i < 8;
      if (within !== inside) {
        inside = within;
        stage.classList.toggle("is-inside", inside);
      }
    };

    // One animation frame loop: it runs only while the eased position is still catching up with the scroll.
    const tick = () => {
      frame = 0;
      const gap = target - current;
      current = Math.abs(gap) < 0.0004 ? target : current + gap * 0.22;
      render(current);
      if (current !== target) frame = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (reduced.matches || !vh) return;
      const next = Math.min(line.total, Math.max(0, -tour.getBoundingClientRect().top / vh));
      if (next === target && current >= 0) return;
      target = next;
      if (current < 0) current = target;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const reset = () => {
      const clear = (element: HTMLElement | null | undefined, ...names: string[]) => names.forEach((name) => element?.style.removeProperty(name));
      scenes.forEach((scene, j) => {
        clear(scene, "visibility", "clip-path", "opacity");
        clear(layers[j], "transform");
        clear(copies[j], "opacity", "transform", "pointer-events");
        scene.querySelectorAll<HTMLElement>(".hh-room__img").forEach((img) => clear(img, "width", "height", "left", "top"));
      });
      steps.forEach((step) => clear(step, "left", "top", "opacity"));
      clear(heroFade, "opacity", "pointer-events");
      clear(leafWrap, "visibility", "clip-path");
      clear(leaf, "opacity", "transform", "width", "height");
      stage.classList.remove("is-inside", "is-moving");
      inside = false;
      moving = false;
    };
    const start = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      if (reduced.matches) {
        reset();
        return;
      }
      layout();
      current = -1;
      target = -1;
      onScroll();
    };

    const resizer = new ResizeObserver(start);
    resizer.observe(stage);
    start();
    window.addEventListener("scroll", onScroll, { passive: true });
    reduced.addEventListener("change", start);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      resizer.disconnect();
      window.removeEventListener("scroll", onScroll);
      reduced.removeEventListener("change", start);
      reset();
    };
  }, []);

  const vars = { "--len-d": DESKTOP_TIMELINE.total + 1, "--len-m": PHONE_TIMELINE.total + 1 } as CSSProperties;

  return (
    <div ref={tourRef} className="hh-tour" data-nav-tone="dark" style={vars}>
      {ROOMS.map((room, index) => (
        <span
          key={room.id}
          id={`hh-room-${room.id}`}
          className="hh-tour__anchor"
          style={{ "--at-d": anchorAt(DESKTOP_TIMELINE, index + 1), "--at-m": anchorAt(PHONE_TIMELINE, index + 1), "--n": index } as CSSProperties}
        >
          {index === 0 ? <span id="hh-explore" /> : null}
        </span>
      ))}
      <div ref={stageRef} className="hh-tour__stage">
        <div className="hh-tour__scene hh-tour__scene--facade is-ready">
          <HouseScene />
        </div>
        {ROOMS.map((room) => (
          <section key={room.id} className={`hh-tour__scene hh-room hh-room--${room.id}`} aria-label={room.name}>
            <div className="hh-room__layer">
              <img
                className={`hh-room__img${room.id === "door" ? " hh-room__img--moving" : ""}`}
                src={room.src}
                srcSet={`${room.small} ${room.id === "stair" ? 720 : 960}w, ${room.src} ${room.opening.w}w`}
                sizes={room.id === "stair" ? "(max-width: 760px) 600px, max(100vw, 100svh)" : "(max-width: 760px) 600px, max(100vw, 150svh)"}
                alt={room.alt}
                width={room.opening.w}
                height={room.opening.h}
                loading="lazy"
                decoding="async"
              />
              {room.id === "door" ? (
                <img className="hh-room__img hh-room__img--still" src={doorClosed} alt="" width={room.opening.w} height={room.opening.h} loading="lazy" decoding="async" />
              ) : null}
              {room.id === "stair" ? (
                <ol className="hh-steps">
                  {STEPS.map((step) => (
                    <li key={step.n} className="hh-step" data-x={step.x} data-y={step.y} style={{ "--sx": step.x, "--sy": step.y } as CSSProperties}>
                      <b>{step.n}</b> {step.text}
                    </li>
                  ))}
                </ol>
              ) : null}
            </div>
            <div className="hh-room__copy">{room.copy}</div>
          </section>
        ))}
        <div className="hh-tour__scene hh-tour__scene--snow" aria-hidden="true">
          <div className="hh-room__layer" />
        </div>
        <div className="hh-tour__leaf" aria-hidden="true">
          <img src={doorLeaf} alt="" loading="lazy" decoding="async" />
        </div>
        <div className="hh-tour__shade" aria-hidden="true" />
        <nav className="hh-plan" aria-label="Floor plan of the house">
          <Plan variant="plan" />
          <Plan variant="strip" />
        </nav>
        <a className="hh-tour__apply" href="#hh-application">Apply</a>
      </div>
    </div>
  );
}
