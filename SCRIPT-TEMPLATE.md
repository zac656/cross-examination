# Cross-Examination: script template

_The People v. the Categorical Imperative_

Write every line of the game here, then it gets converted back into `data/script.json`. This file is generated from the game itself, so every slot below appears in the game.

## How to use this

1. **Write after the arrow (→).** Each arrow is one dialogue box. To give a character two boxes in a row, add a second → line straight underneath; it keeps the same code.
2. **Don't change the codes** (the `grey labels`). They tell the converter where each line goes. Speaker names, MOTIVE/LOGIC tags and scores are there for reference; change scores by asking, not here.
3. **The _Guide_ lines** say what each slot is for. Delete them or leave them; the converter ignores them.
4. **`{name}`** puts in the player's name, e.g. “Well, {name}?”
5. **Keep boxes short:** one or two sentences, about 25 words at most. Questions and notes: under 12 words.
6. **Key terms underline themselves** in the game with a pop-up definition: categorical imperative, maxim, dignity, Pietism/Pietist, section 187, sign-language of the affects, genealogy, Sapere aude. Use them freely.
7. **Naming section 187:** Nietzsche calls it “section 187 of my book, Beyond Good and Evil” the first time, then “section 187” or “my book”. Don’t write “§187”.
8. **In Google Docs:** turn on Tools → Preferences → “Enable Markdown”, then Edit → Paste from Markdown keeps the headings and bold labels. Plain paste also works.

### Rules from the brief

- **Point at what section 187 actually says.** Moralities are a sign-language of the affects; some justify their creator, some calm him, some let him forget himself; Kant’s gives us to understand that what deserves respect in him is that he can obey, and others ought to be no different. No generic “Nietzsche hates morality”.
- **Never imply Kant's arguments are simply wrong.** Logic questions are good philosophy that misses the point: a refuted rule can still be believed. Nietzsche should mutter about them, not refute them.
- **Comic tone:** Kant is pompous; the comedy is the mask slipping (pocket watch, the walk, outrage at being asked about feelings). As the meter rises he gets irritated, then indignant, then furious.
- **Facts:** the clock-setting walk is a legend; Exhibit A is the 1973 Ford cost-benefit memo (~$200,725 per death, NHTSA figure), popularly called the Pinto memo though it covered fuel leakage across Ford cars and light trucks.
- **Every verdict speech must state the section 187 answer in plain words.** Lower tiers phrase it as what counsel should have shown.

### Spot-the-slip rules

- Write Kant's testimony as normal sentences, one statement per slot.
- Put **{{double braces}}** around the one phrase that gives him away. Exactly one per round.
- Every other phrase is clickable too, split at commas, semicolons, colons and dashes. Those pieces are the wrong answers, so more punctuation means more decoys and a harder round. Make the decoys plausible.

## Word count

The brief needs **at least 1,000 words** of in-game text; keep the whole script **under 1,500**. The targets below add up to about 1,300, so stick close to them (about 11 words a box on average). (A single playthrough only shows one path through the questions, so check with Professor Wilder whether the 1,000 counts the whole script or one run.) Use Tools → Word count on each section in Docs.

| Section | Target | Your count |
|---|---|---|
| 1. Nietzsche's chambers: the briefing | 150 | |
| 2. The court opens | 80 | |
| 3. Round 1: Why this rule? | 150 | |
| 4. Round 2: How does it feel? | 150 | |
| 5. Spot the slip: his day | 70 | |
| 6. Round 3: Present evidence | 50 | |
| 7. Round 4: Whose reason? | 140 | |
| 8. Spot the slip: on obedience | 70 | |
| 9. Round 5 (climax): Present evidence | 70 | |
| 10. Closing statement and the jury's return | 100 | |
| 11. Exhibit captions and notes | 70 | |
| 12. Verdict speeches | 180 | |
| **Total** | **1,280** | |

## 1. Nietzsche's chambers: the briefing

_Nietzsche briefs the player on section 187 of his book, Beyond Good and Evil: moralities are a sign-language of the affects; don't ask whether the rule is true, ask what it says about the man. One practice question with an obvious motive option and an obvious logic option. This section teaches the scoring rule, which is the exam answer._  
_Target: about 150 words._

### `chambers_intro` · Nietzsche's chambers

**`chambers_intro.line.1`** · NIETZSCHE  
_Guide: greets {name}; tomorrow we cross-examine Kant_  
→ 

**`chambers_intro.line.2`** · NIETZSCHE  
_Guide: section 187 of my book, Beyond Good and Evil: moralities are a sign-language of the affects_  
→ 

**`chambers_intro.line.3`** · NIETZSCHE _(face: scheming)_  
_Guide: don't ask whether the rule is true; ask what it says about the man_  
→ 

### `chambers_tutorial` · Nietzsche's chambers · Tutorial

**`chambers_tutorial.line.1`** · NIETZSCHE  
_Guide: practise on me. Which question would you ask a man who says 'never lie'?_  
→ 

#### Question 1 — MOTIVE (+0, ends the round)

**`chambers_tutorial.q1.question`** · QUESTION (the player asks)  
_Guide: obvious MOTIVE question_  
→ 

**`chambers_tutorial.q1.reply.any.1`** · NIETZSCHE  
_Guide: yes, that is the method_  
→ 

**`chambers_tutorial.q1.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: right instinct_  
→ 

#### Question 2 — LOGIC (+0, ends the round)

**`chambers_tutorial.q2.question`** · QUESTION (the player asks)  
_Guide: obvious LOGIC question_  
→ 

**`chambers_tutorial.q2.reply.any.1`** · NIETZSCHE  
_Guide: true, but irrelevant. Ask about the man_  
→ 

**`chambers_tutorial.q2.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: refuting is not exposing_  
→ 

### `chambers_outro` · Nietzsche's chambers

**`chambers_outro.line.1`** · NIETZSCHE  
_Guide: I will whisper from the gallery. Watch the meter._  
→ 

## 2. The court opens

_The judge opens The People v. the Categorical Imperative. Exhibit A (the cost-benefit memo) is entered as the trigger for the trial, not as the defendant. Kant is sworn in and states the rule: humanity has dignity, not a price (Groundwork, Ak 4:434–35)._  
_Target: about 80 words._

### `court_open` · Courtroom (wide shot)

**`court_open.line.1`** · THE JUDGE _(sound: gavel)_  
_Guide: opens The People v. the Categorical Imperative; the People enter Exhibit A_  
→ 

### `exhibit_a` · Evidence screen

**`exhibit_a.line.1`** · THE JUDGE  
_Guide: the 1973 memo priced a death at ~$200,725. May a human life be given a price?_  
→ 

### `kant_sworn` · Witness stand (close-up)

_Kant's face at the start: smug._

**`kant_sworn.line.1`** · CLERK  
_Guide: swears in Immanuel Kant_  
→ 

**`kant_sworn.line.2`** · KANT  
_Guide: checks pocket watch, states the rule: humanity has dignity, not a price, because what has a price can be replaced_  
→ 

## 3. Round 1: Why this rule?

_Kant gives textbook answers. The motive line draws out his Pietist upbringing (his mother; the Collegium Fridericianum)._  
_Target: about 150 words._

### `round1` · Witness stand (close-up) · Round 1: Why this rule?

_Kant's face at the start: lecturing._

**`round1.line.1`** · KANT  
_Guide: invites questions, very sure of himself_  
→ 

#### Question 1 — MOTIVE (+6, opens a follow-up)

**`round1.q1.question`** · QUESTION (the player asks)  
_Guide: MOTIVE question about his upbringing_  
→ 

**`round1.q1.reply.any.1`** · KANT  
_Guide: admits his Pietist mother and the Collegium Fridericianum shaped him, but deflects_  
→ 

**`round1.q1.aside`** · NIETZSCHE, WHISPERING _(reacts to this question)_  
_Guide: good, the man appears. Press him._  
→ 

**`round1.q1.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: asked where the rule came from in him_  
→ 

#### Follow-up question 1.1 — MOTIVE (+6, ends the round)

**`round1.q1.1.question`** · QUESTION (the player asks)  
_Guide: MOTIVE follow-up: what did that schooling reward?_  
→ 

**`round1.q1.1.reply.any.1`** · KANT  
_Guide: obedience was rewarded; he says it like a virtue_  
→ 

**`round1.q1.1.aside`** · NIETZSCHE, WHISPERING _(reacts to this question)_  
_Guide: there. Obedience, rewarded._  
→ 

**`round1.q1.1.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: linked the rule to a learned need to obey_  
→ 

#### Follow-up question 1.2 — LOGIC (+2, ends the round)

**`round1.q1.2.question`** · QUESTION (the player asks)  
_Guide: LOGIC follow-up: but the argument stands on its own_  
→ 

**`round1.q1.2.reply.any.1`** · KANT  
_Guide: Kant, relieved: exactly, the argument is independent of my mother_  
→ 

**`round1.q1.2.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: let him separate the rule from the man_  
→ 

#### Question 2 — LOGIC (+5, ends the round)

**`round1.q2.question`** · QUESTION (the player asks)  
_Guide: LOGIC question: universalisability test_  
→ 

**`round1.q2.reply.any.1`** · KANT  
_Guide: delighted to explain the formula_  
→ 

**`round1.q2.aside`** · NIETZSCHE, WHISPERING _(reacts to this question)_  
_Guide: you gave him a lectern_  
→ 

**`round1.q2.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: argued the logic_  
→ 

## 4. Round 2: How does it feel?

_What holding the rule feels like. The clockwork daily walk (the neighbours-set-their-clocks story is a legend: Kant can boast about it, but don't state it as fact). A morality that calms its creator._  
_Target: about 150 words._

### `round2` · Witness stand (close-up) · Round 2: How does it feel?

_Kant's face at the start: indignant._

**`round2.line.1`** · KANT  
_Guide: feelings are not admissible in a court of reason_  
→ 

#### Question 1 — MOTIVE (+6, opens a follow-up)

**`round2.q1.question`** · QUESTION (the player asks)  
_Guide: MOTIVE question: the clockwork daily walk_  
→ 

**`round2.q1.reply.any.1`** · KANT  
_Guide: boasts that neighbours set their clocks by him (legend); the order calms him_  
→ 

**`round2.q1.aside`** · NIETZSCHE, WHISPERING _(reacts to this question)_  
_Guide: a morality that calms its creator_  
→ 

**`round2.q1.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: found the temperament behind the rule_  
→ 

#### Follow-up question 1.1 — MOTIVE (+6, ends the round)

**`round2.q1.1.question`** · QUESTION (the player asks)  
_Guide: MOTIVE follow-up: so the rule protects you from disorder?_  
→ 

**`round2.q1.1.reply.any.1`** · KANT _(face: indignant)_  
_Guide: an angry half-admission_  
→ 

**`round2.q1.1.aside`** · NIETZSCHE, WHISPERING _(reacts to this question)_  
_Guide: the rule as a sedative_  
→ 

**`round2.q1.1.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: tied the rule to calming himself_  
→ 

#### Follow-up question 1.2 — LOGIC (+2, ends the round)

**`round2.q1.2.question`** · QUESTION (the player asks)  
_Guide: LOGIC follow-up: is a habit a moral duty?_  
→ 

**`round2.q1.2.reply.any.1`** · KANT  
_Guide: of course not; lectures on the difference_  
→ 

**`round2.q1.2.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: let him lecture_  
→ 

#### Question 2 — LOGIC (+5, ends the round)

**`round2.q2.question`** · QUESTION (the player asks)  
_Guide: LOGIC question: inconsistency between the formulas_  
→ 

**`round2.q2.reply.any.1`** · KANT  
_Guide: they are one law seen three ways. Next._  
→ 

**`round2.q2.aside`** · NIETZSCHE, WHISPERING _(reacts to this question)_  
_Guide: scholarship, not cross-examination_  
→ 

**`round2.q2.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: argued the formulas_  
→ 

## 5. Spot the slip: his day

_Kant describes his routine. One phrase gives away the feeling behind the rule._  
_Target: about 70 words._

### `slip1` · Witness stand (close-up) · Spot the slip: a day in Königsberg

_Right phrase: +8 (+4 on the second try); wrong phrase: -3. Two misses reveal the slip._

**`slip1.title`** · RECORD HEADING _(shown above the testimony)_  
→ Testimony of Immanuel Kant: on his day

#### Kant's testimony (mark the slip with {{double braces}})

**`slip1.testimony.1`** · KANT, TESTIFYING  
_Guide: [ordinary clause], [ordinary clause]._  
→ 

**`slip1.testimony.2`** · KANT, TESTIFYING  
_Guide: [ordinary clause]; {{THE SLIP: the phrase where a feeling shows such as comfort in order}}._  
→ 

#### If the player finds the slip

**`slip1.correct.line.1`** · KANT _(face: indignant)_  
_Guide: caught; tries to take the phrase back_  
→ 

**`slip1.correct.aside`** · NIETZSCHE, WHISPERING  
_Guide: the sign-language of the affects, in his own words_  
→ 

#### If the player clicks a wrong phrase

**`slip1.wrong.line.1`** · KANT _(face: smug)_  
_Guide: smug; that phrase is merely accurate_  
→ 

#### If the player misses twice (the slip is revealed)

**`slip1.fail.line.1`** · NIETZSCHE  
_Guide: points out the highlighted phrase and why it gives him away_  
→ 

**`slip1.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: what the slip shows about him_  
→ 

## 6. Round 3: Present evidence

_The right exhibit is the Venn diagram (What Reason Commands / What Kant Prefers, almost identical). Kant's composure cracks._  
_Target: about 50 words._

### `evidence1` · Evidence screen · Round 3: Present evidence

_The player picks an exhibit. Right answer: **Venn diagram: What Reason Commands / What Kant Prefers** (+15; +8 on the second try; -5 for a wrong one)._

**`evidence1.line.1`** · NIETZSCHE  
_Guide: show them where reason and preference meet_  
→ 

#### If the player presents the right exhibit

**`evidence1.correct.line.1`** · KANT _(face: irritated)_  
_Guide: composure cracks at the overlapping circles_  
→ 

#### If the player presents a wrong exhibit

**`evidence1.wrong.line.1`** · KANT _(face: smug)_  
_Guide: Kant gloats: this proves nothing about me_  
→ 

#### If the player is wrong twice

**`evidence1.fail.line.1`** · THE JUDGE  
_Guide: let us move on_  
→ 

## 7. Round 4: Whose reason?

_“Who must obey this law?” “Everyone.” “Who gives it?” “Reason.” “Whose reason?”_  
_Target: about 140 words._

### `round4` · Witness stand (close-up) · Round 4: Whose reason?

_Kant's face at the start: irritated._

**`round4.line.1`** · KANT  
_Guide: Everyone must obey this law, and reason gives it._  
→ 

#### Question 1 — MOTIVE (+6, opens a follow-up)

**`round4.q1.question`** · QUESTION (the player asks)  
_Guide: MOTIVE question: whose reason?_  
→ 

**`round4.q1.reply.any.1`** · KANT  
_Guide: reason as he finds it in himself, and he resents being made to say it_  
→ 

**`round4.q1.aside`** · NIETZSCHE, WHISPERING _(reacts to this question)_  
_Guide: tightening_  
→ 

**`round4.q1.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: located the lawgiver in Kant_  
→ 

#### Follow-up question 1.1 — MOTIVE (+6, ends the round)

**`round4.q1.1.question`** · QUESTION (the player asks)  
_Guide: MOTIVE follow-up: and everyone else must obey what you find in yourself?_  
→ 

**`round4.q1.1.reply.any.1`** · KANT _(face: furious)_  
_Guide: furious: yes, as they ought_  
→ 

**`round4.q1.1.aside`** · NIETZSCHE, WHISPERING _(reacts to this question)_  
_Guide: section 187, almost word for word_  
→ 

**`round4.q1.1.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: drew out "others ought to be no different"_  
→ 

#### Follow-up question 1.2 — LOGIC (+2, ends the round)

**`round4.q1.2.question`** · QUESTION (the player asks)  
_Guide: LOGIC follow-up: is reason the same in everyone?_  
→ 

**`round4.q1.2.reply.any.1`** · KANT  
_Guide: yes, by definition; he relaxes_  
→ 

**`round4.q1.2.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: debated reason in the abstract_  
→ 

#### Question 2 — LOGIC (+5, ends the round)

**`round4.q2.question`** · QUESTION (the player asks)  
_Guide: LOGIC question: can reason alone motivate?_  
→ 

**`round4.q2.reply.any.1`** · KANT  
_Guide: lectures on the will_  
→ 

**`round4.q2.aside`** · NIETZSCHE, WHISPERING _(reacts to this question)_  
_Guide: you let him off_  
→ 

**`round4.q2.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: debated moral psychology in the abstract_  
→ 

## 8. Spot the slip: on obedience

_Kant explains who must obey. One phrase shows he needs others to obey as he does._  
_Target: about 70 words._

### `slip2` · Witness stand (close-up) · Spot the slip: on obedience

_Right phrase: +8 (+4 on the second try); wrong phrase: -3. Two misses reveal the slip._

**`slip2.title`** · RECORD HEADING _(shown above the testimony)_  
→ Testimony of Immanuel Kant: on obedience

#### Kant's testimony (mark the slip with {{double braces}})

**`slip2.testimony.1`** · KANT, TESTIFYING  
_Guide: [ordinary clause], [ordinary clause]._  
→ 

**`slip2.testimony.2`** · KANT, TESTIFYING  
_Guide: [ordinary clause] — {{THE SLIP: the phrase showing he needs others to obey as he does}}._  
→ 

#### If the player finds the slip

**`slip2.correct.line.1`** · KANT _(face: indignant)_  
_Guide: caught; tries to take the phrase back_  
→ 

**`slip2.correct.aside`** · NIETZSCHE, WHISPERING  
_Guide: the sign-language of the affects, in his own words_  
→ 

#### If the player clicks a wrong phrase

**`slip2.wrong.line.1`** · KANT _(face: smug)_  
_Guide: smug; that phrase is merely accurate_  
→ 

#### If the player misses twice (the slip is revealed)

**`slip2.fail.line.1`** · NIETZSCHE  
_Guide: points out the highlighted phrase and why it gives him away_  
→ 

**`slip2.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: what the slip shows about him_  
→ 

## 9. Round 5 (climax): Present evidence

_The right exhibit is the hymn to duty (“Duty! Thou sublime and mighty name…”, Critique of Practical Reason, Ak 5:86): passion where pure reason should be. Kant comes closest to admitting that what deserves respect in him is that he can obey, and others ought to be no different._  
_Target: about 70 words._

### `evidence2` · Evidence screen · Round 5: Present evidence

_The player picks an exhibit. Right answer: **"Duty! Thou sublime and mighty name" (Critique of Practical Reason)** (+20; +10 on the second try; -5 for a wrong one)._

**`evidence2.line.1`** · NIETZSCHE  
_Guide: now the climax. Show the passion behind the duty_  
→ 

#### If the player presents the right exhibit

**`evidence2.correct.line.high.1`** · KANT _(if the player has probed well: meter 60+; face: furious)_  
_Guide: Kant near-confession: what deserves respect in him is that he can obey, and others ought to be no different_  
→ 

**`evidence2.correct.line.any.1`** · KANT _(face: indignant)_  
_Guide: rallies, a hymn is merely rhetoric_  
→ 

**`evidence2.correct.aside`** · NIETZSCHE, WHISPERING  
_Guide: there it is, section 187_  
→ 

#### If the player presents a wrong exhibit

**`evidence2.wrong.line.1`** · KANT _(face: smug)_  
_Guide: Kant gloats_  
→ 

#### If the player is wrong twice

**`evidence2.fail.line.1`** · KANT  
_Guide: re-masks completely_  
→ 

## 10. Closing statement and the jury's return

_The player picks one of three closings (no reply: the closing itself is the line). The jury returns._  
_Target: about 100 words._

### `closing` · Courtroom (wide shot) · Closing statement

**`closing.line.1`** · THE JUDGE  
_Guide: counsel, your closing statement_  
→ 

#### Question 1 — MOTIVE (+13, ends the round)

**`closing.q1.question`** · QUESTION (the player asks)  
_Guide: MOTIVE closing: the rule is Kant's need to obey and be obeyed_  
→ 

**`closing.q1.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: closed on section 187_  
→ 

#### Question 2 — MOTIVE (+8, ends the round)

**`closing.q2.question`** · QUESTION (the player asks)  
_Guide: MOTIVE-lite closing: Kant's temperament shaped his rule_  
→ 

**`closing.q2.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: close, but missed obedience_  
→ 

#### Question 3 — LOGIC (+6, ends the round)

**`closing.q3.question`** · QUESTION (the player asks)  
_Guide: LOGIC closing: the murderer at the door refutes him_  
→ 

**`closing.q3.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
_Guide: refutation, not exposure_  
→ 

### `jury_return` · Courtroom (wide shot)

**`jury_return.line.1`** · THE JUDGE  
_Guide: the jury has returned. Has it reached a verdict?_  
→ 

## 11. Exhibit captions and notes

_Each exhibit's caption shows on its card and under it on the easel. The note is Nietzsche's line about it on the end-screen transcript. The drawings themselves are already made; titles are factual, change them only if needed._

### `exhibit.pinto_memo` · Exhibit A: Ford Pinto cost-benefit memo (1973) (LOGIC)

**`exhibit.pinto_memo.caption`** · CAPTION  
_Guide: caption: ~$200,725 per fatality_  
→ 

**`exhibit.pinto_memo.note`** · NIETZSCHE'S NOTE  
_Guide: Nietzsche note: why the Pinto memo is the trigger, not the evidence against Kant_  
→ 

### `exhibit.venn` · Venn diagram: What Reason Commands / What Kant Prefers (MOTIVE)

**`exhibit.venn.caption`** · CAPTION  
_Guide: caption: the two circles almost overlap_  
→ 

**`exhibit.venn.note`** · NIETZSCHE'S NOTE  
_Guide: Nietzsche note: the rule and the man's preferences coincide_  
→ 

### `exhibit.duty_hymn` · "Duty! Thou sublime and mighty name" (Critique of Practical Reason) (MOTIVE)

**`exhibit.duty_hymn.caption`** · CAPTION  
_Guide: caption: passion where pure reason should be_  
→ 

**`exhibit.duty_hymn.note`** · NIETZSCHE'S NOTE  
_Guide: Nietzsche note: a hymn is an affect, not a deduction_  
→ 

### `exhibit.murderer_door` · The murderer at the door (1797 essay on lying) (LOGIC)

**`exhibit.murderer_door.caption`** · CAPTION  
_Guide: caption: decoy, a logic attack_  
→ 

**`exhibit.murderer_door.note`** · NIETZSCHE'S NOTE  
_Guide: Nietzsche note: good philosophy, wrong question_  
→ 

### `exhibit.formula_table` · Table: the formulas of the categorical imperative compared (LOGIC)

**`exhibit.formula_table.caption`** · CAPTION  
_Guide: caption: decoy, alleged inconsistency_  
→ 

**`exhibit.formula_table.note`** · NIETZSCHE'S NOTE  
_Guide: Nietzsche note: a refuted rule can still be believed_  
→ 

## 12. The verdict

_The foreperson unfolds the paper, then reads the speech for the tier the player earned. Every speech must state the section 187 answer in plain words; lower tiers phrase it as what counsel should have shown._

> **The answer to land:** Nietzsche critiques Kant for proposing a universal moral law without acknowledging the personal motives behind it. The categorical imperative is not a purely objective principle but a reflection of Kant’s own desire for obedience and control; his morality justifies his personal tendencies toward submission and conformity to rules, making it more a psychological reflection than an ethical truth.

### `verdict` · Jury box

#### Tier: A Confession (meter 80+)

**`verdicts.confession.1`** · FOREPERSON  
_Guide: we find A Confession_  
→ 

**`verdicts.confession.2`** · FOREPERSON  
_Guide: section 187 answer in plain words: the universal law reflects Kant's own need to obey and be obeyed_  
→ 

#### Tier: A Symptom (meter 55+)

**`verdicts.symptom.1`** · FOREPERSON  
_Guide: we find A Symptom_  
→ 

**`verdicts.symptom.2`** · FOREPERSON  
_Guide: section 187 answer, noting the motive showed through in places_  
→ 

#### Tier: An Error (meter 30+)

**`verdicts.error.1`** · FOREPERSON  
_Guide: we find An Error_  
→ 

**`verdicts.error.2`** · FOREPERSON  
_Guide: section 187 answer, phrased as what counsel should have shown_  
→ 

#### Tier: Universal Law (meter 0+)

**`verdicts.law.1`** · FOREPERSON  
_Guide: we find Universal Law_  
→ 

**`verdicts.law.2`** · FOREPERSON  
_Guide: section 187 answer, phrased as what counsel should have shown_  
→
