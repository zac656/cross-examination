# Cross-Examination

*The People v. the Categorical Imperative*: a short browser game for revising Nietzsche's critique of Kant in section 187 of *Beyond Good and Evil*.

**Live URL:** https://cross-examination-nine.vercel.app

## Run locally

The game loads `data/script.json`, so it must be served over http (opening `index.html` directly won't work).

```bash
cd cross-examination
python3 -m http.server 8000
# then open http://localhost:8000
```

(`npx serve .` works too if Node is installed.)

## Edit the script

All dialogue, choices, scores, exhibits and verdict thresholds live in `data/script.json`. Reload the page after editing. If the file has a mistake (bad link between nodes, wrong tag, invalid JSON), the game shows it in a yellow banner or an error screen.

### Script reference

- **Scenes** (`"scene"`): `chambers`, `court`, `stand`, `evidence`, `jury`.
- **Lines** can be plain strings, or objects: `{ "speaker": "judge", "text": "...", "expression": "cornered", "sfx": "gavel" }`.
- **Whispers**: give a Nietzsche line `"aside": true` to show it as a whisper (dark box, small portrait) anywhere in the script.
- **Kant's expressions**: `smug`, `lecturing`, `irritated`, `indignant`, `furious`, `flustered`, `cornered`, `near-confession`. Set one on a node (`"expression"`) or a line. Without one, his face follows the meter: smug → irritated → indignant → furious. The meter also adds a sweat drop, then an anger vein, then steam and a slipped wig (thresholds in `meta.kantThresholds`).
- **Nietzsche's expressions** (on his lines): `intense`, `pleased`, `groan`, `scheming`.
- **Sound effects** (`"sfx"`): `gavel`, `thunk`, `murmur`, `rustle`, `tick`. Many play automatically (evidence, verdict, big meter jumps).
- **Follow-up chains**: any choice can have a `"followUp": { "lines": [...], "prompt": "...", "choices": [...] }`. After Kant's reply, those questions are asked next. Follow-ups can nest. A choice without one ends the round, so give strong questions follow-ups and let weak ones close the topic.
- **Spot the slip** (`"type": "slip"`): `"testimony"` is a list of Kant's statements. Mark the one giving-away phrase with `{{double braces}}`. Every other part is clickable too, split at commas, semicolons, colons and dashes, so punctuation decides how fine-grained the decoys are. Scored with `deltaCorrect` / `deltaRetry` / `deltaWrong`; reactions in `onCorrect` / `onWrong` / `onFail`. If the player misses twice, the slip is revealed.
- **Round title cards**: a node with a `"label"` (e.g. `"Round 2: How does it feel?"`) opens with a title card over the scene; text before the first colon is the small heading. An optional `"cardHint"` adds a line saying what to do.
- **Glossary**: key terms are underlined automatically when they appear in dialogue. Definitions live in `src/glossary.js`.

## Deploy

Static site on Vercel, imported from GitHub. Framework preset **Other**, no build command, output directory = project root. Every push to `main` redeploys.
