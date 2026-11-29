import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "lang-p2-directed-p3",
    title: "Written Paper 3: Genre Craft, Source Re-Forging & Rhetorical Control",
    questions: [
      {
        id: "lang-p2-directed-p3-q01",
        kind: "written",
        difficulty: "warmup",
        marks: 2,
        guideRef: "adapting-form-audience-purpose",
        question:
          "Explain **two** key structural differences between a **broadsheet newspaper article** and a **formal persuasive essay** in Paper 2 Section B, and name **one** visual layout mistake candidates must avoid on article tasks.",
        modelAnswer:
          "A broadsheet article opens with a crisp headline and a one-sentence strapline (standfirst) — optionally using two or three pithy subheadings to mark shifts — whereas a formal essay omits headlines, salutations, and subheadings altogether, launching straight into a conceptual thesis paragraph. On article tasks, candidates must never waste exam minutes drawing fake vertical newspaper columns or stick-figure image boxes, because examiners assess linguistic and structural register rather than page doodles.",
        markScheme: [
          {
            point: "Contrasts broadsheet markers (headline, one-sentence strapline/standfirst, optional subheadings) against continuous formal essay form (no headline/subheadings, direct conceptual thesis opener)",
            keywords: ["headline", "strapline", "standfirst", "subheadings", "conceptual thesis", "omits"],
          },
          {
            point: "Identifies avoiding fake hand-drawn newspaper columns or illustration/image boxes",
            keywords: ["columns", "boxes", "doodles", "drawing", "fake", "sketching"],
          },
        ],
        hints: [
          "Compare the top-of-page markers in the Genre Blueprints table for Broadsheet Article versus Formal Essay.",
          "Recall what graphic habits waste valuable writing minutes without earning a single mark.",
        ],
        commonError:
          "Listing vague tone adjectives ('articles are fun, essays are serious') without naming concrete structural conventions like straplines, subheadings, or avoiding drawn columns.",
      },
      {
        id: "lang-p2-directed-p3-q02",
        kind: "written",
        difficulty: "warmup",
        marks: 3,
        guideRef: "transforming-source-material",
        question:
          "Read this Section A stimulus fact:\n> *Source A (Regional Leisure Survey): '68% of under-eighteens report that evening swimming sessions were cancelled due to pool-heating costs.'*\n\nOutline **three specific transformations** from the **Harvest, Distil, Re-Forge** pipeline you would apply before weaving this detail into a speech addressed to **town councillors**.",
        modelAnswer:
          "First, strip away exam-insert references such as 'Source A' and attribute the finding naturally in real-world public discourse, citing 'local leisure surveys' or 'youth swimming coaches'. Second, recast the dry percentage ('68%') into vivid human scale — 'more than two in three local teenagers' — while avoiding any verbatim four-word run from the briefing. Third, embed the transformed evidence inside active persuasive syntax tailored to councillors' civic responsibility, pairing dynamic verbs ('padlocked', 'priced out') with collective pronouns ('our pools').",
        markScheme: [
          {
            point: "Removes 'Source A' meta-citation and replaces it with authentic real-world attribution (e.g. 'local surveys', 'swimming coaches')",
            keywords: ["real-world", "attribution", "surveys", "coaches", "exam-insert", "strip"],
          },
          {
            point: "Converts the raw percentage ('68%') into human ratio scale ('more than two in three') without 4-word verbatim lifting",
            keywords: ["two in three", "human scale", "ratio", "proportion", "verbatim", "four-word"],
          },
          {
            point: "Re-forges syntax into active spoken rhetoric aligned to councillors' civic duty (dynamic verbs, inclusive pronouns)",
            keywords: ["active", "dynamic verbs", "councillors", "civic", "collective", "inclusive"],
          },
        ],
        hints: [
          "Think through all three stages of Harvest, Distil, Re-Forge: attribution, numerical scaling, and active voice.",
          "Check what '68%' becomes as a vivid human fraction (slightly over two-thirds!).",
        ],
        commonError:
          "Merely saying 'put it in your own words' without specifying real-world attribution, human-ratio translation, and active genre-matched syntax.",
      },
      {
        id: "lang-p2-directed-p3-q03",
        kind: "written",
        difficulty: "core",
        marks: 3,
        guideRef: "rhetorical-precision-ethos-logos-pathos",
        question:
          "Upgrade this shrill, cliché-ridden speech extract into a **2–3 sentence Grade-9 sequence** arguing for free public musical-instrument lending libraries, using **hypophora** and balanced **antithesis**:\n> *'Don't you agree it is super unfair that kids can't afford violins?! Music is important and not just for rich people.'*",
        modelAnswer:
          "Should a twelve-year-old's chance to lift a bow depend on the size of a household's monthly mortgage? Emphatically not. Musical tuition is not an ornamental privilege reserved for affluent postcodes; it is a shared cultural language that belongs in every young person's hands.",
        markScheme: [
          {
            point: "Replaces the nagging rhetorical question and '?!' with crisp hypophora (probing question + immediate decisive answer)",
            keywords: ["emphatically not", "hardly", "certainly not", "scarcely", "never", "of course not"],
          },
          {
            point: "Builds balanced antithesis contrasting private wealth against shared public access",
            keywords: ["not an ornamental", "not a", "reserved for", "shared", "rather than", "; it is"],
          },
          {
            point: "Eliminates colloquialisms and contractions ('super unfair', 'kids', 'can't') in favour of poised Standard English",
            keywords: ["privilege", "affluent", "postcodes", "cultural", "tuition", "household"],
          },
        ],
        hints: [
          "Turn 'Don't you agree...?!' into a sharp question answered immediately in two or three words ('Emphatically not.' / 'Hardly.').",
          "Use the Negative-Positive Antithesis pattern across a semicolon ('not [luxury]; it is [shared right]').",
        ],
        commonError:
          "Leaving an unanswered rhetorical question or retaining casual contractions ('can't') and vague adjectives ('super unfair', 'rich people').",
      },
      {
        id: "lang-p2-directed-p3-q04",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "adapting-form-audience-purpose",
        question:
          "Draft the **opening salutation, 2–3 sentence introductory paragraph, and closing complimentary sign-off** of a formal letter to an **unnamed Chair of a Regional Rail Franchise** opposing plans to close staffed station ticket offices.",
        modelAnswer:
          "Dear Sir or Madam,\n\nWere your franchise to shutter staffed ticket counters across regional stations this autumn, passengers who depend on human guidance — elderly commuters, visually impaired travellers, and first-time rail users — would be quietly excluded from public transport. Automating every concourse into glass touchscreens does not modernise a civic network; it transfers operational costs directly onto the public least able to absorb them. I would urge your board to halt these closures before accessibility becomes an afterthought.\n\nYours faithfully,\nPriya Subramanian",
        markScheme: [
          {
            point: "Opens with 'Dear Sir or Madam,' and pairs it strictly with 'Yours faithfully,'",
            keywords: ["yours faithfully"],
          },
          {
            point: "Establishes courteous yet resolute institutional register (diplomatic modality such as 'would urge' or formal subjunctive 'Were your franchise to')",
            keywords: ["were your", "would urge", "board", "franchise", "reconsider", "halt"],
          },
          {
            point: "Specifies vulnerable passenger groups harmed by removing human staff (elderly, visually impaired, disabled, first-time users)",
            keywords: ["elderly", "visually impaired", "disabled", "vulnerable", "accessibility", "guidance"],
          },
          {
            point: "Deploys controlled architectural punctuation or antithesis (paired em-dashes, semicolon antithesis, or colon)",
            keywords: ["does not modernise", "touchscreens", "transfers", "civic network", "concourse", "excluded"],
          },
        ],
        hints: [
          "The Chair's personal name is NOT supplied — check the never-two-S's rule for both salutation and sign-off.",
          "Show diplomatic steel: challenge the policy firmly through accessibility impact and formal modality rather than insulting rail executives.",
        ],
        commonError:
          "Opening 'Dear Sir or Madam,' and accidentally signing off 'Yours sincerely,' or opening aggressively ('Your greedy company clearly hates elderly people').",
      },
      {
        id: "lang-p2-directed-p3-q05",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "transforming-source-material",
        question:
          "Read this Section A stimulus extract:\n> *Source D (Local Food-Bank Report): 'Parcel requests from working households with two employed parents rose by 42% between 2021 and 2024.'*\n\nWrite a **headline, one-sentence strapline, and 2–3 sentence opening hook** for a **broadsheet newspaper article** examining in-work hardship. Transform the evidence cleanly without verbatim 4-word lifting or citing 'Source D'.",
        modelAnswer:
          "TWO PAYSLIPS, ONE EMPTY CUPBOARD\nWhen full-time employment no longer guarantees a warm evening meal, the social contract behind British work has quietly snapped.\n\nAcross town-centre distribution halls, volunteers report a stark shift in the queues forming before dusk: over the past three years, emergency grocery parcels for dual-income families have surged by more than two-fifths. Hard work was once advertised as an unfailing shield against hunger; today, spiralling rents and utility tariffs erode wages before Friday arrives.",
        markScheme: [
          {
            point: "Includes an authentic broadsheet headline and distinct one-sentence strapline distilling the paradox of in-work poverty",
            keywords: ["payslips", "cupboard", "social contract", "warm", "guarantees", "employment", "hardship"],
          },
          {
            point: "Translates '42%' and '2021–2024' naturally (e.g. 'more than two-fifths', 'over forty percent', 'past three years') without 4-word lifting",
            keywords: ["two-fifths", "forty percent", "three years", "surged", "climbed"],
          },
          {
            point: "Attributes evidence naturally in public discourse (e.g. 'volunteers', 'charities', 'community pantries') with zero 'Source D' citation",
            keywords: ["volunteers", "charities", "pantries", "distribution", "queues"],
          },
          {
            point: "Deploys controlled broadsheet rhetoric (colon reveal, semicolon antithesis, or active dynamic verbs like 'erode')",
            keywords: ["erode", "shield", "spiralling", "tariffs", "stark shift", "snapped"],
          },
        ],
        hints: [
          "Craft a sharp broadsheet Headline + 1-line Strapline highlighting the contradiction of two wages still failing to feed a family.",
          "Convert '42%' into 'more than two-fifths' and replace 'Source D' with 'volunteers' or 'community food charities'.",
        ],
        commonError:
          "Writing 'Source D shows parcel requests from working households rose by 42%' — breaking broadsheet genre and lifting verbatim wording.",
      },
      {
        id: "lang-p2-directed-p3-q06",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "cohesive-discourse-counterargument",
        question:
          "Paragraph 2 of a formal persuasive essay defending **compulsory arts subjects (music, art, drama) up to age sixteen** ends:\n> *'…reducing adolescence to an assembly line of testable formulae.'*\n\nWrite a **3–4 sentence Paragraph 3** that opens with a **lexical echo transition** (zero *Firstly / Secondly / Furthermore*) and argues that creative disciplines build analytical and civic strengths prized far beyond the studio.",
        modelAnswer:
          "Yet an assembly-line curriculum built solely around testable formulae rarely produces the nimble thinkers a volatile economy actually demands. Rehearsing a play, critiquing a composition, or drafting an architectural sketch trains young minds to tolerate ambiguity, revise flawed assumptions, and collaborate under pressure. Far from distracting pupils from scientific or commercial rigour, sustained studio craft sharpens lateral judgement, deepens empathetic communication, and equips future engineers and clinicians alike to solve problems no textbook has printed.",
        markScheme: [
          {
            point: "Opens with an explicit lexical echo picking up 'assembly line' or 'testable formulae' from Paragraph 2 (no 'Firstly/Secondly/Furthermore')",
            keywords: ["assembly-line", "assembly line", "formulae", "testable"],
          },
          {
            point: "Explains concrete transferable cognitive or collaborative skills built through creative study",
            keywords: ["ambiguity", "collaborate", "lateral", "judgement", "assumptions", "problem", "resilience"],
          },
          {
            point: "Links creative education to wider professions or civic/scientific rigour in formal essay register",
            keywords: ["engineers", "clinicians", "economy", "rigour", "scientific", "commercial", "thinkers"],
          },
          {
            point: "Uses assured syntactic craft (escalating tricolon, parallel verb clauses, or contrastive framing)",
            keywords: ["sharpens", "deepens", "equips", "far from", "nimble", "textbook"],
          },
        ],
        hints: [
          "Lift the closing phrase 'assembly line' or 'testable formulae' directly into your opening sentence to stitch the paragraphs together.",
          "Show how studio habits (handling ambiguity, iterating, collaborating) strengthen careers outside art itself, finishing on an escalating tricolon.",
        ],
        commonError:
          "Opening with 'Secondly, another reason arts matter is...' or lapsing into vague claims ('art is fun and relaxing') instead of analytical essay prose.",
      },
      {
        id: "lang-p2-directed-p3-q07",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "stylistic-polish-spag-marks",
        question:
          "Identify **two distinct technical or register errors** in this draft sentence from a formal letter to a Borough Mayor, then rewrite it to **Grade-9 standard** incorporating the **formal subjunctive** and a **colon or semicolon**:\n> *'If the borough closes it's community allotments, local resident's health will totally suffer, obesity costs will skyrocket.'*",
        modelAnswer:
          "Errors diagnosed: (1) Two apostrophe mistakes — 'it's' wrongly inserts an apostrophe into possessive 'its', and singular 'resident's' should be plural possessive 'residents''. (2) A comma splice joins two independent clauses ('health will totally suffer, obesity costs will skyrocket') alongside informal colloquialisms ('totally', 'skyrocket').\n\nGrade-9 rewrite: Were the borough to close its community allotments, local residents' wellbeing would inevitably decline: preventative outdoor activity would vanish just as municipal healthcare pressures intensified.",
        markScheme: [
          {
            point: "Diagnoses both apostrophe errors accurately (possessive 'its' without apostrophe; plural possessive 'residents'')",
            keywords: ["apostrophe", "possessive", "plural", "residents'"],
          },
          {
            point: "Diagnoses the comma splice (and informal register/slang such as 'totally' or 'skyrocket')",
            keywords: ["comma splice", "independent clauses", "colloquial", "informal", "slang"],
          },
          {
            point: "Rewrites using accurate formal subjunctive ('Were the borough to close...' or 'that allotments be...')",
            keywords: ["were the borough", "be preserved", "were the council"],
          },
          {
            point: "Repairs the splice cleanly with a colon or semicolon and elevates lexis/modality ('inevitably', 'wellbeing', 'preventative', 'municipal')",
            keywords: ["inevitably", "wellbeing", "preventative", "municipal", "intensified", "decline"],
          },
        ],
        hints: [
          "Audit apostrophes first ('it's' vs 'its', singular vs plural 'residents''), then check the second comma between two full clauses.",
          "Open your Grade-9 rewrite with 'Were the borough to...' and replace the spliced comma with a colon spotlight reveal or semicolon.",
        ],
        commonError:
          "Spotting only the slang word 'totally' while missing the hidden 'it's / residents'' apostrophe errors or leaving the comma splice unrepaired.",
      },
      {
        id: "lang-p2-directed-p3-q08",
        kind: "written",
        difficulty: "challenge",
        marks: 5,
        guideRef: "rhetorical-precision-ethos-logos-pathos",
        question:
          "Write a **4–5 sentence body paragraph** for a **live speech to sixth-formers and parents** advocating for **year-round youth evening bus routes**. Deliberately combine **Ethos**, causal **Logos**, restrained **Pathos**, **anaphora**, and **litotes**.",
        modelAnswer:
          "Having watched friends turn down hospital café shifts and evening theatre rehearsals for three winters straight, I know how quickly an unlit timetable shrinks ambition. Without reliable buses after seven, shift-work wages vanish; without reliable buses after seven, rural study groups fold; without reliable buses after seven, entire outer estates are cut adrift from town life. Picture a seventeen-year-old apprentice folding her apron at nine o'clock, peering down an empty high street while her taxi fare swallows half an evening's pay. Expecting young people to build independence on a timetable that stops at dusk is scarcely a blueprint for regional opportunity.",
        markScheme: [
          {
            point: "Establishes authentic Ethos through grounded community observation or fair-minded insider voice",
            keywords: ["watched", "winters", "experience", "witnessed", "community", "first-hand", "recognise"],
          },
          {
            point: "Builds causal Logos linking evening buses to employment wages, study access, or local economic vitality",
            keywords: ["shifts", "wages", "rehearsals", "study", "estates", "opportunity", "regional"],
          },
          {
            point: "Creates restrained Pathos through one specific, dignified concrete human snapshot (no melodrama)",
            keywords: ["apron", "empty", "taxi", "peering", "rain", "unlit", "dusk", "apprentice"],
          },
          {
            point: "Deploys deliberate anaphora repeating an opening phrase across successive clauses",
            keywords: ["without reliable", "every cancelled", "when evening", "no bus"],
          },
          {
            point: "Includes cool litotes (ironic understatement negating the opposite, e.g. 'scarcely a blueprint', 'hardly a triumph')",
            keywords: ["scarcely", "hardly", "not exactly", "far from a triumph"],
          },
        ],
        hints: [
          "Open with lived insider observation for Ethos, then launch three parallel clauses starting with the exact same words (anaphora) for causal Logos.",
          "Follow with one quiet concrete portrait (Pathos), and close with cool ironic understatement ('scarcely a blueprint...' — litotes).",
          "Keep spoken cadence audible throughout — avoid formal essay stiffness or stage directions.",
        ],
        commonError:
          "Stacking shrill emotional adjectives instead of one quiet concrete detail for Pathos, or confusing hyperbole ('the worst scandal ever') with litotes ('scarcely a blueprint').",
      },
      {
        id: "lang-p2-directed-p3-q09",
        kind: "written",
        difficulty: "challenge",
        marks: 5,
        guideRef: "cohesive-discourse-counterargument",
        question:
          "Read this opposing view from a Section A stimulus pack on **restricting petrol leaf-blowers in residential streets**:\n> *Source E (Municipal Parks Contractor): 'Electric alternatives require heavier battery packs and extend autumn clearance shifts by ninety minutes per park.'*\n\nWrite a **4–5 sentence Paragraph 4 preemptive steelman concession-and-rebuttal** for a **formal letter to your Local MP**, transforming Source E naturally without mentioning 'Source E' and pivoting onto public-health and noise harms.",
        modelAnswer:
          "Admittedly, groundskeeping teams face genuine logistical pressures each autumn: transitioning to battery-powered blowers adds harness weight and stretches park-clearance schedules by an hour and a half per site. Nobody advocating quieter streets wishes to burden outdoor maintenance crews unfairly. Yet treating a modest scheduling adjustment as an insurmountable barrier overlooks a steeper civic cost: two-stroke petrol blowers emit dense particulate fumes directly at pavement height while subjecting shift-working nurses, infants, and homebound residents to relentless morning decibels. Investing in lightweight rechargeable fleets and staggered rotas protects both park staff and neighbourhood health simultaneously.",
        markScheme: [
          {
            point: "Opens with a formal concessive frame ('Admittedly', 'Granted', 'It would be disingenuous to deny')",
            keywords: ["admittedly", "granted", "disingenuous", "undeniably", "recognise"],
          },
          {
            point: "Steelmans operational pressures fairly (equipment weight, longer autumn clearance time) without citing 'Source E' or 4-word lifting",
            keywords: ["groundskeeping", "harness", "hour and a half", "schedules", "crews", "logistical", "maintenance"],
          },
          {
            point: "Executes a sharp adversative rebuttal pivot ('Yet', 'However', 'Nevertheless')",
            keywords: ["yet", "however", "nevertheless", "overlooks", "false dichotomy"],
          },
          {
            point: "Counters with concrete public-health and noise logic (particulate fumes, decibels, vulnerable residents)",
            keywords: ["fumes", "particulate", "emissions", "decibels", "nurses", "infants", "health"],
          },
          {
            point: "Proposes a constructive, diplomatic resolution suited to an MP using formal punctuation/syntax",
            keywords: ["rotas", "staggered", "rechargeable", "simultaneously", "investing", "fleets"],
          },
        ],
        hints: [
          "Transform 'ninety minutes' into 'an hour and a half' and 'Municipal Parks Contractor' into 'groundskeeping teams' — never cite 'Source E'!",
          "Grant workers' physical strain honestly first ('Admittedly...'), then pivot with 'Yet...' onto fumes and acoustic harm.",
          "End like a persuasive constituent writing to an MP: pair critique with a realistic solution (staggered rotas / modern fleets).",
        ],
        commonError:
          "Calling parks contractors 'lazy' (strawmanning) or writing 'In Source E, ninety minutes per park is mentioned' (breaking genre and lifting verbatim).",
      },
      {
        id: "lang-p2-directed-p3-q10",
        kind: "written",
        difficulty: "challenge",
        marks: 6,
        guideRef: "stylistic-polish-spag-marks",
        question:
          "Write a **5–6 sentence opening section** of an **open letter published in a national broadsheet** addressed to the **Chief Executive of a Fast-Fashion Retailer** (*Dear Chief Executive,* — opening only) challenging disposable clothing overproduction. Demonstrate:\n1. **Dual-audience control** (holding the executive accountable before watching public readers),\n2. **Unmasking a corporate euphemism** paired with **active voice**,\n3. **Paired parenthetical em-dashes**,\n4. **Balanced semicolon antithesis**,\n5. A **controlled 3–5 word short impact sentence**.",
        modelAnswer:
          "Dear Chief Executive,\n\nAcross Britain this weekend, millions of newspaper readers will recognise your brand's latest billboard slogan promising 'affordable seasonal refresh' — a sleek euphemism masking garments engineered to unravel after four washes. Your supply-chain directors flood high streets with fifty-two micro-collections a year, while textile landfills overseas absorb the synthetic surplus. The independent audit you commissioned — tucked quietly onto page forty-eight of your annual report — confirmed that barely two percent of returned polyester is ever spun into fresh thread. Responsible retail does not measure success by disposal speed; it measures stewardship by durability and fair wages. That excuse has expired.",
        markScheme: [
          {
            point: "Establishes dual-audience open-letter voice (addresses 'Dear Chief Executive' / 'your brand' directly while invoking public readers)",
            keywords: ["chief executive", "newspaper readers", "your brand", "your supply", "public"],
          },
          {
            point: "Quotes and unmasks a sterile corporate euphemism in contrast to physical reality",
            keywords: ["euphemism", "slogan", "unravel", "disposable", "landfills", "surplus"],
          },
          {
            point: "Deploys dynamic active voice pinning responsibility onto named corporate agents ('supply-chain directors flood')",
            keywords: ["directors", "executives", "flood", "engineered", "boardroom", "profit"],
          },
          {
            point: "Uses paired parenthetical em-dashes cleanly enclosing a sharp ironic qualification",
            keywords: ["tucked quietly", "page forty-eight", "annual report", "barely two percent"],
          },
          {
            point: "Constructs symmetrical antithesis across a semicolon ('does not measure...; it measures...')",
            keywords: ["does not measure", "durability", "stewardship", "disposal speed"],
          },
          {
            point: "Lands a stark 3–5 word short impact sentence for judicial finality",
            keywords: ["excuse has expired", "nothing changed", "time has run", "mirage is over"],
          },
        ],
        hints: [
          "Open with 'Dear Chief Executive,' and speak to both the executive ('your board') and the national readership watching over your shoulder.",
          "Put a smooth marketing phrase in quotation marks ('seasonal refresh' / 'conscious capsule') and unmask it with an active verb.",
          "Insert a dry ironic aside inside paired dashes ('— tucked quietly onto page forty-eight —'), build a semicolon antithesis, and snap shut with 3–5 blunt words.",
        ],
        commonError:
          "Forgetting the public overhearing audience of an open letter, leaving one dash unclosed, or lapsing into agentless passive voice ('Clothes were dumped in landfills').",
      },
    ],
  },
  {
    id: "lang-p2-directed-p4",
    title: "Written Paper 4: Rebuttal Architecture, Tone Modulation & Grade-9 Editing",
    questions: [
      {
        id: "lang-p2-directed-p4-q01",
        kind: "written",
        difficulty: "warmup",
        marks: 2,
        guideRef: "adapting-form-audience-purpose",
        question:
          "Explain the **never-two-S's rule** for Paper 2 Section B formal letters, giving **one accurate named-recipient example** and **one accurate unnamed-recipient example**.",
        modelAnswer:
          "Under the never-two-S's rule, you never pair 'Sir' with 'sincerely': an unnamed formal salutation such as 'Dear Sir or Madam,' (or 'Dear Editor,') always closes with 'Yours faithfully,'. Conversely, when you address a named recipient using a title and surname — such as 'Dear Dr Patel,' — you close strictly with 'Yours sincerely,'.",
        markScheme: [
          {
            point: "Explains unnamed salutation pairing ('Dear Sir or Madam,' / 'Dear Editor,' -> 'Yours faithfully,') without pairing two S's",
            keywords: ["yours faithfully", "dear sir or madam", "dear editor", "unnamed"],
          },
          {
            point: "Explains named recipient pairing (e.g. 'Dear Dr Patel,' / 'Dear Ms Chen,' -> 'Yours sincerely,')",
            keywords: ["yours sincerely", "named", "surname", "title"],
          },
        ],
        hints: [
          "Check which salutation starts with 'Sir' — that one must NEVER pair with 'sincerely'.",
          "Supply one clear example of each pair, checking spelling and capitalisation.",
        ],
        commonError:
          "Reversing the rule ('Dear Sir or Madam' -> 'Yours sincerely') or writing informal closures like 'Kind regards' for an official Paper 2B formal letter.",
      },
      {
        id: "lang-p2-directed-p4-q02",
        kind: "written",
        difficulty: "warmup",
        marks: 3,
        guideRef: "stylistic-polish-spag-marks",
        question:
          "Explain precisely what makes this sentence a **comma splice**, then demonstrate **three distinct grammatical repairs** suitable for formal Paper 2B prose:\n> *'Evening libraries offer warm study tables, rural teenagers rely on them during winter mocks.'*",
        modelAnswer:
          "This is a comma splice because two complete independent clauses ('Evening libraries offer warm study tables' and 'rural teenagers rely on them during winter mocks') are joined solely by a bare comma with no conjunction. Three valid repairs are: (1) Semicolon balance: 'Evening libraries offer warm study tables; rural teenagers rely on them during winter mocks.' (2) Colon causal spotlight: 'Evening libraries offer warm study tables: rural teenagers depend on that quiet sanctuary during winter mocks.' (3) Coordinating conjunction or full stop: 'Evening libraries offer warm study tables, and rural teenagers rely on them during winter mocks.'",
        markScheme: [
          {
            point: "Defines the fault accurately: two independent clauses joined only by a bare comma with no conjunction",
            keywords: ["independent clauses", "bare comma", "no conjunction", "standalone"],
          },
          {
            point: "Demonstrates an accurate architectural punctuation repair (semicolon or colon)",
            keywords: ["semicolon", "colon", "sanctuary"],
          },
          {
            point: "Demonstrates a distinct third repair using a full stop or conjunction ('and', 'so', 'because', 'which')",
            keywords: ["conjunction", "full stop", "and rural", "because", "so rural"],
          },
        ],
        hints: [
          "Explain why the comma fails grammatically by testing whether each half can stand alone as a sentence.",
          "Show three genuinely different grammatical fixes: e.g. semicolon, colon, and conjunction or full stop.",
        ],
        commonError:
          "Inserting ', however,' between the clauses — which still commits a comma splice because 'however' is a conjunctive adverb rather than a coordinating conjunction!",
      },
      {
        id: "lang-p2-directed-p4-q03",
        kind: "written",
        difficulty: "core",
        marks: 3,
        guideRef: "cohesive-discourse-counterargument",
        question:
          "Explain why placing a **concession inside an opening subordinate clause** and **your core thesis inside the closing main clause** (*'Although X…, Y…'*) strengthens persuasive impact more than reversing the order. Illustrate your answer with **one original sentence** defending subsidised school theatre trips.",
        modelAnswer:
          "English sentence architecture places natural end-focus weight on the closing main clause: whatever lands last lingers strongest in a reader's judgement. Tucking the financial concession inside an opening subordinate clause ('Although…') demonstrates fair-minded ethos while grammatically subordinating the objection beneath your winning claim. Example: 'Although coach hire and matinee tickets undeniably stretch departmental budgets, subsidised theatre visits ignite literary imagination for pupils who might otherwise never step inside an auditorium.'",
        markScheme: [
          {
            point: "Explains syntactic end-focus (the closing main clause carries emphasis and lingers in the reader's memory)",
            keywords: ["end-focus", "lingers", "main clause", "emphasis", "weight", "last"],
          },
          {
            point: "Explains how the opening subordinate clause subordinates the opposing concern while preserving fair ethos",
            keywords: ["subordinate", "subordinating", "ethos", "fair", "concession"],
          },
          {
            point: "Provides a grammatically watertight illustrative sentence placing trip costs first and educational/cultural benefit in the closing main clause",
            keywords: ["matinee", "auditorium", "theatre", "coach", "budgets", "imagination", "cultural"],
          },
        ],
        hints: [
          "Recall the guide's syntactic principle of 'end-focus': compare which idea echoes last in the reader's ear.",
          "Make sure your original example uses a comma (never a semicolon!) after the opening 'Although...' clause.",
        ],
        commonError:
          "Writing 'Although coach hire is expensive; theatre trips matter' — putting a semicolon after a dependent 'Although' clause is a punctuation blunder.",
      },
      {
        id: "lang-p2-directed-p4-q04",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "transforming-source-material",
        question:
          "Read two Section A stimulus snippets on **coastal erosion**:\n- *Source A (1958 Postcard Archive): 'Families lined the timber promenade three deep to watch the August regatta.'*\n- *Source C (2024 Environment Briefing): '23% of cliff-top footpaths along the eastern coast have been closed due to rapid storm retreat.'*\n\nSynthesise **both sources** into a **3–4 sentence opening hook** for a **discursive essay** arguing for urgent national coastal defence investment (zero verbatim 4-word lifting, zero *Source A/C* citations).",
        modelAnswer:
          "Postwar photographs of eastern seaside towns capture crowded timber walkways brimming with summer crowds watching sailing regattas below steady chalk cliffs. Nearly seven decades on, environmental monitors warn that nearly a quarter of those eastern cliffside trails have been cordoned off as winter surges chew ever deeper inland. When a nation treats its receding shoreline as a parish housekeeping bill rather than strategic infrastructure, heritage disappears tide by tide. Protecting vulnerable coastal communities demands sustained national investment before maps are redrawn permanently.",
        markScheme: [
          {
            point: "Transforms the 1958 seaside heritage naturally without citing 'Source A' or copying 4-word runs",
            keywords: ["postwar", "photographs", "walkways", "sailing", "chalk cliffs", "seven decades"],
          },
          {
            point: "Converts '23%' into fluent prose scale ('nearly a quarter') and attributes naturally ('environmental monitors') without citing 'Source C'",
            keywords: ["nearly a quarter", "almost a quarter", "monitors", "cordoned", "surges"],
          },
          {
            point: "Synthesises historical vibrancy directly against modern erosion within one unified argument",
            keywords: ["receding", "shoreline", "tide", "inland", "maps", "redrawn"],
          },
          {
            point: "Maintains pure formal essay form and thesis authority (no headline, no salutation, analytical register)",
            keywords: ["strategic infrastructure", "national investment", "communities", "parish", "heritage"],
          },
        ],
        hints: [
          "Remember this is a formal essay: NO headline, NO strapline, NO 'Dear Sir'!",
          "Convert '23%' into 'nearly a quarter' and bridge mid-century vibrancy directly into today's storm retreat.",
        ],
        commonError:
          "Treating the two sources in separate mechanical summaries ('Source A describes 1958... Source C states 23%...') instead of synthesising past and present seamlessly.",
      },
      {
        id: "lang-p2-directed-p4-q05",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "rhetorical-precision-ethos-logos-pathos",
        question:
          "Rewrite this shrill, checklist-stuffed paragraph from an article opposing **ultra-processed school vending machines** into a **3–4 sentence Grade-9 sequence** featuring an **escalating tricolon**, **chiasmus**, and a **sustained medical/nutritional semantic field** (zero fake statistics or shouting):\n> *'Vending machines are evil, disgusting, and horrible! 99% of doctors hate fizzy sugar drinks because they ruin kids' brains!!'*",
        modelAnswer:
          "Installing rows of neon sugar dispensers beside school dining halls quietly prescribes a chronic afternoon energy crash. Ultra-processed snacks spike adolescent fatigue, erode classroom concentration, and normalise preventable metabolic illness before pupils reach adulthood. If schools exist to nourish young minds rather than sedate them, we must design environments that cultivate healthy habits rather than letting addictive habits design our school environments.",
        markScheme: [
          {
            point: "Strips away fake statistics ('99% of doctors'), synonym stacking ('evil, disgusting, horrible'), and double exclamation marks",
            keywords: ["ultra-processed", "dispensers", "adolescent", "neon"],
          },
          {
            point: "Builds a genuine escalating tricolon widening from individual focus to classroom to lifelong public health",
            keywords: ["spike", "erode", "normalise", "concentration", "adulthood", "illness"],
          },
          {
            point: "Executes AB -> BA chiasmus mirror inversion accurately",
            keywords: ["environments that cultivate", "habits design our", "healthy habits", "nourish"],
          },
          {
            point: "Sustains a cohesive medical/nutritional semantic field across sentences (e.g. 'prescribes', 'chronic', 'metabolic', 'sedate', 'nourish')",
            keywords: ["prescribes", "chronic", "metabolic", "sedate", "preventable", "addictive"],
          },
        ],
        hints: [
          "Cut '99% of doctors' and '!!' completely — replace shouting with clinical precision ('prescribes', 'chronic', 'metabolic').",
          "Build a 3-verb tricolon zooming from student → classroom → adult health, then finish on an AB → BA mirror inversion (chiasmus).",
        ],
        commonError:
          "Replacing 'evil, disgusting, horrible' with three fancier synonyms ('atrocious, dreadful, appalling') instead of genuinely escalating conceptual scope.",
      },
      {
        id: "lang-p2-directed-p4-q06",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "adapting-form-audience-purpose",
        question:
          "Write a **4–5 sentence body extract** from a **live speech to fellow Year 11 students** encouraging them to volunteer for a **Saturday morning neighbourhood park clean-up**. Calibrate register for **warm peer solidarity in ambitious Standard English** — zero slang, zero stage directions, zero patronising lecturing — sustaining an **oral contract** throughout.",
        modelAnswer:
          "Look around this hall for a second: after five days buried in past papers and revision flashcards, most of us spend Saturday morning scrolling aimlessly on our sofas while pretending to rest. Yet ninety minutes down at Riverside Park — clearing tangled wrappers from the football pitches and repainting the weathered benches we actually use every summer — trades screen fatigue for something genuinely tangible. What do we really sacrifice? Barely one lazy morning lie-in, in exchange for reclaiming the only free green space our year group shares. Bring a pair of gardening gloves, bring a friend, and meet us at the north gate at nine.",
        markScheme: [
          {
            point: "Sustains live oral contract through direct room address and inclusive peer pronouns ('Look around this hall', 'us', 'our year group')",
            keywords: ["hall", "most of us", "our year group", "meet us", "north gate"],
          },
          {
            point: "Deploys shared Year 11 touchpoints (past papers, flashcards, weekend scrolling, local pitches) in accurate Standard English without slang or scolding",
            keywords: ["past papers", "flashcards", "scrolling", "pitches", "benches", "screen fatigue"],
          },
          {
            point: "Uses spoken rhetorical rhythm (paired em-dashes, hypophora, or anaphora) with zero bracketed stage directions",
            keywords: ["barely one", "tangible", "sacrifices", "sacrifice", "bring a"],
          },
          {
            point: "Lands an energetic, specific imperative call to action (avoiding 'Thank you for listening')",
            keywords: ["gloves", "meet", "bring", "reclaiming", "nine"],
          },
        ],
        hints: [
          "Speak as a classmate ('most of us', 'our year group'), never as a grumpy adult lecturing lazy teenagers.",
          "Anchor listeners back in the hall, use crisp Standard English (zero 'vibes' or 'lowkey'), and close on a concrete imperative call to action.",
        ],
        commonError:
          "Using teenage slang ('lowkey', 'gonna', 'chilling'), inserting '[smiles at audience]', or closing with the limp cliché 'Thank you for listening to my speech.'",
      },
      {
        id: "lang-p2-directed-p4-q07",
        kind: "written",
        difficulty: "core",
        marks: 4,
        guideRef: "stylistic-polish-spag-marks",
        question:
          "Polish this bloated, passive draft intended for a **broadsheet opinion column** advocating a **four-day working week**. Strip out **thesaurus stuffing**, **agentless passive voice**, and **redundant adverbs**, and incorporate a **Colon Spotlight Reveal**:\n> *'Productivity metrics were catastrophically decimated very badly when archaic corporate overlords forced exhausted human capital to endure superfluous Friday bureaucratic drudgery.'*",
        modelAnswer:
          "Employers who confuse office attendance with genuine output quietly erode their own teams' focus. Stretching forty hours of work across five fatigued days clogs diaries with performative meetings while draining creative momentum. Across dozens of British trials, shorter schedules exposed one unmistakable truth: rested staff accomplish more in four focused days than burnt-out teams manage in five.",
        markScheme: [
          {
            point: "Eliminates thesaurus bloat and redundant adverbs ('catastrophically decimated very badly', 'human capital', 'corporate overlords')",
            keywords: ["attendance", "output", "schedules", "focused", "burnt-out", "fatigued"],
          },
          {
            point: "Restores dynamic active voice with clear institutional agents ('Employers who confuse...', 'shorter schedules exposed')",
            keywords: ["employers", "managers", "firms", "confuse", "exposed", "accomplish"],
          },
          {
            point: "Selects muscular single precision verbs ('erode', 'clogs', 'draining') instead of verb+adverb clutter",
            keywords: ["erode", "clogs", "draining", "performative", "momentum"],
          },
          {
            point: "Deploys a grammatically watertight Colon Spotlight Reveal after a complete main clause",
            keywords: ["unmistakable truth", "rested staff", "four focused days", "trials"],
          },
        ],
        hints: [
          "Ask WHO is forcing long hours? Make 'Employers' or 'Managers' the active grammatical subject.",
          "Replace inflated nouns ('human capital', 'bureaucratic drudgery') with crisp broadsheet precision ('rested staff', 'performative meetings') and end on a complete clause + colon reveal.",
        ],
        commonError:
          "Swapping one batch of pretentious synonyms for another ('remunerated personnel') or putting the colon after an incomplete verb ('trials revealed:').",
      },
      {
        id: "lang-p2-directed-p4-q08",
        kind: "written",
        difficulty: "challenge",
        marks: 5,
        guideRef: "transforming-source-material",
        question:
          "Read this neutral Section A fact:\n> *Source B (Education Ministry Data): 'Replacing printed textbooks with school-issued tablets cuts paper expenditure by £19,000 per secondary school annually.'*\n\nDemonstrate how **framing owns the fact** by writing **two contrasting 2–3 sentence paragraphs** transforming the exact same figure (zero 4-word lifting, zero *Source B* citations):\n- **Paragraph A (Tech-reform broadsheet column):** frame the saving as smart modernisation.\n- **Paragraph B (Formal letter to school governors opposing screen-only learning):** flip the identical saving to expose hidden cognitive or equity costs.",
        modelAnswer:
          "Paragraph A (Broadsheet column): Redirecting nearly twenty thousand pounds a year from crumbling photocopiers and outdated paperbacks into cloud-updated tablets frees schools to fund science equipment and bursaries instead. Clinging to heavy print runs when digital editions update overnight confuses sentimental nostalgia with educational rigour.\n\nParagraph B (Formal letter to governors): Were the Board to trade printed books solely to trim nineteen thousand pounds from annual stationery bills, our classrooms would confront a false economy: glare-induced fatigue, fragile batteries, and unequal home broadband quietly undermine sustained concentration. True stewardship weighs a modest ledger saving against the deeper cognitive calm of an unlit paper page.",
        markScheme: [
          {
            point: "Re-forges '£19,000 annually' naturally in both paragraphs ('nearly twenty thousand pounds', 'nineteen thousand pounds') without 4-word lifting or 'Source B'",
            keywords: ["twenty thousand", "nineteen thousand", "stationery", "photocopiers"],
          },
          {
            point: "Paragraph A frames the saving constructively in urbane broadsheet register (e.g. funding labs/bursaries, instant updates, rejecting nostalgia)",
            keywords: ["bursaries", "equipment", "nostalgia", "rigour", "cloud", "modern"],
          },
          {
            point: "Paragraph B flips the exact saving into a false economy highlighting cognitive or equity drawbacks (screen fatigue, repair costs, broadband gaps)",
            keywords: ["false economy", "fatigue", "broadband", "concentration", "cognitive", "batteries"],
          },
          {
            point: "Clearly distinguishes broadsheet columnist voice (Paragraph A) from diplomatic governor-letter voice (Paragraph B, e.g. 'Were the Board to', 'stewardship')",
            keywords: ["were the board", "stewardship", "ledger", "governors", "classrooms"],
          },
          {
            point: "Deploys controlled rhetorical syntax across the contrast (colon reveal, antithesis, or formal subjunctive)",
            keywords: ["confuses", "weighs", "unlit", "paper page", "undermine"],
          },
        ],
        hints: [
          "Never alter the £19,000 fact — keep it honest in both paragraphs while completely reversing its moral lens!",
          "Make Paragraph A sound crisp and journalistic (broadsheet column) and Paragraph B sound diplomatic and institutional (letter to governors using 'Were the Board to...').",
        ],
        commonError:
          "Changing the statistic in Paragraph B to contradict Paragraph A, or writing both paragraphs in the exact same neutral voice without genre contrast.",
      },
      {
        id: "lang-p2-directed-p4-q09",
        kind: "written",
        difficulty: "challenge",
        marks: 5,
        guideRef: "cohesive-discourse-counterargument",
        question:
          "A speech to a **Town Council** defending a **community repair workshop and tool library** opened in Paragraph 1 with:\n> *'On the oak workbench at the back of Maple Street Hall rests a thirty-year-old brass kettle — rescued from landfill last winter by a retired electrician and a sixteen-year-old apprentice.'*\n\nWrite a **5-sentence Paragraph 5 cyclical peroration** that:\n1. Executes a **transformed cyclical callback** to the oak workbench and brass kettle,\n2. Avoids *'In conclusion'* and *'Thank you for listening'*,\n3. Deploys **anaphora or epistrophe**,\n4. Includes a **controlled short impact sentence**,\n5. Ends on a resolute **imperative call to vote/act**.",
        modelAnswer:
          "Think back to that thirty-year-old brass kettle resting on the oak workbench at Maple Street Hall — no longer scrap metal bound for a skip, but living proof of what happens when generations share skill instead of waste. Every mended hinge keeps cash in a family's pocket; every mended appliance slows our throwaway tide; every mended object reminds young people that craft still matters. Close those doors next spring, and a spreadsheet gains a footnote while a town loses its hands. That bargain fails us all. Vote tonight to keep the workbench lit, the tool shelves stocked, and our neighbourhood's future repairable.",
        markScheme: [
          {
            point: "Executes a transformed cyclical callback to the oak workbench and brass kettle, elevating them into symbols of civic stewardship",
            keywords: ["brass kettle", "oak workbench", "maple street", "generations", "craft"],
          },
          {
            point: "Sustains live council-chamber oral register without mechanical clichés ('In conclusion', 'Thank you for listening')",
            keywords: ["think back", "tonight", "spreadsheet", "footnote", "neighbourhood"],
          },
          {
            point: "Deploys clear anaphora or epistrophe across successive clauses ('Every mended...')",
            keywords: ["every mended", "keep the", "share skill", "throwaway"],
          },
          {
            point: "Lands a controlled 3–5 word short impact sentence for rhythmic finality",
            keywords: ["bargain fails", "fails us all", "cannot afford", "choice is ours"],
          },
          {
            point: "Closes with a decisive imperative call to councillors ('Vote tonight to keep...')",
            keywords: ["vote tonight", "keep the workbench", "repairable", "stocked", "protect"],
          },
        ],
        hints: [
          "Revisit the brass kettle and oak workbench with deeper moral weight — what do they symbolise now after four paragraphs of argument?",
          "Build three rhythmic clauses starting with the exact same words ('Every mended...'), drop into a 5-word sentence, and end on a direct imperative ('Vote tonight...').",
        ],
        commonError:
          "Repeating Paragraph 1 word-for-word without deepening its meaning, or tacking 'In conclusion, thank you for listening to my speech' onto the final line.",
      },
      {
        id: "lang-p2-directed-p4-q10",
        kind: "written",
        difficulty: "challenge",
        marks: 6,
        guideRef: "rhetorical-precision-ethos-logos-pathos",
        question:
          "Write a **6-sentence formal persuasive essay extract** (no headline, no salutation) arguing that **public-service broadcasting must remain free from commercial advertising**. Synthesise:\n1. A **conceptual thesis opener**,\n2. A **steelman concession-and-rebuttal** addressing household licence-fee costs,\n3. **Negative-positive antithesis** across a **semicolon**,\n4. The **formal subjunctive**,\n5. **Hypophora**,\n6. **High-tariff academic vocabulary** spelled flawlessly (e.g. *indispensable*, *consensus*, *commodifies*, *unequivocally*, *privilege*).",
        modelAnswer:
          "Whether a democracy preserves one shared civic forum untouched by corporate sponsorship shapes the integrity of its public life. Granted, universal licence fees strain stretched household budgets at a moment when streaming platforms compete fiercely for every spare pound; yet dismantling public funding in favour of commercial breaks mistakes narrow consumer convenience for democratic independence. Public-service journalism is not an archaic luxury subsidised by unwilling viewers; it is an indispensable anchor of factual consensus. What happens once newsrooms answer solely to advertisers? Investigative rigour quietly retreats wherever sponsors grow uneasy. Were Parliament to surrender commercial-free broadcasting now, it would unequivocally sacrifice a civic privilege and commodify public trust beyond repair.",
        markScheme: [
          {
            point: "Opens directly with a poised conceptual essay thesis weighing civic principle (zero headline, strapline, or letter salutation)",
            keywords: ["democracy", "civic forum", "sponsorship", "integrity", "public life"],
          },
          {
            point: "Builds a fair steelman concession acknowledging licence-fee cost pressures ('Granted...' / 'Admittedly...') before pivoting with 'Yet' / 'However'",
            keywords: ["granted", "admittedly", "licence", "household", "streaming", "yet dismantling"],
          },
          {
            point: "Crafts Negative-Positive Antithesis balanced cleanly across a semicolon",
            keywords: ["not an archaic", "anchor", "unwilling viewers", "luxury"],
          },
          {
            point: "Deploys crisp hypophora (probing question immediately answered decisively)",
            keywords: ["answer solely", "advertisers", "investigative rigour", "sponsors"],
          },
          {
            point: "Incorporates the formal subjunctive accurately ('Were Parliament to surrender...' or 'that broadcasting be...')",
            keywords: ["were parliament", "were ministers", "were government", "be safeguarded"],
          },
          {
            point: "Integrates flawlessly spelled high-tariff academic vocabulary (e.g. 'indispensable', 'consensus', 'unequivocally', 'privilege', 'commodify')",
            keywords: ["indispensable", "consensus", "unequivocally", "privilege", "commodify", "commodifies"],
          },
        ],
        hints: [
          "Launch straight into an abstract conceptual thesis sentence — remember formal essays NEVER use headlines or 'Dear Sir'.",
          "Follow with 'Granted,... Yet...' on household licence fees, then a semicolon antithesis ('not X; it is Y'), hypophora, and 'Were Parliament to...' subjunctive.",
          "Audit your high-tariff spellings carefully: indispensable (-able), consensus (-sens-), unequivocally, privilege (no 'd').",
        ],
        commonError:
          "Adding a broadsheet headline to an essay task, misspelling high-tariff words ('indispensible', 'concensus', 'priviledge'), or leaving the question unanswered instead of writing true hypophora.",
      },
    ],
  },
];
