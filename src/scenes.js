// The five scenes, drawn in SVG on a 1200x600 canvas.
// Scenes are cropped to fit the stage ("slice"), so key content stays
// inside roughly x 80-1120, y 60-540.

import { kant, nietzsche, judge, juror, FOREPERSON } from './characters.js';

const W = 1200;
const H = 600;

const P = {
  wood: '#8B5A3C',
  woodMid: '#A86B45',
  woodLight: '#C98A5E',
  woodDark: '#6B4330',
  woodDeep: '#4E3122',
  cream: '#EFE6D8',
  creamDark: '#E3D6C2',
  slate: '#4A5568',
  brass: '#C9A227',
  brassDark: '#9C7C12',
};

const wrap = (body, defs, label) =>
  `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"` +
  ` role="img" aria-label="${label}" font-family="Georgia, 'Times New Roman', serif">` +
  `<defs>${defs}</defs>${body}</svg>`;

const vignette = id =>
  `<radialGradient id="${id}" cx="50%" cy="45%" r="75%">` +
  `<stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity="0.45"/></radialGradient>`;

const glow = (id, color, opacity) =>
  `<radialGradient id="${id}"><stop offset="0%" stop-color="${color}" stop-opacity="${opacity}"/>` +
  `<stop offset="100%" stop-color="${color}" stop-opacity="0"/></radialGradient>`;

// Small deterministic RNG so bookshelves etc. look the same every render.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Kant placed so his local rail line (y=284) lands on `railY`.
function placeKant(cx, railY, scale, k) {
  const t = `translate(${cx - 150 * scale} ${railY - 284 * scale}) scale(${scale})`;
  return { back: `<g transform="${t}">${k.back}</g>`, front: `<g transform="${t}">${k.front}</g>` };
}

// ---------- Seal: scales in a laurel ring ----------

function seal(cx, cy, r) {
  const leaves = [];
  for (let i = 0; i < 9; i++) {
    for (const side of [-1, 1]) {
      const a = (90 + side * (28 + i * 15)) * Math.PI / 180; // from the bottom, up each side
      const x = Math.cos(a) * (r - 13);
      const y = Math.sin(a) * (r - 13);
      const rot = (Math.atan2(y, x) * 180 / Math.PI) + 90 + side * 25;
      leaves.push(`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="8" ry="3.6" transform="rotate(${rot.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="#7E8F52"/>`);
    }
  }
  const pan = x => `<path d="M${x - 10} 4 L${x} -18 L${x + 10} 4" fill="none" stroke="${P.brassDark}" stroke-width="1.6"/>` +
    `<path d="M${x - 12} 4 Q${x} 14 ${x + 12} 4 Z" fill="${P.brassDark}"/>`;
  return `<g transform="translate(${cx} ${cy})">` +
    `<circle r="${r}" fill="#F7F1E5" stroke="${P.brass}" stroke-width="5"/>` +
    `<circle r="${r - 6}" fill="none" stroke="${P.brass}" stroke-width="1.2"/>` +
    leaves.join('') +
    `<path d="M-6 ${r - 10} L0 ${r - 16} L6 ${r - 10} Z" fill="${P.brass}"/>` +
    `<path d="M0 -26 V22 M-24 -18 H24" stroke="${P.brassDark}" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cy="-28" r="3.5" fill="${P.brassDark}"/>` +
    `<rect x="-12" y="20" width="24" height="5" rx="2" fill="${P.brassDark}"/>` +
    pan(-24) + pan(24) +
    `</g>`;
}

function sconce(x, y) {
  return `<circle cx="${x}" cy="${y - 20}" r="90" fill="url(#c-glow)"/>` +
    `<ellipse cx="${x}" cy="${y}" rx="9" ry="16" fill="${P.brass}"/>` +
    `<path d="M${x} ${y} q0 -14 0 -22" stroke="${P.brassDark}" stroke-width="3"/>` +
    `<path d="M${x - 12} ${y - 44} L${x + 12} ${y - 44} L${x + 8} ${y - 22} L${x - 8} ${y - 22} Z" fill="#FFF4D6"/>`;
}

function jurorRow(xs, y, scale, seedBase, facing = 3) {
  return xs.map((x, i) =>
    `<g transform="translate(${x} ${y}) scale(${scale})">${juror(seedBase + i, { facing })}</g>`).join('');
}

// ---------- 1. Courtroom, wide shot (from the gallery) ----------

function court(ctx) {
  const defs =
    `<linearGradient id="c-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3ECE1"/><stop offset="1" stop-color="#E4D7C3"/></linearGradient>` +
    glow('c-glow', '#FFE2A0', 0.55) + vignette('c-vig');

  const pilaster = x =>
    `<rect x="${x}" y="48" width="50" height="252" fill="${P.creamDark}"/>` +
    `<path d="M${x + 13} 66 V286 M${x + 25} 66 V286 M${x + 37} 66 V286" stroke="#D3C3A8" stroke-width="2"/>` +
    `<rect x="${x - 6}" y="46" width="62" height="16" fill="#D8C8AE"/>` +
    `<rect x="${x - 6}" y="286" width="62" height="14" fill="#D8C8AE"/>`;

  const panels = [];
  for (let x = 16; x < W; x += 120) {
    panels.push(`<rect x="${x}" y="322" width="96" height="104" rx="3" fill="#9C6241" stroke="${P.wood}" stroke-width="3"/>`);
  }

  const k = placeKant(318, 336, 0.42, kant(ctx.kant));

  // spectators' heads in the pew in front of us
  const r = rng(7);
  const heads = [70, 190, 300, 420, 770, 880, 1010, 1130].map((x, i) => {
    const hair = ['#2B1E16', '#5A3A22', '#8A8580', '#1A1A1A', '#7A4A2E'][i % 5];
    const dx = (r() - 0.5) * 20;
    return `<path d="M${x + dx - 44} 600 Q${x + dx - 44} 548 ${x + dx} 546 Q${x + dx + 44} 548 ${x + dx + 44} 600 Z" fill="${['#4A5568', '#6B4E71', '#3C4A63', '#5C6B4A'][i % 4]}"/>` +
      `<ellipse cx="${x + dx}" cy="${520 + r() * 8}" rx="24" ry="28" fill="${hair}"/>`;
  }).join('');

  const balusters = [];
  for (let x = 8; x < W; x += 26) {
    if (x > 540 && x < 660) continue;
    balusters.push(`<rect x="${x}" y="474" width="9" height="42" rx="3" fill="${P.wood}"/>`);
  }

  const body =
    `<rect width="${W}" height="${H}" fill="url(#c-wall)"/>` +
    `<rect y="30" width="${W}" height="14" fill="#DCCDB5"/><rect y="44" width="${W}" height="4" fill="#C9B79A"/>` +
    [100, 320, 830, 1050].map(pilaster).join('') +
    seal(600, 82, 42) +
    `<text x="600" y="146" text-anchor="middle" font-size="19" letter-spacing="8" fill="#8B6A1E">SAPERE AUDE</text>` +
    sconce(215, 180) + sconce(985, 180) +
    // wainscot
    `<rect y="300" width="${W}" height="${H - 300}" fill="${P.woodMid}"/>` +
    `<rect y="296" width="${W}" height="10" fill="${P.wood}"/>` +
    panels.join('') +
    // judge behind the bench
    `<g transform="translate(525 136) scale(0.5)">${judge()}</g>` +
    // bench
    `<rect x="420" y="252" width="360" height="190" fill="${P.wood}"/>` +
    `<rect x="408" y="244" width="384" height="14" rx="3" fill="${P.woodDark}"/>` +
    [440, 552, 664].map(x => `<rect x="${x}" y="280" width="96" height="130" rx="3" fill="#9A6342" stroke="#7A4B30" stroke-width="3"/>`).join('') +
    `<circle cx="600" cy="345" r="16" fill="none" stroke="${P.brass}" stroke-width="3"/>` +
    // witness stand + Kant
    k.back +
    `<rect x="252" y="336" width="132" height="110" fill="${P.wood}"/>` +
    `<rect x="244" y="328" width="148" height="12" rx="3" fill="${P.woodDark}"/>` +
    `<rect x="266" y="354" width="104" height="72" rx="3" fill="#9A6342" stroke="#7A4B30" stroke-width="2"/>` +
    k.front +
    // jury box
    jurorRow([846, 888, 930, 972, 1014, 1056], 312, 0.62, 1) +
    jurorRow([866, 910, 954, 998, 1042], 334, 0.66, 20) +
    `<rect x="820" y="350" width="262" height="96" fill="${P.wood}"/>` +
    `<rect x="812" y="342" width="278" height="12" rx="3" fill="${P.woodDark}"/>` +
    // clerk's table
    `<rect x="470" y="434" width="260" height="60" fill="${P.woodMid}"/>` +
    `<rect x="462" y="428" width="276" height="10" rx="3" fill="${P.woodDark}"/>` +
    // floor
    `<rect y="446" width="${W}" height="154" fill="${P.woodLight}"/>` +
    `<path d="M0 470 H1200 M0 500 H1200 M0 534 H1200 M0 574 H1200" stroke="#B87C52" stroke-width="2"/>` +
    // the bar
    `<rect y="468" width="540" height="8" fill="${P.woodDark}"/><rect x="660" y="468" width="540" height="8" fill="${P.woodDark}"/>` +
    balusters.join('') +
    `<rect y="514" width="540" height="6" fill="${P.woodDark}"/><rect x="660" y="514" width="540" height="6" fill="${P.woodDark}"/>` +
    // gallery pews in the foreground
    `<rect y="548" width="520" height="52" fill="${P.woodDark}"/><rect x="680" y="548" width="520" height="52" fill="${P.woodDark}"/>` +
    heads +
    `<rect y="560" width="520" height="40" fill="${P.woodDeep}"/><rect x="680" y="560" width="520" height="40" fill="${P.woodDeep}"/>` +
    `<rect y="556" width="520" height="8" rx="3" fill="#5E3C2A"/><rect x="680" y="556" width="520" height="8" rx="3" fill="#5E3C2A"/>` +
    `<rect width="${W}" height="${H}" fill="url(#c-vig)"/>`;

  return wrap(body, defs, 'The Court of Reason, seen from the gallery');
}

// ---------- 2. Witness stand, close-up ----------

function stand(ctx) {
  const defs =
    `<filter id="s-blur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="7"/></filter>` +
    glow('s-glow', '#FFE2A0', 0.6) + vignette('s-vig');

  const k = placeKant(600, 500, 1.6, kant(ctx.kant));

  const bg =
    `<g filter="url(#s-blur)">` +
    `<rect x="-20" y="-20" width="${W + 40}" height="${H + 40}" fill="#B97A50"/>` +
    [-60, 180, 420, 660, 900, 1140].map(x =>
      `<rect x="${x}" y="70" width="180" height="380" rx="6" fill="${P.woodMid}" stroke="${P.wood}" stroke-width="8"/>`).join('') +
    `<rect x="-20" y="-20" width="${W + 40}" height="60" fill="${P.creamDark}"/>` +
    `<circle cx="170" cy="40" r="70" fill="#F2E8D5" stroke="${P.brass}" stroke-width="12"/>` +
    `<circle cx="1030" cy="150" r="150" fill="url(#s-glow)"/>` +
    `<ellipse cx="1030" cy="170" rx="14" ry="26" fill="${P.brass}"/>` +
    `</g>`;

  const rail =
    `<rect y="500" width="${W}" height="100" fill="${P.wood}"/>` +
    [40, 450, 860].map(x => `<rect x="${x}" y="522" width="300" height="70" rx="4" fill="#7A4B30" opacity="0.7"/>`).join('') +
    `<rect y="488" width="${W}" height="20" rx="4" fill="${P.woodDark}"/>` +
    `<rect y="490" width="${W}" height="3" fill="${P.wood}" opacity="0.7"/>` +
    `<rect x="538" y="540" width="124" height="28" rx="3" fill="${P.brass}"/>` +
    `<text x="600" y="559" text-anchor="middle" font-size="14" letter-spacing="3" fill="#4A3A10">WITNESS</text>`;

  const body = bg +
    `<rect width="${W}" height="${H}" fill="#000" opacity="0.08"/>` +
    k.back + rail + k.front +
    `<rect width="${W}" height="${H}" fill="url(#s-vig)"/>`;

  return wrap(body, defs, 'Kant on the witness stand, close up');
}

// ---------- 3. Nietzsche's chambers ----------

function chambers(ctx) {
  const defs =
    `<linearGradient id="ch-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3D3730"/><stop offset="1" stop-color="#2A2521"/></linearGradient>` +
    `<linearGradient id="ch-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6F86A8"/><stop offset="0.55" stop-color="#E9B98A"/><stop offset="1" stop-color="#F3D3A2"/></linearGradient>` +
    glow('ch-glow', '#FFD68C', 0.5) + vignette('ch-vig');

  const shelf = (x0, x1, seed) => {
    const r = rng(seed);
    const colors = ['#7A3B2E', '#3E5A4A', '#5A4A6E', '#8A6A3A', '#4A5568', '#6B4330', '#7D6B4F', '#2F4858'];
    let s = `<rect x="${x0 - 16}" y="20" width="${x1 - x0 + 32}" height="440" fill="#4A3426"/>`;
    for (const y of [120, 220, 320, 420]) {
      let x = x0;
      while (x < x1 - 12) {
        const w = 10 + Math.floor(r() * 14);
        const h = 58 + Math.floor(r() * 30);
        if (x + w > x1) break;
        s += `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${colors[Math.floor(r() * colors.length)]}"/>`;
        if (r() > 0.6) s += `<rect x="${x}" y="${y - h + 10}" width="${w}" height="3" fill="${P.brass}" opacity="0.6"/>`;
        x += w + 2;
        if (r() > 0.9) x += 18;
      }
      s += `<rect x="${x0 - 16}" y="${y}" width="${x1 - x0 + 32}" height="10" fill="#5A4030"/>`;
    }
    return s;
  };

  const n = nietzsche({ expression: ctx.nietzsche });
  const nt = 'translate(420 96) scale(1.2)';

  const body =
    `<rect width="${W}" height="${H}" fill="url(#ch-wall)"/>` +
    shelf(36, 314, 3) + shelf(886, 1164, 11) +
    // window onto the mountains (Sils Maria)
    `<rect x="440" y="40" width="320" height="300" fill="#4A3426"/>` +
    `<rect x="456" y="56" width="288" height="268" fill="url(#ch-sky)"/>` +
    `<path d="M456 250 L520 170 L560 205 L620 132 L680 200 L720 162 L744 186 V324 H456 Z" fill="#8E9BB5"/>` +
    `<path d="M620 132 L603 152 L612 150 L620 158 L628 150 L637 152 Z M520 170 L509 184 L520 181 L530 183 Z M720 162 L710 174 L720 172 L728 174 Z" fill="#F7F4EE"/>` +
    `<path d="M456 274 L500 236 L540 258 L600 218 L660 262 L710 238 L744 256 V324 H456 Z" fill="#5F6E8A"/>` +
    `<rect x="456" y="292" width="288" height="32" fill="#7F9DB8"/>` +
    `<path d="M480 302 h60 M590 310 h80 M520 316 h40" stroke="#fff" stroke-width="2" opacity="0.4"/>` +
    `<rect x="596" y="56" width="8" height="268" fill="#4A3426"/><rect x="456" y="186" width="288" height="8" fill="#4A3426"/>` +
    `<rect x="430" y="330" width="340" height="14" fill="#5A3E2C"/>` +
    // lamplight on the wall
    `<circle cx="300" cy="400" r="320" fill="url(#ch-glow)"/>` +
    `<g transform="${nt}">${n.back}</g>` +
    // desk
    `<path d="M110 440 H1090 L1150 600 H50 Z" fill="#5A3A26"/>` +
    `<rect x="110" y="436" width="980" height="8" fill="#6E4A32"/>` +
    `<g transform="${nt}">${n.front}</g>` +
    // papers, inkwell and quill, books
    `<g transform="rotate(-8 520 500)"><rect x="470" y="476" width="110" height="76" fill="#F4ECDC"/>` +
    `<path d="M482 494 h80 M482 506 h70 M482 518 h84 M482 530 h60" stroke="#B9AE98" stroke-width="2"/></g>` +
    `<rect x="606" y="488" width="96" height="66" fill="#EDE3CF" transform="rotate(5 654 520)"/>` +
    `<ellipse cx="790" cy="492" rx="22" ry="9" fill="#1E1A1A"/><rect x="772" y="470" width="36" height="22" rx="4" fill="#2A2424"/>` +
    `<path d="M796 470 Q820 420 850 388 Q836 430 806 468 Z" fill="#F4F0E6"/>` +
    `<rect x="900" y="452" width="120" height="20" fill="#7A3B2E"/><rect x="908" y="434" width="104" height="18" fill="#3E5A4A"/><rect x="896" y="472" width="128" height="16" fill="#5A4A6E"/>` +
    // banker's lamp
    `<circle cx="300" cy="420" r="120" fill="url(#ch-glow)"/>` +
    `<ellipse cx="300" cy="470" rx="46" ry="12" fill="${P.brassDark}"/>` +
    `<rect x="296" y="380" width="8" height="90" fill="${P.brass}"/>` +
    `<path d="M240 384 L360 384 L338 346 L262 346 Z" fill="#3F6B4E"/>` +
    `<path d="M262 346 L338 346 L342 354 L258 354 Z" fill="#5E8C6C"/>` +
    `<ellipse cx="300" cy="386" rx="58" ry="5" fill="#FFE9B0"/>` +
    `<rect width="${W}" height="${H}" fill="#140F0A" opacity="0.18"/>` +
    `<rect width="${W}" height="${H}" fill="url(#ch-vig)"/>`;

  return wrap(body, defs, 'Nietzsche’s study at dusk, mountains through the window');
}

// ---------- 4. Evidence screen (backdrop for the easel) ----------

function evidence() {
  const defs =
    `<linearGradient id="e-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF2CC" stop-opacity="0.18"/><stop offset="1" stop-color="#FFF2CC" stop-opacity="0.04"/></linearGradient>` +
    glow('e-pool', '#FFE8B8', 0.35) + vignette('e-vig');

  const curtain = (x0, dir) => {
    let s = `<rect x="${x0}" y="0" width="190" height="${H}" fill="#6E2A2A"/>`;
    for (let i = 0; i < 6; i++) {
      const x = x0 + 14 + i * 30;
      s += `<path d="M${x} 0 Q${x + 8 * dir} 300 ${x} ${H}" stroke="#5A2020" stroke-width="10" fill="none"/>`;
    }
    return s;
  };

  const body =
    `<rect width="${W}" height="${H}" fill="#2E3440"/>` +
    [260, 400, 540, 680, 820, 960].map(x => `<rect x="${x}" y="0" width="2" height="520" fill="#3A4150"/>`).join('') +
    `<path d="M520 0 H680 L960 600 H240 Z" fill="url(#e-beam)"/>` +
    `<rect y="520" width="${W}" height="80" fill="#3A2E28"/>` +
    `<ellipse cx="600" cy="560" rx="380" ry="46" fill="url(#e-pool)"/>` +
    // easel legs (the board itself is drawn by the page on top)
    `<path d="M600 90 L452 600 M600 90 L748 600" stroke="${P.woodDark}" stroke-width="16" stroke-linecap="round"/>` +
    `<path d="M600 90 V600" stroke="${P.woodDeep}" stroke-width="12"/>` +
    curtain(0, 1) + curtain(1010, -1) +
    `<rect width="${W}" height="44" fill="#5A2020"/>` +
    Array.from({ length: 20 }, (_, i) => `<circle cx="${30 + i * 60}" cy="44" r="30" fill="#5A2020"/>`).join('') +
    `<rect width="${W}" height="${H}" fill="url(#e-vig)"/>`;

  return wrap(body, defs, 'The evidence easel under a spotlight');
}

// ---------- 5. Jury box, from the side ----------

function jury(ctx) {
  const defs =
    `<linearGradient id="j-wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F6EFE3"/><stop offset="1" stop-color="#E2D4BF"/></linearGradient>` +
    `<linearGradient id="j-beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF8E1" stop-opacity="0.5"/><stop offset="1" stop-color="#FFF8E1" stop-opacity="0"/></linearGradient>` +
    vignette('j-vig');

  const back = [360, 480, 780, 900, 1020, 1140];
  const front = [320, 470, 780, 930, 1080];

  const body =
    `<rect width="${W}" height="${H}" fill="url(#j-wall)"/>` +
    // tall window with light falling across the box
    `<rect x="60" y="40" width="170" height="290" fill="#5A3E2C"/>` +
    `<rect x="72" y="52" width="146" height="266" fill="#DCE6EC"/>` +
    `<rect x="141" y="52" width="8" height="266" fill="#5A3E2C"/><rect x="72" y="176" width="146" height="8" fill="#5A3E2C"/>` +
    `<path d="M72 52 L218 52 L760 600 L72 600 Z" fill="url(#j-beam)"/>` +
    `<rect y="300" width="${W}" height="300" fill="${P.woodMid}"/>` +
    `<rect y="296" width="${W}" height="8" fill="${P.wood}"/>` +
    // back row (raised)
    jurorRow(back, 236, 1.5, 1, -4) +
    `<rect x="280" y="292" width="920" height="80" fill="${P.wood}"/>` +
    `<rect x="272" y="286" width="936" height="12" rx="3" fill="${P.woodDark}"/>` +
    // front row, foreperson standing
    jurorRow(front, 372, 1.7, 20, -4) +
    `<g transform="translate(625 226) scale(1.9)">${juror(FOREPERSON.seed, FOREPERSON.opts)}</g>` +
    `<rect x="240" y="430" width="960" height="170" fill="${P.wood}"/>` +
    `<rect x="230" y="422" width="980" height="14" rx="3" fill="${P.woodDark}"/>` +
    [270, 500, 730, 960].map(x => `<rect x="${x}" y="456" width="200" height="120" rx="4" fill="#9A6342" stroke="#7A4B30" stroke-width="3"/>`).join('') +
    `<rect width="${W}" height="${H}" fill="url(#j-vig)"/>`;

  return wrap(body, defs, 'The jury box; the foreperson stands holding a folded paper');
}

// ---------- registry ----------

const builders = { court, stand, chambers, evidence, jury };

export function hasScene(id) {
  return id in builders;
}

/**
 * ctx = { kant: { expression, level, wig }, nietzsche: 'intense' | ... }
 */
export function sceneSvg(id, ctx) {
  return (builders[id] ?? court)(ctx);
}
