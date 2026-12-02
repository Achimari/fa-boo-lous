import type { Studio } from "../studio/types";

/**
 * School of Rock Part 3 — "Backstage: Save the Show".
 * Everything in the mission (band, songs, rules, Sam's story) is an authored fiction, kept separate from the film.
 * No film dialogue, plot evidence or timestamps are assessed; the teacher may add their own verified clip.
 */
const FICTION = "Fictional backstage mission — the band, songs and rules are invented for this lesson, not taken from the film.";
const SONGS = { record: "“Permanent Record”", breach: "“Breach of Trust”", dedicated: "“Dedicated (to You)”", polka: "“Pushover Polka”", mission: "“Mission: Rock”" };

export const backstage: Studio = {
  look: "rock", name: "Backstage: Save the Show", tagline: "Doors open in 20 minutes. Can your band keep it together?",
  label: "Fiction mission · film facts only from your teacher’s clip",
  activities: [
    {
      id: "warm-up", tag: "★", title: "Word check", doing: "Fill ten gaps fast — the words you’ll need backstage.", minutes: 5, grouping: "pairs", optional: true,
      blocks: [{ id: "retrieval", kind: "retrieval" }],
      vocab: ["substitute teacher", "fraud", "dedicated", "pushover", "give up", "in jeopardy", "selfish", "desperate", "prestigious", "stick up for yourself"],
      teacher: "Optional retrieval from the bingo lesson. Skip it if the class remembers the words well; it is not the lesson’s main task.",
    },
    {
      id: "cold-open", tag: "A", title: "Cold open", doing: "The set list is missing and the band is arguing. Choose your first move.", minutes: 5, grouping: "groups of 4",
      blocks: [{ id: "cold-open-choice", kind: "branch", fiction: FICTION, prompt: "7:40 pm. Doors open at 8. The set list has vanished. Jade (singer) wants to give up. Leo (guitar) wants to improvise a giant solo. Sam (manager) is shouting at everyone. What do you do first?", options: [
        { id: "huddle", label: "Call a 2-minute band huddle: everyone speaks once.", tone: "good", consequence: "Everyone calms down. You lose two minutes, but you find out the real problem: nobody agrees which songs the band can actually play.", words: ["mission", "dedicated"] },
        { id: "solo", label: "Let Leo improvise. Crowds love a solo!", tone: "risky", consequence: "The school representative appears: “If this show runs over, the whole showcase is in jeopardy.” Leo looks hurt. Jade looks desperate.", words: ["in jeopardy", "desperate", "selfish"] },
        { id: "cancel", label: "Cancel. It’s a disaster anyway.", tone: "risky", consequence: "Sam: “We’ve rehearsed for six weeks. We are not going to give up now.” The band is split: half pack up, half stay.", words: ["give up", "dedicated"] },
        { id: "bluff", label: "Tell the organiser Sam is the official stage manager to get extra time.", tone: "mixed", consequence: "You get five extra minutes… until the real stage manager walks in. Now Sam looks like an impostor and the organiser is angry.", words: ["impostor", "fraud", "breach"] },
      ] }],
      discuss: "Which word describes your choice? Would you defend it to the band?",
      vocab: ["give up", "in jeopardy", "desperate", "impostor"],
      support: ["I think we should… because…", "If we…, then…", "That’s risky because…"],
      stretch: "Choose the option you like least and argue for it for 30 seconds. What would have to be true for it to work?",
      teacher: "Groups decide in 60 seconds, reveal the consequence, then rewind once. Collect choices with a show of fingers (1–4). There is no correct first move; the huddle simply leads into the information gap.",
    },
    {
      id: "info-gap", tag: "B", title: "Backstage briefing", doing: "Four roles, four different secrets. Talk until you find the real problem.", minutes: 10, grouping: "groups of 4",
      meme: { format: "pointing", role: "reveal", panels: ["“I should be lead singer.”", "“No, I should be lead singer.”"], action: "Every role thinks they’re the most important. What does each role really need tonight?" },
      blocks: [
        { id: "roles", kind: "roles", intro: "Each person reads ONE card privately. Don’t show it — tell the others what matters.", cards: [
          { id: "singer", name: "Jade · singer", icon: "🎤", job: "Lead vocals", info: [`I know the words to ${SONGS.record}, ${SONGS.breach}, ${SONGS.polka} and ${SONGS.mission}.`, `I don’t know the words to ${SONGS.dedicated}.`, "My voice is tired: I can sing only two loud songs tonight. Quiet songs are fine.", `${SONGS.polka} is quiet.`] },
          { id: "guitar", name: "Leo · guitar", icon: "🎸", job: "Guitar and solos", info: [`I learned ${SONGS.record}, ${SONGS.dedicated}, ${SONGS.polka} and ${SONGS.mission}.`, `I never learned ${SONGS.breach}.`, "My favourite solo lasts 6 minutes. I can cut it to 3.", "I am obsessed with getting a solo tonight."] },
          { id: "manager", name: "Sam · manager", icon: "📋", job: "Time and stage", info: ["Our slot on stage is exactly 15 minutes.", "Every song takes 4 minutes.", "The band must introduce itself first: that takes 1 minute.", "The written set list is locked in the tour bus. There’s no time to get it."] },
          { id: "school", name: "Ms Okafor · school representative", icon: "🏫", job: "Rules and reputation", info: ["School rule: no single piece may last longer than 5 minutes.", `The head teacher has asked the band not to play ${SONGS.mission}: one line is about skipping school.`, "If the band runs over time, the showcase is in jeopardy for next year.", "The audience includes families from a prestigious music school."] },
        ] },
        { id: "gap-check", kind: "check", intro: "Now answer together. Every answer needs at least two cards.", questions: [
          { id: "slots", q: "How many full songs fit in the 15-minute slot?", options: ["2", "3", "4"], answer: [1], why: "1 minute for the introduction + 3 × 4 minutes = 13 minutes. Four songs would need 17.", needs: ["Sam"] },
          { id: "songs", q: "Which songs can the whole band play tonight without breaking a rule?", options: [SONGS.record, SONGS.breach, SONGS.dedicated, SONGS.polka, SONGS.mission], answer: [0, 3], why: "Both Jade and Leo know them, and the school has not banned them.", needs: ["Jade", "Leo", "Ms Okafor"] },
          { id: "solo", q: "Can Leo play his 6-minute solo?", options: ["Yes, if the crowd likes it", "No — nothing may last longer than 5 minutes", "Only if Jade agrees"], answer: [1], why: "The school rule caps any single piece at 5 minutes. His 3-minute version is allowed.", needs: ["Leo", "Ms Okafor"] },
          { id: "problem", q: "So what is the real problem?", options: ["The band has too many songs", "There are 3 slots but only 2 songs everyone can play", "Sam lost his voice"], answer: [1], why: "That empty third slot is what the band must solve next.", needs: ["all four cards"] },
        ] },
      ],
      discuss: "Who had the most important information? Was it the person who talked the most?",
      vocab: ["in jeopardy", "obsessed with", "prestigious", "dedicated"],
      support: ["My card says…", "Do you know the words to…?", "So we can’t…, because…"],
      stretch: "Ms Okafor changes the rule: nothing longer than 4 minutes. Which songs and solos still work?",
      teacher: "Class mode: print the role cards from the pack (one set per group). Pairs mode: pass the device; each reader taps Hide before passing on. Answers stay hidden until revealed. Key: 3 songs; Permanent Record + Pushover Polka; no 6-minute solo; one empty slot.",
    },
    {
      id: "set-list", tag: "C", title: "Set-list showdown", doing: "Fill the show with three pieces in 14 minutes. Every choice changes the others.", minutes: 10, grouping: "groups of 4",
      meme: { format: "chart", role: "hook", panels: ["Me explaining why our band needs a 12-minute guitar solo."], action: "Which priority would you cut to keep the show on time?" },
      blocks: [{ id: "setlist", kind: "budget", unit: "min", budget: 14, picks: 3, intro: "After the 1-minute introduction you have 14 minutes. Pick exactly three pieces. Watch the costs and warnings change.", items: [
        { id: "record", label: SONGS.record, cost: 4, tags: ["crowd favourite", "loud"], note: "Everyone knows it. Loud song for Jade." },
        { id: "polka", label: SONGS.polka, cost: 4, tags: ["quiet", "safe"], note: "Rests Jade’s voice. Makes the sing-along quicker.", discounts: { singalong: 1 } },
        { id: "solo", label: "Leo’s cut-down solo", cost: 3, tags: ["show-off", "dedicated"], note: "3 minutes of pure guitar. Leo is very happy.", excludes: ["acoustic"] },
        { id: "acoustic", label: `Acoustic ${SONGS.breach} (Jade + keyboard)`, cost: 5, tags: ["emotional", "risky", "loud"], note: "Leo can’t play it, so he leaves the stage. Needs a quiet, dark stage.", excludes: ["entrance"] },
        { id: "teach", label: `Teach Jade ${SONGS.dedicated} backstage`, cost: 4, tags: ["ambitious", "risky", "loud"], note: "10 minutes of frantic learning. Leo’s favourite song.", excludes: ["acoustic"] },
        { id: "singalong", label: "Audience sing-along of the school song", cost: 2, tags: ["inclusive", "safe"], note: "Families join in. Cheaper after Pushover Polka (same chords)." },
        { id: "entrance", label: "Dramatic entrance with lights", cost: 2, tags: ["spectacle"], note: "Big first impression. Doesn’t fit a quiet acoustic song." },
      ], limits: [{ tag: "loud", max: 2, warning: "Jade can only sing two loud songs. Her voice may give up halfway through the third." }],
      stretch: { budget: 10, text: "the organiser cuts your slot: only 10 minutes after the introduction." },
      strategies: [
        { name: "Crowd pleaser", items: ["record", "polka", "singalong"], why: "9 minutes, safe and inclusive; leaves time to spare. It sacrifices the show-off and the risk." },
        { name: "Show-off", items: ["record", "solo", "polka"], why: "11 minutes; keeps Leo dedicated and Jade’s voice safe. Sacrifices inclusion and emotion." },
        { name: "Risk-taker", items: ["record", "teach", "polka"], why: "12 minutes; ambitious and loud but at the voice limit. Defensible if the band trusts Jade." },
      ] }],
      discuss: "What did you sacrifice? Would the audience notice?",
      vocab: ["selfish", "dedicated", "give up", "mission"],
      support: ["We chose… because…", "We gave up… so that…", "It’s not selfish because…"],
      stretch: "Turn on the harder version (10 minutes). Re-plan without losing your band’s identity, then explain what changed.",
      teacher: "At least three strategies are defensible (see ‘Show two defensible plans’). Ask two groups with different plans to challenge each other. Do not score the opinion; listen for justification and trade-off language.",
    },
    {
      id: "fraud-hero", tag: "D", title: "Fraud, hero, or both?", doing: "Judge Sam’s story. Evidence arrives one card at a time — you can change your mind.", minutes: 8, grouping: "groups of 4",
      blocks: [
        { id: "sam-case", kind: "evidence", fiction: "Fictional case from tonight’s mission (not a film fact).", claim: "Last week, Sam told the organiser, “I’m the official stage manager,” to get the band a slot. Sam isn’t. Fraud, hero, or both?", verdicts: ["Fraud", "Hero", "Both"], cards: [
          { id: "e1", text: "The showcase list was full. Without Sam’s lie, the band would not be playing tonight.", points: "Supports ‘hero’ — but only if the end justifies the means." },
          { id: "e2", text: "Sam used the school’s email account without permission to send the request.", points: "A breach of the rules: supports ‘fraud’." },
          { id: "e3", text: "Sam has spent every lunch break this month fixing cables and booking rehearsals.", points: "Dedication; does not cancel the lie." },
          { id: "e4", text: "When the real stage manager found out, Sam apologised and asked to be judged by the band’s work, not by the lie.", points: "Honesty after the fact; invites ‘both’." },
          { id: "e5", text: "Another band lost its slot because of Sam’s request.", points: "Someone else paid the price: complicates ‘hero’." },
        ] },
        { id: "film-scene", kind: "film", configKey: "faboolous-lesson-v1:school-of-rock-3:film-scene", prompt: "Optional: if your teacher shows a scene from the film, use what you SEE and HEAR to discuss the film’s main character the same way. Nothing from the film is assessed here." },
      ],
      discuss: "Which evidence changed your mind? Is someone a fraud if the result is good?",
      vocab: ["fraud", "impostor", "breach", "dedicated", "substitute teacher"],
      support: ["At first we thought… because…", "Evidence 3 changed our mind because…", "He/She is both a… and a…"],
      stretch: "Write the strongest argument for the verdict you did NOT choose.",
      teacher: "Groups must choose a verdict before each reveal; the timeline shows how judgements shift. Film discussion only uses a clip the teacher has checked (saved in the video box). Do not introduce film dialogue, plot facts or timestamps that have not been verified.",
    },
    {
      id: "rescue", tag: "E", title: "Rescue the rehearsal", doing: "A surprise problem, then three backstage conflicts. Choose an opening line and negotiate a fair deal.", minutes: 8, grouping: "pairs (A/B)",
      meme: { format: "plan", role: "hook", panels: ["Form a band", "Book the show", "Nobody learned the lyrics", "Nobody learned the lyrics"], action: "Make a three-step rescue plan using dedicated, mission and in jeopardy." },
      blocks: [{ id: "rehearsal-problem", kind: "reveal", label: "⚡ Reveal the surprise rehearsal problem", title: "The amp just died (fiction)", text: "Ten minutes before doors, Leo’s amplifier stops working. Without it, “Permanent Record” will be very quiet. The only spare amp belongs to another band — and they need it too.", then: "Agree what to do before you start the role-plays: borrow it, swap songs, go acoustic or give up the solo? Use at least two lesson words." },
        { id: "negotiate", kind: "negotiate", phrases: ["stick up for yourself", "That’s a breach of trust.", "I’m not trying to be selfish, but…", "Let’s not give up.", "Can we find a compromise?", "That’s not fair on…"], scenarios: [
        { id: "pushover", title: "The pushover", roles: ["Ava (drums)", "the band"], situation: "Ava always says yes. Tonight she is carrying everyone’s equipment AND learning a new part. She looks exhausted.", responses: [
          { text: "“Ava, you’re amazing, so you can do it all.”", clear: false, feedback: "Kind words, but it makes Ava a pushover again. No problem is named and no deal is offered." },
          { text: "“Ava, stick up for yourself — tell us what you can’t do tonight, and we’ll share it.”", clear: true, feedback: "Clear and fair: it names the problem and invites Ava to set a limit." },
          { text: "“If Ava can’t cope, she should leave the band.”", clear: false, feedback: "Clear, but unfair: it punishes the person who has been doing the most." },
        ] },
        { id: "breach", title: "The breach of trust", roles: ["Jade", "Leo"], situation: "The band agreed to keep the surprise encore confidential. Someone posted it online, and Jade thinks it was Leo.", responses: [
          { text: "“You always ruin everything, Leo.”", clear: false, feedback: "An accusation without evidence; it ends the conversation." },
          { text: "“Leo, posting the encore was a breach of trust. Did you do it? If you did, how can we fix it?”", clear: true, feedback: "Clear: names the breach, asks first, and moves to a solution." },
          { text: "“Whatever. It doesn’t matter.”", clear: false, feedback: "Avoids the conflict; the trust problem stays." },
        ] },
        { id: "selfish", title: "The selfish bandmate", roles: ["Leo", "Sam"], situation: "Leo wants the poster to say “LEO + BAND” in giant letters. Nobody else’s name is on it.", responses: [
          { text: "“Fine, Leo, whatever you want.”", clear: false, feedback: "That’s being a pushover; the rest of the band feels invisible." },
          { text: "“I get that you’re dedicated, Leo, but one name only feels selfish. Can we find a compromise?”", clear: true, feedback: "Acknowledges Leo, names the issue politely and proposes a deal." },
          { text: "“No posters at all, then.”", clear: false, feedback: "Shuts down Leo’s idea without solving the problem." },
        ] },
      ] }],
      discuss: "Which deal was fairest? Who had to give something up?",
      vocab: ["pushover", "stick up for yourself", "breach", "selfish", "confidentiality"],
      support: ["I understand that…, but…", "What if we…?", "Can you live with…?"],
      stretch: "Partner B secretly gets one extra demand from the teacher (e.g. “I want the encore too”). Reach a deal anyway.",
      teacher: "Pairs role-play one scenario each (90 seconds), then swap roles. The opening-line feedback is about clarity and fairness of communication, not the right opinion. In Teacher view you can tick Clear and polite / Used 2+ expressions / Reached a fair deal while circulating.",
    },
    {
      id: "make", tag: "F", title: "Make the show", doing: "Band name, a chorus OR a spoken intro, and a 30–60 second pitch about how you solved the conflict.", minutes: 12, grouping: "groups of 4",
      meme: { format: "choice", role: "transition", challenge: true, panels: ["Repeat a definition", "Use the word to save the show"], action: "Rewrite both panels for YOUR band’s night. Keep one lesson word in the second panel." },
      blocks: [{ id: "poster", kind: "make", preview: "gig-poster", from: "setlist", intro: "Your gig poster updates live. Your set list comes from activity C.", fields: [
        { id: "band", label: "Band name", hint: "The Substitute Teachers" },
        { id: "tagline", label: "Tagline (5–8 words)", hint: "Dedicated. Loud. Never giving up." },
        { id: "format", label: "Choose one", options: ["Three-line chorus", "Spoken concert introduction"] },
        { id: "chorus", label: "Chorus (three lines)", lines: 3, hint: "We were desperate, we were late…" },
        { id: "intro", label: "Spoken introduction (no singing)", lines: 3, hint: "Good evening! Tonight was nearly in jeopardy…" },
        { id: "pitch", label: "Pitch notes: the conflict + how you solved it (30–60 s)", lines: 3, hint: "Our problem was… We stuck up for… so now…" },
      ], vocab: ["influence", "substitute teacher", "permanent record", "prestigious", "fooling around", "dedicated", "give up", "fraud", "desperate", "mission", "selfish", "breach", "punk rock", "stick up for yourself", "impostor", "in jeopardy", "secure", "obsessed with", "confidentiality", "pushover"],
      checklist: ["We used at least three lesson words naturally.", "Everyone has a speaking part.", "Our pitch explains the conflict AND the solution.", "We rehearsed once with the clock."], clock: [30, 60] }],
      discuss: "Pitch to another group. They ask one question about your solution.",
      support: ["Our band is called… because…", "Tonight almost went wrong when…", "We solved it by…"],
      stretch: "Your pitch must include one counterargument: “Some people think… but we…”.",
      teacher: "Groups pitch simultaneously to a partner group (2 × 1 minute), then swap. The no-singing option is the spoken introduction. Listen for vocabulary used in context; do not grade musical talent or opinions.",
    },
  ],
};
