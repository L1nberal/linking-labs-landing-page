import * as THREE from "three";
import { createCharms } from "./charms";

const STEP = 1 / 90;

/** Starts the charms on a canvas. Throws when WebGL is unavailable. */
export function run(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  // next/font renames the family, so read the real name for text drawn on the charms.
  const charms = createCharms((width, height) => {
    const c = document.createElement("canvas");
    c.width = width;
    c.height = height;
    return c;
  }, getComputedStyle(document.body).fontFamily);

  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let time = 0;
  let last = 0;
  let debt = 0;
  let frame = 0;
  let visible = true;
  let held = -1;
  let scroll = scrollY;

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!calm.matches) {
      time += dt;
      // Scrolling the page makes everything bob a little.
      charms.push(0, THREE.MathUtils.clamp((scrollY - scroll) * 0.0004, -0.03, 0.03));
    }
    scroll = scrollY;
    debt += dt;
    for (; debt >= STEP; debt -= STEP) charms.step(STEP, calm.matches ? 0 : Math.sin(time * 0.8) * 0.5);
    charms.draw(time);
    renderer.render(charms.scene, charms.camera);
  }

  function play() {
    const shouldRun = visible && !document.hidden;
    if (shouldRun && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    } else if (!shouldRun && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  const listeners = new AbortController();
  const { signal } = listeners;
  const local = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };
  canvas.addEventListener("pointerdown", (e) => {
    held = charms.pick(...local(e));
    if (held < 0) return;
    canvas.setPointerCapture(e.pointerId);
    charms.drag(held, ...local(e));
  }, { signal });
  canvas.addEventListener("pointermove", (e) => {
    if (held >= 0) charms.drag(held, ...local(e));
    else canvas.style.cursor = charms.pick(...local(e)) >= 0 ? "grab" : "";
  }, { signal });
  for (const end of ["pointerup", "pointercancel"] as const) {
    canvas.addEventListener(end, () => {
      held = -1;
      charms.drag(-1);
    }, { signal });
  }
  document.addEventListener("visibilitychange", play, { signal });

  const sizes = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    charms.resize(w, h);
    play();
  });
  sizes.observe(canvas);
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (canvas.clientWidth) play();
  });
  sight.observe(canvas);

  return () => {
    if (frame) cancelAnimationFrame(frame);
    listeners.abort();
    sizes.disconnect();
    sight.disconnect();
    charms.dispose();
    renderer.dispose();
  };
}
