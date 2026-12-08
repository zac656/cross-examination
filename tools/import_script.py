"""Put text written in SCRIPT-TEMPLATE.md (or the Google Doc made from it) into data/script.json.

Reads any text where each slot code (e.g. `round1.q1.reply.any.1 · KANT`) is followed by one or
more lines starting with →. Works on the Markdown file, a Docs "Download as plain text" export,
or text copied out of the Doc. Guide lines, headings and empty → lines are ignored, so a
partly written script imports fine and the rest stay placeholders.

Several → lines under one code become consecutive dialogue boxes.

Run from the project root:  python3 tools/import_script.py path/to/script.txt
"""

import copy
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPT = ROOT / "data" / "script.json"

CODE = re.compile(r"^[*_\s]*`?([A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)+)`?[*_\s]*·")
ARROW = re.compile(r"^\s*(?:→|->)\s?(.*)$")
BANDS = {"low", "mid", "high", "any"}


def parse(text):
    """Return {code: [text, ...]} in document order."""
    slots, code = {}, None
    for raw in text.splitlines():
        m = CODE.match(raw)
        if m:
            code = m.group(1)
            continue
        a = ARROW.match(raw)
        if a and code:
            t = a.group(1).strip()
            if t:
                slots.setdefault(code, []).append(t)
    return slots


def set_lines(container, key, index, texts, band=None):
    """Replace line `index` (1-based) of container[key] (a list, or a band dict) with texts."""
    lines = container.get(key)
    if band:
        if not isinstance(lines, dict):
            raise KeyError(f"{key} has no {band} variant")
        lines = lines.get(band)
    if not isinstance(lines, list) or index > len(lines):
        raise KeyError(f"no line {index}")
    old = lines[index - 1]
    new = []
    for i, t in enumerate(texts):
        if isinstance(old, dict):
            item = copy.deepcopy(old)
            if i:  # extra boxes keep the speaker and face, not the one-off sound
                item.pop("sfx", None)
            item["text"] = t
        else:
            item = t
        new.append(item)
    lines[index - 1:index] = new


def lines_at(obj, key, parts, texts):
    """parts like ['1'] or ['any', '1']."""
    if parts[0] in BANDS:
        set_lines(obj, key, int(parts[1]), texts, band=parts[0])
    else:
        set_lines(obj, key, int(parts[0]), texts)


def one(texts):
    if len(texts) > 1:
        raise ValueError("takes a single line (only one → allowed)")
    return texts[0]


def apply(script, code, texts):
    parts = code.split(".")
    nodes = {n["id"]: n for n in script["nodes"]}

    if parts[0] == "exhibit":
        ex = script["exhibits"][parts[1]]
        ex[{"caption": "caption", "note": "review"}[parts[2]]] = one(texts)
        return
    if parts[0] == "verdicts":
        set_lines(script["verdicts"], parts[1], int(parts[2]), texts)
        return

    node = nodes[parts[0]]
    rest = parts[1:]
    if rest[0] == "line":
        lines_at(node, "lines", rest[1:], texts)
    elif rest[0] == "title":
        node["title"] = one(texts)
    elif rest[0] == "testimony":
        node["testimony"][int(rest[1]) - 1] = one(texts)
    elif rest[0] == "note":
        node["review"] = one(texts)
    elif rest[0] in ("correct", "wrong", "fail"):
        block = node[{"correct": "onCorrect", "wrong": "onWrong", "fail": "onFail"}[rest[0]]]
        if rest[1] == "aside":
            block["aside"] = one(texts)
        else:
            lines_at(block, "lines", rest[2:], texts)
    elif re.fullmatch(r"q\d+", rest[0]):
        choice = node["choices"][int(rest[0][1:]) - 1]
        rest = rest[1:]
        while rest and rest[0].isdigit():  # follow-up path, e.g. q1.2.1
            choice = choice["followUp"]["choices"][int(rest[0]) - 1]
            rest = rest[1:]
        field = rest[0]
        if field == "question":
            choice["text"] = one(texts)
        elif field == "aside":
            choice["aside"] = one(texts)
        elif field == "note":
            choice["review"] = one(texts)
        elif field == "reply":
            if rest[1] not in BANDS:  # reply.1 means reply.any.1
                rest = ["reply", "any"] + rest[1:]
            if isinstance(choice.get("reply"), list):
                set_lines(choice, "reply", int(rest[-1]), texts)
            else:
                set_lines(choice, "reply", int(rest[2]), texts, band=rest[1])
        elif field == "followup":
            lines_at(choice["followUp"], "lines", rest[2:], texts)
        else:
            raise KeyError(f"unknown field {field}")
    else:
        raise KeyError(f"unknown slot {rest[0]}")


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    slots = parse(Path(sys.argv[1]).read_text(encoding="utf-8"))
    script = json.loads(SCRIPT.read_text(encoding="utf-8"))
    done, failed = 0, []
    # Multi-box lines shift later line numbers, so fill each list from the bottom up.
    def order(code):
        nums = [int(p) for p in code.split(".") if p.isdigit()]
        return nums[-1] if nums else 0
    for code in sorted(slots, key=order, reverse=True):
        try:
            apply(script, code, slots[code])
            done += 1
        except (KeyError, IndexError, ValueError, TypeError) as e:
            failed.append(f"{code}: {e}")
    SCRIPT.write_text(json.dumps(script, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    words = sum(len(t.split()) for ts in slots.values() for t in ts)
    left = json.dumps(script).count("[PLACEHOLDER")
    print(f"Imported {done} slots ({words} words). {left} placeholders left.")
    for f in failed:
        print("  could not place", f)


if __name__ == "__main__":
    main()
