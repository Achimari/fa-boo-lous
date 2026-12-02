import type { Studio } from "../studio/types";

type Clip = { name: string; start: number; end: number; feature: string; note: string };
const VIDEO = "EBKT8MegMus";
const VALUES = ["Comfort", "Originality", "Affordability", "Tradition", "Popularity", "Practicality"] as const;
const vocab = ["subjective", "identity", "self-expression", "belonging", "conformity", "stereotype", "authenticity", "counterargument"];

/**
 * Beauty, Part 2 — "The Beauty Lab: Who is in control?"
 * Brands, tests, posts and surveys are fictional. Cultural excerpts reuse the verified boundaries from beauty-2.ts;
 * statements avoid medical inference, unsupported origin stories and the narration after 9:17.
 */
export function createBeautyLab(viewing: Clip[], speech: string[]): Studio {
  return {
    look: "beauty", name: "The Beauty Lab", tagline: "Who is in control: you, the trend or the algorithm?",
    label: "Fictional brands, posts and tests · no ratings of real people",
    teacherExtras: [{ title: "Optional opening speech (read later or not at all)", text: speech }],
    activities: [
      {
        id: "avatar", tag: "A", title: "Style an avatar", doing: "Dress a fictional avatar in 60 seconds. Then explain ONE choice: your style, a trend, or your friends?", minutes: 4, grouping: "pairs",
        blocks: [{ id: "wardrobe", kind: "avatar", intro: "Change at least two things. Nobody wins for the “best” look.", reasons: ["It’s just my style", "It’s trending right now", "My friends wear things like this", "It’s comfortable / practical", "It shows where I belong", "I wanted to stand out"] }],
        discuss: "Which of your choices was really yours, and which came from somewhere else — a trend, a feed, your friends?",
        vocab: ["self-expression", "identity", "belonging", "conformity"],
        support: ["I chose… because…", "I think this choice is self-expression / a trend because…"],
        stretch: "Dress the avatar for a completely different person. Which choices changed, and which reasons stayed the same?",
        teacher: "A quick, concrete first choice. Appearance is never scored and no one rates another person’s avatar. Listen for reasons: self-expression, conformity, belonging. The look also becomes the player’s avatar in Block World.",
      },
      {
        id: "campaign", tag: "B", title: "Pick a campaign", doing: "Two ads for the same jacket. Which would make you stop scrolling? Then: who really chose it?", minutes: 4, grouping: "pairs",
        blocks: [{ id: "two-ads", kind: "branch", fiction: "Fictional brand “Loop” and fictional test results.", prompt: "Choose the ad you’d stop for. Tell your partner why in one sentence.", options: [
          { id: "glow", label: "Ad 1: Be Unforgettable", tone: "mixed", art: { emoji: "✨🧍✨", headline: "BE UNFORGETTABLE.", lines: ["The look everyone wants this season.", "Smooth. Perfect. Same."], look: "glossy" },
            consequence: "Surprise: Ad 1 was chosen by a computer test. It showed both ads to thousands of people and kept the one they scrolled past most slowly. It measured attention — nobody was asked what they liked.", words: ["conformity", "subjective"] },
          { id: "made", label: "Ad 2: Made by You", tone: "good", art: { emoji: "🧢🧥👟🧶", headline: "MADE BY YOU.", lines: ["12 ways to wear one jacket.", "Pick yours."], look: "collage" },
            consequence: "Surprise: Ad 2 was chosen by a panel of students your age who were asked what they wanted to see. In the attention test, it got fewer clicks.", words: ["self-expression", "identity"] },
        ] }],
        discuss: "Is stopping to look the same as liking something? Who should choose the ad: the attention test or the people it’s for?",
        vocab: ["subjective", "conformity", "self-expression"],
        support: ["I chose… because…", "I stopped for… but I don’t really like…", "Attention is different from liking because…"],
        stretch: "Argue that the attention test is the fairer judge. Then give the strongest reply.",
        teacher: "Students act in the first 30 seconds. The reflective opening speech is optional material in this panel; it should not delay the choice. Both ‘tests’ are fictional.",
      },
      {
        id: "feed", tag: "C", title: "You versus the algorithm", doing: "Like posts you genuinely like. Watch the feed change, inspect the rule, then switch it.", minutes: 8, grouping: "pairs",
        meme: { format: "pointing", role: "reveal", panels: ["My unique style", "Everyone who follows the same feed"], action: "Compare the repetitive feed with the varied one. Which one would you rather scroll?" },
        blocks: [{ id: "feed-sim", kind: "feed" }],
        discuss: "Who made the feed repetitive: you or the rule? What would a fair rule be?",
        vocab: ["conformity", "identity", "self-expression"],
        support: ["After four likes, the feed showed…", "The rule makes…", "A fairer rule would…"],
        stretch: "Design Rule C in one sentence. What does your rule protect, and what does it sacrifice?",
        teacher: "One transparent rule (likes double a style’s weight). Pairs predict before liking, then test. Rule B caps any style at two of six slots. This is a simulation: do not claim it diagnoses real platforms or students’ psychology.",
      },
      {
        id: "values", tag: "D", title: "Budget your campaign", doing: "Ten points, three values for the Loop brand. What will you sacrifice?", minutes: 7, grouping: "groups of 3",
        meme: { format: "distracted", role: "hook", panels: ["Me", "My own style", "The latest trend"], action: "Explain the labels. Then give a counterexample where a trend actually helps self-expression." },
        blocks: [{ id: "brand-values", kind: "budget", unit: "points", budget: 10, picks: 3, intro: "Choose exactly three values for Loop’s next hoodie campaign. Some choices change the cost of others.", items: [
          { id: "comfort", label: VALUES[0], cost: 3, tags: [VALUES[0]], note: "Soft, loose, easy to wear all day." },
          { id: "originality", label: VALUES[1], cost: 4, tags: [VALUES[1]], note: "Designs nobody else sells." },
          { id: "affordability", label: VALUES[2], cost: 3, tags: [VALUES[2]], note: "Cheap enough for most students. Makes originality harder (+2).", discounts: { originality: -2 } },
          { id: "tradition", label: VALUES[3], cost: 3, tags: [VALUES[3]], note: "Patterns from the region’s craft history, made with local makers." },
          { id: "popularity", label: VALUES[4], cost: 4, tags: [VALUES[4]], note: "What most people already want. Selling more makes low prices easier (−1).", discounts: { affordability: 1 } },
          { id: "practicality", label: VALUES[5], cost: 2, tags: [VALUES[5]], note: "Pockets, washable, survives PE. Helps comfort (−1).", discounts: { comfort: 1 } },
        ], stretch: { budget: 8, text: "the client is a school-uniform company: only 8 points." },
        strategies: [
          { name: "Everyday hero", items: ["comfort", "affordability", "practicality"], why: "7 points: easy to wear and buy; sacrifices originality and popularity." },
          { name: "Statement brand", items: ["originality", "comfort", "practicality"], why: "8 points: stands out and still works daily; sacrifices price and tradition." },
          { name: "Crowd favourite", items: ["popularity", "affordability", "comfort"], why: "9 points: sells widely; sacrifices originality — a conformity risk." },
        ] }],
        discuss: "Compare with another group: which value did they sacrifice that you kept? Who is the campaign really for?",
        vocab: ["authenticity", "conformity", "belonging", "subjective"],
        support: ["We kept… because our audience…", "We sacrificed… so…"],
        stretch: "Turn on the harder version. Then explain what the uniform company loses if it drops originality.",
        teacher: "No correct set; at least three are defensible (see plans). Listen for trade-off language. Values are about a fictional product, not anyone’s appearance.",
      },
      {
        id: "switch", tag: "E", title: "Two sides, switch sides", doing: "Prepare one argument from your card — then switch and argue the other side fairly.", minutes: 7, grouping: "groups of 4 (2 v 2)",
        meme: { format: "brain", role: "caption challenge", challenge: true, panels: ["Buy the logo", "Copy the outfit", "Choose what feels like you", "Let other people choose differently"], action: "Rewrite the four levels with your own ideas — and put a counterargument somewhere. The grey text is one viewpoint, not the right answer." },
        blocks: [
          { id: "motion-roles", kind: "roles", intro: "Motion: “Students should choose their own clothes for school every day.” Read your card; prepare ONE argument with its evidence.", cards: [
            { id: "for1", name: "For · student designer", icon: "🎨", job: "Self-expression", info: ["Clothes are a way to show identity and creativity.", "Evidence (fictional survey at Northbay School): 7 in 10 students said they felt more like themselves on non-uniform days.", "Counterargument to expect: “It creates pressure to buy brands.”"] },
            { id: "for2", name: "For · sports captain", icon: "🏃", job: "Comfort and practicality", info: ["Students could wear clothes that suit the weather and the timetable.", "Evidence (fictional): PE days already allow sportswear and nobody complains.", "Counterargument to expect: “It’s harder for teachers to keep rules fair.”"] },
            { id: "against1", name: "Against · parent on a budget", icon: "💷", job: "Pressure and cost", info: ["Uniforms can reduce pressure to buy expensive brands.", "Evidence (fictional): two families at Northbay say mornings are calmer with a uniform.", "Counterargument to expect: “Uniforms cost money too.”"] },
            { id: "against2", name: "Against · class tutor", icon: "🧑‍🏫", job: "Belonging", info: ["A shared uniform can create belonging and team identity.", "Evidence (fictional): new students say a uniform helped them feel part of the school on day one.", "Counterargument to expect: “Belonging shouldn’t mean looking the same.”"] },
          ] },
          { id: "first-argument", kind: "make", intro: "Round 1 (2 minutes): say your argument to the other pair. Notes are optional.", fields: [{ id: "claim", label: "Our argument", hint: "We think… because…" }, { id: "evidence", label: "Our evidence", hint: "For example…" }], checklist: ["We gave a reason AND evidence.", "We used one lesson word."], vocab },
          { id: "switch-card", kind: "reveal", label: "🔄 SWITCH!", title: "Switch sides — and audiences", text: "Now argue the OTHER side’s view, as fairly as you can. Your new audience is the head teacher, so be formal and polite.", then: "Start with: “The strongest point on the other side is…”" },
          { id: "switched-argument", kind: "make", intro: "Round 2 (2 minutes): argue the other side to the head teacher.", fields: [{ id: "steelman", label: "The strongest point on the other side is…" }, { id: "response", label: "Our honest response", hint: "However, … / We still think… because…" }], checklist: ["We made their argument sound strong, not silly.", "We used a formal tone.", "We used the word counterargument."], vocab },
        ],
        discuss: "Did switching change anyone’s mind, even a little?",
        vocab: ["counterargument", "belonging", "identity", "conformity"],
        support: ["One reason is…", "For example…", "The strongest point on the other side is…"],
        stretch: "After switching, the other pair may interrupt once with a new counterargument. Answer it in one sentence.",
        teacher: "All evidence is fictional and labelled. Pairs speak simultaneously (2 + 2 minutes). Assess fairness to the other view and language, not the position.",
      },
      {
        id: "courtroom", tag: "F", title: "The filter courtroom", doing: "A fictional ad used an edited image without saying so. Four roles must agree on a policy.", minutes: 7, grouping: "groups of 4",
        blocks: [
          { id: "case-file", kind: "reveal", label: "📁 Open the case file", title: "Case: the GlowStep trainers post (fictional)", text: "The post shows a cartoon avatar, “Rae”, wearing GlowStep trainers. Before posting, the designer brightened the colours, replaced the background with a beach, smoothed Rae’s skin and made the trainers look whiter. Nothing in the post says it was edited.", then: "Which of these edits matter most? Do they all matter equally?" },
          { id: "court-roles", kind: "roles", intro: "Each person takes one role and argues for its interests.", cards: [
            { id: "designer", name: "Designer", icon: "🖌️", job: "Made the image", info: ["Editing is part of my job, like lighting a stage.", "Brighter colours just show the real product better.", "I never changed the trainers’ shape."] },
            { id: "audience", name: "Audience member, 13", icon: "📱", job: "Saw the post", info: ["I thought the skin and the beach were real.", "I felt my own photos looked worse.", "I don’t mind colour fixes, but tell me about the rest."] },
            { id: "advertiser", name: "Advertiser", icon: "💼", job: "Pays for the ad", info: ["Other brands don’t label edits. Labels might make us look fake.", "Sales matter: the company employs 40 people.", "I’d accept a small label if everyone had to use one."] },
            { id: "editor", name: "Magazine editor", icon: "📰", job: "Publishes the post", info: ["Readers trust us to be honest.", "We need a rule we can actually check.", "A rule that is too strict won’t be followed."] },
          ] },
          { id: "policy", kind: "branch", prompt: "Agree on ONE policy. Then read the trade-off.", options: [
            { id: "all", label: "Label every edit, even colour changes.", tone: "mixed", consequence: "Very honest — but labels everywhere. People may stop reading them. Trade-off: honesty vs noticing.", words: ["authenticity"] },
            { id: "people", label: "Label edits that change a person’s (or avatar’s) face or body.", tone: "good", consequence: "Targets the edits most likely to change how viewers see themselves. Colour fixes stay unlabelled — some say that’s still misleading. Trade-off: focus vs completeness.", words: ["authenticity", "identity"] },
            { id: "ban", label: "Ban all editing in adverts.", tone: "risky", consequence: "Simple to check — but even lighting fixes are banned and designers say ads will look worse. Trade-off: simplicity vs fairness to designers.", words: ["counterargument"] },
            { id: "none", label: "No rules: everyone knows ads are edited.", tone: "risky", consequence: "Free for brands — but the audience member just told you they didn’t know. Trade-off: freedom vs protecting younger viewers.", words: ["stereotype", "subjective"] },
          ] },
          { id: "counter", kind: "reveal", label: "⚖️ The advertiser objects", title: "Counterargument", text: "“Labels make our product look fake, and other brands don’t use them. If we label and they don’t, we lose customers.”", then: "Respond in two sentences: acknowledge it, then answer it." },
          { id: "ruling", kind: "make", intro: "Write or say your ruling.", fields: [{ id: "policy", label: "Our policy", hint: "Adverts must…" }, { id: "tradeoff", label: "The trade-off we accept", hint: "This means… but…" }, { id: "reply", label: "Our reply to the advertiser", hint: "We understand that…, however…" }], checklist: ["Everyone’s role was heard.", "We named a trade-off.", "We answered the counterargument respectfully."], vocab },
        ],
        discuss: "Which role was hardest to satisfy? Why?",
        vocab: ["authenticity", "counterargument", "identity"],
        support: ["As the…, I care about…", "We could accept… if…", "We understand that…, however…"],
        stretch: "A new fact: GlowStep’s competitors start labelling. Does your policy change?",
        teacher: "Use the fictional avatar only. Never upload, rate or edit classmates’ faces. The policy outcome is a discussion trigger; there is no correct ruling.",
      },
      {
        id: "culture", tag: "G", title: "Culture checkpoint", doing: "Watch short excerpts. Sort what you SEE, what the narrator SAYS, and what would be an assumption.", minutes: 8, grouping: "pairs",
        blocks: [
          { id: "clips", kind: "video", prompt: "Watch one or two excerpts. Describe what is visible before you interpret.", clips: viewing.map((v) => ({ name: v.name, youtube: VIDEO, start: v.start, end: v.end, note: v.note })) },
          { id: "see-say", kind: "sort", intro: "Sort each statement. Be ready to explain why.", bins: ["We can see it", "The narrator says it — check a source", "An assumption — avoid"], items: [
            { text: "A person is wearing brass ornaments around the neck.", bin: 0, why: "Visible in the Kayan excerpt." },
            { text: "The ornaments must be painful.", bin: 2, why: "We cannot know feelings or health effects from a video." },
            { text: "The video describes facial scar patterns.", bin: 1, why: "In the Mundari excerpt this comes from the narration, so check a knowledgeable source." },
            { text: "A woman is wearing a lip plate.", bin: 0, why: "Visible in the Mursi excerpt." },
            { text: "Everyone in this community wears it for the same reason.", bin: 2, why: "Individuals make different choices; one person cannot represent a whole community." },
            { text: "A hairstyle is decorated and carefully styled.", bin: 0, why: "Visible in the Mwila excerpt." },
            { text: "The narrator explains how the hairstyle is prepared.", bin: 1, why: "A source claim; exact ingredients and meanings are not established here." },
            { text: "Wearing it must cause health problems.", bin: 2, why: "No medical conclusions from photographs or videos." },
            { text: "A person is wearing facial ornaments.", bin: 0, why: "Visible in the Yanomami excerpt." },
            { text: "This community is less modern than us.", bin: 2, why: "A stereotype: it judges a whole group instead of describing what we see." },
          ] },
          { id: "source-card", kind: "reveal", label: "🔎 Source check", title: "A video is one source, not the whole story", text: "Mursi Online — an anthropology resource based on field research — challenges popular explanations of lip plates and shows that individual choices vary.", then: "Connect one purpose of adornment (belonging, celebration, identity) to something familiar — and say one way it is different." },
        ],
        discuss: "Connect one purpose to a familiar practice — without saying every tradition is the same.",
        vocab: ["stereotype", "identity", "belonging", "subjective"],
        support: ["I can see…", "The narrator says…, but we would need to check…", "This might show belonging, like…, but it is different because…"],
        stretch: "Find the statement that is hardest to sort and argue it could go in another group.",
        teacher: "Excerpts keep the verified boundaries from the original lesson: Kayan 4:45–5:19, Mundari 6:04–6:22, Mursi 6:46–6:56, Mwila 7:31–8:03, Yanomami 8:44–9:17 (stop before the disparaging generalisation). No memes here. Keep captions neutral and never use a community’s appearance as a punchline.",
      },
      {
        id: "design", tag: "H", title: "Design an alternative", doing: "Make a campaign card with one clear rule — then let another group test it with a surprise.", minutes: 8, grouping: "groups of 3",
        meme: { format: "plan", role: "hook", panels: ["Be original", "Follow one trend", "Everyone looks the same", "Everyone looks the same"], action: "Find the contradiction, then write a campaign rule that avoids it." },
        blocks: [{ id: "campaign-card", kind: "make", preview: "campaign", intro: "Your card updates live. No real people or faces: use objects, words and colours.", fields: [
          { id: "brand", label: "Brand", hint: "Loop" },
          { id: "audience", label: "Audience", options: ["students aged 11–14", "families on a budget", "skaters", "grandparents", "everyone"] },
          { id: "headline", label: "Headline (max 6 words)", hint: "Wear it your way." },
          { id: "message", label: "One line about who it’s for", hint: "For people who…" },
          { id: "rule", label: "Our editing / representation rule", options: ["We label any edit to faces or bodies.", "We show at least five different styles.", "No filters on people — only on products.", "We say who chose the photos."] },
          { id: "look", label: "Look", options: ["Bold neon", "Calm natural", "Playful collage"] },
        ], surprises: [
          { id: "influencer", title: "The influencer offer", text: "A famous influencer will promote your campaign — but only with heavy filters.", task: "Keep or change your rule? Explain in two sentences." },
          { id: "budget", title: "Half the budget", text: "Your budget has been cut in half. You can afford one photo shoot.", task: "What do you protect: your rule, your audience or your look?" },
          { id: "same", title: "Same-same", text: "Test viewers say your campaign looks like every other brand.", task: "Change one thing to make it more original without breaking your rule." },
          { id: "complaint", title: "A complaint", text: "A parent says your ad shows only one kind of style and their child feels left out.", task: "Respond respectfully and say what, if anything, you will change." },
          { id: "trend", title: "Trend alert", text: "A new trend explodes overnight. Your client wants to copy it immediately.", task: "Follow it, adapt it or ignore it? Justify your choice." },
        ], checklist: ["Our audience is clear.", "Our rule is specific enough to check.", "We responded to the surprise without dropping our values."], vocab }],
        discuss: "Swap cards with another group. Did their surprise break your rule?",
        support: ["Our campaign is for…", "Our rule is…, so…", "After the surprise, we…"],
        stretch: "Your rule must survive TWO surprises. Ask the testing group to draw again with another group number.",
        teacher: "Testing groups use their own group number for a deterministic surprise (1 influencer, 2 budget, 3 same-same, 4 complaint, 5 trend). No faces or photos of students.",
      },
      {
        id: "pitch", tag: "I", title: "The pitch", doing: "60–90 seconds: pitch your campaign or defend your policy, with one cultural example and one everyday example.", minutes: 7, grouping: "pairs (simultaneous)",
        blocks: [{ id: "speech", kind: "make", preview: "speech", intro: "Build a cue card, rehearse with the clock, then speak to your partner. Everyone speaks at the same time.", fields: [
          { id: "claim", label: "Claim / pitch", hint: "Beauty campaigns should…" },
          { id: "culture", label: "Cultural example", options: [...viewing.map((v) => `${v.name}: ${v.feature.toLowerCase()}`), "Another tradition I know"] },
          { id: "everyday", label: "Everyday example", hint: "When my friends choose trainers…" },
          { id: "counter", label: "Counterargument", hint: "Some people think…, but…" },
          { id: "question", label: "Closing question", hint: "So who should decide…?" },
        ], vocab, checklist: ["One cultural example, described respectfully.", "One everyday example.", "One counterargument and my answer.", "A closing question.", "60–90 seconds."], clock: [60, 90] }],
        discuss: "Partner feedback: one strength in the reasoning, one language tip. Never comment on anyone’s appearance.",
        support: ["My claim is…", "For example, in the … excerpt…", "Some people think…, but…", "So, who should…?"],
        stretch: "Speak without notes and use three lesson words naturally.",
        teacher: "Assess reasoning and language, not attractiveness or agreement. Run all speeches simultaneously in pairs (2 × 90 s), then invite two volunteers.",
      },
    ],
  };
}
