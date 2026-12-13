// Exhibit artwork, drawn in SVG. Every exhibit shares one 480x340 viewBox,
// so the same drawing works as a card thumbnail and full-frame on the easel.
// Captions and Nietzsche's notes live in data/script.json, not here.

const W = 480;
const H = 340;

const C = {
  paper: '#FBF6EC',
  paperEdge: '#E2D6C0',
  ink: '#2A2730',
  faint: '#7A7066',
  red: '#B23A2E',
  slate: '#4A5568',
  brass: '#C9A227',
  wood: '#8B5A3C',
  woodLight: '#C98A5E',
  cream: '#EFE6D8',
};

const svg = (body, label) =>
  `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}"` +
  ` font-family="Georgia, 'Times New Roman', serif">${body}</svg>`;

// A sheet of paper with a soft drop shadow.
const sheet = (x, y, w, h, fill = C.paper) =>
  `<rect x="${x + 5}" y="${y + 6}" width="${w}" height="${h}" rx="3" fill="#000" opacity="0.18"/>` +
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}" stroke="${C.paperEdge}" stroke-width="1.5"/>`;

const text = (x, y, s, { size = 13, fill = C.ink, anchor = 'start', weight = 'normal', style = 'normal' } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"` +
  ` font-weight="${weight}" font-style="${style}">${s}</text>`;

// ---------- Exhibit A: cost-benefit memo ----------
// Figures from the 1973 internal Ford cost-benefit analysis (the "Grush-Saunby
// report"), which rounded NHTSA's 1972 estimate of $200,725 per fatality to $200,000.
function pintoMemo() {
  const rows = (y, cells) => cells.map(([x, s, o]) => text(x, y, s, o)).join('');
  const body =
    sheet(64, 18, 356, 304) +
    text(240, 46, 'FATALITIES ASSOCIATED WITH CRASH-INDUCED', { size: 11.5, anchor: 'middle', weight: 'bold' }) +
    text(240, 61, 'FUEL LEAKAGE AND FIRES', { size: 11.5, anchor: 'middle', weight: 'bold' }) +
    `<line x1="92" y1="72" x2="388" y2="72" stroke="${C.ink}" stroke-width="1"/>` +
    text(92, 94, 'BENEFITS', { size: 12, weight: 'bold' }) +
    rows(114, [[100, 'Savings:'], [178, '180 burn deaths, 180 serious burn injuries,', { size: 12 }]]) +
    rows(130, [[178, '2,100 burned vehicles']]) +
    rows(150, [[100, 'Unit cost:'], [178, '$200,725 per death', { fill: C.red, weight: 'bold' }]]) +
    rows(172, [[178, '$67,000 per injury, $700 per vehicle']]) +
    rows(192, [[100, 'Total:'], [178, '$49.7 million', { weight: 'bold' }]]) +
    text(92, 218, 'COSTS', { size: 12, weight: 'bold' }) +
    rows(236, [[100, 'Sales:'], [178, '11 million cars, 1.5 million light trucks']]) +
    rows(252, [[100, 'Unit cost:'], [178, '$11 per vehicle']]) +
    rows(270, [[100, 'Total:'], [178, '$137 million', { weight: 'bold' }]]) +
    // the red circle around the price of a life
    `<ellipse cx="248" cy="146" rx="80" ry="13" fill="none" stroke="${C.red}" stroke-width="2.5" transform="rotate(-2 248 146)"/>` +
    text(92, 296, "Value per death: NHTSA's 1972 estimate", { size: 10.5, fill: C.faint, style: 'italic' }) +
    text(92, 311, 'Summary of a 1973 internal cost-benefit analysis', { size: 10.5, fill: C.faint, style: 'italic' });
  return svg(body, 'Cost-benefit memo valuing a human death at $200,725');
}

// ---------- Venn diagram ----------
function venn() {
  const body =
    sheet(40, 14, 400, 312, '#FFFDF7') +
    text(240, 44, 'FIG. 1', { size: 12, anchor: 'middle', fill: C.faint, weight: 'bold' }) +
    `<circle cx="230" cy="200" r="98" fill="${C.slate}" opacity="0.35"/>` +
    `<circle cx="250" cy="200" r="98" fill="${C.brass}" opacity="0.45"/>` +
    `<circle cx="230" cy="200" r="98" fill="none" stroke="${C.slate}" stroke-width="2"/>` +
    `<circle cx="250" cy="200" r="98" fill="none" stroke="#9C7C12" stroke-width="2"/>` +
    text(130, 66, 'What Reason', { size: 15, anchor: 'middle', weight: 'bold', fill: C.slate }) +
    text(130, 84, 'Commands', { size: 15, anchor: 'middle', weight: 'bold', fill: C.slate }) +
    text(350, 66, 'What Kant', { size: 15, anchor: 'middle', weight: 'bold', fill: '#7A5F0C' }) +
    text(350, 84, 'Prefers', { size: 15, anchor: 'middle', weight: 'bold', fill: '#7A5F0C' }) +
    // arrow pointing at the tiny sliver that isn't shared
    `<path d="M96 270 Q112 250 134 224" fill="none" stroke="${C.ink}" stroke-width="1.5"/>` +
    `<path d="M126 226 L135 222 L135 232" fill="none" stroke="${C.ink}" stroke-width="1.5"/>` +
    text(60, 288, 'difference', { size: 11, fill: C.faint, style: 'italic' }) +
    text(60, 302, '(barely)', { size: 11, fill: C.faint, style: 'italic' });
  return svg(body, 'Venn diagram: What Reason Commands and What Kant Prefers, almost identical circles');
}

// ---------- The hymn to duty ----------
// Critique of Practical Reason, Ak 5:86, in T. K. Abbott's public-domain translation.
function dutyHymn() {
  // The most telling phrases only, word for word from Abbott's translation.
  const lines = [
    ['Duty!', { size: 34, weight: 'bold', style: 'normal' }],
    ['Thou sublime and mighty name…', { size: 19 }],
    ['…requirest submission…', { size: 21, weight: 'bold', fill: C.red }],
    ['…a law before which', { size: 19 }],
    ['all inclinations are dumb…', { size: 19 }],
    ['…what origin is there', { size: 19 }],
    ['worthy of thee?', { size: 19 }],
  ];
  const ys = [88, 122, 158, 194, 218, 252, 276];
  const body =
    sheet(60, 14, 360, 312, '#F6ECD2') +
    `<rect x="76" y="30" width="328" height="268" fill="none" stroke="${C.brass}" stroke-width="2"/>` +
    `<rect x="82" y="36" width="316" height="256" fill="none" stroke="${C.brass}" stroke-width="0.8"/>` +
    // flourish
    `<path d="M200 50 q20 -12 40 0 q20 12 40 0" fill="none" stroke="${C.brass}" stroke-width="1.5"/>` +
    lines.map(([l, o], i) => text(240, ys[i], l, { anchor: 'middle', style: 'italic', ...o })).join('') +
    text(240, 318, 'Kant, Critique of Practical Reason (1788), tr. T. K. Abbott', { size: 10.5, anchor: 'middle', fill: C.faint });
  return svg(body, 'Kant’s hymn to duty: “Duty! Thou sublime and mighty name… requirest submission… a law before which all inclinations are dumb… what origin is there worthy of thee?”');
}

// ---------- Decoy: the murderer at the door ----------
function murdererDoor() {
  const body =
    `<rect x="0" y="0" width="${W}" height="${H}" fill="#E7DCCB"/>` +
    // floor
    `<rect x="0" y="282" width="${W}" height="58" fill="${C.woodLight}" opacity="0.55"/>` +
    // door frame + open door
    `<rect x="150" y="40" width="150" height="244" fill="${C.wood}"/>` +
    `<rect x="162" y="52" width="126" height="232" fill="#2B2330"/>` +
    `<path d="M162 52 L222 70 L222 300 L162 284 Z" fill="${C.woodLight}"/>` +
    `<circle cx="212" cy="184" r="4" fill="${C.brass}"/>` +
    // silhouette in the doorway
    `<circle cx="258" cy="122" r="18" fill="#111"/>` +
    `<path d="M228 284 L232 170 Q258 140 284 170 L288 284 Z" fill="#111"/>` +
    // hat brim
    `<rect x="234" y="102" width="48" height="6" rx="2" fill="#111"/>` +
    `<rect x="244" y="84" width="28" height="20" rx="3" fill="#111"/>` +
    // speech bubble
    `<path d="M318 56 h132 a10 10 0 0 1 10 10 v40 a10 10 0 0 1 -10 10 h-104 l-22 18 l6 -18 h-12 a10 10 0 0 1 -10 -10 v-40 a10 10 0 0 1 10 -10 z" fill="#fff" stroke="${C.ink}" stroke-width="1.2"/>` +
    text(384, 82, 'Where is your', { size: 14, anchor: 'middle' }) +
    text(384, 100, 'friend hiding?', { size: 14, anchor: 'middle' }) +
    text(240, 314, 'On a Supposed Right to Lie from Philanthropy (1797)', { size: 13, anchor: 'middle', style: 'italic' });
  return svg(body, 'The murderer at the door asks where your friend is hiding');
}

// ---------- Decoy: the formulas compared ----------
function formulaTable() {
  const rows = [
    ['Universal Law', 'Act only on a maxim you could', 'will as a universal law.'],
    ['Humanity', 'Treat humanity never merely as a', 'means, always also as an end.'],
    ['Autonomy', 'Act as a lawgiving member of a', 'possible kingdom of ends.'],
  ];
  const body =
    sheet(40, 22, 400, 296) +
    text(240, 54, 'THE CATEGORICAL IMPERATIVE: THREE FORMULAS', { size: 13, anchor: 'middle', weight: 'bold' }) +
    text(240, 72, 'Groundwork of the Metaphysics of Morals (1785)', { size: 11, anchor: 'middle', fill: C.faint, style: 'italic' }) +
    rows.map(([name, a, b], i) => {
      const y = 92 + i * 66;
      return `<rect x="60" y="${y}" width="360" height="58" fill="${i % 2 ? '#F3EADB' : '#FFFDF7'}" stroke="${C.paperEdge}"/>` +
        text(72, y + 34, name, { size: 13, weight: 'bold', fill: C.slate }) +
        text(184, y + 25, a, { size: 12.5 }) +
        text(184, y + 43, b, { size: 12.5 });
    }).join('') +
    // pencilled margin note, a would-be "gotcha"
    text(250, 306, 'same law? or three?', { size: 14, fill: C.red, style: 'italic' }) +
    `<path d="M236 300 Q220 296 214 286" fill="none" stroke="${C.red}" stroke-width="1.4"/>`;
  return svg(body, 'Table comparing three formulas of the categorical imperative');
}

// ---------- Fallback for an exhibit with no artwork yet ----------
function placeholder(title = 'Exhibit') {
  const safe = String(title).replace(/[<>&"]/g, '');
  const body =
    sheet(80, 30, 320, 280) +
    `<rect x="110" y="70" width="260" height="150" fill="none" stroke="${C.faint}" stroke-dasharray="6 5"/>` +
    text(240, 150, 'No artwork yet', { size: 16, anchor: 'middle', fill: C.faint }) +
    text(240, 260, safe.slice(0, 44), { size: 13, anchor: 'middle' });
  return svg(body, safe);
}

const builders = {
  pinto_memo: pintoMemo,
  venn,
  duty_hymn: dutyHymn,
  murderer_door: murdererDoor,
  formula_table: formulaTable,
};

export function hasArt(key) {
  return key in builders;
}

/** SVG markup for an exhibit. `key` is the exhibit's "art" field, or its id. */
export function exhibitSvg(key, title) {
  return (builders[key] ?? (() => placeholder(title)))();
}
