// Flat-vector characters, drawn in SVG.
// Kant and Nietzsche are drawn in a local 300x360 box (head centre ~(150,120)).
// Each returns { back, front }: `back` is the figure, `front` is the hands,
// so a scene can draw a rail or desk between them.

const INK = '#2A2730';

// ---------- shared bits ----------

function eye(cx, cy, { rx = 9, ry = 7, pr = 4, px = 0, py = 0, lid = 0, skin, pupil = INK }) {
  let s = `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#FFFDF8"/>` +
    `<circle cx="${cx + px}" cy="${cy + py}" r="${pr}" fill="${pupil}"/>` +
    `<circle cx="${cx + px + pr * 0.35}" cy="${cy + py - pr * 0.4}" r="${pr * 0.3}" fill="#fff"/>`;
  if (lid > 0) {
    const top = cy - ry - 2;
    const lidY = cy - ry + lid * 2 * ry;
    s += `<path d="M${cx - rx - 2} ${top} H${cx + rx + 2} V${lidY} Q${cx} ${lidY + 3} ${cx - rx - 2} ${lidY} Z" fill="${skin}"/>` +
      `<path d="M${cx - rx} ${lidY} Q${cx} ${lidY + 3} ${cx + rx} ${lidY}" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>`;
  } else {
    s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  }
  return s;
}

const stroke = (d, w = 3.5, c = INK) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

const drop = (x, y) =>
  `<path d="M${x} ${y} q-6 10 0 14 q6 -4 0 -14z" fill="#CBEAF6" stroke="#86C1D8" stroke-width="1.5"/>`;

const cuff = (x, y) =>
  `<path d="M${x - 14} ${y} q4 -7 7 0 q4 -7 7 0 q4 -7 7 0 q4 -7 7 0 l-2 8 h-24 z" fill="#FAF7F0" stroke="#DCD5C6" stroke-width="1"/>`;

// ---------- Kant ----------

const K = {
  skin: '#F3D5BC',
  shade: '#DDB396',
  coat: '#2F5A66',
  coatDark: '#24474F',
  vest: '#D9C48C',
  brass: '#C9A227',
  wig: '#F4F1EA',
  wigShade: '#DCD5C8',
  wigLine: '#CFC7B8',
};

export const KANT_EXPRESSIONS = ['smug', 'lecturing', 'irritated', 'indignant', 'furious', 'flustered', 'cornered', 'near-confession'];

// Face parts per expression. Eyes sit at (130,118) and (170,118).
const KANT_FACE = {
  smug: {
    tilt: -3,
    eyes: { rx: 9, ry: 6.5, pr: 3.8, px: 1, py: 1, lid: 0.5 },
    brows: stroke('M116 103 Q130 99 142 103') + stroke('M158 98 Q171 86 185 95'),
    mouth: stroke('M136 166 Q153 172 167 159', 3) + stroke('M167 159 l3 -2', 2),
    pose: 'watch',
  },
  lecturing: {
    tilt: 0,
    eyes: { rx: 9, ry: 8, pr: 4.5, lid: 0.15 },
    brows: stroke('M116 98 Q129 87 143 96') + stroke('M157 96 Q171 87 184 98'),
    mouth: `<ellipse cx="151" cy="167" rx="9" ry="8" fill="#6B2F2F"/><ellipse cx="151" cy="172" rx="5" ry="3" fill="#C46A6A"/>`,
    pose: 'finger',
  },
  irritated: {
    tilt: -2,
    eyes: { rx: 9, ry: 6, pr: 3.8, lid: 0.42 },
    brows: stroke('M115 98 L142 105', 4.5) + stroke('M158 105 L185 98', 4.5),
    mouth: stroke('M137 171 Q151 164 165 170', 3) + stroke('M165 170 l4 3', 2),
    blush: 0.35,
    blushColor: '#E07A6A',
    pose: 'watch',
  },
  furious: {
    tilt: -5,
    eyes: { rx: 10, ry: 6.5, pr: 3, lid: 0.35 },
    brows: stroke('M111 91 L144 108', 6.5) + stroke('M156 108 L189 91', 6.5),
    mouth: `<path d="M131 178 Q151 154 171 178 Z" fill="#FFFDF8" stroke="#5A2B2B" stroke-width="2.5" stroke-linejoin="round"/>` +
      stroke('M135 173 H167 M142 167 V178 M151 164 V178 M160 167 V178', 1.6, '#5A2B2B'),
    blush: 0.8,
    blushColor: '#D9534A',
    redden: 0.18,
    vein: true,
    pose: 'rail',
  },
  flustered: {
    tilt: 2,
    eyes: { rx: 10, ry: 10, pr: 3 },
    brows: stroke('M116 104 Q128 100 141 93') + stroke('M159 93 Q172 100 184 104'),
    mouth: stroke('M135 169 q4 -5 8 0 q4 5 8 0 q4 -5 8 0 q4 5 8 0', 2.8),
    blush: 0.55,
    pose: 'rail',
  },
  indignant: {
    tilt: -4,
    eyes: { rx: 9, ry: 6, pr: 4, lid: 0.3 },
    brows: stroke('M114 95 L142 106', 5) + stroke('M158 106 L186 95', 5),
    mouth: `<path d="M136 175 Q151 156 166 175 Q151 169 136 175 Z" fill="#6B2F2F"/>`,
    blush: 0.7,
    blushColor: '#E06B5F',
    pose: 'rail',
  },
  cornered: {
    tilt: 3,
    eyes: { rx: 8.5, ry: 8.5, pr: 3, px: -4 },
    brows: stroke('M116 100 Q128 96 141 89') + stroke('M159 89 Q172 96 184 100'),
    mouth: `<rect x="134" y="160" width="34" height="14" rx="4" fill="#FFFDF8" stroke="#5A3B3B" stroke-width="2"/>` +
      stroke('M134 167 H168 M142 160 V174 M151 160 V174 M160 160 V174', 1.4, '#5A3B3B'),
    blush: 0.35,
    pose: 'rail',
  },
  'near-confession': {
    tilt: 6,
    eyes: { rx: 9, ry: 6.5, pr: 3.8, py: 3, lid: 0.55 },
    brows: stroke('M116 105 Q129 101 141 96') + stroke('M159 96 Q171 101 184 105'),
    mouth: stroke('M141 171 Q151 165 161 171', 3),
    pose: 'rail',
  },
};

function kantPose(pose) {
  const hand = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="9" fill="${K.skin}"/>`;
  if (pose === 'watch') {
    // holding the pocket watch up in front of his chest
    return stroke('M110 262 Q126 296 140 292', 1.8, K.brass) +
      cuff(96, 282) +
      `<ellipse cx="98" cy="276" rx="12" ry="10" fill="${K.skin}"/>` +
      `<circle cx="110" cy="258" r="15" fill="${K.brass}"/>` +
      `<circle cx="110" cy="258" r="11" fill="#FFFDF0"/>` +
      stroke('M110 258 V250 M110 258 L116 261', 1.6) +
      `<rect x="107" y="240" width="6" height="5" rx="1.5" fill="${K.brass}"/>` +
      hand(204, 286);
  }
  if (pose === 'finger') {
    // right hand raised, index finger up
    return `<path d="M224 286 L232 214 L252 214 L254 286 Z" fill="${K.coat}"/>` +
      cuff(242, 216) +
      `<ellipse cx="242" cy="200" rx="12" ry="12" fill="${K.skin}"/>` +
      `<rect x="238" y="168" width="8" height="28" rx="4" fill="${K.skin}"/>` +
      hand(98, 286);
  }
  // both hands gripping the rail
  return cuff(98, 280) + cuff(204, 280) + hand(98, 288) + hand(204, 288);
}

/**
 * Kant, upper body. level 0-3 = how exposed he is (sweat, slump, wig).
 * wig: 'on' | 'slipping' | 'slipped'.
 */
export function kant({ expression = 'smug', level = 0, wig = 'on' } = {}) {
  const f = KANT_FACE[expression] ?? KANT_FACE.smug;
  const posture = ['translate(0 -4)', '', 'translate(0 -2) rotate(1.5 150 300)', 'translate(-2 -6) rotate(2.5 150 300)'][level] ?? '';

  // the wig slides down to the left, revealing the scalp
  const slip = 'translate(-18 12) rotate(-16 150 60)';
  const wigWrap = inner => {
    if (wig === 'slipped') return `<g transform="${slip}">${inner}</g>`;
    if (wig === 'slipping') {
      return `<g>${inner}` +
        `<animateTransform attributeName="transform" type="translate" from="0 0" to="-18 12" dur="0.9s" begin="0.15s" fill="freeze" calcMode="spline" keySplines="0.4 0 0.2 1" keyTimes="0;1"/>` +
        `<animateTransform attributeName="transform" type="rotate" from="0 150 60" to="-16 150 60" dur="0.9s" begin="0.15s" fill="freeze" additive="sum" calcMode="spline" keySplines="0.4 0 0.2 1" keyTimes="0;1"/>` +
        `</g>`;
    }
    return inner;
  };

  const wigBack = wigWrap(`<ellipse cx="150" cy="112" rx="74" ry="72" fill="${K.wigShade}"/>`);
  const curl = (x, y) =>
    `<ellipse cx="${x}" cy="${y}" rx="19" ry="12.5" fill="${K.wig}" stroke="${K.wigLine}" stroke-width="1.5"/>` +
    stroke(`M${x - 8} ${y} q8 -7 14 0`, 1.5, K.wigLine);
  const wigFront = wigWrap(
    `<path d="M86 106 Q82 42 150 38 Q218 42 214 106 Q196 70 150 66 Q104 70 86 106 Z" fill="${K.wig}" stroke="${K.wigLine}" stroke-width="1.5"/>` +
    stroke('M110 56 Q130 48 150 50 M150 50 Q172 48 190 58', 1.5, K.wigLine) +
    curl(82, 114) + curl(84, 140) + curl(218, 114) + curl(216, 140),
  );

  const blush = f.blush
    ? `<ellipse cx="117" cy="142" rx="12" ry="7" fill="${f.blushColor ?? '#E58F8F'}" opacity="${f.blush}"/>` +
      `<ellipse cx="183" cy="142" rx="12" ry="7" fill="${f.blushColor ?? '#E58F8F'}" opacity="${f.blush}"/>`
    : '';

  const vein = (level >= 2 || f.vein)
    ? stroke('M168 76 q6 4 0 10 M182 76 q-6 4 0 10 M170 74 q5 6 10 0 M170 88 q5 -6 10 0', 2.6, '#C0392B')
    : '';
  const puff = (x, y, d) =>
    `<g opacity="0.9"><circle cx="${x}" cy="${y}" r="12" fill="#FFFFFF"/><circle cx="${x + d * 14}" cy="${y - 12}" r="10" fill="#FFFFFF"/><circle cx="${x + d * 4}" cy="${y - 22}" r="9" fill="#FFFFFF"/><circle cx="${x + d * 22}" cy="${y - 28}" r="7" fill="#FFFFFF"/></g>`;
  const steam = level >= 3 ? puff(78, 64, -1) + puff(222, 64, 1) : '';
  const redden = f.redden ? `<ellipse cx="150" cy="124" rx="50" ry="60" fill="#D9534A" opacity="${f.redden}"/>` : '';
  const sweat = (level >= 1 ? drop(198, 88) : '') + vein + steam;

  const head =
    `<g transform="rotate(${f.tilt} 150 170)">` +
    wigBack +
    // bald scalp, only visible once the wig slips
    `<ellipse cx="150" cy="80" rx="50" ry="36" fill="${K.skin}"/>` +
    stroke('M138 52 q4 -6 2 -10 M152 50 q3 -6 0 -11 M164 53 q4 -5 3 -9', 1.4, '#B9B2A6') +
    `<ellipse cx="150" cy="124" rx="50" ry="60" fill="${K.skin}"/>` +
    `<path d="M108 150 Q150 196 192 150 Q186 182 150 184 Q114 182 108 150 Z" fill="${K.shade}" opacity="0.45"/>` +
    redden +
    blush +
    eye(130, 118, { ...f.eyes, skin: K.skin }) +
    eye(170, 118, { ...f.eyes, skin: K.skin }) +
    f.brows +
    `<path d="M151 106 Q147 130 141 143 Q150 152 161 145 Q157 128 154 106 Z" fill="${K.shade}"/>` +
    f.mouth +
    wigFront +
    sweat +
    `</g>`;

  const body =
    `<path d="M40 360 L52 262 Q60 222 100 206 L150 198 L200 206 Q240 222 248 262 L260 360 Z" fill="${K.coat}"/>` +
    `<path d="M200 206 Q240 222 248 262 L260 360 L214 360 Z" fill="${K.coatDark}" opacity="0.5"/>` +
    `<path d="M118 206 L182 206 L176 360 L124 360 Z" fill="${K.vest}"/>` +
    [240, 262, 284, 306, 328].map(y => `<circle cx="150" cy="${y}" r="3.5" fill="${K.brass}"/>`).join('') +
    `<path d="M100 206 L128 206 L140 292 L112 252 Z" fill="${K.coatDark}"/>` +
    `<path d="M200 206 L172 206 L160 292 L188 252 Z" fill="${K.coatDark}"/>` +
    `<rect x="134" y="168" width="32" height="36" fill="${K.shade}"/>` +
    `<path d="M130 196 Q150 188 170 196 L165 214 Q150 224 135 214 Z" fill="#FAF7F0" stroke="#DCD5C6" stroke-width="1.2"/>` +
    `<ellipse cx="150" cy="222" rx="15" ry="8" fill="#FAF7F0" stroke="#DCD5C6" stroke-width="1.2"/>` +
    `<ellipse cx="150" cy="235" rx="11" ry="7" fill="#FAF7F0" stroke="#DCD5C6" stroke-width="1.2"/>`;

  return {
    back: `<g transform="${posture}">${body}${head}</g>`,
    front: `<g transform="${posture}">${kantPose(f.pose)}</g>`,
  };
}

// ---------- Nietzsche ----------

const N = {
  skin: '#EAC6A4',
  shade: '#D2A684',
  suit: '#26262E',
  suitDark: '#1A1A20',
  hair: '#3B2A20',
  stache: '#4A3123',
  stacheLight: '#6A4733',
};

export const NIETZSCHE_EXPRESSIONS = ['intense', 'pleased', 'groan', 'scheming'];

const N_FACE = {
  intense: {
    tilt: 0,
    eyes: { rx: 7.5, ry: 5.5, pr: 3.8 },
    brows: `<path d="M110 102 Q127 90 145 100 L145 107 Q127 99 110 108 Z" fill="${N.hair}"/>` +
      `<path d="M190 102 Q173 90 155 100 L155 107 Q173 99 190 108 Z" fill="${N.hair}"/>`,
    stacheLift: 0,
  },
  pleased: {
    tilt: -2,
    eyes: { rx: 7.5, ry: 5.5, pr: 3.6, lid: 0.45 },
    brows: `<path d="M110 98 Q127 88 145 96 L145 102 Q127 95 110 104 Z" fill="${N.hair}"/>` +
      `<path d="M190 98 Q173 88 155 96 L155 102 Q173 95 190 104 Z" fill="${N.hair}"/>`,
    extra: stroke('M106 116 l-6 -3 M106 121 l-7 1 M194 116 l6 -3 M194 121 l7 1', 1.6, N.shade),
    stacheLift: -4,
  },
  groan: {
    tilt: -6,
    closed: true,
    brows: `<path d="M110 106 Q126 102 144 94 L145 100 Q128 106 110 112 Z" fill="${N.hair}"/>` +
      `<path d="M190 106 Q174 102 156 94 L155 100 Q172 106 190 112 Z" fill="${N.hair}"/>` +
      stroke('M150 96 V106', 1.6, N.shade),
    stacheLift: 3,
  },
  scheming: {
    tilt: 3,
    eyes: { rx: 7.5, ry: 5, pr: 3.6, px: 3, lid: 0.3 },
    brows: `<path d="M110 104 Q127 96 145 102 L145 108 Q127 102 110 110 Z" fill="${N.hair}"/>` +
      `<path d="M190 96 Q173 82 155 96 L155 102 Q173 90 190 102 Z" fill="${N.hair}"/>`,
    stacheLift: -2,
  },
};

export function nietzsche({ expression = 'intense' } = {}) {
  const f = N_FACE[expression] ?? N_FACE.intense;
  const eyes = f.closed
    ? stroke('M120 114 Q128 120 137 114', 2.4) + stroke('M163 114 Q172 120 180 114', 2.4)
    : `<ellipse cx="128" cy="113" rx="13" ry="8" fill="${N.shade}"/><ellipse cx="172" cy="113" rx="13" ry="8" fill="${N.shade}"/>` +
      eye(128, 114, { ...f.eyes, skin: N.shade, pupil: '#1A1412' }) +
      eye(172, 114, { ...f.eyes, skin: N.shade, pupil: '#1A1412' });
  const L = f.stacheLift;

  const head =
    `<g transform="rotate(${f.tilt} 150 175)">` +
    `<ellipse cx="100" cy="126" rx="8" ry="14" fill="${N.shade}"/><ellipse cx="200" cy="126" rx="8" ry="14" fill="${N.shade}"/>` +
    `<ellipse cx="150" cy="122" rx="50" ry="60" fill="${N.skin}"/>` +
    `<path d="M98 112 Q96 62 132 52 Q156 44 182 54 Q206 64 204 112 Q200 86 186 78 Q170 70 160 74 Q140 66 122 76 Q104 86 98 112 Z" fill="${N.hair}"/>` +
    eyes +
    f.brows +
    (f.extra ?? '') +
    `<path d="M151 104 L144 146 Q151 151 159 146 Z" fill="${N.shade}"/>` +
    // the moustache
    `<path d="M150 ${150 + L / 2} Q122 ${144 + L} 104 ${160 + L} Q90 ${174 + L} 93 ${198 + L} Q104 ${180 + L} 118 ${178 + L} Q134 184 150 174 Q166 184 182 ${178 + L} Q196 ${180 + L} 207 ${198 + L} Q210 ${174 + L} 196 ${160 + L} Q178 ${144 + L} 150 ${150 + L / 2} Z" fill="${N.stache}"/>` +
    stroke(`M120 ${160 + L} q-8 8 -12 ${20} M134 ${156 + L} q-6 10 -8 20 M166 ${156 + L} q6 10 8 20 M180 ${160 + L} q8 8 12 20`, 1.4, N.stacheLight) +
    `</g>`;

  const body =
    `<path d="M36 360 L50 262 Q62 220 104 206 L150 200 L196 206 Q238 220 250 262 L264 360 Z" fill="${N.suit}"/>` +
    `<path d="M128 204 L172 204 L150 266 Z" fill="#F3F0EA"/>` +
    `<path d="M146 212 L154 212 L157 252 L150 260 L143 252 Z" fill="#3A1F24"/>` +
    `<path d="M104 206 L130 206 L146 304 L116 254 Z" fill="${N.suitDark}"/>` +
    `<path d="M196 206 L170 206 L154 304 L184 254 Z" fill="${N.suitDark}"/>` +
    `<rect x="136" y="166" width="28" height="36" fill="${N.shade}"/>` +
    `<path d="M132 198 L150 206 L168 198 L166 210 L150 214 L134 210 Z" fill="#FFFFFF"/>`;

  const hand = x => `<ellipse cx="${x}" cy="296" rx="16" ry="10" fill="${N.skin}"/>` +
    `<rect x="${x - 18}" y="282" width="36" height="10" rx="3" fill="#F3F0EA"/>`;

  return { back: body + head, front: hand(118) + hand(182) };
}

// ---------- Judge ----------
// Black robe, white bands, full-bottomed wig, half-moon spectacles. Neutral.

export function judge() {
  const skin = '#E8C3A0';
  const shade = '#D2A684';
  const wig = '#EEEAE2';
  const wigLine = '#CFC8BA';
  const lappet = x => {
    let s = `<path d="M${x - 22} 104 Q${x - 26} 160 ${x - 20} 212 Q${x} 222 ${x + 20} 212 Q${x + 24} 160 ${x + 20} 104 Z" fill="${wig}" stroke="${wigLine}" stroke-width="1.5"/>`;
    for (let y = 122; y < 212; y += 16) s += stroke(`M${x - 18} ${y} q18 8 36 0`, 1.5, wigLine);
    return s;
  };
  return (
    // robe
    `<path d="M24 360 Q30 206 150 184 Q270 206 276 360 Z" fill="#1E2230"/>` +
    `<path d="M150 186 L118 360 M150 186 L182 360" stroke="#2E3446" stroke-width="3"/>` +
    // wig lappets either side of the face
    lappet(98) + lappet(202) +
    // neck, face
    `<rect x="134" y="146" width="32" height="40" fill="${shade}"/>` +
    `<ellipse cx="150" cy="112" rx="42" ry="52" fill="${skin}"/>` +
    `<path d="M112 130 Q150 176 188 130 Q182 162 150 164 Q118 162 112 130 Z" fill="${shade}" opacity="0.45"/>` +
    // white bands at the collar
    `<path d="M128 176 Q150 190 172 176 L170 188 Q150 198 130 188 Z" fill="#FFFFFF"/>` +
    `<rect x="139" y="190" width="10" height="34" rx="1.5" fill="#FFFFFF"/><rect x="151" y="190" width="10" height="34" rx="1.5" fill="#FFFFFF"/>` +
    // wig top
    `<path d="M102 108 Q98 44 150 40 Q202 44 198 108 Q184 72 150 70 Q116 72 102 108 Z" fill="${wig}" stroke="${wigLine}" stroke-width="1.5"/>` +
    stroke('M114 66 q12 -8 24 0 M138 56 q12 -8 24 0 M162 66 q12 -8 24 0', 1.5, wigLine) +
    // calm face
    stroke('M124 98 Q133 95 142 98', 3) + stroke('M158 98 Q167 95 176 98', 3) +
    `<circle cx="133" cy="111" r="3" fill="${INK}"/><circle cx="167" cy="111" r="3" fill="${INK}"/>` +
    stroke('M126 109 Q133 106 140 109', 1.8, shade) + stroke('M160 109 Q167 106 174 109', 1.8, shade) +
    `<path d="M150 108 Q146 128 143 134 Q150 139 157 134 Q154 128 150 108 Z" fill="${shade}"/>` +
    stroke('M139 148 Q150 151 161 148', 2.6) +
    // half-moon spectacles
    `<g fill="#FFFFFF" fill-opacity="0.25" stroke="#7A6A3A" stroke-width="1.8">` +
    `<path d="M121 113 H145 Q144 125 133 125 Q122 125 121 113 Z"/><path d="M155 113 H179 Q178 125 167 125 Q156 125 155 113 Z"/></g>` +
    stroke('M145 114 Q150 111 155 114', 1.8, '#7A6A3A')
  );
}

// ---------- Jurors, foreperson, clerk ----------
// Drawn around a head centred at (0,0), head ~17 units across.

const SKINS = ['#F1CFB4', '#E0B08C', '#C68B62', '#9C6644', '#7A4A2E', '#F5D9C4'];
const CLOTHES = ['#4A5568', '#6B4E71', '#2F5A66', '#8B5A3C', '#5C6B4A', '#7A3B2E', '#3C4A63', '#A0745A'];
const HAIR = ['#2B1E16', '#5A3A22', '#B8B0A8', '#1A1A1A', '#8A5A2B', '#D9C7A0'];

export function juror(seed, { standing = false, paper = false, scarf = null, specs = false, facing = 3 } = {}) {
  const skin = SKINS[seed % SKINS.length];
  const cloth = CLOTHES[(seed * 3 + 1) % CLOTHES.length];
  const hair = HAIR[(seed * 5 + 2) % HAIR.length];
  const style = (seed * 7 + 3) % 5;
  const fx = facing;
  const bodyH = standing ? 110 : 60;

  const hairShape = [
    `<path d="M-17 -2 Q-18 -22 0 -22 Q18 -22 17 -2 Q12 -14 0 -14 Q-12 -14 -17 -2 Z" fill="${hair}"/>`,
    `<path d="M-17 0 Q-18 -22 0 -22 Q18 -22 17 0 Q12 -14 0 -14 Q-12 -14 -17 0 Z" fill="${hair}"/><circle cx="${-fx * 3}" cy="-24" r="8" fill="${hair}"/>`,
    `<path d="M-18 16 Q-22 -22 0 -22 Q22 -22 18 16 Q14 -10 0 -12 Q-14 -10 -18 16 Z" fill="${hair}"/>`,
    `<path d="M-17 2 Q-18 -8 -14 -10 L-14 2 Z M17 2 Q18 -8 14 -10 L14 2 Z" fill="${hair}"/>`,
    [-12, -4, 4, 12].map(x => `<circle cx="${x}" cy="-17" r="7" fill="${hair}"/>`).join(''),
  ][style];

  return `<path d="M-34 ${bodyH} Q-34 26 0 24 Q34 26 34 ${bodyH} Z" fill="${cloth}"/>` +
    `<rect x="-6" y="12" width="12" height="14" fill="${skin}"/>` +
    `<ellipse cx="0" cy="0" rx="16" ry="19" fill="${skin}"/>` +
    hairShape +
    `<circle cx="${-5 + fx}" cy="0" r="1.9" fill="${INK}"/><circle cx="${5 + fx}" cy="0" r="1.9" fill="${INK}"/>` +
    stroke(`M${-4 + fx} 9 H${4 + fx}`, 1.6) +
    (specs ? `<g fill="none" stroke="${INK}" stroke-width="1.2"><circle cx="${-5 + fx}" cy="0" r="4.5"/><circle cx="${5 + fx}" cy="0" r="4.5"/><path d="M${-0.5 + fx} 0 h1"/></g>` : '') +
    (scarf ? `<path d="M-14 24 Q0 34 14 24 L10 46 L4 44 L2 30 Q0 31 -2 30 Z" fill="${scarf}"/>` : '') +
    (paper
      ? `<g transform="rotate(-6 0 56)"><rect x="-16" y="44" width="32" height="22" rx="1.5" fill="#FFFDF5" stroke="#CFC6B5"/><path d="M0 44 V66" stroke="#CFC6B5"/></g>` +
        `<ellipse cx="-18" cy="58" rx="6" ry="5" fill="${skin}"/><ellipse cx="18" cy="58" rx="6" ry="5" fill="${skin}"/>`
      : '');
}

export const FOREPERSON = { seed: 4, opts: { standing: true, paper: true, scarf: '#C9A227', facing: 0 } };
export const CLERK = { seed: 2, opts: { specs: true, facing: 0 } };

// ---------- Portraits for the dialogue box ----------

const port = (viewBox, body) =>
  `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;

export function portrait(speaker, ctx = {}) {
  switch (speaker) {
    case 'kant': {
      const k = kant({ expression: ctx.kantExpression, level: ctx.kantLevel, wig: ctx.kantLevel >= 3 ? 'slipped' : 'on' });
      return port('55 25 190 190', `<rect x="0" y="0" width="300" height="360" fill="#B97A50"/>${k.back}`);
    }
    case 'nietzsche': {
      const n = nietzsche({ expression: ctx.nietzscheExpression });
      return port('60 30 180 180', `<rect x="0" y="0" width="300" height="360" fill="#3A3530"/>${n.back}`);
    }
    case 'judge':
      return port('55 25 190 190', `<rect x="0" y="0" width="300" height="360" fill="#C98A5E"/>${judge()}`);
    case 'foreperson':
      return port('-32 -32 64 64', `<rect x="-40" y="-40" width="80" height="80" fill="#E8DCC9"/>${juror(FOREPERSON.seed, FOREPERSON.opts)}`);
    case 'clerk':
      return port('-32 -32 64 64', `<rect x="-40" y="-40" width="80" height="80" fill="#E8DCC9"/>${juror(CLERK.seed, CLERK.opts)}`);
    default:
      return '';
  }
}
