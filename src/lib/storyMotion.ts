import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ROAD_CURVES } from "@/components/art/Road";

gsap.registerPlugin(ScrollTrigger);

type Pt = { u: number; v: number; s: number };

const DESKTOP = "(min-width: 900px) and (prefers-reduced-motion: no-preference)";
const MOBILE = "(max-width: 899px) and (prefers-reduced-motion: no-preference)";

/** Wires the scroll story to the DOM rendered by <Story>. Returns a cleanup function. */
export function setupStory(root: HTMLElement, rtl: boolean): () => void {
  const mm = gsap.matchMedia();

  mm.add({ desktop: DESKTOP, mobile: MOBILE }, (ctx) => {
    const { desktop } = ctx.conditions as { desktop: boolean; mobile: boolean };
    introHeadline(root);
    return desktop ? desktopStory(root, rtl) : mobileStory(root, rtl);
  });

  return () => mm.revert();
}

/* ---------------------------------------------------------------- */

function introHeadline(root: HTMLElement) {
  const lines = root.querySelectorAll("[data-line]");
  gsap.from(lines, { yPercent: 110, duration: 1.1, stagger: 0.14, ease: "power3.out", delay: 0.15 });
  gsap.from(root.querySelectorAll("[data-hero-label], [data-hero-text] p, [data-hero-text] > span"), {
    opacity: 0,
    y: 16,
    duration: 0.9,
    stagger: 0.1,
    delay: 0.55,
    ease: "power2.out",
  });
}

const lerp = (a: Pt, b: Pt, t: number): Pt => ({
  u: a.u + (b.u - a.u) * t,
  v: a.v + (b.v - a.v) * t,
  s: a.s + (b.s - a.s) * t,
});

function bezier(c: [number, number][], t: number): [number, number] {
  const m = 1 - t;
  const a = m * m * m, b = 3 * m * m * t, d = 3 * m * t * t, e = t * t * t;
  return [a * c[0][0] + b * c[1][0] + d * c[2][0] + e * c[3][0], a * c[0][1] + b * c[1][1] + d * c[2][1] + e * c[3][1]];
}

/* ---------------------------------------------------------------- */

function desktopStory(root: HTMLElement, rtl: boolean) {
  const q = <T extends Element = HTMLElement>(s: string) => root.querySelector<T & HTMLElement>(s)!;
  const qa = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));
  const D = rtl ? -1 : 1;

  // Smooth scrolling (desktop only), driven by GSAP's ticker so ScrollTrigger stays in sync.
  const lenis = new Lenis({ autoRaf: false, lerp: 0.09 });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const stage = q("[data-stage]");
  const guide = q("[data-guide]");
  const flip = q("[data-guide-flip]");
  const wheels = qa("[data-guide] [data-wheel]");
  const beam = q("[data-guide] [data-beam]");
  const gate = q("[data-gate]");

  // ---- the truck's route, in stage fractions (u across, v down, s scale) ----
  const pts: Record<string, Pt> = {
    gate: { u: 0.7, v: 0.93, s: 1 },
    medina: { u: 0.5, v: 0.955, s: 0.8 },
    top0: { u: 0.1, v: 0.22, s: 0.5 },
    top1: { u: ROAD_CURVES[0][0][0] / 1000, v: ROAD_CURVES[0][0][1] / 1000, s: 0.5 },
    roadEnd: { u: ROAD_CURVES[1][3][0] / 1000, v: ROAD_CURVES[1][3][1] / 1000, s: 0.62 },
    gap: { u: 0.5, v: 0.64, s: 0.72 },
    park: { u: 0.41, v: 0.905, s: 0.62 },
  };

  const measure = () => {
    // park the truck exactly in front of the drawn gate
    const s = stage.getBoundingClientRect();
    const g = gate.getBoundingClientRect();
    const center = (g.left + g.width / 2 - s.left) / s.width;
    pts.gate.u = rtl ? 1 - center : center;
    pts.gate.v = (g.top + g.height * (452 / 470) - s.top) / s.height + 0.012;
  };

  const ease = gsap.parseEase("power1.inOut");
  const segs: ((t: number) => Pt)[] = [
    (t) => lerp(pts.gate, pts.medina, ease(t)),
    (t) => lerp(pts.medina, pts.top0, ease(t)),
    (t) => lerp(pts.top0, pts.top1, t),
    (t) => {
      const [c, tt] = t < 0.5 ? [ROAD_CURVES[0], t * 2] : [ROAD_CURVES[1], (t - 0.5) * 2];
      const [x, y] = bezier(c, tt);
      return { u: x / 1000, v: y / 1000, s: 0.5 + 0.12 * t };
    },
    (t) => lerp(pts.roadEnd, pts.gap, ease(t)),
    (t) => lerp(pts.gap, pts.park, ease(t)),
  ];

  const proxy = { p: 0 };
  let facing = 0;
  gsap.set(guide, { xPercent: -50, yPercent: -96, transformOrigin: "50% 96%" });
  gsap.set(wheels, { transformOrigin: "50% 50%" });

  const at = (p: number) => {
    const i = Math.min(Math.max(Math.floor(p), 0), segs.length - 1);
    return segs[i](Math.min(Math.max(p - i, 0), 1));
  };

  const render = () => {
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    const p = proxy.p;
    const cur = at(p);
    const a = at(p - 0.012);
    const b = at(p + 0.012);
    const dx = (b.u - a.u) * W * D;
    const dy = (b.v - a.v) * H;
    const speed = Math.hypot(dx, dy);

    const nextFacing = Math.abs(dx) > 0.5 ? Math.sign(dx) : facing || (rtl ? 1 : -1);
    if (nextFacing !== facing) {
      gsap.to(flip, { scaleX: nextFacing, duration: facing === 0 ? 0 : 0.45, ease: "power2.inOut", overwrite: true });
      facing = nextFacing;
    }
    const angle = (Math.atan2(dy, Math.abs(dx) + 0.0001) * 180) / Math.PI;
    const tilt = gsap.utils.clamp(-26, 26, angle * facing) * Math.min(1, speed / 14);

    gsap.set(guide, {
      x: (rtl ? 1 - cur.u : cur.u) * W,
      y: cur.v * H,
      scale: cur.s,
      rotation: tilt,
    });
    gsap.set(wheels, { rotation: p * 1080 });
  };

  // ---- the master timeline: one pinned stage, scrubbed by scroll ----
  const TOTAL = 12;
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: stage,
      start: "top top",
      end: () => `+=${TOTAL * window.innerHeight * 0.75}`,
      pin: true,
      scrub: 0.7,
      invalidateOnRefresh: true,
    },
  });
  const drive = (to: number, duration: number, at: number) =>
    tl.to(proxy, { p: to, duration, ease: "none", onUpdate: render }, at);
  const W = () => stage.clientWidth;
  const H = () => stage.clientHeight;

  tl.addLabel("welcome", 0);

  // 1 -> 2: leave the gate, night falls over the medina
  tl.to(q("[data-hero-text]"), { yPercent: -18, opacity: 0, duration: 0.6 }, 0.5)
    .to(q("[data-hero-label]"), { opacity: 0, duration: 0.4 }, 0.5)
    .to(gate, { opacity: 0, y: () => -H() * 0.04, scale: 0.96, duration: 0.7 }, 0.6)
    .fromTo(q("[data-bg=night]"), { autoAlpha: 1, clipPath: "inset(0% 0% 100% 0%)" }, { autoAlpha: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power1.inOut" }, 0.7)
    .fromTo(q("[data-scene=medina]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 1.0)
    .fromTo(q("[data-medina-art]"), { yPercent: 14 }, { yPercent: 0, duration: 1.3 }, 1.0)
    .fromTo(beam, { opacity: 0 }, { opacity: 1, duration: 0.4 }, 1.2)
    .fromTo(q("[data-watermark]"), { x: () => W() * 0.42 * D }, { x: () => -W() * 0.42 * D, duration: 4.4 }, 1.0)
    .fromTo(q("[data-medina-line]"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 1.5)
    .to(q("[data-medina-line]"), { autoAlpha: 0, y: -20, duration: 0.4 }, 2.7);
  drive(1, 1.2, 0.7);
  tl.addLabel("medina", 2.0);

  // 2 -> 3: the truck climbs to the top, tour cards rise in below it
  drive(2, 1.0, 2.6);
  tl.to(q("[data-medina-art]"), { opacity: 0.3, duration: 0.8 }, 2.8)
    .fromTo(q("[data-scene=tours]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 3.2)
    .fromTo(q("[data-tours-head]"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 3.3)
    .fromTo(q("[data-top-road]"), { clipPath: rtl ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2 }, 2.9)
    .fromTo(qa("[data-card]"), { autoAlpha: 0, y: () => H() * 0.5 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.18 }, 3.5);
  drive(3, 1.6, 3.6);
  tl.addLabel("tours", 5.1);

  // 3 -> 4: dawn over the olive hills, the road draws itself, the truck follows it
  tl.to(qa("[data-card]"), { autoAlpha: 0, y: () => -H() * 0.12, duration: 0.4, stagger: 0.04 }, 5.25)
    .to(q("[data-tours-head]"), { autoAlpha: 0, duration: 0.3 }, 5.25)
    .to(q("[data-top-road]"), { autoAlpha: 0, duration: 0.3 }, 5.9)
    .to(q("[data-scene=medina]"), { autoAlpha: 0, duration: 0.5 }, 5.6)
    .to(beam, { opacity: 0, duration: 0.4 }, 5.6)
    .fromTo(q("[data-scene=road]"), { autoAlpha: 1, clipPath: "inset(100% 0% 0% 0%)" }, { autoAlpha: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power1.inOut" }, 5.5)
    .to(q("[data-bg=night]"), { autoAlpha: 0, duration: 0.2 }, 6.4)
    .fromTo(q("[data-hills-far]"), { y: () => H() * 0.08 }, { y: 0, duration: 2.6 }, 5.5)
    .fromTo(q("[data-hills-near]"), { y: () => H() * 0.18 }, { y: 0, duration: 2.6 }, 5.5)
    .fromTo(q("[data-road]"), { clipPath: "inset(0% 0% 74% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.9 }, 5.8)
    .fromTo(q("[data-road-caption]"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 6.1);
  drive(4, 2.0, 5.9);
  tl.addLabel("road", 7.2);

  // 4 -> 5: the screen splits into two panels, the truck waits in the gap
  const pStart = q("[data-panel=start]");
  const pEnd = q("[data-panel=end]");
  tl.set(q("[data-scene=why]"), { autoAlpha: 1 }, 7.9)
    .fromTo(pStart, { xPercent: -101 * D }, { xPercent: 0, duration: 1, ease: "power2.out" }, 7.9)
    .fromTo(pEnd, { xPercent: 101 * D }, { xPercent: 0, duration: 1, ease: "power2.out" }, 7.9)
    .fromTo(qa("[data-panel] [data-reveal]"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.07 }, 8.1)
    .fromTo(q("[data-scene=arrival]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 8.7)
    .to(q("[data-scene=road]"), { autoAlpha: 0, duration: 0.3 }, 8.8);
  drive(5, 1.0, 7.9);
  tl.addLabel("why", 9.0);

  // 5 -> 6: the panels open onto Volubilis at golden hour
  tl.fromTo(q("[data-arrival-media]"), { scale: 1.35 }, { scale: 1, duration: 2.4 }, 9.3)
    .to(pStart, { xPercent: -101 * D, duration: 1, ease: "power2.in" }, 9.5)
    .to(pEnd, { xPercent: 101 * D, duration: 1, ease: "power2.in" }, 9.5)
    .fromTo(q("[data-arrival-text]"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 10.0)
    .fromTo(qa("[data-promise]"), { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.25 }, 10.3)
    .set(q("[data-scene=why]"), { autoAlpha: 0 }, 10.5);
  drive(6, 1.1, 9.6);
  tl.addLabel("arrival", 11.5);
  tl.to({}, { duration: TOTAL - 11.5 }, 11.5);

  const onRefresh = () => {
    measure();
    render();
  };
  ScrollTrigger.addEventListener("refresh", onRefresh);
  measure();
  render();

  // Header links jump to the matching moment of the story.
  const onClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href^='#']");
    if (!a) return;
    const st = tl.scrollTrigger!;
    const label = a.dataset.nav;
    const hash = a.getAttribute("href")!;
    e.preventDefault();
    if (label && label in tl.labels) {
      lenis.scrollTo(st.labelToScroll(label) + (label === "welcome" ? 0 : 2));
    } else if (hash === "#tours" || hash === "#why") {
      lenis.scrollTo(st.labelToScroll(hash.slice(1)) + 2);
    } else {
      const target = document.querySelector<HTMLElement>(hash);
      if (target) lenis.scrollTo(target, { offset: 0 });
    }
  };
  document.addEventListener("click", onClick);

  return () => {
    document.removeEventListener("click", onClick);
    ScrollTrigger.removeEventListener("refresh", onRefresh);
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}

/* ---------------------------------------------------------------- */

function mobileStory(root: HTMLElement, rtl: boolean) {
  const q = (s: string) => root.querySelector<HTMLElement>(s)!;
  const qa = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));
  const D = rtl ? -1 : 1;

  // Trip bar: the truck drives along the bottom as you read the page.
  const track = q("[data-trip-track]");
  const jeep = q("[data-trip-jeep]");
  const flipEl = q("[data-trip-flip]");
  const label = q("[data-trip-label]");
  gsap.set(flipEl, { scaleX: D });
  ScrollTrigger.create({
    trigger: root,
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => {
      const max = track.clientWidth - jeep.clientWidth;
      gsap.set(jeep, { x: self.progress * max * D });
    },
  });
  for (const scene of qa("[data-scene]")) {
    ScrollTrigger.create({
      trigger: scene,
      start: "top 55%",
      end: "bottom 55%",
      onToggle: (self) => {
        if (self.isActive && scene.dataset.stop) label.textContent = scene.dataset.stop;
      },
    });
  }

  // Light scene touches: native scrolling, transform/opacity/clip-path only.
  gsap.fromTo(
    q("[data-watermark]"),
    { x: () => window.innerWidth * 0.3 * D },
    {
      x: () => -window.innerWidth * 0.3 * D,
      ease: "none",
      scrollTrigger: { trigger: q("[data-scene=medina]"), start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
    },
  );
  gsap.fromTo(
    q("[data-road]"),
    { clipPath: "inset(0% 0% 70% 0%)" },
    { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: q("[data-scene=road]"), start: "top 80%", end: "center 40%", scrub: true } },
  );
  gsap.fromTo(
    q("[data-arrival-media] > *"),
    { scale: 1.25 },
    { scale: 1, ease: "none", scrollTrigger: { trigger: q("[data-scene=arrival]"), start: "top bottom", end: "bottom center", scrub: true } },
  );
  ScrollTrigger.batch(qa("[data-card], [data-promise], [data-panel] [data-reveal]"), {
    start: "top 88%",
    once: true,
    onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power2.out" }),
  });

  return () => {};
}
