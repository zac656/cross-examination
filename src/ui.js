// DOM layer: scenes, dialogue box, choices, evidence, meter, overlays,
// settings, glossary pop-ups. Every function that waits for the player
// returns a Promise.

import { settings, updateSettings, onSettingsChange, SPEED_MS } from './settings.js';
import { segment } from './glossary.js';

const $ = sel => document.querySelector(sel);

const el = {
  app: $('#app'),
  devBanner: $('#dev-banner'),
  hud: $('#hud'),
  meter: $('.meter'),
  meterFill: $('.meter-fill'),
  meterValue: $('.meter-value'),
  meterDelta: $('.meter-delta'),
  soundToggle: $('#sound-toggle'),
  settingsOpen: $('#settings-open'),
  stage: $('#stage'),
  scene: $('#scene'),
  easel: $('#easel'),
  easelArt: $('.easel-art'),
  easelCaption: $('.easel-caption'),
  stamp: $('.stamp'),
  picker: $('#exhibit-picker'),
  pickerPrompt: $('.picker-prompt'),
  picker: $('#exhibit-picker'),
  testimony: $('#testimony'),
  recordTitle: $('.record-title'),
  recordPrompt: $('.record-prompt'),
  recordBody: $('.record-body'),
  recordStamp: $('.record-stamp'),
  choices: $('#choices'),
  choicesPrompt: $('.choices-prompt'),
  choicesList: $('.choices-list'),
  dialogue: $('#dialogue'),
  portrait: $('.portrait'),
  speaker: $('.speaker'),
  text: $('.text'),
  advance: $('.advance'),
  back: $('.back'),
  roundCard: $('#round-card'),
  title: $('#title-screen'),
  titleForm: $('#title-form'),
  nameInput: $('#name-input'),
  titleSound: $('#title-sound'),
  loadStatus: $('#load-status'),
  settings: $('#settings'),
  settingsSound: $('#settings-sound'),
  settingsClose: $('#settings-close'),
  end: $('#end-screen'),
  endTier: $('.end-tier'),
  endMeter: $('.end-meter'),
  transcript: $('.transcript'),
  playAgain: $('#play-again'),
  smallScreen: $('#small-screen'),
  playAnyway: $('#play-anyway'),
  fatal: $('#fatal'),
  fatalMsg: $('.fatal-msg'),
  tooltip: $('#tooltip'),
};

const wait = ms => new Promise(r => setTimeout(r, ms));

// Exactly one of these is active at a time.
let advanceHandler = null; // dialogue: complete line, then advance
let pickHandler = null;    // choices / exhibits: index -> pick
let carouselNav = null;    // exhibit browser: step(-1 | +1)

// ---------- Settings ----------

// Until the script has loaded, submitting the title form does nothing.
el.titleForm.onsubmit = e => e.preventDefault();

onSettingsChange(s => {
  el.soundToggle.textContent = `Sound: ${s.sound ? 'on' : 'off'}`;
  el.soundToggle.setAttribute('aria-pressed', String(s.sound));
  el.titleSound.checked = s.sound;
  el.settingsSound.checked = s.sound;
  for (const r of document.querySelectorAll('input[name="speed"], input[name="title-speed"]')) {
    r.checked = r.value === s.textSpeed;
  }
});

el.soundToggle.addEventListener('click', () => updateSettings({ sound: !settings.sound }));
el.titleSound.addEventListener('change', () => updateSettings({ sound: el.titleSound.checked }));
el.settingsSound.addEventListener('change', () => updateSettings({ sound: el.settingsSound.checked }));
for (const r of document.querySelectorAll('input[name="speed"], input[name="title-speed"]')) {
  r.addEventListener('change', () => r.checked && updateSettings({ textSpeed: r.value }));
}

let focusBeforeSettings = null;

function settingsOpen() { return !el.settings.hidden || manualOpen(); }

// ---------- How to play ----------

const manualEl = document.getElementById('manual');
const manualOpenBtn = document.getElementById('manual-open');
let focusBeforeManual = null;
function manualOpen() { return !manualEl.hidden; }
function openManual() {
  if (manualOpen()) return;
  focusBeforeManual = document.activeElement;
  manualOpenBtn.classList.remove('pulse');
  manualEl.hidden = false;
  manualEl.querySelector('.card').scrollTop = 0;
  document.getElementById('manual-close').focus({ preventScroll: true });
}
function closeManual() {
  if (!manualOpen()) return;
  manualEl.hidden = true;
  focusBeforeManual?.focus?.({ preventScroll: true });
}
manualOpenBtn.addEventListener('click', e => { e.stopPropagation(); openManual(); });
document.getElementById('manual-close').addEventListener('click', closeManual);
manualEl.addEventListener('click', e => { if (e.target === manualEl) closeManual(); });

/** Fill the manual's verdict list from the script's tiers. */
export function setManualTiers(tiers) {
  const sorted = [...tiers].sort((a, b) => b.min - a.min);
  manualEl.querySelector('.manual-tiers').replaceChildren(...sorted.map((t, i) => {
    const li = document.createElement('li');
    const b = document.createElement('strong');
    b.textContent = t.name;
    const range = t.min > 0 ? `${t.min} or more` : `below ${sorted[i - 1]?.min ?? ''}`;
    li.append(b, document.createTextNode(` (${range})`));
    return li;
  }));
}

function openSettings() {
  if (settingsOpen()) return;
  focusBeforeSettings = document.activeElement;
  el.settings.hidden = false;
  el.settings.querySelector('input:checked, input')?.focus();
}

function closeSettings() {
  if (el.settings.hidden) return;
  el.settings.hidden = true;
  focusBeforeSettings?.focus?.({ preventScroll: true });
}

el.settingsOpen.addEventListener('click', openSettings);
el.settingsClose.addEventListener('click', closeSettings);

// keep Tab inside the settings dialog while it is open
el.settings.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const items = [...el.settings.querySelectorAll('input, button')];
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

// ---------- Global input ----------

el.dialogue.addEventListener('click', e => {
  if (e.target.closest('.term')) return; // clicking a term shows its definition, doesn't advance
  if (e.target.closest('.back')) return;
  advance();
});
el.stage.addEventListener('click', () => advance());
el.back.addEventListener('click', e => { e.stopPropagation(); reviewBack(); });

/** Continue: while re-reading, step forward through the history instead. */
function advance() {
  if (reviewIndex !== null) reviewForward();
  else advanceHandler?.();
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    e.preventDefault();
    if (manualOpen()) closeManual();
    else if (!el.settings.hidden) closeSettings();
    else openSettings();
    return;
  }
  if (settingsOpen()) return;
  if (e.target === el.nameInput) return;
  if (carouselNav && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
    e.preventDefault();
    carouselNav(e.key === 'ArrowLeft' ? -1 : 1);
    return;
  }
  // ← re-reads earlier lines, → steps forward again (not inside the slip record, which uses arrows)
  if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !e.target.closest?.('#testimony')) {
    if (e.key === 'ArrowLeft' && !el.dialogue.hidden) { e.preventDefault(); reviewBack(); return; }
    if (e.key === 'ArrowRight' && (reviewIndex !== null || advanceHandler)) {
      e.preventDefault();
      if (!e.repeat) advance(); // forward through re-read lines, or on to the next line
      return;
    }
  }
  if (pickHandler && /^[1-9]$/.test(e.key)) {
    exitReview();
    e.preventDefault();
    pickHandler(Number(e.key) - 1);
    return;
  }
  if ((advanceHandler || reviewIndex !== null) && (e.key === ' ' || e.key === 'Enter')) {
    // let Enter/Space work normally on other buttons (e.g. Sound, Settings, choices)
    if (e.target instanceof HTMLButtonElement && e.target !== el.advance) return;
    e.preventDefault();
    if (e.repeat) return; // holding the key shouldn't skip lines
    advance();
  }
});

// ---------- Dev banner / fatal ----------

export function showProblems(problems) {
  if (!problems.length) return;
  el.devBanner.hidden = false;
  el.devBanner.textContent =
    `script.json: ${problems.length} problem(s)\n` + problems.map(p => '• ' + p).join('\n');
}

export function fatal(message) {
  el.fatalMsg.textContent = message;
  el.fatal.hidden = false;
}

// ---------- Small-screen notice ----------

export function smallScreenNotice() {
  if (window.innerWidth >= 900) return Promise.resolve();
  el.smallScreen.hidden = false;
  el.playAnyway.focus();
  return new Promise(resolve => {
    el.playAnyway.onclick = () => { el.smallScreen.hidden = true; resolve(); };
  });
}

// ---------- Scene ----------

let currentSceneId = null;
let currentSvg = '';

/**
 * Draw a scene. Changing to a different scene fades through black;
 * redrawing the same scene (e.g. Kant's expression) swaps instantly.
 */
export async function setScene(sceneId, svg) {
  showView('none');
  if (sceneId !== currentSceneId && currentSceneId !== null) {
    el.scene.classList.add('fading');
    await wait(260);
    el.scene.innerHTML = svg;
    currentSvg = svg;
    currentSceneId = sceneId;
    void el.scene.offsetWidth;
    el.scene.classList.remove('fading');
    await wait(200);
    return;
  }
  currentSceneId = sceneId;
  if (svg !== currentSvg) {
    el.scene.innerHTML = svg;
    currentSvg = svg;
  }
}

/** Same scene, new drawing (no fade, no change to what is on top). */
export function redrawScene(svg) {
  if (svg === currentSvg) return;
  el.scene.innerHTML = svg;
  currentSvg = svg;
}

/** Kant jolts (meter crossed a threshold). */
export function kantJolt() {
  el.scene.classList.remove('jolt');
  void el.scene.offsetWidth;
  el.scene.classList.add('jolt');
  setTimeout(() => el.scene.classList.remove('jolt'), 700);
}

/** Which thing sits on top of the scene: nothing, the easel, the exhibit picker or the testimony. */
function showView(view) {
  el.easel.hidden = view !== 'easel';
  el.picker.hidden = view !== 'picker';
  el.testimony.hidden = view !== 'testimony';
}

// ---------- Spot the slip ----------

let clauseHandler = null;
let clauseButtons = [];

/**
 * Show Kant's testimony as a court record.
 * statements: [[{ text }...]...] (each statement is a list of clickable clauses).
 */
export function showTestimony(statements, { title = '', prompt = '' } = {}) {
  el.recordTitle.textContent = title;
  el.recordPrompt.textContent = prompt;
  el.recordStamp.className = 'stamp record-stamp';
  el.recordStamp.textContent = '';
  clauseButtons = [];
  el.recordBody.replaceChildren(...statements.map(clauses => {
    const p = document.createElement('p');
    clauses.forEach((c, i) => {
      if (i > 0 && !/^[,.;:!?)\u2014\u2013]/.test(c.text)) p.append(' ');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'clause';
      b.textContent = c.text;
      const index = clauseButtons.length;
      b.addEventListener('click', e => { e.stopPropagation(); clauseHandler?.(index); });
      clauseButtons.push(b);
      p.append(b);
    });
    return p;
  }));
  showView('testimony');
}

/** Resolves with the index (in reading order) of the clause the player clicks. */
export function pickClause() {
  advanceHandler = null;
  el.dialogue.classList.add('dim');
  el.dialogue.classList.remove('done');
  return new Promise(resolve => {
    clauseHandler = i => {
      if (clauseButtons[i].disabled) return;
      clauseHandler = null;
      resolve(i);
    };
    clauseButtons.find(b => !b.disabled)?.focus({ preventScroll: true });
  });
}

/** mark: 'wrong' | 'right' | 'reveal' */
export function markClause(i, mark) {
  const b = clauseButtons[i];
  if (!b) return;
  b.classList.add(mark);
  if (mark === 'wrong') b.disabled = true;
}

export function lockTestimony() {
  for (const b of clauseButtons) b.disabled = true;
}

export function testimonyStamp(correct, text) {
  el.recordStamp.textContent = text;
  el.recordStamp.className = `stamp record-stamp ${correct ? 'correct' : 'wrong'}`;
  void el.recordStamp.offsetWidth;
  el.recordStamp.classList.add('show');
  // a wrong stamp clears so it doesn't cover the text for the retry
  if (!correct) setTimeout(() => el.recordStamp.classList.remove('show'), 1100);
  el.stage.classList.remove('flash-correct', 'flash-wrong');
  void el.stage.offsetWidth;
  const cls = correct ? 'flash-correct' : 'flash-wrong';
  el.stage.classList.add(cls);
  setTimeout(() => el.stage.classList.remove(cls), 900);
}

export function hideTestimony() {
  clauseHandler = null;
  showView('none');
}

// arrow keys move between clauses
el.testimony.addEventListener('keydown', e => {
  if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(e.key)) return;
  const live = clauseButtons.filter(b => !b.disabled);
  const at = live.indexOf(document.activeElement);
  if (at < 0) return;
  e.preventDefault();
  const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
  live[(at + step + live.length) % live.length].focus();
});

// ---------- Evidence ----------

/** Put one exhibit full-frame on the easel. `svg` is markup from exhibits.js. */
export function showExhibit({ svg, caption = '' }) {
  el.easelArt.innerHTML = svg;
  el.easelCaption.textContent = caption;
  el.stamp.className = 'stamp';
  el.stamp.textContent = '';
  // restart the board's entrance animation
  const board = el.easelArt.parentElement;
  board.style.animation = 'none';
  void board.offsetWidth;
  board.style.animation = '';
  showView('easel');
}

/** Stamp + flash + shake after an exhibit is presented. */
export function exhibitReaction(correct, stampText) {
  el.stamp.textContent = stampText;
  el.stamp.className = `stamp ${correct ? 'correct' : 'wrong'}`;
  void el.stamp.offsetWidth;
  el.stamp.classList.add('show');
  const cls = [correct ? 'flash-correct' : 'flash-wrong', 'shake'];
  el.stage.classList.remove('flash-correct', 'flash-wrong', 'shake');
  void el.stage.offsetWidth;
  el.stage.classList.add(...cls);
  setTimeout(() => el.stage.classList.remove(...cls), 900);
}

/**
 * Exhibit cards: [{ title, caption, svg, disabled }].
 * Resolves with the chosen index. Number keys match the card numbers.
 */
export function pickExhibit(cards, { prompt = '', whisperer = null } = {}) {
  advanceHandler = null;
  hideChoices();
  // The round's question, whispered by Nietzsche in the dialogue box, so it can't be missed.
  el.pickerPrompt.textContent = '';
  if (whisperer && prompt) {
    el.dialogue.hidden = false;
    el.dialogue.classList.remove('dim', 'done', 'reviewing');
    el.dialogue.classList.add('aside', 'prompting');
    el.speaker.textContent = `${whisperer.name}, whispering`;
    el.portrait.innerHTML = whisperer.portrait;
    el.text.replaceChildren(...buildLine(prompt).map(p => { p.span.textContent = p.full; return p.span; }));
  } else {
    el.dialogue.hidden = true; // give the exhibit the whole screen
    el.pickerPrompt.textContent = prompt;
  }
  const q = s => el.picker.querySelector(s);
  const board = q('.car-board');
  const present = q('.car-present');
  let at = Math.max(0, cards.findIndex(c => !c.disabled));

  const show = (i, dir = 0) => {
    at = (i + cards.length) % cards.length;
    const card = cards[at];
    q('.car-art').innerHTML = card.svg;
    q('.car-title').textContent = card.title;
    q('.car-caption').textContent = card.caption ?? '';
    q('.car-count').textContent = `Exhibit ${at + 1} of ${cards.length} · ← → to browse`;
    board.classList.toggle('tried', !!card.disabled);
    present.disabled = !!card.disabled;
    board.classList.remove('from-left', 'from-right');
    if (dir) { void board.offsetWidth; board.classList.add(dir > 0 ? 'from-right' : 'from-left'); }
  };

  return new Promise(resolve => {
    const pick = i => {
      if (i < 0 || i >= cards.length || cards[i].disabled) return;
      pickHandler = null;
      carouselNav = null;
      q('.car-prev').onclick = q('.car-next').onclick = present.onclick = null;
      el.dialogue.hidden = false;
      el.dialogue.classList.remove('prompting', 'aside');
      resolve(i);
    };
    const step = d => { show(at + d, d); if (!present.disabled) present.focus({ preventScroll: true }); };
    q('.car-prev').onclick = e => { e.stopPropagation(); step(-1); };
    q('.car-next').onclick = e => { e.stopPropagation(); step(1); };
    present.onclick = e => { e.stopPropagation(); pick(at); };

    show(at);
    showView('picker');
    carouselNav = step;
    pickHandler = i => { if (i < cards.length) show(i, i > at ? 1 : -1); }; // number keys jump to an exhibit
    (present.disabled ? q('.car-next') : present).focus({ preventScroll: true });
  });
}

// ---------- Meter ----------

export function showHud(show) { el.hud.hidden = !show; }

/** Make the meter glow for a moment, e.g. when Nietzsche points at it. */
export function pulseMeter() {
  el.meter.classList.remove('pulse');
  void el.meter.offsetWidth; // restart animation
  el.meter.classList.add('pulse');
}

export function setMeter(value, delta = 0) {
  el.meterFill.style.width = `${value}%`;
  el.meterValue.textContent = String(value);
  el.meter.setAttribute('aria-valuenow', String(value));
  if (delta) {
    const d = el.meterDelta;
    d.textContent = (delta > 0 ? '+' : '') + delta;
    d.classList.remove('show', 'up', 'down');
    void d.offsetWidth; // restart animation
    d.classList.add('show', delta > 0 ? 'up' : 'down');
  }
}

// ---------- Dialogue ----------

/** Build the line as spans; glossary terms become focusable, underlined spans. */
function buildLine(text) {
  return segment(text).map(seg => {
    const span = document.createElement('span');
    if (seg.entry) {
      span.className = 'term';
      span.dataset.term = seg.entry.term;
      span.dataset.def = seg.entry.def;
      span.tabIndex = 0;
    }
    return { span, full: seg.text };
  });
}

// ---------- Round title card ----------

/**
 * Show "Round 2 / How does it feel?" over the scene for a moment.
 * "Round 2: How does it feel?" splits at the first colon into kicker + title.
 * Resolves after `ms`, or sooner on Space / Enter / click.
 */
export function roundCard(label, hint = '', ms = 2000) {
  const at = label.indexOf(':');
  const kicker = at > 0 ? label.slice(0, at).trim() : '';
  const title = at > 0 ? label.slice(at + 1).trim() : label;
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  el.roundCard.querySelector('.rc-kicker').textContent = kicker;
  el.roundCard.querySelector('.rc-title').textContent = cap(title);
  el.roundCard.querySelector('.rc-hint').textContent = hint;
  el.dialogue.classList.remove('done');
  el.roundCard.hidden = false;
  el.roundCard.classList.remove('leaving');
  return new Promise(resolve => {
    const done = () => {
      clearTimeout(timer);
      advanceHandler = null;
      el.roundCard.classList.add('leaving');
      setTimeout(() => { el.roundCard.hidden = true; resolve(); }, 250);
    };
    const timer = setTimeout(done, ms);
    advanceHandler = done;
  });
}

// ---------- Re-reading earlier lines (back arrow) ----------
// Read-only: going back never undoes a choice or changes the meter.

let termTipShown = false; // the "hover over underlined words" tip, shown once per visit
let rulesTipShown = false; // the "How to play" pointer, on the very first line
let history = [];        // every line shown this playthrough
let reviewIndex = null;  // index into history while re-reading, else null
let finishTyping = null; // completes the line currently typing out

function renderStatic(entry) {
  el.dialogue.classList.toggle('aside', entry.aside);
  el.dialogue.dataset.speaker = entry.speaker;
  el.speaker.textContent = entry.aside ? `${entry.name}, whispering` : entry.name;
  el.portrait.innerHTML = entry.portrait;
  el.text.replaceChildren(...buildLine(entry.text).map(p => { p.span.textContent = p.full; return p.span; }));
}

function updateBack() {
  el.back.disabled = (reviewIndex ?? history.length - 1) <= 0;
}

function reviewBack() {
  if (settingsOpen() || el.dialogue.hidden) return;
  const from = reviewIndex ?? history.length - 1;
  if (from <= 0) return;
  finishTyping?.();
  hideTooltip();
  reviewIndex = from - 1;
  renderStatic(history[reviewIndex]);
  el.dialogue.classList.add('reviewing');
  el.dialogue.dataset.review = `Re-reading ${reviewIndex + 1} of ${history.length} · → or click to go forward`;
  updateBack();
}

function reviewForward() {
  if (reviewIndex === null) return;
  hideTooltip();
  reviewIndex += 1;
  if (reviewIndex >= history.length - 1) { exitReview(); return; }
  renderStatic(history[reviewIndex]);
  el.dialogue.dataset.review = `Re-reading ${reviewIndex + 1} of ${history.length} · → or click to go forward`;
  updateBack();
}

/** Back to the live line, exactly as it was. */
function exitReview() {
  if (reviewIndex === null) return;
  reviewIndex = null;
  el.dialogue.classList.remove('reviewing');
  if (history.length) renderStatic(history[history.length - 1]);
  updateBack();
}

/** Forget the history (new playthrough). */
export function resetHistory() {
  history = [];
  reviewIndex = null;
  el.dialogue.classList.remove('reviewing');
  updateBack();
}

/**
 * Show one line. Resolves when the player advances past it.
 * Click / Space / Enter while typing completes the line instantly.
 * portrait: SVG markup for the small portrait (or '').
 */
export function say({ speaker = '', name = '', text = '', aside = false, portrait = '' }) {
  hideChoices();
  hideTooltip();
  reviewIndex = null;
  el.dialogue.classList.remove('reviewing');
  history.push({ speaker, name, text, aside, portrait });
  updateBack();
  el.dialogue.hidden = false;
  el.dialogue.classList.remove('dim', 'done');
  el.dialogue.classList.toggle('aside', aside);
  el.dialogue.dataset.speaker = speaker;
  el.speaker.textContent = aside ? `${name}, whispering` : name;
  el.portrait.innerHTML = portrait;

  const parts = buildLine(text);
  el.text.replaceChildren(...parts.map(p => p.span));
  // One-time tips: first the rules, then (on the first underlined word) the glossary.
  el.dialogue.classList.remove('tip');
  if (!rulesTipShown) {
    rulesTipShown = true;
    el.dialogue.dataset.tip = 'New here? Click “How to play” at the top right for the full rules.';
    el.dialogue.classList.add('tip');
    manualOpenBtn.classList.add('pulse');
  } else if (!termTipShown && parts.some(p => p.span.classList.contains('term'))) {
    termTipShown = true;
    el.dialogue.dataset.tip = 'Tip: hover over (or Tab to) words with a gold dotted underline to see what they mean.';
    el.dialogue.classList.add('tip');
  }
  const total = text.length;
  const charMs = SPEED_MS[settings.textSpeed] ?? 20;

  return new Promise(resolve => {
    let shown = 0;
    let done = false;
    let timer = null;

    const render = n => {
      let left = n;
      for (const p of parts) {
        const take = Math.max(0, Math.min(p.full.length, left));
        p.span.textContent = p.full.slice(0, take);
        left -= take;
      }
    };

    const finish = () => {
      finishTyping = null;
      clearInterval(timer);
      render(total);
      done = true;
      el.dialogue.classList.add('done');
    };

    finishTyping = finish;
    if (charMs <= 0 || !total) {
      finish();
    } else {
      render(0);
      timer = setInterval(() => {
        shown += 1;
        render(shown);
        if (shown >= total) finish();
      }, charMs);
    }

    if (!settingsOpen()) el.advance.focus({ preventScroll: true });

    advanceHandler = () => {
      if (!done) { finish(); return; }
      advanceHandler = null;
      hideTooltip();
      el.dialogue.classList.remove('tip');
      manualOpenBtn.classList.remove('pulse');
      resolve();
    };
  });
}

// ---------- Glossary tooltip ----------

function showTooltip(term) {
  el.tooltip.querySelector('.tt-term').textContent = term.dataset.term;
  el.tooltip.querySelector('.tt-def').textContent = term.dataset.def;
  el.tooltip.hidden = false;
  const app = el.app.getBoundingClientRect();
  const r = term.getBoundingClientRect();
  const tt = el.tooltip.getBoundingClientRect();
  let left = r.left - app.left + r.width / 2 - tt.width / 2;
  left = Math.max(8, Math.min(left, app.width - tt.width - 8));
  const top = r.top - app.top - tt.height - 10;
  el.tooltip.style.left = `${left}px`;
  el.tooltip.style.top = `${Math.max(8, top)}px`;
  term.setAttribute('aria-describedby', 'tooltip');
}

function hideTooltip() {
  el.tooltip.hidden = true;
}

document.addEventListener('mouseover', e => {
  const t = e.target.closest?.('.term');
  if (t) showTooltip(t);
});
document.addEventListener('mouseout', e => {
  if (e.target.closest?.('.term') && document.activeElement !== e.target) hideTooltip();
});
document.addEventListener('focusin', e => {
  if (e.target.classList?.contains('term')) showTooltip(e.target);
});
document.addEventListener('focusout', e => {
  if (e.target.classList?.contains('term')) hideTooltip();
});

// ---------- Choices ----------

/**
 * options: [{ text }]. Resolves with the chosen index.
 * Keys 1-9 pick; Tab + Enter also work.
 */
export function choose(options, { prompt = '' } = {}) {
  advanceHandler = null;
  el.dialogue.classList.add('dim');
  el.dialogue.classList.remove('done');
  el.choicesPrompt.textContent = prompt;
  el.choicesList.replaceChildren();

  return new Promise(resolve => {
    const pick = i => {
      if (i < 0 || i >= options.length) return;
      exitReview();
      pickHandler = null;
      hideChoices();
      resolve(i);
    };

    options.forEach((opt, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'choice';
      const num = document.createElement('span');
      num.className = 'num';
      num.textContent = `${i + 1}.`;
      const body = document.createElement('span');
      body.textContent = opt.text;
      b.append(num, body);
      b.addEventListener('click', e => { e.stopPropagation(); pick(i); });
      el.choicesList.append(b);
    });

    el.choices.hidden = false;
    pickHandler = pick;
    el.choicesList.querySelector('button')?.focus({ preventScroll: true });
  });
}

function hideChoices() {
  el.choices.hidden = true;
  el.choicesList.replaceChildren();
  pickHandler = null;
}

// ---------- Title screen ----------

export function setLoadStatus(text) { el.loadStatus.textContent = text; }

/** Resolves with the player's name (defaults to "Counsel"). */
/**
 * Resolves with { name, resume }. `resumeLabel` (e.g. "Round 4 · meter 47")
 * shows a Resume button for a game interrupted by a refresh.
 */
export function titleScreen(defaultName = '', resumeLabel = null) {
  el.title.hidden = false;
  el.dialogue.hidden = true;
  showHud(false);
  el.nameInput.value = defaultName;
  const box = document.querySelector('.resume-box');
  const resumeBtn = document.getElementById('resume-btn');
  const begin = document.getElementById('begin-btn');
  box.hidden = !resumeLabel;
  begin.textContent = resumeLabel ? 'New game' : 'Begin';
  if (resumeLabel) {
    resumeBtn.textContent = `Resume: ${resumeLabel}`;
    resumeBtn.focus();
  } else {
    el.nameInput.focus();
  }
  return new Promise(resolve => {
    const finish = resume => {
      const name = el.nameInput.value.trim().replace(/\s+/g, ' ') || 'Counsel';
      el.title.hidden = true;
      el.titleForm.onsubmit = e2 => e2.preventDefault();
      resumeBtn.onclick = null;
      resolve({ name, resume });
    };
    el.titleForm.onsubmit = e => { e.preventDefault(); finish(false); };
    resumeBtn.onclick = () => finish(true);
  });
}

// ---------- End screen ----------

/** Resolves when the player clicks Play again. */
export function endScreen({ name, meter, tier, transcript }) {
  advanceHandler = null;
  hideChoices();
  showView('none');
  el.endTier.textContent = tier.name;
  el.endMeter.textContent = `${name === 'Counsel' ? name : `Counsel ${name}`}: Motive Exposed ${meter} / 100.`;
  el.transcript.replaceChildren(...transcript.map(entry => {
    const li = document.createElement('li');
    const round = document.createElement('div');
    round.className = 'round';
    round.textContent = entry.label ?? '';
    const q = document.createElement('span');
    q.className = 'q';
    const tag = document.createElement('span');
    const t = entry.tag ?? 'neutral';
    tag.className = `tag ${t}`;
    tag.textContent = t.toUpperCase();
    q.append(tag, document.createTextNode(entry.question));
    li.append(round, q);
    if (entry.note) {
      const note = document.createElement('span');
      note.className = 'note';
      note.textContent = `Nietzsche: ${entry.note}`;
      li.append(note);
    }
    return li;
  }));
  el.end.hidden = false;
  el.playAgain.focus({ preventScroll: true });
  el.end.querySelector('.card').scrollTop = 0;
  return new Promise(resolve => {
    el.playAgain.onclick = () => {
      el.end.hidden = true;
      el.playAgain.onclick = null;
      resolve();
    };
  });
}
