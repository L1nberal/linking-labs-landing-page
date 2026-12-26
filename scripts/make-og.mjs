// Draws src/app/opengraph-image.png from the hero picture. Run: npm run og
import { readFileSync } from "node:fs";
import sharp from "sharp";

const source = readFileSync(new URL("../src/components/HeroArt.tsx", import.meta.url), "utf8");
const attrs = { stopColor: "stop-color", strokeWidth: "stroke-width", strokeLinecap: "stroke-linecap", strokeLinejoin: "stroke-linejoin", strokeOpacity: "stroke-opacity", textAnchor: "text-anchor", fontSize: "font-size", fontWeight: "font-weight" };
let art = source.slice(source.indexOf("<defs>"), source.lastIndexOf("</svg>"));
for (const [jsx, svg] of Object.entries(attrs)) art = art.replaceAll(`${jsx}=`, `${svg}=`);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Be Vietnam Pro, Helvetica Neue, Arial">
<rect width="1200" height="630" fill="#ffd54a"/>
<text x="70" y="270" font-size="76" font-weight="800" fill="#1d1a2b">Linking Labs</text>
<text x="70" y="335" font-size="31" fill="#1d1a2b">Ứng dụng web nhỏ</text>
<text x="70" y="378" font-size="31" fill="#1d1a2b">cho những việc có thật</text>
<svg x="560" y="45" width="640" height="540" viewBox="0 0 640 540">${art}</svg></svg>`;

await sharp(Buffer.from(svg)).png().toFile(new URL("../src/app/opengraph-image.png", import.meta.url).pathname);
