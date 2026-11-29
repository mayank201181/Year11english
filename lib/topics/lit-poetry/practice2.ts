import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: Close AO2 Craft & Anthology Part 2 Comparisons
  // =========================================================================
  {
    id: "lit-poetry-p3",
    title: "Written Paper 3",
    questions: [
      {
        id: "lit-poetry-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "power-voice-identity-poems",
        marks: 2,
        question:
          "Read these lines from John Agard's ***Half-caste***:\n\n> *\"Excuse me / standing on one leg / I'm half-caste / Explain yuself / wha yu mean\"*\n\nAnalyse how Agard uses **satirical physical literalism** and **phonetic Caribbean Creole** to challenge prejudiced labelling. *(2 marks)*",
        modelAnswer:
          "Agard employs sharp satirical mockery by taking the derogatory prefix literally — picturing himself absurdly balanced on one leg to expose how nonsensical racist terminology is when applied to a whole person. Simultaneously, performing in unapologetic phonetic Caribbean Creole and blunt direct imperatives ('Explain yuself') asserts cultural pride while putting the prejudiced listener on trial.",
        markScheme: [
          {
            point: "Analyses the opening physical literalism / reductio ad absurdum mocking the illogical prefix 'half-' through ironic performance.",
            keywords: ["satir", "absurd", "mock", "literal", "ironic", "illogical", "nonsensical", "ridiculous"],
          },
          {
            point: "Analyses phonetic Caribbean Creole and confrontational imperative address reversing power onto the prejudiced listener.",
            keywords: ["creole", "phonetic", "imperative", "confront", "pride", "power", "trial", "revers"],
          },
        ],
        hints: [
          "Explain why balancing 'on one leg' turns the word 'half-' into a comic absurdity.",
          "Consider how speaking directly in Caribbean Creole ('Explain yuself') shifts authority away from the labeller.",
        ],
        commonError:
          "Reading 'Excuse me' at face value as shy politeness or assuming unpunctuated Caribbean Creole represents informal error rather than deliberate defiant voice.",
      },
      {
        id: "lit-poetry-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "love-memory-loss-poems",
        marks: 2,
        question:
          "Read the twin refrains of Dylan Thomas's ***Do not go gentle into that good night***:\n\n> *\"Do not go gentle into that good night... / Rage, rage against the dying of the light.\"*\n\nExplain how **villanelle repetition** and **epizeuxis** convey the speaker's attitude toward mortality. *(2 marks)*",
        modelAnswer:
          "Locking grief inside a strict nineteen-line villanelle forces the obsessive twin refrains to return relentlessly across the poem, enacting the son's stubborn refusal to let his father submit passively to death. Doubling the urgent command via epizeuxis ('Rage, rage') injects fierce defiance against the soothing euphemism of 'good night', framing life as precious vanishing light worth defending.",
        markScheme: [
          {
            point: "Explains how the 19-line villanelle's recurring refrains enact relentless emotional urgency and refusal of passive surrender.",
            keywords: ["villanelle", "obsessive", "relentless", "refrain", "stubborn", "refusal", "passive", "surrender"],
          },
          {
            point: "Analyses epizeuxis ('Rage, rage') and the light/night metaphor framing life as precious vitality defended fiercely against mortality.",
            keywords: ["epizeuxis", "defiance", "fierce", "imperative", "euphemism", "vitality", "metaphor"],
          },
        ],
        hints: [
          "Connect the 19-line villanelle's cycling refrains directly to the speaker's relentless desperation.",
          "Notice the sharp clash between gentle 'good night' and the doubled command 'Rage, rage'.",
        ],
        commonError:
          "Saying 'repetition emphasises his feelings' without identifying the 19-line villanelle architecture, epizeuxis, or the tension between comforting euphemism and fierce resistance.",
      },
      {
        id: "lit-poetry-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "power-voice-identity-poems",
        marks: 3,
        question:
          "Read these closing lines from Rudyard Kipling's ***If—***:\n\n> *\"If you can fill the unforgiving minute / With sixty seconds' worth of distance run, / Yours is the Earth and everything that's in it, / And — which is more — you'll be a Man, my son!\"*\n\nAnalyse how Kipling uses **syntax, personification and pacing** to deliver his paternal climax. *(3 marks)*",
        modelAnswer:
          "Across four regular octaves, Kipling engineers one single periodic conditional sentence driven by anaphora, deliberately withholding grammatical resolution until these closing lines so the reader physically experiences stoic patience. Personifying time as an 'unforgiving' judge reinforces relentless moral discipline without complacency. Finally, parenthetical dashes ('— which is more —') pause before the climactic exclamation, elevating mature ethical character above mere worldly possession.",
        markScheme: [
          {
            point: "Analyses the delayed main clause of the single periodic conditional sentence (across four octaves) enacting stoic patience and restraint.",
            keywords: ["periodic", "conditional", "withhold", "delay", "octaves", "stoic", "patience", "restraint"],
          },
          {
            point: "Analyses personification of 'unforgiving minute' as an exacting standard demanding committed discipline.",
            keywords: ["personif", "relentless", "discipline", "exacting", "urgent", "judge", "complacency"],
          },
          {
            point: "Analyses the parenthetical dashes / exclamation climax privileging moral character ('Man') over material gain ('Earth').",
            keywords: ["dash", "parenthet", "exclamation", "climax", "character", "moral", "material", "paternal"],
          },
        ],
        hints: [
          "Recall how the entire 32-line poem is built as ONE delayed sentence — what happens right at 'Yours is the Earth'?",
          "Zoom onto the adjective 'unforgiving' applied to a minute and the dramatic pause before 'you'll be a Man, my son!'.",
        ],
        commonError:
          "Treating each stanza of *If—* as a separate sentence or misreading Kipling's final reward as greedy imperial ambition rather than moral self-mastery.",
      },
      {
        id: "lit-poetry-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "conflict-suffering-blessing-poems",
        marks: 3,
        question:
          "Read these contrasting lines from Louis MacNeice's ***Prayer Before Birth***:\n\n> *\"bloodsucking bat or the rat or the stoat\"* ... *\"provide me / With water to dandle me\"* ... *\"tall walls wall me\"*\n\nHow do **sound patterns, contrast and imagery** convey the unborn speaker's dread alongside yearning for innocence? *(3 marks)*",
        modelAnswer:
          "In the opening nightmare, tight internal rhyme and sharp plosive endings ('bat / rat / stoat') accelerate rhythmically into Gothic claustrophobia, evoking predatory terrors awaiting birth. Conversely, MacNeice softens phonology into gentle liquid consonants ('water / to dandle'), casting pastoral nature as a tender, cradling parent protecting vulnerability. Later, suffocating lexical repetition ('tall walls wall') mirrors institutional enclosure trapping free individuality inside coercive conformity.",
        markScheme: [
          {
            point: "Analyses rapid internal rhyme / plosives ('bat / rat / stoat') creating racing Gothic dread and predatory claustrophobia.",
            keywords: ["internal rhyme", "plosive", "gothic", "predator", "claustrophob", "accelerat", "nightmare"],
          },
          {
            point: "Analyses softer liquid consonants and nurturing pastoral imagery ('water / to dandle') voicing longing for innocent care.",
            keywords: ["liquid", "pastoral", "nurtur", "cradl", "tender", "gentle", "nature", "soften"],
          },
          {
            point: "Analyses claustrophobic repetition / polyptoton ('tall walls wall') enacting institutional entrapment and loss of autonomy.",
            keywords: ["enclos", "entrap", "imprison", "institutional", "conform", "autonomy", "suffocat", "polyptoton"],
          },
        ],
        hints: [
          "Contrast the sharp speed of 'bat or the rat or the stoat' with the cradling softness of 'water / to dandle me'.",
          "Explain how repeating 'wall' as both noun and verb in 'tall walls wall me' physically traps the sentence.",
        ],
        commonError:
          "Spotting 'internal rhyme' or 'repetition' without contrasting the racing Gothic sounds against the gentle pastoral cadence.",
      },
      {
        id: "lit-poetry-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "love-memory-loss-poems",
        marks: 3,
        question:
          "Read these micro-quotations across Alice Walker's ***Poem at Thirty-Nine***:\n\n> *\"tired / when I was / born\"* ... *\"deposit slips and checks\"* ... *\"seasoning none of my life / the same way twice\"*\n\nAnalyse how Walker uses **free-verse lineation, everyday lexis and metaphor** to trace her father's enduring legacy. *(3 marks)*",
        modelAnswer:
          "Across slender enjambed free verse, brief broken lines isolate 'tired', physically enacting the quiet exhaustion of a hardworking parent alongside the speaker's tender opening grief. Elevating unpoetic, prosaic nouns ('deposit slips', 'checks') shows sacrificial paternal love grounded in practical financial independence rather than hollow sentiment. By the closing culinary metaphor ('seasoning'), Walker transforms inherited creativity into spirited adult autonomy and inventive selfhood.",
        markScheme: [
          {
            point: "Analyses short enjambed free-verse lineation isolating 'tired' to enact parental exhaustion and tender reflective pacing.",
            keywords: ["enjamb", "free verse", "isolat", "exhaust", "lineation", "slender", "paus"],
          },
          {
            point: "Analyses prosaic everyday financial nouns ('deposit slips', 'checks') as unsentimental emblems of practical empowerment and sacrificial care.",
            keywords: ["prosaic", "everyday", "financial", "practical", "empower", "independence", "sacrificial", "unsentimental"],
          },
          {
            point: "Analyses the closing culinary metaphor ('seasoning') celebrating creative vitality, individuality and mature autonomy.",
            keywords: ["culinary", "metaphor", "creativ", "autonomy", "inventive", "selfhood", "individuality", "vitality"],
          },
        ],
        hints: [
          "Look at how tiny line breaks isolate 'tired' in the opening stanza — how does spacing mirror meaning?",
          "Connect ordinary banking nouns ('deposit slips and checks') to the joyous closing culinary metaphor ('seasoning').",
        ],
        commonError:
          "Dismissing 'deposit slips and checks' as cold materialism instead of recognizing practical love preparing his daughter for financial freedom.",
      },
      {
        id: "lit-poetry-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "anthology-comparative-thesis",
        marks: 4,
        question:
          "Compare how **John Agard** in ***Half-caste*** and **Sujata Bhatt** in ***Search For My Tongue*** use **form, voice and imagery** to defend **cultural and linguistic identity**:\n\n> *HALF-CASTE: \"mix a black key / wid a white key / is a half-caste symphony?... wid de whole of yu eye / an de whole of yu ear / an de whole of yu mind\"*\n> *SEARCH FOR MY TONGUE: \"rot and die in your mouth... [Gujarati script] ... it grows back, a stump of a shoot... it blossoms out of my mouth.\"*\n\nWrite a woven Grade-9 comparative paragraph (**AO2 + AO3**, zero biography!). *(4 marks)*",
        modelAnswer:
          "While both poets harness dynamic free verse to resist cultural erasure, Agard turns outward in confrontational public satire, whereas Bhatt turns inward through intimate nocturnal reclamation. Stripping standard punctuation to perform in phonetic Caribbean Creole, Agard deploys reductio ad absurdum analogies (Tchaikovsky's piano keys) and closing anaphora ('whole') to flip racist reductionism back onto the listener's narrow prejudice. Conversely, Bhatt embeds untranslated Gujarati script via structural code-switching, pivoting from visceral bodily decay ('rot') to a resilient botanical extended metaphor ('blossoms') that proves bilingual heritage regenerates organically beneath assimilation.",
        markScheme: [
          {
            point: "Woven AO3 comparative thesis: both use free verse to champion marginalised identity, diverging between outward spoken satire (Agard) and inward subconscious reclamation (Bhatt).",
            keywords: ["whereas", "conversely", "while", "outward", "inward", "satire", "reclamation", "erasure"],
          },
          {
            point: "AO2 analysis of Half-caste's unpunctuated phonetic Caribbean Creole, reductio ad absurdum analogies and closing anaphoric reversal ('whole').",
            keywords: ["creole", "phonetic", "punctuation", "analog", "absurdum", "anaphora", "prejudice"],
          },
          {
            point: "AO2 analysis of Search For My Tongue's central Gujarati code-switching and shift from visceral decay to extended botanical metaphor.",
            keywords: ["code-switching", "gujarati", "visceral", "botanical", "extended metaphor", "organic", "regenerat"],
          },
          {
            point: "Sustained AO3 synthesis contrasting public confrontation of bigoted labels with private subconscious resilience against assimilation.",
            keywords: ["assimilation", "subconscious", "confront", "bilingual", "heritage", "narrow", "public"],
          },
        ],
        hints: [
          "Open with 'While both... whereas...' contrasting outward performance satire (Agard) with inward dream reclamation (Bhatt).",
          "Compare specific formal tools: unpunctuated Creole + Tchaikovsky analogy vs Gujarati code-switching + botanical growth.",
          "Remember: zero marks for poet biographies — compare poetic craft side by side!",
        ],
        commonError:
          "Writing two separate mini-essays (Agard in full, then Bhatt) or claiming both speakers sound angry and sarcastic when Bhatt's tone is intimate and meditative.",
      },
      {
        id: "lit-poetry-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "anthology-comparative-thesis",
        marks: 4,
        question:
          "Compare how **Dylan Thomas** in ***Do not go gentle into that good night*** and **Christina Rossetti** in ***Remember*** use **strict traditional forms** to confront **death and bereavement**:\n\n> *DO NOT GO GENTLE: \"Rage, rage against the dying of the light... Curse, bless, me now with your fierce tears, I pray.\"*\n> *REMEMBER: \"Remember me when I am gone away... Yet if you should forget me for a while... Better by far you should forget and smile\"*\n\nWrite a woven Grade-9 comparative paragraph (**AO2 + AO3**). *(4 marks)*",
        modelAnswer:
          "While both poets channel overwhelming bereavement through strict inherited forms, Thomas commands relentless defiance against mortality, whereas Rossetti achieves compassionate, selfless release. Locked inside a nineteen-line villanelle, Thomas hammers insistent epizeuxis ('Rage, rage') and paradoxical oxymoron ('Curse, bless') across twin obsessive refrains, urging fierce vitality rather than quiet surrender. Conversely, Rossetti exploits Petrarchan sonnet architecture: her anxious octave of 'Remember' anaphora pivots across the line-9 volta ('Yet') into a serene sestet whose balanced antithesis ('forget and smile') places the survivor's peace above personal ego.",
        markScheme: [
          {
            point: "Woven AO3 comparative thesis: shared formal containment of grief contrasting fierce defiance against death (Thomas) with selfless release (Rossetti).",
            keywords: ["whereas", "conversely", "while", "defiance", "resistance", "selfless", "release", "bereavement"],
          },
          {
            point: "AO2 analysis of Thomas's 19-line villanelle, twin refrains, epizeuxis and oxymoron ('Curse, bless').",
            keywords: ["villanelle", "refrain", "epizeuxis", "oxymoron", "vitality", "obsessive", "fierce"],
          },
          {
            point: "AO2 analysis of Rossetti's Petrarchan sonnet (octave + line-9 volta + sestet), anaphora and balanced closing antithesis.",
            keywords: ["petrarchan", "octave", "sestet", "volta", "anaphora", "antithesis", "serene"],
          },
          {
            point: "Sustained AO3 evaluation contrasting a grieving son clinging fiercely to his father's life against a dying speaker sacrificing ego for her beloved's peace.",
            keywords: ["ego", "survivor", "peace", "perspective", "dying", "clinging", "compassion"],
          },
        ],
        hints: [
          "Compare the two strict forms directly: 19-line villanelle (locked refrains) vs 14-line Petrarchan sonnet (line-9 volta).",
          "Notice the contrasting speaker roles too: a surviving son pleading to his dying father vs a dying speaker comforting her surviving beloved!",
        ],
        commonError:
          "Treating both strict forms as having the same emotional effect, or forgetting that Rossetti's speaker actually *changes* direction across the line-9 volta while Thomas refuses to yield.",
      },
      {
        id: "lit-poetry-p3-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "anthology-comparative-thesis",
        marks: 4,
        question:
          "Compare how **Robert Browning** in ***My Last Duchess*** and **Rudyard Kipling** in ***If—*** use **form and syntax** to explore **authority and control**:\n\n> *MY LAST DUCHESS: \"none puts by / The curtain I have drawn for you, but I... This grew; I gave commands; / Then all smiles stopped together.\"*\n> *IF—: \"If you can meet with Triumph and Disaster / And treat those two impostors just the same... you'll be a Man, my son!\"*\n\nWrite a woven Grade-9 comparative paragraph (**AO2 + AO3**). *(4 marks)*",
        modelAnswer:
          "While both male speakers deploy tightly rhymed iambic pentameter to project authority, Browning indicts tyrannical domination over another human being, whereas Kipling champions benevolent paternal guidance toward stoic self-mastery. In Browning's dramatic monologue, restless enjambment leaks across heroic couplets while clipped semicolon caesurae and chilling euphemism ('all smiles stopped') betray a possessive autocrat freezing female vitality behind a curtain. Conversely, Kipling's four symmetrical octaves sustain one periodic conditional sentence via disciplined anaphora and personified antithesis ('impostors'), moulding inner equanimity rather than coercing obedience.",
        markScheme: [
          {
            point: "Woven AO3 thesis contrasting lethal patriarchal control over others (Browning) against benevolent paternal guidance toward self-mastery (Kipling).",
            keywords: ["whereas", "conversely", "while", "tyrannical", "domination", "benevolent", "self-mastery", "patriarchal"],
          },
          {
            point: "AO2 analysis of Browning's dramatic monologue, enjambed couplets, clipped caesurae, euphemism and possessive curtain motif.",
            keywords: ["dramatic monologue", "couplets", "enjambment", "caesura", "euphemism", "curtain", "possessive"],
          },
          {
            point: "AO2 analysis of Kipling's four octaves, single periodic conditional sentence, anaphora and personified antithesis ('impostors').",
            keywords: ["octaves", "periodic", "conditional", "anaphora", "personif", "antithesis", "equanimity"],
          },
          {
            point: "Sustained AO3 comparison of how formal control reveals hidden ego spilling out (Browning) versus steady moral restraint (Kipling).",
            keywords: ["coerc", "restraint", "ego", "autocrat", "moulding", "iambic", "control"],
          },
        ],
        hints: [
          "Both poets write in rhymed iambic pentameter — contrast Browning's spilling enjambed couplets against Kipling's poised periodic octaves!",
          "Distinguish sharply between dominating someone else (*My Last Duchess*) and mastering oneself (*If—*).",
        ],
        commonError:
          "Equating Kipling's disciplined father with Browning's murderous Duke simply because both speakers sound authoritative and use rhyming verse.",
      },
      {
        id: "lit-poetry-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "anthology-comparative-thesis",
        marks: 5,
        question:
          "Compare how **William Shakespeare** in ***Sonnet 116*** and **John Keats** in ***La Belle Dame sans Merci*** present **romantic devotion and constancy**:\n\n> *SONNET 116: \"it is an ever-fixed mark / That looks on tempests and is never shaken... Love's not Time's fool\"*\n> *LA BELLE DAME: \"I see a lily on thy brow... And on thy cheeks a fading rose... Alone and palely loitering... And no birds sing.\"*\n\nWrite a Level-5 woven comparative paragraph (**AO2 + AO3**) integrating form, metre, imagery and resolution. *(5 marks)*",
        modelAnswer:
          "While both poems elevate romantic attachment to mythic intensity, Shakespeare proclaims love an immutable spiritual anchor, whereas Keats exposes obsessive infatuation as lethal supernatural thralldom. Across three balanced Shakespearean quatrains and a defiant wager couplet in steady iambic pentameter, celestial navigational metaphors ('ever-fixed', 'star') and personified defiance of Time's reaper affirm constancy that outlasts physical decay. Conversely, Keats's twelve ABCB ballad quatrains truncate every fourth line into hollowed dimeter, starving rhythmic momentum just as the faery lady drains the knight. Subverting courtly floral emblems ('lily', 'fading rose') into funereal pallor, Keats locks his frame narrative inside a static cyclical loop of desolate paralysis where Shakespeare achieves triumphant rhetorical certainty.",
        markScheme: [
          {
            point: "Conceptual AO3 thesis contrasting immutable spiritual constancy (Shakespeare) against destructive supernatural thralldom (Keats).",
            keywords: ["whereas", "conversely", "while", "immutable", "constancy", "thralldom", "obsessive", "infatuation"],
          },
          {
            point: "AO2 analysis of Sonnet 116's Shakespearean sonnet form (quatrains + wager couplet, iambic pentameter) and navigational / Time-reaper imagery.",
            keywords: ["shakespearean", "quatrains", "couplet", "navigational", "personif", "reaper", "pentameter"],
          },
          {
            point: "AO2 analysis of La Belle Dame's ABCB ballad form and catalectic/truncated fourth line enacting drained vitality.",
            keywords: ["ballad", "abcb", "truncat", "dimeter", "starv", "drain", "shortened"],
          },
          {
            point: "AO2 analysis of Keats's inverted floral death imagery ('lily', 'fading rose') and pathetic fallacy contrasted with Shakespeare's storm-defying beacon.",
            keywords: ["floral", "funereal", "pallor", "pathetic fallacy", "subvert", "decay", "anchor"],
          },
          {
            point: "Sustained AO3 comparison of endings: Shakespeare's triumphant legalistic certainty versus Keats's static cyclical paralysis.",
            keywords: ["cyclical", "paralysis", "certainty", "wager", "loop", "resolution", "triumphant"],
          },
        ],
        hints: [
          "Contrast Shakespeare's steady iambic pentameter quatrains directly against Keats's truncated 4th ballad line!",
          "Compare healthy spiritual constancy ('ever-fixed mark', defying Time's sickle) against inverted death-flowers ('lily', 'fading rose').",
          "Close by comparing both endings: legalistic wager certainty vs static cyclical paralysis.",
        ],
        commonError:
          "Comparing only 'happy love vs sad love' without contrasting Shakespearean sonnet metre against Keats's truncated ballad lines and cyclical frame.",
      },
      {
        id: "lit-poetry-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "anthology-comparative-thesis",
        marks: 5,
        question:
          "Compare how **Carol Ann Duffy** in ***War Photographer*** and **Imtiaz Dharker** in ***Blessing*** use **stanza architecture and religious imagery** to present **human vulnerability**:\n\n> *WAR PHOTOGRAPHER: \"as though this were a church and he / a priest preparing to intone a Mass... Belfast. Beirut. Phnom Penh. All flesh is grass... tears between the bath and pre-lunch beers.\"*\n> *BLESSING: \"The skin cracks like a pod... the voice of a kindly god... silver crashes to the ground... as the blessing sings / over their small bones.\"*\n\nWrite a Level-5 woven comparative paragraph (**AO2 + AO3**). *(5 marks)*",
        modelAnswer:
          "While both poets infuse everyday scenes with sacred diction to illuminate fragile human bodies, Duffy constructs a sombre funeral liturgy against Western apathy, whereas Dharker celebrates joyous communal grace amid physical scarcity. Formally, Duffy locks war trauma inside four unchanging ABBCDD sestets — mirroring darkroom containment — where a Catholic Mass simile, shutter-click plosive caesurae and Isaiah's biblical allusion ('All flesh is grass') collide with biting bathos ('tears' / 'beers') exposing callous consumer indifference. Conversely, Dharker's irregular free verse swells visually from a parched two-line drought opening into an eleven-line torrent: sanctifying scarce water as a benevolent 'kindly god' and luminous synaesthesia ('liquid sun'), she grounds transcendent miracle in the poignant physical poverty of 'small bones'.",
        markScheme: [
          {
            point: "Conceptual AO3 thesis: shared religious lexis illuminating fragile mortality, diverging between sombre elegiac indictment (Duffy) and ecstatic communal grace (Dharker).",
            keywords: ["whereas", "conversely", "while", "liturgy", "elegiac", "apathy", "communal", "grace"],
          },
          {
            point: "AO2 analysis of Duffy's four rigid ABBCDD sestets, Catholic Mass simile, shutter-like caesurae and Isaiah biblical allusion.",
            keywords: ["sestets", "abbcdd", "containment", "priest", "mass", "caesura", "biblical", "allusion"],
          },
          {
            point: "AO2 analysis of Duffy's bitter rhyme / bathos ('tears' / 'beers') exposing shallow reader detachment.",
            keywords: ["bathos", "indifference", "consumer", "shallow", "rhyme", "detachment", "sunday"],
          },
          {
            point: "AO2 analysis of Dharker's irregular expanding free verse (2 -> 11 lines), benevolent divine metaphor and radiant synaesthesia.",
            keywords: ["irregular", "free verse", "expanding", "swell", "benevolent", "synaesthesia", "miracle"],
          },
          {
            point: "Sustained AO3 synthesis comparing how both anchor spiritual weight in bodily vulnerability ('flesh' vs 'small bones').",
            keywords: ["fragil", "poverty", "bodily", "scarcity", "mortal", "vulnerability", "transcendent"],
          },
        ],
        hints: [
          "Contrast the page silhouettes first: 4 rigid `ABBCDD` sestets (containment) vs irregular expanding free verse (2 -> 4 -> 11 -> 6 lines).",
          "Weave the shared religious semantic field ('priest... Mass' vs 'kindly god... blessing') toward opposite tones (funereal vs jubilant).",
          "Link bodily fragility across both poems ('All flesh is grass' vs 'cracks like a pod' / 'small bones').",
        ],
        commonError:
          "Spotting religious imagery in both poems and stopping at 'both use religion', without contrasting solitary darkroom mourning against ecstatic communal abundance.",
      },
    ],
  },
  // =========================================================================
  // WRITTEN PAPER 4: Unseen Modern Poetry Craft & Advanced Comparative Synthesis
  // =========================================================================
  {
    id: "lit-poetry-p4",
    title: "Written Paper 4",
    questions: [
      {
        id: "lit-poetry-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "unseen-modern-poetry-method",
        marks: 2,
        question:
          "Read this **Unseen Modern Poem** miniature titled ***Postcards from a Retired Lighthouse Keeper***:\n\n> *Even in this inland bungalow he wakes at three,*\n> *checking the kitchen curtains for a foghorn's beam.*\n> *His mantle holds twelve postcards of a grey North Sea —*\n> *each stamped with salt he never quite washed clean.*\n\nUsing **Pass 1 & Pass 3** of the Unseen Protocol, explain how the **title** and **contrasting semantic fields** convey quiet nostalgia. *(2 marks)*",
        modelAnswer:
          "The title supplies vital context explaining why waking at three and checking the curtains are ingrained maritime watch-habits lingering after retirement. Contrasting a tame inland domestic semantic field ('bungalow', 'kitchen curtains', 'mantle') against enduring oceanic imagery ('foghorn's beam', 'North Sea', 'salt') reveals an identity permanently shaped by the sea despite physical displacement.",
        markScheme: [
          {
            point: "Explains how the title acts as a Pass 1 lens unlocking his nocturnal routine as lingering watch-duty habits after retirement.",
            keywords: ["title", "context", "habit", "watch", "retire", "routine", "maritime"],
          },
          {
            point: "Identifies the juxtaposition between inland domestic nouns ('bungalow', 'curtains') and maritime imagery ('foghorn', 'salt') evoking enduring nostalgia/displacement.",
            keywords: ["domestic", "inland", "ocean", "sea", "contrast", "juxtapos", "semantic field", "displacement"],
          },
        ],
        hints: [
          "Ask what the title explains about line 1 ('wakes at three') that the poem alone never spells out.",
          "Group words into two contrasting domains: indoor home nouns vs sea/lighthouse imagery.",
        ],
        commonError:
          "Paraphrasing literally ('he lives in a bungalow now and keeps sea postcards') without naming the title's framing function or the domestic-versus-maritime semantic contrast.",
      },
      {
        id: "lit-poetry-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "unseen-modern-poetry-method",
        marks: 2,
        question:
          "Read this brief **Unseen Modern Poetry** excerpt titled ***Last Bus Home***:\n\n> *My sleeve still brushes where your shoulder leaned*\n> *across two bridges, past the darkened quay.*\n> *Empty seats rattle. Your stop passes by.*\n\nA student wrote: *\"The poet uses enjambment to make the poem flow smoothly and a short sentence to create drama.\"* Rewrite this into a **Grade-9 AO2** analysis using precise **enactment verbs**. *(2 marks)*",
        modelAnswer:
          "By spilling the tactile verb 'leaned' across the line break via enjambment, the verse physically stretches remembered closeness across the journey's distance. In stark rhythmic contrast, the abrupt full-stop caesura isolating the blunt three-word statement ('Empty seats rattle.') violently arrests that nostalgic drift, enacting sudden awareness of physical absence.",
        markScheme: [
          {
            point: "Upgrades enjambment analysis using a local enactment verb tying line-overflow ('leaned / across') to lingering closeness or distance.",
            keywords: ["spill", "stretch", "enjambment", "closeness", "enact", "lingering", "distance", "mirror"],
          },
          {
            point: "Upgrades the short sentence using 'caesura' and an enactment verb showing how the blunt pause halts nostalgia to expose stark absence.",
            keywords: ["caesura", "arrest", "halt", "fractur", "abrupt", "absence", "contrast", "blunt"],
          },
        ],
        hints: [
          "Never use 'flows smoothly' or 'creates drama' — link *which* exact phrase runs over line 1–2 to memory stretching across distance.",
          "Name the sharp mid-line stop ('caesura') in line 3 and explain what emotional bubble it bursts.",
        ],
        commonError:
          "Replacing one generic cliché with another ('makes the reader read on quickly' / 'builds dramatic tension') instead of tying enjambment and caesura to local emotional meaning.",
      },
      {
        id: "lit-poetry-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "unseen-modern-poetry-method",
        marks: 3,
        question:
          "Read this **Unseen Modern Poem** miniature titled ***Library Closing Bell***:\n\n> *Amber desk-lamps pool on vellum spines,*\n> *whispered footnotes breathing warm and slow.*\n> *At nine the brass bell slices down the aisles —*\n> *chairs scrape harsh against the parquet floor,*\n> *and night spills cold where quiet stories grow.*\n\nAnalyse how the poet uses **contrasting semantic fields, violent verbs and sound** to present the abrupt end of sanctuary. *(3 marks)*",
        modelAnswer:
          "The opening lines build a hushed, organic semantic field of warm refuge ('amber', 'vellum', 'breathing warm'), cradling study as living sanctuary. At nine, a sharp temporal volta erupts through violent sensory diction: the abrasive verb 'slices' and harsh consonance/onomatopoeia ('scrape harsh') shatter scholarly stillness like an intrusion. Closing with cold elemental metaphor ('night spills'), the poem portrays closing time as raw reality extinguishing fragile imaginative shelter.",
        markScheme: [
          {
            point: "Analyses the opening semantic field of warm, living sanctuary ('amber', 'vellum', personified 'breathing warm') evoking sheltered calm.",
            keywords: ["sanctuary", "refuge", "semantic field", "warm", "organic", "personif", "hushed", "shelter"],
          },
          {
            point: "Analyses the line-3 volta and violent/abrasive diction + harsh sound ('slices', 'scrape harsh') shattering stillness.",
            keywords: ["volta", "violent", "abrasive", "intrusion", "shatter", "onomatopoeia", "harsh", "consonan"],
          },
          {
            point: "Analyses the closing contrast ('night spills cold' vs 'quiet stories grow') framing dismissal into darkness as loss of fragile imagination.",
            keywords: ["contrast", "darkness", "fragile", "imaginative", "extinguish", "elemental", "reality"],
          },
        ],
        hints: [
          "Bracket the two opposing worlds: lines 1–2 (warm living quiet) versus lines 3–5 (metallic bell, scraping chairs, cold night).",
          "Zoom onto the violent verb 'slices' and the auditory friction of 'scrape harsh'.",
        ],
        commonError:
          "Listing sound words ('whispered', 'scrape') without linking the auditory rupture at line 3 to the broader thematic loss of imaginative sanctuary.",
      },
      {
        id: "lit-poetry-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "unseen-modern-poetry-method",
        marks: 3,
        question:
          "Read this **Unseen Modern Poem** extract titled ***My Father's Watch***:\n\n> *Every Sunday he wound the silver crown,*\n> *listening close until its faint heart caught.*\n> *Its leather strap darkened round his wrist*\n> *through forty winters of quiet factory shifts.*\n> *\n> *Now it ticks too loud inside my quiet drawer.*\n\nUsing **Pass 2 & Pass 4**, analyse how **page silhouette, tense shift and sound** convey bereavement. *(3 marks)*",
        modelAnswer:
          "Structurally, the poem establishes a warm, regular quatrain celebrating enduring paternal labour before breaking across stark white space into an isolated single-line coda, visually enacting sudden solitude. Pivoting on the temporal adverb 'Now', the tense shift from habitual past ('wound', 'darkened') into raw present ('ticks') marks the elegiac volta. Whereas the watch's personified 'faint heart' once symbolised living companionship, its amplified, intrusive ticking inside an empty drawer now echoes unbearable silence and haunting grief.",
        markScheme: [
          {
            point: "Analyses page silhouette: breaking the regular quatrain across white space into an isolated single-line final stanza to mirror bereavement/solitude.",
            keywords: ["quatrain", "isolated", "single-line", "white space", "silhouette", "solitude", "coda"],
          },
          {
            point: "Pinpoints the volta signalled by 'Now' and the tense shift from habitual past ('wound', 'darkened') to stark present ('ticks').",
            keywords: ["volta", "tense", "past", "present", "temporal", "pivot", "shift"],
          },
          {
            point: "Analyses personification ('faint heart') contrasted with the amplified auditory tension ('too loud') evoking haunting emptiness.",
            keywords: ["personif", "auditory", "amplif", "haunt", "emptiness", "intrusive", "companionship"],
          },
        ],
        hints: [
          "Look at the page shape before the words: 4 lines + blank white space + 1 lonely closing line!",
          "Compare the tender 'faint heart' when worn on his wrist with 'ticks too loud' inside the drawer.",
        ],
        commonError:
          "Commenting solely on the watch metaphor while ignoring the huge structural break into an isolated single-line final stanza and the past-to-present tense volta.",
      },
      {
        id: "lit-poetry-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "power-voice-identity-poems",
        marks: 3,
        question:
          "Read these micro-quotations from U.A. Fanthorpe's ***Half-past Two***:\n\n> *\"Something Very Wrong / (I forget what it was)\"* ... *\"two long legs for walking\"* ... *\"escaped into the clockless land for ever\"*\n\nAnalyse how Fanthorpe uses **punctuation, personification and stanza form** to contrast institutional adult rules with childhood wonder. *(3 marks)*",
        modelAnswer:
          "Fanthorpe juxtaposes capitalised child terror ('Something Very Wrong') directly against dismissive adult parentheses ('(I forget what it was)'), using brackets to expose the ironic triviality and hypocrisy of school authority. Personifying the classroom clock ('two long legs') filters time through bewildered child perception, rendering adult schedules alien and absurd. Across eleven airy free-verse tercets, the boy's imaginative liberation ('escaped') transcends rigid institutional 'schooltime', preserving wonder permanently inside timeless memory.",
        markScheme: [
          {
            point: "Analyses the clash between capitalised child dread and adult parentheses exposing arbitrary, trivial institutional punishment.",
            keywords: ["parenthes", "bracket", "capitalis", "ironic", "trivial", "hypocrisy", "arbitrary", "dread"],
          },
          {
            point: "Analyses personification of the clock ('two long legs') rendering adult clock-time alien and comic from a child's viewpoint.",
            keywords: ["personif", "alien", "bewilder", "child", "perception", "absurd", "clock"],
          },
          {
            point: "Analyses the 11 free-verse tercets and closing verb ('escaped') celebrating imaginative liberation beyond rigid institutional time.",
            keywords: ["tercets", "free verse", "liberation", "imaginative", "transcend", "institutional", "timeless"],
          },
        ],
        hints: [
          "Unpack the typography in Stanza 1: Title-Case capitals vs casual bracketed adult aside.",
          "Connect the airy 11-tercet free-verse layout to the closing sense of freedom ('escaped').",
        ],
        commonError:
          "Assuming the boy genuinely committed a severe crime or forgetting to analyse Fanthorpe's 11-tercet free-verse form alongside her punctuation.",
      },
      {
        id: "lit-poetry-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "anthology-comparative-thesis",
        marks: 4,
        question:
          "Compare how **Dylan Thomas** in ***Do not go gentle into that good night*** and **Alice Walker** in ***Poem at Thirty-Nine*** explore **a child's love for a father**:\n\n> *DO NOT GO GENTLE: \"Do not go gentle into that good night... And you, my father, there on the sad height, / Curse, bless, me now with your fierce tears, I pray.\"*\n> *POEM AT THIRTY-NINE: \"How I miss my father... How I miss my father! / He cooked like a person / dancing / in a yoga meditation... Now I look and cook just like him\"*\n\nWrite a woven Grade-9 comparative paragraph (**AO2 + AO3**, zero biography!). *(4 marks)*",
        modelAnswer:
          "While both poems voice profound filial devotion toward a father shadowed by mortality, Thomas pleads urgently from the brink of imminent loss, whereas Walker looks backward in peaceful, healing gratitude. Confined inside an obsessive nineteen-line iambic villanelle, Thomas widens through four universal archetypes before zooming intimately onto his dying father, colliding imperatives in the oxymoron 'Curse, bless' to demand fierce resistance. Conversely, Walker's relaxed, enjambed free verse pivots on a single punctuation shift from mournful full stop to celebratory exclamation ('How I miss my father!'), using serene meditative similes to prove she carries her father's living legacy joyfully into independent maturity.",
        markScheme: [
          {
            point: "Woven AO3 comparative thesis contrasting urgent present-tense resistance against imminent death (Thomas) with retrospective healing celebration (Walker).",
            keywords: ["whereas", "conversely", "while", "imminent", "retrospective", "healing", "filial", "gratitude"],
          },
          {
            point: "AO2 analysis of Thomas's 19-line villanelle, iambic urgency, universal-to-intimate zoom and oxymoron ('Curse, bless').",
            keywords: ["villanelle", "iambic", "archetypes", "oxymoron", "obsessive", "imperative", "fierce"],
          },
          {
            point: "AO2 analysis of Walker's relaxed enjambed free verse, `. -> !` punctuation volta and peaceful culinary/meditative simile.",
            keywords: ["free verse", "enjamb", "punctuation", "exclamation", "volta", "simile", "serene"],
          },
          {
            point: "Sustained AO3 synthesis contrasting unresolved desperation at the threshold of death against mature integration of paternal inheritance.",
            keywords: ["legacy", "inheritance", "maturity", "independent", "desperation", "unresolved", "integrat"],
          },
        ],
        hints: [
          "Contrast *when* each child speaks: confronting imminent death right now (Thomas) vs reflecting warmly years later at age 39 (Walker).",
          "Compare rigid 19-line villanelle constraint against open, enjambed free verse and the `. -> !` punctuation shift.",
        ],
        commonError:
          "Treating both poems simply as 'sad grief for a father' without contrasting Thomas's frantic villanelle resistance against Walker's celebratory exclamation-mark volta.",
      },
      {
        id: "lit-poetry-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "anthology-comparative-thesis",
        marks: 4,
        question:
          "Compare how **William Blake** in ***The Tyger*** and **John Keats** in ***La Belle Dame sans Merci*** use **metre and cyclical structure** to create **uncanny dread**:\n\n> *THE TYGER: \"Could frame thy fearful symmetry?... What the anvil? what dread grasp... Dare frame thy fearful symmetry?\"*\n> *LA BELLE DAME: \"O what can ail thee, knight-at-arms, / Alone and palely loitering?... And this is why I sojourn here, / Alone and palely loitering... And no birds sing.\"*\n\nWrite a woven Grade-9 comparative paragraph (**AO2 + AO3**). *(4 marks)*",
        modelAnswer:
          "While both Romantic poems wrap uncanny mystery inside tight cyclical frames, Blake drives percussive sublime awe that intensifies across his loop, whereas Keats drains vitality into static gothic paralysis. Hammering catalectic trochaic tetrameter and anaphoric blacksmith nouns ('anvil', 'furnace') turn Blake's symmetrical AABB quatrains into a deafening forge; altering one modal verb ('Could' to 'Dare') in the closing frame deepens intellectual wonder into dread at the Creator's audacity. Conversely, Keats's ABCB ballad quatrains truncate every fourth line into hollowed dimeter ('And no birds sing'), and repeating 'Alone and palely loitering' virtually unchanged traps the enthralled knight inside an inescapable spectral cycle.",
        markScheme: [
          {
            point: "Woven AO3 comparative thesis contrasting Blake's intensifying sublime awe (transformed cycle) against Keats's drained gothic paralysis (static cycle).",
            keywords: ["whereas", "conversely", "while", "sublime", "awe", "paralysis", "cyclical", "gothic"],
          },
          {
            point: "AO2 analysis of Blake's catalectic trochaic tetrameter, AABB anvil imagery and single-verb shift ('Could' -> 'Dare').",
            keywords: ["trochaic", "catalectic", "anvil", "blacksmith", "modal", "audacity", "aabb"],
          },
          {
            point: "AO2 analysis of Keats's ABCB ballad quatrains, truncated/shortened fourth line and autumnal silence ('no birds sing').",
            keywords: ["ballad", "abcb", "truncat", "dimeter", "drain", "vitality", "hollow"],
          },
          {
            point: "Sustained AO3 comparison of dynamic transformation in Blake's closing frame versus motionless entrapment in Keats's.",
            keywords: ["static", "unchanged", "inescapable", "traps", "intensif", "deepen", "enthrall"],
          },
        ],
        hints: [
          "Compare the acoustic energy of both metres: Blake's hammering trochaic anvil beats vs Keats's starved, shortened 4th ballad line!",
          "Spotlight the tiny structural difference between both cyclical frames: Blake changes ONE word (`Could -> Dare`), while Keats stays trapped in place.",
        ],
        commonError:
          "Claiming both poems have identical cyclical endings without catching Blake's pivotal single-word modal shift from 'Could' to 'Dare'.",
      },
      {
        id: "lit-poetry-p4-q08",
        kind: "written",
        difficulty: "core",
        guideRef: "unseen-modern-poetry-method",
        marks: 4,
        question:
          "Read this **Unseen Modern Poem** miniature titled ***Cleaning Out the Attic***:\n\n> *For years we left the cardboard boxes taped,*\n> *stacked neatly underneath the sloping eaves.*\n> *Today I slit the brittle yellow seal —*\n> *out tumble schoolbooks, skates, a tin of marbles,*\n> *bright trinkets smelling sharp of cedarwood.*\n> *Which box holds back the child who owned them all?*\n\nApply all **Four Passes (AO2)** to analyse how the poet uses **pronouns, punctuation, sensory imagery and ending structure** to explore memory and growing up. *(4 marks)*",
        modelAnswer:
          "Tracking pronouns exposes quiet estrangement: shared collective postponement ('we') narrows suddenly at line 3 into solitary confrontation ('Today I'), marking a clear temporal volta. The em-dash caesura after 'brittle yellow seal' physically mimics tearing open preserved time, unleashing a rapid asyndetic list ('schoolbooks, skates, a tin') whose vibrant olfactory detail ('cedarwood') revives childhood immediacy. Rather than sealing nostalgia in neat resolution, closing with an unanswered rhetorical question leaves bittersweet longing unresolved — acknowledging that tangible relics can never fully restore a vanished younger self.",
        markScheme: [
          {
            point: "Tracks the Pass 1–2 pronoun shift ('we' -> solitary 'I') alongside temporal volta ('For years' -> 'Today') signalling solitary confrontation with the past.",
            keywords: ["pronoun", "volta", "solitary", "estrangement", "collective", "temporal", "shift"],
          },
          {
            point: "Analyses the line-3 em-dash caesura physically enacting the seal splitting open and unleashing repressed memories.",
            keywords: ["caesura", "dash", "split", "tearing", "unleash", "open", "enact"],
          },
          {
            point: "Analyses brisk asyndetic listing and tactile/olfactory imagery ('brittle', 'cedarwood') bringing childhood vividly back to life.",
            keywords: ["asyndetic", "list", "olfactory", "sensory", "tactile", "immediacy", "relics"],
          },
          {
            point: "Analyses Pass 4 closing rhetorical question refusing tidy closure and leaving bittersweet grief for a vanished self unresolved.",
            keywords: ["rhetorical question", "unresolved", "closure", "bittersweet", "vanished", "longing", "restore"],
          },
        ],
        hints: [
          "Spot the Pass 1–2 double shift at line 3: 'For years we' -> 'Today I'!",
          "Connect the em-dash at the end of line 3 straight into the tumbling list in line 4.",
          "Weigh the final line: why end with a question mark instead of a full stop?",
        ],
        commonError:
          "Saying 'the attic boxes make the speaker happy about childhood' while missing the solitary pronoun shift (`we -> I`) and the wistful, unanswered closing question.",
      },
      {
        id: "lit-poetry-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "anthology-comparative-thesis",
        marks: 5,
        question:
          "Compare how **Robert Browning** in ***My Last Duchess*** and **U.A. Fanthorpe** in ***Half-past Two*** expose **controlling authority over a vulnerable figure**:\n\n> *MY LAST DUCHESS: \"A heart — how shall I say? — too soon made glad... This grew; I gave commands; / Then all smiles stopped together... Neptune... / Taming a sea-horse\"*\n> *HALF-PAST TWO: \"Once upon a schooltime / He did Something Very Wrong / (I forget what it was)... She hadn't taught him Time... escaped into the clockless land for ever\"*\n\nWrite a Level-5 woven comparative paragraph (**AO2 + AO3**) analysing voice, form, irony and outcome. *(5 marks)*",
        modelAnswer:
          "While both poets deploy sharp irony to indict domineering figures who punish spontaneous innocence, Browning traps his victim inside lethal patriarchal possession, whereas Fanthorpe grants her young protagonist imaginative liberation. Spoken as a chilling dramatic monologue in enjambed heroic couplets, Browning's Duke masks vanity behind calculated parenthetical dashes ('— how shall I say? —') before clipped caesurae, sibilant euphemism ('all smiles stopped') and the closing bronze Neptune emblem freeze his Duchess permanently into an aesthetic commodity. Conversely, Fanthorpe frames institutional schoolroom tyranny inside playful free-verse tercets and fairy-tale opening ('schooltime'): contrasting capitalised child dread against dismissive adult parentheses ('(I forget)') exposes petty hypocrisy, allowing the boy's sensory wonder to transcend capitalised 'She' and escape adult control.",
        markScheme: [
          {
            point: "Conceptual AO3 thesis: both use irony to expose controlling power over a vulnerable subject, contrasting fatal entrapment (Browning) against imaginative liberation (Fanthorpe).",
            keywords: ["whereas", "conversely", "while", "irony", "domineering", "patriarchal", "liberation", "entrapment"],
          },
          {
            point: "AO2 analysis of Browning's dramatic monologue, enjambed couplets and calculated parenthetical dashes exposing self-incriminating ego.",
            keywords: ["dramatic monologue", "couplets", "enjambment", "parenthet", "dash", "vanity", "ego"],
          },
          {
            point: "AO2 analysis of Browning's chilling euphemism / sibilance and closing bronze Neptune symbol freezing his wife as a commodity.",
            keywords: ["euphemism", "sibilan", "neptune", "commodity", "objectif", "freeze", "caesura"],
          },
          {
            point: "AO2 analysis of Fanthorpe's fairy-tale framing, 11 free-verse tercets, capitalised 'She' / dread and adult parentheses exposing hypocrisy.",
            keywords: ["tercets", "free verse", "fairy-tale", "parenthes", "hypocrisy", "capitalis", "institutional"],
          },
          {
            point: "Sustained AO3 evaluation comparing opposite outcomes: permanent silencing behind art versus joyful childhood transcendence beyond clocks.",
            keywords: ["silenc", "transcend", "escape", "wonder", "outcome", "permanen", "control"],
          },
        ],
        hints: [
          "Notice the fascinating parallel: BOTH poets use **parenthetical interruptions** (`— how shall I say? —` vs `(I forget what it was)`) for biting irony!",
          "Compare poetic voices and forms: first-person autocratic dramatic monologue in couplets vs third-person sympathetic fairy-tale tercets.",
          "Contrast the two endings sharply: bronze Neptune silencing vs escaping into a 'clockless land'.",
        ],
        commonError:
          "Comparing only 'the Duke is mean and the teacher is strict' without unpacking Browning's dramatic irony and enjambed couplets against Fanthorpe's parentheses and liberating tercets.",
      },
      {
        id: "lit-poetry-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "unseen-modern-poetry-method",
        marks: 6,
        question:
          "Read this complete **Unseen Modern Poem** miniature titled ***Harbour Ferry in November***:\n\n> *Iron chains clank shut; green diesel fumes uncoil*\n> *across wet timber slick with autumn salt.*\n> *We hunch inside our collars, counting buoys*\n> *that bob like warning lanterns through the squall.*\n> *\n> *Mid-channel, engines throb beneath our boots —*\n> *then cloud-banks tear apart above the strait,*\n> *pouring pale silver over bruised grey waves.*\n> *\n> *For one hushed minute nobody checks the shore.*\n\nWrite a full Grade-9 **AO2** analysis covering **title & situation, stanza silhouette & volta, contrasting semantic fields, sound/prosody, figurative imagery, and final-line resonance**. *(6 marks)*",
        modelAnswer:
          "Grounded by its wintry title, the poem situates commuting passengers inside dreary seasonal discomfort before orchestrating a luminous emotional volta across open water. Visually, the three-part silhouette contracts from a four-line stanza of enclosure to a three-line pivot before isolating a single closing line in white space, physically enacting hushed collective suspension. Initially, a harsh mechanical semantic field ('iron chains', 'diesel fumes') combines with percussive plosives ('clank', 'bob') and a tense semicolon caesura to trap hunched travellers beside anxious warning-lantern similes. After the line-5 em-dash pause mid-channel, dynamic weather imagery ('cloud-banks tear') yields to radiant precious-metal metaphor ('pale silver') contrasted against personified 'bruised' waves, softened by liquid sibilance. Isolating the final monosyllabic reflection captures rare shared mindfulness, proving sudden natural grace can momentarily release weary people from anxious destination-chasing.",
        markScheme: [
          {
            point: "Pass 1: Uses the title and collective pronoun ('We') to frame an ordinary winter commute transforming into shared stillness.",
            keywords: ["title", "commut", "collective", "seasonal", "winter", "situation", "passengers"],
          },
          {
            point: "Pass 2: Analyses the contracting 4 -> 3 -> 1 stanza silhouette isolating the final single-line stanza in visual white space.",
            keywords: ["silhouette", "contract", "isolat", "single", "white space", "stanza", "suspension"],
          },
          {
            point: "Pass 2: Pinpoints the structural volta mid-channel signalled by the em-dash pause and 'then' as storm clouds break.",
            keywords: ["volta", "dash", "pivot", "mid-channel", "break", "shift"],
          },
          {
            point: "Pass 3: Contrasts the opening harsh industrial/mechanical semantic field ('iron chains', 'diesel') against luminous natural grace ('pale silver').",
            keywords: ["semantic field", "mechanical", "industrial", "luminous", "precious", "silver", "contrast"],
          },
          {
            point: "Pass 3–4: Analyses sound/prosody (clanking plosives & semicolon caesura shifting into hushed sibilance) alongside simile ('warning lanterns') or personification ('bruised').",
            keywords: ["plosive", "caesura", "sibilan", "simile", "personif", "bruised", "auditory"],
          },
          {
            point: "Pass 4: Evaluates the isolated final line's quiet monosyllabic calm ('nobody checks the shore') as collective mindfulness suspending everyday haste.",
            keywords: ["mindfulness", "haste", "destination", "grace", "monosyllab", "calm", "collective", "momentar"],
          },
        ],
        hints: [
          "Follow all 4 Passes cleanly: (1) Title + 'We', (2) 4 -> 3 -> 1 stanza silhouette & em-dash volta at line 5, (3) mechanical/industrial lexis vs 'pale silver' light, (4) plosives/caesura -> hushed isolated closing line.",
          "Unpack both the simile ('warning lanterns') and personification ('bruised grey waves').",
          "Explain why isolating the final line in white space reinforces 'one hushed minute' when nobody looks anxiously at the shore.",
        ],
        commonError:
          "Writing purely about weather descriptions ('it was stormy and then sunny') without analysing the contracting 4-3-1 stanza silhouette, em-dash volta, sound shift, or psychological release in the isolated final line.",
      },
    ],
  },
];
