import type { Form, Lesson, Question, Step } from "../lesson";
import { LINEAR_TASKS } from "../multiplication/math";
import { mathMemes } from "../multiplication/memes";
const ID = "multiplication-heist";
const link = (station: string) => ({ label: "Open the interactive station", href: `#/lessons/${ID}/lesson/${station}` });
const tasks = [
  { id: "whizz", title: "Whizz-Bang circle", text: "Multiples of 4: Whizz. Multiples of 6: Bang. Both: jump and shout Whizz-Bang!", notes: "6 minutes. Common multiples begin 12,24,36. Circle elimination restarts at 1 from the next person after a missed cue; the teacher manages who sits out. Practice mode keeps the same number for another try. Seated claps or raised hands work too. Change triggers to 6 and 9 for a challenge: least common multiple 18." },
  { id: "war", title: "Multiplication War: Extreme Edition", text: "Three cards. Six arrangements. Which gives the largest product?", notes: "10 minutes. Four copies each of 1–9,36 cards; aces 1, remove tens/face cards. Both players draw 3. Build a two-digit number × remaining digit, estimate, calculate, then check. Winner takes six plus any tie pot. Final unresolved tie pot remains unclaimed/shared. Example 4,7,8: maximum 74×8=592, narrowly above 84×7=588. Cards are dealt without replacement. All six arrangements can be inspected after the round." },
  { id: "area", title: "The area engine", text: "24 × 38 = (20 + 4)(30 + 8). Build it before you calculate it.", notes: "8 minutes. Partial products 600,160,120,32; total 912. Move sliders 12–99 and tap each partial-product tile to reveal. Zero-area sections disappear when a factor ends in zero. Equivalent distributive methods are welcome. Explain the ×30 row in long multiplication through place value." },
  { id: "vault", title: "The four-lock escape room", text: "A stadium. Missing digits. A gaming score. A factor riddle. Show the working, then crack the code.", notes: "18 minutes. Clue 1:24×38=912 seats; price 15 is irrelevant; hundreds digit 9. Revenue extension 13,680. Clue 2:54×39=486+1620=2106; missing boxes 5,9,8,6,0; tens digit of first factor 5. Clue 3:145×45×3=19,575, which beats 19,500 by 75; ones digit 5. Minimum whole minutes/day over 3 days to beat 19,500 is 45. Clue 4:two-digit multiple of 9, digit product 18, tens smaller than ones →36 uniquely; ones digit 6. CODE 9556. All four clues must be solved before code entry succeeds. Teams 3–4 rotate calculator, modeller, checker and code keeper. No automatic countdown." },
  { id: "equations", title: "The equation lab", text: "Balance linear equations. Factor quadratics. Solve a simultaneous system.", notes: "20 minutes. Complete one linear task and one quadratic OR system. Add 15–25 minutes to solve every expert task. Linear answers 19,29/4,10. For 4(x+3)=3x+31: expand, subtract 3x, subtract 12. Fraction task: multiply by 4 →6x−15=2x+14 →4x=29 →x29/4. Expert:8x−23=3x+27 →5x50 →x10. Quadratics: x²−7x+12=(x−3)(x−4), roots 3,4. Expert 2x²−7x+3=(2x−1)(x−3), roots 1/2,3. System 3x+2y=23;2x−y=6. A+2B gives 7x35; x5,y4. Or A−(3/2)B gives(7/2)y14. Exact checks require both roots/conditions or both equations; graph probes support reasoning. The balance uses signed expression values, not physical masses." },
  { id: "headsup", title: "Heads Up: inverse operations", text: "Your number × 7 = 56. What is the hidden number?", notes: "6 minutes. Answer 8; divide 56 by 7. Guesser faces away from screen. Read one clue at a time; use physical cards if wanted. Invite 2–3 students. Optional algebra clues reverse addition/subtraction and multiplication. Hidden numbers 1–12. Explanations count more than speed. Total core 75 minutes including 7 minutes transitions; choose advanced algebra by readiness." },
];
const quiz: Question[] = [
  { id: "q-common", type: "open", q: "What is the least common multiple of 4 and 6? Explain.", model: "12: it is the first positive number divisible by both 4 and 6.", accept: ["12 with a correct multiple/factor explanation."] },
  { id: "q-war", type: "open", q: "Use 4,7,8 once each: what arrangement maximises two-digit number × digit?", model: "74×8=592. Compare all six arrangements.", accept: ["74×8=592; explanation or complete arrangement comparison."] },
  { id: "q-seats", type: "open", q: "A venue has 24 rows of 38 seats. Find the seats and the revenue at$15 per ticket if every seat sells.", model: "912 seats; $13,680 revenue.", accept: ["24×38=912 and 912×15=13,680, with units."] },
  { id: "q-linear", type: "open", q: "Solve 4(x+3)=3x+31 and verify in the original equation.", model: "x=19; both sides equal 88.", accept: ["Equivalent balanced steps to 19, then 4×22=88 and 57+31=88."] },
  { id: "q-fraction", type: "open", q: "Solve 3(2x−5)/4=(x+7)/2 exactly.", model: "x=29/4=7.25. Both sides=57/8.", accept: ["Multiply by 4, collect terms to 4x29, exact answer 29/4."] },
  { id: "q-advanced", type: "open", q: "Choose: solve 2x²−7x+3=0 OR solve 3x+2y=23,2x−y=6. Explain your check.", model: "Quadratic roots 1/2 and 3; factors(2x−1)(x−3). Systemx 5,y4; substitutes into both equations.", accept: ["Either complete pair with correct factoring/substitution or elimination reasoning; one team point per round."] },
];
const form: Form = {
  title: "Multiplication Heist · Mission sheets", subtitle: "Multiply, investigate and prove · confident upper-primary / secondary", mission: "Record a model and a reason, not only an answer. Choose core or expert algebra with your teacher.", footer: "The Multiplication Heist · show the method and check the original problem",
  pages: [
    { title: "Circle + card battle", blocks: [
      { layout: "inline", fields: [{ id: "team", label: "Team / name" }, { id: "roles", label: "Today's roles" }] },
      { layout: "lines", title: "Whizz-Bang", fields: [{ id: "common", label: "First three positive common multiples of 4 and 6" }, { id: "common-why", label: "Why does the first one trigger both?", lines: 2 }] },
      { layout: "table", title: "Three cards, six arrangements", intro: "Use 4,7,8. Write every two-digit number×remaining digit, and calculate.", fields: Array.from({ length: 6 }, (_, i) => ({ id: `permutation-${i}`, label: `Arrangement${i + 1}` })) },
      { layout: "lines", fields: [{ id: "maximum", label: "Maximum product and why", lines: 2 }, { id: "war-own", label: "Our own deal: cards, chosen products, winner", lines: 2 }] },
    ] },
    { title: "Area + concert vault clue", blocks: [
      { layout: "list", items: ["Model 24×38 by splitting both factors into tens and ones.", "A venue has 24 rows of 38 seats. Tickets cost$15. Find the number of seats.", "Lock 1: hundreds digit of the seat total. Extra: sold-out revenue."] },
      { layout: "drawing", title: "Draw and label the four regions" },
      { layout: "table", fields: [{ id: "partial-600", label: "20×30" }, { id: "partial-160", label: "20×8" }, { id: "partial-120", label: "4×30" }, { id: "partial-32", label: "4×8" }] },
      { layout: "lines", fields: [{ id: "seats", label: "Seats / lock 1 digit" }, { id: "revenue", label: "Extra: revenue and units" }] },
    ] },
    { title: "Missing digits + gamer clue", blocks: [
      { layout: "list", title: "Lock 2", items: ["Fill five boxes in this multiplication:", "First factor: □4. Second factor:3□.", "Units partial product:4□6. Tens partial product:1□20.", "Total:21□6. Lock 2 uses the tens digit of the first factor."] },
      { layout: "lines", fields: [{ id: "missing", label: "Completed multiplication and both partial products", lines: 4 }] },
      { layout: "list", title: "Lock 3", items: ["Leo earns 145 points/minute for 45 minutes/day over 3 days.", "Does he beat 19,500? Give his total and the winning margin.", "Lock 3 uses the ones digit of his total. Extra: minimum whole minutes/day needed to beat the score over 3 days."] },
      { layout: "lines", fields: [{ id: "gamer", label: "Calculation, comparison, margin and code digit", lines: 4 }] },
    ] },
    { title: "Riddle + vault", blocks: [
      { layout: "list", title: "Lock 4", items: ["I am a two-digit multiple of 9.", "My digits multiply to 18.", "My tens digit is smaller than my ones digit.", "Lock 4 uses the ones digit. Explain why 63 fails."] },
      { layout: "lines", fields: [{ id: "riddle", label: "Number and proof of all three constraints", lines: 4 }, { id: "code", label: "Four code digits in lock order" }, { id: "checks", label: "How our checker verified the clues", lines: 3 }] },
      { layout: "lines", title: "Heads Up", fields: [{ id: "headsup", label: "Invent two product clues for the same hidden number", lines: 3 }, { id: "inverse", label: "Which inverse operation finds the number?", lines: 2 }] },
    ] },
    { title: "Balance equations", blocks: [
      ...LINEAR_TASKS.map(t => ({ layout: "lines" as const, title: t.label, intro: t.original, fields: [{ id: `algebra-${t.id}`, label: "Equivalent operations and exact solution", lines: 4 }, { id: `verify-${t.id}`, label: "Substitution into the original equation", lines: 1 }] })),
    ] },
    { title: "Expert proof lab", blocks: [
      { layout: "lines", title: "Quadratics", intro: "Core:x²−7x+12=0. Expert:2x²−7x+3=0. Find both roots and factor to prove them.", fields: [{ id: "quadratics", label: "Factors, both roots, and check", lines: 5 }] },
      { layout: "drawing", title: "Sketch the graph; label axes and roots" },
      { layout: "lines", title: "Simultaneous equations", intro: "A:3x+2y=23. B:2x−y=6. Choose k so A + kB eliminates a variable.", fields: [{ id: "system", label: "Elimination, solution pair and check in BOTH equations", lines: 4 }] },
      { layout: "lines", title: "Exit", fields: [{ id: "reflection", label: "A visual model that helped me, and why", lines: 2 }] },
    ] },
  ],
};
const steps: Step[] = [
  { id: "intro", kind: "big", phase: "Mission brief", title: "The Multiplication Heist", text: "A maths workshop with a real escape vault and an expert equation lab.", sub: "Assumed confident upper-primary / secondary · core 75 min; all expert proofs add 15–25 min", link: link("whizz"), meme: mathMemes.factor, notes: "Follow the supplied sequence: Whizz-Bang 6 min; card battle 10; visual multiplication 8; vault 18; equation lab 20; Heads Up 6; transitions 7. Advance algebra by readiness. The riddle and missing-digit clue have been repaired and checked for uniqueness. All diagrams are original code-based visualisations; no external video is necessary." },
  ...tasks.map((t): Step => ({ id: t.id, kind: "big", phase: "Interactive station", title: t.title, text: t.text, link: link(t.id), notes: t.notes })),
  { id: "linear-challenge", kind: "big", phase: "Hard maths", title: "Brackets and fractions", list: LINEAR_TASKS.map(t => t.original), link: link("equations"), meme: mathMemes.equation, notes: tasks[4].notes },
  { id: "quadratic-challenge", kind: "big", phase: "Expert maths", title: "Two roots. Two conditions.", list: ["x² −7x +12 =0", "2x² −7x +3 =0", "a(x−r)(x−s)=ax²−a(r+s)x+ars"], link: link("equations"), notes: tasks[4].notes },
  { id: "system-challenge", kind: "big", phase: "Expert maths", title: "One point. Both equations.", list: ["3x +2y =23", "2x −y =6", "Add a multiple of row B to row A. Which variable disappears?"], link: link("equations"), notes: tasks[4].notes },
  { id: "exit", kind: "discuss", phase: "Reflect", title: "Prove you solved it", prompts: ["Which visual model helped you most?", "What mistake did you catch, and how?"], starters: ["I split the factors because…", "Both sides stayed equal because…", "I checked by substituting…"], notes: "Exit ticket. Value clear working, units, exact arithmetic and checking. Opinions are not automatically graded." },
];
const lesson: Lesson = { id: ID, subject: "maths", icon: "🔐", cover: { art: "vault", accent: "#176a80" }, kicker: "MATHS · MULTIPLICATION + ALGEBRA", title: "The Multiplication Heist", subtitle: "Card battles, a four-lock vault and an expert equation lab", summary: "Six interactive stations: Whizz-Bang, a real 36-card battle, proportional area models, repaired escape clues, balanced linear equations, quadratic graphs, simultaneous equations and Heads Up.", meta: "Confident upper-primary / secondary ·75 min + expert extensions", multiplicationLab: true, steps, quiz, form, celebration: mathMemes.solution,
  related: [{ id: "addition-adventure", label: "Earlier maths: Number Explorers" }, { id: "supermarket-challenge", label: "Earlier maths: Supermarket Challenge" }],
  sources: [
    { label: "Original classroom problems and mathematical models", url: "#/lessons/multiplication-heist/lesson/area", supports: "Adapted from the teacher's supplied outline. Concert and gamer arithmetic retained; explicit digit extraction added. Missing multiplication and riddle repaired for unique solutions. Linear, quadratic and simultaneous extensions are original. Models use SVG, exact rational arithmetic and substitution checks; no external library or video required." },
    ...Object.entries(mathMemes).map(([key, m]) => ({ label: `Reaction image: ${key} · ${m.credit}`, url: m.source!, supports: `${m.licence}. Existing local still with original teaching caption: “${m.caption}”. Used for reaction breaks and optional vocabulary pop-ups. No source image edits.` })),
  ],
};
export default lesson;
