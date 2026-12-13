// Game loop and state machine. All text comes from data/script.json.

import * as ui from './ui.js';
import { clamp, bandFor, tierFor, pickLines } from './scoring.js';
import { exhibitSvg, hasArt } from './exhibits.js';
import { sceneSvg, hasScene } from './scenes.js';
import { portrait, KANT_EXPRESSIONS, NIETZSCHE_EXPRESSIONS } from './characters.js';
import * as audio from './audio.js';

const SFX = ['gavel', 'thunk', 'murmur', 'rustle', 'tick'];

const SCRIPT_URL = 'data/script.json';

const state = {
  name: '',
  meter: 0,
  transcript: [], // { label, question, tag, note }
};

let script = null;
let nodes = {};

// ---------- Checkpoints (survive a refresh) ----------
// Saved at the start of every node in sessionStorage: it stays on this
// computer, survives a refresh and is cleared when the tab closes.
// Resuming replays that node from its start, with the meter as it was then.

const SAVE_KEY = 'cross-examination-checkpoint';
let lastPlace = '';

function saveCheckpoint(id) {
  try {
    sessionStorage.setItem(SAVE_KEY, JSON.stringify({
      node: id,
      name: state.name,
      meter: state.meter,
      transcript: state.transcript,
      kantShownLevel: view.kantShownLevel,
      place: lastPlace,
    }));
  } catch { /* storage unavailable: just no resume */ }
}

function loadCheckpoint() {
  try {
    const s = JSON.parse(sessionStorage.getItem(SAVE_KEY));
    return s && nodes[s.node] ? s : null; // ignore saves from an older script
  } catch {
    return null;
  }
}

function clearCheckpoint() {
  try { sessionStorage.removeItem(SAVE_KEY); } catch { /* ignore */ }
}

// ---------- Loading & validation ----------

async function loadScript() {
  const res = await fetch(SCRIPT_URL, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Could not load ${SCRIPT_URL} (HTTP ${res.status}).`);
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch (err) {
    throw new Error(`${SCRIPT_URL} is not valid JSON: ${err.message}`);
  }
}

/** Returns a list of human-readable problems; empty if the script is sound. */
function validate(s) {
  const problems = [];
  const ids = new Set();
  for (const n of s.nodes ?? []) {
    if (!n.id) { problems.push('A node is missing its "id".'); continue; }
    if (ids.has(n.id)) problems.push(`Duplicate node id "${n.id}".`);
    ids.add(n.id);
  }
  const checkNext = (from, target) => {
    if (target && !ids.has(target)) problems.push(`"${from}" points to missing node "${target}".`);
  };
  if (s.meta?.start && !ids.has(s.meta.start)) problems.push(`meta.start "${s.meta.start}" does not exist.`);

  for (const n of s.nodes ?? []) {
    const type = nodeType(n);
    if (!hasScene(n.scene)) problems.push(`"${n.id}" uses unknown scene "${n.scene}" (use court, stand, chambers, evidence or jury).`);
    if (n.expression && !KANT_EXPRESSIONS.includes(n.expression)) {
      problems.push(`"${n.id}": unknown Kant expression "${n.expression}" (use ${KANT_EXPRESSIONS.join(', ')}).`);
    }
    for (const line of allLines(n)) {
      if (typeof line !== 'object' || line === null) continue;
      const list = line.speaker === 'nietzsche' ? NIETZSCHE_EXPRESSIONS : KANT_EXPRESSIONS;
      if (line.expression && !list.includes(line.expression)) {
        problems.push(`"${n.id}": unknown expression "${line.expression}" for ${line.speaker ?? 'this speaker'} (use ${list.join(', ')}).`);
      }
      if (line.sfx && !SFX.includes(line.sfx)) problems.push(`"${n.id}": unknown sfx "${line.sfx}" (use ${SFX.join(', ')}).`);
    }
    const allChoicesRoute = n.choices?.length && n.choices.every(c => c.next || c.followUp);
    if (type !== 'verdict' && !n.next && !allChoicesRoute) {
      problems.push(`"${n.id}" has no "next".`);
    }
    checkNext(n.id, n.next);
    if (type === 'choice') {
      const checkChoices = (choices, where) => {
        if (!choices?.length) problems.push(`${where} has an empty "choices" list.`);
        (choices ?? []).forEach((c, i) => {
          const at = `${where} choice ${i + 1}`;
          if (!['motive', 'logic', 'neutral'].includes(c.tag)) problems.push(`${at}: tag must be motive, logic or neutral.`);
          if (typeof c.delta !== 'number') problems.push(`${at}: "delta" must be a number.`);
          checkNext(at, c.next);
          if (c.followUp) checkChoices(c.followUp.choices, `${at} follow-up`);
        });
      };
      checkChoices(n.choices, `"${n.id}"`);
    }
    if (type === 'slip') {
      const slips = (n.testimony ?? []).join(' ').match(/\{\{.*?\}\}/g) ?? [];
      if (!n.testimony?.length) problems.push(`"${n.id}" has no "testimony".`);
      if (slips.length !== 1) problems.push(`"${n.id}": mark exactly one slip with {{double braces}} (found ${slips.length}).`);
    }
    if (n.show && !s.exhibits?.[n.show]) problems.push(`"${n.id}" shows unknown exhibit "${n.show}".`);
    if (type === 'evidence') {
      for (const ex of n.exhibits ?? []) {
        if (!s.exhibits?.[ex]) problems.push(`"${n.id}" offers unknown exhibit "${ex}".`);
      }
      if (!(n.exhibits ?? []).includes(n.correct)) {
        problems.push(`"${n.id}": correct exhibit "${n.correct}" is not among its exhibits.`);
      }
    }
  }
  for (const [id, ex] of Object.entries(s.exhibits ?? {})) {
    if (!hasArt(ex.art ?? id)) problems.push(`Exhibit "${id}" has no artwork yet (a placeholder is drawn).`);
  }
  for (const t of s.meta?.tiers ?? []) {
    if (!Array.isArray(s.verdicts?.[t.id])) problems.push(`verdicts has no lines for tier "${t.id}".`);
  }
  if (!s.meta?.tiers?.length) problems.push('meta.tiers is empty.');
  return problems;
}

/** Every choice in a list, including nested follow-ups. */
function allChoices(choices = []) {
  return choices.flatMap(c => [c, ...allChoices(c.followUp?.choices)]);
}

/** Every line object in a node, including replies and evidence reactions. */
function allLines(n) {
  const flat = v => (!v ? [] : Array.isArray(v) ? v : typeof v === 'object' ? Object.values(v).flat() : [v]);
  return [
    ...flat(n.lines),
    ...allChoices(n.choices).flatMap(c => [...flat(c.reply), ...flat(c.followUp?.lines)]),
    ...['onCorrect', 'onWrong', 'onFail'].flatMap(k => flat(n[k]?.lines)),
  ];
}

function nodeType(n) {
  return n.type ?? (n.choices ? 'choice' : 'dialogue');
}


// ---------- Helpers ----------

const interp = text => String(text).replaceAll('{name}', state.name);
const wait = ms => new Promise(r => setTimeout(r, ms));

const currentBand = () => bandFor(state.meter, script.meta.bands);

function speakerName(id) {
  if (id === 'counsel') return state.name;
  return script.meta.speakers?.[id] ?? id ?? '';
}

function record(entry) {
  state.transcript.push(entry);
}

function exhibitView(id) {
  const ex = script.exhibits[id];
  return {
    title: ex.title,
    caption: interp(ex.caption ?? ''),
    svg: exhibitSvg(ex.art ?? id, ex.title),
  };
}

// ---------- What is on screen ----------

const view = {
  scene: null,
  kantExpr: null,         // scripted expression, or null = follow the meter
  nietzscheExpr: 'intense',
  kantShownLevel: 0,      // highest threshold Kant has visibly reacted to
  wigSlipUntil: 0,        // while the wig-slip animation plays
};

// Kant's face when the script doesn't set one, by threshold level.
const KANT_BY_LEVEL = ['smug', 'irritated', 'indignant', 'furious'];

function kantLevel() {
  const thresholds = script.meta.kantThresholds ?? [25, 50, 75];
  return thresholds.filter(t => state.meter >= t).length;
}

function kantExpression() {
  return view.kantExpr ?? KANT_BY_LEVEL[kantLevel()];
}

function sceneCtx() {
  const level = kantLevel();
  const wig = level >= 3 ? (performance.now() < view.wigSlipUntil ? 'slipping' : 'slipped') : 'on';
  return {
    kant: { expression: kantExpression(), level, wig },
    nietzsche: view.nietzscheExpr,
  };
}

function portraitFor(speaker, nietzscheExpr = view.nietzscheExpr) {
  return portrait(speaker, {
    kantExpression: kantExpression(),
    kantLevel: kantLevel(),
    nietzscheExpression: nietzscheExpr,
  });
}

async function enterScene(node) {
  view.kantExpr = node.expression ?? null;
  view.nietzscheExpr = 'intense';
  view.scene = node.scene;
  const react = pendingReaction(node.scene);
  await ui.setScene(node.scene, sceneSvg(node.scene, sceneCtx()));
  if (node.show) {
    ui.showExhibit(exhibitView(node.show));
    audio.play('thunk');
  }
  if (react) playReaction();
}

/** Change scene mid-node (keeps the scripted expression). */
async function switchScene(sceneId) {
  view.scene = sceneId;
  const react = pendingReaction(sceneId);
  await ui.setScene(sceneId, sceneSvg(sceneId, sceneCtx()));
  if (react) playReaction();
}

function redraw() {
  ui.redrawScene(sceneSvg(view.scene, sceneCtx()));
}

/**
 * The first time Kant is on screen (close-up) at a new threshold level, he
 * jolts, the gallery murmurs, and at the top level his wig slides off.
 * Call before drawing the scene (so the wig starts in place), then call
 * playReaction() once it is drawn.
 */
function pendingReaction(sceneId) {
  if (sceneId !== 'stand') return false;
  const level = kantLevel();
  if (level <= view.kantShownLevel) return false;
  if (level >= 3 && view.kantShownLevel < 3) view.wigSlipUntil = performance.now() + 1700;
  view.kantShownLevel = level;
  return true;
}

function playReaction() {
  ui.kantJolt();
  audio.play('murmur');
}

function applyDelta(delta) {
  if (!delta) return;
  const before = state.meter;
  state.meter = clamp(state.meter + delta);
  ui.setMeter(state.meter, state.meter - before);
  if (pendingReaction(view.scene)) {
    redraw();
    playReaction();
  } else if (delta >= 12) {
    audio.play('murmur');
  }
}

// ---------- Speaking ----------

/** Speak a list of lines. Each line is a string or { speaker, text, expression, sfx }. */
async function sayAll(lines, defaultSpeaker, band = currentBand()) {
  for (const line of pickLines(lines, band)) {
    const isObj = typeof line === 'object' && line !== null;
    const speaker = isObj ? line.speaker ?? defaultSpeaker : defaultSpeaker;
    const text = isObj ? line.text : line;
    if (isObj && line.highlight === 'meter') ui.pulseMeter();
    if (isObj && line.aside) { // a whisper from Nietzsche, outside a question round
      await aside(text, line.expression ?? 'intense');
      continue;
    }
    if (isObj && line.expression) {
      if (speaker === 'nietzsche') view.nietzscheExpr = line.expression;
      else view.kantExpr = line.expression;
    }
    redraw();
    if (isObj && line.sfx) audio.play(line.sfx);
    else if (speaker === 'kant' && kantExpression() === 'smug') audio.play('tick');
    await ui.say({ speaker, name: speakerName(speaker), text: interp(text), portrait: portraitFor(speaker) });
  }
}

async function aside(text, expression = 'intense') {
  if (!text) return;
  await ui.say({
    speaker: 'nietzsche',
    name: speakerName('nietzsche'),
    text: interp(text),
    aside: true,
    portrait: portraitFor('nietzsche', expression),
  });
}

const reactionFor = tag => ({ motive: 'pleased', logic: 'groan' })[tag] ?? 'intense';

// ---------- Node players ----------

async function playDialogue(node) {
  // A node can set its own "bands" (e.g. a meter check early on, when scores are still small).
  const band = node.bands ? bandFor(state.meter, node.bands) : currentBand();
  await sayAll(node.lines, node.speaker, band);
  return node.next;
}

async function playChoice(node) {
  await sayAll(node.lines, node.speaker);
  return askChoices(node, node, 0);
}

/**
 * One set of questions. A choice may carry a `followUp` ({ lines, prompt,
 * choices }): after Kant's reply, those questions are asked next, and so on.
 * A choice with no follow-up ends the round.
 */
/** A copy of `list` in random order (Fisher–Yates). */
function shuffled(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

async function askChoices(node, set, depth) {
  // Shown in a fresh random order each time, so the best answer isn't always number 1.
  const shown = shuffled(set.choices);
  const idx = await ui.choose(
    shown.map(c => ({ text: interp(c.text) })),
    { prompt: interp(set.prompt ?? (depth ? 'Follow up.' : node.prompt ?? '')) },
  );
  const choice = shown[idx];

  // Reply variant is chosen from the meter *before* this question lands,
  // so it reflects how well the player has been probing so far.
  const band = currentBand();
  view.kantExpr = choice.expression ?? null;
  view.nietzscheExpr = reactionFor(choice.tag);
  applyDelta(choice.delta);
  const label = node.label ?? node.id;
  record({
    label: depth ? `${label} (follow-up)` : label,
    question: interp(choice.text),
    tag: choice.tag,
    note: choice.review ? interp(choice.review) : '',
  });
  await sayAll(choice.reply, node.replySpeaker ?? node.speaker, band);
  await aside(choice.aside, reactionFor(choice.tag));

  if (choice.followUp) {
    await sayAll(choice.followUp.lines, node.replySpeaker ?? node.speaker);
    const next = await askChoices(node, choice.followUp, depth + 1);
    return choice.next ?? next;
  }
  return choice.next ?? node.next;
}

// ---------- Spot the slip ----------

/**
 * Split testimony into clickable clauses. The slip is marked {{like this}};
 * everything else is split at commas, semicolons, colons and dashes.
 */
function parseTestimony(statements) {
  let slipIndex = -1;
  let count = 0;
  const parsed = statements.map(raw => {
    const clauses = [];
    for (const part of interp(raw).split(/(\{\{.*?\}\})/)) {
      if (!part) continue;
      if (part.startsWith('{{')) {
        slipIndex = count;
        clauses.push({ text: part.slice(2, -2).trim() });
        count++;
        continue;
      }
      let rest = part;
      // punctuation straight after the slip stays attached to it, outside the clickable text
      const lead = rest.match(/^\s*[,.;:!?\u2014\u2013]+/);
      if (lead && clauses.length) {
        clauses.push({ text: lead[0].trim(), punct: true });
        rest = rest.slice(lead[0].length);
      }
      for (const piece of rest.split(/(?<=[,;:\u2014\u2013])\s+/)) {
        const t = piece.trim();
        if (!t) continue;
        clauses.push({ text: t });
        count++;
      }
    }
    return clauses;
  });
  return { parsed, slipIndex };
}

async function playSlip(node) {
  await sayAll(node.lines, node.speaker);
  const { parsed, slipIndex } = parseTestimony(node.testimony ?? []);
  // punctuation-only fragments are shown but not clickable: fold them into the clause before
  const statements = parsed.map(cl => cl.reduce((acc, c) => {
    if (c.punct && acc.length) acc[acc.length - 1] = { text: acc[acc.length - 1].text + c.text, slip: acc[acc.length - 1].slip };
    else acc.push(c);
    return acc;
  }, []));
  const slipText = statements.flat()[slipIndex]?.text ?? '';
  const stamps = { correct: 'SLIP!', wrong: 'NO', ...script.meta.slipStamps };
  const maxTries = 1 + (node.retries ?? 1);

  ui.showTestimony(statements, {
    title: interp(node.title ?? 'Testimony of the witness'),
    prompt: interp(node.prompt ?? 'Click the phrase where the man shows through the rule.'),
  });
  audio.play('rustle');

  let found = false;
  for (let attempt = 1; attempt <= maxTries && !found; attempt++) {
    const i = await ui.pickClause();
    const band = currentBand();
    if (i === slipIndex) {
      found = true;
      ui.markClause(i, 'right');
      ui.lockTestimony();
      ui.testimonyStamp(true, stamps.correct);
      audio.play('gavel');
      await wait(1100);
      ui.hideTestimony();
      view.kantExpr = null;
      applyDelta(attempt === 1 ? node.deltaCorrect : node.deltaRetry ?? Math.round(node.deltaCorrect / 2));
      await sayAll(node.onCorrect?.lines, node.replySpeaker ?? 'kant', band);
      await aside(node.onCorrect?.aside, 'pleased');
    } else {
      ui.markClause(i, 'wrong');
      ui.testimonyStamp(false, stamps.wrong);
      applyDelta(node.deltaWrong);
      await sayAll(node.onWrong?.lines, node.replySpeaker ?? 'kant', band);
      await aside(node.onWrong?.aside, 'groan');
    }
  }

  if (!found) {
    // show where it was, so the player still learns it
    ui.lockTestimony();
    ui.markClause(slipIndex, 'reveal');
    await sayAll(node.onFail?.lines, node.replySpeaker ?? 'kant');
    await aside(node.onFail?.aside, 'groan');
    ui.hideTestimony();
  }

  record({
    label: node.label ?? node.id,
    question: `${found ? 'Spotted' : 'Missed'} the slip: \u201c${slipText}\u201d`,
    tag: found ? 'motive' : 'missed',
    note: node.review ? interp(node.review) : '',
  });
  return node.next;
}

async function playEvidence(node) {
  await sayAll(node.lines, node.speaker);
  const tried = new Set();
  const maxTries = 1 + (node.retries ?? 1);
  const stamps = { correct: 'EXPOSED', wrong: 'IRRELEVANT', ...script.meta.evidenceStamps };

  const exhibits = shuffled(node.exhibits); // same order on the retry, so cards don't jump
  for (let attempt = 1; attempt <= maxTries; attempt++) {
    // On the retry, keep the round's question after "Try once more…".
    const prompt = attempt === 1 || !node.retryPrompt
      ? node.prompt
      : `${node.retryPrompt} ${node.prompt ?? ''}`.trim();
    if (attempt > 1) await switchScene(node.scene);
    audio.play('rustle');
    const idx = await ui.pickExhibit(
      exhibits.map(id => ({ ...exhibitView(id), disabled: tried.has(id) })),
      {
        prompt: interp(prompt ?? ''),
        whisperer: { name: speakerName('nietzsche'), portrait: portraitFor('nietzsche', 'scheming') },
      },
    );
    const id = exhibits[idx];
    tried.add(id);
    const ex = script.exhibits[id];
    const correct = id === node.correct;
    const band = currentBand();

    // The chosen exhibit goes up on the easel, then the stamp lands.
    ui.showExhibit(exhibitView(id));
    audio.play('thunk');
    await wait(350);
    ui.exhibitReaction(correct, correct ? stamps.correct : stamps.wrong);
    view.kantExpr = null;
    if (correct) {
      audio.play('gavel');
      applyDelta(attempt === 1
        ? node.deltaCorrect
        : node.deltaRetry ?? Math.round(node.deltaCorrect / 2));
    } else {
      applyDelta(node.deltaWrong);
    }
    record({
      label: node.label ?? node.id,
      question: `Presented ${ex.title}`,
      tag: ex.tag ?? (correct ? 'motive' : 'logic'),
      note: ex.review ? interp(ex.review) : '',
    });
    await wait(900);

    // Cut back to the witness to see how the exhibit landed.
    await switchScene(node.reactionScene ?? 'stand');
    const outcome = correct ? node.onCorrect : node.onWrong;
    await sayAll(outcome?.lines, node.replySpeaker ?? 'kant', band);
    await aside(outcome?.aside, correct ? 'pleased' : 'groan');
    if (correct) return node.next;
  }

  await sayAll(node.onFail?.lines, node.replySpeaker ?? 'kant');
  await aside(node.onFail?.aside, 'groan');
  return node.next;
}

async function playVerdict(node) {
  audio.play('rustle');
  await sayAll(node.lines, node.speaker);
  const tier = tierFor(state.meter, script.meta.tiers);
  audio.play('gavel');
  await sayAll(script.verdicts[tier.id], node.speaker);
  clearCheckpoint(); // the trial is over: a refresh now starts fresh
  await ui.endScreen({ name: state.name, meter: state.meter, tier, transcript: state.transcript });
}

const players = {
  dialogue: playDialogue,
  choice: playChoice,
  evidence: playEvidence,
  slip: playSlip,
  verdict: async node => { await playVerdict(node); return null; },
};

// ---------- Main loop ----------

async function playthrough(resume = null) {
  state.meter = resume?.meter ?? 0;
  state.transcript = resume?.transcript ?? [];
  ui.resetHistory();
  view.kantShownLevel = resume?.kantShownLevel ?? 0;
  view.wigSlipUntil = 0;
  view.kantExpr = null;
  lastPlace = resume?.place ?? '';
  ui.setMeter(state.meter);
  ui.showHud(true);

  let id = resume?.node ?? script.meta.start ?? script.nodes[0].id;
  while (id) {
    const node = nodes[id];
    if (!node) { ui.fatal(`Script error: node "${id}" does not exist.`); return false; }
    const play = players[nodeType(node)];
    if (!play) { ui.fatal(`Script error: node "${id}" has unknown type "${node.type}".`); return false; }
    lastPlace = node.label ?? (lastPlace || script.meta.scenes?.[node.scene] || '');
    saveCheckpoint(id);
    await enterScene(node);
    if (node.label) {
      audio.play('gavel');
      await ui.roundCard(interp(node.label), interp(node.cardHint ?? ''));
    }
    id = await play(node);
  }
  clearCheckpoint(); // finished: Play again starts fresh
  return true;
}

async function main() {
  try {
    script = await loadScript();
  } catch (err) {
    const hint = location.protocol === 'file:'
      ? ' The game must be served over http (browsers block loading data files from file://). See README.'
      : '';
    ui.fatal(err.message + hint);
    return;
  }
  nodes = Object.fromEntries(script.nodes.map(n => [n.id, n]));
  const problems = validate(script);
  ui.showProblems(problems);
  if (problems.length) console.warn('script.json problems:', problems);
  ui.setLoadStatus('');
  ui.setManualTiers(script.meta.tiers);

  // The courtroom sits behind the title card.
  view.scene = 'court';
  await ui.setScene('court', sceneSvg('court', sceneCtx()));

  await ui.smallScreenNotice();
  const saved = loadCheckpoint();
  const choice = await ui.titleScreen(
    saved?.name ?? '',
    saved ? `${saved.place || 'where you left off'} · meter ${saved.meter}` : null,
  );
  let resume = choice.resume ? saved : null;
  state.name = resume?.name ?? choice.name;
  if (!resume) clearCheckpoint();
  // Play again keeps the name and resets everything else.
  while (await playthrough(resume)) { resume = null; }
}

main();
