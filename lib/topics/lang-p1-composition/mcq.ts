import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // PAPER 1: Descriptive Craft, Sensory Zoom & Narrative Architecture
  // =========================================================================
  {
    id: "lang-p1-composition-m1",
    title: "Paper 1B MCQ 1 — Descriptive Zoom & Tight Narrative Craft",
    questions: [
      {
        id: "lang-p1-composition-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "In the **ZOOM-5** planning framework for OxfordAQA Paper 1B descriptive tasks, why should you avoid inventing a dramatic car chase or bank robbery in Paragraph 2?",
        options: [
          "Descriptive tasks assess atmospheric immersion, camera-lens focus, and multi-sensory detail — turning description into fast-paced plot bloat sacrifices setting craft and rushes into 'and then…' summary.",
          "OxfordAQA's descriptive mark scheme prohibits dynamic action verbs altogether, requiring candidates to build every sentence exclusively from static linking verbs and adjectives.",
          "Descriptive Paper 1B compositions must be formatted strictly as detached, bulleted theatrical stage directions rather than continuous paragraphs of literary prose.",
          "Examiners deduct AO5 marks whenever a descriptive composition mentions human figures, footsteps, or facial expressions, since description must depict empty landscapes alone.",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish the core purpose of a *descriptive* task (panning a sensory camera across space/atmosphere) from an action thriller.",
          "What happens to sensory depth when a candidate tries to cram high-speed plot events into 60 minutes?",
        ],
        explanation:
          "Pure description thrives on **slowed time and spatial camera control**; sliding into action-thriller plot collapses sensory texture into flat narrative summary.",
      },
      {
        id: "lang-p1-composition-m1-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "Which draft sentence best demonstrates Grade-9 **show-don't-tell** for conveying oppressive summer heat in an exam hall?",
        options: [
          "It was boiling hot inside the exam hall and every single student felt really sweaty and uncomfortable.",
          "Ceiling fans stirred warm soup overhead while my forearm peeled off the varnished desk with a soft, tacky rip that lifted the corner of Question 3.",
          "The temperature was thirty-four degrees Celsius, which was much too warm for concentrating.",
          "The sun shone as bright and hot as a blazing fireball in the blue sky outside.",
        ],
        answerIndex: 1,
        hints: [
          "Eliminate abstract telling ('uncomfortable', 'too warm') and dead similes ('blazing fireball').",
          "Look for tactile, auditory, and metaphorical micro-detail that lets the reader *feel* humidity physically.",
        ],
        explanation:
          "Metaphorising stagnant air as 'warm soup' and zooming onto skin peeling off varnish with a 'soft, tacky rip' engages tactile and auditory senses without ever naming 'hot' or 'sweaty'.",
      },
      {
        id: "lang-p1-composition-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "Which pair of sensory terms refers respectively to **smell** and **touch/texture**?",
        options: [
          "Auditory and visual",
          "Gustatory and kinetic",
          "Olfactory and tactile",
          "Chromatic and sonic",
        ],
        answerIndex: 2,
        hints: [
          "Recall the Latin roots: *olfact-* (smelling) and *tact-* (touching, as in *contact*).",
        ],
        explanation:
          "**Olfactory** imagery targets smell (ozone, damp wool, roasted cumin) and **tactile** imagery targets touch, texture, and temperature.",
      },
      {
        id: "lang-p1-composition-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "Compare two descriptive openings for *Describe a coastal harbour before a storm*:\n- **Draft 1:** *\"Grey clouds gathered like bruised knuckles above the breakwater, pressing a metallic hush down onto the slack, oil-slicked moorings.\"*\n- **Draft 2:** *\"Angry clouds were like lions and the boats danced like ballerinas while the sea shone like a mirror under lightning like fireworks.\"*\n\nWhy does Draft 1 outscore Draft 2?",
        options: [
          "Draft 1 strips away all figurative comparison and personification completely, relying on bare literal meteorology that examiners prefer over metaphorical craft in Section B.",
          "Draft 2 actually outscores Draft 1 on AO5 because packing four distinct similes into a single sentence proves maximum figurative ambition under the OxfordAQA checklist.",
          "Draft 1 commands higher AO6 accuracy by sustaining futuristic predictive tense throughout, whereas Draft 2 weakens narrative immediacy by drifting into simple past tense.",
          "Draft 1 sustains one cohesive atmospheric mood of impending threat ('bruised knuckles', 'pressing', 'metallic hush'), whereas Draft 2 scrambles tone with four clashing, incoherent similes.",
        ],
        answerIndex: 3,
        hints: [
          "Picture lions + ballerinas + mirrors + fireworks all colliding inside 22 words — what happens to atmosphere?",
          "Grade-9 imagery maintains **tonal coherence** rather than checklist-stuffing incompatible similes.",
        ],
        explanation:
          "Sustaining one unified mood of menacing pressure ('bruised knuckles', 'pressing') builds authentic atmosphere; piling lions, ballerinas, and fireworks together creates tonal whiplash.",
      },
      {
        id: "lang-p1-composition-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "Why do senior IGCSE examiners strongly advise **against** ending a 60-minute narrative with *\"…and then my alarm clock rang and I realised it had all been a dream\"*?",
        options: [
          "It retroactively erases every emotional stake built across the story, substituting the oldest cliché in school fiction for genuine psychological resolution.",
          "Mentioning domestic objects such as alarm clocks breaks historical plausibility because OxfordAQA Paper 1B narratives must be set in the nineteenth century.",
          "First-person narrative protagonists are barred from describing sleep or morning routines in IGCSE fiction because unconscious states violate realistic viewpoint.",
          "OxfordAQA's narrative mark scheme reserves Level 4 exclusively for stories that conclude with an unresolved physical cliffhanger or sudden dramatic catastrophe.",
        ],
        answerIndex: 0,
        hints: [
          "Ask how a reader feels when told that four pages of tension never actually mattered.",
          "Contrast that cheap reset button with a **transformed cyclical motif**.",
        ],
        explanation:
          "'It was all a dream' invalidates the story's emotional stakes and signals an unplanned ending; examiners reward earned psychological resolution.",
      },
      {
        id: "lang-p1-composition-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "Under the **Rule of One** for a 60-minute (500–650 word) narrative composition, which story plan has the tightest **Grade-9 scope**?",
        options: [
          "Three childhood friends grow up over forty years across London, Tokyo, and New York before reuniting at a wedding.",
          "A violinist waits ten minutes in the wings holding her grandfather's rosined bow, flashes back briefly to their final lesson, and steps onto the stage.",
          "A detective investigates four separate bank heists, survives a helicopter crash, and unmasks his twin brother.",
          "An astronaut crash-lands on Mars, builds a colony over six winters, and fights alien predators.",
        ],
        answerIndex: 1,
        hints: [
          "Check real-time duration (≤15 minutes), cast size (1–2 characters), setting count (1–2 spaces), and motif object (*rosined bow*).",
          "Eliminate multi-decade sagas and Hollywood blockbusters.",
        ],
        explanation:
          "Compressing real time to **ten minutes backstage** with **one motif object** (*grandfather's bow*) and **one brief analepsis** leaves abundant room for sensory craft and interiority.",
      },
      {
        id: "lang-p1-composition-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "When shifting smoothly from a past-simple narrative scene (*\"I stood on the platform…\"*) backward into **analepsis (flashback)**, which verb tense cleanly signals the jump into earlier time?",
        options: [
          "Simple future tense ('Three winters earlier, she will press the brass key into my palm…') to foreshadow memory",
          "Present continuous ('Three winters earlier, she is pressing the brass key into my palm…') to freeze the action",
          "Past perfect ('Three winters earlier, she had pressed the brass key into my palm…') before easing into the memory",
          "Imperative command ('Three winters earlier, press the brass key firmly into my palm!') to address the narrator",
        ],
        answerIndex: 2,
        hints: [
          "In English grammar, which tense represents 'the past before the past' (`had + past participle`)?",
          "Using it on the entry line prevents confusing the reader about chronology.",
        ],
        explanation:
          "Signalling the flashback threshold with **past perfect** (*'had pressed'*) anchors chronology cleanly so the examiner never mistakes your flashback for accidental tense confusion.",
      },
      {
        id: "lang-p1-composition-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Identify which of these four sentences contains an illegal **comma splice**:",
        options: [
          "Shivering beneath the woollen blanket, I listened for footsteps on the gravel.",
          "Outside, sleet needles rattled the skylight; inside, the kettle began to hum.",
          "Only one object remained on the mantelpiece: a stopped brass carriage clock.",
          "The station clock struck midnight, nobody stepped off the final carriage.",
        ],
        answerIndex: 3,
        hints: [
          "Test each side of every comma: if **both** sides could stand alone as complete sentences with no conjunction between them, it is a comma splice!",
          "Check *'The station clock struck midnight'* + *'nobody stepped off the final carriage'*.",
        ],
        explanation:
          "*'The station clock struck midnight'* and *'nobody stepped off the final carriage'* are two complete independent clauses fused illegally by a bare comma.",
      },
      {
        id: "lang-p1-composition-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Which sentence uses a **colon (`:`)** with 100% grammatical and stylistic accuracy?",
        options: [
          "Every drawer in the study pointed to the same inescapable conclusion: he had left before dawn.",
          "Walking through the forest I noticed: pine cones, damp moss, and broken twigs.",
          "My favourite outdoor activities are: kayaking, bouldering, and winter camping.",
          "Although the rain was falling heavily: we decided to continue along the cliff path.",
        ],
        answerIndex: 0,
        hints: [
          "Rule: in prose, the words **to the left of a colon** must form a **grammatically complete standalone clause**.",
          "Never drop a colon directly after a transitive verb ('noticed:'), copula ('are:'), or dependent 'Although…' fragment!",
        ],
        explanation:
          "*'Every drawer in the study pointed to the same inescapable conclusion'* is a complete independent clause, allowing the colon to unveil *'he had left before dawn'* with dramatic authority.",
      },
      {
        id: "lang-p1-composition-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-argument-architecture",
        question:
          "On a Paper 1B discursive prompt (*\"'Modern convenience has made us less resilient.' Discuss.\"*), what is the strongest strategic move in your **counter-argument paragraph**?",
        options: [
          "Exclude all mention of opposing perspectives throughout the essay so that your thesis projects unwavering certainty and never risks giving credibility to rival viewpoints.",
          "Steelman the strongest opposing point fairly ('Admittedly, labour-saving medicine and heating have liberated millions from preventable hardship…') before pivoting to show how frictionless comfort can still erode everyday patience.",
          "Dismiss anyone who defends modern convenience as complacent and intellectually lazy, using blunt personal sarcasm to expose the weakness of opposing arguments immediately.",
          "Anchor your rebuttal with an invented pseudo-exact figure — such as '98.6% of Oxford doctors proved yesterday that smartphones shrink willpower' — to supply instant statistical proof.",
        ],
        answerIndex: 1,
        hints: [
          "Compare mocking a weak caricature (*strawman*) vs honouring the strongest counter-case (*steelman*) before refuting on deeper principle.",
          "Never fabricate implausible survey numbers!",
        ],
        explanation:
          "**Steelmanning** genuine benefits of modern progress before pivoting via *; nevertheless / yet* demonstrates intellectual fairness and secures top-band discursive marks.",
      },
      {
        id: "lang-p1-composition-m1-q11",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ambitious-register-proofreading",
        question:
          "Which sentence uses **`its` / `it's`** and **`affect` / `effect`** completely accurately?",
        options: [
          "It's clear that coastal erosion has severely effected the harbour and damaged it's sea-wall.",
          "Its clear that coastal erosion has severely affected the harbour and damaged it's sea-wall.",
          "It's clear that coastal erosion has severely affected the harbour and damaged its sea-wall.",
          "Its clear that coastal erosion has severely effected the harbour and damaged its sea-wall.",
        ],
        answerIndex: 2,
        hints: [
          "First slot means *'It is clear'* (`It's`); verb slot means *'influenced/impacted'* (`affected`); possessive slot means *'belonging to it'* (`its`, zero apostrophe).",
          "Match all three slots carefully!",
        ],
        explanation:
          "**It's** (= *It is*), **affected** (verb = *impacted*), and **its** (possessive determiner without apostrophe) is the only error-free combination.",
      },
      {
        id: "lang-p1-composition-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ambitious-register-proofreading",
        question:
          "A student replaces *\"The tired man walked slowly across the yard\"* with *\"The lugubrious, somnolent, indefatigable gentleman perambulated languorously across the quadrangle.\"* Why does this edit **backfire**?",
        options: [
          "Quadrupling obscure adjectives creates unnatural 'thesaurus syndrome' and introduces a blatant contradiction ('somnolent' = sleepy vs 'indefatigable' = tireless).",
          "OxfordAQA's AO6 vocabulary guidelines penalise any descriptive word exceeding three syllables, favouring short Anglo-Saxon terms across all narrative writing.",
          "Shifting to third-person 'gentleman' breaks Paper 1 Section B conventions, since top-band narrative descriptions must be written exclusively in first person.",
          "Replacing concrete settings like 'yard' with architectural nouns such as 'quadrangle' alters the prompt's literal location and triggers an automatic mark cap.",
        ],
        answerIndex: 0,
        hints: [
          "Check the meanings of 'somnolent' (sleepy/drowsy) right next to 'indefatigable' (incapable of tiring)!",
          "Also compare artificial purple prose against one muscular verb like *trudged* or *shuffled*.",
        ],
        explanation:
          "Blindly stuffing thesaurus words produces self-contradictory **word misuse** (*sleepy* + *tireless*) and stilted purple prose; exact verbs (*shuffled, trudged*) always beat bloated adjective chains.",
      },
      {
        id: "lang-p1-composition-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "How should direct speech be punctuated and paragraphed in a Grade-9 narrative?",
        options: [
          "Put all speakers inside one giant paragraph and place commas outside speech marks.",
          "Never use speech marks; write speaker names in capital letters like a playscript.",
          "End every line of dialogue with three exclamation marks to show emotion.",
          "Place closing commas/question marks inside the closing speech marks, and start a fresh paragraph every time a new speaker speaks.",
        ],
        answerIndex: 3,
        hints: [
          "Recall the **TiPToP** paragraph rule (**P**erson / new speaker = new line).",
          "Check where terminal commas and question marks sit relative to closing quotation marks.",
        ],
        explanation:
          "Standard literary convention places terminal dialogue punctuation **inside** closing quotation marks (*\"Don't look back,\" he murmured.*) and begins a **new paragraph for each change of speaker**.",
      },
      {
        id: "lang-p1-composition-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "Paragraph 1 of a story introduces a pocket-watch whose glass cracked the afternoon the narrator failed to visit her hospitalised grandfather; in the final paragraph, after reconciling with her estranged aunt, she winds that same cracked watch and hears it tick steadily. Why does this **motif** work so powerfully?",
        options: [
          "It introduces a reassuring magical-realist twist, implying that reconciling with her estranged aunt caused the shattered watch glass to mend itself spontaneously.",
          "It provides a convenient structural shortcut, allowing the candidate to reuse opening paragraphs without having to describe a new physical setting or atmosphere.",
          "It reveals a practical commercial motive beneath the reunion, hinting that the narrator intends to restore and auction the heirloom pocket-watch for financial gain.",
          "Keeping the physical crack intact while restoring the movement symbolises mature emotional healing: past regret cannot be erased, yet frozen grief can resume living motion.",
        ],
        answerIndex: 3,
        hints: [
          "Notice what stays the same (*cracked glass*) and what changes (*wound up and ticking steadily again*).",
          "Why is keeping the crack far more realistic and poignant than magically fixing the glass?",
        ],
        explanation:
          "A nuanced **transformed motif** respects psychological realism: the scar (*cracked glass*) remains, but winding the mechanism symbolises moving forward out of paralysed guilt.",
      },
      {
        id: "lang-p1-composition-m1-q15",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ambitious-register-proofreading",
        question:
          "Given ~60 minutes for OxfordAQA Paper 1 Section B, which time allocation best protects structure, quality, and SPaG accuracy?",
        options: [
          "0 minutes planning + 60 minutes frantic non-stop writing right up to 'pens down'",
          "35 minutes planning a mind-map + 25 minutes rushing two paragraphs",
          "10 minutes 5-box planning + 45 minutes deliberate drafting (450–650 words) + 5 minutes PACE proofreading audit",
          "55 minutes writing in rough pencil + 5 minutes erasing everything",
        ],
        answerIndex: 2,
        hints: [
          "Balance upfront structural design, calm paragraph craft, and a dedicated SPaG error hunt at the close.",
        ],
        explanation:
          "**10 min plan + 45 min draft + 5 min PACE audit** guarantees both cohesive architecture (cyclical ending planned upfront) and top-band technical accuracy.",
      },
      {
        id: "lang-p1-composition-m1-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "A student drafts a winter watchtower description containing *\"the wind was as cold as ice and my heart pounded like a drum in the pitch black\"*. Which revision best eliminates these dead clichés while preserving physical intensity?",
        options: [
          "Freezing air blew like glacial ice across the silent stone tower while my terrified heart hammered like a deafening war-drum in complete blackness.",
          "Sleet-sharp gusts pared warmth from my cheek-bones while my pulse knocked against my collar beside the unlit stairwell.",
          "Sub-zero meteorological conditions enveloped the medieval stone edifice and caused elevated cardiac rhythms throughout the unilluminated interior.",
          "The bitter winter wind felt freezing cold outside the dark watchtower, making me deeply frightened as my heart beat rapidly inside my chest.",
        ],
        answerIndex: 1,
        hints: [
          "Dead clichés (*cold as ice, pitch black, heart pounding like a drum*) remain stale even when dressed up with louder adjectives.",
          "Look for tactile physical immediacy (*pared warmth from my cheek-bones*, *pulse knocked against my collar*) rather than clinical jargon or abstract telling.",
        ],
        explanation:
          "**'Sleet-sharp gusts pared warmth… pulse knocked against my collar'** replaces worn-out similes with fresh tactile and bodily specificity. A common student trap is merely inflating clichés (*glacial ice*, *deafening war-drum*) or retreating into stiff pseudo-scientific jargon (*elevated cardiac rhythms*), neither of which creates authentic literary atmosphere.",
      },
      {
        id: "lang-p1-composition-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "During the 5-minute planning window for a Paper 1B narrative, why does jotting down your **exact closing cyclical line on scrap paper first** improve structural marks?",
        options: [
          "It lets you copy your opening paragraph verbatim onto the final page so you save ten minutes of drafting time when the exam clock runs low.",
          "It proves to the invigilator that you have met the minimum word-count requirement before you begin writing the opening exposition.",
          "It allows you to invent five separate plot twists on the fly because the ending stays deliberately detached from earlier scenes.",
          "Knowing the exact transformed motif you are heading toward keeps every middle paragraph and brief flashback aligned toward a planned psychological payoff.",
        ],
        answerIndex: 3,
        hints: [
          "Think about what happens to a 60-minute narrative when a writer starts drafting with no idea how the scene will resolve.",
          "How does locking your destination early shape the motif you plant in Paragraph 1 and the flashback in Paragraph 2?",
        ],
        explanation:
          "Drafting the **transformed cyclical closing** upfront anchors your motif and flashback so every paragraph builds coherently toward an earned payoff. Students often fall into the trap of improvising sentence by sentence and panicking at minute 40 — or assuming cyclical framing means copying Paragraph 1 word-for-word without showing emotional change.",
      },
      {
        id: "lang-p1-composition-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Conjunctive adverbs such as *however*, *nevertheless*, and *meanwhile* trigger one of the most frequent hidden comma splices in IGCSE scripts. Which sentence is punctuated with **100% accuracy**?",
        options: [
          "The causeway appeared dry at dusk; however, a rising spring tide was already creeping beneath the stone arches.",
          "The causeway appeared dry at dusk, however, a rising spring tide was already creeping beneath the stone arches.",
          "The causeway appeared dry at dusk, however; a rising spring tide was already creeping beneath the stone arches.",
          "Although the causeway appeared dry at dusk; however, a rising spring tide was already creeping beneath the stone arches.",
        ],
        answerIndex: 0,
        hints: [
          "Unlike *but* or *yet*, words like *however* cannot legally join two independent clauses with only a comma before them.",
          "Check where the semicolon must sit (between the two complete clauses) and make sure the left side isn't a dependent *Although…* fragment!",
        ],
        explanation:
          "Because both halves are complete independent clauses, **'; however,'** closes the first clause cleanly before launching the contrast. The classic student trap is treating *however* like *but* and writing **', however,'** — creating an illegal comma splice — or reversing the punctuation into **', however;'**.",
      },
      {
        id: "lang-p1-composition-m1-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "discursive-argument-architecture",
        question:
          "On the discursive prompt *'Constant technological innovation always equals human progress.' Discuss.*, what is the sharpest way to **unpack the prompt's hidden assumption** in Paragraph 1?",
        options: [
          "Accept the prompt's wording completely and list four recent smartphone features that make everyday shopping faster and more entertaining.",
          "Open by announcing that you will examine both advantages and disadvantages of modern technology before deciding whether innovation is good or bad.",
          "Interrogate the term 'progress' itself — distinguishing faster technical efficiency from deeper gains in human autonomy, fairness, or civic wellbeing.",
          "Dismiss every technological advance since the Industrial Revolution as wholly destructive so your opening thesis displays bold, uncompromising conviction.",
        ],
        answerIndex: 2,
        hints: [
          "Which single loaded abstract noun in the prompt silently assumes that *newer* automatically means *better*?",
          "Broadsheet columnists elevate an essay immediately by defining contested terms instead of answering a binary yes/no trap.",
        ],
        explanation:
          "Defining **'progress'** sharply in Paragraph 1 — separating mere **technical speed** from genuine **human flourishing** — immediately frames a mature, nuanced central tension. Many students fall into the trap of mechanical throat-clearing (*'I will discuss advantages and disadvantages'*) or adopting an extreme one-sided stance that ignores the prompt's conceptual complexity.",
      },
      {
        id: "lang-p1-composition-m1-q20",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ambitious-register-proofreading",
        question:
          "During Step **E** of your PACE audit, you aim to delete empty intensifiers (*very* and *really*). Which trio replaces *very tired*, *very loud*, and *very small* with the sharpest single-word precision?",
        options: [
          "extra sleepy, super noisy, and really tiny",
          "exhausted, deafening, and minute",
          "somewhat weary, quite audible, and fairly petite",
          "extremely fatigued, tremendously roaring, and massively little",
        ],
        answerIndex: 1,
        hints: [
          "Cutting *very* works only when you replace the whole pair with one exact adjective that already carries the intensity inside itself.",
        ],
        explanation:
          "**Exhausted**, **deafening**, and **minute** encode intensity inside precise vocabulary without leaning on filler adverbs. A common proofreading trap is swapping *very* for another weak intensifier (*extremely, tremendously, super, really*), which leaves the prose just as padded and imprecise.",
      },
    ],
  },

  // =========================================================================
  // PAPER 2: Syntax Cadence, Punctuation Mastery & SPaG Surgery
  // =========================================================================
  {
    id: "lang-p1-composition-m2",
    title: "Paper 1B MCQ 2 — Syntax Rhythm, Punctuation & SPaG",
    questions: [
      {
        id: "lang-p1-composition-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Read this descriptive sentence:\n\n*\"Clutching the salt-rusted rail, I watched the ferry vanish into sea-fret.\"*\n\nWhat grammatical structure opens this sentence (*\"Clutching the salt-rusted rail,\"*) to avoid starting monotonously with *'I'*?",
        options: [
          "A fronted present-participial phrase (`-ing` opener)",
          "A passive future-perfect auxiliary clause (`will be`)",
          "An interrogative minor fragment lacking a main verb",
          "A comma splice fusing two full independent clauses",
        ],
        answerIndex: 0,
        hints: [
          "Look at the first word *'Clutching'* (`verb + -ing`) modifying the subject *'I'*.",
          "Fronting participial phrases is one of the cleanest ways to vary sentence openings.",
        ],
        explanation:
          "*'Clutching the salt-rusted rail,'* is a **fronted present-participial phrase** anchoring physical gesture before the main subject *'I'* enters.",
      },
      {
        id: "lang-p1-composition-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Watch for **dangling modifiers**! Which of these fronted participial sentences contains a comical grammatical blunder?",
        options: [
          "Sprint-breathless from the hill, Maya fumbled for the rusted gate-latch.",
          "Dripping rainwater onto the Persian rug, the antique grandfather clock chimed midnight.",
          "Wrapped in faded oilskin, the fisherman coiled his lines in silence.",
          "Trembling slightly in the draught, she held the match to the wick.",
        ],
        answerIndex: 1,
        hints: [
          "Rule: an opening `-ing` phrase MUST grammatically describe the **very first noun/subject** right after the comma!",
          "Ask which subject could not plausibly have just walked in from the rain dripping onto a rug.",
        ],
        explanation:
          "Because *'the antique grandfather clock'* immediately follows *'Dripping rainwater onto the Persian rug,'*, the grammar accidentally claims the indoor clock walked in soaked — a **dangling participle**!",
      },
      {
        id: "lang-p1-composition-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Which sentence deploys a **semicolon (`;`)** accurately to balance two contrasting independent clauses?",
        options: [
          "Although the library looked deserted from the street; three lamps burned inside.",
          "Inside the attic trunk lay; yellowed postcards, brass buttons, and dried lavender.",
          "By day the alley belonged to delivery vans and shouting porters; by midnight only stray cats patrolled the cobbles.",
          "Running as fast as my aching lungs allowed; toward the closing barrier.",
        ],
        answerIndex: 2,
        hints: [
          "Both sides of a clause-joining semicolon MUST be able to stand alone as complete sentences.",
          "Eliminate dependent 'Although…' clauses, 'lay;' before a list, and verbless fragments!",
        ],
        explanation:
          "Both *'By day the alley belonged…'* and *'by midnight only stray cats patrolled…'* are complete independent clauses balanced in temporal antithesis across `;`.",
      },
      {
        id: "lang-p1-composition-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Beyond joining two independent clauses, what is the **second legitimate high-level use of semicolons** in descriptive or discursive prose?",
        options: [
          "Replacing every question mark in rhetorical questions",
          "Putting a semicolon right after 'Dear Sir;' at the start of a letter",
          "Ending paragraphs instead of full stops",
          "Separating complex items in a 'super-list' when the individual items already contain internal commas",
        ],
        answerIndex: 3,
        hints: [
          "Imagine listing three places that each contain commas: *'stalls piled with bruised figs, dates, and walnuts; braziers spitting lamb fat, cumin, and smoke; and…'*.",
          "Without semicolons acting as 'super-commas', the list items blur together!",
        ],
        explanation:
          "Semicolons act as **super-dividers** inside multi-part lists whose items already contain internal commas, keeping complex descriptive or discursive lists crystal clear.",
      },
      {
        id: "lang-p1-composition-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ambitious-register-proofreading",
        question:
          "Spot the sentence with **100% accurate spelling** across four notorious IGCSE spelling traps:",
        options: [
          "It is definately neccessary to seperate priviledge from merit in a fair society.",
          "It is definitely neccessary to separate priviledge from merit in a fair society.",
          "It is definately necessary to seperate privilege from merit in a fair society.",
          "It is definitely necessary to separate privilege from merit in a fair society.",
        ],
        answerIndex: 3,
        hints: [
          "Check *de-**finite**-ly* (root 'finite', zero 'a') and *ne-**c**-e-**ss**-ary* (1 collar, 2 sleeves).",
          "Then verify *se-**par**-ate* ('a rat' inside) and *privi-**lege*** (zero 'd').",
        ],
        explanation:
          "**definitely** (root *finite*), **necessary** (one *c*, two *s*'s), **separate** (*par*), and **privilege** (no *d*) are among the highest-yield SPaG spellings to lock down.",
      },
      {
        id: "lang-p1-composition-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ambitious-register-proofreading",
        question:
          "Read this narrative extract:\n\n*\"Marcus eased the rusted bolt sideways and nudged the boathouse door ajar. Moonlight spills across the floorboards as a moored skiff knocks softly against the pilings.\"*\n\nWhich error must be fixed during your **PACE** audit?",
        options: [
          "Missing terminal question mark at the close of sentence two because 'as' introduces an implied interrogative clause",
          "Unintended tense drift — shifting mid-scene from past simple ('eased', 'nudged') into present simple ('spills', 'knocks')",
          "Grammatical comma splice in sentence one where 'and' fails to coordinate the two finite verbs ('eased' and 'nudged')",
          "Orthographic compounding error in 'Moonlight' and 'floorboards', both of which require hyphenation in British English",
        ],
        answerIndex: 1,
        hints: [
          "Compare the tense of Sentence 1 (*eased, nudged*) with Sentence 2 (*spills, knocks*).",
          "In the **A** step of PACE (Agreement & Tense), check that narrative tense never drifts accidentally.",
        ],
        explanation:
          "Sliding unconsciously from past simple (*eased, nudged*) into present simple (*spills, knocks*) is **tense drift** — restore *spilled* and *knocked* for consistent control.",
      },
      {
        id: "lang-p1-composition-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ambitious-register-proofreading",
        question:
          "Which upgrade replaces the weak verb + intensifier in *\"The candle flame shone **very unsteadily** in the draught\"* with the sharpest single precision verb?",
        options: [
          "The candle flame blazed steadily in the draught.",
          "The candle flame was really wobbly in the draught.",
          "The candle flame guttered in the draught.",
          "The candle flame detonated in the draught.",
        ],
        answerIndex: 2,
        hints: [
          "Look for the exact English verb meaning *'to flicker low and unevenly on the verge of going out as wax melts'* (8 letters, starts with 'g').",
          "Eliminate 'blazed steadily' (opposite meaning) and 'detonated' (exploded).",
        ],
        explanation:
          "**Guttered** captures a dying candle flame sputtering low in a draught in a single exact verb — eliminating clunky *'shone very unsteadily'*.",
      },
      {
        id: "lang-p1-composition-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ambitious-register-proofreading",
        question:
          "Which phrase shows accurate **plural possessive apostrophe** placement when referring to the shared locker room belonging to several **players**?",
        options: [
          "the player's locker room",
          "the players locker room",
          "the player's' locker room",
          "the players' locker room",
        ],
        answerIndex: 3,
        hints: [
          "First write the plural noun (*players*); because regular plural already ends in *-s*, where does the possessive apostrophe sit?",
          "Contrast singular possessive (*one player's room*) against plural possessive (*several players*).",
        ],
        explanation:
          "For a regular plural noun ending in *-s* (*players*), the possessive apostrophe sits **after** the *s*: **the players' locker room** (whereas *the women's room* uses `'s` because *women* doesn't end in *s*).",
      },
      {
        id: "lang-p1-composition-m2-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Analyse the rhythmic craft of this two-sentence descriptive sequence:\n\n*\"Down the stairwell poured coats and satchels and damp umbrellas and shouted farewells as four hundred pupils surged toward the open gates. One desk remained occupied.\"*\n\nWhy does the four-word second sentence land with such quiet emotional weight?",
        options: [
          "Syntactic contrast: front-loading an exuberant 22-word polysyndetic wave of collective motion makes the abrupt, unadorned four-word sentence isolate solitude starkly.",
          "Phonetic sound-imitation: the verb 'remained' and adjective 'occupied' deploy harsh onomatopoeic consonants that mimic the clang of school dismissal bells down the hall.",
          "Grammatical omission: stripping every concrete noun out of the opening twenty-two words forces the reader to wait until 'desk' appears for a single tangible visual anchor.",
          "Rule-breaking shock: OxfordAQA guidelines normally prohibit declarative sentences shorter than six words, so defying that ceiling creates instant surprise for the marker.",
        ],
        answerIndex: 0,
        hints: [
          "Compare the energy, length, and crowd size of Sentence 1 (*four hundred pupils*, repeated *'and'*) against Sentence 2 (*One desk*).",
          "Remember: short sentences earn their power through **contrast with the preceding wave**.",
        ],
        explanation:
          "Inverting word order (*'Down the stairwell poured…'*) and stretching Sentence 1 with **polysyndeton** builds kinetic crowd momentum so the sudden stillness of *'One desk remained occupied.'* lands with poignant precision.",
      },
      {
        id: "lang-p1-composition-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "In **Box 3 (Micro-Object Close-Up)** of a ZOOM-5 description of an abandoned theatre, which sentence zooms the camera lens tightest?",
        options: [
          "From the gilded upper balcony all the way down to the cavernous orchestra pit, the entire darkened auditorium stretched wide beneath a sagging plaster dome.",
          "Pinned beneath Seat D-14, a faded velvet programme from 1998 curled at the edges where silverfish had scalloped lacy crescents along the cast list.",
          "Outside across the rain-slicked city centre, double-decker buses and black cabs honked impatiently along six crowded avenues leading past the main entrance.",
          "Over the past century, dozens of touring orchestras and celebrated repertory companies had staged sold-out seasons inside this historic civic landmark.",
        ],
        answerIndex: 1,
        hints: [
          "Imagine switching to a macro lens just inches from the floor.",
          "Which option isolates one tiny forgotten item in crisp visual/tactile detail?",
        ],
        explanation:
          "Isolating a single 1998 programme under Seat D-14 down to silverfish nibbles ('scalloped lacy crescents') executes true **macro micro-zoom**, grounding decay in tangible specificity.",
      },
      {
        id: "lang-p1-composition-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "Read these two versions of narrative dialogue:\n- **Draft A:** *\"'I am really angry that you forgot my birthday again, Dad,' I shouted. 'I am sorry I work too much and neglect your feelings,' he replied sadly.\"*\n- **Draft B:** *\"Dad set the garage-station carnations beside the cold lasagne. 'Traffic on the ring-road,' he said to the kettle.\"*\n\nWhy does Draft B read like top-band literary fiction?",
        options: [
          "Draft B uses subtext and oblique physical props ('garage-station carnations', 'cold lasagne', speaking 'to the kettle' to avoid eye contact) so the reader deduces guilt and hurt without wooden on-the-nose speeches.",
          "Draft A actually demonstrates stronger characterisation because authentic dialogue always requires speakers to state their deepest psychological motives and resentments explicitly aloud.",
          "Draft B achieves calm emotional restraint by showing that the family has completely resolved any birthday tension and shares light-hearted everyday conversation about commuter traffic.",
          "Draft B earns higher AO6 accuracy by omitting quotation marks, reporting clauses, and sentence-final punctuation, proving that minimalist dialogue strips away standard grammar conventions.",
        ],
        answerIndex: 0,
        hints: [
          "Think about what cheap petrol-station flowers, cold dinner, and refusing to meet your daughter's eyes (*'said to the kettle'*) tell us silently.",
          "Subtext beats 'on-the-nose' soap-opera exposition every time!",
        ],
        explanation:
          "Real people rarely narrate their inner motives directly; oblique props (*garage-station carnations*, *cold lasagne*) and averted gaze (*'to the kettle'*) pack maximum emotional truth into minimal words.",
      },
      {
        id: "lang-p1-composition-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-argument-architecture",
        question:
          "Which opening sentence best launches a Grade-9 **discursive essay** on *'Should zoos exist in the twenty-first century?'*?",
        options: [
          "In this essay I am going to talk about the pros and cons of zoos and then give my personal opinion at the end.",
          "Zoos are 100% cruel prisons and anyone who visits a zoo hates animals!!",
          "Few modern institutions embody a sharper moral paradox than the contemporary zoo: an ark built to rescue endangered species by confining them behind reinforced glass.",
          "Last Tuesday my cousin went to a zoo and bought an ice cream near the penguins.",
        ],
        answerIndex: 2,
        hints: [
          "Cut meta-commentary ('In this essay I am going to…'), angry rants, and trivial anecdotes.",
          "Look for an authoritative broadsheet hook using **colon spotlighting** and **conceptual paradox** (*ark* vs *glass confinement*).",
        ],
        explanation:
          "Framing the topic's central **moral paradox** immediately via a colon apposition (*'an ark built to rescue… by confining them'*) establishes mature discursive command from Line 1.",
      },
      {
        id: "lang-p1-composition-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-argument-architecture",
        question:
          "In discursive prose, why are **modal verbs and qualifiers** (*may, tends to, often, risks, seldom*) superior to absolute sweeping claims (*always, everyone, never, every teenager*)?",
        options: [
          "They expand sentence length effortlessly with extra auxiliary words, helping candidates hit higher word counts under exam time pressure.",
          "They demonstrate nuanced intellectual precision — insulated against obvious exceptions that instantly discredit absolute generalisations.",
          "They allow a candidate to hedge every claim ambiguously so the examiner cannot tell whether the essay holds any underlying viewpoint at all.",
          "OxfordAQA's AO6 grammar rubric mandates that every discursive sentence include at least one modal verb to qualify for Level 4 punctuation.",
        ],
        answerIndex: 1,
        hints: [
          "If you claim *'Every teenager hates reading'*, one single bookish teenager disproves your whole sentence!",
          "Compare that fragility with *'Algorithmic feeds risk crowding out sustained deep reading'*.",
        ],
        explanation:
          "Calibrated **epistemic modality** (*risks, tends to, seldom*) makes claims logically defensible and gives your prose calm, scholarly authority.",
      },
      {
        id: "lang-p1-composition-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Read this sentence:\n\n*\"The headmaster praised resilience, integrity, and punctuality — virtues noticeably absent from his own forty-minute late arrival.\"* \n\nHow does the **single em-dash (`—`)** operate stylistically at the end of this clause?",
        options: [
          "It introduces a neutral encyclopaedic gloss that defines the dictionary meaning of 'punctuality' for readers unfamiliar with the term.",
          "It substitutes casually for a missing question mark at the close of an implied rhetorical interrogation directed at the headmaster.",
          "It acts as a satirical turn / sting-in-the-tail hinge, pausing briefly before undercutting lofty official rhetoric with dry ironic observation.",
          "It creates a non-standard punctuation splice because a single em-dash may never appear in formal prose without a second closing partner.",
        ],
        answerIndex: 2,
        hints: [
          "Notice the formal tricolon before `—` (*resilience, integrity, and punctuality*) vs the dryly devastating exposure after `—`.",
          "A single trailing em-dash is classic craft for an ironic twist or pointed apposition!",
        ],
        explanation:
          "A **single em-dash** before a trailing appositional phrase (*'— virtues noticeably absent…'*) creates a crisp comedic/satirical beat that punctures hypocrisy.",
      },
      {
        id: "lang-p1-composition-m2-q15",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ambitious-register-proofreading",
        question:
          "In the **TiPToP** paragraphing mnemonic, when MUST you start a new paragraph?",
        options: [
          "Mechanically after every fifth sentence across the entire composition, regardless of whether topic or speaker changes",
          "Strictly once a paragraph fills half an exam booklet page, keeping every block visually identical in printed height",
          "Only at the midpoint between your opening hook and closing summary, dividing the essay into two symmetrical halves",
          "Whenever Time, Place, Topic, or Person (speaker / camera focus) shifts — or to isolate a deliberate one-line fulcrum",
        ],
        answerIndex: 3,
        hints: [
          "Unpack **Ti** - **P** - **To** - **P**!",
        ],
        explanation:
          "**TiPToP** (**Ti**me, **P**lace, **To**pic, **P**erson/speaker) governs purposeful paragraphing alongside intentional single-sentence paragraphs for rhythmic emphasis.",
      },
      {
        id: "lang-p1-composition-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "In **Box 2 (Mid-Ground Architecture)** of a ZOOM-5 description of a cavernous Victorian railway terminus, which sentence best sustains **one cohesive extended metaphor**?",
        options: [
          "Arched iron ribs curved overhead like the hull of a beached leviathan, its soot-darkened glass clerestory filtering pale mist across the echoing concourse.",
          "Arched iron ribs curved overhead like a giant whale while ticket booths sparkled like birthday cakes and commuters swarmed like angry wasps.",
          "The large nineteenth-century station building contained twelve numbered platforms, brick waiting rooms, and a wide glass ceiling above the concourse.",
          "Suddenly a hooded thief sprinted past the iron pillars, vaulted over the barrier, and vanished down the subway steps while whistles shrieked.",
        ],
        answerIndex: 0,
        hints: [
          "Check which sentence keeps every architectural detail inside one unified figurative field instead of mixing clashing similes or launching an action chase.",
          "Look for sustained maritime/anatomical resonance across the iron arches and roof.",
        ],
        explanation:
          "Sustaining the **beached leviathan / iron ribs** image across the terminal's structure animates mid-ground architecture with cohesive artistry. Students frequently fall into the trap of piling incompatible similes (*whale + birthday cakes + angry wasps*) or breaking pure description with sudden thriller action (*hooded thief sprinting*).",
      },
      {
        id: "lang-p1-composition-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "Why does top-band Paper 1B narrative planning follow the **Rule of 2 Characters Max** (the narrator plus at most one other figure) inside a 60-minute story?",
        options: [
          "OxfordAQA's narrative rubric deducts technical-accuracy marks whenever more than two proper nouns appear inside a single composition.",
          "Restricting the cast to two people guarantees you never need to use paragraph breaks or speech marks anywhere in the narrative.",
          "In 500–650 words, a large cast of six friends collapses into indistinguishable names and shallow chatter, whereas two figures allow nuanced subtext and psychological tension.",
          "Focusing on two figures forces the narrative to span several decades so each character's full childhood backstory can be explained chronologically.",
        ],
        answerIndex: 2,
        hints: [
          "Estimate how many words you have left per character if six teenagers all speak inside a 550-word exam story.",
          "Depth of interiority and oblique tension always outscore crowded ensemble casts.",
        ],
        explanation:
          "Limiting the cast to **one or two figures** preserves space for interiority, physical gesture, and subtext within 500–650 words. A common student misconception is thinking a lively group of five or six friends makes a story richer — in practice, crowded casts blur voices and force shallow ping-pong dialogue.",
      },
      {
        id: "lang-p1-composition-m2-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "When using **paired em-dashes (`— ... —`)** for a mid-clause sensory zoom, the surrounding sentence MUST remain grammatically complete if the dashed phrase is removed. Which sentence passes this test?",
        options: [
          "The brass bell — rusted green along its rim and silent since the storm —.",
          "The harbour pilot — salt-stiffened oilskin creaking at every turn — angled the prow cleanly between the granite piers.",
          "Beneath the low vault — damp plaster flaking onto the flagstones — echoed across the empty gallery.",
          "Running across the drenched courtyard — my satchel slapping heavily against my hip — and unlocked the oak porch.",
        ],
        answerIndex: 1,
        hints: [
          "Physically cover everything from the first `—` to the second `—` and read what remains aloud.",
          "Verify that the remaining skeleton has both a clear grammatical subject and a finite main verb!",
        ],
        explanation:
          "Lifting out *'— salt-stiffened oilskin creaking at every turn —'* leaves the crisp, intact clause *'The harbour pilot angled the prow cleanly between the granite piers.'* A frequent student error is dropping the main verb or subject inside the dashes, leaving behind a broken fragment like *'Beneath the low vault echoed…'*.",
      },
      {
        id: "lang-p1-composition-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-argument-architecture",
        question:
          "Compare these two sentences from a discursive essay on *'Should public transport be free in major cities?'*:\n- **Draft 1:** *\"In my personal opinion, I really think that free buses would probably be a good idea because I believe poor people would save money.\"*\n- **Draft 2:** *\"Eliminating commuter fares could transform urban mobility from a daily financial toll into a shared civic utility, easing pressure on lower-income households.\"*\n\nWhy does Draft 2 command a far higher discursive band?",
        options: [
          "Draft 2 replaces timid, repetitive first-person hedging ('In my personal opinion, I really think… I believe') with authoritative impersonal framing, calibrated modality ('could'), and exact civic vocabulary.",
          "Draft 2 avoids mentioning economic effects completely, keeping the paragraph purely lyrical so the essay reads like creative descriptive fiction.",
          "Draft 1 actually scores higher for discursive authenticity because repeating 'I think' and 'I believe' proves that the candidate holds personal ownership of the thesis.",
          "Draft 2 gains automatic technical credit because formal broadsheet arguments are required to eliminate all modal verbs and express claims as absolute certainties.",
        ],
        answerIndex: 0,
        hints: [
          "Notice how many wasted words Draft 1 spends announcing that the writer has an opinion before reaching the actual idea.",
          "Contrast *'In my opinion, I really think'* with impersonal analytical phrasing plus modal *could*.",
        ],
        explanation:
          "Impersonal broadsheet phrasing paired with **modal precision** (*could transform*) and concrete terms (*financial toll, civic utility*) projects calm intellectual authority. Many students fall into the trap of padding every sentence with *'I think / In my opinion / I believe'*, which dilutes voice and makes the argument sound tentative rather than reasoned.",
      },
      {
        id: "lang-p1-composition-m2-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ambitious-register-proofreading",
        question:
          "During Step **A (Agreement & Tense)** of the PACE audit, watch for tricky plural nouns sitting between a singular subject and its verb. Which sentence demonstrates **100% accurate subject-verb agreement**?",
        options: [
          "The row of storm-battered cottages along the northern cliffs were silhouetted against bruised clouds.",
          "Neither the constant chatter of passing commuters nor the screech of rail-brakes were enough to wake him.",
          "Each of the weathered porcelain teacups on the top shelf have a hairline crack near the handle.",
          "The cluster of abandoned glasshouses behind the walled orchard was slowly surrendering to brambles and ivy.",
        ],
        answerIndex: 3,
        hints: [
          "Cross out intervening prepositional phrases (*of storm-battered cottages*, *of weathered teacups*, *of abandoned glasshouses*) to uncover the true grammatical subject.",
          "Remember: singular head nouns (*row*, *cluster*, *each*) require singular verbs (*was*, *has*)!",
        ],
        explanation:
          "The true head noun is singular **'cluster'** (not the nearby plural *glasshouses*), so singular **'was'** agrees accurately. The classic student SPaG trap is letting a nearby plural noun (*cottages, teacups*) hijack the verb into plural *were* or *have* — or forgetting that *Each of…* always takes a singular verb.",
      },
    ],
  },

  // =========================================================================
  // PAPER 3: Discursive Mastery, Register Control & Examiner Polish
  // =========================================================================
  {
    id: "lang-p1-composition-m3",
    title: "Paper 1B MCQ 3 — Discursive Balance, Register & Polish",
    questions: [
      {
        id: "lang-p1-composition-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "discursive-argument-architecture",
        question:
          "What is the rhetorical term for **posing a pointed question and immediately answering it yourself** (e.g. *\"Does constant connectivity deepen empathy? Seldom: outrage travels six times faster than nuance.\"* )?",
        options: [
          "Hypophora",
          "Pathetic fallacy",
          "Comma splice",
          "Analepsis",
        ],
        answerIndex: 0,
        hints: [
          "Unlike an unanswered *rhetorical question*, this 9-letter Greek device supplies the immediate answer right after `?`.",
        ],
        explanation:
          "**Hypophora** raises a framing question and answers it concisely, steering reader logic far more forcefully than chaining unanswered rhetorical questions.",
      },
      {
        id: "lang-p1-composition-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-argument-architecture",
        question:
          "Compare two discursive transitions introducing a rebuttal after a concession:\n- **Draft A:** *\"On the other hand, however, having said that, I disagree with those people because they are wrong.\"*\n- **Draft B:** *\"Notwithstanding these short-term gains in convenience, outsourcing every friction to algorithms quietly atrophies independent judgement.\"*\n\nWhy does Draft B score top band?",
        options: [
          "Draft A actually achieves clearer signposting because stacking three consecutive transitional markers ('On the other hand, however, having said that') emphasises confident argumentative energy.",
          "Draft B uses a crisp subordinative concession ('Notwithstanding these short-term gains…') to bridge seamlessly from acknowledged benefit to deeper long-term cost without clumsy throat-clearing.",
          "Draft B maintains strict academic neutrality by refusing to advance any evaluative judgement on algorithmic convenience, leaving the reader to weigh both sides independently.",
          "Draft B establishes peer warmth by slipping into conversational slang and informal contractions, stripping away the formal register expected in broadsheet discursive essays.",
        ],
        answerIndex: 1,
        hints: [
          "Notice how *'Notwithstanding these short-term gains in convenience,'* looks backward at the previous paragraph AND pivots forward in one clean syntactic sweep.",
          "Draft A stacks redundant connectives ('On the other hand, however, having said that') plus tautology ('disagree… because they are wrong').",
        ],
        explanation:
          "Sophisticated **cohesive bridging** (*'Notwithstanding these short-term gains…'*) links paragraphs conceptually rather than bolting on clunky boilerplate.",
      },
      {
        id: "lang-p1-composition-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-argument-architecture",
        question:
          "Read this discursive closing sentence:\n\n*\"We have engineered pocket supercomputers capable of translating fifty languages in a blink; we have not yet engineered the patience to listen to a neighbour across a fence.\"*\n\nWhich syntactic craft device gives this conclusion its memorable punch?",
        options: [
          "Acoustic onomatopoeia and dense plosive alliteration mimicking the mechanical clicks of smartphones and suburban garden gates across both halves",
          "Direct second-person imperative commands ordering readers to abandon digital devices immediately and converse outdoors with neighbouring households",
          "Antithesis — parallel clauses ('We have engineered…; we have not yet engineered…') balanced across a semicolon to contrast technological triumph with human deficit",
          "Non-linear chronological analepsis looping back to an earlier childhood anecdote in order to contrast past rural harmony with modern urban isolation",
        ],
        answerIndex: 2,
        hints: [
          "Look at the symmetrical parallel grammar across the semicolon contrasting *global tech mastery* vs *local human listening*.",
          "What 10-letter Greek term names balanced syntactic opposition?",
        ],
        explanation:
          "**Antithesis** places contrasting ideas in parallel grammatical frames across a semicolon, landing a resonant broadsheet conclusion without preachy shouting.",
      },
      {
        id: "lang-p1-composition-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "Which compound modifier best elevates a description of **abandoned iron harbour chains** without slipping into purple prose?",
        options: [
          "very old rusty",
          "multitudinously cerulean",
          "super-duper ancient",
          "barnacle-crusted",
        ],
        answerIndex: 3,
        hints: [
          "Look for concrete, tactile maritime accuracy coined via a crisp hyphenated modifier.",
          "Eliminate weak 'very old', nonsensical 'cerulean' (sky-blue!), and colloquial 'super-duper'.",
        ],
        explanation:
          "**Barnacle-crusted** is concrete, tactile, and authentically maritime — delivering instant visual and textural precision in two hyphenated words.",
      },
      {
        id: "lang-p1-composition-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "In **Box 5 (Transformed Sky Return)** of a ZOOM-5 descriptive essay that opened at oppressive, brassy pre-monsoon noon, which ending creates the most cohesive **structural closure**?",
        options: [
          "Returning to the sky as the bruised purple cloud-bank finally splits, washing the dusty mango leaves in cool silver sheet-rain that releases petrichor from the baked earth.",
          "Jumping abruptly forward five years to a sunlit university campus in New York where the narrator celebrates winning an international journalism scholarship.",
          "Cutting off the final descriptive sentence mid-clause with an ellipsis to suggest realistically that the narrator's observation was cut short by time running out.",
          "Copying the opening paragraph's exact imagery and oppressive pre-monsoon heat word-for-word at the close so the atmosphere remains frozen in unbroken symmetry.",
        ],
        answerIndex: 0,
        hints: [
          "Box 1 established oppressive pre-storm heat overhead; Box 5 should return upward with **transformed weather/light** (release, dusk, or aftermath).",
          "Bonus sensory craft: *petrichor* (the earthy scent when rain hits dry ground)!",
        ],
        explanation:
          "Returning the camera upward as the monsoon finally breaks resolves Box 1's atmospheric tension through a **transformed cyclical frame**.",
      },
      {
        id: "lang-p1-composition-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "Why can isolating a **single-sentence paragraph** (e.g. *\"The envelope was already unsealed.\"* ) midway through a narrative boost your organisation mark?",
        options: [
          "It inflates the apparent paragraph tally on the page, persuading examiners that the candidate sustained greater structural development across a short timed response.",
          "Framed by white space between fuller paragraphs, it acts as a visual and rhythmic fulcrum — forcing the reader to pause on the exact moment of discovery or emotional shift.",
          "OxfordAQA's Paper 1 Section B mark scheme rewards uniform micro-paragraphing, encouraging writers to keep every paragraph throughout a narrative to one sentence.",
          "Placing a brief clause on its own line removes the grammatical requirement for standard terminal punctuation or cohesive linkage with the surrounding scene.",
        ],
        answerIndex: 1,
        hints: [
          "Notice that a one-line paragraph works *only* by contrast with full, well-developed paragraphs before and after it.",
          "Think of visual pacing on the page.",
        ],
        explanation:
          "Used **sparingly** (once per composition) at the pivot moment, a standalone single-sentence paragraph demonstrates conscious **paragraphing for effect**.",
      },
      {
        id: "lang-p1-composition-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ambitious-register-proofreading",
        question:
          "Spot the homophone error hidden inside this discursive sentence:\n\n*\"Principled leaders must listen to their conscious rather than chasing fleeting applause.\"*",
        options: [
          "'Principled' (adjective = ethical) should be replaced by the noun 'Principal'",
          "'their' (possessive determiner) should be replaced by the adverb 'there'",
          "'fleeting' (brief/passing) should be spelt 'fleating' in British English",
          "'conscious' (adjective = awake/aware) should be the moral noun 'conscience'",
        ],
        answerIndex: 3,
        hints: [
          "Look right after possessive *'their'* — grammar demands a **noun**, not an adjective meaning 'awake'.",
          "Recall the 10-letter moral noun spelt `con + science`.",
        ],
        explanation:
          "**Conscious** is an adjective meaning awake (*'fully conscious'*); the noun meaning inner moral sense is **conscience** (*con + science*).",
      },
      {
        id: "lang-p1-composition-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ambitious-register-proofreading",
        question:
          "Which sentence maintains **consistent formal discursive register** without jarring colloquialisms?",
        options: [
          "Fast fashion is low-key wrecking river ecosystems and companies seriously need to chill out.",
          "Honestly, fast fashion is a massive vibe-killer for the planet, ngl.",
          "Fast fashion totally sucks coz cheap clothes get chucked in landfill super quick.",
          "Disposable garment cycles externalise severe ecological costs onto river basins while training consumers to treat clothing as single-use packaging.",
        ],
        answerIndex: 3,
        hints: [
          "Eliminate slang and textspeak (*low-key, chill out, vibe-killer, ngl, sucks, coz, chucked*).",
          "Look for precise economic/ecological lexis (*externalise, disposable garment cycles*).",
        ],
        explanation:
          "Sustaining crisp, formal analytical register (*externalise, ecological costs, single-use packaging*) meets top-band audience/purpose expectations for discursive essays.",
      },
      {
        id: "lang-p1-composition-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "discursive-argument-architecture",
        question:
          "What is the logical flaw known as **strawmanning** in argumentative/discursive writing?",
        options: [
          "Distorting an opposing viewpoint into an absurd, exaggerated caricature that nobody actually holds, just so you can knock it down easily",
          "Sustaining an extended rural or agricultural metaphor across a discursive essay rather than anchoring paragraphs in urban civic examples",
          "Articulating the most compelling, intellectually fair version of a rival viewpoint before refuting its underlying premise in your rebuttal",
          "Organising a formal essay into five rigid, pre-planned paragraphs whose symmetrical length leaves zero room for spontaneous rhetorical shifts",
        ],
        answerIndex: 0,
        hints: [
          "Picture building a flimsy figure stuffed with straw instead of facing your real opponent (the opposite of *steelmanning*).",
          "Example: claiming advocates of public transport 'want everyone to ride donkeys in the mud'.",
        ],
        explanation:
          "**Strawmanning** caricatures the opposing view dishonestly, making the writer look insecure; **steelmanning** engages the strongest counter-case and dismantles it persuasively.",
      },
      {
        id: "lang-p1-composition-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Read this descriptive sentence:\n\n*\"Neither the stationmaster's whistle nor the hiss of steam could drown out the silence between my parents.\"*\n\nWhich correlative conjunction pair structures the subject — and why is *\"silence\"* amid *\"whistle\"* and *\"steam\"* effective?",
        options: [
          "'Either / or' — presenting two mutually exclusive railway sounds to confirm that the evening express has been abruptly cancelled",
          "'Neither / nor' — pairing acute industrial noise against emotional 'silence' to show interpersonal estrangement feels louder than machinery",
          "'Both / and' — combining two sensory phrases to suggest that the narrator's parents are arguing loudly above the crowded platform",
          "'Not only / but also' — escalating railway imagery to celebrate the dramatic power of vintage steam engineering along the concourse",
        ],
        answerIndex: 1,
        hints: [
          "Spot the correlative pair **Neither X nor Y** at the start of the clause.",
          "Then unpack the paradox of loud mechanical noises failing to 'drown out' heavy emotional silence.",
        ],
        explanation:
          "**Neither… nor…** gives poised syntactic control while paradoxically framing unspoken family tension ('silence') as more overpowering than industrial noise.",
      },
      {
        id: "lang-p1-composition-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "Which narrative opening best executes **in medias res** rather than slow chronological throat-clearing?",
        options: [
          "My name is Liam, I am sixteen years old, and I want to tell you about an unforgettable Tuesday last November.",
          "Beep! Beep! My alarm rang at 7:00 a.m., so I brushed my teeth, ate cornflakes, and walked to the bus stop.",
          "Saltwater was already lapping over the bottom step of the cellar when the torch beam died.",
          "Once upon a time in a small coastal town there lived a family near a lighthouse.",
        ],
        answerIndex: 2,
        hints: [
          "Cut introductions ('My name is…'), morning alarm-clock routines, and fairy-tale formulas.",
          "Which line drops us straight into sensory urgency at the exact second jeopardy tightens?",
        ],
        explanation:
          "Plunging straight into rising water + dying light (*'Saltwater was already lapping… when the torch beam died.'*) establishes instant stakes, setting, and sensory peril.",
      },
      {
        id: "lang-p1-composition-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ambitious-register-proofreading",
        question:
          "During Step **E (Echoes & Cuts)** of the PACE 5-minute audit, you spot this sentence in your draft:\n\n*\"The dark corridor led into a dark hall where dark shadows stretched across the dark tiles.\"*\n\nWhat is the best surgical revision?",
        options: [
          "Substitute a single more emphatic synonym across every slot — replacing all four occurrences of 'dark' with 'pitch-black' so the gloomy tone stays completely uniform.",
          "Retain all four occurrences of 'dark' intact and defend the repetition in your margin plan as deliberate anaphora designed to emphasise claustrophobic architectural gloom.",
          "Keep one 'dark' or 'unlit' and differentiate the remaining textures precisely: e.g. 'The unlit corridor opened into a cavernous hall where ink-stained shadows stretched across slate tiles.'",
          "Delete the entire corridor sentence and its surrounding descriptive paragraph during proofreading, leaving a clean structural jump straight to the next dialogue exchange.",
        ],
        answerIndex: 2,
        hints: [
          "Accidental lexical echoing ('dark… dark… dark… dark') reveals rushed drafting rather than rhetorical craft.",
          "Replace redundant echoes with distinct spatial/visual precision (*unlit, cavernous, ink-stained, slate*).",
        ],
        explanation:
          "Eliminating accidental **lexical echoes** by differentiating light, scale, and material (*unlit, cavernous, ink-stained, slate*) instantly lifts vocabulary into top band.",
      },
      {
        id: "lang-p1-composition-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "What literary device blends two different sensory modalities together — such as describing a trumpet blast as *'a jagged scarlet cry'* or silence as *'velvet-cold'*?",
        options: [
          "Comma splice",
          "Malapropism",
          "Chronology",
          "Synaesthesia",
        ],
        answerIndex: 3,
        hints: [
          "Notice two separate sensory channels blended together: visual colour (*scarlet*) + sound (*cry*).",
          "Greek roots *syn-* (together) + *aisthesis* (sensation).",
        ],
        explanation:
          "**Synaesthesia** fuses two distinct senses (*scarlet* sight + *cry* sound) to create arresting, original descriptive imagery when used with restraint.",
      },
      {
        id: "lang-p1-composition-m3-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-argument-architecture",
        question:
          "In a discursive conclusion on *'Does technology liberate or enslave us?'*, why is **reframing the binary** stronger than simply repeating Paragraph 1 word-for-word?",
        options: [
          "Repeating Paragraph 1 verbatim feels circular and stagnant; reframing the binary ('Tools neither liberate nor enslave on their own: they magnify the discipline — or distraction — of the hands that hold them') leaves the examiner with earned synthesis.",
          "Effective discursive conclusions avoid revisiting earlier ideas at all, introducing three brand-new technological subtopics in the final lines to broaden the essay's conceptual range before time expires.",
          "Ending with a modest personal apology ('Although I cannot definitively resolve this complex debate, both sides raise valid points') demonstrates balanced British restraint more reliably than any synthesis.",
          "Formal conclusions carry zero separate assessment weight under OxfordAQA's Paper 1B mark scheme, so ending immediately after the counter-argument paragraph saves time for proofreading earlier vocabulary.",
        ],
        answerIndex: 0,
        hints: [
          "The examiner's final impression sits right after your closing sentence!",
          "Transcending a simplistic *either/or* binary into conditional wisdom signals Grade-9 synthesis.",
        ],
        explanation:
          "A **synthesis conclusion** resolves the essay's tension on higher conceptual ground rather than rehashing earlier points mechanically.",
      },
      {
        id: "lang-p1-composition-m3-q15",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ambitious-register-proofreading",
        question:
          "Roughly what **word-count sweet spot** allows a Year 11 candidate in 60 minutes to achieve full structural development AND leave 5 minutes for error-free SPaG polishing?",
        options: [
          "120–180 words (half a page)",
          "450–650 words (roughly 2.5 to 3.5 neat exam pages)",
          "1,400–1,800 words (eight frantic pages)",
          "Exactly 50 words",
        ],
        answerIndex: 1,
        hints: [
          "Too short (<250w) lacks structural arc; too long (>1,000w) collapses into unproofread comma splices and plot bloat.",
        ],
        explanation:
          "**450–650 words** gives ample canvas for 5 crafted paragraphs (ZOOM-5, ARC-4, or THESIS-5) while preserving time to polish every sentence and punctuation mark.",
      },
      {
        id: "lang-p1-composition-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "In **Box 4 (Non-Visual Sensory Shift)** of a ZOOM-5 description of a neighbourhood bakery before sunrise, which sentence best fulfils the craft target?",
        options: [
          "Rows of bright red awnings hung above clean rectangular glass display windows painted with gold lettering along the wide pavement.",
          "Inside the bakery stood three tall silver ovens, six wooden shelves, a white tiled floor, and a black chalkboard listing loaf prices.",
          "Warm yeast and toasted sesame drifted through the cracked hatch while oven-racks clattered softly against flour-dusted steel and oven heat prickled the skin.",
          "The baker looked happily at the golden croissants and felt proud because everything smelled really nice and looked delicious.",
        ],
        answerIndex: 2,
        hints: [
          "Box 4 asks you to 'close your eyes' and anchor the scene in at least two **non-visual** senses (olfactory, auditory, tactile, or gustatory).",
          "Eliminate pure visual inventories (*red awnings, white tiles*) and abstract telling (*smelled really nice*).",
        ],
        explanation:
          "Layering **olfactory** (*warm yeast, toasted sesame*), **auditory** (*clattered softly*), and **tactile** (*flour-dusted steel, heat prickled*) immersion executes Box 4 cleanly. Students often slip back into purely visual cataloguing (*awnings, shelves, tiles*) or write vague telling (*smelled really nice*) instead of concrete sensory nouns.",
      },
      {
        id: "lang-p1-composition-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "After entering a brief past-perfect flashback (*\"Five summers earlier, my uncle had taught me how to plane cedar along the grain…\"*), how should you transition cleanly **back into the present narrative scene**?",
        options: [
          "Anchor a concrete sensory trigger in the present room and resume consistent past simple: 'A sudden cough from the hallway snapped me back; I set the chisel down on the sawdust.'",
          "Switch abruptly into present continuous tense ('A sudden cough is snapping me back and I am setting the chisel down') so the reader feels the timeline has shifted.",
          "Stay locked in past perfect ('A cough had snapped me back; I had set the chisel down') for the remainder of the narrative to guarantee grammatical consistency.",
          "Insert an explicit bracketed stage heading ('[END OF FLASHBACK — BACK TO PRESENT DAY]') between paragraphs so the chronology cannot possibly be misread.",
        ],
        answerIndex: 0,
        hints: [
          "Past perfect (`had + participle`) marks the *earlier* time layer; what main narrative tense governs the present-day scene of a past-tense story?",
          "Look for an organic sensory anchor (*a sudden cough*) paired with clean return to past simple.",
        ],
        explanation:
          "Returning via a concrete sensory anchor (*cough from the hallway*) and resuming **past simple** (*snapped, set*) keeps chronology effortless and literary. Common traps include drifting accidentally into present tense (*is snapping*) or stranding the whole ending in clunky *had + participle* verbs.",
      },
      {
        id: "lang-p1-composition-m3-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "What is the Grade-9 Paper 1B rule governing **ellipses (`…`)** and **exclamation marks (`!`)**?",
        options: [
          "Stack double exclamation marks ('!!') or question-exclamations ('?!') whenever dialogue turns urgent, and lengthen ellipses to six dots ('......') for deeper suspense.",
          "End every paragraph of a narrative with an ellipsis so the examiner feels continuous cliffhanger momentum throughout the script.",
          "Avoid full stops during tense moments and substitute rapid chains of exclamation marks and ellipses to mirror a racing heartbeat.",
          "Use an ellipsis at most once with exactly three dots for genuine trailing uncertainty, and never use comic-book typography like '!!', '?!', or ALL-CAPS in exam prose.",
        ],
        answerIndex: 3,
        hints: [
          "Think about how prestige novels and broadsheets generate suspense — through syntax and verbs, or through comic-book punctuation?",
        ],
        explanation:
          "Restraint signals literary maturity: **three dots at most once** for trailing hesitation, and zero `!!`, `?!`, or `......`. A widespread student trap is believing extra exclamation marks or six-dot ellipses add drama, when examiners actually penalise them as informal comic-book typography.",
      },
      {
        id: "lang-p1-composition-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "discursive-argument-architecture",
        question:
          "On the discursive prompt *'A wholly cashless society would benefit everyone.' Discuss.*, which rebuttal hinge best uses the **Short-Term Practical Benefit vs Long-Term Cultural Cost** strategy?",
        options: [
          "Cashless payments are totally terrible for everyone and nobody should ever tap a bank card in a shop again.",
          "Contactless cards are slightly quicker in cafés, whereas physical banknotes are printed on polymer and come in several colours.",
          "Granted, tap-and-go checkout trims daily friction for urban commuters; yet dismantling physical currency quietly risks excluding unbanked elders while turning every minor purchase into a permanent trackable data-point.",
          "Ninety-six percent of European economists confirmed last month that digital payments are convenient, so cashless economies clearly have no serious drawbacks.",
        ],
        answerIndex: 2,
        hints: [
          "First spot the genuine practical benefit conceded fairly (*trims daily friction*), then look for the deeper structural or civic cost exposed after the semicolon pivot.",
          "Reject rants, fabricated statistics, and trivial surface comparisons.",
        ],
        explanation:
          "Conceding **short-term checkout convenience** before pivoting via **'; yet'** to **long-term civic exclusion and privacy loss** demonstrates Grade-9 dialectical depth. Students often lose marks either by inventing fake economic statistics or by contrasting convenience with trivial physical details (*polymer colours*) instead of deeper human principles.",
      },
      {
        id: "lang-p1-composition-m3-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ambitious-register-proofreading",
        question:
          "In standard IGCSE exam usage, **`affect`** is a verb (*to influence*) and **`effect`** is a noun (*a result*). Spot the ONLY sentence that uses both words accurately:",
        options: [
          "Relentless smartphone notifications had a corrosive affect on adolescent sleep, which in turn effected classroom concentration.",
          "Relentless smartphone notifications had a corrosive effect on adolescent sleep, which in turn affected classroom concentration.",
          "Relentless smartphone notifications had a corrosive affect on adolescent sleep, which in turn affected classroom concentration.",
          "Relentless smartphone notifications had a corrosive effect on adolescent sleep, which in turn effected classroom concentration.",
        ],
        answerIndex: 1,
        hints: [
          "Check the word class of each slot: after the article + adjective (*a corrosive ___*), you need a **noun**; after *in turn*, you need a past-tense **verb**.",
          "Noun = `effect`; verb = `affected`.",
        ],
        explanation:
          "*'A corrosive **effect**'* requires the **noun** (result), while *'in turn **affected**'* requires the transitive **verb** (influenced). A high-cost SPaG trap is memorising *affect* alone and dropping it automatically after an adjective (*a corrosive affect*), which reverses word class.",
      },
    ],
  },

  // =========================================================================
  // PAPER 4: Sensory Architecture, Motifs & Narrative Voice
  // =========================================================================
  {
    id: "lang-p1-composition-m4",
    title: "MCQ Paper 4 — Sensory Architecture, Motifs & Narrative Voice",
    questions: [
      {
        id: "lang-p1-composition-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "Read this descriptive opening:\n\n*\"A bruised pewter dusk pressed down across the slate chimney-pots, draining the estuary to dull tin while distant gull-cries thinned into the chill wind.\"*\n\nWhich box of the **ZOOM-5** descriptive blueprint does this paragraph execute?",
        options: [
          "Box 3 — Extreme Micro-Object Close-Up zooming inches from a single forgotten floor detail",
          "Box 5 — Transformed Weather Shift pulling back to resolve the opening atmosphere at the close",
          "Box 1 — Wide Sky / Weather panoramic overhead establishing baseline mood via light, colour, and pathetic fallacy",
          "Box 4 — Pure Non-Visual Sensory Shift closing off sight entirely to catalogue indoor scents and textures",
        ],
        answerIndex: 2,
        hints: [
          "Track where the cinema camera is pointing first: overhead sky, colour wash, and panoramic mood.",
        ],
        explanation:
          "Opening with a panoramic view of **'bruised pewter dusk'** pressing across chimneys and estuary executes **Box 1 (Wide Sky / Weather)** via pathetic fallacy and chromatic mood. Students often mislabel any paragraph containing a single sound (*gull-cries*) as Box 4, missing that the primary lens here is panoramic sky-level framing.",
      },
      {
        id: "lang-p1-composition-m4-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "Why does zooming onto **one tiny imperfect detail** — such as a missing coat button, a buzzing strip-light, or a single ant crossing a marble counter — make an imagined setting feel more authentic than listing an entire skyline?",
        options: [
          "Concrete micro-flaws anchor the reader's eye in lived reality, proving selective artistic observation rather than generic postcard generalities.",
          "Examiners automatically deduct AO5 credit whenever a descriptive composition mentions tall buildings, bridges, or natural horizons.",
          "Describing microscopic objects uses shorter words, guaranteeing the writer finishes twenty minutes early without needing to check spelling.",
          "Focusing solely on broken objects signals to the examiner that a dramatic burglary or natural disaster is about to disrupt the next paragraph.",
        ],
        answerIndex: 0,
        hints: [
          "Compare a generic tourist brochure (*'tall skyscrapers stood along the river'*) with one concrete lived detail nobody else would invent.",
          "Think about why **Box 3 (Micro-Object Close-Up)** sits right at the heart of ZOOM-5.",
        ],
        explanation:
          "Selective **micro-observation** creates tactile verisimilitude that generic skyline sweeps cannot replicate. A common student trap is assuming grand scale equals grand writing — when sweeping panoramic lists without macro detail quickly read like hollow brochure clichés.",
      },
      {
        id: "lang-p1-composition-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "Compare two descriptive sentences using **pathetic fallacy** to suggest quiet apprehension outside a hospital entrance:\n- **Draft 1:** *\"The furious, evil storm-clouds screamed wickedly and wept giant angry tears of terror over the terrified courtyard.\"*\n- **Draft 2:** *\"A hesitant drizzle beaded along the iron bench-slats, blurring the amber porch lamp into a pale, trembling halo.\"*\n\nWhy does Draft 2 outscore Draft 1?",
        options: [
          "Draft 2 avoids figurative language altogether, restricting itself to neutral scientific weather readings that carry zero emotional resonance.",
          "Draft 1 actually scores higher because piling human emotion words ('furious', 'evil', 'terror', 'terrified') guarantees the examiner cannot miss the mood.",
          "Draft 2 eliminates all visual imagery completely, relying exclusively on gustatory and auditory sensations to suggest hospital anxiety.",
          "Draft 2 projects apprehension subtly through restrained verbs and light ('hesitant drizzle', 'trembling halo'), whereas Draft 1 collapses into cartoonish melodrama.",
        ],
        answerIndex: 3,
        hints: [
          "Notice how Draft 1 literally shouts *evil*, *wickedly*, *angry*, *terror*, and *terrified* in a single clause.",
          "Grade-9 pathetic fallacy mirrors mood obliquely rather than turning clouds into pantomime villains.",
        ],
        explanation:
          "**Restrained pathetic fallacy** (*hesitant drizzle, trembling halo*) invites the reader to feel apprehension organically. The classic student trap is cartoonish personification (*evil clouds screaming wickedly*), which breaks mature literary tone and still relies on crude emotion-telling (*terror, terrified*).",
      },
      {
        id: "lang-p1-composition-m4-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "A candidate builds **Box 2** of a coastal gale description around an **extended siege/artillery metaphor**. Which sentence sustains that lexical field with complete artistic coherence?",
        options: [
          "White breakers marched like soldiers across the bay while seagulls giggled like schoolchildren and pebbles glowed like shiny sweets along the cove.",
          "Volleys of sleet drummed against the granite ramparts of the sea-wall as incoming rollers battered the lower pilings and forced the harbour lanterns to retreat behind salt-haze.",
          "The strong gale blew intensely along the waterfront where wet boats rocked vigorously beside old concrete jetties throughout the stormy afternoon.",
          "Suddenly a coastguard flare exploded overhead and three rescuers sprinted into the roaring surf to haul an overturned yacht ashore.",
        ],
        answerIndex: 1,
        hints: [
          "Trace the consistent military siege vocabulary: *volleys, drummed, ramparts, battered, retreat*.",
          "Watch out for sentences that fracture the metaphor with playful similes or turn description into an emergency rescue plot.",
        ],
        explanation:
          "**Volleys**, **ramparts**, **battered**, and **retreat** sustain one coherent artillery-siege metaphor without forcing awkward similes. Students often derail an extended metaphor mid-sentence by importing incompatible tones (*giggling schoolchildren, shiny sweets*) or abandoning atmosphere for a sudden rescue plot.",
      },
      {
        id: "lang-p1-composition-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "In the **ARC-4** micro-narrative blueprint, what is the exact narrative function of **Stage 3 (Quiet Epiphany / Micro-Climax)**?",
        options: [
          "Delivering a decisive psychological turning point — a silence broken, a difficult choice made, or an unspoken truth recognised — without Hollywood melodrama",
          "Introducing three brand-new supporting characters who launch a dramatic car chase across town to raise the physical stakes",
          "Explaining the protagonist's full chronological childhood history from primary school through the morning of the story",
          "Revealing in the final lines that the entire preceding conflict happened inside a fever dream or video game simulation",
        ],
        answerIndex: 0,
        hints: [
          "Recall the 4 stages of ARC-4: (1) In Medias Res + Motif → (2) Rising Friction + Analepsis → (3) ? → (4) Transformed Cyclical Ending.",
        ],
        explanation:
          "Stage 3 anchors the emotional fulcrum in a **quiet psychological shift** — a choice, admission, or recognition — that earns the cyclical ending. A pervasive exam trap is equating 'climax' with physical catastrophe or melodrama (car chases, explosions, sudden amnesia), which flattens literary interiority.",
      },
      {
        id: "lang-p1-composition-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "Paragraph 1 opens with a narrator gripping an **unstamped postcard** tightly inside his coat pocket outside his sister's flat. Compare two final sentences:\n- **Ending X:** *\"Still gripping the unstamped postcard tightly inside my coat pocket, I walked away from her flat into the rain.\"*\n- **Ending Y:** *\"Flattening the dog-eared postcard onto her hall mat beside a fresh stamp, I stepped back into the rain with empty, unclenched hands.\"*\n\nWhy does Ending Y execute **transformed cyclical framing** far more effectively?",
        options: [
          "Ending X actually achieves stronger cohesion because repeating Paragraph 1's opening gesture identically guarantees symmetrical perfection.",
          "Ending Y shifts to a completely unrelated setting and introduces a brand-new plot mystery about where the postage stamp came from.",
          "Ending Y revisits the identical postcard motif yet alters the physical gesture ('flattening', 'unclenched hands') to show internal movement from guarded paralysis toward reconciliation.",
          "Ending Y eliminates all concrete objects from the closing sentence so the narrator can state the story's moral lesson explicitly in abstract terms.",
        ],
        answerIndex: 2,
        hints: [
          "Compare *gripping tightly inside a pocket* (hidden, defensive) with *flattening onto the mat… unclenched hands* (released, vulnerable).",
          "A cyclical loop needs both **echo** AND **transformation**.",
        ],
        explanation:
          "Revisiting the **exact motif** (*postcard*) while transforming the physical gesture (*unclenched hands, flattened onto her mat*) proves genuine psychological shift without clumsy moralising. The common trap in cyclical endings is repeating the opening motif unchanged, which leaves the narrative static rather than resolved.",
      },
      {
        id: "lang-p1-composition-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "Which third-person narrative sentence uses **free indirect discourse** cleanly to slip inside the character's private anxiety without clunky *'he thought'* tags?",
        options: [
          "Tomas looked at the misty bus shelter and thought to himself, 'I am really worried that I have missed the six o'clock coach again.'",
          "Tomas stood beside the wet timetable sign at ten minutes past six while a grey drizzle fell steadily over the high street.",
          "Tomas felt extremely anxious and upset because he realised he had probably arrived too late for the final regional coach.",
          "Tomas stared at the rain-streaked timetable. Ten past six already — what plausible excuse could he possibly offer his father this time?",
        ],
        answerIndex: 3,
        hints: [
          "Look for third-person pronouns (*he / his*) and past tense (*could*) fused directly with the character's own urgent internal question — with zero speech marks!",
          "Eliminate explicit *thought to himself* tags and flat emotion-telling.",
        ],
        explanation:
          "*'Ten past six already — what plausible excuse could he possibly offer his father this time?'* stays in third-person past tense while absorbing Tomas's immediate inner cadence (**free indirect discourse**). Students frequently confuse this with explicit quoted thought (*thought to himself, 'I am…'*) or flat narration (*felt extremely anxious*), missing the seamless intimacy of the technique.",
      },
      {
        id: "lang-p1-composition-m4-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "A student writes a 560-word narrative set during a ten-minute audition wait, but spends **420 words inside a sprawling mid-story flashback** covering three years of school music lessons before rushing a two-line ending. What structural flaw has occurred?",
        options: [
          "Using any flashback at all violates the Rule of One, because Paper 1B narratives must unfold strictly in unbroken chronological order.",
          "The analepsis has swallowed the present-day narrative frame, starving the audition climax and cyclical motif return of space and dramatic weight.",
          "Writing 560 words is far too long for OxfordAQA Paper 1 Section B, forcing the examiner to stop reading halfway through the flashback.",
          "Covering three years of background detail automatically earns top-band structural marks even if the present-day frame receives only two closing lines.",
        ],
        answerIndex: 1,
        hints: [
          "Check the proportion: 420 words of backstory vs only 140 words for the opening, audition climax, and cyclical ending combined!",
          "Remember ARC-4: the analepsis should be **one brief, focused memory** explaining why the present moment hurts.",
        ],
        explanation:
          "Analepsis should illuminate **why** the present moment hurts in one concise paragraph; letting backstory consume 75% of the script hijacks the frame and rushes the climax. A frequent student trap is turning a flashback into a secondary chronological biography instead of returning promptly to the present-day emotional fulcrum.",
      },
      {
        id: "lang-p1-composition-m4-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Read this descriptive sentence:\n\n*\"Beneath the salt-whitened arches of the viaduct, stray gulls huddled out of the squall.\"*\n\nWhich grammatical opener prevents the paragraph from falling into repetitive *'The / I'* sentence starts?",
        options: [
          "A fronted imperative command instructing the reader directly to picture the coastal viaduct from overhead",
          "A trailing appositional minor fragment inserted at the start of the clause without any modifying function",
          "A fronted prepositional phrase ('Beneath the salt-whitened arches of the viaduct,') anchoring space before the subject",
          "A comma-spliced independent clause fused directly onto the main subject without a coordinating conjunction",
        ],
        answerIndex: 2,
        hints: [
          "Look at the opening spatial word *Beneath* — what word class shows spatial position (*beneath, beyond, along, behind*)?",
        ],
        explanation:
          "**'Beneath the salt-whitened arches of the viaduct,'** is a **fronted prepositional phrase** that places the camera spatially before introducing the subject (*stray gulls*). Students often misidentify any comma-followed opener as a participial phrase (`-ing`/`-ed`) or assume commas after long openers create comma splices.",
      },
      {
        id: "lang-p1-composition-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Compare the rhythmic effect of two descriptive lists depicting a sudden gale striking a coastal cottage:\n- **Version 1:** *\"Shutters banged, tiles slid, hinges screamed, glass rained across the flagstones.\"*\n- **Version 2:** *\"Shutters banged and tiles slid and hinges screamed and glass rained across the flagstones.\"*\n\nWhich craft distinction accurately contrasts Version 1 and Version 2?",
        options: [
          "Version 1 uses asyndeton (omitting 'and') to accelerate frantic, clipped panic; Version 2 uses polysyndeton (repeating 'and') to convey relentless, piling accumulation.",
          "Version 1 is an illegal comma splice that must always be banned in literary prose, whereas Version 2 is the only grammatically sound way to list three or more verbs.",
          "Version 1 uses polysyndeton to slow the storm into drowsy tranquillity, whereas Version 2 uses asyndeton to cut out every sensory verb.",
          "Both versions produce identical mechanical rhythm because punctuation and coordinating conjunctions have zero impact on sentence pacing.",
        ],
        answerIndex: 0,
        hints: [
          "Recall the Greek prefixes: **a-** (without conjunctions = *asyndeton*) vs **poly-** (many conjunctions = *polysyndeton*).",
          "Read both aloud: which feels breathless and staccato, and which feels heavy and relentless?",
        ],
        explanation:
          "**Asyndeton** strips away conjunctions for clipped, breathless speed; **polysyndeton** repeats *and* to build overwhelming, relentless weight. Note the common trap of confusing the two Greek prefixes (*a-* = none, *poly-* = many) — and note that rapid asyndetic parallel clauses are a recognised rhetorical figure when controlled deliberately, unlike accidental everyday comma splices.",
      },
      {
        id: "lang-p1-composition-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Which sentence misuses a **semicolon (`;`)** by placing it directly after a **dependent subordinate clause**?",
        options: [
          "Fog smothered the outer breakwater; only the rhythmic clang of the bell-buoy marked the channel.",
          "Although the ferry siren sounded twice through the thickening sea-fret; nobody moved toward the barrier.",
          "The study smelled faintly of cedarwood; on the blotter lay an unopened telegraph from 1962.",
          "On the counter sat bowls of crushed cardamom, fennel, and clove; jars of pickled lemons; and stacked copper trays.",
        ],
        answerIndex: 1,
        hints: [
          "Test the words standing to the left of every semicolon: can *'Although the ferry siren sounded twice through the thickening sea-fret'* stand alone as a full sentence?",
          "Remember that super-list semicolons and balanced independent clauses are both completely valid!",
        ],
        explanation:
          "*'Although the ferry siren sounded twice…'* is a **subordinate clause** that cannot stand alone, so placing `;` after it is a classic SPaG error (it requires a simple comma). Many students fall into the trap of dropping a semicolon wherever they want a 'posh pause' — forgetting that clause-linking semicolons demand complete independent clauses on both sides.",
      },
      {
        id: "lang-p1-composition-m4-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Read this crafted 31-word descriptive sentence:\n\n*\"Past the darkened chemist, past the shuttered hardware shop whose striped awning dripped onto empty crates, past the silent war memorial glistening under a single sodium lamp, the night bus crawled.\"*\n\nWhy does this **periodic sentence** generate strong rhythmic control?",
        options: [
          "It front-loads the main verb immediately at word two so the reader knows the exact outcome before any spatial imagery appears.",
          "It avoids all punctuation marks until the full stop so the paragraph reads like breathless unedited speech.",
          "It relies on three separate comma splices to fuse unrelated clauses into a continuous stream-of-consciousness list.",
          "It suspends the main subject and verb ('the night bus crawled') until the final four words, building cumulative atmospheric weight through parallel prepositional phrases before releasing tension.",
        ],
        answerIndex: 3,
        hints: [
          "Notice where the actual subject (*the night bus*) and main verb (*crawled*) finally arrive!",
          "How does delaying the grammatical resolution across three *'Past the…'* clauses affect the reader's pace?",
        ],
        explanation:
          "A **periodic sentence** withholds its grammatical core (*the night bus crawled*) until the closing beat, mimicking the slow crawl down an empty high street through parallel anaphora (*Past the…*). A frequent misconception is mistaking any long multi-phrase sentence for a run-on or comma splice, when here every prepositional phrase modifies a single crisp main clause.",
      },
      {
        id: "lang-p1-composition-m4-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "discursive-argument-architecture",
        question:
          "In the **THESIS-5** discursive architecture, after Paragraph 2 unpacks the primary practical or social mechanism, what is the specific craft job of **Paragraph 3**?",
        options: [
          "Repeating Paragraph 2's identical practical point in slightly louder vocabulary to emphasise conviction",
          "Abandoning the prompt to tell a lengthy humorous story about a personal holiday",
          "Zooming deeper from surface practicalities into underlying psychological, ethical, or cultural values such as autonomy, community, or equity",
          "Listing five unrelated bullet points without any topic sentence or analytical development",
        ],
        answerIndex: 2,
        hints: [
          "Think about progression in a Grade-9 essay: moving from *how something works practically* (Angle 1) to *what it does to deeper human values* (Angle 2).",
        ],
        explanation:
          "Paragraph 3 elevates the argument from immediate practical effects to **deeper psychological or cultural values** (autonomy, community, equity), preventing repetitive mid-essay drift. A common student trap is simply recycling Paragraph 2's same point with a new example instead of deepening conceptual scale.",
      },
      {
        id: "lang-p1-composition-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-argument-architecture",
        question:
          "Which opening sentence best launches a Grade-9 **discursive essay** on *'Should private cars be banned from historic city centres?'*?",
        options: [
          "In this essay I am going to examine both arguments for and against banning cars in old cities before giving my conclusion.",
          "Few civic debates expose a sharper tension between personal convenience and shared heritage than the presence of two-tonne combustion engines inside streets built for footfall.",
          "Drivers who bring cars into historic centres are completely selfish and 98.4% of architects agree that every road should be smashed up immediately!!",
          "Last Saturday my uncle spent forty-five minutes looking for a parking space near the cathedral and got very annoyed.",
        ],
        answerIndex: 1,
        hints: [
          "Look for an authoritative broadsheet hook that frames the central conceptual tension (*personal convenience* vs *shared heritage*) directly.",
          "Reject meta-commentary (*In this essay…*), fabricated percentages, and trivial family anecdotes.",
        ],
        explanation:
          "Framing the core clash between **personal convenience** and **shared heritage** immediately signals broadsheet poise and conceptual control. Students routinely lose opening-line authority by defaulting to formulaic throat-clearing (*In this essay I am going to…*), trivial personal anecdotes, or juvenile fabricated survey numbers.",
      },
      {
        id: "lang-p1-composition-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-argument-architecture",
        question:
          "Read this discursive topic sentence:\n\n*\"Ostensibly, twenty-four-hour delivery apps liberate working families from domestic drudgery; in practice, they often transfer that strain onto precarious gig-economy couriers.\"*\n\nWhat exact logical work does the opening adverb **`Ostensibly`** perform here?",
        options: [
          "It signals an apparent, surface-level benefit ('on the face of it') that prepares the reader for a sharp contrast exposing a deeper hidden cost.",
          "It signals unconditional agreement, confirming that the writer accepts the surface claim as wholly complete and unchallengeable.",
          "It serves as a casual conversational filler word equivalent to 'honestly' or 'basically', softening the essay's formal register.",
          "It introduces a chronological narrative flashback describing an event that occurred several decades earlier.",
        ],
        answerIndex: 0,
        hints: [
          "Look at the balanced pair across the semicolon: **`Ostensibly,…`** vs **`in practice,…`**.",
          "Latin *ostendere* means *to show on the surface* — what does that imply is coming after the semicolon?",
        ],
        explanation:
          "**Ostensibly** ('apparently / on the surface') sets up an elegant dialectical contrast with **'in practice'**, signalling critical scrutiny without sarcastic ranting. A common vocabulary trap is using *ostensibly* as a fancy synonym for *obviously* or *definitely*, which reverses its sceptical nuance.",
      },
      {
        id: "lang-p1-composition-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "discursive-argument-architecture",
        question:
          "On a Paper 1B discursive prompt (*'Should school uniforms be abolished?' Discuss.*), how does a **Grade-9 nuanced synthesis conclusion** differ from weak **fence-sitting**?",
        options: [
          "Weak fence-sitting advances a clear reasoned thesis, whereas Grade-9 synthesis avoids taking any evaluative position from opening line to close.",
          "Grade-9 synthesis ends with the balanced closing formula 'There are persuasive points on both sides, so every reader must decide individually.'",
          "Grade-9 synthesis drops measured balance altogether in the final paragraph, mocking opposing views sharply to prove decisive personal conviction.",
          "Weak fence-sitting shrugs indecisively ('both sides have pros and cons'), whereas Grade-9 synthesis weighs both pressures and lands on a principled conditional verdict.",
        ],
        answerIndex: 3,
        hints: [
          "Ask whether *nuanced* means *having no verdict* — or reaching a **smarter, conditional verdict**!",
          "Compare shrugging at the prompt vs proposing a principled reframing.",
        ],
        explanation:
          "Mature **synthesis** does not mean refusing to judge; it weighs competing values (socio-economic dignity vs self-expression) to land on a **principled conditional verdict**. Many students misinterpret 'balanced discursive writing' as bland fence-sitting (*both sides have valid points, so it is hard to say*), which leaves the essay feeling flat and inconclusive.",
      },
      {
        id: "lang-p1-composition-m4-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ambitious-register-proofreading",
        question:
          "Which single precision verb best replaces the flat verb + adverb phrase in *\"The customs officer **looked closely and suspiciously** at the smudged passport stamp\"*?",
        options: [
          "glanced happily",
          "scrutinised",
          "peeped nicely",
          "observed very carefully",
        ],
        answerIndex: 1,
        hints: [
          "Choose one muscular verb that encodes *intense, searching inspection* without leaning on *very* or extra adverbs.",
        ],
        explanation:
          "**Scrutinised** conveys tight, critical inspection in a single precise verb, cutting dead adverbial padding. A common student trap is replacing *looked* with a slightly longer verb while still clinging to weak intensifiers (*observed very carefully*), which fails to tighten the prose.",
      },
      {
        id: "lang-p1-composition-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ambitious-register-proofreading",
        question:
          "During Step **E (Echoes & Overwriting)** of the PACE audit, you spot this overloaded noun phrase:\n\n*\"The ancient, towering, crumbling, weathered, moss-covered, grey stone abbey stood above the valley.\"*\n\nWhich surgical revision best reflects Grade-9 lexical restraint?",
        options: [
          "The archaic, gargantuan, dilapidated, meteorological, verdant, monochrome abbey stood above the valley.",
          "The really very old, big, broken, mossy grey abbey stood high up above the green valley.",
          "The moss-seamed limestone abbey brooded above the valley.",
          "The abbey stood above the valley in a very ancient and extremely weathered condition.",
        ],
        answerIndex: 2,
        hints: [
          "Prune the six-adjective pile down to one crisp modifier + concrete stone noun, and upgrade weak *stood* to a dynamic atmospheric verb!",
          "Watch out for thesaurus inflation that keeps all six slots clogged.",
        ],
        explanation:
          "**'The moss-seamed limestone abbey brooded'** trims six bloated adjectives into one sharp hyphenated modifier, one exact material noun, and one atmospheric verb. Students often mistake adjective quantity for descriptive craft, either keeping all six synonyms or swapping them for six unwieldy thesaurus words (*archaic, gargantuan, dilapidated…*).",
      },
      {
        id: "lang-p1-composition-m4-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ambitious-register-proofreading",
        question:
          "During Step **C (Confusables & Spellings)** of your PACE audit on a harbour regeneration paragraph, you inspect four commonly muddled exam words (`environment`, `accommodation`, `lose`/`loose`, `quiet`/`quite`). Which draft line passes with zero slips?",
        options: [
          "Coastal villages risk harming their fragile enviroment when luxury holiday accomodation replaces quiet local harbours, making residents loose their sense of place.",
          "Coastal villages risk harming their fragile environment when luxury holiday accomodation replaces quite local harbours, making residents lose their sense of place.",
          "Coastal villages risk harming their fragile enviroment when luxury holiday accommodation replaces quiet local harbours, making residents lose their sense of place.",
          "Coastal villages risk harming their fragile environment when luxury holiday accommodation replaces quiet local harbours, making residents lose their sense of place.",
        ],
        answerIndex: 3,
        hints: [
          "Check the silent **`n`** inside **`envir-on-ment`**, twin doubles (`cc` + `mm`) in **`accommodation`**, peaceful **`quiet`** (not adverb *quite*), and verb **`lose`** (one *o*, not adjective *loose*)!",
          "Eliminate any candidate line containing even a single homophone or missing letter.",
        ],
        explanation:
          "**environment** (`envir-on-ment`), **accommodation** (double *c*, double *m*), **quiet** (adjective = peaceful, not *quite*), and **lose** (verb = misplace, not *loose*) are all spotless. Dropping the medial *n* in *environment* or swapping *lose/loose* and *quiet/quite* are among the quickest SPaG band-blockers under timed pressure.",
      },
      {
        id: "lang-p1-composition-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ambitious-register-proofreading",
        question:
          "George Orwell advised writers never to use a long word where a short one will do; a long word earns its place only when it carries a precision the short word lacks. Which descriptive sentence best embodies this **Anglo-Saxon + selective Latinate** balance?",
        options: [
          "Frost gripped the iron latches as an austere, imperceptible twilight settled over the empty yard.",
          "Glacial crystallisation encompassed the ferrous fasteners while a lugubrious, crepuscular illumination descended upon the vacant enclosure.",
          "Cold ice sat on the metal locks while a dark grey light came down onto the empty yard outside.",
          "Super-cold frost grabbed the iron locks while a totally eerie evening light sort of floated down over the yard.",
        ],
        answerIndex: 0,
        hints: [
          "Look for crisp, physical Anglo-Saxon verbs/nouns (*gripped, frost, iron, yard*) paired selectively with exact Latinate precision (*austere, imperceptible*).",
          "Eliminate bloated bureaucratic Latinate stacks (*ferrous fasteners, crepuscular illumination*), flat monosyllabic blandness, and casual slang.",
        ],
        explanation:
          "Pairing muscular Anglo-Saxon concreteness (**frost gripped, iron latches, yard**) with two surgical Latinate choices (**austere, imperceptible**) creates unmistakable literary control. Students frequently swing to extremes — either choking prose with comic polysyllables (*ferrous fasteners*) or slipping into casual filler (*sort of floated*).",
      },
    ],
  },

  // =========================================================================
  // PAPER 5: Syntax Surgery, Discursive Logic & Precision Lexis
  // =========================================================================
  {
    id: "lang-p1-composition-m5",
    title: "MCQ Paper 5 — Syntax Surgery, Discursive Logic & Precision Lexis",
    questions: [
      {
        id: "lang-p1-composition-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "Which descriptive sentence weaves **gustatory imagery** (taste) naturally into a coastal pier setting rather than forcing an unrelated food reference?",
        options: [
          "Standing beside the rusted winch, I suddenly remembered how delicious my grandmother's strawberry cheesecake tasted on Sunday afternoons.",
          "Wind-whipped sea-spray stung my chapped lips, leaving a sharp, briny metallic tang on the tip of my tongue.",
          "Bright red lifeboats bobbed along the dark grey stone pier beneath loud flocks of circling white herring gulls.",
          "The sea tasted really salty and gross while the stormy pier looked very wet and slippery in the rain.",
        ],
        answerIndex: 1,
        hints: [
          "Organic gustatory imagery comes from the environment itself — sea-salt spray, bitter woodsmoke, chalk dust, or iron mist on the tongue.",
        ],
        explanation:
          "**'A sharp, briny metallic tang on the tip of my tongue'** draws taste authentically from coastal spray without interrupting the scene. A common student trap when trying to tick off all five senses is bolting on a random food memory (*strawberry cheesecake*) or falling back on weak telling (*really salty and gross*).",
      },
      {
        id: "lang-p1-composition-m5-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "Read these four consecutive sentences drafted for the **descriptive** prompt *Describe an abandoned railway yard in winter*:\n1. *\"Low iron clouds pressed down over the rusted sidings.\"*\n2. *\"Between frozen sleepers, dead thistles rattled like dry parchment.\"*\n3. *\"Frost crusted a cracked signal lamp whose green lens stared blankly northward.\"*\n4. *\"Suddenly two masked smugglers leapt from a freight van, drew steel crowbars, and chased me through the tunnel.\"*\n\nWhat craft mistake breaks the composition at Sentence 4?",
        options: [
          "Sentence 4 uses too much subtle pathetic fallacy, leaving the opening three sentences completely empty of physical setting.",
          "Sentence 4 slows time down excessively by zooming onto a single cracked signal lamp instead of panning across the wider yard.",
          "Sentence 4 fails to introduce enough dramatic characters to turn the composition into a complete five-chapter thriller.",
          "Sentence 4 commits plot-drift — abandoning pure ZOOM-5 sensory description for melodramatic action narrative right when the camera should shift into non-visual atmosphere.",
        ],
        answerIndex: 3,
        hints: [
          "Check what kind of task the candidate chose (*Describe…*) and notice how Sentences 1–3 follow ZOOM-5 cleanly before Sentence 4 derails.",
          "What is the #1 Paper 1B exam trap on descriptive prompts?",
        ],
        explanation:
          "Sentences 1–3 execute Boxes 1–3 of **ZOOM-5** cleanly, whereas Sentence 4 collapses into rushed action-thriller **plot-drift**. Many candidates panic midway through a descriptive piece, assuming 'nothing is happening', and inject muggers or chases — sacrificing atmospheric mastery for generic melodrama.",
      },
      {
        id: "lang-p1-composition-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "Which descriptive sentence best conveys **quiet bereavement** in a family sitting room using **show-don't-tell** — without naming *sad, grief, lonely,* or *dead*?",
        options: [
          "Beside the stopped mantel-clock lay a pair of horn-rimmed spectacles folded neatly over Thursday's half-finished crossword, its fountain pen capped beside three untouched wedges of lemon.",
          "The family sitting room felt unbearably sad and tragic because everyone was grieving deeply and missing their beloved grandfather every single day.",
          "Dark clouds outside made the lonely room look super depressing while melancholy shadows reminded us constantly of our sorrowful loss.",
          "All the antique wooden chairs and floral curtains were arranged tidily along the painted walls of the quiet sitting room.",
        ],
        answerIndex: 0,
        hints: [
          "Look for concrete domestic objects frozen mid-habit (*stopped clock, folded spectacles, half-finished crossword*) that let the reader deduce absence.",
          "Eliminate abstract emotion labels (*sad, tragic, grieving, sorrowful*) and sterile furniture inventories.",
        ],
        explanation:
          "Frozen mid-routine objects (**stopped mantel-clock, spectacles over a half-finished crossword**) act as an objective correlative for absence without stating a single emotion word. Students often trap themselves in abstract mourning adjectives (*unbearably sad and tragic*) or sterile descriptions that carry no emotional resonance.",
      },
      {
        id: "lang-p1-composition-m5-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "How does a top-band **descriptive** essay maintain forward momentum across 550 words **without** inventing a plot?",
        options: [
          "By repeating the identical visual view of the opening corner across five paragraphs with slightly different synonyms each time",
          "By inserting a sudden helicopter rescue or lost-child subplot in Paragraph 3 so the reader stays entertained",
          "By guiding a deliberate spatial camera arc (ZOOM-5) while letting natural time shift subtly — such as dusk falling, tide turning, or a market packing away",
          "By switching midway from literary description into a formal discursive debate about urban planning and local taxation",
        ],
        answerIndex: 2,
        hints: [
          "Notice how subtle **environmental progression** (afternoon glare softening into dusk, storm breaking, stalls folding up) creates natural movement without plot bloat.",
          "Combine spatial camera zoom with quiet chronological shift!",
        ],
        explanation:
          "Pairing **spatial camera zooming (ZOOM-5)** with a **slow natural shift in light, weather, or human rhythm** (e.g. a market packing up at dusk) generates organic structural progression with zero plot melodrama. Students often mistakenly think 'no plot' means frozen repetition — or panic and smuggle in an action subplot.",
      },
      {
        id: "lang-p1-composition-m5-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "Why do Paper 1B examiners heavily penalise narratives that terminate with *\"Suddenly everything went black… To be continued…\"*?",
        options: [
          "Because black is a banned colour adjective across all OxfordAQA creative writing tasks",
          "Because narrative scripts are required to conclude strictly with a humorous joke or exclamation mark",
          "Because first-person narrators are only permitted to survive if they awaken from a realistic dream",
          "Because abrupt blackout gimmicks and 'To be continued' tags dodge genuine structural resolution, signalling poor time management and an unplanned ending",
        ],
        answerIndex: 3,
        hints: [
          "Ask what an examiner infers when a candidate chops off a scene with *'everything went black'* or *'To be continued…'*.",
        ],
        explanation:
          "Gimmicky cut-offs (**'Suddenly everything went black'**, **'To be continued…'**) refuse to shape a coherent ending, signalling an unplanned rush against the clock. Top-band scripts earn structural closure through a **quiet fulcrum** and **transformed cyclical motif** planned before Line 1.",
      },
      {
        id: "lang-p1-composition-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "A student drafts ten lines of dialogue opening a story about a strained reunion:\n*\"'Hi Priya!' 'Oh hi Sam, how are you?' 'I'm fine thanks, how was your train?' 'It was fine, a bit delayed.'\"*\n\nWhich revision applies Grade-9 **minimal, oblique dialogue** craft?",
        options: [
          "Extend the greeting for twelve additional lines so the reader learns the exact train timetable, ticket price, and weather forecast.",
          "Cut the small talk completely, drop straight into physical subtext, and keep one charged line: 'Priya folded her untouched napkin into rigid squares. \"You kept the old coat,\" she said.'",
          "Replace the small talk with explicit emotional speeches where both characters explain their exact childhood resentments in full.",
          "Remove every speech mark and merge all four greetings into a single unpunctuated sentence to speed up reading pace.",
        ],
        answerIndex: 1,
        hints: [
          "Compare two pages of polite ping-pong chatter (*'How are you?' / 'I'm fine'*) against one crisp physical gesture plus a single line loaded with unspoken history.",
          "Remember: **2–4 lines of subtext-rich dialogue** across an entire story outscore extended everyday small talk.",
        ],
        explanation:
          "Cutting hollow greetings and anchoring **one oblique line** (*'You kept the old coat'*) beside nervous physical business (*folding a napkin into rigid squares*) packs unspoken history into minimal words. A classic narrative trap is writing realistic everyday small talk (*'Hi! How was your train?'*), which wastes precious exam words without advancing emotional tension.",
      },
      {
        id: "lang-p1-composition-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "A candidate plans a tight 15-minute story about a teenager packing up her late grandmother's overgrown conservatory. Which **micro-climax (Stage 3)** delivers the strongest Grade-9 literary resonance?",
        options: [
          "Pausing with the rubbish sack open, she prises the rusted lid off a labelled tin of sweet-pea seeds and presses three dry kernels into a cracked clay pot to carry home.",
          "Prying up a loose flagstone, she uncovers a medieval pirate map and sprints to the harbour to outrun two rival treasure hunters.",
          "An unexpected earthquake shatters every pane of glass simultaneously, knocking her unconscious until paramedics pull her free three chapters later.",
          "She clears every pot briskly in two sentences, locks the conservatory door, and wins a national gardening lottery five years later.",
        ],
        answerIndex: 0,
        hints: [
          "Look for a small, human physical choice centred on a concrete object motif (*tin of sweet-pea seeds*) that shows quiet grief shifting into continuity.",
          "Eliminate treasure maps, sudden earthquakes, and five-year time skips!",
        ],
        explanation:
          "Choosing to salvage and plant **three sweet-pea seeds** turns a concrete object into a poised emotional turning point — accepting loss while carrying memory forward. Students frequently underestimate quiet gestures and ruin intimate stories by inserting earthquakes, hidden treasure, or multi-year epilogues.",
      },
      {
        id: "lang-p1-composition-m5-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "Read this third-person narrative paragraph:\n\n*\"Elena tightened her scarf, secretly dreading the headteacher's question about her attendance. Across the desk, Mr Patel quietly wondered whether his lunch would grow cold, while outside in the corridor the caretaker felt bitter about the muddy footprints.\"*\n\nWhat perspective flaw weakens this paragraph?",
        options: [
          "It maintains overly rigid first-person narration that prevents any visual description of the office setting.",
          "It slips into past perfect analepsis without announcing the exact calendar date of each flashback.",
          "It commits 'head-hopping' — jumping randomly inside three separate characters' private thoughts within two sentences, fracturing emotional focalisation.",
          "It excludes physical details such as scarves and corridors, leaving the scene entirely abstract.",
        ],
        answerIndex: 2,
        hints: [
          "Count how many different characters' hidden inner thoughts the narrator leaps into inside just 38 words!",
          "Under the Rule of One, close third-person narration should stay anchored inside **one** focal consciousness.",
        ],
        explanation:
          "**Head-hopping** across Elena's dread, Mr Patel's lunch worries, and the caretaker's bitterness scatters reader empathy and breaks narrative cohesion. Staying locked inside Elena's close perspective — showing Mr Patel only through external cues (a glance at his watch) — preserves psychological depth and focus.",
      },
      {
        id: "lang-p1-composition-m5-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "When a reporting clause splits **one single spoken sentence** in half, how must the dialogue be punctuated?",
        options: [
          "\"Wait beneath the archway,\" he whispered, \"until the last ferry clears the channel.\"",
          "\"Wait beneath the archway,\" he whispered. \"Until the last ferry clears the channel.\"",
          "\"Wait beneath the archway\", he whispered, \"Until the last ferry clears the channel\".",
          "\"Wait beneath the archway\" he whispered \"until the last ferry clears the channel.\"",
        ],
        answerIndex: 0,
        hints: [
          "Because *'Wait beneath the archway until the last ferry clears the channel'* is ONE continuous sentence, check the punctuation after *whispered* and whether *until* takes a capital or lowercase letter!",
        ],
        explanation:
          "When a dialogue tag interrupts one single spoken sentence, use a **comma** after the tag (*he whispered,*) and resume with a **lowercase letter** (*\"until…\"*), keeping commas and full stops **inside** closing quotation marks. A common trap is capitalising *\"Until…\"* after a comma or dropping commas outside speech marks.",
      },
      {
        id: "lang-p1-composition-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Look at this comma-spliced draft sentence where the second clause starkly reveals the hidden reason behind the first:\n\n*\"Every upstairs shutter along the terrace was bolted from the inside, the entire lane had been evacuated before dawn.\"*\n\nWhich cure from the **Comma-Splice Cure Trio** best spotlights that sudden revelation?",
        options: [
          "Leave the comma untouched because descriptive atmosphere permits joining independent clauses with commas.",
          "Insert a comma plus 'and so therefore' to stretch the reveal across four extra linking words.",
          "Replace the comma with an exclamation mark followed by three ellipses ('!...') to heighten shock.",
          "Replace the illegal comma with a colon (':') — letting the complete left-hand clause open directly onto the stark explanation.",
        ],
        answerIndex: 3,
        hints: [
          "Check the logical relationship between Clause 1 (*Every shutter was bolted*) and Clause 2 (*the lane had been evacuated before dawn*): Clause 2 unveils the hidden explanation!",
          "Which mark acts as a dramatic spotlight after a grammatically complete clause?",
        ],
        explanation:
          "A **colon (`:`)** after the complete clause *'Every upstairs shutter along the terrace was bolted from the inside'* spotlights the dramatic cause (*'the entire lane had been evacuated before dawn'*). Students frequently miss this high-band opportunity by either leaving the comma splice intact or padding it with wordy connectives (*and so therefore*).",
      },
      {
        id: "lang-p1-composition-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Which sentence breaks the grammatical left-side rule for a **colon (`:`)** in formal prose?",
        options: [
          "Two unmistakable scents dominated the spice lane: crushed green cardamom and warm cedar smoke.",
          "The city's traffic policy rests on one fragile assumption: drivers will abandon private cars without reliable rail links.",
          "A well-crafted Paper 1B composition depends on: careful planning, varied syntax, and five minutes of proofreading.",
          "Only a single light stayed burning across the harbour: the red beacon at the tip of the breakwater.",
        ],
        answerIndex: 2,
        hints: [
          "Apply the left-side completeness test: read ONLY the words before `:` in each sentence and ask whether they form a complete standalone clause.",
          "Watch out for a colon jammed directly after a preposition (*on:*, *with:*, *of:*)!",
        ],
        explanation:
          "*'A well-crafted Paper 1B composition depends on'* is an **incomplete fragment** stranded on the preposition *on*, making the colon grammatically incorrect (fix: remove `:` or write *'depends on three habits:'*). A frequent student trap is placing colons automatically before any list after verbs or prepositions (*included:*, *depends on:*, *such as:*).",
      },
      {
        id: "lang-p1-composition-m5-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Examiners praise a **deliberate minor sentence** (*\"Still nothing.\"*) surrounded by controlled complex prose, yet penalise accidental fragments. Which sequence shows an **accidental grammatical fragment** rather than purposeful craft?",
        options: [
          "Across the harbour, foghorns moaned through iron sleet while trawler hulls knocked blindly against tyres. Silence.",
          "We hurried along the wind-scoured quay toward the departing steamer. Because the gangplank had already been hauled onto the damp wooden deck.",
          "Every seat in the waiting room held an untouched newspaper folded to Tuesday's weather column. Not one passenger remained.",
          "From the third-floor landing came the dry rasp of a key turning twice in a stiff brass lock. Too late.",
        ],
        answerIndex: 1,
        hints: [
          "Compare a crisp 1–4 word punchy arrest (*Silence.*, *Too late.*, *Not one passenger remained.*) against a long subordinate **Because…** clause snapped carelessly off its main sentence!",
          "Ask which second sentence clearly belongs attached to the first sentence as a standard subordinate clause.",
        ],
        explanation:
          "Severing a routine explanatory subordinate clause (*'Because the gangplank had already been hauled…'*) from its main verb reads as an **accidental fragment**, not deliberate rhetorical minimalism. True minor-sentence craft uses crisp, stark arrests (*Silence.*, *Too late.*) sparingly after rich periodic waves.",
      },
      {
        id: "lang-p1-composition-m5-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "discursive-argument-architecture",
        question:
          "In a discursive essay on *'Are public libraries still worth funding in the age of smartphones?'*, which form of supporting detail carries the highest broadsheet credibility?",
        options: [
          "An invented headline statistic claiming '99.2% of Oxford librarians proved last Tuesday that phones reduce IQ by forty points'",
          "A vague personal rant declaring that 'everybody knows smartphones are awful and people who disagree are clueless'",
          "A lengthy anecdote describing a missing book you accidentally left on a holiday coach four summers ago",
          "Concrete civic mechanisms — noting that public libraries provide heated, cost-free study rooms, equitable broadband access, and quiet refuge insulated from commercial pressure",
        ],
        answerIndex: 3,
        hints: [
          "Remember the discursive evidence rule: real-world social mechanisms and cultural logic beat fabricated statistics and personal gossip every time.",
        ],
        explanation:
          "Ground-level **civic mechanisms** (warm cost-free study space, equitable digital access, non-commercial sanctuary) persuade mature readers effortlessly. Many students panic in timed exams and fabricate fake university percentages — a transparent trap that immediately damages register and credibility.",
      },
      {
        id: "lang-p1-composition-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-argument-architecture",
        question:
          "Why does chaining **four unanswered rhetorical questions** in a row (*\"Don't we care about our towns? Isn't pollution appalling? Why won't councils act? When will enough be enough?\"*) weaken a discursive essay compared with a single **hypophora**?",
        options: [
          "Chained unanswered questions mimic a breathless soapbox tirade, whereas one crisp hypophora poses a sharp question and immediately supplies analytical reasoning.",
          "Question marks are prohibited across formal OxfordAQA discursive essays because interrogative punctuation always signals hesitant uncertainty to the examiner.",
          "Placing four interrogative sentences consecutively automatically creates comma splices and tense drift that cap technical-accuracy marks below Band 2.",
          "True broadsheet hypophora actually requires stacking at least six unanswered rhetorical questions before concluding the paragraph with a bold slogan.",
        ],
        answerIndex: 0,
        hints: [
          "Compare shouting four vague questions into the air vs asking ONE pointed conceptual question and answering it with disciplined reasoning.",
          "Think about the tone difference between a protest placard and an *Economist* editorial.",
        ],
        explanation:
          "Unanswered question-chains feel shrill and analytically lazy; **hypophora** channels interrogation into immediate, authoritative reasoning. Students often over-rely on rhetorical-question clusters from younger persuasive checklists, forgetting that broadsheet discursive craft demands calm analytical answers.",
      },
      {
        id: "lang-p1-composition-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-argument-architecture",
        question:
          "Paragraph 2 of a discursive essay explains how social media platforms reward constant self-promotion and monetised hobbies. Which **topic sentence** for Paragraph 3 uses **cohesive demonstrative nominalisation** most effectively?",
        options: [
          "Secondly, another totally separate point I want to mention next is that teenagers also feel stressed out sometimes.",
          "Now moving on from Paragraph 2, I will discuss how hobbies are supposed to be relaxing and fun.",
          "This quiet commodification of leisure does more than crowd diaries; it gradually erodes the psychological space required for unhurried experimentation.",
          "In addition, furthermore, moreover, monetising hobbies online is bad because it ruins people's free time.",
        ],
        answerIndex: 2,
        hints: [
          "Look for a demonstrative noun phrase (*This quiet commodification of leisure*) that encapsulates the entire previous paragraph in five crisp words before launching the next analytical layer!",
          "Eliminate mechanical signposts (*Secondly, another point…*, *Now moving on…*) and stacked redundant connectives.",
        ],
        explanation:
          "**'This quiet commodification of leisure'** packs Paragraph 2's whole mechanism into a single crisp subject before advancing into deeper psychological cost (**Angle 2**). Students frequently bolt on clunky signposts (*Secondly, another point…*, *In addition, furthermore, moreover*) that make transitions feel mechanical rather than conceptually woven.",
      },
      {
        id: "lang-p1-composition-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "discursive-argument-architecture",
        question:
          "Which discursive sentence deploys **conditional inversion (`Were… to…`)** with completely accurate formal syntax and modal agreement?",
        options: [
          "Were municipal councils to pedestrianise historic high streets, local footfall will have probably jumped right away.",
          "Were municipal councils to reinvest congestion revenue directly into reliable evening buses, commuter resistance would soften markedly.",
          "If were municipal councils to reinvest congestion revenue into buses, commuter resistance would soften markedly.",
          "Were municipal councils reinvesting congestion revenue into buses, commuter resistance softens right now.",
        ],
        answerIndex: 1,
        hints: [
          "Check three rules of conditional inversion: (1) drop *'If'* completely, (2) pair **`Were [subject] to [base verb]`** cleanly, and (3) match the main clause with counterfactual **`would / might / could`**!",
          "Spot the redundant *'If were'* and mismatched verb tenses in the distractors.",
        ],
        explanation:
          "**'Were municipal councils to reinvest…, commuter resistance would soften markedly'** pairs inverted *Were + to-infinitive* accurately with counterfactual *would soften*. A common student trap when attempting elevated inversion is leaving *If* attached (*If were…*) or breaking tense harmony by pairing *Were* with indicative *will* or *softens*.",
      },
      {
        id: "lang-p1-composition-m5-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ambitious-register-proofreading",
        question:
          "Which single analytical verb best upgrades the wordy phrase in *\"Years of short-term budget cuts **made civic trust weaker over time** across coastal towns\"*?",
        options: [
          "eroded",
          "decorated",
          "manufactured",
          "shrunk very slowly",
        ],
        answerIndex: 0,
        hints: [
          "Recall the precision verb family for *gradually wearing away strength or confidence over time* (*eroded, corroded, undermined*).",
        ],
        explanation:
          "**Eroded** captures slow, cumulative weakening in one authoritative analytical verb, replacing six flat words. A common drafting trap is patching weak verbs with extra adverbs (*shrunk very slowly*) instead of choosing one exact transitive verb that carries the progressive process inside its meaning.",
      },
      {
        id: "lang-p1-composition-m5-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ambitious-register-proofreading",
        question:
          "Spot the ONLY sentence with **100% accurate apostrophe usage** across an irregular plural possessive (`children's`), a possessive determiner (`its`), and ordinary non-possessive plurals:",
        options: [
          "Over recent decade's, the museum expanded it's children's wing and banned flash camera's inside the portrait gallery.",
          "Over recent decades, the museum expanded its childrens' wing and banned flash cameras inside the portrait gallery.",
          "Over recent decades, the museum expanded it's children's wing and banned flash cameras inside the portrait gallery.",
          "Over recent decades, the museum expanded its children's wing and banned flash cameras inside the portrait gallery.",
        ],
        answerIndex: 3,
        hints: [
          "Check three traps: (1) plain plurals (*decades, cameras*) NEVER take an apostrophe; (2) possessive **`its`** NEVER takes an apostrophe; (3) because irregular plural *children* does not end in *-s*, where does its possessive apostrophe sit?",
          "Compare *children's* (irregular plural) vs *players'* (regular plural ending in *-s*).",
        ],
        explanation:
          "Plain plurals (**decades, cameras**) take no apostrophe, possessive **its** takes no apostrophe, and irregular plural **children's** takes `'s` before the *s* because *children* is already plural. Students routinely stumble into 'greengrocer's apostrophes' (*decade's, camera's*), *it's* for possession, or *childrens'* by over-applying the regular plural rule.",
      },
      {
        id: "lang-p1-composition-m5-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ambitious-register-proofreading",
        question:
          "In standard British English (assessed on OxfordAQA IGCSE), **`practise`** is the verb and **`practice`** is the noun. Which sentence uses **`practise`/`practice`** and **`their`/`there`/`they're`** with 100% accuracy?",
        options: [
          "When young cellists practice scales patiently, their intonation improves and there confidence shows on stage.",
          "When young cellists practise scales patiently, their intonation improves and they're ready to perform with quiet assurance.",
          "When young cellists practise scales patiently, there intonation improves and their ready to perform with quiet assurance.",
          "When young cellists practice scales patiently, they're intonation improves and their ready to perform with quiet assurance.",
        ],
        answerIndex: 1,
        hints: [
          "Memory anchor: `adviCe` / `practiCe` (noun, with **C**); `adviSe` / `practiSe` (verb, with **S**).",
          "Then verify **their** (possessive before *intonation*) and **they're** (= *they are* before *ready*)!",
        ],
        explanation:
          "**Practise** (`-se` verb), **their** (possessive determiner), and **they're** (*they are*) is the only fully error-free British English sentence. A classic Step-C proofreading trap is using American noun spelling *practice* as a verb or swapping *their/there/they're* in the final rush of drafting.",
      },
      {
        id: "lang-p1-composition-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ambitious-register-proofreading",
        question:
          "A student proudly adds ambitious words to a peaceful sunrise description:\n\n*\"A serene morning zephyr annihilated the apple blossoms with tranquil ferocity while sunlight mercilessly caressed the meadow.\"*\n\nWhy does this sentence **lose** vocabulary-precision credit?",
        options: [
          "OxfordAQA Paper 1B descriptive mark schemes penalise rural nature imagery such as orchard blossoms, meadows, and morning breezes as outdated clichés.",
          "Simple nouns and adjectives like 'serene', 'morning', and 'meadow' fall well below the syllable threshold required for top-band descriptive writing.",
          "Violent lexis ('annihilated', 'ferocity', 'mercilessly') clashes with calm imagery ('serene', 'caressed'), exposing forced vocabulary lacking connotative control.",
          "Joining the two descriptive clauses with the subordinating conjunction 'while' creates an illegal comma splice that requires a full stop instead.",
        ],
        answerIndex: 2,
        hints: [
          "Look at the semantic collision inside *annihilated… with tranquil ferocity* and *mercilessly caressed*!",
          "Ambitious vocabulary requires checking **connotation** as closely as dictionary definition.",
        ],
        explanation:
          "True top-band lexis matches **connotation to atmosphere**; colliding violent verbs (*annihilated, mercilessly*) with gentle nouns (*serene zephyr, caressed*) reveals thesaurus guesswork rather than deliberate oxymoron. Students frequently memorise dramatic verbs (*annihilated, obliterated*) and drop them into gentle scenes where they shatter tonal control.",
      },
    ],
  },

  // =========================================================================
  // PAPER 6: Grade-9 Examiner Mastery & Diagnostic Surgery
  // =========================================================================
  {
    id: "lang-p1-composition-m6",
    title: "MCQ Paper 6 — Grade-9 Examiner Mastery & Diagnostic Surgery",
    questions: [
      {
        id: "lang-p1-composition-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "Which sentence describing a rain-drenched cobbled alley best pairs **auditory** and **olfactory** imagery without naming any abstract mood words?",
        options: [
          "The rainy street felt gloomy and unpleasant while wet stones looked very dark under the cloudy grey sky.",
          "Grey pavements stretched past two narrow red-brick doorways and a painted wooden gate beneath tall streetlamps.",
          "Water dropped steadily onto the old cobblestones, making the alleyway seem eerie, wet, and deeply uncomfortable.",
          "Drainpipes gurgled behind shuttered bakeries as cool wet slate exhaled a crisp tang of rain-washed dust and damp wool.",
        ],
        answerIndex: 3,
        hints: [
          "Hunt for two distinct non-visual channels working together: a specific **sound** verb (*gurgled*) + a concrete **scent** (*rain-washed dust and damp wool*).",
        ],
        explanation:
          "**Drainpipes gurgled** (auditory) paired with **rain-washed dust and damp wool** (olfactory) builds visceral atmosphere with zero abstract mood-telling. Students commonly settle for pure visual inventories (*red-brick doorways, painted gate*) or abstract labels (*gloomy, eerie, uncomfortable*) that flatten sensory immersion.",
      },
      {
        id: "lang-p1-composition-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "A writer structures **Box 2** of an old public-library description around the **sustained extended metaphor of a cathedral**. Which sentence extends that figurative field with complete coherence?",
        options: [
          "Wooden bookshelves stood like giant soldiers guarding paper treasure while ceiling lights buzzed like angry mosquitoes above crowded tables.",
          "Twin oak bookstacks rose into a hushed nave where afternoon light filtered through dusty lancet glass onto bowed scholars seated in silent pews.",
          "Hundreds of printed reference books, historical encyclopaedias, and alphabetical index drawers lined the tall public hall from floor to ceiling.",
          "A suspicious stranger slipped behind the reference desk, snatched a leather-bound manuscript, and bolted through the revolving doors.",
        ],
        answerIndex: 1,
        hints: [
          "Track the cohesive sacred-architecture lexical field: *nave, lancet glass, bowed scholars, silent pews*.",
          "Eliminate clashing simile mixtures, literal cataloguing, and sudden theft subplots.",
        ],
        explanation:
          "**Hushed nave**, **lancet glass**, **bowed scholars**, and **silent pews** develop the library-as-cathedral metaphor seamlessly across architecture and human posture. A frequent student error is mixing unrelated figurative realms (*giant soldiers* + *angry mosquitoes*) or breaking pure description with a thriller robbery.",
      },
      {
        id: "lang-p1-composition-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "Read these two drafts evoking quiet dread on an empty hillside at dusk:\n- **Draft A:** *\"The wicked black hills laughed evilly and the furious, crying wind howled terrible doom into my frightened ears.\"*\n- **Draft B:** *\"Bracken scraped dryly across my ankles as dusk drained the colour from the limestone walls, leaving only the cold scrape of a loose gate-chain below.\"*\n\nWhy does Draft B reflect top-band craft?",
        options: [
          "Draft B avoids every sensory channel completely so the hillside remains an abstract backdrop for philosophical discussion.",
          "Draft A actually achieves superior gothic tension because shouting 'wicked', 'evilly', 'terrible doom', and 'frightened' guarantees immediate emotional impact.",
          "Draft B lets dry sound, fading light, and a lone mechanical rasp evoke unease organically, whereas Draft A overloads melodramatic personification and tells the reader to feel frightened.",
          "Draft B wins higher technical marks strictly because it contains fewer adjectives than Draft A regardless of imagery.",
        ],
        answerIndex: 2,
        hints: [
          "Compare subtle sensory cues (*bracken scraped dryly, dusk drained colour, cold scrape of a loose gate-chain*) against cartoonish shouting (*laughed evilly, terrible doom*).",
          "Ask which writer trusts the reader to *feel* unease without being commanded to feel frightened.",
        ],
        explanation:
          "Understated sensory unease (**dry bracken, drained colour, loose gate-chain**) invites genuine reader immersion. A classic student pitfall in gothic or tense descriptions is piling melodramatic personification (*wicked hills laughing evilly*) onto explicit telling (*frightened*), which feels theatrical rather than unsettling.",
      },
      {
        id: "lang-p1-composition-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sensory-zoom-atmosphere",
        question:
          "Audit this 5-box plan for the descriptive task *Describe an empty sports stadium an hour after a final whistle*:\n- **Box 1:** Floodlights cutting hazy amber cones through cooling autumn mist overhead.\n- **Box 2:** Tiered concrete terraces resting like an empty stone amphitheatre.\n- **Box 3:** A rogue security guard chasing two masked intruders across the pitch with a torch.\n- **Box 4:** Scent of trampled turf, damp wool, and stale popcorn while distant stadium gates clang shut.\n- **Box 5:** Floodlights clicking off row by row until pale moonlight reclaims the pitch.\n\nWhich box breaks **ZOOM-5** discipline — and how should it be fixed?",
        options: [
          "Box 3 inserts a melodramatic chase plot; replace it with a macro close-up such as a torn ticket stub or mud-caked stud print beside the touchline.",
          "Box 1 breaks ZOOM-5 discipline because stadium floodlights are artificial light sources rather than natural daylight or clear midday weather.",
          "Box 5 breaks ZOOM-5 discipline because switching off the floodlights alters the atmosphere instead of freezing Box 1's exact lighting unchanged.",
          "Box 4 breaks ZOOM-5 discipline by focusing on non-visual smells and distant metallic clangs instead of cataloguing visual seat colours cleanly.",
        ],
        answerIndex: 0,
        hints: [
          "Recall the exact craft target of **Box 3** in ZOOM-5: *Extreme Macro Close-Up onto one tiny overlooked detail*!",
          "Spot which single box suddenly abandons stillness for a thriller pursuit.",
        ],
        explanation:
          "Boxes 1, 2, 4, and 5 follow **ZOOM-5** impeccably (including the brilliant cyclical shift as floodlights click off in Box 5), whereas **Box 3** injects an unnecessary thriller chase instead of a **micro-object close-up** (like a torn ticket stub or mud-caked boot print). Spotting plot-drift during your 5-minute plan prevents derailing an entire descriptive script.",
      },
      {
        id: "lang-p1-composition-m6-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "In short literary fiction (such as Katherine Mansfield or Jhumpa Lahiri), why is **action-as-subtext** — e.g. silently mending a coat sleeve or sliding a warm cup across a table — far more moving than a character announcing *\"I forgive you completely now\"*?",
        options: [
          "Because OxfordAQA mark schemes forbid direct speech inside the final paragraph of any narrative composition",
          "Because human emotion rarely announces itself cleanly aloud; quiet physical gestures let the reader infer forgiveness actively, multiplying emotional resonance",
          "Because describing physical objects requires zero punctuation control, lowering the risk of comma splices",
          "Because silent physical actions shorten the story to under two hundred words, ensuring quick completion",
        ],
        answerIndex: 1,
        hints: [
          "Think about why real people often pass the salt, pour tea, or open a curtain instead of delivering soap-opera speeches about their feelings.",
        ],
        explanation:
          "**Action-as-subtext** respects psychological realism and invites active reader empathy, echoing the show-don't-tell engine of Grade-9 craft. A common narrative trap is writing stiff, explicit moral announcements (*'I forgive you completely now'*), which flatten emotional subtlety into melodrama.",
      },
      {
        id: "lang-p1-composition-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "A student drafts a story about confessing to an accidental mistake inside a music room:\n- *Para 1:* Waking up at 7:00 a.m., eating toast, brushing teeth, and packing a rucksack.\n- *Para 2:* Catching the 8:15 bus, chatting about football, and attending Maths and Geography.\n- *Para 3:* Standing outside Practice Room Four at 3:45 p.m., knuckles hovering inches from the scratched varnish where the borrowed cello lay cracked inside its case.\n\nWhere should the Grade-9 narrative **actually begin**?",
        options: [
          "Even earlier — with a prologue explaining the narrator's birth and primary-school musical background",
          "At Paragraph 1, because readers cannot understand a 3:45 p.m. confession without knowing what breakfast cereal the narrator ate",
          "At Paragraph 2, keeping the bus journey and Geography lesson so the school timetable feels completely realistic",
          "Directly at Paragraph 3 (in medias res), cutting Paragraphs 1 and 2 as dead chronological throat-clearing",
        ],
        answerIndex: 3,
        hints: [
          "Ask yourself how much dramatic tension lives inside eating toast and catching the 8:15 bus vs hovering outside Practice Room Four!",
          "Remember the **Rule of One** and **in medias res**: enter ten seconds before the emotional friction starts.",
        ],
        explanation:
          "Entering directly at **Paragraph 3 (*in medias res*)** plunges the reader straight into tactile stakes (*knuckles hovering… borrowed cello cracked*), saving ~200 wasted words of morning-routine filler. Beginning at 7:00 a.m. eating toast when the real scene starts at 3:45 p.m. is one of the most frequent Paper 1B narrative traps.",
      },
      {
        id: "lang-p1-composition-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "Examine this three-point narrative motif plan:\n- **Opening:** The narrator taps his grandfather's jammed brass compass whose needle stays frozen north while hesitating to leave home.\n- **Brief Analepsis:** Recalls his grandfather teaching him coastal bearings three summers earlier (*'A bearing only matters once you step off the pier'*).\n- **Closing:** The narrator taps the glass once, watches the needle swing free toward open sea, and slips the compass into his younger sister's palm before boarding the train.\n\nWhy does this structural arc signal Grade-9 mastery?",
        options: [
          "It introduces three unrelated symbolic objects across different decades so the story reads like an epic trilogy.",
          "It resolves the conflict through a magical supernatural curse that freezes and unfreezes metal needles without human choice.",
          "One concrete motif object links Opening, Analepsis, and Transformed Ending cohesively — shifting from paralysed hesitation to generosity and forward courage.",
          "It avoids any physical gestures or sensory props so the narrator can lecture his sister directly about growing up.",
        ],
        answerIndex: 2,
        hints: [
          "Trace the **single brass compass** across all three beats: frozen hesitation → remembered coastal lesson → needle swinging free and passed onward.",
          "Notice how physical transformation mirrors internal courage!",
        ],
        explanation:
          "Threading **one concrete motif** (*brass compass*) through Opening, Analepsis, and a **transformed final gesture** (passing the freed compass to his sister) unifies structure and psychology seamlessly. Students often lose structural coherence by planting an object in Paragraph 1 and forgetting it completely by the final page.",
      },
      {
        id: "lang-p1-composition-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "cyclical-nonlinear-structure",
        question:
          "Compare two options for a **standalone one-sentence fulcrum paragraph** right at a narrative's emotional turning point:\n- **Option X:** *\"The brass key turned cleanly on the first try.\"*\n- **Option Y:** *\"At that exact momentous second, I suddenly felt totally stunned, overwhelmingly relieved, and deeply emotional inside!\"*\n\nWhy does Option X earn top-band structural impact?",
        options: [
          "Surrounded by fuller paragraphs, Option X's spare, unadorned physical fact lets the reader supply the emotional surge — maximizing visual white-space pause without melodramatic telling.",
          "Option Y actually scores higher because piling four abstract emotion adjectives plus an exclamation mark proves dramatic intensity.",
          "Option X works strictly because OxfordAQA forbids first-person pronoun 'I' inside short paragraphs.",
          "Option X intentionally hides what happened to the door so the reader stays confused until a sequel explains the lock.",
        ],
        answerIndex: 0,
        hints: [
          "Compare a spare, quiet 9-word concrete fact (*The brass key turned cleanly on the first try.*) against over-explained emotional shouting (*totally stunned, overwhelmingly relieved…!*).",
          "Why does restraint make a single-sentence paragraph hit ten times harder?",
        ],
        explanation:
          "A standalone **fulcrum paragraph** derives its authority from **restraint and white space**: presenting one crisp physical turning point (*'The brass key turned cleanly on the first try.'*) trusts the reader to feel the relief. Overwriting the pivot with stacked emotion labels (*stunned, relieved, emotional!*) destroys the quiet visual punch.",
      },
      {
        id: "lang-p1-composition-m6-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Which short passage genuinely executes the **3-Speed Cadence** (fronted opener → expansive multi-clause wave → crisp 2–5 word drop)?",
        options: [
          "The gate creaked open slowly. The path was covered in wet leaves. The wind shook the empty branches. The porch light flickered off.",
          "I walked toward the house and I saw the wet leaves and I heard the wind shaking the branches and then the porch light went out.",
          "Wet leaves. Creaking gate. Shaking branches. Cold porch. Dark hallway. Nobody home.",
          "Pushing through the rusted latch, I followed a gravel path choked with beech-leaves and rain-swollen ferns while a bitter draught rattled the leaded panes behind the conservatory ivy. The porch light died.",
        ],
        answerIndex: 3,
        hints: [
          "Check all three beats in sequence: (1) fronted `-ing` or prepositional opener, (2) a rich 25–35 word flowing wave, and (3) a stark 2–5 word arrest at the close!",
        ],
        explanation:
          "Opening with a fronted participle (**'Pushing through the rusted latch,'**), building a 28-word sensory wave, and snapping shut on **'The porch light died.'** delivers textbook **3-Speed Cadence**. Common student traps include uniform 6-word SVO choppiness, monotonous *and… and…* chaining, or turning every line into choppy fragments.",
      },
      {
        id: "lang-p1-composition-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Writers frequently confuse **indirect (reported) speech** with **direct speech**. Which sentence punctuates **indirect speech** accurately?",
        options: [
          "The stationmaster announced that \"the northern branch line had closed before dusk.\"",
          "The stationmaster announced that the northern branch line had closed before dusk.",
          "The stationmaster announced, that the northern branch line had closed before dusk.",
          "The stationmaster announced that, \"The northern branch line had closed before dusk.\"",
        ],
        answerIndex: 1,
        hints: [
          "When reporting speech indirectly via **`that`** (with backshifted verb *had closed*), do you use quotation marks or omit them?",
          "Also check whether a lone comma belongs between *announced* and *that*!",
        ],
        explanation:
          "**Indirect (reported) speech** introduced by *that* never takes quotation marks or a separating comma: *'The stationmaster announced that the northern branch line had closed before dusk.'* A very frequent SPaG slip is slapping quotation marks onto a *that*-clause as though it were direct spoken dialogue.",
      },
      {
        id: "lang-p1-composition-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Audit these four uses of a **semicolon (`;`)**. Which sentence contains a subtle **semicolon + coordinating conjunction error**?",
        options: [
          "The orchestra tuned its strings in hushed anticipation; and the gilded balcony lights gradually dimmed.",
          "The orchestra tuned its strings in hushed anticipation; overhead, the gilded balcony lights gradually dimmed.",
          "The orchestra tuned its strings in hushed anticipation; consequently, the whispering stalls fell silent.",
          "The programme featured suites by Elgar, Holst, and Vaughan Williams; a solo cello sonata; and an encore for strings.",
        ],
        answerIndex: 0,
        hints: [
          "Remember the exact semicolon rule in the guide: a clause-linking semicolon joins two closely linked independent clauses **WITHOUT *and/but/so***!",
          "Check which sentence mistakenly pairs `;` directly with `and` (where a simple comma `, and` or bare `;` belongs).",
        ],
        explanation:
          "Writing **'; and'** between two simple independent clauses doubles up connectors needlessly — use either a **semicolon alone** (no *and*) or **`, and`**! (Note that `; and` is valid ONLY before the final item of a complex super-list containing internal commas, as in the Elgar/Holst programme sentence.)",
      },
      {
        id: "lang-p1-composition-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "syntax-rhythm-punctuation",
        question:
          "Read this descriptive climax sentence:\n\n*\"Salt-spray swallowed the jetties, drowned the lower quay-steps, and buried the entire sea-front beneath rolling white Atlantic squalls.\"*\n\nWhy does structuring this **tricolon** from **shortest clause to longest clause** (ascending tricolon) elevate prose rhythm?",
        options: [
          "Placing the longest descriptive clause at the close eliminates the need for accurate finite verbs inside the opening two parallel list items.",
          "OxfordAQA technical-accuracy descriptors mandate that every descriptive paragraph contain at least one three-part sentence built from rhyming nouns.",
          "Expanding syllabic weight across escalating verbs ('swallowed' → 'drowned' → 'buried… squalls') mirrors the rising surge and lands with resonant cadence.",
          "Arranging three clauses in ascending length automatically introduces a formal discursive counter-argument even inside coastal storm description.",
        ],
        answerIndex: 2,
        hints: [
          "Count the syllables/words in each beat: *swallowed the jetties* (3w) → *drowned the lower quay-steps* (4w) → *buried the entire sea-front beneath rolling white Atlantic squalls* (9w).",
          "Imagine reversing the order so the sentence ended abruptly on *'and swallowed the jetties'* — notice how flat it would sound!",
        ],
        explanation:
          "An **ascending tricolon** scales both semantic intensity (*swallowed → drowned → buried*) and syntactic length, creating natural acoustic crescendo that mirrors the advancing storm. Students often accidentally write a descending tricolon that peaks on Item 1 and limps off weakly on a two-word Item 3.",
      },
      {
        id: "lang-p1-composition-m6-q13",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "discursive-argument-architecture",
        question:
          "Why does writing an angry, wholly one-sided rant on an OxfordAQA Paper 1B **'Discuss'** prompt cap your content and organisation band?",
        options: [
          "A 'Discuss' prompt explicitly assesses balanced dialectical engagement — ignoring or mocking opposing views signals dogmatic tunnel vision rather than nuanced discursive control.",
          "Examiners penalise candidates for expressing any viewpoint at all on discursive titles, demanding purely neutral summaries.",
          "Discursive essays are restricted strictly to creative storytelling about personal school dilemmas rather than civic issues.",
          "One-sided persuasive rants automatically violate British spelling rules and cause tense drift in every paragraph.",
        ],
        answerIndex: 0,
        hints: [
          "Look closely at the command word **Discuss**: how does a broadsheet discursive essay differ from an outraged comment-section tirade?",
        ],
        explanation:
          "A **'Discuss'** prompt rewards **weighed complexity** — framing tension, steelmanning credible counter-arguments, and synthesizing a principled verdict. Treating a discursive essay like an aggressive one-sided manifesto caps ideas and register regardless of how passionately it is written.",
      },
      {
        id: "lang-p1-composition-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-argument-architecture",
        question:
          "Which closing sentence for a discursive paragraph on urban parks deploys **concise antithesis across a semicolon** with maximum broadsheet punch?",
        options: [
          "Parks have lots of nice green trees and benches, whereas shopping centres have concrete floors and bright shops.",
          "Because cities need more parks for mental health, councils really must stop building ugly offices immediately!",
          "In conclusion, concrete is useful for offices while trees are also quite pleasant for people who like walking.",
          "Concrete multiplies commercial throughput; living canopy restores civic sanity.",
        ],
        answerIndex: 3,
        hints: [
          "Look for mirrored parallel grammar (`[Noun] [verb] [concept]; [Noun] [verb] [contrasting concept]`) balanced across `;`!",
          "Eliminate vague filler (*nice green trees, quite pleasant*) and preachy shouting.",
        ],
        explanation:
          "**'Concrete multiplies commercial throughput; living canopy restores civic sanity.'** compresses an entire urban-planning tension into crisp, symmetrical **antithesis** across a semicolon. Students often dilute antithesis into sprawling, unbalanced clauses (*lots of nice green trees… whereas shopping centres have…*) that lose rhetorical bite.",
      },
      {
        id: "lang-p1-composition-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "discursive-argument-architecture",
        question:
          "Audit this overstretched discursive claim:\n\n*\"Smartphones have completely destroyed every single teenager's ability to hold a face-to-face conversation anywhere on earth.\"*\n\nWhich revision upgrades the claim using **calibrated modal precision** without becoming wishy-washy?",
        options: [
          "Smartphones might maybe sort of affect some people occasionally, though nobody can really be sure one way or another.",
          "Constant smartphone mediation tends to erode young people's comfort with unscripted silences, making sustained face-to-face dialogue harder to practise.",
          "Every teenager on the planet is 100% addicted to screens and never speaks a single audible word to parents or teachers.",
          "Smartphones are electronic hand-held devices manufactured by global corporations and carried widely by secondary pupils.",
        ],
        answerIndex: 1,
        hints: [
          "Replace fragile sweeping absolutes (*completely destroyed, every single, anywhere on earth*) with disciplined modality (*tends to erode*) AND a specific psychological mechanism (*unscripted silences*)!",
          "Watch out for spineless waffle (*might maybe sort of… nobody can be sure*) or empty dictionary definitions.",
        ],
        explanation:
          "**'Tends to erode… comfort with unscripted silences'** preserves incisive analytical bite while insulating the claim against obvious counter-examples. Students often confuse modal calibration with vague hedging (*might maybe sort of*), forgetting that precision means sharpening the *mechanism* while toning down absurd absolutes.",
      },
      {
        id: "lang-p1-composition-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "discursive-argument-architecture",
        question:
          "Audit this 5-paragraph plan for the discursive title *'Admission to national museums should always be free.' Discuss.*:\n- **Para 1:** Paradox hook + thesis framing culture as a shared civic inheritance rather than a luxury ticket.\n- **Para 2:** Angle 1 — Free entry removes financial barriers for working-class families and school groups.\n- **Para 3:** Angle 2 — Democratic access nurtures collective curiosity and civic pride across generations.\n- **Para 4:** Angle 3 — Free museums also encourage tourists to visit gift shops and nearby cafés.\n- **Para 5:** Reframed conclusion synthesising equity and stewardship.\n\nWhich essential **THESIS-5** structural pillar is missing from this plan?",
        options: [
          "A fictional first-person narrative flashback about misplacing a winter coat inside a museum cloakroom during a childhood school trip",
          "Three invented visitor-survey percentages proving that modest entry tickets deter exactly 94.6% of urban families from visiting exhibitions",
          "A Concession & Rebuttal Pivot (Paragraph 4) steelmanning funding and conservation costs fairly before refuting them on deeper civic principle",
          "An explicit meta-commentary sentence in Paragraph 1 announcing 'In this essay I will discuss three reasons why museums should be free'",
        ],
        answerIndex: 2,
        hints: [
          "Notice that Paragraphs 2, 3, and 4 ALL argue exclusively *for* free entry without ever engaging a single serious opposing pressure!",
          "What MUST Paragraph 4 do in **THESIS-5** to transform a one-sided essay into a top-band discursive argument?",
        ],
        explanation:
          "Stacking three pro-free-entry paragraphs leaves the essay **one-sided**; replacing Paragraph 4 with a **Concession & Rebuttal Pivot** (steelmanning conservation/funding costs before arguing for progressive public subsidies or tourist levies) completes **THESIS-5** dialectical mastery. Skipping concession altogether is a top reason able writers miss the highest discursive band.",
      },
      {
        id: "lang-p1-composition-m6-q17",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "ambitious-register-proofreading",
        question:
          "Which single formal analytical verb best replaces *\"hid / covered up the unpleasant truth\"* in *\"Glossy corporate brochures **hid the unpleasant truth about** coastal factory runoff\"*?",
        options: [
          "celebrated loudly",
          "put away nicely",
          "giggled past",
          "sanitised",
        ],
        answerIndex: 3,
        hints: [
          "Recall the precision verb family for *disguising ugly realities behind clean, respectable language* (*obscured, sanitised, camouflaged, veiled*).",
        ],
        explanation:
          "**Sanitised** captures the exact political and corporate act of scrubbing harsh realities clean for public image in one incisive verb. Relying on casual phrasal verbs (*put away nicely*) or vague filler weakens broadsheet authority immediately.",
      },
      {
        id: "lang-p1-composition-m6-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ambitious-register-proofreading",
        question:
          "Run a surgical **PACE Audit** on this error-ridden sentence:\n\n*\"The lighthouse lost it's beam before midnight, storm surges slammed the outer quay and floods the boathouse cellar.\"*\n\nWhich single revision corrects **every** technical error cleanly?",
        options: [
          "The lighthouse lost its beam before midnight; storm surges slammed the outer quay and flooded the boathouse cellar.",
          "The lighthouse lost it's beam before midnight; storm surges slammed the outer quay and flooded the boathouse cellar.",
          "The lighthouse lost its beam before midnight, storm surges slammed the outer quay and flooded the boathouse cellar.",
          "The lighthouse lost its beam before midnight; storm surges slammed the outer quay and floods the boathouse cellar.",
        ],
        answerIndex: 0,
        hints: [
          "Check all three defects: (1) possessive **`its`** (zero apostrophe), (2) comma splice cured with **`;`**, and (3) tense drift **`floods`** restored to past simple **`flooded`**!",
          "Inspect every distractor carefully — each leaves ONE of the three flaws unfixed!",
        ],
        explanation:
          "Restoring possessive **its**, curing the comma splice with a **semicolon**, and aligning past simple **flooded** with *lost/slammed* eliminates all three high-cost SPaG blockers. Under timed pressure, students commonly fix the first error they see (*its*) and stop scanning before catching tense drift (*floods*) at the end of the clause.",
      },
      {
        id: "lang-p1-composition-m6-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "ambitious-register-proofreading",
        question:
          "Why can recurring low-level technical slips — such as comma splices, `its`/`it's` errors, and tense drift — cap a candidate's SPaG mark **even when their storyline and vocabulary are highly imaginative**?",
        options: [
          "Because OxfordAQA examiners grade Paper 1 Section B purely on spelling tests and never read the content of imaginative essays",
          "Because imaginative stories are legally limited to Band 2 unless they are written as formal discursive arguments",
          "Because technical accuracy is assessed via a separate 'best-fit' grid (~40% of Section B marks) where secure sentence demarcation, spelling, and tense control are mandatory gates into the top band",
          "Because using imaginative metaphors automatically deducts technical accuracy marks whenever a semicolon appears",
        ],
        answerIndex: 2,
        hints: [
          "Recall how heavily technical accuracy (vocabulary, sentence variety, spelling, and punctuation) is weighted in Paper 1 Section B (~40%!).",
          "Even brilliant creative imagery cannot override persistent demarcation breakdowns on the technical accuracy grid.",
        ],
        explanation:
          "Because **technical accuracy accounts for nearly 40% of Section B** on a best-fit grid, persistent comma splices, homophone slips, and tense drift physically block entry into the highest SPaG band regardless of creative flair. This is precisely why protecting the final **5 minutes for PACE auditing** yields the fastest mark jump in the exam.",
      },
      {
        id: "lang-p1-composition-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "ambitious-register-proofreading",
        question:
          "Audit this formal discursive sentence across three notoriously subtle IGCSE traps (`principal`/`principle`, `weather`/`whether`, and `each of…` subject-verb agreement). Which sentence is **100% error-free**?",
        options: [
          "Each of the council's principal objections hinge on weather public trust can survive a betrayal of civic principle.",
          "Each of the council's principal objections hinges on whether public trust can survive a betrayal of civic principle.",
          "Each of the council's principle objections hinges on whether public trust can survive a betrayal of civic principal.",
          "Each of the council's principal objections hinges on weather public trust can survive a betrayal of civic principle.",
        ],
        answerIndex: 1,
        hints: [
          "Check all four traps: (1) adjective *main/chief* = **`principal`** (ends *-al*), (2) singular **`Each of…`** takes singular verb **`hinges`**, (3) conditional choice = **`whether`** (not meteorological *weather*), and (4) moral rule = **`principle`** (ends *-le* like *rule*)!",
          "Verify every single slot before selecting!",
        ],
        explanation:
          "**Principal** (adjective = main), singular **hinges** (agreeing with *Each*, not plural *objections*), **whether** (conjunction introducing alternatives, not *weather*), and **principle** (moral rule) are all exact. Confusing *principal/principle*, slipping *weather* for *whether*, or matching *Each* to plural *hinge* are classic Step-A and Step-C audit misses.",
      },
    ],
  },
];
