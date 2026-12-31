import * as THREE from "three";
import { QR_ROWS } from "./qr.ts";

export type MakeCanvas = (width: number, height: number) => HTMLCanvasElement;
type Draw = (c: CanvasRenderingContext2D, w: number, h: number) => void;

const INK = "#1d1a2b";
let font = "sans-serif";
const PX = 260; // texture pixels per scene unit

const matte = (color: string, roughness = 0.6) => new THREE.MeshStandardMaterial({ color, roughness });

function mesh(geometry: THREE.BufferGeometry, material: THREE.Material) {
  return new THREE.Mesh(geometry, material);
}

function text(c: CanvasRenderingContext2D, value: string, x: number, y: number, size: number, color = INK, weight = 400) {
  c.font = `${weight} ${size}px ${font}`;
  c.fillStyle = color;
  c.fillText(value, x, y);
}

/** Rounded rectangle centred on the origin; `cut` slices the top-right corner off. */
function outline(w: number, h: number, r: number, cut = 0) {
  const x = w / 2;
  const y = h / 2;
  const s = new THREE.Shape();
  s.moveTo(-x + r, -y);
  s.lineTo(x - r, -y);
  s.quadraticCurveTo(x, -y, x, -y + r);
  if (cut) {
    s.lineTo(x, y - cut);
    s.lineTo(x - cut, y);
  } else {
    s.lineTo(x, y - r);
    s.quadraticCurveTo(x, y, x - r, y);
  }
  s.lineTo(-x + r, y);
  s.quadraticCurveTo(-x, y, -x, y - r);
  s.lineTo(-x, -y + r);
  s.quadraticCurveTo(-x, -y, -x + r, -y);
  return s;
}

/** A thin slab with a drawing on its front face. */
function card(make: MakeCanvas, w: number, h: number, draw: Draw, o: { r?: number; cut?: number; side?: string } = {}) {
  const shape = outline(w, h, o.r ?? 0.12, o.cut);
  const group = new THREE.Group();
  const body = new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 10 });
  group.add(mesh(body, matte(o.side ?? "#fff6e3")));

  const canvas = make(Math.round(w * PX), Math.round(h * PX));
  draw(canvas.getContext("2d")!, canvas.width, canvas.height);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const face = new THREE.ShapeGeometry(shape, 10);
  const p = face.attributes.position;
  const uv = face.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  const front = mesh(face, new THREE.MeshStandardMaterial({ map, roughness: 0.55 }));
  front.position.z = 0.066;
  group.add(front);
  return group;
}

function place(o: THREE.Object3D, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) {
  o.position.set(x, y, z);
  o.rotation.set(rx, ry, rz);
  return o;
}

/** A sheet of paper with a folded corner and a coloured file label. */
function page(make: MakeCanvas, label: string, color: string) {
  const p = card(make, 1.75, 2.35, (c, w, h) => {
    c.fillStyle = "#ffffff";
    c.fillRect(0, 0, w, h);
    c.fillStyle = color;
    c.fillRect(0, 70, 230, 88);
    c.textAlign = "left";
    text(c, label, 28, 133, 54, "#ffffff", 800);
    c.fillStyle = "#cfd6df";
    [0.8, 0.72, 0.8, 0.55, 0.8, 0.66, 0.4].forEach((n, i) => c.fillRect(36, 215 + i * 46, (w - 72) * n, 16));
  }, { r: 0.06, cut: 0.42, side: "#e9edf2" });
  const fold = new THREE.Shape();
  fold.moveTo(0, 0);
  fold.lineTo(0.42, 0);
  fold.lineTo(0, 0.42);
  p.add(place(mesh(new THREE.ExtrudeGeometry(fold, { depth: 0.02, bevelEnabled: false }), matte(color)), 0.455, 0.755, 0.07));
  return p;
}

function qrCode(make: MakeCanvas) {
  const qr = card(make, 1.3, 1.3, (c, w, h) => {
    c.fillStyle = "#ffffff";
    c.fillRect(0, 0, w, h);
    c.fillStyle = INK;
    const n = QR_ROWS.length + 8;
    const u = w / n;
    QR_ROWS.forEach((row, y) => [...row].forEach((bit, x) => {
      if (bit === "1") c.fillRect(Math.floor((x + 4) * u), Math.floor((y + 4) * u), Math.ceil(u), Math.ceil(u));
    }));
  }, { r: 0.12, side: "#ffd54a" });
  const back = mesh(new THREE.ExtrudeGeometry(outline(1.46, 1.46, 0.18), { depth: 0.3, bevelSize: 0.03, bevelThickness: 0.03 }), matte("#ffc531"));
  qr.add(place(back, 0, 0, -0.32));
  return qr;
}

/** A photo of a flower whose right half has lost its background. */
function photo(make: MakeCanvas) {
  return card(make, 2.3, 2.6, (c, w, h) => {
    const m = 40;
    const cell = 40;
    c.fillStyle = "#ffffff";
    c.fillRect(0, 0, w, h);
    c.save();
    c.beginPath();
    c.rect(m, m, w - 2 * m, h - 2 * m);
    c.clip();
    c.fillStyle = "#dfe4ea";
    for (let y = 0; y * cell < h; y++) {
      for (let x = y % 2; x * cell < w; x += 2) c.fillRect(m + x * cell, m + y * cell, cell, cell);
    }
    c.fillStyle = "#8fd0ee";
    c.fillRect(m, m, w / 2 - m, h);
    c.fillStyle = "#4fa36a";
    c.fillRect(m, h * 0.72, w / 2 - m, h);
    const [x, y] = [w / 2, h * 0.42];
    c.fillStyle = "#1f7a45";
    c.fillRect(x - 11, y, 22, h);
    c.fillStyle = "#ff7a59";
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      c.beginPath();
      c.arc(x + Math.cos(a) * 92, y + Math.sin(a) * 92, 50, 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = "#ffd54a";
    c.beginPath();
    c.arc(x, y, 62, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }, { r: 0.06, side: "#e9edf2" });
}

/** What Office Tools works with, from left to right. Each is about 3 units tall, so its top meets the string. */
export function buildProducts(make: MakeCanvas, fontFamily: string) {
  font = fontFamily;
  const items: [THREE.Group, number, number][] = [
    [page(make, "PDF", "#e5322d"), 1.35, 0.06],
    [page(make, "DOCX", "#1f5fd0"), 1.35, -0.05],
    [qrCode(make), 2.1, 0.04],
    [photo(make), 1.22, -0.05],
  ];
  return items.map(([item, size, tilt]) => {
    item.scale.setScalar(size);
    item.rotation.z = tilt;
    const g = new THREE.Group();
    g.add(item);
    return g;
  });
}
