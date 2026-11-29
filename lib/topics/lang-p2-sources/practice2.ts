import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "lang-p2-sources-p3",
    title: "Written Paper 3",
    questions: [
      {
        id: "lang-p2-sources-p3-q01",
        kind: "written",
        difficulty: "warmup",
        marks: 3,
        guideRef: "decoding-multi-source-pack",
        strategy: "Use GAP-R contextual blurb to explain figurative framing",
        question:
          "Read the contextual blurb and opening line of **Source B** below. Explain how the writer's **GAP-R** context shapes their language choices. [3 marks]\n\n> **Source B:** *Fundraising circular sent to corporate sustainability sponsors by the Chief Executive of the National Peatland Rescue Coalition (2024).*\n> *'Every hectare of drained moorland we abandon is not idle mud; it is a ticking carbon vault leaking centuries of stored climate security.'*",
        modelAnswer:
          "Writing as a charity chief executive soliciting financial sponsorship from corporate backers, the writer pursues urgent persuasive advocacy. She deploys antithesis ('not idle mud; it is') to dismantle dismissive apathy and reframes bogland through an explosive financial-security metaphor ('ticking carbon vault'), converting routine conservation into an unignorable emergency that corporate donors feel duty-bound to fund.",
        markScheme: [
          {
            point: "Identifies the writer's persuasive fundraising agenda and corporate audience from the contextual header.",
            keywords: ["sponsorship", "fundrais", "advocacy", "persuad", "donors", "vested", "agenda"],
          },
          {
            point: "Recognises the balanced antithesis rejecting apathy ('not idle mud; it is...').",
            keywords: ["antithes", "contrast", "dismantl", "reject", "balanced"],
          },
          {
            point: "Unpacks the explosive or financial metaphor ('ticking carbon vault') creating moral urgency to compel funding.",
            keywords: ["metaphor", "urgency", "emergency", "explosive", "compel", "duty-bound", "threat"],
          },
        ],
        commonError: "Paraphrasing what peatlands do without linking the Chief Executive's fundraising purpose and sponsor audience to antithesis and metaphor.",
        hints: [
          "Check the contextual blurb first: who is writing, who holds the purse strings, and what action does the writer need?",
          "Look at the balanced 'not X; it is Y' structure (antithesis) and the urgent connotations of 'ticking' and 'vault'.",
        ],
      },
      {
        id: "lang-p2-sources-p3-q02",
        kind: "written",
        difficulty: "core",
        marks: 3,
        guideRef: "synthesising-evidence-across-texts",
        strategy: "Synthesise shared urban friction across contrasting eras",
        question:
          "Using **Source A** and **Source D** below, synthesise what both writers imply about supplying fresh food to dense cities. [3 marks]\n\n> **Source A (1894 Covent Garden porter's diary):** *'By four a.m. dray-horses stood locked nose to tailgate down Long Acre, steam rising off bruised turnip sacks while costermongers shouted hoarse over jammed wheels.'*\n> **Source D (2024 Urban Logistics Report):** *'Switching last-mile wholesale groceries from diesel vans to overnight electric cargo-bikes cut inner-ring delivery delays by 38% and halved street-level exhaust particulates.'*",
        modelAnswer:
          "Across 130 years, both texts expose persistent street congestion as the central bottleneck in urban food distribution. However, whereas Source A depicts chaotic pre-dawn gridlock damaging perishable produce ('bruised turnip') through visceral eyewitness stress, Source D presents streamlined nocturnal innovation cutting transit delays ('by 38%') and pollution via clinical metrics.",
        markScheme: [
          {
            point: "Establishes the shared conceptual umbrella across eras: urban street congestion obstructing city food supply.",
            keywords: ["congestion", "bottleneck", "gridlock", "persistent", "both texts", "across"],
          },
          {
            point: "Infers Source A's chaotic, physically damaging pre-dawn friction ('bruised' produce / shouting drivers).",
            keywords: ["chaotic", "perishable", "visceral", "eyewitness", "frustrat", "spoil"],
          },
          {
            point: "Contrasts Source D's modern technological efficiency reducing delays and emissions through empirical proof.",
            keywords: ["whereas", "conversely", "streamlin", "efficiency", "innovation", "empirical", "metrics", "pollution"],
          },
        ],
        commonError: "Summarising horse-carts in paragraph 1 and cargo-bikes in paragraph 2 without establishing their shared conceptual link around urban congestion.",
        hints: [
          "Ask what common operational headache links 1894 Long Acre and 2024 inner-ring roads.",
          "Fuse both texts under one umbrella point, then contrast Victorian gridlock against modern efficiency.",
        ],
      },
      {
        id: "lang-p2-sources-p3-q03",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "comparing-writers-perspectives",
        strategy: "Contrast elegiac nostalgia against buoyant corporate triumphalism",
        question:
          "Compare how the writers of **Source B** and **Source E** convey their contrasting perspectives on replacing an estuary passenger ferry with a six-lane toll bridge. [4 marks]\n\n> **Source B (Retired ferry skipper's memoir):** *'For forty winters our deckhand knew every commuter's thermos and every shoal by instinct; concrete pylons will carry cars faster, yet drown the salt-wind hush that stitched two parishes together.'*\n> **Source E (Infrastructure consortium press release):** *'The sleek six-lane crossing unleashes frictionless regional growth, slashing peak estuary commutes by nineteen minutes while liberating freight hauliers from tidal delays.'*",
        modelAnswer:
          "Whereas Source B's retired skipper writes with elegiac, rueful nostalgia mourning eroded communal intimacy, Source E's consortium adopts buoyant, evangelical triumphalism to sell rapid commerce. Source B uses tender domestic detail ('commuter's thermos') and the tragic verb 'drown' to frame speed as civic loss; conversely, Source E stacks aggressive efficiency verbs ('unleashes', 'slashing', 'liberating') alongside a precise time metric ('nineteen minutes') to persuade business stakeholders that tradition is merely an obstacle.",
        markScheme: [
          {
            point: "Identifies Source B's elegiac/rueful nostalgic perspective mourning lost community bonds.",
            keywords: ["elegiac", "nostalg", "rueful", "wistful", "mourn", "commun", "intimacy"],
          },
          {
            point: "Unpacks Source B's humanising detail or destructive metaphor ('drown' / 'stitched') showing cultural loss.",
            keywords: ["metaphor", "domestic", "tragic", "erod", "loss", "civic", "bond"],
          },
          {
            point: "Contrasts Source E's buoyant/celebratory/evangelical commercial stance via a clear comparative hinge.",
            keywords: ["whereas", "conversely", "contrast", "buoyant", "celebrat", "evangelical", "triumphal", "commercial"],
          },
          {
            point: "Analyses Source E's dynamic efficiency verbs ('unleashes'/'slashing'/'liberating') or time metric tied to corporate vested interest.",
            keywords: ["verbs", "metric", "efficiency", "stakeholder", "business", "vested", "obstacle"],
          },
        ],
        commonError: "Calling Source B 'sad' and Source E 'happy about the bridge' instead of naming elegiac nostalgia, buoyant commercial triumphalism, and opposing vested interests.",
        hints: [
          "Upgrade crude labels: contrast Source B's mournful tone against Source E's sleek promotional tone.",
          "Zoom into 'drown' and 'stitched' in Source B versus 'unleashes', 'slashing', and 'liberating' in Source E.",
          "Explain how being a retired skipper versus an infrastructure consortium drives their opposite slants.",
        ],
      },
      {
        id: "lang-p2-sources-p3-q04",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "comparing-rhetorical-methods",
        strategy: "Contrast hypophora and concrete pathos against quantitative logos and passive voice",
        question:
          "Compare the rhetorical methods used in **Source A** and **Source C** to debate closing rural GP surgeries. [4 marks]\n\n> **Source A (Village doctor's open letter):** *'Can a frail pensioner with emphysema really board two winter buses just to collect a ten-minute inhaler check? Never — closing branch clinics trades elderly dignity for balance-sheet tidiness.'*\n> **Source C (Regional health-board briefing):** *'Consolidating under-utilised satellite dispensaries into central hubs is projected to yield £3.4 million in annual estate savings while standardising diagnostic throughput.'*",
        modelAnswer:
          "While both texts address rural clinic reorganisation, Source A mobilises confrontational pathos and hypophora whereas Source C relies on detached bureaucratic logos. Source A asks and instantly demolishes a pointed question ('Never —'), pairing vulnerable patient imagery ('frail pensioner') with biting antithesis to stir moral indignation. Diametrically opposed in register, Source C hides human casualties inside passive syntax ('is projected') and corporate jargon ('diagnostic throughput'), foregrounding fiscal savings ('£3.4 million') to compel rational administrative consent.",
        markScheme: [
          {
            point: "Identifies Source A's hypophora (question immediately answered by 'Never') controlling the logical dialectic.",
            keywords: ["hypophora", "answers", "demolish", "confrontational", "dialectic", "question"],
          },
          {
            point: "Analyses Source A's humanising pathos ('frail pensioner') or antithesis exposing moral neglect.",
            keywords: ["pathos", "vulnerable", "indignation", "antithes", "dignity", "moral"],
          },
          {
            point: "Contrasts Source C's clinical/bureaucratic jargon or passive construction insulating officials from emotional culpability.",
            keywords: ["passive", "jargon", "bureaucratic", "clinical", "detached", "conversely", "opposed", "whereas"],
          },
          {
            point: "Explains how Source C's fiscal metric ('£3.4 million') appeals to rational logos aligned with administrative budgets.",
            keywords: ["logos", "fiscal", "rational", "budget", "financial", "administrative", "consent"],
          },
        ],
        commonError: "Spotting 'a rhetorical question' in Source A without recognising the immediate answer (hypophora) or contrasting it against Source C's passive fiscal logos.",
        hints: [
          "Notice that Source A's question does NOT hang unanswered — 'Never —' shuts it down immediately (what Greek device is that?).",
          "Contrast the vulnerable human figure in Source A with the bloodless phrase 'diagnostic throughput' and '£3.4 million' in Source C.",
        ],
      },
      {
        id: "lang-p2-sources-p3-q05",
        kind: "written",
        difficulty: "core",
        marks: 3,
        guideRef: "decoding-multi-source-pack",
        strategy: "Critique commercial framing and sampling bias in a visual factfile",
        question:
          "Read **Source E** below and explain **two ways** its presentation and framing steer the reader's judgement. [3 marks]\n\n> **Source E (Infographic published by QuietSleep Triple-Glazing Ltd):**\n> **'URBAN NOISE EPIDEMIC! 84% of city residents suffer ruined rest every night — shield your bedroom with acoustic glass today!'**\n> *(Small footnote: poll of 35 homeowners telephoning our sales hotline for soundproofing quotes.)*",
        modelAnswer:
          "First, Source E manufactures panic through disease metaphor ('NOISE EPIDEMIC!') and a commanding imperative ('shield'), framing household glazing as urgent medical protection. Second, the prominent percentage ('84%') creates pseudo-scientific authority (logos) while concealing severe sampling bias in the tiny footnote: 35 self-selected callers seeking soundproofing quotes already experience noise, directly serving the glazing firm's commercial sales agenda.",
        markScheme: [
          {
            point: "Analyses the alarmist medical/defensive diction ('EPIDEMIC!' / imperative 'shield') manufacturing urgent fear.",
            keywords: ["alarm", "panic", "disease", "medical", "imperative", "metaphor", "fear", "urgent"],
          },
          {
            point: "Exposes the unrepresentative sampling bias hidden in the tiny footnote (only 35 self-selected sales callers).",
            keywords: ["bias", "self-selected", "unrepresentative", "tiny", "conceal", "mislead", "skew"],
          },
          {
            point: "Connects the visual prominence and quantitative framing explicitly to the company's commercial vested interest.",
            keywords: ["vested", "commercial", "profit", "agenda", "logos", "pseudo-scientific", "sell"],
          },
        ],
        commonError: "Accepting the 84% headline as reliable nationwide proof instead of exposing self-selected sample bias and commercial vested interest.",
        hints: [
          "Check WHO funded the infographic and WHO answered the poll of 35 people!",
          "Comment on BOTH the emotive alarmism ('EPIDEMIC!', 'shield') AND the misleading 84% statistic.",
        ],
      },
      {
        id: "lang-p2-sources-p3-q06",
        kind: "written",
        difficulty: "core",
        marks: 3,
        guideRef: "comparing-writers-perspectives",
        strategy: "Track a tonal pivot from wry cynicism to quiet reverence",
        question:
          "Explain how the writer's perspective and tone shift across **Source C** below. [3 marks]\n\n> **Source C (Lifestyle columnist volunteering at a heritage seed-library):** *'On Monday morning, sorting envelopes of wrinkled broad-bean pods beneath strip-lights felt like eccentric hoarding practised by people who knit their own yoghurt. Yet by Friday afternoon, holding an 1890s climbing pea saved by three generations of allotment keepers against blight, my breezy sarcasm gave way to hushed awe before living history.'*",
        modelAnswer:
          "At the outset, the columnist adopts wry, sardonic cynicism, deploying absurd comic exaggeration ('knit their own yoghurt') to dismiss seed savers as quirky cranks. However, a clear structural pivot at 'Yet by Friday' marks tactile conversion as intimate contact with an heirloom pea transforms flippant mockery into humbled, reverent wonder ('hushed awe').",
        markScheme: [
          {
            point: "Identifies the opening wry/sardonic/cynical dismissal reinforced by absurd comic imagery.",
            keywords: ["outset", "initially", "sardonic", "cynic", "wry", "dismiss", "mock", "flippant", "exaggerat"],
          },
          {
            point: "Pinpoints the mid-extract temporal/structural pivot ('Yet by Friday') triggered by hands-on heritage encounter.",
            keywords: ["pivot", "shift", "turn", "transform", "conversion", "tactile", "contrast"],
          },
          {
            point: "Evaluates the closing humbled, reverent admiration recognising enduring cultural stewardship.",
            keywords: ["reveren", "humbl", "wonder", "admiration", "heirloom", "stewardship", "respect"],
          },
        ],
        commonError: "Describing the writer statically as 'admiring the seed-library' while ignoring the opening sardonic mockery and mid-week turning point.",
        hints: [
          "Split the extract cleanly at 'Yet by Friday afternoon' — compare Monday's tone against Friday's tone.",
          "Name the exact opening attitude (sardonic/flippant cynicism) and exact closing attitude (humbled reverence).",
        ],
      },
      {
        id: "lang-p2-sources-p3-q07",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "synthesising-evidence-across-texts",
        strategy: "Synthesise three conflicting voices under conceptual buckets",
        question:
          "Using **Sources A, C, and D** below, synthesise the competing pressures facing British coastal villages. [4 marks]\n\n> **Source A (Fisherman's interview):** *'Half our harbour cottages sit dark from October to Easter while young boat-hands move twenty miles inland just to rent a flat.'*\n> **Source C (Village bakery owner):** *'Without July and August holidaymakers queuing for pasties, our ovens would go cold before November.'*\n> **Source D (Parish housing audit):** *'Short-term holiday lets now represent 41% of coastal parish stock, driving median rents to nine times local hospitality wages.'*",
        modelAnswer:
          "Across all three sources, seasonal tourism creates an acute socio-economic paradox for coastal communities. Sources A and D converge on acute local displacement, linking winter 'dark' cottages directly to structural unaffordability where holiday lets absorb '41%' of housing and price out young workers. Conversely, Source C supplies an urgent commercial counterweight, implying that curbing visitor footfall without alternative year-round trade risks collapsing surviving village enterprises ('ovens would go cold').",
        markScheme: [
          {
            point: "Establishes an overarching conceptual thesis identifying the economic paradox / tension of seasonal tourism.",
            keywords: ["paradox", "tension", "competing", "seasonal", "dilemma", "socio-economic", "across"],
          },
          {
            point: "Synthesises convergence between Source A and Source D showing local youth displacement and winter ghost towns.",
            keywords: ["converg", "displace", "price out", "unaffordab", "winter", "hollow", "41%"],
          },
          {
            point: "Integrates Source C as an economic counterweight demonstrating small-business survival depends on summer trade.",
            keywords: ["counterweight", "conversely", "however", "survival", "enterprise", "depend", "solvency", "trade"],
          },
          {
            point: "Draws an implicit synthesis linking housing loss to fragile seasonal wages without treating the three texts in isolated silos.",
            keywords: ["implicit", "structural", "year-round", "fragile", "both", "link", "weav"],
          },
        ],
        commonError: "Writing three disconnected single-source sentences ('Source A says… Source C says… Source D says…') without grouping A and D together against C's economic counterweight.",
        hints: [
          "Notice that Sources A and D point in the SAME direction (housing displacement), whereas Source C pulls in the opposite direction (summer economic survival).",
          "Open with an umbrella concept about seasonal tourism's double-edged paradox, then weave all three texts cleanly.",
        ],
      },
      {
        id: "lang-p2-sources-p3-q08",
        kind: "written",
        difficulty: "challenge",
        marks: 4,
        guideRef: "comparing-rhetorical-methods",
        strategy: "Contrast cool litotes and bathos against anaphoric tricolon and active blame",
        question:
          "Compare the methods used in **Source B** and **Source D** to criticise unreliable regional bus services. [4 marks]\n\n> **Source B (Broadsheet satirist):** *'Stranding shift-workers in freezing drizzle while three phantom buses vanish off a digital display board is scarcely the pinnacle of civic transport — though the shelter's glowing perfume advert does stay remarkably punctual.'*\n> **Source D (Commuter action leaflet):** *'Private operators slashed evening routes. Private operators hiked weekly passes. Private operators pocketed public subsidies while leaving our estates marooned.'*",
        modelAnswer:
          "Both writers attack bus neglect, yet Source B operates through cool intellectual mockery whereas Source D mounts furious populist indictment. Source B blends understated litotes ('scarcely the pinnacle') with sharp closing bathos — dropping onto a punctual 'perfume advert' to satirise misplaced priorities with wry poise. By contrast, Source D hammers insistent anaphora across an escalating tricolon ('Private operators…') paired with aggressive active verbs ('slashed', 'hiked', 'pocketed') to assign unequivocal corporate culpability and rally collective anger.",
        markScheme: [
          {
            point: "Identifies Source B's ironic understatement (litotes) mocking transport claims with dry restraint.",
            keywords: ["litotes", "understatement", "ironic", "mock", "dry", "restraint", "poise"],
          },
          {
            point: "Analyses Source B's closing bathos (punctual perfume advert) exposing commercial absurdity.",
            keywords: ["bathos", "anticlimax", "satiris", "absurd", "misplaced", "priorities"],
          },
          {
            point: "Contrasts Source D's clause-initial anaphora and rhythmic tricolon building relentless momentum.",
            keywords: ["anaphora", "tricolon", "escalat", "momentum", "contrast", "whereas", "conversely"],
          },
          {
            point: "Unpacks Source D's concrete active indictment verbs ('slashed'/'hiked'/'pocketed') assigning direct blame to rally readers.",
            keywords: ["active", "culpability", "blame", "indictment", "anger", "populist", "rally"],
          },
        ],
        commonError: "Merely stating 'both texts complain about late buses' without naming litotes, bathos, anaphora, tricolon, and active corporate blame.",
        hints: [
          "Spot TWO contrasting satirical tools in Source B: negating understatement ('scarcely the pinnacle') + anticlimactic punchline ('perfume advert').",
          "Spot TWO escalating structural tools in Source D: repeated openings ('Private operators…') across three steps + hard active verbs.",
        ],
      },
      {
        id: "lang-p2-sources-p3-q09",
        kind: "written",
        difficulty: "challenge",
        marks: 5,
        guideRef: "high-tariff-comparative-paragraphs",
        strategy: "Construct a full five-stage WEAVE comparative paragraph",
        question:
          "Write one complete Grade-9 **WEAVE** comparative paragraph contrasting how **Source A** and **Source D** present ascending an alpine summit. [5 marks]\n\n> **Source A (1882 mountaineer's journal):** *'Every step kicked into wind-scoured granite humbled our lungs and stripped away lowland vanity until the ridge opened like an austere cathedral.'*\n> **Source D (2024 alpine cable-car brochure):** *'Glide effortlessly from valley espresso bar to 3,200-metre panoramic selfie decks in nine smooth minutes — peak majesty without the sweat!'*",
        modelAnswer:
          "Both texts focus on reaching high alpine summits, yet whereas Source A reveres strenuous ascent as spiritual purification, Source D commodifies altitude into frictionless consumer spectacle. Source A elevates hardship through a quasi-religious simile ('austere cathedral') and the moral verb 'humbled', suggesting mountain grandeur must be earned through physical sacrifice. Diametrically opposed in register, Source D deploys an airy imperative ('Glide effortlessly') and breezy bathos ('selfie decks', 'without the sweat') to strip away peril and flatter comfort-seeking tourists. Ultimately, this century-wide tonal split reflects positionality: Source A's Victorian climber records solitary inner awe, whereas Source D's commercial operator sells rapid, risk-free leisure to high-volume holidaymakers.",
        markScheme: [
          {
            point: "W — Opens with a woven comparative thesis naming the shared summit focus and sharp ideological/tonal split.",
            keywords: ["both texts", "whereas", "spiritual", "commodif", "spectacle", "purification", "frictionless"],
          },
          {
            point: "E — Zooms onto Source A's sacred simile ('cathedral') or humbling diction showing earned reverence.",
            keywords: ["simile", "religious", "sacred", "reveren", "sacrifice", "earned", "awe"],
          },
          {
            point: "A — Pivots mid-paragraph with a calibrated analytical hinge (beyond bare 'However').",
            keywords: ["diametrically", "conversely", "sharply opposed", "contrast", "register"],
          },
          {
            point: "V — Contrasts Source D's seductive imperative ('Glide') or bathetic consumer lexis ('selfie decks') targeting effortless leisure.",
            keywords: ["imperative", "bathos", "consumer", "effortless", "tourists", "leisure", "flatter"],
          },
          {
            point: "E — Closes with an Evaluative 'Why' Clincher linking divergence back to era, role, and commercial agenda.",
            keywords: ["ultimately", "positionality", "victorian", "commercial", "agenda", "operator", "century"],
          },
        ],
        commonError: "Omitting the final Evaluative 'Why' Clincher linking the 1882 mountaineer's private journal against the 2024 cable-car company's sales pitch.",
        hints: [
          "Follow all five WEAVE steps cleanly inside one unified paragraph: Woven Thesis → Source A Zoom → Analytical Hinge → Source D Zoom → Evaluative 'Why' Clincher.",
          "Contrast 'austere cathedral' / 'humbled' against 'Glide effortlessly' / 'selfie decks'.",
          "Finish by linking the 140-year split directly to private Victorian journal vs modern tourism brochure.",
        ],
      },
      {
        id: "lang-p2-sources-p3-q10",
        kind: "written",
        difficulty: "challenge",
        marks: 6,
        guideRef: "high-tariff-comparative-paragraphs",
        strategy: "Compare tone, method families, and structural endings across two sources",
        question:
          "Compare how the writers of **Source B** and **Source E** use language, perspective, and their closing lines to present attitudes toward time and craftsmanship. [6 marks]\n\n> **Source B (Retired clockmaker's memoir):** *'Beneath my loupe, brass escapements beat like patient hearts crafted to outlive their makers; my grandson's wrist buzzes with disposable alerts every forty seconds. Tonight I wound the hall grandfather clock alone.'*\n> **Source E (Smartwatch chief executive's keynote):** *'Why wear passive Victorian gears when intelligent biometric telemetry optimises your pulse, sleep cycles, and inbox velocity simultaneously? Upgrade your wrist — upgrade your life!'*",
        modelAnswer:
          "Both writers frame wristwear as a mirror of modern life, yet whereas Source B adopts an elegiac, quietly poignant perspective mourning enduring craftsmanship, Source E delivers evangelical, relentless commercial hype. Source B animates mechanical artistry via an organic simile ('patient hearts'), juxtaposing permanence against the dismissive adjective 'disposable' to lament shallow acceleration. Conversely, Source E wields a dismissive rhetorical question ('Why wear…?') to ridicule heritage horology as 'passive Victorian gears', stacking clinical tech jargon ('biometric telemetry') to equate optimisation with human progress. Their contrasting structural endings crystallise this clash: Source B closes on a hushed, solitary past-tense declarative ('wound… alone') conveying quiet cultural isolation, whereas Source E snaps shut on an parallel imperative slogan ('Upgrade… upgrade') demanding instant consumer spending. Ultimately, their divergence stems from opposing agendas: a retired artisan safeguarding memory versus an executive pitching perpetual product turnover.",
        markScheme: [
          {
            point: "Establishes a woven comparative thesis contrasting Source B's elegiac reverence for permanence against Source E's evangelical commercial optimisation.",
            keywords: ["elegiac", "poignant", "evangelical", "craftsmanship", "hype", "permanence", "commercial"],
          },
          {
            point: "Analyses Source B's organic simile ('patient hearts') or lexical contrast ('disposable') expressing mournful critique.",
            keywords: ["simile", "organic", "juxtapos", "lament", "acceleration", "shallow", "artistry"],
          },
          {
            point: "Pivots with a comparative hinge to Source E's rhetorical question/dismissal ('passive') and clinical tech lexis.",
            keywords: ["conversely", "whereas", "rhetorical question", "ridicul", "jargon", "clinical", "optimis"],
          },
          {
            point: "Contrasts Source B's quiet, solitary closing sentence evoking dignified cultural isolation.",
            keywords: ["closing", "ending", "solitary", "isolation", "declarative", "hushed"],
          },
          {
            point: "Contrasts Source E's punchy imperative closing slogan urging immediate consumer action.",
            keywords: ["imperative", "slogan", "consumer", "parallel", "antithet", "instant", "command"],
          },
          {
            point: "Concludes with a contextual 'Why' clincher tying both voices to artisan heritage versus corporate sales turnover.",
            keywords: ["ultimately", "agenda", "positionality", "artisan", "executive", "turnover", "pitch"],
          },
        ],
        commonError: "Analysing language in the opening sentences while completely ignoring the crucial structural contrast between the two closing lines.",
        hints: [
          "Cover THREE layers cleanly: (1) Contrasting perspectives + imagery/jargon, (2) Contrasting closing sentences ('wound… alone' vs 'Upgrade… upgrade!'), and (3) Contextual 'Why' clincher.",
          "Zoom onto 'patient hearts' vs 'biometric telemetry', and note Source E's dismissive question + commanding imperative ending.",
          "Link the final contrast directly to retired artisan vs smartwatch CEO selling upgrades.",
        ],
      },
    ],
  },
  {
    id: "lang-p2-sources-p4",
    title: "Written Paper 4",
    questions: [
      {
        id: "lang-p2-sources-p4-q01",
        kind: "written",
        difficulty: "warmup",
        marks: 3,
        guideRef: "decoding-multi-source-pack",
        strategy: "Separate an embedded interviewee quote from the journalist's framing",
        question:
          "Read **Source C** below. Explain how the journalist's **overall framing** differs from the quoted hotel manager's viewpoint. [3 marks]\n\n> **Source C (Environmental news feature on city rooftop honeybee hives):** *'Luxury hotel director Marcus Vance hailed his twelve rooftop hives as \"a golden sustainability triumph for urban wildlife\". Yet entomologists tracking city parks found surging honeybee colonies stripped scarce pollen from native bumblebees, turning glossy corporate roofs into ecological crowding zones.'*",
        modelAnswer:
          "The hotel director's embedded quotation ('golden sustainability triumph') reflects self-congratulatory commercial optimism driven by green-branding prestige. However, the journalist deliberately undercuts Vance's claim via the adversative pivot 'Yet' and accredited scientific findings ('entomologists tracking'), reframing corporate hives critically as misguided ecological disruption ('crowding zones') rather than genuine wildlife conservation.",
        markScheme: [
          {
            point: "Identifies the hotel director's embedded quotation as proud, self-serving corporate PR / green-branding.",
            keywords: ["embedded", "self-congratulat", "branding", "prestige", "commercial", "optimism", "pr"],
          },
          {
            point: "Pinpoints the journalist's adversative pivot ('Yet') introducing specialist scientific rebuttal.",
            keywords: ["pivot", "undercut", "rebut", "scientific", "adversative", "counter", "contrast"],
          },
          {
            point: "Explains the journalist's overarching critical stance exposing ecological harm masked as 'glossy' corporate virtue.",
            keywords: ["critical", "misguided", "disruption", "harm", "framing", "sceptic", "expose"],
          },
        ],
        commonError: "Attributing 'golden sustainability triumph' to the journalist instead of distinguishing the embedded interviewee from the article's sceptical rebuttal.",
        hints: [
          "Separate who said 'golden sustainability triumph' (Marcus Vance) from what the reporter writes straight after 'Yet'.",
          "Notice the wry adjective 'glossy' near the end — what does that reveal about the journalist's real stance?",
        ],
      },
      {
        id: "lang-p2-sources-p4-q02",
        kind: "written",
        difficulty: "core",
        marks: 3,
        guideRef: "synthesising-evidence-across-texts",
        strategy: "Synthesise recurring workplace exhaustion from rapid communication across eras",
        question:
          "Using **Source A** and **Source D** below, synthesise what both texts imply about rapid workplace communication technology. [3 marks]\n\n> **Source A (1879 railway telegraph clerk's memoir):** *'Ten hours tapping urgent brass keys left our wrists seized with telegrapher's cramp while brass sounders clattered relentless dispatches through supper.'*\n> **Source D (2024 Digital Wellbeing Study):** *'Knowledge workers interrupted by instant chat notifications every six minutes reported heightened cognitive fatigue and struggled to switch off after office hours.'*",
        modelAnswer:
          "Across nearly 150 years, both texts expose how accelerated communication erodes worker rest and blurs workplace boundaries. However, whereas Source A foregrounds acute physical strain ('wrists seized') imposed by Victorian mechanical telegraphy, Source D highlights relentless psychological exhaustion ('cognitive fatigue') triggered by continuous digital alerts intruding beyond contracted hours.",
        markScheme: [
          {
            point: "Identifies the shared cross-era umbrella insight: instant communication technologies invade rest and strain workers.",
            keywords: ["both texts", "erod", "boundaries", "rest", "strain", "accelerat", "across"],
          },
          {
            point: "Infers Source A's embodied physical toll caused by nineteenth-century mechanical wire labour.",
            keywords: ["physical", "bodily", "mechanical", "victorian", "cramp", "repetitive"],
          },
          {
            point: "Contrasts Source D's modern psychological/mental exhaustion and pervasive after-hours digital intrusion.",
            keywords: ["whereas", "conversely", "psychological", "mental", "exhaustion", "intrusion", "digital"],
          },
        ],
        commonError: "Paraphrasing cramping wrists and six-minute notifications separately without naming their shared erosion of rest and workplace boundaries.",
        hints: [
          "What deeper toll do 'clattered relentless dispatches through supper' (1879) and 'struggled to switch off' (2024) share?",
          "Contrast the nature of the toll: physical strain in 1879 versus mental fatigue in 2024.",
        ],
      },
      {
        id: "lang-p2-sources-p4-q03",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "comparing-writers-perspectives",
        strategy: "Contrast reverent seasonal craft against clinical agritech efficiency",
        question:
          "Compare how the writers of **Source B** and **Source E** convey their contrasting viewpoints on harvesting orchards. [4 marks]\n\n> **Source B (Retired Kent orchardist's letter):** *'Picking Russet apples by hand takes a cupping palm that senses ripeness before the stem yields; autumn mornings smelled of woodsmoke, dew, and unhurried craft.'*\n> **Source E (Agritech robotics investor deck):** *'Autonomous suction-arm harvesters operate twenty-four hours continuously, cutting seasonal labour expenditure by 52% while eliminating bruising variance across commercial acreage.'*",
        modelAnswer:
          "Whereas Source B's retired grower writes with tender, wistful reverence for tactile seasonal craft, Source E's investor pitch adopts clinical, pragmatic detachment geared toward maximising profit. Source B appeals to intimate sensory memory ('cupping palm', 'woodsmoke') to portray fruit-picking as a gentle partnership with nature; diametrically opposed in tone, Source E deploys sterile mechanical terminology ('suction-arm', 'bruising variance') and fiscal percentages ('52%') to recast human pickers as costly inefficiency for financial backers.",
        markScheme: [
          {
            point: "Pinpoints Source B's wistful/reverent/nostalgic perspective valuing tactile human skill.",
            keywords: ["wistful", "reveren", "nostalg", "tactile", "tender", "craft", "elegiac"],
          },
          {
            point: "Unpacks Source B's gentle sensory imagery ('cupping palm' / 'woodsmoke') showing harmonious nature craft.",
            keywords: ["sensory", "intimate", "gentle", "partnership", "harmony", "imagery"],
          },
          {
            point: "Contrasts Source E's clinical/pragmatic/commercial voice via a calibrated comparative hinge.",
            keywords: ["whereas", "opposed", "conversely", "clinical", "pragmatic", "detached", "commercial", "profit"],
          },
          {
            point: "Analyses Source E's mechanical jargon ('bruising variance') or cost metric ('52%') aimed at financial investors.",
            keywords: ["jargon", "mechanical", "metric", "fiscal", "investors", "backers", "inefficiency"],
          },
        ],
        commonError: "Labelling Source B 'positive about apples' and Source E 'positive about robots' instead of contrasting reverent tactile craft against clinical profit-driven detachment.",
        hints: [
          "Compare *who* each text addresses (general readers mourning heritage vs investors chasing cost cuts).",
          "Zoom into 'cupping palm' and 'woodsmoke' versus 'suction-arm' and '52%'.",
        ],
      },
      {
        id: "lang-p2-sources-p4-q04",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "comparing-rhetorical-methods",
        strategy: "Contrast inclusive pronouns and sensory metaphor against concession-rebuttal and compressed ratios",
        question:
          "Compare the persuasive methods used in **Source A** and **Source C** to argue for 20 mph residential street limits. [4 marks]\n\n> **Source A (Parent campaigner's editorial):** *'Every school morning we surrender our narrow terraces to roaring two-tonne steel predators skimming inches from pushchairs.'*\n> **Source C (Road-safety inspector's summary):** *'Granted, lowering estate limits adds roughly forty seconds to a three-mile drive; yet every 1 mph drop cuts pedestrian collisions by 6%, saving one child's life every fortnight nationwide.'*",
        modelAnswer:
          "Both writers champion 20 mph residential zones, yet Source A deploys emotive solidarity and predatory imagery whereas Source C persuades through fair-minded concession and stark statistical framing. Source A unites readers through inclusive pronouns ('we', 'our') and demonises speeding vehicles via zoomorphic metaphor ('steel predators') looming over pushchairs to ignite protective alarm. Echoing this urgency through rational logos, Source C disarms motorist resistance with a fair opening concession ('Granted… forty seconds') before pivoting via a compressed time ratio ('every fortnight') to make opposition feel indefensible.",
        markScheme: [
          {
            point: "Analyses Source A's inclusive collective pronouns ('we'/'our') building shared protective solidarity.",
            keywords: ["inclusive", "collective", "pronoun", "solidarity", "protective", "unites"],
          },
          {
            point: "Unpacks Source A's predatory/zoomorphic metaphor ('steel predators') heightening immediate danger to children.",
            keywords: ["metaphor", "predatory", "zoomorphic", "demonis", "alarm", "menace", "danger"],
          },
          {
            point: "Contrasts Source C's opening concession-and-rebuttal ('Granted… yet') establishing fair-minded ethos before countering.",
            keywords: ["concession", "rebuttal", "ethos", "fair-minded", "disarm", "whereas", "echoing", "conversely"],
          },
          {
            point: "Evaluates Source C's quantitative logos and compressed time ratio ('every fortnight') creating indisputable rational urgency.",
            keywords: ["logos", "ratio", "compressed", "statistical", "quantit", "rational", "urgency"],
          },
        ],
        commonError: "Assuming both texts disagree simply because it is a comparison question, rather than tracing shared policy advocacy delivered via contrasting method families.",
        hints: [
          "Notice first that BOTH writers support 20 mph limits — so use a convergent-with-divergence thesis!",
          "Compare Source A's 'we/our' + 'steel predators' against Source C's 'Granted… yet' + 'every fortnight'.",
        ],
      },
      {
        id: "lang-p2-sources-p4-q05",
        kind: "written",
        difficulty: "core",
        marks: 3,
        guideRef: "decoding-multi-source-pack",
        strategy: "Unpack agentless passive voice and euphemism via GAP-R agenda",
        question:
          "Read the contextual header and press notice from **Source D** below. Explain how the writer's **GAP-R** agenda shapes the syntax and vocabulary. [3 marks]\n\n> **Source D:** *Public statement issued by a regional power-grid director after storm damage left 12,000 rural homes without electricity for seventy-two hours (2024).*\n> *'Localised distribution interruptions were regrettably sustained across upland feeders during adverse meteorological conditions.'*",
        modelAnswer:
          "Writing as an embattled utility director answering angry rural customers and regulators, the writer aims to minimise legal liability and public backlash. He deploys agentless passive syntax ('were regrettably sustained') to erase corporate responsibility for fragile lines, while masking a freezing three-day blackout behind sterile bureaucratic euphemism ('distribution interruptions', 'meteorological conditions') to deflect blame onto the weather.",
        markScheme: [
          {
            point: "Links the institutional director's defensive PR agenda to avoiding public outrage or regulatory liability.",
            keywords: ["defensive", "liability", "backlash", "agenda", "reputation", "public relations", "protect"],
          },
          {
            point: "Identifies the agentless passive voice ('were… sustained') erasing corporate culpability.",
            keywords: ["passive", "agentless", "erases", "culpability", "blame", "deflect", "omits"],
          },
          {
            point: "Analyses sterile technical euphemism ('distribution interruptions'/'meteorological') sanitising a harsh three-day blackout.",
            keywords: ["euphemis", "jargon", "sterile", "sanitis", "bureaucratic", "mask", "soften"],
          },
        ],
        commonError: "Describing the notice as 'formal and polite' while missing how agentless passive syntax and technical euphemisms strategically evade corporate blame.",
        hints: [
          "Compare the harsh reality in the blurb (12,000 homes without power for 72 hours) with the smooth phrasing in the quote.",
          "Ask: *Who* failed to maintain the grid? Why does the grammar hide them?",
        ],
      },
      {
        id: "lang-p2-sources-p4-q06",
        kind: "written",
        difficulty: "core",
        marks: 3,
        guideRef: "comparing-writers-perspectives",
        strategy: "Track an internal tonal shift from irritated scepticism to peaceful conversion",
        question:
          "Explain how the writer's perspective shifts from the opening to the closing of **Source B** below. [3 marks]\n\n> **Source B (Commuter reviewing a phone-free 'silent reading café'):** *'Handing my handset into a wooden cubby at the till felt like submitting to boarding-school confiscation devised by smug bibliophiles. Ninety minutes later — rain tapping the bay glass, twenty strangers turning paper pages in companionable hush — I lingered over cold tea, genuinely reluctant to collect my buzzing leash.'*",
        modelAnswer:
          "Initially, the commuter writes with prickly, resentful cynicism, using mocking institutional imagery ('boarding-school confiscation') to resent phone-free rules as pretentious policing. After the temporal shift ('Ninety minutes later'), sensory calm dissolves irritation into serene, converted contentment, culminating in a sharp metaphorical reversal as the smartphone is rebranded as a restraining 'buzzing leash'.",
        markScheme: [
          {
            point: "Identifies the opening prickly/resentful/cynical dismissal mocking strict café rules.",
            keywords: ["initially", "resent", "cynic", "prickly", "sceptic", "mock", "irritat", "pretentious"],
          },
          {
            point: "Pinpoints the mid-text shift ('Ninety minutes later') into quiet, communal serenity.",
            keywords: ["shift", "pivot", "dissolv", "seren", "calm", "communal", "contentment", "convert"],
          },
          {
            point: "Analyses the closing metaphor ('buzzing leash') proving complete reversal as the phone now feels like captivity.",
            keywords: ["metaphor", "reversal", "captivity", "restrain", "trap", "reluctant", "bondage"],
          },
        ],
        commonError: "Claiming the writer disliked the café from reading only line 1, or missing the symbolic weight of calling the smartphone a 'buzzing leash' at the close.",
        hints: [
          "Track the two halves cleanly: checking in at the till versus ninety minutes later.",
          "Zoom onto the final two words ('buzzing leash') — what kind of creature wears a leash, and who is suddenly free?",
        ],
      },
      {
        id: "lang-p2-sources-p4-q07",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "synthesising-evidence-across-texts",
        strategy: "Synthesise three sources into conceptual historical and modern buckets",
        question:
          "Using **Sources A, B, and E** below, synthesise what the texts suggest about uncovering ('daylighting') buried city rivers. [4 marks]\n\n> **Source A (1876 borough surveyor's ledger):** *'Enclosing the mill-beck inside brick culverts yields four acres of dry factory yard free from seasonal overflow.'*\n> **Source B (Primary teacher's blog):** *'Since the concrete lid came off last spring, Year 5 classes sketch electric-blue kingfishers five minutes from the bus depot.'*\n> **Source E (Hydrological flood-modelling brief):** *'Re-naturalised meandering river channels slowed peak storm discharge by 27%, shielding downstream terraced estates.'*",
        modelAnswer:
          "Across all three extracts, attitudes toward urban waterways undergo a profound functional reversal from industrial erasure to multi-purpose civic restoration. Whereas Source A exposes Victorian utilitarianism burying streams beneath 'brick culverts' solely for dry industrial land, Sources B and E converge on the twin contemporary dividends of uncovering rivers: restoring accessible wildlife wonder for city pupils ('kingfishers') while delivering measurable flood resilience ('27%' surge reduction) that brick pipes failed to guarantee.",
        markScheme: [
          {
            point: "Establishes an umbrella conceptual arc: a generational reversal from industrial burial to civic restoration.",
            keywords: ["reversal", "restoration", "across", "generational", "industrial", "multi-purpose", "transformation"],
          },
          {
            point: "Infers Source A's nineteenth-century utilitarian priority treating rivers as inconvenient obstacles to factory profit.",
            keywords: ["utilitarian", "victorian", "obstacle", "erasure", "burial", "commercial", "whereas"],
          },
          {
            point: "Groups Sources B and E together showing converging contemporary gains in accessible nature/education.",
            keywords: ["converg", "wildlife", "wonder", "education", "accessible", "community", "nature"],
          },
          {
            point: "Integrates Source E's quantitative flood-defence resilience ('27%') proving natural channels outperform rigid culverts.",
            keywords: ["resilience", "flood", "measurable", "quantitative", "27%", "protection", "outperform"],
          },
        ],
        commonError: "Walking through Source A, then Source B, then Source E in separate single-text summaries instead of contrasting A's Victorian burial against B and E's paired modern benefits.",
        hints: [
          "Pair Sources B and E together (ecological joy + empirical flood protection) against Source A's 1876 industrial mindset.",
          "Embed crisp 2–3 word micro-quotes from all three sources inside a unified conceptual argument.",
        ],
      },
      {
        id: "lang-p2-sources-p4-q08",
        kind: "written",
        difficulty: "challenge",
        marks: 4,
        guideRef: "comparing-rhetorical-methods",
        strategy: "Contrast surveillance imagery and scare quotes against ethos concession and antithesis",
        question:
          "Compare how **Source C** and **Source E** use rhetorical methods to shape opinion on smart-home voice assistants. [4 marks]\n\n> **Source C (Consumer-privacy columnist):** *'Placing an always-listening \"helpful companion\" beside your bed installs a cheerful corporate wiretap inside your pyjama drawer.'*\n> **Source E (Smart-home founder's open letter):** *'Admittedly, early voice logs raised legitimate privacy questions; today, on-device encryption ensures assistants serve as private household aides, not eavesdropping billboards.'*",
        modelAnswer:
          "While both writers debate domestic audio privacy, Source C mobilises sinister espionage imagery to sow distrust whereas Source E deploys measured corporate reassurance to rebuild trust. Source C isolates marketing jargon in sceptical scare quotes ('helpful companion') before unmasking it via a jarring espionage metaphor ('corporate wiretap') invading intimate space ('pyjama drawer'). Conversely, Source E opens with an ethos-building concession ('Admittedly… legitimate') to seem candid before closing on crisp antithesis ('household aides, not eavesdropping') to banish privacy fears.",
        markScheme: [
          {
            point: "Analyses Source C's sceptical scare quotes ('helpful companion') mocking warm consumer branding.",
            keywords: ["scare quotes", "ironic", "mock", "sceptic", "branding", "sardonic"],
          },
          {
            point: "Unpacks Source C's espionage/surveillance metaphor ('wiretap') juxtaposed with domestic intimacy ('pyjama') provoking unease.",
            keywords: ["espionage", "surveillance", "metaphor", "intimate", "invasion", "distrust", "unease"],
          },
          {
            point: "Contrasts Source E's strategic opening concession ('Admittedly…') constructing candid, reasonable ethos.",
            keywords: ["concession", "ethos", "candid", "reassur", "conversely", "whereas", "reasonable"],
          },
          {
            point: "Identifies Source E's balanced closing antithesis ('aides, not eavesdropping') reframing the device as trustworthy utility.",
            keywords: ["antithes", "balanced", "refram", "trust", "utility", "banish", "contrast"],
          },
        ],
        commonError: "Calling Source C 'scary' and Source E 'defensive' without naming scare quotes, surveillance metaphor, concession-for-ethos, and closing antithesis.",
        hints: [
          "Look at TWO tools in Source C: punctuation mocking branding + a spying metaphor inside a private bedroom.",
          "Look at TWO logical tools in Source E: 'Admittedly…' (concession) + 'X, not Y' (antithesis).",
        ],
      },
      {
        id: "lang-p2-sources-p4-q09",
        kind: "written",
        difficulty: "challenge",
        marks: 5,
        guideRef: "high-tariff-comparative-paragraphs",
        strategy: "Craft a complete five-stage WEAVE comparative paragraph",
        question:
          "Write one complete Grade-9 **WEAVE** comparative paragraph contrasting how **Source A** and **Source D** portray radio frequencies. [5 marks]\n\n> **Source A (Amateur ham-radio columnist):** *'Tuning past midnight hiss to catch a crackling Morse greeting from Reykjavik turns invisible ether into an enchanted campfire spanning oceans.'*\n> **Source D (Telecoms regulator's auction memo):** *'Reallocating legacy narrowband spectrum to 6G commercial carriers is forecast to unlock £2.1 billion in sovereign auction receipts.'*",
        modelAnswer:
          "Both texts examine the invisible radio spectrum, yet whereas Source A romanticises airwaves as magical human fellowship, Source D reduces those same bands to monetisable state real estate. Source A weaves wondrous sensory metaphor ('enchanted campfire'), zooming on 'campfire' to connote intimate warmth and storytelling across vast isolation. Diametrically opposed in register, Source D replaces mystery with sterile financial jargon ('legacy narrowband') and a colossal fiscal forecast ('£2.1 billion') to frame reallocation as rational economic windfall. Ultimately, this stark tonal chasm stems from positionality: a passionate hobbyist writing for enthusiasts to celebrate borderless wonder versus a state regulator addressing treasury stakeholders to justify commercial auctions.",
        markScheme: [
          {
            point: "W — Opens with a woven comparative thesis uniting shared focus (radio spectrum) with opposing cultural vs financial slants.",
            keywords: ["both texts", "whereas", "romanticis", "monetis", "fellowship", "commodity", "estate"],
          },
          {
            point: "E — Unpacks Source A's warming metaphor ('campfire' / 'enchanted') evoking intimate global connection.",
            keywords: ["metaphor", "warmth", "intimate", "magic", "wonder", "connote", "fellowship"],
          },
          {
            point: "A — Uses an analytical comparative hinge signalling the abrupt shift in voice/register.",
            keywords: ["diametrically", "conversely", "sharply opposed", "register", "contrast"],
          },
          {
            point: "V — Contrasts Source D's clinical administrative jargon ('legacy') and huge monetary metric ('£2.1 billion') appealing to fiscal logos.",
            keywords: ["jargon", "fiscal", "monetary", "logos", "sterile", "windfall", "rational"],
          },
          {
            point: "E — Closes with an Evaluative 'Why' Clincher anchoring divergence in hobbyist community versus state auction mandate.",
            keywords: ["ultimately", "positionality", "hobbyist", "regulator", "stakeholder", "auction", "agenda"],
          },
        ],
        commonError: "Dropping both quotes into separate unlinked sentences without zooming onto 'campfire' connotations or anchoring the closing clincher in role and audience.",
        hints: [
          "Execute all 5 WEAVE beats inside a single cohesive paragraph: Woven Thesis → Source A Zoom → Analytical Hinge → Source D Zoom → Evaluative 'Why' Clincher.",
          "Zoom tightly into the warm connotations of 'campfire' versus the dismissive fiscal word 'legacy' and '£2.1 billion'.",
          "End by explaining *why* a midnight radio enthusiast and a telecoms auction regulator view the exact same airwaves oppositely.",
        ],
      },
      {
        id: "lang-p2-sources-p4-q10",
        kind: "written",
        difficulty: "challenge",
        marks: 6,
        guideRef: "high-tariff-comparative-paragraphs",
        strategy: "Compare perspectives, contrasting method families, and structural endings",
        question:
          "Compare how the writers of **Source B** and **Source E** use tone, rhetorical craft, and their closing lines to present the deep ocean floor. [6 marks]\n\n> **Source B (Submersible pilot's diary):** *'Four kilometres down, our titanium hull creaks inside ink-black pressure while bioluminescent jellies drift like lantern-lit ghosts across an unmapped cosmos. Down here, we are trespassers.'*\n> **Source E (Offshore fibre-optic engineering manual):** *'Armoured subsea trenches along abyssal plains safeguard 98% of intercontinental banking latency with minimal benthic disruption. Reliable global bandwidth depends upon disciplined seabed installation.'*",
        modelAnswer:
          "Both writers look straight onto the abyssal seabed, yet whereas Source B voices hushed, reverent humility before alien mystery, Source E adopts clinical, pragmatic authority treating the ocean floor as engineered infrastructure. Source B immerses readers through eerie sensory detail ('hull creaks') and an ethereal simile ('lantern-lit ghosts'), elevating abyssal life into sacred otherworldliness. Diametrically opposed in method, Source E strips away awe via sterile technical lexis ('benthic disruption') and sweeping empirical logos ('98%') to reassure corporate clients of uninterrupted finance. Their contrasting structural resolutions sharpen this divide: Source B snaps shut on a stark five-word declarative ('we are trespassers') casting humanity as intrusive outsiders, whereas Source E closes on a polished institutional maxim ('disciplined seabed installation') asserting calm human mastery. Ultimately, this divergence reflects opposing roles — an awe-struck explorer recording visceral vulnerability versus marine engineers pitching dependable telecoms control.",
        markScheme: [
          {
            point: "Opens with a woven comparative thesis contrasting Source B's reverent humility against Source E's pragmatic infrastructural authority.",
            keywords: ["reveren", "humility", "clinical", "pragmatic", "infrastructure", "mystery", "authority"],
          },
          {
            point: "Analyses Source B's sensory peril ('creaks') or ethereal simile ('lantern-lit ghosts') conjuring sacred awe.",
            keywords: ["simile", "ethereal", "sensory", "awe", "otherworld", "sacred", "eerie"],
          },
          {
            point: "Pivots with a sharp hinge to Source E's technical jargon ('benthic') and statistical logos ('98%') projecting cool competence.",
            keywords: ["diametrically", "conversely", "whereas", "jargon", "logos", "statistical", "sterile", "reassur"],
          },
          {
            point: "Unpacks Source B's clipped closing line ('trespassers') positioning humanity as humblingly out of place.",
            keywords: ["closing", "ending", "clipped", "intrusive", "outsider", "declarative", "stark"],
          },
          {
            point: "Contrasts Source E's composed closing maxim asserting confident technological mastery over the seabed.",
            keywords: ["maxim", "mastery", "control", "confident", "dependable", "institutional"],
          },
          {
            point: "Closes with a contextual 'Why' clincher tying both voices to lone deep-sea explorer versus commercial telecoms engineers.",
            keywords: ["ultimately", "positionality", "explorer", "engineer", "vulnerability", "commercial", "roles"],
          },
        ],
        commonError: "Describing marine creatures and fibre cables factually without comparing eerie poetic simile against technical logos, or failing to weigh their opposite closing lines.",
        hints: [
          "Build a complete high-tariff arc: (1) Contrasting perspectives, (2) Simile + sensory peril vs technical jargon + 98% logos, (3) Closing lines ('we are trespassers' vs 'disciplined seabed installation'), and (4) Positionality 'Why' clincher.",
          "Notice the sharp clash in who 'owns' the ocean floor in the final sentences of B and E!",
        ],
      },
    ],
  },
];
