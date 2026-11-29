import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: Close Reading, Craft & Whole-Text Evaluation
  // =========================================================================
  {
    id: "lang-p1-reading-p3",
    title: "Written Paper 3",
    questions: [
      {
        id: "lang-p1-reading-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "explicit-implicit-inference",
        marks: 2,
        question:
          "Read this harbour-ferry memoir snippet:\n\n*\"Before casting off into the channel mist, old Callum checked the brass compass twice, knotted his woollen scarf over his chin, and declined the young skipper's offer of a glowing GPS tablet.\"*\n\nIdentify **one explicit action** Callum takes, and explain **one implicit inference** about his attitude toward modern navigation. *(2 marks)*",
        modelAnswer:
          "Explicitly, Callum inspects the traditional brass instrument twice and turns down the digital tablet. Implicitly, declining the glowing device reveals quiet traditionalism and steadfast self-reliance: he trusts seasoned analog seamanship over modern electronic shortcuts.",
        markScheme: [
          {
            point: "Retrieves an accurate explicit surface action stated directly in the sentence (checking compass twice, knotting scarf, or declining tablet).",
            keywords: ["explicit", "inspects", "traditional", "digital", "surface", "turns down", "checks"],
          },
          {
            point: "Deduces an unstated attitude toward modern navigation (traditionalism, scepticism of technology, or trust in seasoned manual craft).",
            keywords: ["traditionalis", "self-relian", "sceptic", "distrust", "analog", "seamanship", "experience", "craft"],
          },
        ],
        hints: [
          "Separate the surface layer (what Callum literally does) from the subtextual layer (what refusing the glowing tablet implies about his mindset).",
          "Avoid simply repeating 'he did not want the GPS tablet' — deduce *why* an older deckhand relies on a brass compass instead.",
        ],
        commonError:
          "Paraphrasing the refusal ('he said no to the GPS because he prefers his compass') instead of inferring traditionalism, scepticism of digital shortcuts, or pride in seasoned craft.",
      },
      {
        id: "lang-p1-reading-p3-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "explicit-implicit-inference",
        marks: 3,
        question:
          "Read this memoir extract about a music-college audition:\n\n*\"When the senior examiner closed the score halfway through the nocturne, my sister folded her sheet music along its exact creases, bowed with unhurried precision, and kept her trembling fingers locked behind her back until the mahogany doors clicked shut.\"*\n\nWhat do we **infer** about the sister's unspoken emotions and self-control here? Anchor your deductions to brief micro-quotations. *(3 marks)*",
        modelAnswer:
          "Beneath poised outward formality, the sister experiences sharp private devastation and acute distress. Her concealed 'trembling fingers' betray involuntary shock and vulnerability at being cut short mid-piece. Yet carefully folding the page along 'exact creases' and executing an 'unhurried' bow prove fierce stoic dignity, as she deliberately shields her humiliation from the judges until completely out of sight.",
        markScheme: [
          {
            point: "Deduces hidden emotional distress, shock, humiliation, or vulnerability caused by the abrupt rejection.",
            keywords: ["devastat", "distress", "shock", "vulnerab", "humiliat", "disappoint", "rejection", "shaken"],
          },
          {
            point: "Unpacks the hidden somatic clue ('trembling fingers' kept behind her back) as suppressed agitation deliberately concealed from onlookers.",
            keywords: ["conceal", "involuntary", "somatic", "suppress", "shield", "hidden", "hiding", "covert"],
          },
          {
            point: "Deduces fierce dignity, disciplined composure, or stoic self-restraint in her tidy folding and measured bow.",
            keywords: ["dignity", "composure", "stoic", "restraint", "disciplin", "poise", "pride", "self-control"],
          },
        ],
        hints: [
          "Notice the physical contrast between what the examiner sees ('unhurried precision') and what she hides behind her spine ('trembling fingers').",
          "Ask *why* she waits specifically until the mahogany doors click shut before letting her composure drop.",
        ],
        commonError:
          "Paraphrasing surface details ('she folded her music neatly and hid her shaking hands') without deducing concealed humiliation and disciplined stoic pride.",
      },
      {
        id: "lang-p1-reading-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "lexical-imagery-effects",
        marks: 3,
        question:
          "Read this monsoon mountain-railway travelogue extract:\n\n*\"Monsoon squalls ambushed the mountain express, bayoneting the carriage roofs with hail while muddy torrents chewed away the gravel embankment beneath our wheels.\"*\n\nAnalyse how the writer uses **verbs and figurative imagery** to portray the storm as an active threat. *(3 marks)*",
        modelAnswer:
          "The writer constructs a hostile semantic field of warfare and violent assault, stripping nature of neutral indifference. Giving the squalls grammatical agency through 'ambushed' and 'bayoneting' personifies the storm as a premeditated military attacker piercing the train's thin shelter. Meanwhile, zooming onto the predatory verb 'chewed' evokes relentless, animalistic consumption undermining the passengers' physical foundation from below.",
        markScheme: [
          {
            point: "Identifies the unifying military/warfare semantic field or hostile personification framing the storm as a deliberate attacker.",
            keywords: ["warfare", "military", "assault", "personif", "semantic field", "attacker", "hostile", "combat"],
          },
          {
            point: "Zooms onto the violent agency of 'ambushed' or 'bayoneting' — connotations of premeditated surprise attack and piercing brutality.",
            keywords: ["premeditat", "agency", "pierc", "stab", "brutal", "surprise", "relentless", "violent"],
          },
          {
            point: "Unpacks the visceral/predatory verb 'chewed' — suggesting animalistic consumption eroding the train's vital structural support.",
            keywords: ["predator", "consum", "erod", "animal", "devour", "undermin", "foundation"],
          },
        ],
        hints: [
          "Cluster 'ambushed' and 'bayoneting' into their shared conceptual domain (warfare) and check who holds grammatical agency.",
          "Then zoom separately onto the visceral verb 'chewed' acting right beneath the passengers' wheels.",
        ],
        commonError:
          "Feature-spotting ('the writer uses dynamic verbs and personification to paint a vivid picture of a dangerous storm') without unpacking military ambush or predatory erosion.",
      },
      {
        id: "lang-p1-reading-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "lexical-imagery-effects",
        marks: 4,
        question:
          "Read this urban heatwave feature-article extract:\n\n*\"By three o'clock the high street lay feverish under a bleached glare: tarmac blistered along the kerb while shuttered shopfronts squinted blindly through anaesthetic dust.\"*\n\nAnalyse how the writer's **semantic field and lexical choices** convey the oppressive impact of the heatwave. *(4 marks)*",
        modelAnswer:
          "The writer sustains an unsettling pathological semantic field of bodily illness and clinical sedation, casting the entire townscape as an incapacitated patient. The modifier 'feverish' personifies urban stone with delirious overheating, while the verb 'blistered' transfers painful burn-trauma onto melting road surfaces. Pairing 'bleached' glare with 'anaesthetic' evokes sterile numbness rather than summery warmth, culminating in 'squinted blindly' to depict exhausted shops retreating defensively from unbearable sunlight.",
        markScheme: [
          {
            point: "Identifies the sustained medical / pathological / bodily-illness semantic field framing the street as an afflicted body.",
            keywords: ["patholog", "medical", "illness", "clinical", "patient", "semantic field", "sickness", "bodily"],
          },
          {
            point: "Zooms onto 'feverish' or 'blistered' — connotations of delirious heat, scalding tissue injury, and physical agony.",
            keywords: ["deliri", "burn", "scalding", "trauma", "agony", "melting", "overheat", "injur"],
          },
          {
            point: "Unpacks clinical modifiers ('bleached' / 'anaesthetic') — suggesting colour-drained sterility and numbed sensory paralysis.",
            keywords: ["steril", "numb", "sedat", "drained", "paralys", "dull", "clinical"],
          },
          {
            point: "Analyses personification in 'squinted blindly' — suggesting defensive recoiling, exhaustion, and visual deprivation.",
            keywords: ["personif", "recoil", "defensive", "exhaust", "deprivation", "winc", "incapacitat"],
          },
        ],
        hints: [
          "Group the four medical/bodily clues: 'feverish', 'blistered', 'bleached', and 'anaesthetic'.",
          "Extract single words and unpack at least two distinct connotations (e.g. burn-trauma in 'blistered'; numbing sedation in 'anaesthetic').",
        ],
        commonError:
          "Reducing rich pathological imagery to 'it shows the street is really hot and dusty' or relying on empty filler like 'helps the reader imagine the summer heat'.",
      },
      {
        id: "lang-p1-reading-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "sentence-punctuation-craft",
        marks: 4,
        question:
          "Read this polar radio-operator diary extract:\n\n*\"With frost sealing the antenna hinges, static drowning the northern frequency, and the diesel gauge resting on red, I tapped the emergency key one final time: silence answered from pole to pole. Absolute silence.\"*\n\nAnalyse how **sentence architecture and punctuation** build suspense and enact despair. *(4 marks)*",
        modelAnswer:
          "The writer orchestrates agonising anticipation before snapping momentum into bleak finality. Opening with a periodic sentence that stacks three escalating technical crises delays the main clause, trapping the reader inside breathless claustrophobia as survival options shrink. Subsequently, the colon acts as a stark syntactic hinge where desperate expectation collapses into cosmic emptiness. Finally, the verbless minor fragment 'Absolute silence.' arrests pacing completely, echoing the hollow acoustic void enclosing the outpost.",
        markScheme: [
          {
            point: "Identifies periodic (left-branching) syntax stacking preliminary crises before delaying the main clause.",
            keywords: ["periodic", "left-branching", "delay", "stack", "withhold", "subordinate", "preliminary"],
          },
          {
            point: "Explains how the delayed buildup heightens breathless suspense, claustrophobia, or mounting mechanical crisis.",
            keywords: ["anticipat", "breathless", "claustrophob", "escalat", "tension", "trapping", "urgency"],
          },
          {
            point: "Analyses the colon functioning as a stark reveal hinge pivoting desperate hope into hollow emptiness.",
            keywords: ["colon", "hinge", "reveal", "collapse", "anti-climax", "pivot", "verdict"],
          },
          {
            point: "Identifies the closing minor sentence / fragment arresting pace to enact numbing isolation or finality.",
            keywords: ["minor", "fragment", "verbless", "arrest", "finality", "void", "isolation", "sever"],
          },
        ],
        hints: [
          "Check where the independent clause ('I tapped the emergency key one final time') sits relative to the three opening hazards.",
          "Analyse both punctuation/form pivots at the close: the colon (`:`) and the verbless two-word ending.",
        ],
        commonError:
          "Writing generic claims like 'the long sentence builds drama and the short sentence adds impact' without naming periodic delay, the colon hinge, or the verbless minor fragment.",
      },
      {
        id: "lang-p1-reading-p3-q06",
        kind: "written",
        difficulty: "challenge",
        guideRef: "sentence-punctuation-craft",
        marks: 4,
        question:
          "Read this hill-farming memoir sentence:\n\n*\"We mended stone dykes and we hauled wet hay-bales and we dug hoggets from frozen drifts — never once imagining anyone might call this 'idyllic' — while city brochures photographed the valley only in July; endurance rarely fits inside a postcard.\"*\n\nAnalyse how **listing, punctuation, and syntactic balance** express the writer's sardonic critique of rural romanticism. *(4 marks)*",
        modelAnswer:
          "The writer weaponises rhythmic accumulation and crisp syntactic hinges to dismantle cosy tourist illusions. Repeating 'and we' employs polysyndeton alongside anaphora to stretch physical chores into relentless, bone-wearying toil. Immediately, paired parenthetical dashes slice across the clause to inject a candid, ironic aside mocking urban fantasy — sharpened by scare quotes distancing 'idyllic'. Concluding across a poised semicolon, the epigrammatic final clause delivers a dry, authoritative antithesis pitting unglamorous survival against commercialised nostalgia.",
        markScheme: [
          {
            point: "Identifies syndetic listing / polysyndeton (and/or anaphora) elongating physical chores into relentless toil.",
            keywords: ["polysyndeton", "syndetic", "anaphora", "relentless", "weary", "elongat", "accumulat", "toil"],
          },
          {
            point: "Explains how parenthetical dashes interrupt the syntax to inject a candid, wry inner commentary.",
            keywords: ["parenthetical", "dashes", "aside", "interrupt", "candid", "commentary", "inner"],
          },
          {
            point: "Unpacks the ironic scare quotes problematising tourist cliché ('idyllic') against harsh winter reality.",
            keywords: ["scare quotes", "inverted commas", "ironic", "mock", "cliche", "fantasy", "illusion", "urban"],
          },
          {
            point: "Analyses the semicolon fulcrum launching a concise, aphoristic verdict contrasting lived hardship against commercial imagery.",
            keywords: ["semicolon", "fulcrum", "aphorist", "epigram", "verdict", "antithesis", "commercial", "nostalgia"],
          },
        ],
        hints: [
          "Break the sentence into four craft moves: (1) repeated 'and we', (2) `— … —` interruption, (3) scare quotes around 'idyllic', and (4) the `;` launching the closing six-word maxim.",
          "Tie each syntactic choice directly to the gulf between winter labour and July tourist brochures.",
        ],
        commonError:
          "Calling the opening list 'asyndeton' (it repeats 'and'!) or skipping the closing semicolon verdict entirely.",
      },
      {
        id: "lang-p1-reading-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "structural-shifts-focus",
        marks: 4,
        question:
          "Read this condensed two-section memoir about visiting a derelict shipyard:\n\n*\"[Section 1] Across the silent river basin, skeletal steel gantries towered above empty slipways while gulls wheeled freely through shattered crane-cabs.\n[Section 2] Inside a rusting riveter's locker, one faint chalk tally-mark still clung to the grey paint, pulling me back fifty winters to the thunderous morning my uncle launched the hull of the North Star.\"*\n\nHow does the writer **structure** these two sections to transform atmosphere and deepen emotional resonance? *(4 marks)*",
        modelAnswer:
          "Structurally, the writer engineers a dramatic camera compression from industrial abandonment into intimate personal heritage. Opening with a desolate panoramic wide-shot establishes monumental emptiness reclaimed by wildlife. Positioning an abrupt micro-zoom onto a fragile 'chalk tally-mark' in Section 2 funnels attention onto surviving human trace, functioning as a tactile portal into analepsis. Juxtaposing Section 1's hollow silence against the remembered launch-day clamour reframes empty steel into poignant elegiac grief for vanished working-class pride.",
        markScheme: [
          {
            point: "Tracks the structural camera shift from wide panoramic establishment down to an intimate micro-zoom object.",
            keywords: ["panoram", "wide-shot", "micro-zoom", "zoom", "narrow", "funnel", "compression", "close-up"],
          },
          {
            point: "Explains how the tiny surviving human trace acts as a bridge / trigger pivoting from external setting into analepsis (flashback).",
            keywords: ["analepsis", "flashback", "portal", "trigger", "external", "interior", "memory", "retrospect"],
          },
          {
            point: "Analyses the structural juxtaposition contrasting present silence and emptiness against past industrial thunder and vitality.",
            keywords: ["juxtapos", "contrast", "abandon", "silence", "clamour", "vitality", "noise"],
          },
          {
            point: "Evaluates how the sequence deepens emotional resonance into elegiac mourning for lost craft and communal pride.",
            keywords: ["elegiac", "poignan", "heritage", "grief", "pride", "mourn", "vanished"],
          },
        ],
        hints: [
          "Ask *Why THIS detail HERE?* — trace Camera Distance (river basin → chalk tally-mark), Time (present → fifty winters back), and Sound (silent basin → thunderous morning).",
          "Use analytical structural verbs like *funnels attention*, *pivots inward*, and *juxtaposes* instead of 'then the writer talks about'.",
        ],
        commonError:
          "Writing a disguised language paragraph about the adjective 'skeletal' instead of analysing camera zoom, flashback trigger, and auditory contrast across sections.",
      },
      {
        id: "lang-p1-reading-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "structural-shifts-focus",
        marks: 4,
        question:
          "Read this condensed two-section Andean travelogue extract:\n\n*\"[Section 1] Striding across the high mountain pass, I imagined myself heir to nineteenth-century explorers conquering untrodden wilderness in solitary, noble communion with the eternal peaks.\n[Section 2] Twenty paces later my left boot-sole peeled clean off, and the afternoon village schoolbus rattled past while twelve children waved cheerfully through steamed glass.\"*\n\nAnalyse how the writer uses **structural contrast and tonal pivot** across these two sections to shape comedy and self-awareness. *(4 marks)*",
        modelAnswer:
          "The writer constructs textbook structural bathos by inflating heroic grandeur in Section 1 solely to detonate it in Section 2. Opening with elevated, mock-epic romanticism establishes pompous illusion, setting up a sharp tonal pivot when mundane physical failure strikes almost immediately. Juxtaposing imagined 'untrodden wilderness' against an ordinary local schoolbus punctures colonial explorer vanity with comic anti-climax. Positioning cheerful schoolchildren waving through glass humiliates the narrator into affectionate, self-deprecating honesty that wins reader warmth.",
        markScheme: [
          {
            point: "Identifies bathos — an abrupt structural plunge from lofty heroic grandeur into ridiculous physical anti-climax.",
            keywords: ["bathos", "anti-climax", "deflation", "puncture", "plunge", "detonat", "undercut"],
          },
          {
            point: "Explains why Section 1 deliberately builds pompous, romantic explorer illusion to heighten the comedic fall.",
            keywords: ["grandeur", "pompous", "mock-epic", "illusion", "romanticis", "inflating", "pretension"],
          },
          {
            point: "Analyses the sharp structural juxtaposition between 'untrodden wilderness' fantasy and the mundane everyday schoolbus.",
            keywords: ["juxtapos", "contrast", "mundane", "ordinary", "everyday", "ironic", "reality"],
          },
          {
            point: "Connects the tonal pivot to self-deprecating humour and warm reader alignment.",
            keywords: ["self-deprecat", "humour", "comic", "warmth", "align", "relatable", "vanity"],
          },
        ],
        hints: [
          "Name the exact Greek device for plunging from elevated solemnity into comic mundanity (starts with *b*).",
          "Explain *why* Section 1's lofty tone must come first for Section 2's schoolbus and detached boot-sole to hit comically.",
        ],
        commonError:
          "Taking Section 1 sincerely as 'inspiring adventure' or merely summarising the joke without naming bathos, structural juxtaposition, and self-deprecating alignment.",
      },
      {
        id: "lang-p1-reading-p3-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "evaluating-writers-viewpoint",
        marks: 5,
        question:
          "Read this feature-article reflection on an upland wind farm:\n\n*\"Each sixty-metre turbine blade slices the moorland mist with hypnotic, silver grace — a sleek cathedral of clean power turning winter gales into warmth; yet standing beneath its low rhythmic hum where curlews once nested in unbroken heather, I could not shake the uneasy sense that ecological salvation still arrives with an invoice.\"*\n\nEvaluate how effectively the writer conveys an **ambivalent perspective** toward renewable energy infrastructure. *(5 marks)*",
        modelAnswer:
          "The writer crafts a deeply ambivalent viewpoint, balancing genuine aesthetic wonder against quiet ecological mourning. Initially, religious and artistic imagery — casting the machinery as a 'sleek cathedral' moving with 'hypnotic… grace' — concedes inspiring elegance and practical benevolence, framed in appreciative parenthetical dashes. Crucially, the semicolon fulcrum '; yet' engineers a sharp tonal pivot toward sensory intrusion: the relentless 'rhythmic hum' displaces vanished 'curlews' and wild solitude. Closing on the wry commercial metaphor of 'an invoice' deftly aligns the reader in conflicted realism, suggesting environmental progress never comes entirely free of loss.",
        markScheme: [
          {
            point: "Establishes a clear thesis identifying ambivalence — holding awe/appreciation and ecological unease simultaneously.",
            keywords: ["ambivalen", "conflicted", "dual", "mixed", "wonder", "unease", "mourning", "nuanc"],
          },
          {
            point: "Unpacks elevated/sacred imagery ('cathedral' / 'grace') conceding aesthetic beauty and clean social benefit.",
            keywords: ["sacred", "religious", "elegance", "beauty", "aesthetic", "metaphor", "benevolen", "admiration"],
          },
          {
            point: "Pinpoints the semicolon + 'yet' syntactic pivot redirecting focus from skyward elegance down to disrupted wildlife.",
            keywords: ["semicolon", "fulcrum", "pivot", "hinge", "contrast", "shift", "redirect"],
          },
          {
            point: "Analyses the auditory/ecological loss ('rhythmic hum' displacing 'curlews' and untamed moorland).",
            keywords: ["auditory", "intrusion", "displac", "wildlife", "solitude", "loss", "vanished", "ecological"],
          },
          {
            point: "Evaluates the closing financial metaphor ('invoice') — framing progress as a transaction carrying unavoidable hidden cost.",
            keywords: ["commercial", "financial", "transact", "cost", "price", "align", "realism", "paradox"],
          },
        ],
        hints: [
          "Open with a thesis mapping both competing poles: aesthetic/moral admiration before `; yet` versus quiet ecological grief after it.",
          "Zoom onto both key metaphors — 'sleek cathedral' and 'an invoice' — and explain how the semicolon hinges them.",
        ],
        commonError:
          "Flattening the journalist's nuanced ambivalence into binary 'he hates wind farms' or 'he loves green energy', ignoring the `; yet` pivot.",
      },
      {
        id: "lang-p1-reading-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "evaluating-writers-viewpoint",
        marks: 6,
        question:
          "Read this condensed three-section memoir about a grandfather's watchmaking workshop:\n\n*\"[Section 1] At ten I despised the airless back-room where clock-springs coiled like dead insects while my friends played football outside.\n[Section 2] One wet November afternoon, however, I watched him spend four silent hours mending a pensioner's tarnished locket with trembling hands, then wave away her coins with a gruff murmur that 'it only needed oil'.\n[Section 3] Twenty years on, clearing his bench after the funeral, I lifted an unwound brass pocket-watch and understood at last that patience had been his quietest language of love.\"*\n\nEvaluate how the writer shapes **perspective, retrospective distance, and structural progression** across the whole extract. *(6 marks)*",
        modelAnswer:
          "Across the extract, the writer traces a poignant developmental arc from impatient boyhood resentment to humbled, elegiac reverence. In Section 1, retrospective candour exposes the ten-year-old's claustrophobic boredom through the repulsive simile 'like dead insects', capturing childish blindness to craft. Section 2 acts as a pivotal structural turning point signalled by 'however': contrasting his 'trembling hands' against his understated white lie ('only needed oil') reveals unshowy generosity that quietly destabilises the boy's earlier disdain. Jumping forward twenty years in Section 3 completes a transformed cyclical return to the workshop bench; holding the 'unwound' watch symbolises mortality and halted time, while the closing metaphor 'language of love' fuses mature retrospective wisdom with tender bereavement to align the reader in quiet respect.",
        markScheme: [
          {
            point: "Maps the complete whole-text emotional trajectory from boyhood disdain/impatience to adult elegiac reverence.",
            keywords: ["trajectory", "arc", "elegiac", "reveren", "resentment", "impatient", "humbled", "evolv"],
          },
          {
            point: "Analyses Section 1's juvenile disdain via the repulsive simile ('dead insects') and claustrophobic framing.",
            keywords: ["simile", "repulsive", "claustrophob", "boredom", "blindness", "juvenile", "disdain"],
          },
          {
            point: "Identifies Section 2 as the structural pivot ('however') exposing unshowy kindness and modest understatement.",
            keywords: ["pivot", "turning point", "generosity", "understate", "modest", "kindness", "unshowy", "altruis"],
          },
          {
            point: "Tracks the twenty-year temporal leap into Section 3 as a transformed cyclical return to the workshop bench.",
            keywords: ["cyclical", "return", "temporal", "leap", "reframe", "bench", "transform"],
          },
          {
            point: "Unpacks symbolic weight of the 'unwound' watch (stopped life/mortality) and the tender closing metaphor.",
            keywords: ["symbol", "mortality", "halted", "metaphor", "bereave", "devotion", "tribute"],
          },
          {
            point: "Evaluates retrospective distance — showing the wiser adult voice gently critiquing youthful ignorance and aligning the reader.",
            keywords: ["retrospect", "hindsight", "mature", "align", "wisdom", "poignan", "self-aware"],
          },
        ],
        hints: [
          "Structure your answer across all three numbered sections (Opening → Middle Pivot → Closing Reframe) to satisfy whole-text evaluation.",
          "Contrast the boy's view ('dead insects') against the adult's mature retrospective voice ('understood at last').",
          "Don't miss the symbolic resonance of an 'unwound' watch immediately after a watchmaker's funeral!",
        ],
        commonError:
          "Pulling all quotations from Section 1 or Section 3 alone, or retelling the grandfather's story chronologically without evaluating retrospective distance and structural shift.",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4: Extended Literary Non-Fiction Mastery
  // =========================================================================
  {
    id: "lang-p1-reading-p4",
    title: "Written Paper 4",
    questions: [
      {
        id: "lang-p1-reading-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "explicit-implicit-inference",
        marks: 2,
        question:
          "Read this nocturnal bakery memoir sentence:\n\n*\"At 3:00 a.m. Rosa slid forty sourdough loaves onto the stone hearth, dusted flour from her scarred forearms, and placed two warm rolls onto the outer sill beside the alleyway.\"*\n\nState **one explicit fact** about Rosa's work, and deduce **one implicit inference** about her character or lived history. *(2 marks)*",
        modelAnswer:
          "Explicitly, Rosa bakes forty sourdough loaves at three in the morning on a stone hearth. Implicitly, leaving two spare rolls outside beside the alley reveals discreet compassion for hungry passers-by, while 'scarred forearms' hint at years of arduous physical endurance.",
        markScheme: [
          {
            point: "Retrieves an accurate explicit detail stated directly in the sentence (3:00 a.m. start, forty sourdough loaves, stone hearth, or setting two rolls on sill).",
            keywords: ["explicit", "bakes", "morning", "directly", "surface", "forty", "hearth"],
          },
          {
            point: "Deduces an unstated character trait or lived history (discreet generosity/charity toward the needy, or seasoned endurance from burn scars).",
            keywords: ["generos", "compassion", "charit", "discreet", "endurance", "hardship", "altruis", "seasoned"],
          },
        ],
        hints: [
          "Pick one concrete surface fact for Mark 1, then probe *why* she places two rolls on the *outer* alleyway sill or what 'scarred forearms' imply.",
          "Make sure your second point goes deeper than synonym-swapping ('she had scars on her arms').",
        ],
        commonError:
          "Restating 'she put two rolls on the windowsill' as an inference without deducing quiet, unshowy generosity toward the hungry.",
      },
      {
        id: "lang-p1-reading-p4-q02",
        kind: "written",
        difficulty: "core",
        guideRef: "explicit-implicit-inference",
        marks: 3,
        question:
          "Read this memoir snippet about visiting a country estate:\n\n*\"Before ringing the brass bell at the manor, my father buffed his boots on the backs of his trouser-calves, slipped his union lapel-badge deep inside his waistcoat lining, and rehearsed 'Good afternoon, sir' twice beneath his breath.\"*\n\nWhat can we **infer** about the father's feelings and social position here? Support your points with brief micro-quotations. *(3 marks)*",
        modelAnswer:
          "The father feels acutely intimidated and socially self-conscious before wealthy authority. Improvising a last-second polish on his trousers betrays nervous anxiety over outward respectability. More tellingly, concealing his 'union lapel-badge' exposes vulnerability and strategic self-censorship — hiding working-class political solidarity to avoid antagonism — while quietly rehearsing 'sir' reveals uncomfortable, performative deference.",
        markScheme: [
          {
            point: "Infers acute social anxiety, intimidation, or class self-consciousness approaching the estate.",
            keywords: ["intimidat", "self-conscious", "anxiety", "nervous", "hierarchy", "class", "unease", "inferior"],
          },
          {
            point: "Unpacks hiding the union badge as strategic self-censorship — suppressing working-class identity or solidarity out of fear of prejudice.",
            keywords: ["censorship", "conceal", "solidarity", "working-class", "identity", "suppress", "vulnerable", "political"],
          },
          {
            point: "Deduces strained, performative deference from rehearsing 'Good afternoon, sir' privately beneath his breath.",
            keywords: ["deference", "perform", "strained", "subservien", "rehears", "unnatural", "mask"],
          },
        ],
        hints: [
          "Ask *why* a proud union member tucks his badge out of sight specifically before meeting the manor's owner.",
          "Pair that concealment with buffing his boots on his trousers and practising polite speech under his breath.",
        ],
        commonError:
          "Paraphrasing ('he cleans his shoes and puts away his badge so he looks tidy') and missing the tense class power dynamic and political self-censorship.",
      },
      {
        id: "lang-p1-reading-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "lexical-imagery-effects",
        marks: 3,
        question:
          "Read this wilderness redwood-forest travelogue sentence:\n\n*\"Shafts of amber morning slanted between towering cedar pillars like stained-glass nave light, while damp moss hushed our boots to penitent whispers across the forest sanctuary.\"*\n\nAnalyse how the writer's **semantic field and imagery** elevate the atmosphere of the forest. *(3 marks)*",
        modelAnswer:
          "The writer constructs a sustained ecclesiastical semantic field of sacred architecture and worship ('pillars', 'stained-glass nave', 'penitent', 'sanctuary'), transforming wilderness into a living cathedral. Comparing morning sunbeams to 'stained-glass' dignifies natural illumination with timeless spiritual awe. Zooming onto the adjective 'penitent' implies the hikers feel humbled and apologetic for intruding, as soft 'hushed' acoustics compel reverent silence.",
        markScheme: [
          {
            point: "Identifies the sustained religious / liturgical / ecclesiastical semantic field transforming the forest into a cathedral.",
            keywords: ["religious", "ecclesiastic", "liturgic", "sacred", "cathedral", "worship", "semantic field", "spiritual"],
          },
          {
            point: "Unpacks the architectural simile ('stained-glass nave') — elevating tree trunks and sunlight into solemn majesty and timeless awe.",
            keywords: ["simile", "majesty", "awe", "architectur", "solemn", "dignif", "timeless", "reveren"],
          },
          {
            point: "Zooms onto 'penitent' (or 'hushed') — connotations of humbled contrition, quiet intrusion, and reverent stillness.",
            keywords: ["humbl", "contrit", "intrusion", "apologetic", "stillness", "hushed", "devotion"],
          },
        ],
        hints: [
          "Cluster 'pillars', 'stained-glass nave', 'penitent', and 'sanctuary' to name the governing semantic field.",
          "Zoom onto the surprising word 'penitent' (usually describing repentant worshippers) to explain how the forest makes the humans feel.",
        ],
        commonError:
          "Writing vague appreciation ('the simile paints a magical peaceful picture') without naming the sacred semantic field or unpacking 'penitent'.",
      },
      {
        id: "lang-p1-reading-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "lexical-imagery-effects",
        marks: 4,
        question:
          "Read this North Sea trawler memoir extract:\n\n*\"A sullen, furious squall slammed the wheelhouse planks, cracked the starboard rail, and pinned two seasoned deckhands helpless against the iron winch.\"*\n\nAnalyse how the writer uses **pathetic fallacy, sound texture, and grammatical agency** to dramatise the storm's dominance. *(4 marks)*",
        modelAnswer:
          "The writer channels hostile weather into deliberate violence through layered linguistic craft. Opening with pathetic fallacy, the emotive modifiers 'sullen' and 'furious' project human resentment and rage straight onto the North Sea wind. Structurally, the storm occupies the sole active grammatical subject driving forceful verbs ('slammed', 'cracked', 'pinned'), reducing even experienced, 'seasoned' sailors to overwhelming helplessness stripped of autonomy. Acoustically, harsh percussive plosives across 'planks', 'cracked', and 'pinned' echo splintering wood and violent physical impact.",
        markScheme: [
          {
            point: "Identifies pathetic fallacy in 'sullen, furious' — projecting volatile human anger and malice onto the storm.",
            keywords: ["pathetic fallacy", "anger", "rage", "malice", "resentment", "emotion", "hostile"],
          },
          {
            point: "Analyses grammatical agency — inanimate squall acts as subject of three violent transitive verbs while humans become passive direct objects.",
            keywords: ["agency", "subject", "passive", "object", "autonomy", "powerless", "dominance"],
          },
          {
            point: "Notes the intensifying contrast of 'seasoned' deckhands being reduced to helplessness, proving the storm's overwhelming scale.",
            keywords: ["contrast", "experienced", "veteran", "overwhelm", "helpless", "scale", "fragil"],
          },
          {
            point: "Connects harsh plosive consonants (/p/, /k/, /b/, /d/) directly to acoustic impact, fracturing timber, and brutal force.",
            keywords: ["plosive", "percussive", "acoustic", "impact", "splinter", "fractur", "harsh"],
          },
        ],
        hints: [
          "Address all three lenses named in the question: (1) human emotion on weather, (2) hard stop consonants `/p/`, `/k/`, `/d/`, and (3) who performs vs suffers the verbs.",
          "Notice why calling the sailors 'seasoned' makes 'pinned… helpless' far more terrifying.",
        ],
        commonError:
          "Claiming 'sullen, furious' is simply 'personification' (missing the specific weather-emotion term pathetic fallacy) or failing to explain grammatical subject-vs-object power inversion.",
      },
      {
        id: "lang-p1-reading-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "sentence-punctuation-craft",
        marks: 4,
        question:
          "Read this archaeological tomb-opening diary extract:\n\n*\"Lanterns hissed, damp limestone sweated, dust spiralled into golden columns, painted chariots emerged from three millennia of sealed darkness. Nobody dared breathe.\"*\n\nAnalyse how **syntax and sentence-length contrast** shape suspense and awe here. *(4 marks)*",
        modelAnswer:
          "The writer pairs breathless sensory acceleration with abrupt syntactic arrest to dramatise discovery. Stripping out coordinating conjunctions, the opening sentence employs asyndetic listing across four rapid clauses, layering sound, humidity, light, and antiquity in escalating immersion. Moving from mundane lantern smoke straight up to 'three millennia' builds cumulative wonder without pause. Immediately after this expansive buildup, the blunt three-word simple sentence 'Nobody dared breathe.' halts momentum completely, enacting stunned, reverential paralysis inside the chamber.",
        markScheme: [
          {
            point: "Identifies asyndeton / asyndetic listing omitting conjunctions across the four rapid clauses.",
            keywords: ["asyndet", "omitting", "conjunction", "commas", "rapid", "listing", "accelerat"],
          },
          {
            point: "Traces the escalating sensory progression / cumulative buildup from immediate lamps up to ancient revelation.",
            keywords: ["escalat", "sensory", "immersion", "build", "progression", "wonder", "antiquity"],
          },
          {
            point: "Analyses the stark juxtaposition of sentence length between the sprawling opening wave and the three-word close.",
            keywords: ["juxtapos", "contrast", "length", "simple sentence", "abrupt", "blunt", "three-word"],
          },
          {
            point: "Connects the abrupt drop to stunned stillness, sacred hush, or reverential awe arresting the explorers.",
            keywords: ["stillness", "arrest", "paralys", "hush", "reveren", "awe", "halt", "stunned"],
          },
        ],
        hints: [
          "Check whether the opening four clauses use 'and' (they don't!), and notice how the scale widens from lanterns to three millennia.",
          "Remember: *'Nobody dared breathe.'* has finite verbs ('dared', 'breathe') — call it a blunt short simple sentence, NOT a verbless fragment!",
        ],
        commonError:
          "Mislabelling 'Nobody dared breathe.' as a minor fragment (it has verbs!) or writing empty boilerplate like 'the short sentence creates dramatic effect'.",
      },
      {
        id: "lang-p1-reading-p4-q06",
        kind: "written",
        difficulty: "challenge",
        guideRef: "sentence-punctuation-craft",
        marks: 4,
        question:
          "Read this essay sentence on modern urban architecture:\n\n*\"Developers celebrate glass towers that banish shadow — effortlessly mistaking glare for clarity — while brick courtyards vanish beneath steel; we flatten neighbourhoods to accelerate transit, and transit accelerates the flattening of neighbourhoods.\"*\n\nAnalyse how **punctuation and rhetorical syntax** sharpen the essayist's condemnation of urban redevelopment. *(4 marks)*",
        modelAnswer:
          "The writer deploys incisive syntactic craft to expose modern redevelopment as sterile and self-defeating. Mid-clause, paired parenthetical dashes cut across corporate praise to insert a sharp sardonic aside exposing hollow visual illusion ('glare for clarity'). At the centre, the semicolon acts as a poised structural hinge shifting from architectural symptoms to an epigrammatic diagnosis. Finally, mirror-inverting words via chiasmus ('flatten neighbourhoods… transit' reversing into 'transit… flattening of neighbourhoods') traps the sentence inside an inescapable vicious cycle of civic erasure.",
        markScheme: [
          {
            point: "Explains how parenthetical dashes interrupt the clause to insert a sardonic, critical aside undercutting developer claims.",
            keywords: ["parenthetical", "dashes", "aside", "interrupt", "sardonic", "undercut", "ironic", "critique"],
          },
          {
            point: "Analyses the semicolon fulcrum pivoting from concrete architectural contrast into a broader philosophical verdict.",
            keywords: ["semicolon", "fulcrum", "hinge", "pivot", "balance", "verdict", "diagnosis"],
          },
          {
            point: "Identifies chiasmus (AB -> BA mirror inversion) reversing 'flatten neighbourhoods' and 'accelerate transit'.",
            keywords: ["chiasmus", "antimetabole", "mirror", "invers", "reverse", "abba", "symmetry"],
          },
          {
            point: "Links that syntactic loop directly to meaning — enacting a self-defeating, inescapable vicious cycle destroying community.",
            keywords: ["vicious", "cycle", "trap", "self-defeating", "erasure", "inescapable", "destructive", "loop"],
          },
        ],
        hints: [
          "Examine three key craft features in order: (1) `— … —` cutting through 'celebrate', (2) the `;` central fulcrum, and (3) the AB → BA word reversal at the end.",
          "Name the Greek term for AB → BA word inversion (starts with *c*) and explain how its circular shape mirrors a destructive cycle.",
        ],
        commonError:
          "Spotting repetition at the end without naming chiasmus or explaining how the syntactic loop enacts a self-perpetuating cycle of civic loss.",
      },
      {
        id: "lang-p1-reading-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "structural-shifts-focus",
        marks: 4,
        question:
          "Read how a four-section coastguard memoir opens and closes:\n\n*\"[Opening — Section 1] Gripping the helicopter frame on my first winter callout, I stared sickly down into churning black swells and prayed silently that the winch-cable would jam before my turn came.\n[Closing — Section 4] Ten winters later, leaning easily out from that identical hatch above an identical January gale, I felt steady purpose replace old dread the instant the harness clicked home.\"*\n\nExplain how the **structural relationship between opening and ending** charts the narrator's personal growth. *(4 marks)*",
        modelAnswer:
          "The writer encloses the memoir within a transformed cyclical frame that uses recurring setting to measure profound inner maturity. In Section 1, intense physical terror and desperate avoidance establish a baseline of rookie vulnerability above hostile ocean. Deliberately echoing the exact same 'hatch' and winter gale ten years later in Section 4 creates sharp structural symmetry, yet inverts every emotional cue: sickly gripping gives way to effortless leaning, and anxious prayer dissolves into calm vocational readiness.",
        markScheme: [
          {
            point: "Identifies a transformed cyclical / circular structure deliberately echoing opening imagery at the close.",
            keywords: ["cyclical", "circular", "frame", "symmetry", "echo", "revisit", "mirror"],
          },
          {
            point: "Establishes Section 1's baseline of rookie terror, physical nausea, and desperate urge to avoid the jump.",
            keywords: ["baseline", "rookie", "terror", "avoidance", "vulnerab", "nausea", "dread", "inexperienc"],
          },
          {
            point: "Explains how keeping external danger identical ('identical hatch', 'identical gale') isolates internal psychological transformation.",
            keywords: ["identical", "external", "internal", "isolat", "measure", "contrast", "unchanged"],
          },
          {
            point: "Analyses the inverted posture and tone in Section 4 — replacing white-knuckled fear with calm mastery and vocational purpose.",
            keywords: ["invert", "inversion", "mastery", "maturity", "calm", "vocation", "composure", "growth"],
          },
        ],
        hints: [
          "Notice that the outer peril stays *identical* (same hatch, same winter storm), while the narrator's posture and inner thoughts flip completely.",
          "Name the structural framing concept linking Section 1 and Section 4 and contrast both physical postures ('gripping' vs 'leaning easily').",
        ],
        commonError:
          "Simply stating 'he was scared at the start and brave at the end' without naming a transformed cyclical frame or analysing how identical setting isolates internal change.",
      },
      {
        id: "lang-p1-reading-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "structural-shifts-focus",
        marks: 4,
        question:
          "Read this condensed two-section alpine expedition diary:\n\n*\"[Section 1] Snow sealed the sky without a sound; pinned shoulder-deep in solid drift, I counted sixty slow heartbeats inside a fist-sized pocket of dark air.\n[Section 2] Six hours earlier at base camp we had laughed over tin mugs of sweet coffee beneath flawless blue sun — yet even as we joked, the sun-warmed cornices high above the ridge had already begun to crack.\"*\n\nAnalyse how the writer manipulates **chronology and narrative sequence** across these two sections to control tension and irony. *(4 marks)*",
        modelAnswer:
          "The writer fractures linear chronology to maximise claustrophobic immersion and tragic foreknowledge. Opening in medias res plunges the reader immediately into suffocating burial with zero preamble, trapping us inside the narrator's counted heartbeats. Section 2 then ruptures time backward via analepsis to sunny base-camp banter, engineering stark tonal juxtaposition between carefree camaraderie and imminent catastrophe. Finally, the ominous closing flash of unseen cracking snow embeds dramatic irony and retrospective foreshadowing, tainting earlier laughter with inevitable doom.",
        markScheme: [
          {
            point: "Identifies the in medias res opening plunging the reader directly into peak avalanche crisis without exposition.",
            keywords: ["in medias res", "plunge", "immediate", "preamble", "claustrophob", "crisis", "burial"],
          },
          {
            point: "Identifies the chronological shift backward via analepsis (flashback) to six hours earlier.",
            keywords: ["analepsis", "flashback", "chronolog", "rupture", "backward", "nonlinear", "fracture"],
          },
          {
            point: "Explains the jarring structural juxtaposition contrasting bright, laughing camaraderie against silent suffocation.",
            keywords: ["juxtapos", "contrast", "camaraderie", "carefree", "banter", "laughter", "stark"],
          },
          {
            point: "Analyses the closing proleptic / ironic foreshadowing ('already begun to crack') charging happy banter with ominous inevitability.",
            keywords: ["irony", "foreshadow", "prolep", "ominous", "inevitab", "doom", "foreknowledge", "tragic"],
          },
        ],
        hints: [
          "Spot all three chronological techniques working together: (1) starting mid-crisis (`in medias res`), (2) stepping six hours back (`analepsis`), and (3) closing with ominous hindsight (`foreshadowing` / dramatic irony).",
          "Ask *what would be lost* if the writer told the coffee scene first in strict chronological order.",
        ],
        commonError:
          "Writing 'the flashback makes the reader want to read on' instead of explaining how starting in medias res overlays the sunny base-camp scene with grim dramatic irony.",
      },
      {
        id: "lang-p1-reading-p4-q09",
        kind: "written",
        difficulty: "core",
        guideRef: "evaluating-writers-viewpoint",
        marks: 5,
        question:
          "Read this journalism column on luxury wellness gadgets:\n\n*\"For the modest sum of two thousand pounds, the 'smart-wellness sleep pod' vows to cure exhausted citizens of screen addiction by beaming thirty-seven biometric graphs straight to their smartphones at breakfast; one cannot help suspecting that an ordinary woollen blanket and an off-switch are not entirely obsolete.\"*\n\nEvaluate how the writer uses **irony, lexical choice, and understatement** to mock consumer technology. *(5 marks)*",
        modelAnswer:
          "The journalist adopts a bitingly sardonic, satirical viewpoint to dismantle pretentious wellness marketing. Opening with dry verbal irony ('modest sum') collides immediately against 'two thousand pounds', while scare quotes quarantine `'smart-wellness sleep pod'` as hollow corporate jargon. Exposing the absurd paradox of curing 'screen addiction' with 'thirty-seven biometric graphs' on a phone weaponises comic hyperbole to prove the product perpetuates the very ailment it claims to heal. Pivoting across a poised semicolon, the closing litotes ('not entirely obsolete') elevates humble domestic common sense with urbane understatement, inviting shared amused scepticism from the reader.",
        markScheme: [
          {
            point: "Defines tone accurately as sardonic, satirical, or wryly mocking toward tech consumerism.",
            keywords: ["sardonic", "satir", "mock", "wry", "ironic", "acerbic", "sceptic"],
          },
          {
            point: "Unpacks verbal irony in 'modest sum' juxtaposed against the extravagant two-thousand-pound price tag.",
            keywords: ["verbal irony", "extravagan", "price", "absurd", "juxtapos", "exorbitant", "overpriced"],
          },
          {
            point: "Analyses scare quotes mocking corporate marketing jargon and exposes the central contradiction of fighting screens with more phone data.",
            keywords: ["scare quotes", "jargon", "paradox", "contradict", "hypocri", "perpetuat", "ailment"],
          },
          {
            point: "Identifies the semicolon pivot and closing litotes / double-negative understatement ('not entirely obsolete').",
            keywords: ["litotes", "understate", "semicolon", "negat", "urbane", "restraint", "pivot"],
          },
          {
            point: "Evaluates reader alignment — siding the reader with practical domestic simplicity against gimmicky excess.",
            keywords: ["align", "common sense", "simplicity", "practical", "gimmick", "complicit", "shared"],
          },
        ],
        hints: [
          "Hunt for four comic weapons packed into one sentence: ironic understatement ('modest sum'), scare quotes, the self-defeating phone paradox, and double-negative **litotes** at the close.",
          "Explain how the closing semicolon swings the reader onto the side of ordinary common sense.",
        ],
        commonError:
          "Missing the dry irony in 'modest sum' or 'not entirely obsolete' and taking the journalist's urbane tone as sincere endorsement or furious shouting.",
      },
      {
        id: "lang-p1-reading-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "evaluating-writers-viewpoint",
        marks: 6,
        question:
          "Read this condensed three-section urban nature essay:\n\n*\"[Section 1] For ten commuting years I dismissed the derelict canal behind the brickworks as a rust-choked ditch of sunken supermarket trolleys and aerosol scars.\n[Section 2] One frosted Tuesday, however, I froze beside the towpath lock: a grey heron stood motionless as pewter amid cracked concrete, spearing silver fry while wild purple buddleia burst through the mortar.\n[Section 3] Walking on toward the station, I carried a quiet, trespassing humility — ashamed of how casually I had written off a corridor where stubborn wildness kept house beside our neglect.\"*\n\nEvaluate how the writer uses **language, structure, and tonal shift** across the whole text to convey a changing perspective on the urban landscape. *(6 marks)*",
        modelAnswer:
          "Across the essay, the writer charts a transformative arc from cynical metropolitan dismissal to humbled, reverent wonder. In Section 1, harsh industrial imagery ('rust-choked ditch' and 'aerosol scars') encodes a contemptuous, wounded view of urban decay, showing ten years of blinkered habit. Structurally, Section 2 executes a sharp tonal pivot signalled by 'however' and a colon reveal: zooming tightly onto the sculptural simile 'motionless as pewter' and the vigorous dynamic verb 'burst' reveals defiant natural beauty thriving right inside concrete ruin. By Section 3, this epiphany triggers retrospective self-critique: the striking metaphor 'trespassing humility' — underscored by an em-dash confession of shame — reframes the city dweller as an oblivious intruder, while domestic personification ('kept house') gently indicts collective human neglect ('our neglect') to align the reader in ecological respect.",
        markScheme: [
          {
            point: "Establishes a clear whole-text thesis mapping the perspective arc from cynical dismissal to humbled, reverent reappraisal.",
            keywords: ["arc", "cynical", "dismiss", "humbled", "reveren", "reapprais", "transform", "epiphan"],
          },
          {
            point: "Analyses Section 1's bleak, wounded urban imagery ('rust-choked', 'aerosol scars') conveying habitual contempt.",
            keywords: ["decay", "wounded", "contempt", "habitual", "blinkered", "blight", "industrial"],
          },
          {
            point: "Pinpoints Section 2's structural pivot ('however' + colon reveal) halting commuter haste with sudden micro-zoom.",
            keywords: ["pivot", "colon", "reveal", "micro-zoom", "zoom", "halt", "arrest", "hinge"],
          },
          {
            point: "Unpacks Section 2's natural vitality via the metallic simile ('pewter') and energetic dynamic verb ('burst') defying concrete.",
            keywords: ["simile", "sculptural", "dynamic verb", "defian", "vitality", "resilien", "thriving"],
          },
          {
            point: "Analyses Section 3's retrospective self-critique, em-dash candour, and the humbling metaphor ('trespassing humility').",
            keywords: ["retrospect", "self-critique", "dash", "intruder", "humility", "shame", "metaphor"],
          },
          {
            point: "Evaluates closing domestic personification ('kept house') and inclusive pronoun ('our neglect') aligning the reader in ecological respect.",
            keywords: ["personif", "domestic", "inclusive", "pronoun", "align", "ecological", "indict", "collective"],
          },
        ],
        hints: [
          "Follow a 3-stage PETAL plan covering Section 1 (cynical baseline), Section 2 (colon pivot & wildlife micro-zoom), and Section 3 (retrospective self-critique).",
          "Zoom onto both 'burst' and the striking closing phrases 'trespassing humility' and 'kept house beside our neglect'.",
          "Note how the inclusive pronoun 'our' gently implicates the reader alongside the narrator.",
        ],
        commonError:
          "Treating the essay as a static nature description without tracking the Section 2 pivot or analysing how inclusive 'our neglect' implicates the reader.",
      },
    ],
  },
];
