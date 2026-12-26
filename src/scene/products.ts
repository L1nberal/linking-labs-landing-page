import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { QR_ROWS } from "./qr.ts";

export type MakeCanvas = (width: number, height: number) => HTMLCanvasElement;
type Draw = (c: CanvasRenderingContext2D, w: number, h: number) => void;

const INK = "#1d1a2b";
const RED = "#c81e2b";
let font = "sans-serif";
const PX = 260; // texture pixels per scene unit

const matte = (color: string, roughness = 0.6) => new THREE.MeshStandardMaterial({ color, roughness });
const gold = () => matte("#e9b03a", 0.45);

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

/** Wedly: an invitation sliding out of its red envelope, with two linked rings. */
function wedding(make: MakeCanvas) {
  const g = new THREE.Group();
  const invite = card(make, 1.9, 2.7, (c, w, h) => {
    c.fillStyle = "#fffaf0";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = RED;
    c.lineWidth = 5;
    c.strokeRect(24, 24, w - 48, h - 48);
    c.fillStyle = RED;
    for (const [x, y] of [[24, 24], [w - 24, 24], [24, h - 24], [w - 24, h - 24]]) {
      c.save();
      c.beginPath();
      c.rect(24, 24, w - 48, h - 48);
      c.clip();
      c.beginPath();
      c.arc(x, y, 70, 0, 7);
      c.fill();
      c.restore();
    }
    c.textAlign = "center";
    text(c, "Thiệp mời cưới", w / 2, 160, 32);
    text(c, "Minh Quân", w / 2, 255, 64, "#b3141f", 800);
    text(c, "&", w / 2, 318, 46, "#b3141f");
    text(c, "Thu Hà", w / 2, 390, 64, "#b3141f", 800);
  }, { r: 0.04 });
  g.add(place(invite, 0, 0.5, 0, 0, 0, -0.04));

  g.add(place(mesh(new THREE.ExtrudeGeometry(outline(2.4, 1.75, 0.08), { depth: 0.04, bevelSize: 0.01, bevelThickness: 0.01 }), matte("#a3121d")), 0, -0.85, -0.12));
  const pocket = new THREE.Shape();
  pocket.moveTo(-1.2, -0.87);
  pocket.lineTo(1.2, -0.87);
  pocket.lineTo(1.2, 0.87);
  pocket.lineTo(0, 0.02);
  pocket.lineTo(-1.2, 0.87);
  g.add(place(mesh(new THREE.ExtrudeGeometry(pocket, { depth: 0.04, bevelSize: 0.012, bevelThickness: 0.012 }), matte("#e0242f")), 0, -0.85, 0.14));
  const seal = mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.07, 32), gold());
  g.add(place(seal, 0, -0.98, 0.23, Math.PI / 2));

  const ring = new THREE.TorusGeometry(0.42, 0.065, 20, 64);
  g.add(place(mesh(ring, gold()), 1.12, -1.35, 0.55, 0.25, 0.5, 0));
  g.add(place(mesh(ring, gold()), 1.6, -1.15, 0.5, 0.5, -0.75, 0.3));
  return g;
}

/** Polyglot: a fan of vocabulary cards in three languages. */
function flashcards(make: MakeCanvas) {
  const g = new THREE.Group();
  const word = (bg: string, fg: string, accent: string, term: string, meaning: string, line: [string, string, string]): Draw => (c, w, h) => {
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);
    c.textAlign = "left";
    text(c, term, 44, 140, 92, fg, 800);
    text(c, meaning, 46, 200, 36, fg);
    c.fillStyle = accent;
    c.fillRect(46, 238, w - 92, 5);
    let x = 46;
    line.forEach((part, i) => {
      text(c, part, x, 310, 36, i === 1 ? accent : fg, i === 1 ? 800 : 400);
      x += c.measureText(part).width;
    });
  };
  const size: [number, number] = [2.5, 1.55];
  g.add(place(card(make, ...size, word("#ff7a59", INK, "#fff6e3", "mạch", "thread", ["Giữ ", "mạch", " câu chuyện."]), { r: 0.18, side: "#e2613f" }), -0.35, 0.95, -0.55, 0.05, 0.1, 0.26));
  g.add(place(card(make, ...size, word("#ffd54a", INK, "#b3141f", "线", "sợi chỉ, đường", ["一根红", "线", "。"]), { r: 0.18, side: "#e5b521" }), 0.12, 0.05, -0.15, 0, 0.02, 0.03));
  g.add(place(card(make, ...size, word("#ffffff", INK, "#b3141f", "thread", "sợi chỉ; mạch nối", ["One ", "thread", " links us."]), { r: 0.18 }), 0.35, -0.9, 0.3, -0.05, -0.08, -0.16));
  return g;
}

/** Office Tools: a PDF turning into a Word file, beside a QR block. */
function documents(make: MakeCanvas) {
  const g = new THREE.Group();
  const sheet = (label: string, color: string): Draw => (c, w, h) => {
    c.fillStyle = "#ffffff";
    c.fillRect(0, 0, w, h);
    c.fillStyle = color;
    c.fillRect(0, 70, 230, 88);
    c.textAlign = "left";
    text(c, label, 28, 133, 54, "#ffffff", 800);
    c.fillStyle = "#cfd6df";
    [0.8, 0.72, 0.8, 0.55, 0.8, 0.66, 0.4].forEach((n, i) => c.fillRect(36, 215 + i * 46, (w - 72) * n, 16));
  };
  const page = (label: string, color: string) => {
    const p = card(make, 1.75, 2.35, sheet(label, color), { r: 0.06, cut: 0.42, side: "#e9edf2" });
    const fold = new THREE.Shape();
    fold.moveTo(0, 0);
    fold.lineTo(0.42, 0);
    fold.lineTo(0, 0.42);
    p.add(place(mesh(new THREE.ExtrudeGeometry(fold, { depth: 0.02, bevelEnabled: false }), matte(color)), 0.455, 0.755, 0.07));
    return p;
  };
  g.add(place(page("PDF", "#e5322d"), -0.75, 0.55, -0.3, 0, 0.18, 0.14));
  g.add(place(page("DOCX", "#1f5fd0"), 0.55, 0.05, 0.1, 0, -0.12, -0.1));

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
  g.add(place(qr, -0.75, -1.05, 0.75, -0.08, 0.3, 0.08));
  return g;
}

class Ellipse extends THREE.Curve<THREE.Vector3> {
  rx: number;
  ry: number;
  constructor(rx: number, ry: number) {
    super();
    this.rx = rx;
    this.ry = ry;
  }
  getPoint(t: number, target = new THREE.Vector3()) {
    const a = t * Math.PI * 2;
    return target.set(Math.cos(a) * this.rx, Math.sin(a) * this.ry, 0);
  }
}

function badmintonRacket() {
  const g = new THREE.Group();
  const [rx, ry] = [0.8, 1.02];
  g.add(mesh(new THREE.TubeGeometry(new Ellipse(rx, ry), 96, 0.06, 12, true), matte("#ff5a36")));
  const strings: THREE.BufferGeometry[] = [];
  for (let x = -0.7; x < 0.71; x += 0.1) {
    const l = 2 * ry * Math.sqrt(Math.max(0, 1 - (x / rx) ** 2));
    strings.push(new THREE.BoxGeometry(0.012, l, 0.012).translate(x, 0, 0));
  }
  for (let y = -0.9; y < 0.91; y += 0.1) {
    const l = 2 * rx * Math.sqrt(Math.max(0, 1 - (y / ry) ** 2));
    strings.push(new THREE.BoxGeometry(l, 0.012, 0.012).translate(0, y, 0));
  }
  g.add(mesh(mergeGeometries(strings), matte("#ffffff", 0.4)));
  g.add(place(mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.1, 16), new THREE.MeshStandardMaterial({ color: "#f4f4f8", metalness: 0.6, roughness: 0.3 })), 0, -1.55, 0));
  g.add(place(mesh(new THREE.CylinderGeometry(0.1, 0.115, 0.85, 8), matte(INK, 0.8)), 0, -2.45, 0));
  for (let i = 0; i < 6; i++) g.add(place(mesh(new THREE.TorusGeometry(0.112, 0.014, 8, 20), matte("#ffd54a")), 0, -2.12 - i * 0.13, 0, Math.PI / 2 + 0.25));
  return g;
}

function shuttlecock() {
  const g = new THREE.Group();
  g.add(place(mesh(new THREE.SphereGeometry(0.2, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), matte("#fffaf0")), 0, -0.02, 0, Math.PI));
  g.add(place(mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.08, 24), matte("#e0242f")), 0, 0.02, 0));
  const feather = new THREE.Shape();
  feather.moveTo(-0.025, 0);
  feather.lineTo(0.025, 0);
  feather.lineTo(0.095, 0.62);
  feather.quadraticCurveTo(0.08, 0.86, 0, 0.9);
  feather.quadraticCurveTo(-0.08, 0.86, -0.095, 0.62);
  const feathers = Array.from({ length: 16 }, (_, i) =>
    new THREE.ShapeGeometry(feather, 6).rotateY(0.25).rotateX(0.38).translate(0, 0.05, 0.16).rotateY((i / 16) * Math.PI * 2),
  );
  const white = matte("#ffffff", 0.75);
  white.side = THREE.DoubleSide;
  g.add(mesh(mergeGeometries(feathers), white));
  g.add(place(mesh(new THREE.TorusGeometry(0.31, 0.012, 6, 40), matte("#d9dde6")), 0, 0.42, 0, Math.PI / 2));
  return g;
}

/** Red rubber over wood. */
function tableTennisBat() {
  const g = new THREE.Group();
  const disc = (r: number, depth: number, material: THREE.Material) => mesh(new THREE.CylinderGeometry(r, r, depth, 56).rotateX(Math.PI / 2), material);
  g.add(disc(0.8, 0.09, matte("#d9a05b", 0.5)));
  // The rubber stops where the handle starts.
  const rubber = new THREE.Shape();
  rubber.absarc(0, 0, 0.77, Math.PI * 1.5 + 0.62, Math.PI * 3.5 - 0.62, false);
  g.add(place(mesh(new THREE.ExtrudeGeometry(rubber, { depth: 0.05, bevelEnabled: false, curveSegments: 48 }), matte("#d81f2c", 0.42)), 0, 0, 0.045));
  g.add(place(mesh(new THREE.ExtrudeGeometry(rubber, { depth: 0.05, bevelEnabled: false, curveSegments: 48 }), matte(INK, 0.42)), 0, 0, -0.095));
  g.add(place(mesh(new THREE.ExtrudeGeometry(outline(0.3, 0.95, 0.08), { depth: 0.16, bevelSize: 0.03, bevelThickness: 0.03 }), matte("#a9642a")), 0, -1.12, -0.08));
  g.add(place(mesh(new THREE.BoxGeometry(0.06, 0.8, 0.02), gold()), 0, -1.12, 0.115));
  return g;
}

function pickleballPaddle() {
  const g = new THREE.Group();
  g.add(place(mesh(new THREE.ExtrudeGeometry(outline(1.3, 1.65, 0.34), { depth: 0.1, bevelSize: 0.03, bevelThickness: 0.03, curveSegments: 16 }), matte(INK, 0.5)), 0, 0, -0.05));
  g.add(place(mesh(new THREE.ExtrudeGeometry(outline(1.18, 1.53, 0.3), { depth: 0.02, bevelEnabled: false, curveSegments: 16 }), matte("#1f7cf0")), 0, 0, 0.075));
  const stripe = new THREE.Shape();
  stripe.moveTo(-0.59, -0.22);
  stripe.lineTo(0.59, 0.3);
  stripe.lineTo(0.59, 0.52);
  stripe.lineTo(-0.59, 0);
  g.add(place(mesh(new THREE.ShapeGeometry(stripe), matte("#ffd54a", 0.4)), 0, 0, 0.115));
  g.add(place(mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.85, 12), matte("#f4f4f8", 0.7)), 0, -1.22, 0));
  g.add(place(mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.08, 16), matte(INK, 0.6)), 0, -1.66, 0));
  return g;
}

/** A yellow ball with evenly spread dark holes. */
function pickleball() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.SphereGeometry(0.34, 36, 24), matte("#d9f03a", 0.45)));
  const holes: THREE.BufferGeometry[] = [];
  const n = 36;
  const outward = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / n;
    const a = i * Math.PI * (3 - Math.sqrt(5));
    const r = Math.sqrt(1 - y * y);
    outward.set(Math.cos(a) * r, y, Math.sin(a) * r);
    turn.setFromUnitVectors(new THREE.Vector3(0, 0, 1), outward);
    holes.push(new THREE.CircleGeometry(0.045, 14).applyQuaternion(turn).translate(outward.x * 0.342, outward.y * 0.342, outward.z * 0.342));
  }
  g.add(mesh(mergeGeometries(holes), matte("#5a6b0c", 0.9)));
  return g;
}

/** EZ Sport: badminton, table tennis and pickleball together. */
function sports() {
  const g = new THREE.Group();
  const racket = badmintonRacket();
  racket.scale.setScalar(0.88);
  g.add(place(racket, 0.72, 0.85, -0.45, 0, -0.2, -0.42));
  g.add(place(pickleballPaddle(), -0.85, 0.5, 0.05, 0, 0.25, 0.32));
  g.add(place(tableTennisBat(), 0.5, -0.72, 0.6, -0.1, -0.25, -0.5));
  const shuttle = shuttlecock();
  shuttle.scale.setScalar(0.85);
  g.add(place(shuttle, -1.3, -1.35, 0.5, 0.35, 0, -0.7));
  g.add(place(pickleball(), -0.42, -1.3, 0.9));
  g.add(place(mesh(new THREE.SphereGeometry(0.17, 28, 20), matte("#ffffff")), 1.5, -1.3, 0.7));
  return g;
}

/** In page order: Wedly, Polyglot, Office Tools, EZ Sport. */
export function buildProducts(make: MakeCanvas, fontFamily: string) {
  font = fontFamily;
  return [wedding(make), flashcards(make), documents(make), sports()];
}
