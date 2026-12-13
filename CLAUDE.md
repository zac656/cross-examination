# Cross-Examination — Build Brief

Read this whole file before writing any code. It is the source of truth for the project. If something here is ambiguous, ask Zac rather than guessing.

## 1. What this is

A short browser game for an Intro to Ethics creative final project (Georgetown, Professor Wilder). Future students play it to revise one final-exam question:

> **Q6. What is Nietzsche's critique of Kant in section 187 (Beyond Good and Evil)?**
> Model answer: Nietzsche critiques Kant for proposing a universal moral law without acknowledging the personal motives behind it. The categorical imperative is not a purely objective principle but a reflection of Kant's own desire for obedience and control; his morality justifies his personal tendencies toward submission and conformity to rules, making it more a psychological reflection than an ethical truth.

Every design decision serves one goal: by the end, the player should be able to write that answer from memory.

**Title:** *Cross-Examination*
**Case:** *The People v. the Categorical Imperative*

The player is Nietzsche's junior counsel. Kant is on the stand defending his rule that human beings have dignity, not a price. The player scores by exposing **the man behind the rule** (his motives, temperament, need to obey and be obeyed), not by finding a flaw in the argument. This mirrors §187 directly: a morality is a "sign-language of the affects", so the useful question is what it reveals about the person who holds it.

## 2. Hard requirements (from the assignment)

- **Verbal element ≥ 1,000 words.** All in-game dialogue counts. Zac is writing the script himself (see §8). The engine must load it from a data file, never hard-code lines.
- **≥ 5 visually distinct scenes.** Distinct settings or framings, not one room re-tinted. See §5.
- **Easy access.** Opens from a single public URL, no install, no login. Hosted on Vercel.
- **Accurate.** Kant's answers and Nietzsche's commentary must point at what §187 actually says. No generic "Nietzsche hates morality" filler.
- **All visuals original.** Drawn in code (SVG/CSS). No stock images, no external image assets. Zac must write an image-sourcing report, so keep it simple: everything is self-made.

## 3. Tech stack

- Plain **HTML + CSS + vanilla JavaScript (ES modules)**. No framework, no build step. Vercel serves it as a static site.
- Scenes are **inline SVG**, built by JS functions so characters can change expression/pose.
- Sound: **Web Audio API**, synthesised in code (no audio files).
- No external network calls, no API keys, no analytics, no cookies.
- Target: current desktop Chrome, Safari, Firefox, Edge. **Laptop only.** Below ~900px wide, show a polite "Best played on a laptop" screen with a "Play anyway" button.

Suggested layout:

```
/index.html
/style.css
/src/main.js          game loop, state machine
/src/scenes.js        SVG scene builders
/src/characters.js    SVG character builders + expressions
/src/ui.js            dialogue box, choices, meter, evidence picker, popups
/src/audio.js         synthesised SFX
/src/glossary.js      term pop-up definitions
/data/script.json     ALL dialogue, choices, scoring, evidence (Zac's text)
/vercel.json          (only if needed)
/README.md
```

## 4. Visual style

**Reference:** a flat vector courtroom illustration. Front-on, symmetrical, judge's bench centred under a round seal, warm wood panelling, pilasters, wall sconces, gallery pews in the foreground, viewer seated in the gallery. Use it for **style only**. Do not copy it.

- Flat shapes, soft gradients, no outlines or very thin ones. Warm palette: wood browns (#8B5A3C, #A86B45, #C98A5E), cream walls (#EFE6D8), slate accents (#4A5568), brass (#C9A227).
- **Setting: a timeless "Court of Reason".** No national flags. Replace the seal with a set of scales inside a laurel ring, plus a Latin inscription ("SAPERE AUDE" over the bench works, as Kant's own motto; Nietzsche can mock it).
- Characters are simple flat-vector figures with large readable expressions:
  - **Kant:** small, upright, powdered wig, 18th-century coat, tiny pocket watch he keeps checking. Expressions: smug, lecturing, flustered, indignant, cornered, near-confession.
  - **Nietzsche:** enormous moustache, dark suit, intense eyes. Appears in chambers and as whispered asides (small portrait beside the dialogue box).
  - **Judge:** neutral, mostly a silhouette behind the bench.
  - **Jury:** twelve simple figures; the **foreperson** is distinct.
- The player is never shown. First-person perspective.
- **Comic tone.** Kant is pompous and funny. Comedy comes from the mask slipping: the pocket watch, the walk, his outrage at being asked about feelings.

## 5. Scenes (minimum five, all visually distinct)

1. **Nietzsche's chambers.** Dim study, bookshelves, a window with mountains (Sils Maria nod), desk lamp. Nietzsche across the desk.
2. **Courtroom: wide shot.** The reference composition, from the gallery. Used for the opening and the jury's return.
3. **Witness stand: close-up.** Kant fills the frame, background blurred panelling. Most of the questioning happens here. His expression changes with the meter.
4. **Evidence screen.** Exhibits shown full-frame on an easel or projection: the Pinto memo, the Venn diagram, the duty hymn, plus decoys.
5. **Jury box / verdict.** The jury from the side, foreperson standing with a folded paper.

Optional extra framings if time allows: a "flashback" vignette in a different palette (sepia Königsberg street for the daily walk), and the end-screen transcript.

## 6. Narrative structure (about 10 minutes)

The beats below are locked. Zac writes the actual lines.

| # | Scene | Beat | Purpose |
|---|-------|------|---------|
| 0 | Title | Title card, "Enter your name, counsel", settings (text speed, sound, default off) | Setup |
| 1 | Chambers | Nietzsche briefs the player on §187: moralities are a sign-language of the affects; don't ask if the rule is *true*, ask what it says about *the man*. One tutorial question with obvious motive/logic options. | Teaches the scoring rule = teaches the answer |
| 2 | Court wide → stand | Judge opens *The People v. the Categorical Imperative*. **Exhibit A: the Ford Pinto cost-benefit memo** (1973, ~$200,725 per death). Kant sworn in, states the rule: humanity has dignity, not price. | Inciting incident |
| 3 | Stand | **Round 1.** "Why this rule?" Textbook answers. Motive probe draws out his Pietist upbringing. | Rising action |
| 4 | Stand (+ optional flashback) | **Round 2.** What does holding the rule feel like? The clockwork daily walk. | Rising action |
| 5 | Evidence | **Round 3: present evidence.** Correct exhibit: Venn diagram, *What Reason Commands* vs *What Kant Prefers*, circles almost identical. Kant's composure cracks; meter jumps. | First crack |
| 6 | Stand | **Round 4.** "Who must obey this law?" "Everyone." "Who gives it?" "Reason." "Whose reason?" | Tightening |
| 7 | Evidence → stand | **Round 5 (climax): present evidence.** Correct exhibit: Kant's hymn to duty ("Duty! Thou sublime and mighty name…", *Critique of Practical Reason*): passion where pure reason should be. Kant comes closest to admitting that what deserves respect in him is that he can *obey*, and that others ought to be no different (the §187 line about Kant). | Climax |
| 8 | Court wide | **Closing statement:** player picks one of 3–4 closings. | Resolution begins |
| 9 | Jury | Jury returns. Foreperson delivers the verdict tier and, in plain words, the §187 reasoning. | Verdict = grade |
| 10 | End screen | Transcript review + Play again. | Revision |

**Logic-attack decoys** (should score nothing, and Nietzsche should mutter about them): the murderer at the door, inconsistency in the formulas, consequences of universal truth-telling, and so on. They are tempting because they are *good philosophy*; the point is that refuting the rule misses Nietzsche's critique. A refuted rule can still be believed.

## 7. Mechanics

### Questioning
- Each round: Kant speaks, then the player picks from **3–4 scripted questions**.
- Each choice is tagged `motive` or `logic` (occasionally `neutral`) and carries a score delta.
- After a choice: Kant's scripted reply, then (optionally) a **Nietzsche aside**, a one-line whisper reacting to the choice.
- Answers get progressively more revealing as the meter rises. Support **branch variants**: a reply can differ depending on the current meter band (low/mid/high), so a player who has been probing well gets a more exposed Kant.

### "Motive Exposed" meter
- 0–100, visible at the top. Fills on motive probes, small or no gain on logic, negative on wrong evidence.
- Visual feedback: Kant's expression and posture change at thresholds (≈25 / 50 / 75). Wig slips at 75. Small SFX on big gains.

### Evidence presentation (rounds 3 and 5)
- Player chooses one exhibit from 3–4 cards (thumbnail + title).
- Correct exhibit: big meter jump, a dramatic reaction, gavel SFX.
- Wrong exhibit: point penalty, Kant gloats, Nietzsche groans. The player may try once more for reduced credit.
- Exhibits are rendered in SVG on the evidence screen. Each has a short caption.

### Verdict tiers (by final meter)

| Tier | Threshold (tune later) | Meaning |
|------|-----------|---------|
| **A Confession** | ≥ 80 | Rule exposed as Kant's need to obey and be obeyed. §187 fully landed. |
| **A Half-Confession** | 55–79 | Motive caught in places; he re-masked. |
| **An Error** | 30–54 | Player mostly attacked the logic. The rule may be flawed, but nobody learned why Kant needed it. |
| **Universal Law** | < 30 | The rule stands. So does the player, obediently. |

Thresholds live in `script.json` so they can be tuned without code changes.

### Verdict scene
Foreperson announces the tier, then 2–4 sentences that state the §187 answer in plain words. Every tier's speech must contain the core answer. Lower tiers phrase it as what the counsel *should* have shown.

### End screen
- **Transcript review:** every question the player asked, tagged **MOTIVE** or **LOGIC**, with Nietzsche's one-line note on each.
- Final meter, tier name.
- **Play again** button (keeps the name, resets everything else).

## 8. Script data format

Zac is writing all dialogue himself in Google Docs (his own draft, edits, and an AI edit pass are part of the assignment). **Do not write final dialogue.** Build the engine against **clearly marked placeholder lines** (e.g. `"[PLACEHOLDER: Kant explains the rule]"`) so the game is fully playable before the script exists. Zac's text then replaces the placeholders.

Proposed `data/script.json` shape (adjust if a cleaner one emerges, but keep it human-editable):

```json
{
  "meta": { "title": "Cross-Examination", "tiers": [
    { "id": "confession", "name": "A Confession", "min": 80 },
    { "id": "symptom", "name": "A Half-Confession", "min": 55 },
    { "id": "error", "name": "An Error", "min": 30 },
    { "id": "law", "name": "Universal Law", "min": 0 }
  ]},
  "nodes": [
    { "id": "chambers_1", "scene": "chambers", "speaker": "nietzsche",
      "lines": ["[PLACEHOLDER]", "Hello, {name}."], "next": "chambers_tutorial" },
    { "id": "round1", "scene": "stand", "speaker": "kant", "expression": "smug",
      "lines": ["[PLACEHOLDER]"],
      "choices": [
        { "text": "[PLACEHOLDER motive question]", "tag": "motive", "delta": 12,
          "reply": { "low": ["..."], "mid": ["..."], "high": ["..."] },
          "aside": "[PLACEHOLDER Nietzsche whisper]", "review": "[note for transcript]" },
        { "text": "[PLACEHOLDER logic question]", "tag": "logic", "delta": 0,
          "reply": { "any": ["..."] }, "aside": "...", "review": "..." }
      ],
      "next": "round2" },
    { "id": "evidence1", "scene": "evidence", "type": "evidence",
      "exhibits": ["venn", "pinto_memo", "murderer_door"], "correct": "venn",
      "deltaCorrect": 20, "deltaWrong": -8, "next": "round4" }
  ],
  "verdicts": { "confession": ["..."], "symptom": ["..."], "error": ["..."], "law": ["..."] }
}
```

`{name}` interpolates the player's name.

Also produce **`SCRIPT-TEMPLATE.md`**: a plain, Google-Docs-friendly version of the same structure (headings per node, a slot for every line, each choice marked MOTIVE/LOGIC), so Zac can write in Docs and the text can be converted back to JSON afterwards. Include a running word count target (≥ 1,000 words total).

## 9. Accessibility

- **Keyboard-only play:** number keys 1–4 select choices/exhibits; Space/Enter advances; Esc opens settings; visible focus states; all controls reachable by Tab.
- **Text speed / skip:** typewriter speed (slow / normal / instant) in settings; clicking or pressing Space mid-line completes the line.
- **Term pop-ups:** key terms in dialogue (categorical imperative, maxim, dignity vs price, Pietism, §187, sign-language of the affects, genealogy, *Sapere aude*) are underlined; hover or focus shows a one-line definition from `glossary.js`. Definitions must be accurate.
- Sound **off by default**, toggle always visible.
- Body text ≥ 18px, adequate contrast for dialogue text against its box.

## 10. Sound (light, synthesised)

Gavel knock, crowd murmur on big reveals, evidence "thunk", page rustle, soft tick for Kant's pocket watch. Short, quiet, never looping music.

## 11. Accuracy notes (for glossary, exhibits and placeholders)

- **§187 (Beyond Good and Evil):** moralities are "a sign-language of the affects"; some moralities justify their creator before others, some calm him, some let him forget himself; and Nietzsche says Kant's morality, among others, gives us to understand that what deserves respect in him is that he can obey, and others ought to be no different.
- **Dignity vs price:** *Groundwork* (Ak 4:434–35). What has a price can be replaced by an equivalent; what is above all price has dignity.
- **Duty hymn:** *Critique of Practical Reason* (Ak 5:86).
- **Murderer at the door:** "On a Supposed Right to Lie from Philanthropy" (1797). Decoy, logic only.
- **Pietism:** Kant's mother and early schooling (Collegium Fridericianum) were Pietist: strict, rule-bound devotion.
- **Daily walk:** the story that Königsberg neighbours set their clocks by his walk is a *legend*. Kant can boast about it; don't present it as fact in the glossary.
- **Pinto memo:** Ford's 1973 internal cost-benefit analysis used a ~$200,725 value per fatality (an NHTSA figure). Present it as Exhibit A, the trigger for the trial, not as the defendant.

## 12. Deployment

- Git repo, pushed to GitHub, imported into Vercel as a static site (Framework preset: **Other**, no build command, output directory = project root).
- Every push to `main` redeploys automatically.
- `README.md`: how to run locally (`npx serve .` or open via any static server), how to edit the script, the live URL.

## 13. Build order

1. Skeleton: index, state machine, dialogue box, choice picker, loads `script.json` with placeholders. Playable start to finish in grey boxes.
2. Meter, scoring, tiers, verdict, end screen with transcript.
3. Evidence picker + exhibit rendering.
4. Five SVG scenes + Kant/Nietzsche/jury characters with expressions.
5. Accessibility (keyboard, text speed, glossary pop-ups) and settings.
6. SFX.
7. Polish: transitions, Kant reactions at meter thresholds, small-screen notice.
8. Deploy to Vercel; test on Chrome and Safari.
9. Swap in Zac's script; tune thresholds so a deliberate motive-only run reaches *A Confession* and a logic-only run lands in *An Error*.

## 14. Don'ts

- Don't write final dialogue (placeholders only).
- Don't use stock or AI-generated images, fonts with restrictive licences, or external assets.
- Don't add accounts, tracking, or network calls.
- Don't let the game imply that Kant's arguments are simply wrong. The lesson is about motive, not refutation.
