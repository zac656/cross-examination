"""Build SCRIPT-TEMPLATE.md from data/script.json.

Every piece of text in the script gets a slot with a stable code
(e.g. `round1.q1.reply.low.1`). Zac writes in Google Docs after the arrows;
the same codes are used to put the text back into script.json.

Run from the project root:  python3 tools/script_template.py
"""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
script = json.loads((ROOT / "data" / "script.json").read_text())
speakers = script["meta"]["speakers"]

# What each part of the game is for (from CLAUDE.md section 6), plus a word target.
SECTIONS = [
    (["chambers_intro", "chambers_tutorial", "chambers_outro"], "1. Nietzsche's chambers: the briefing", 150,
     "Nietzsche briefs the player on section 187 of his book, Beyond Good and Evil: moralities are a sign-language of the affects; don't ask whether "
     "the rule is true, ask what it says about the man. One practice question with an obvious motive option and an "
     "obvious logic option. This section teaches the scoring rule, which is the exam answer."),
    (["court_open", "exhibit_a", "kant_sworn"], "2. The court opens", 80,
     "The judge opens The People v. the Categorical Imperative. Exhibit A (the cost-benefit memo) is entered as "
     "the trigger for the trial, not as the defendant. Kant is sworn in and states the rule: humanity has dignity, "
     "not a price (Kant, Groundwork, 1785)."),
    (["round1", "meter_check1"], "3. Round 1: Why this rule?", 150,
     "Kant gives textbook answers. The motive line draws out his Pietist upbringing (his mother; the Collegium "
     "Fridericianum)."),
    (["round2"], "4. Round 2: How does it feel?", 150,
     "What holding the rule feels like. The clockwork daily walk (the neighbours-set-their-clocks story is a "
     "legend: Kant can boast about it, but don't state it as fact). A morality that calms its creator."),
    (["slip1"], "5. Spot the slip: his day", 70,
     "Kant describes his routine. One phrase gives away the feeling behind the rule."),
    (["evidence1", "meter_check2"], "6. Round 3: Present evidence", 50,
     "The right exhibit is the Venn diagram (What Reason Commands / What Kant Prefers, almost identical). "
     "Kant's composure cracks."),
    (["round4"], "7. Round 4: Whose reason?", 140,
     "“Who must obey this law?” “Everyone.” “Who gives it?” “Reason.” "
     "“Whose reason?”"),
    (["slip2"], "8. Spot the slip: on obedience", 70,
     "Kant explains who must obey. One phrase shows he needs others to obey as he does."),
    (["evidence2"], "9. Round 5 (climax): Present evidence", 70,
     "The right exhibit is the hymn to duty (“Duty! Thou sublime and mighty name…”, Critique of "
     "Practical Reason, 1788): passion where pure reason should be. Kant comes closest to admitting that what "
     "deserves respect in him is that he can obey, and others ought to be no different."),
    (["closing", "jury_return"], "10. Closing statement and the jury's return", 100,
     "The player picks one of three closings (no reply: the closing itself is the line). The jury returns."),
]

TAG_NAMES = {"motive": "MOTIVE", "logic": "LOGIC", "neutral": "NEUTRAL"}
BAND_NOTES = {
    "low": "if the player has probed little so far: meter under {mid}",
    "mid": "if the player has probed fairly well: meter {mid}–{high_minus}",
    "high": "if the player has probed well: meter {high}+",
    "any": "",
}

out = []
w = out.append
word_slots = 0


def guide(text):
    """Turn '[PLACEHOLDER Kant: does X]' into 'does X' as writing guidance."""
    t = str(text).strip()
    m = re.fullmatch(r"\[PLACEHOLDER\s*(.*)\]", t, re.S)
    if not m:
        if "[PLACEHOLDER" in t:  # mixed text, e.g. slip testimony: show the shape as the guide
            g = re.sub(r"\[PLACEHOLDER (statement \d+ )?neutral clause\]", "[ordinary clause]", t)
            g = re.sub(r"\[PLACEHOLDER SLIP:\s*(.*?)\]", r"THE SLIP: \1", g)
            return g, None
        return None, t  # already written: show it as the current text
    g = m.group(1)
    g = re.sub(r"^note:\s*", "", g)
    g = re.sub(r"^(Nietzsche|Kant|Judge|Clerk|Foreperson)( reply)?( (LOW|MID|HIGH))?( whisper| mutters| groans)?:\s*", "", g)
    return g.strip(" :") or "(write this line)", None


def slot(code, who, text, note=""):
    global word_slots
    word_slots += 1
    g, current = guide(text)
    head = f"**`{code}`** · {who}" + (f" _{note}_" if note else "")
    w(head + "  ")
    if g:
        w(f"_Guide: {g}_  ")
        w("→ ")
    else:
        w(f"→ {current}")
    w("")


def who_of(line, default):
    sp = line.get("speaker", default) if isinstance(line, dict) else default
    name = speakers.get(sp, sp) or "Narrator"
    return name.upper(), sp


def line_slots(prefix, lines, default_speaker, bands=None):
    """Plain list of lines, or a {low, mid, high, any} set of variants."""
    if not lines:
        return
    if isinstance(lines, dict):
        b = bands or script["meta"]["bands"]
        mid, high = b["mid"], b["high"]
        for band in ["low", "mid", "high", "any"]:
            if band not in lines:
                continue
            note = BAND_NOTES[band].format(mid=mid, high=high, high_minus=high - 1)
            for i, line in enumerate(lines[band], 1):
                name, _ = who_of(line, default_speaker)
                extra = face_note(line)
                slot(f"{prefix}.{band}.{i}", name, line["text"] if isinstance(line, dict) else line,
                     "(" + "; ".join(x for x in [note, extra] if x) + ")" if (note or extra) else "")
        return
    for i, line in enumerate(lines, 1):
        name, _ = who_of(line, default_speaker)
        extra = face_note(line)
        slot(f"{prefix}.{i}", name, line["text"] if isinstance(line, dict) else line, f"({extra})" if extra else "")


def face_note(line):
    if not isinstance(line, dict):
        return ""
    bits = []
    if line.get("aside"):
        bits.append("whispering")
    if line.get("highlight") == "meter":
        bits.append("the meter glows")
    if line.get("expression"):
        bits.append(f"face: {line['expression']}")
    if line.get("sfx"):
        bits.append(f"sound: {line['sfx']}")
    return ", ".join(bits)


def choice_block(node, prefix, choices, reply_speaker, depth):
    for i, c in enumerate(choices, 1):
        code = f"{prefix}{i}" if depth == 0 else f"{prefix}.{i}"
        tag = TAG_NAMES.get(c["tag"], c["tag"].upper())
        delta = c["delta"]
        effect = "opens a follow-up" if c.get("followUp") else "ends the round"
        level = "Follow-up question" if depth else "Question"
        w(f"#### {level} {code.split('.q', 1)[-1]} — {tag} ({delta:+d}, {effect})")
        w("")
        slot(f"{code}.question", "QUESTION (the player asks)", c["text"])
        line_slots(f"{code}.reply", c.get("reply"), reply_speaker)
        if c.get("aside") is not None:
            slot(f"{code}.aside", "NIETZSCHE, WHISPERING", c["aside"], "(reacts to this question)")
        slot(f"{code}.note", "NIETZSCHE'S NOTE", c.get("review", ""), "(shown on the end-screen transcript)")
        fu = c.get("followUp")
        if fu:
            line_slots(f"{code}.followup.line", fu.get("lines"), reply_speaker)
            choice_block(node, code, fu["choices"], reply_speaker, depth + 1)


def outcome(prefix, block, default_speaker, label):
    if not block:
        return
    w(f"#### {label}")
    w("")
    line_slots(f"{prefix}.line", block.get("lines"), default_speaker)
    if block.get("aside") is not None:
        slot(f"{prefix}.aside", "NIETZSCHE, WHISPERING", block["aside"])


nodes = {n["id"]: n for n in script["nodes"]}

# ---------------------------------------------------------------- header
w("# Cross-Examination: script template")
w("")
w("_The People v. the Categorical Imperative_")
w("")
w("Write every line of the game here, then it gets converted back into `data/script.json`. "
  "This file is generated from the game itself, so every slot below appears in the game.")
w("")
w("## How to use this")
w("")
w("1. **Write after the arrow (→).** Each arrow is one dialogue box. To give a character two boxes in a row, "
  "add a second → line straight underneath; it keeps the same code.")
w("2. **Don't change the codes** (the `grey labels`). They tell the converter where each line goes. "
  "Speaker names, MOTIVE/LOGIC tags and scores are there for reference; change scores by asking, not here.")
w("3. **The _Guide_ lines** say what each slot is for. Delete them or leave them; the converter ignores them.")
w("4. **`{name}`** puts in the player's name, e.g. “Well, {name}?”")
w("5. **Keep boxes short:** one or two sentences, about 25 words at most. Questions and notes: under 12 words.")
w("6. **Key terms underline themselves** in the game with a pop-up definition: categorical imperative, maxim, "
  "dignity, Pietism/Pietist, section 187, sign-language of the affects, genealogy, Sapere aude. Use them freely.")
w("7. **Naming section 187:** Nietzsche calls it “section 187 of my book, Beyond Good and Evil” the first time, "
  "then “section 187” or “my book”. Don’t write “§187”.")
w("8. **In Google Docs:** turn on Tools → Preferences → “Enable Markdown”, then "
  "Edit → Paste from Markdown keeps the headings and bold labels. Plain paste also works.")
w("")
w("### Rules from the brief")
w("")
w("- **Point at what section 187 actually says.** Moralities are a sign-language of the affects; some justify their "
  "creator, some calm him, some let him forget himself; Kant’s gives us to understand that what deserves "
  "respect in him is that he can obey, and others ought to be no different. No generic “Nietzsche hates "
  "morality”.")
w("- **Never imply Kant's arguments are simply wrong.** Logic questions are good philosophy that misses the "
  "point: a refuted rule can still be believed. Nietzsche should mutter about them, not refute them.")
w("- **Comic tone:** Kant is pompous; the comedy is the mask slipping (pocket watch, the walk, outrage at being "
  "asked about feelings). As the meter rises he gets irritated, then indignant, then furious.")
w("- **Facts:** the clock-setting walk is a legend; Exhibit A is the 1973 Ford cost-benefit memo "
  "(~$200,725 per death, NHTSA figure), popularly called the Pinto memo though it covered fuel leakage "
  "across Ford cars and light trucks.")
w("- **Every verdict speech must state the section 187 answer in plain words.** Lower tiers phrase it as what "
  "counsel should have shown.")
w("")
w("### Spot-the-slip rules")
w("")
w("- Write Kant's testimony as normal sentences, one statement per slot.")
w("- Put **{{double braces}}** around the one phrase that gives him away. Exactly one per round.")
w("- Every other phrase is clickable too, split at commas, semicolons, colons and dashes. Those pieces are the "
  "wrong answers, so more punctuation means more decoys and a harder round. Make the decoys plausible.")
w("")

# ---------------------------------------------------------------- word count table
w("## Word count")
w("")
w("The brief needs **at least 1,000 words** of in-game text; keep the whole script **under 1,500**. "
  "The targets below add up to about 1,300, so stick close to them (about 11 words a box on average). "
  "(A single playthrough only shows one path through the questions, so check with Professor Wilder whether "
  "the 1,000 counts the whole script or one run.) Use Tools → Word count on each section in Docs.")
w("")
w("| Section | Target | Your count |")
w("|---|---|---|")
total = 0
for _, title, target, _ in SECTIONS:
    w(f"| {title} | {target} | |")
    total += target
w(f"| 11. Exhibit captions and notes | 70 | |")
w(f"| 12. Verdict speeches | 180 | |")
total += 250
w(f"| **Total** | **{total:,}** | |")
w("")

# ---------------------------------------------------------------- sections
for ids, title, target, purpose in SECTIONS:
    w(f"## {title}")
    w("")
    w(f"_{purpose}_  ")
    w(f"_Target: about {target} words._")
    w("")
    for nid in ids:
        n = nodes[nid]
        kind = n.get("type") or ("choice" if "choices" in n else "dialogue")
        sp = n.get("speaker")
        scene = script["meta"]["scenes"].get(n["scene"], n["scene"])
        w(f"### `{nid}` · {scene}" + (f" · {n['label']}" if n.get("label") else ""))
        w("")
        if n.get("expression"):
            w(f"_Kant's face at the start: {n['expression']}._")
            w("")
        if kind == "evidence":
            right = script["exhibits"][n["correct"]]["title"]
            w(f"_The player picks an exhibit. Right answer: **{right}** ({n['deltaCorrect']:+d}; "
              f"{n.get('deltaRetry', 0):+d} on the second try; {n['deltaWrong']:+d} for a wrong one)._")
            w("")
        if kind == "slip":
            w(f"_Right phrase: {n['deltaCorrect']:+d} ({n.get('deltaRetry', 0):+d} on the second try); "
              f"wrong phrase: {n['deltaWrong']:+d}. Two misses reveal the slip._")
            w("")
        line_slots(f"{nid}.line", n.get("lines"), sp, n.get("bands"))
        if kind == "choice":
            choice_block(n, f"{nid}.q", n["choices"], n.get("replySpeaker", sp), 0)
        elif kind == "slip":
            slot(f"{nid}.title", "RECORD HEADING", n.get("title", ""), "(shown above the testimony)")
            w("#### Kant's testimony (mark the slip with {{double braces}})")
            w("")
            for i, t in enumerate(n["testimony"], 1):
                slot(f"{nid}.testimony.{i}", "KANT, TESTIFYING", t)
            outcome(f"{nid}.correct", n.get("onCorrect"), n.get("replySpeaker", "kant"), "If the player finds the slip")
            outcome(f"{nid}.wrong", n.get("onWrong"), n.get("replySpeaker", "kant"), "If the player clicks a wrong phrase")
            outcome(f"{nid}.fail", n.get("onFail"), n.get("replySpeaker", "kant"), "If the player misses twice (the slip is revealed)")
            slot(f"{nid}.note", "NIETZSCHE'S NOTE", n.get("review", ""), "(shown on the end-screen transcript)")
        elif kind == "evidence":
            outcome(f"{nid}.correct", n.get("onCorrect"), n.get("replySpeaker", "kant"), "If the player presents the right exhibit")
            outcome(f"{nid}.wrong", n.get("onWrong"), n.get("replySpeaker", "kant"), "If the player presents a wrong exhibit")
            outcome(f"{nid}.fail", n.get("onFail"), n.get("replySpeaker", "kant"), "If the player is wrong twice")

# ---------------------------------------------------------------- exhibits
w("## 11. Exhibit captions and notes")
w("")
w("_Each exhibit's caption shows on its card and under it on the easel. The note is Nietzsche's line about it on "
  "the end-screen transcript. The drawings themselves are already made; titles are factual, change them only if "
  "needed._")
w("")
for eid, ex in script["exhibits"].items():
    w(f"### `exhibit.{eid}` · {ex['title']} ({ex.get('tag', '').upper()})")
    w("")
    slot(f"exhibit.{eid}.caption", "CAPTION", ex.get("caption", ""))
    slot(f"exhibit.{eid}.note", "NIETZSCHE'S NOTE", ex.get("review", ""))

# ---------------------------------------------------------------- verdicts
w("## 12. The verdict")
w("")
n = nodes["verdict"]
w("_The foreperson unfolds the paper, then reads the speech for the tier the player earned. "
  "Every speech must state the section 187 answer in plain words; lower tiers phrase it as what counsel should "
  "have shown._")
w("")
w("> **The answer to land:** Nietzsche critiques Kant for proposing a universal moral law without "
  "acknowledging the personal motives behind it. The categorical imperative is not a purely objective "
  "principle but a reflection of Kant’s own desire for obedience and control; his morality justifies his "
  "personal tendencies toward submission and conformity to rules, making it more a psychological reflection "
  "than an ethical truth.")
w("")
w(f"### `verdict` · Jury box")
w("")
line_slots("verdict.line", n.get("lines"), n.get("speaker"))
for tier in script["meta"]["tiers"]:
    w(f"#### Tier: {tier['name']} (meter {tier['min']}+)")
    w("")
    line_slots(f"verdicts.{tier['id']}", script["verdicts"][tier["id"]], "foreperson")

(ROOT / "SCRIPT-TEMPLATE.md").write_text("\n".join(out).rstrip() + "\n")
print(f"Wrote SCRIPT-TEMPLATE.md with {word_slots} slots.")
