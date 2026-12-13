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
→ Come in, {name}, and mind the books. Tomorrow you cross-examine Immanuel Kant, the philosopher who says one moral law binds everybody.

**`chambers_intro.line.2`** · NIETZSCHE  
→ Read section 187 of my book, Beyond Good and Evil, tonight. A morality is a kind of sign language: it shows what its creator feels. Some justify the man who made them, and some calm him down.

**`chambers_intro.line.3`** · NIETZSCHE _(face: scheming)_  
→ Remember, don’t argue about whether his rule is true. He enjoys that. Ask what it tells us about the man who needs it.

### `chambers_tutorial` · Nietzsche's chambers · Tutorial

**`chambers_tutorial.line.1`** · NIETZSCHE  
→ Practise on me. I’m a respectable gentleman and I say it is never acceptable to lie. What do you ask?

#### Question 1 — MOTIVE (+0, ends the round)

**`chambers_tutorial.q1.question`** · QUESTION (the player asks)  
→ Why does it matter so much to you?

**`chambers_tutorial.q1.reply.any.1`** · NIETZSCHE  
→ Good work. Now I am forced to talk about myself. Do that to Kant.

**`chambers_tutorial.q1.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ You went straight for the man. I was pleased.

#### Question 2 — LOGIC (+0, ends the round)

**`chambers_tutorial.q2.question`** · QUESTION (the player asks)  
→ What if a lie would save a life?

**`chambers_tutorial.q2.reply.any.1`** · NIETZSCHE  
→ A fair point, but Kant has already written an essay answering it. Ask WHY he wants the rule.

**`chambers_tutorial.q2.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ A decent objection, but we learnt nothing about the man.

### `chambers_outro` · Nietzsche's chambers

**`chambers_outro.line.1`** · NIETZSCHE  
→ I’ll be whispering from the gallery. Watch the meter: it climbs fastest when he gives himself away.

## 2. The court opens

_The judge opens The People v. the Categorical Imperative. Exhibit A (the cost-benefit memo) is entered as the trigger for the trial, not as the defendant. Kant is sworn in and states the rule: humanity has dignity, not a price (Kant, Groundwork, 1785)._  
_Target: about 80 words._

### `court_open` · Courtroom (wide shot)

**`court_open.line.1`** · THE JUDGE _(sound: gavel)_  
→ Order in the court! This is The People v. the Categorical Imperative. The People enter Exhibit A, an internal memo from the Ford Motor Company.

### `exhibit_a` · Evidence screen

**`exhibit_a.line.1`** · THE JUDGE  
→ In 1973 this memo weighed the cost of a car safety fix against lives saved, and priced each death at $200,725. May a human life be given a price? Our witness says he has a law about that.

### `kant_sworn` · Witness stand (close-up)

_Kant's face at the start: smug._

**`kant_sworn.line.1`** · CLERK  
→ Immanuel Kant, do you swear to tell the truth, the whole truth and nothing but the truth?

**`kant_sworn.line.2`** · KANT  
→ Always. I can never lie! Things have a price because they can be replaced. A person can't be, so a person has dignity, not a price.

**`kant_sworn.line.3`** · NIETZSCHE _(whispering, face: scheming)_  
→ There's his rule. Don't argue with it. Find the man who needs it.

## 3. Round 1: Why this rule?

_Kant gives textbook answers. The motive line draws out his Pietist upbringing (his mother; the Collegium Fridericianum)._  
_Target: about 150 words._

### `round1` · Witness stand (close-up) · Round 1: Why this rule?

_Kant's face at the start: lecturing._

**`round1.line.1`** · KANT  
→ You may ask me about my law. Enjoy this privilege.

#### Question 1 — MOTIVE (+6, opens a follow-up)

**`round1.q1.question`** · QUESTION (the player asks)  
→ Who first taught you to obey a rule?

**`round1.q1.reply.any.1`** · KANT  
→ My mother was a Pietist, a very strict kind of Protestant. My school, the Collegium Fridericianum, was Pietist too. They shaped me at first, I suppose, but reason did the rest.

**`round1.q1.aside`** · NIETZSCHE, WHISPERING _(reacts to this question)_  
→ Good, he has brought his mother into it. Keep going.

**`round1.q1.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ You asked how the rule got into him.

#### Follow-up question 1.1 — MOTIVE (+6, ends the round)

**`round1.q1.1.question`** · QUESTION (the player asks)  
→ What did that school praise a child for?

**`round1.q1.1.reply.any.1`** · KANT  
→ Doing as I was told of course! I was praised often.

**`round1.q1.1.aside`** · NIETZSCHE, WHISPERING _(reacts to this question)_  
→ He’s still proud of it!

**`round1.q1.1.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ At a young age he learnt that obedience made him worth something.

#### Follow-up question 1.2 — LOGIC (+2, ends the round)

**`round1.q1.2.question`** · QUESTION (the player asks)  
→ Doesn’t your argument stand regardless of your childhood?

**`round1.q1.2.reply.any.1`** · KANT  
→ Thank you! It would be just as sound if wolves had raised me (provided that they were rational of course)!

**`round1.q1.2.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ You let him separate the rule from himself.

#### Question 2 — LOGIC (+5, ends the round)

**`round1.q2.question`** · QUESTION (the player asks)  
→ How do you test whether a rule is moral?

**`round1.q2.reply.any.1`** · KANT  
→ Gladly! Take the rule you're acting on, your maxim, and ask whether everyone could follow it as a law. I have brought nine examples.

**`round1.q2.aside`** · NIETZSCHE, WHISPERING _(reacts to this question)_  
→ Nine! You’ve given him a lecture hall!

**`round1.q2.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ You asked about the test, he enjoyed answering an easy question.

### `meter_check1` · Witness stand (close-up)

**`meter_check1.line.low.1`** · NIETZSCHE _(if the player has probed little so far: meter under 8; whispering, the meter glows, face: groan)_  
→ Glance at the meter, {name}. It has barely moved. Arguments don't fill it; the man does.

**`meter_check1.line.mid.1`** · NIETZSCHE _(if the player has probed fairly well: meter 8–11; whispering, the meter glows)_  
→ Check the meter. It's climbing, but you let him slip back into theory.

**`meter_check1.line.high.1`** · NIETZSCHE _(if the player has probed well: meter 12+; whispering, the meter glows, face: pleased)_  
→ Look at the meter climb. That's the man showing through. Keep pulling.

## 4. Round 2: How does it feel?

_What holding the rule feels like. The clockwork daily walk (the neighbours-set-their-clocks story is a legend: Kant can boast about it, but don't state it as fact). A morality that calms its creator._  
_Target: about 150 words._

### `round2` · Witness stand (close-up) · Round 2: How does it feel?

_Kant's face at the start: indignant._

**`round2.line.1`** · THE JUDGE  
→ Counsel will now ask the witness how it feels to hold his law.

**`round2.line.2`** · KANT  
→ Counsel wishes to discuss petty feelings in a court of reason! I would sooner discuss my laundry, or the weather! This is a disgrace!

#### Question 1 — MOTIVE (+6, opens a follow-up)

**`round2.q1.question`** · QUESTION (the player asks)  
→ Why is your famous daily walk never a minute late?

**`round2.q1.reply.any.1`** · KANT  
→ They say my neighbours set their clocks by me. I like an orderly day. It calms me.

**`round2.q1.aside`** · NIETZSCHE, WHISPERING _(reacts to this question)_  
→ Exactly! Some moralities calm the man who made them.

**`round2.q1.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ You asked about his walk and found his temperament.

#### Follow-up question 1.1 — MOTIVE (+6, ends the round)

**`round2.q1.1.question`** · QUESTION (the player asks)  
→ Does your moral law keep disorder away too?

**`round2.q1.1.reply.any.1`** · KANT _(face: indignant)_  
→ What an outrageous question! Naturally one sleeps better when everything is governed by law. Who wouldn’t!

**`round2.q1.1.aside`** · NIETZSCHE, WHISPERING _(reacts to this question)_  
→ Most people read a novel before night. He reads the categorical imperative!

**`round2.q1.1.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ He admitted that the law helps his peace of mind.

#### Follow-up question 1.2 — LOGIC (+2, ends the round)

**`round2.q1.2.question`** · QUESTION (the player asks)  
→ Do you think your walk is a moral duty?

**`round2.q1.2.reply.any.1`** · KANT  
→ Of course not. One slides into a habit, but one does duty out of respect for the law.

**`round2.q1.2.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ You let him lecture. He had been talking about himself.

#### Question 2 — LOGIC (+5, ends the round)

**`round2.q2.question`** · QUESTION (the player asks)  
→ You've written your law in three different ways. Are you sure they agree?

**`round2.q2.reply.any.1`** · KANT  
→ They are one law seen from three sides, as I explained in my book of 1785. Next.

**`round2.q2.aside`** · NIETZSCHE, WHISPERING _(reacts to this question)_  
→ You’d get a doctorate for that. I wanted a confession.

**`round2.q2.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ You compared the formulas, and he sent you a book.

## 5. Spot the slip: his day

_Kant describes his routine. One phrase gives away the feeling behind the rule._  
_Target: about 70 words._

### `slip1` · Witness stand (close-up) · Spot the slip: a day in Königsberg

_Right phrase: +8 (+4 on the second try); wrong phrase: -3. Two misses reveal the slip._

**`slip1.title`** · RECORD HEADING _(shown above the testimony)_  
→ Testimony of Immanuel Kant: on his day

#### Kant's testimony (mark the slip with {{double braces}})

**`slip1.testimony.1`** · KANT, TESTIFYING  
→ My servant wakes me just before five, and I take weak tea with one pipe.

**`slip1.testimony.2`** · KANT, TESTIFYING  
→ I teach, I dine with friends, I walk alone. {{I feel safe when nothing has moved.}}

#### If the player finds the slip

**`slip1.correct.line.1`** · KANT _(face: indignant)_  
→ Did I say safe? I was talking about the furniture moving. One could trip.

**`slip1.correct.aside`** · NIETZSCHE, WHISPERING  
→ That's the sign-language of the affects, in his own words.

#### If the player clicks a wrong phrase

**`slip1.wrong.line.1`** · KANT _(face: smug)_  
→ This is simply what happens. Ask my servant.

#### If the player misses twice (the slip is revealed)

**`slip1.fail.line.1`** · NIETZSCHE  
→ It was “I feel safe.” He was listing facts and a feeling got in. Order brings him comfort.

**`slip1.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ He needs order to feel safe.

## 6. Round 3: Present evidence

_The right exhibit is the Venn diagram (What Reason Commands / What Kant Prefers, almost identical). Kant's composure cracks._  
_Target: about 50 words._

### `evidence1` · Evidence screen · Round 3: Present evidence

_The player picks an exhibit. Right answer: **Venn diagram: What Reason Commands / What Kant Prefers** (+15; +8 on the second try; -5 for a wrong one)._

**`evidence1.line.1`** · NIETZSCHE  
→ He says his own tastes have no say in the law. Show the jury how well his reason and his tastes get on.

#### If the player presents the right exhibit

**`evidence1.correct.line.1`** · KANT _(face: irritated)_  
→ A coincidence! Reason commanded it, and I happened to want it already. Who drew these infernal circles?

#### If the player presents a wrong exhibit

**`evidence1.wrong.line.1`** · KANT _(face: smug)_  
→ And what does that prove about me? Nothing! Do try another.

#### If the player is wrong twice

**`evidence1.fail.line.1`** · THE JUDGE  
→ We shall move on, counsel. The easel is only borrowed.

### `meter_check2` · Witness stand (close-up)

**`meter_check2.line.low.1`** · NIETZSCHE _(if the player has probed little so far: meter under 25; whispering, the meter glows, face: groan)_  
→ The meter is still low. Stop debating his law and ask about him.

**`meter_check2.line.mid.1`** · NIETZSCHE _(if the player has probed fairly well: meter 25–39; whispering, the meter glows)_  
→ Check the meter: he's cracking. Now ask whose reason this really is.

**`meter_check2.line.high.1`** · NIETZSCHE _(if the player has probed well: meter 40+; whispering, the meter glows, face: pleased)_  
→ Look at that meter! He's nearly showing himself. Don't let up now.

## 7. Round 4: Whose reason?

_“Who must obey this law?” “Everyone.” “Who gives it?” “Reason.” “Whose reason?”_  
_Target: about 140 words._

### `round4` · Witness stand (close-up) · Round 4: Whose reason?

_Kant's face at the start: irritated._

**`round4.line.1`** · KANT  
→ I shall put this simply, for counsel's sake. Everyone must obey the moral law, and reason gives it to us.

#### Question 1 — MOTIVE (+6, opens a follow-up)

**`round4.q1.question`** · QUESTION (the player asks)  
→ Whose reason?

**`round4.q1.reply.any.1`** · KANT  
→ Everybody’s! I found it in myself, if you must know. I resent the question.

**`round4.q1.aside`** · NIETZSCHE, WHISPERING _(reacts to this question)_  
→ Two words, and he’s sweating. Stay on this.

**`round4.q1.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ You asked who gives the law, and found Kant.

#### Follow-up question 1.1 — MOTIVE (+6, ends the round)

**`round4.q1.1.question`** · QUESTION (the player asks)  
→ So we must all obey what you found in yourself?

**`round4.q1.1.reply.any.1`** · KANT _(face: furious)_  
→ Yes! I obey it every day without complaint! Why should it be any different for you?

**`round4.q1.1.aside`** · NIETZSCHE, WHISPERING _(reacts to this question)_  
→ That’s section 187 of my book, nearly word for word. He ought to cite me!

**`round4.q1.1.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ He obeys, so others ought to be no different.

#### Follow-up question 1.2 — LOGIC (+2, ends the round)

**`round4.q1.2.question`** · QUESTION (the player asks)  
→ Surely your reason is the same as mine?

**`round4.q1.2.reply.any.1`** · KANT  
→ By definition. If it varied, it would be taste. What a relief to have a proper question.

**`round4.q1.2.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ You let him swap his own reason for everyone’s.

#### Question 2 — LOGIC (+5, ends the round)

**`round4.q2.question`** · QUESTION (the player asks)  
→ Do you think reason alone can make anybody act?

**`round4.q2.reply.any.1`** · KANT  
→ It can, with no help from desire. First, we must define the will. I will begin my lecture now; prepare to take notes for the next 40 minutes.

**`round4.q2.aside`** · NIETZSCHE, WHISPERING _(reacts to this question)_  
→ You’ve let him off! Wake me up when he’s done.

**`round4.q2.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ A serious question about the will. I wanted his.

## 8. Spot the slip: on obedience

_Kant explains who must obey. One phrase shows he needs others to obey as he does._  
_Target: about 70 words._

### `slip2` · Witness stand (close-up) · Spot the slip: on obedience

_Right phrase: +8 (+4 on the second try); wrong phrase: -3. Two misses reveal the slip._

**`slip2.title`** · RECORD HEADING _(shown above the testimony)_  
→ Testimony of Immanuel Kant: on obedience

#### Kant's testimony (mark the slip with {{double braces}})

**`slip2.testimony.1`** · KANT, TESTIFYING  
→ The law binds a prince as it binds his cook, and I claim no exception for myself.

**`slip2.testimony.2`** · KANT, TESTIFYING  
→ I have obeyed it for many years, whatever I preferred. {{I could not bear to see others let off.}}

#### If the player finds the slip

**`slip2.correct.line.1`** · KANT _(face: indignant)_  
→ I mean that it would be unjust! I can bear things perfectly well!

**`slip2.correct.aside`** · NIETZSCHE, WHISPERING  
→ Pure reason, he says, and yet he can't bear to see anyone get out of obeying.

#### If the player clicks a wrong phrase

**`slip2.wrong.line.1`** · KANT _(face: smug)_  
→ Quite accurate. I believe I have published it.

#### If the player misses twice (the slip is revealed)

**`slip2.fail.line.1`** · NIETZSCHE  
→ Look at “I could not bear.” He obeys, and it would hurt him to watch you do less.

**`slip2.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ His own obedience isn’t enough. He needs yours as well.

## 9. Round 5 (climax): Present evidence

_The right exhibit is the hymn to duty (“Duty! Thou sublime and mighty name…”, Critique of Practical Reason, 1788): passion where pure reason should be. Kant comes closest to admitting that what deserves respect in him is that he can obey, and others ought to be no different._  
_Target: about 70 words._

### `evidence2` · Evidence screen · Round 5: Present evidence

_The player picks an exhibit. Right answer: **"Duty! Thou sublime and mighty name" (Critique of Practical Reason)** (+20; +10 on the second try; -5 for a wrong one)._

#### If the player presents the right exhibit

**`evidence2.correct.line.high.1`** · KANT _(if the player has probed well: meter 60+; face: furious)_  
→ Yes, I love Duty! I can obey, and that is what deserves respect in me! You ought to be no different!

**`evidence2.correct.line.any.1`** · KANT _(face: indignant)_  
→ A flourish! Every long book is allowed one. The argument resumes directly afterwards.

**`evidence2.correct.aside`** · NIETZSCHE, WHISPERING  
→ He wrote Duty a love letter. It’s just as I said in section 187.

#### If the player presents a wrong exhibit

**`evidence2.wrong.line.1`** · KANT _(face: smug)_  
→ Is that all? I would have been worried, if I had feelings.

#### If the player is wrong twice

**`evidence2.fail.line.1`** · KANT  
→ Then we are finished. The law stands, and I shall be in time for my walk.

## 10. Closing statement and the jury's return

_The player picks one of three closings (no reply: the closing itself is the line). The jury returns._  
_Target: about 100 words._

### `closing` · Courtroom (wide shot) · Closing statement

**`closing.line.1`** · THE JUDGE  
→ Counsel, your closing statement. Make one point, please. The jury would like its supper.

#### Question 1 — MOTIVE (+13, ends the round)

**`closing.q1.question`** · QUESTION (the player asks)  
→ Kant's universal law is his own need to obey, turned into a rule everyone else must follow.

**`closing.q1.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ That is my section 187. I couldn’t have put it better.

#### Question 2 — MOTIVE (+8, ends the round)

**`closing.q2.question`** · QUESTION (the player asks)  
→ Kant is a man who likes order and routine in his own life.

**`closing.q2.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ Very close, but you left out obedience.

#### Question 3 — LOGIC (+6, ends the round)

**`closing.q3.question`** · QUESTION (the player asks)  
→ Kant won’t let us lie, even to a murderer.

**`closing.q3.note`** · NIETZSCHE'S NOTE _(shown on the end-screen transcript)_  
→ Kant heard that objection and kept the rule. Ask why.

### `jury_return` · Courtroom (wide shot)

**`jury_return.line.1`** · THE JUDGE  
→ The jury has returned. Have you reached a verdict? And will somebody please wake the clerk!

## 11. Exhibit captions and notes

_Each exhibit's caption shows on its card and under it on the easel. The note is Nietzsche's line about it on the end-screen transcript. The drawings themselves are already made; titles are factual, change them only if needed._

### `exhibit.pinto_memo` · Exhibit A: Ford Pinto cost-benefit memo (1973) (LOGIC)

**`exhibit.pinto_memo.caption`** · CAPTION  
→ Ford’s 1973 cost-benefit memo. Each death is entered at $200,725.

**`exhibit.pinto_memo.note`** · NIETZSCHE'S NOTE  
→ It started the trial, it says nothing about Kant.

### `exhibit.venn` · Venn diagram: What Reason Commands / What Kant Prefers (MOTIVE)

**`exhibit.venn.caption`** · CAPTION  
→ Two circles, you have to squint to see any difference.

**`exhibit.venn.note`** · NIETZSCHE'S NOTE  
→ Reason commanded exactly what he already liked.

### `exhibit.duty_hymn` · "Duty! Thou sublime and mighty name" (Critique of Practical Reason) (MOTIVE)

**`exhibit.duty_hymn.caption`** · CAPTION  
→ Kant stops arguing and writes a passionate hymn to Duty. That's feeling, not pure reason.

**`exhibit.duty_hymn.note`** · NIETZSCHE'S NOTE  
→ Nobody deduces a hymn. He felt this.

### `exhibit.murderer_door` · The murderer at the door (1797 essay on lying) (LOGIC)

**`exhibit.murderer_door.caption`** · CAPTION  
→ A murderer wants to find your friend. Kant says you may not lie.

**`exhibit.murderer_door.note`** · NIETZSCHE'S NOTE  
→ Good philosophy, but we were asking about the man.

### `exhibit.formula_table` · Table: the formulas of the categorical imperative compared (LOGIC)

**`exhibit.formula_table.caption`** · CAPTION  
→ Kant’s formulas side by side, with alleged disagreements in red.

**`exhibit.formula_table.note`** · NIETZSCHE'S NOTE  
→ People go on believing refuted rules. I ask why.

## 12. The verdict

_The foreperson unfolds the paper, then reads the speech for the tier the player earned. Every speech must state the section 187 answer in plain words; lower tiers phrase it as what counsel should have shown._

> **The answer to land:** Nietzsche critiques Kant for proposing a universal moral law without acknowledging the personal motives behind it. The categorical imperative is not a purely objective principle but a reflection of Kant’s own desire for obedience and control; his morality justifies his personal tendencies toward submission and conformity to rules, making it more a psychological reflection than an ethical truth.

### `verdict` · Jury box

#### Tier: A Confession (meter 80+)

**`verdicts.confession.1`** · FOREPERSON  
→ We find Kant's moral law, the categorical imperative, to be A Confession. Counsel got the professor to tell us why he wanted it.

**`verdicts.confession.2`** · FOREPERSON  
→ His universal law justifies his own need for obedience and control. It shows us his psychology, and he presented it as objective truth.

#### Tier: A Half-Confession (meter 55+)

**`verdicts.symptom.1`** · FOREPERSON  
→ We find it to be A Half-Confession. Now and then we saw the man behind the law, usually when he got angry.

**`verdicts.symptom.2`** · FOREPERSON  
→ Kant never admitted his motive, but it showed. His universal law reflects his own wish to obey rules and have others obey them.

#### Tier: An Error (meter 30+)

**`verdicts.error.1`** · FOREPERSON  
→ We find it to be An Error. Counsel argued well against the rule, but we still don’t know why Kant believes it.

**`verdicts.error.2`** · FOREPERSON  
→ Counsel should have shown us the motive. Kant is proud that he can obey, and his universal law demands the same of everyone.

#### Tier: Universal Law (meter 0+)

**`verdicts.law.1`** · FOREPERSON  
→ We find it to be Universal Law. We are all bound by it, and Professor Kant taught us to follow it to the letter.

**`verdicts.law.2`** · FOREPERSON  
→ Counsel should have asked about the man. Kant’s law reflects his own need to obey and be obeyed, and he called it pure reason.
