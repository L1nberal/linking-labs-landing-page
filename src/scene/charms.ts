import * as THREE from "three";
import { buildProducts, type MakeCanvas } from "./products.ts";

/** Scene units are 100 CSS pixels, with y = 0 at the top edge of the canvas. */
const UNIT = 100;
const ROPE = 44;
const SEGMENTS = 120;
const SIDES = 7;
const GRAVITY = 12;
/** Position along the rope and string length of each charm, from left to right. */
const HANG = [
  { at: 0.17, drop: 0.6 },
  { at: 0.4, drop: 0.24 },
  { at: 0.62, drop: 0.4 },
  { at: 0.84, drop: 0.5 },
];

type Point = { x: number; y: number; px: number; py: number; w: number };
const point = (x: number, y: number, w = 1): Point => ({ x, y, px: x, py: y, w });

/** A tube along points in the plane, rewritten in place every frame. */
class Cord {
  mesh: THREE.Mesh;
  private position: THREE.BufferAttribute;
  private normal: THREE.BufferAttribute;
  private curve: THREE.CatmullRomCurve3;
  private segments: number;

  constructor(count: number, segments: number, material: THREE.Material) {
    this.segments = segments;
    this.curve = new THREE.CatmullRomCurve3(Array.from({ length: count }, () => new THREE.Vector3()));
    const size = (segments + 1) * SIDES * 3;
    this.position = new THREE.BufferAttribute(new Float32Array(size), 3).setUsage(THREE.DynamicDrawUsage);
    this.normal = new THREE.BufferAttribute(new Float32Array(size), 3).setUsage(THREE.DynamicDrawUsage);
    const index: number[] = [];
    for (let i = 0; i < segments; i++) {
      for (let j = 0; j < SIDES; j++) {
        const a = i * SIDES + j;
        const b = i * SIDES + ((j + 1) % SIDES);
        index.push(a, a + SIDES, b, b, a + SIDES, b + SIDES);
      }
    }
    const geometry = new THREE.BufferGeometry().setIndex(index);
    geometry.setAttribute("position", this.position);
    geometry.setAttribute("normal", this.normal);
    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.frustumCulled = false;
  }

  update(points: { x: number; y: number }[], z: number, radius: number) {
    points.forEach((p, i) => this.curve.points[i].set(p.x, p.y, z));
    const p = new THREE.Vector3();
    const t = new THREE.Vector3();
    for (let i = 0; i <= this.segments; i++) {
      this.curve.getPoint(i / this.segments, p);
      this.curve.getTangent(i / this.segments, t);
      for (let j = 0; j < SIDES; j++) {
        const a = (j / SIDES) * Math.PI * 2;
        const [c, s] = [Math.cos(a), Math.sin(a)];
        const k = i * SIDES + j;
        // The cord stays in one plane, so its side vector is the tangent turned by 90 degrees.
        this.normal.setXYZ(k, t.y * c, -t.x * c, s);
        this.position.setXYZ(k, p.x + t.y * c * radius, p.y - t.x * c * radius, z + s * radius);
      }
    }
    this.position.needsUpdate = this.normal.needsUpdate = true;
  }
}

/** Four small charms, one per kind of file, hanging from a red cord that swings. */
export function createCharms(make: MakeCanvas, fontFamily = "sans-serif") {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(0, 1, 0, -1, -20, 20);
  scene.add(new THREE.HemisphereLight("#ffffff", "#d8d4d0", 2.1));
  const sun = new THREE.DirectionalLight("#ffffff", 1.9);
  sun.position.set(-3, 5, 8);
  scene.add(sun);

  const red = new THREE.MeshStandardMaterial({ color: "#d3202c", roughness: 0.8 });
  const rope = new Cord(ROPE, SEGMENTS, red);
  const strings = HANG.map(() => new Cord(2, 1, red));
  const charms = buildProducts(make, fontFamily).map((product) => {
    // The pivot is where the string is tied, just above the product.
    const pivot = new THREE.Group();
    product.position.y = -1.65;
    pivot.add(product);
    return pivot;
  });
  scene.add(rope.mesh, ...strings.map((s) => s.mesh), ...charms);

  let width = 0;
  let scale = 0.3;
  let link = 0;
  let nodes: Point[] = [];
  let ends: Point[] = [];
  const tie = HANG.map((h) => Math.round(h.at * (ROPE - 1)));
  let held = -1;
  const hand = { x: 0, y: 0 };

  function keep(a: Point, b: Point, length: number, slack = false) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const d = Math.hypot(dx, dy) || 1e-6;
    if (slack && d < length) return;
    const k = (d - length) / d / (a.w + b.w || 1);
    a.x += dx * k * a.w;
    a.y += dy * k * a.w;
    b.x -= dx * k * b.w;
    b.y -= dy * k * b.w;
  }

  /** One fixed physics step. `wind` is a sideways acceleration. */
  function step(dt: number, wind: number) {
    for (const p of [...nodes, ...ends]) {
      if (!p.w) continue;
      const vx = (p.x - p.px) * 0.985;
      const vy = (p.y - p.py) * 0.985;
      p.px = p.x;
      p.py = p.y;
      p.x += vx + wind * dt * dt;
      p.y += vy - GRAVITY * dt * dt;
    }
    for (let n = 0; n < 36; n++) {
      if (held >= 0) {
        ends[held].x = hand.x;
        ends[held].y = hand.y;
      }
      for (let i = 1; i < nodes.length; i++) keep(nodes[i - 1], nodes[i], link);
      ends.forEach((e, i) => keep(nodes[tie[i]], e, HANG[i].drop, true));
    }
  }

  function resize(cssWidth: number, cssHeight: number) {
    camera.right = cssWidth / UNIT;
    camera.bottom = -cssHeight / UNIT;
    camera.updateProjectionMatrix();
    // About 105px wide on a desktop, 68px on a phone.
    scale = THREE.MathUtils.clamp(cssWidth / 1100, 0.62, 1) * 0.3;
    if (Math.abs(width - camera.right) < 0.01) return;
    width = camera.right;
    const left = -0.3;
    const span = width + 0.6;
    const top = -0.15;
    link = (span * (width < 7 ? 1.012 : 1.004)) / (ROPE - 1);
    nodes = Array.from({ length: ROPE }, (_, i) => {
      const t = i / (ROPE - 1);
      return point(left + span * t, top - Math.sin(t * Math.PI) * 0.5);
    });
    nodes[0].w = nodes[ROPE - 1].w = 0;
    // Charms are heavier than the cord, so they pull it into a sag.
    ends = HANG.map((h, i) => point(nodes[tie[i]].x, nodes[tie[i]].y - h.drop, 0.12));
    for (let i = 0; i < 600; i++) step(1 / 90, 0);
    for (const p of [...nodes, ...ends]) {
      p.px = p.x;
      p.py = p.y;
    }
  }

  function draw(time: number) {
    rope.update(nodes, -1, 0.028);
    ends.forEach((e, i) => {
      const top = nodes[tie[i]];
      strings[i].update([top, e], -0.9, 0.016);
      const charm = charms[i];
      charm.position.set(e.x, e.y, 0);
      charm.scale.setScalar(scale);
      charm.rotation.z = THREE.MathUtils.clamp((e.x - top.x) * 1.1, -0.7, 0.7);
      charm.rotation.y = Math.sin(time * 0.6 + i * 1.9) * 0.28;
    });
  }

  /** Index of the charm under a canvas position, or -1. */
  function pick(cssX: number, cssY: number) {
    const [x, y] = [cssX / UNIT, -cssY / UNIT];
    return ends.findIndex((e) => Math.hypot(x - e.x, y - (e.y - 1.65 * scale)) < 2.3 * scale);
  }

  /** Moves the held charm; its body follows the pointer. */
  function drag(index: number, cssX = 0, cssY = 0) {
    held = index;
    hand.x = cssX / UNIT;
    hand.y = -cssY / UNIT + 1.65 * scale;
  }

  function push(x: number, y: number) {
    for (const e of ends) {
      e.px -= x;
      e.py -= y;
    }
  }

  function dispose() {
    scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      o.geometry.dispose();
      const material = o.material as THREE.MeshStandardMaterial;
      material.map?.dispose();
      material.dispose();
    });
  }

  return { scene, camera, resize, step, draw, pick, drag, push, dispose };
}
