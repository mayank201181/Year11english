import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // =========================================================================
  // WRITTEN PAPER 3: Close Textual Craft, Props, Foils & Dramatic Irony
  // =========================================================================
  {
    id: "lit-inspector-calls-p3",
    title: "Written Paper 3",
    questions: [
      {
        kind: "written",
        id: "lit-inspector-calls-p3-q01",
        difficulty: "warmup",
        guideRef: "edwardian-1912-vs-1945-irony",
        marks: 2,
        question:
          "Read Arthur Birling's Act 1 predictions: *'The Germans don't want war. Nobody wants war... fiddlesticks!'* and *'there'll be peace and prosperity and rapid progress everywhere — except of course in Russia.'* Explain how Priestley uses **language and 1945 audience hindsight** here to undermine Birling. *(2 marks)*",
        modelAnswer:
          "Priestley deploys the flippant colloquial exclamation to make Birling sound foolishly complacent right before two global conflicts killed tens of millions, demolishing his credibility through sharp dramatic irony. Simultaneously, his casual aside about Russia rebounds against him because post-war spectators remember the 1917 Russian Revolution toppling tsarist autocracy, mocking Birling's delusion that industrial workers will stay permanently docile.",
        markScheme: [
          {
            point: "Analyses the colloquial dismissal ('fiddlesticks!') alongside WWI/WWII dramatic irony exposing Birling's foolish complacency.",
            keywords: ["colloquial", "complacent", "complacency", "flippant", "dramatic irony", "foolish", "conflicts"],
          },
          {
            point: "Connects the Russia remark to the 1917 Russian Revolution, ironising Birling's assumption that workers remain docile.",
            keywords: ["1917", "revolution", "tsarist", "autocracy", "communist", "docile", "workers"],
          },
        ],
        hints: [
          "Comment on the childish, trivialising tone of 'fiddlesticks!' contrasted against 1914–18 and 1939–45.",
          "Explain what major 1917 historical upheaval makes Birling's casual remark about Russia deeply ironic for a 1945 audience.",
        ],
        commonError:
          "Writing simply that 'Birling was wrong about war and Russia' without analysing the colloquial register ('fiddlesticks!') or naming the 1917 Russian Revolution and dramatic irony.",
        strategy: "Pair colloquial diction with specific 1912–1945 dramatic irony",
      },
      {
        kind: "written",
        id: "lit-inspector-calls-p3-q02",
        difficulty: "warmup",
        guideRef: "stagecraft-lighting-entrances",
        marks: 2,
        question:
          "Explain how Priestley uses the **engagement ring** as a visual stage prop to chart Sheila Birling's changing attitude from Act 1 (*'Now I really feel engaged'*) to Act 3 (*'No, not yet'*). *(2 marks)*",
        modelAnswer:
          "In Act 1, Sheila's delight on slipping on the ring signals naive materialist compliance, defining her adult identity through a patriarchal luxury token linking Birling and Crofts. By returning the jewellery in Act 2 and declining it again in Act 3 despite the hoax relief, Sheila asserts independent moral autonomy and refuses to restore an unchanged upper-class alliance.",
        markScheme: [
          {
            point: "Interprets Sheila's Act 1 acceptance of the ring as materialist passivity or patriarchal compliance.",
            keywords: ["materialist", "patriarchal", "compliance", "token", "naive", "passivity", "shallow"],
          },
          {
            point: "Explains her Act 2 return and Act 3 refusal as asserting moral independence and rejecting an unchanged status quo.",
            keywords: ["autonomy", "independence", "independent", "unchanged", "refuses", "declining", "alliance"],
          },
        ],
        hints: [
          "Contrast what accepting the ring symbolises about Act-1 Sheila with what handing it back symbolises in Acts 2 and 3.",
          "Remember she declines it a second time in Act 3 even after Gerald thinks everything is 'all right now'.",
        ],
        commonError:
          "Describing only the plot action ('Sheila puts the ring on and then takes it off') without explaining its symbolic shift from patriarchal materialism to moral autonomy.",
        strategy: "Track a single symbolic prop from Act 1 to Act 3",
      },
      {
        kind: "written",
        id: "lit-inspector-calls-p3-q03",
        difficulty: "core",
        guideRef: "capitalism-vs-social-responsibility",
        marks: 3,
        question:
          "Compare how Priestley makes Arthur Birling and Inspector Goole contest the meaning of the noun **'duty'** across Acts 1 and 2 (*'It's my duty to keep labour costs down'* versus *'No, thank you... I'm on duty'*). *(3 marks)*",
        modelAnswer:
          "Arthur Birling hijacks an ethical vocabulary to sanitise capitalist exploitation, narrowing moral obligation downward to shareholder profits and suppressed factory wages. Conversely, Inspector Goole reclaims the identical noun while refusing bourgeois port hospitality, keeping himself incorruptibly outside the Birlings' circle of privilege. Through this deliberate lexical echo across rival speakers, Priestley exposes the irreconcilable collision between private profit-maximisation and collective public service.",
        markScheme: [
          {
            point: "Explains how Birling perverts or narrows 'duty' into shareholder profit and wage exploitation.",
            keywords: ["hijacks", "perverts", "sanitise", "shareholder", "exploitation", "profit", "wages"],
          },
          {
            point: "Analyses Goole reclaiming 'duty' while declining port hospitality to remain outside bourgeois patronage.",
            keywords: ["reclaims", "hospitality", "port", "incorruptibly", "privilege", "patronage", "outsider"],
          },
          {
            point: "Connects the repeated keyword across speakers to Priestley's ideological clash between capitalism and socialism / public service.",
            keywords: ["lexical", "collision", "ideological", "public service", "collective", "socialism", "contrast"],
          },
        ],
        hints: [
          "Ask *to whom* Birling owes his 'duty' versus *to whom* Goole owes his 'duty'.",
          "Note the visual stagecraft too: Goole says 'I'm on duty' specifically while declining Birling's offer of vintage port.",
        ],
        commonError:
          "Treating 'I'm on duty' as a routine realistic police rule without linking it back to Birling's Act 1 hijacking of the exact same moral noun.",
        strategy: "Compare contested keywords across antagonist and mouthpiece",
      },
      {
        kind: "written",
        id: "lit-inspector-calls-p3-q04",
        difficulty: "core",
        guideRef: "generational-divide-sheila-eric",
        marks: 3,
        question:
          "Compare Sheila Birling's Act 2 warning to Sybil (*'You mustn't try to build up a kind of wall between us and that girl'*) with her Act 3 sarcasm (*'So nothing really happened. So there's nothing to be sorry for'*). How does Priestley chart Sheila's evolving voice as Inspector Goole's onstage successor? *(3 marks)*",
        modelAnswer:
          "In Act 2, Priestley's concrete spatial barrier exposes Sybil's entrenched Edwardian class segregation while revealing Sheila's sharp perception as she issues bold imperatives to her own mother as Goole's co-interrogator. Once the Inspector departs in Act 3, Sheila deploys bitter anaphoric repetition of the logical connective to parody her parents' shallow hoax syllogism, mocking the absurdity of equating legal immunity with moral innocence. Tracking this progression from spatial warning to razor-sharp satire shows Sheila permanently internalising Goole's conscience as Priestley's voice of awakened youth.",
        markScheme: [
          {
            point: "Unpacks the Act 2 'wall' metaphor as Edwardian class segregation and Sheila stepping into Goole's co-interrogator role.",
            keywords: ["segregation", "barrier", "co-interrogator", "imperatives", "perception", "perceptive"],
          },
          {
            point: "Analyses the Act 3 anaphoric sarcasm ('So...') parodying the elders' shallow logic that avoiding scandal erases guilt.",
            keywords: ["anaphoric", "parody", "syllogism", "absurdity", "immunity", "satire", "mocking"],
          },
          {
            point: "Synthesises Sheila's trajectory as internalising Goole's conscience and carrying forward the voice of awakened youth.",
            keywords: ["internalising", "conscience", "awakened", "youth", "progression", "trajectory", "proxy"],
          },
        ],
        hints: [
          "Unpack the Act 2 class-segregation metaphor first, then examine how repeating the connective 'So' in Act 3 mocks her parents' pseudo-logic.",
          "Explain how Sheila takes over Goole's questioning voice in the room after he exits.",
        ],
        commonError:
          "Paraphrasing both quotations loosely ('Sheila gets angry at her parents') without unpacking the spatial class metaphor and Act 3 satirical anaphora.",
        strategy: "Pair Act 2 spatial metaphor with Act 3 satirical syntax",
      },
      {
        kind: "written",
        id: "lit-inspector-calls-p3-q05",
        difficulty: "core",
        guideRef: "stagecraft-lighting-entrances",
        marks: 4,
        question:
          "Analyse how Priestley uses **dining-table alcohol props (port and the whisky decanter)** alongside the quiet onstage presence of **Edna the parlourmaid** in Act 1 to undermine the Birlings' bourgeois respectability. *(4 marks)*",
        modelAnswer:
          "Priestley turns vintage port into an emblem of Arthur Birling's nouveau-riche status anxiety as he boasts it matches Sir George Croft's cellar, advertising material display in a room explicitly devoid of domestic warmth. Simultaneously, the whisky decanter quietly exposes Eric's concealed alcoholism beneath the family's polite celebrations, foreshadowing his violent Act 3 breakdown. Meanwhile, Edna hovers silently clearing plates and pouring glasses, visually reminding theatregoers of the invisible working-class labour sustaining wealthy comfort. Structurally, having Edna physically open the door to usher Inspector Goole inside aligns domestic servants symbolically with the arrival of socialist judgement.",
        markScheme: [
          {
            point: "Analyses Birling's vintage port as nouveau-riche status mimicry of aristocratic Crofts / material ostentation.",
            keywords: ["nouveau-riche", "status", "aristocratic", "croft", "mimicry", "ostentation", "display"],
          },
          {
            point: "Links the whisky decanter to Eric's hidden escapist alcoholism foreshadowing Act 3 dysfunction.",
            keywords: ["alcoholism", "concealed", "hidden", "dysfunction", "foreshadowing", "escapist", "drinking"],
          },
          {
            point: "Explains Edna's quiet physical service as visualising invisible working-class labour supporting Birling luxury.",
            keywords: ["invisible", "labour", "servants", "working-class", "working class", "luxury", "comfort"],
          },
          {
            point: "Notes Edna opening the door to admit Inspector Goole as a symbolic structural pivot.",
            keywords: ["usher", "admit", "door", "judgement", "socialist", "symbolically"],
          },
        ],
        hints: [
          "Contrast what port reveals about Arthur Birling with what whisky reveals about Eric Birling.",
          "Think visually about Edna onstage: why put a silent working-class servant at the margins of a dining room whose owner despises workers?",
        ],
        commonError:
          "Treating drinks and Edna as minor realistic period background instead of active AO2 stagecraft undermining Edwardian respectability.",
        strategy: "Combine table props with silent onstage staging (AO2)",
      },
      {
        kind: "written",
        id: "lit-inspector-calls-p3-q06",
        difficulty: "core",
        guideRef: "capitalism-vs-social-responsibility",
        marks: 4,
        question:
          "Explore how Priestley uses **allegorical naming** (*Eva Smith* and *Daisy Renton*) together with Inspector Goole's **visceral physical refrain** (*'burnt her inside out'*) to shatter polite bourgeois euphemism. *(4 marks)*",
        modelAnswer:
          "Priestley fuses biblical archetype with industrial anonymity in his first charactonym: echoing Eve, the archetypal woman, and Britain's commonest artisan surname constructs a universal working-class Everywoman rather than an isolated victim. Renaming her in Act 2 tracks her economic degradation, combining a fragile meadow blossom easily trampled underfoot with a commercial verb signalling that wealthy men rent and discard her body. Against the Birlings' genteel drawing-room evasions, Goole repeatedly injects stark, monosyllabic bodily horror describing caustic disinfectant destroying her organs. Together, symbolic universality and graphic physicality strip upper-class audiences of polite insulation from capitalist cruelty.",
        markScheme: [
          {
            point: "Unpacks 'Eva Smith' as biblical Eve + common English worker surname constructing a universal Everywoman.",
            keywords: ["eve", "archetypal", "artisan", "everywoman", "universal", "charactonym"],
          },
          {
            point: "Unpacks 'Daisy Renton' as fragile crushed flower plus 'rented' commodity tracking patriarchal exploitation.",
            keywords: ["blossom", "flower", "trampled", "crushed", "rent", "rented", "commodity", "degradation"],
          },
          {
            point: "Analyses Goole's stark monosyllabic / visceral bodily diction contrasting polite bourgeois euphemisms.",
            keywords: ["monosyllabic", "caustic", "bodily", "disinfectant", "horror", "evasions", "genteel"],
          },
          {
            point: "Synthesises how allegorical scope and graphic realism strip away polite class insulation.",
            keywords: ["insulation", "strip", "universality", "cruelty", "capitalist", "confront"],
          },
        ],
        hints: [
          "Break both full names down into their separate halves: Eva + Smith, then Daisy + Renton.",
          "Contrast the Birlings' genteel drawing-room manners against Goole's graphic, monosyllabic description of disinfectant.",
        ],
        commonError:
          "Noting only one half of each name or calling Goole's disinfectant line 'gross' without linking visceral diction to disrupting polite Edwardian euphemism.",
        strategy: "Fuse charactonym decoding with diction contrast (AO2)",
      },
      {
        kind: "written",
        id: "lit-inspector-calls-p3-q07",
        difficulty: "core",
        guideRef: "inspector-goole-mouthpiece-ending",
        marks: 4,
        question:
          "How do Priestley's **stage directions for Inspector Goole** — specifying *'an impression of massiveness, solidity and purposefulness'* and repeated cues like `[cutting in massively]` — establish moral dominance over Arthur Birling's civic authority? *(4 marks)*",
        modelAnswer:
          "Priestley explicitly clarifies that Goole need not be physically large, proving his overwhelming presence derives from ethical weight rather than brute size. The heavy tricolon of abstract nouns invests him with immovable gravitas that dwarfs Arthur Birling's insecure boasting over being a magistrate, former Lord Mayor, and golfing friend of Colonel Roberts. Throughout the interrogation, Priestley's recurring adverbial interruptions visually and acoustically slice across bourgeois bluster whenever Arthur or Sybil invokes class patronage. Consequently, paratextual stagecraft stages the triumph of socialist moral law over hollow Edwardian civic rank.",
        markScheme: [
          {
            point: "Notes Priestley separating Goole's moral gravitas from literal physical size ('need not be a big man').",
            keywords: ["physically", "brute", "size", "ethical", "gravitas", "weight"],
          },
          {
            point: "Analyses the abstract noun tricolon conveying immovable authority against Birling's hollow civic titles.",
            keywords: ["tricolon", "abstract", "immovable", "magistrate", "mayor", "colonel roberts", "dwarfs"],
          },
          {
            point: "Examines recurring adverbial interruption cues overriding upper-class bluster and patronage onstage.",
            keywords: ["adverbial", "interruptions", "bluster", "patronage", "slice", "dominance"],
          },
          {
            point: "Links paratextual stagecraft to Priestley's ideological victory of moral law over civic hierarchy.",
            keywords: ["paratextual", "stagecraft", "moral law", "socialist", "hierarchy", "rank"],
          },
        ],
        hints: [
          "Remember Priestley notes Goole 'need not be a big man' — so where does his 'massiveness' come from?",
          "Contrast Goole's calm interruptions against Birling's loud name-dropping of Colonel Roberts and past civic office.",
        ],
        commonError:
          "Ignoring italicised performance directions or thinking 'massiveness' simply means casting a very tall, muscular actor.",
        strategy: "Analyse character entrance triads and adverbial cues (AO2)",
      },
      {
        kind: "written",
        id: "lit-inspector-calls-p3-q08",
        difficulty: "challenge",
        guideRef: "generational-divide-sheila-eric",
        marks: 5,
        question:
          "Compare **Eric Birling's** bitter Act 3 indictments of his father (*'You're not the kind of father a chap could go to when he's in trouble'*) and his mother (*'you killed her — and the child she'd have had too — my own child — your own grandchild'*). How does Priestley use Eric's voice and syntax here to dismantle the myth of Edwardian family values? *(5 marks)*",
        modelAnswer:
          "Eric's blunt rebuke to Arthur directly refutes Birling's Act 1 claim to care for his own household, corroborating the opening stage description of a wealthy home devoid of genuine warmth. Emotionally alienated by patriarchal status-obsession, Eric felt forced into furtive office embezzlement rather than seeking paternal counsel. Turning furiously on Sybil, Priestley fractures Eric's syntax with jagged em-dashes that physically enact breathless grief and breakdown on stage. Crucially, the escalating possessive shift from paternal ownership to shared bloodline destroys Sybil's imaginary class barrier, proving her snobbish cruelty annihilated her own kin. Through Eric's agonised candour, Priestley exposes how rigid bourgeois respectability rots family bonds from within.",
        markScheme: [
          {
            point: "Connects Eric's rebuke of Arthur back to Birling's Act 1 boast ('look after his own') and the 'not cosy and homelike' set.",
            keywords: ["refutes", "warmth", "boast", "corroborating", "alienated", "patriarchal"],
          },
          {
            point: "Links cold, status-obsessed parenting directly to Eric's isolation and workplace theft.",
            keywords: ["embezzlement", "theft", "counsel", "isolation", "status-obsession", "distant"],
          },
          {
            point: "Analyses Priestley's fractured em-dash syntax enacting Eric's raw emotional breakdown onstage.",
            keywords: ["em-dashes", "dashes", "fractured", "jagged", "breathless", "breakdown"],
          },
          {
            point: "Unpacks the possessive escalation ('my own' → 'your own grandchild') shattering Sybil's class wall via bloodline.",
            keywords: ["escalating", "possessive", "bloodline", "kin", "barrier", "annihilated"],
          },
          {
            point: "Synthesises Priestley's critique: outward Edwardian respectability masks emotional rot inside bourgeois families.",
            keywords: ["respectability", "rot", "bourgeois", "hollow", "facade", "myth"],
          },
        ],
        hints: [
          "Cross-reference Eric's attack on Arthur back to Act 1's opening set note ('not cosy and homelike') and Birling's speech.",
          "Zoom closely onto punctuation (em-dashes) and the escalating shift from 'my own child' to 'your own grandchild'.",
          "Conclude with what this reveals about respectable Edwardian domestic life as a whole.",
        ],
        commonError:
          "Summarising what Eric is angry about without analysing the jagged em-dashes, possessive shift to bloodline, or structural cross-reference to Act 1.",
        strategy: "Cross-reference Act 3 syntax against Act 1 domestic facade",
      },
      {
        kind: "written",
        id: "lit-inspector-calls-p3-q09",
        difficulty: "challenge",
        guideRef: "edwardian-1912-vs-1945-irony",
        marks: 5,
        question:
          "On Edexcel 4ET1 Paper 2 Section A, **AO4 context carries zero separate marks**. Demonstrate how a Grade-9 response weaves **1912 Edwardian capitalism and 1945 post-war Britain** directly into **AO1/AO2 dramatic analysis** across Birling's Act 1 boasts and Act 3's relapse. *(5 marks)*",
        modelAnswer:
          "Rather than bolting on textbook paragraphs about Edwardian strikes or Clement Attlee, Priestley converts historical chronology itself into an AO2 dramatic weapon through his thirty-three-year double time-frame. In Act 1, staging Birling's hubristic certainty over an unsinkable ship and lasting European peace exploits post-Blitz hindsight so 1945 spectators laugh at capitalist arrogance before Goole even enters. Structurally, placing that exposure before Birling dismisses mutual community traps sceptical middle-class audiences into rejecting laissez-faire individualism by association. In Act 3, when Arthur and Sybil gleefully erase their guilt after the hoax call, Priestley mirrors post-war Britain's urgent political crossroads between Welfare State solidarity and regressing into 1930s inequality. Thus historical reality functions strictly through audience positioning, dramatic irony, and cyclical warning.",
        markScheme: [
          {
            point: "Rejects bolt-on history and frames the 1912/1945 double time-frame explicitly as an AO2 dramatic method.",
            keywords: ["bolt-on", "double time-frame", "time-frame", "dramatic weapon", "thirty-three", "method"],
          },
          {
            point: "Demonstrates how Act 1 boasts exploit 1945 post-Blitz hindsight via dramatic irony to destroy Birling's credibility.",
            keywords: ["hindsight", "post-blitz", "dramatic irony", "hubristic", "credibility", "arrogance"],
          },
          {
            point: "Explains the structural placement of Birling's errors before attacking 'community' to persuade conservative spectators.",
            keywords: ["placement", "association", "laissez-faire", "individualism", "sceptical", "community"],
          },
          {
            point: "Connects Act 3's hoax relapse directly to 1945 Britain's choice between Welfare State renewal and pre-war inequality.",
            keywords: ["welfare state", "crossroads", "solidarity", "hoax", "regressing", "inequality"],
          },
          {
            point: "Synthesises historical detail cleanly as audience positioning and cyclical dramatic warning (AO1 + AO2).",
            keywords: ["audience positioning", "positioning", "cyclical", "warning", "spectators"],
          },
        ],
        hints: [
          "Avoid writing detached history facts; start sentences with how Priestley uses the 33-year gap onstage.",
          "Pair Act 1 dramatic irony (Titanic/wars demolishing laissez-faire) with Act 3's hoax relapse (mirroring 1945 Britain's choice).",
          "Use exact Edexcel analytical framing: double time-frame, audience positioning, and dramatic irony.",
        ],
        commonError:
          "Slipping into detached textbook history paragraphs about the 1912 Coal Strike or Attlee's election manifesto without tying them to Priestley's onstage craft.",
        strategy: "Convert historical awareness into AO2 audience positioning",
      },
      {
        kind: "written",
        id: "lit-inspector-calls-p3-q10",
        difficulty: "challenge",
        guideRef: "inspector-goole-mouthpiece-ending",
        marks: 6,
        question:
          "*'Inspector Goole's visit functions as a merciful spiritual rehearsal that the elder Birlings fatally squander.'* Evaluate how Priestley combines **Time-Play philosophy (Dunne/Ouspensky)**, the **Act 3 hoax**, and the **final telephone ring** to deliver his ultimate warning to a 1945 audience. *(6 marks)*",
        modelAnswer:
          "Fascinated by J.W. Dunne's serial time and P.D. Ouspensky's theory of eternal recurrence, Priestley constructs Goole's uncanny omniscience as a supernatural time-loop offering humanity a second chance to choose differently. Rather than ending conveniently on Goole's prophetic sermon, Priestley deliberately inserts a false denouement where Gerald and Colonel Roberts discredit Goole's badge, stripping away external fear of legal scandal. This ten-minute relief trap exposes that Arthur, Sybil, and Gerald possess zero intrinsic conscience as they pour drinks and mock youth, whereas Sheila and Eric retain genuine remorse. Cutting mid-taunt across Birling's complacency, the sharp closing telephone ring mirrors Act 1's front doorbell, snapping the play shut into cyclical inevitability. Because the ruling class failed the premonitory spiritual test, real death at the Infirmary and a literal police investigator now arrive onstage. Frozen staring guiltily and dumbfounded, the elders warn 1945 theatregoers that forgetting the hard lessons of wartime slaughter guarantees future fire, blood, and anguish.",
        markScheme: [
          {
            point: "Integrates Dunne/Ouspensky time theory: eternal recurrence and Goole's visit as a premonitory second chance.",
            keywords: ["dunne", "ouspensky", "recurrence", "time-loop", "second chance", "omniscience", "premonitory"],
          },
          {
            point: "Analyses the structural function of the Act 3 false denouement / hoax removing external fear of legal scandal.",
            keywords: ["false denouement", "scandal", "colonel roberts", "legal", "relief trap", "external"],
          },
          {
            point: "Contrasts Arthur, Sybil, and Gerald's smug regression against Sheila and Eric's authentic internal remorse.",
            keywords: ["intrinsic", "conscience", "mock", "sheila", "eric", "remorse", "regression"],
          },
          {
            point: "Analyses the cyclical symmetry between Act 1's doorbell and Act 3's sharp telephone interrupting Birling.",
            keywords: ["cyclical", "symmetry", "doorbell", "mirrors", "mid-taunt", "inevitability"],
          },
          {
            point: "Explains the fatal consequence: failing the spiritual test triggers real-world death and literal police judgement.",
            keywords: ["infirmary", "literal", "spiritual", "judgement", "reckoning", "squander"],
          },
          {
            point: "Evaluates the final dumbfounded tableau as a direct 1945 warning against repeating wartime catastrophe.",
            keywords: ["dumbfounded", "tableau", "1945", "wartime", "anguish", "theatregoers"],
          },
        ],
        hints: [
          "Open with Priestley's fascination with Dunne's *An Experiment with Time* and Ouspensky's eternal recurrence.",
          "Show the two-stage Act 3 mechanism: why the hoax test must happen BEFORE the phone rings.",
          "Connect the final frozen tableau ('stare guiltily and dumbfounded') directly to 1945 post-war Britain.",
        ],
        commonError:
          "Explaining only the plot surprise of the final phone call without connecting Ouspensky's time-loop theory, the hoax moral test, and Act 1 doorbell symmetry.",
        strategy: "Synthesise Time-Play theory + Act 3 double reversal + 1945 warning",
      },
    ],
  },

  // =========================================================================
  // WRITTEN PAPER 4: Whole-Play Thematic Arguments, Foils & Dramatic Form
  // =========================================================================
  {
    id: "lit-inspector-calls-p4",
    title: "Written Paper 4",
    questions: [
      {
        kind: "written",
        id: "lit-inspector-calls-p4-q01",
        difficulty: "warmup",
        guideRef: "capitalism-vs-social-responsibility",
        marks: 2,
        question:
          "Explain how Priestley uses Arthur Birling's Act 1 engagement toast — hoping Birling and Company and Crofts Limited will work together *'for lower costs and higher prices'* — to show capitalism corrupting domestic life. *(2 marks)*",
        modelAnswer:
          "Priestley injects stark commercial balance-sheet diction into a celebratory family dinner, framing Sheila's betrothal as a corporate merger between rival industrial firms rather than a bond of affection. By prioritising cheaper labour and inflated consumer margins during his daughter's toast, Birling exposes how laissez-faire commodification reduces human beings and marriage alike to profit transactions.",
        markScheme: [
          {
            point: "Identifies the commercial / corporate register turning Sheila's marriage into a business merger between rival firms.",
            keywords: ["commercial", "corporate", "merger", "balance-sheet", "rival", "transactions"],
          },
          {
            point: "Explains how this reveals capitalist commodification prioritising profit over family love or worker welfare.",
            keywords: ["commodification", "profit", "affection", "margins", "laissez-faire", "cheaper"],
          },
        ],
        hints: [
          "Notice what lexical field ('costs', 'prices') invades what ought to be a tender family celebration.",
          "Explain what treating a daughter's marriage as a corporate merger reveals about Birling's values.",
        ],
        commonError:
          "Saying simply that 'Birling likes money and wants Gerald to marry Sheila' without analysing commercial diction and commodification of family ties.",
        strategy: "Spot commercial register invading domestic celebrations",
      },
      {
        kind: "written",
        id: "lit-inspector-calls-p4-q02",
        difficulty: "warmup",
        guideRef: "generational-divide-sheila-eric",
        marks: 2,
        question:
          "Explain how Priestley's opening stage direction describing Eric (*'not quite at ease, half shy, half assertive'*) and Sheila's playful Act 1 slang (*'half squiffy'*) foreshadow his later crisis. *(2 marks)*",
        modelAnswer:
          "Priestley's balanced antithetical stage note diagnoses an immediate psychological fracture: Eric feels deeply alienated inside his father's pompous dining room, oscillating between insecurity and nervous defiance. Meanwhile, Sheila's lighthearted Edwardian slang discreetly hints at Eric's secret two-year alcoholism long before Act 3 exposes his drunken coercion and theft — highlighting Sybil's obliviousness when she scolds the word instead of investigating the habit.",
        markScheme: [
          {
            point: "Interprets the antithetical stage direction as psychological tension, discomfort, or alienation within the Birling family.",
            keywords: ["antithetical", "fracture", "psychological", "alienated", "insecurity", "defiance", "discomfort"],
          },
          {
            point: "Links Sheila's Edwardian slang to early foreshadowing of Eric's alcoholism and Sybil's blind obsession with etiquette.",
            keywords: ["alcoholism", "secret", "foreshadow", "coercion", "obliviousness", "etiquette", "drinking"],
          },
        ],
        hints: [
          "Unpack the paired opposites ('shy' versus 'assertive') as evidence of inner conflict at the very start of dinner.",
          "Connect Sheila's slang hint to Act 2's revelation that Eric has been drinking steadily for two years.",
        ],
        commonError:
          "Treating Eric's Act 1 awkwardness as minor comedy without linking it to his alcoholism, alienation, and Act 3 confession.",
        strategy: "Trace Act 1 stage-direction foreshadowing into Act 3",
      },
      {
        kind: "written",
        id: "lit-inspector-calls-p4-q03",
        difficulty: "core",
        guideRef: "stagecraft-lighting-entrances",
        marks: 3,
        question:
          "Analyse why Inspector Goole insists on displaying Eva's photograph strictly **'one line of inquiry at a time'**, explaining both its immediate dramatic tension in Acts 1–2 and its structural payoff in Act 3. *(3 marks)*",
        modelAnswer:
          "Physically withholding the card inside his pocket grants Goole total command over stage pace, isolating each suspect under intense scrutiny so confessions unfold sequentially like falling dominoes. Keeping the image unseen by other family members heightens suspense across Acts 1 and 2 as Arthur, Sheila, and Gerald visibly crack one by one without collaborating on alibis. Structurally, this exact stagecraft discipline plants the evidentiary seed for Act 3, enabling Gerald's theory that Goole showed separate photographs of different girls to engineer the hoax test.",
        markScheme: [
          {
            point: "Explains how controlling the photograph gives Goole command over pacing and sequential confessions.",
            keywords: ["pace", "pacing", "sequential", "command", "isolating", "control", "dominoes"],
          },
          {
            point: "Notes how preventing characters from viewing the card together prevents collusion and builds individual psychological pressure.",
            keywords: ["suspense", "alibis", "collaborating", "scrutiny", "unseen", "individually", "crack"],
          },
          {
            point: "Connects the single-view rule to Act 3's structural payoff: allowing Gerald's multi-photograph hoax argument.",
            keywords: ["seed", "loophole", "gerald", "hoax", "different", "separate", "evidentiary"],
          },
        ],
        hints: [
          "Think first about how Goole uses the physical card prop to control rhythm and prevent suspects comparing stories in Acts 1–2.",
          "Then jump ahead to Act 3: how does Gerald exploit the fact that nobody saw the photo simultaneously?",
        ],
        commonError:
          "Explaining only why Goole keeps control in Act 1 while missing the brilliant structural payoff in Gerald's Act 3 multi-photograph hoax theory.",
        strategy: "Connect Act 1 prop rules directly to Act 3 structural twists",
      },
      {
        kind: "written",
        id: "lit-inspector-calls-p4-q04",
        difficulty: "core",
        guideRef: "capitalism-vs-social-responsibility",
        marks: 3,
        question:
          "How does Priestley use the offstage figure of **Alderman Joe Meggarty** (*'half-drunk and goggle-eyed'*) and the **Palace Variety Theatre bar** in Act 2 to expose the moral hypocrisy of Brumley's respectable elite? *(3 marks)*",
        modelAnswer:
          "Priestley's grotesque physical adjectives paint a senior Brumley civic dignitary as a lecherous predator, puncturing the Edwardian illusion that public titles guarantee private virtue. Situating both Gerald Croft and Eric Birling inside a notorious music-hall bar frequented by destitute working women uncovers glaring patriarchal double standards among wealthy gentlemen. When shocked Sybil protests Meggarty's respectability only for sharp Sheila to expose him as a well-known womaniser, Priestley widens the play's indictment beyond one family to Brumley's entire ruling establishment.",
        markScheme: [
          {
            point: "Analyses Priestley's grotesque imagery portraying a civic dignitary as predatory, debunking status-equals-virtue.",
            keywords: ["grotesque", "predator", "lecherous", "civic", "dignitary", "virtue", "titles"],
          },
          {
            point: "Explains how the Palace bar reveals patriarchal sexual double standards shared by Gerald, Eric, and elite Brumley men.",
            keywords: ["double standards", "patriarchal", "gentlemen", "music-hall", "destitute", "notorious"],
          },
          {
            point: "Notes Sybil's naive shock versus Sheila's realism widening Priestley's critique to the whole ruling class.",
            keywords: ["womaniser", "establishment", "ruling", "sybil", "sheila", "systemic", "indictment"],
          },
        ],
        hints: [
          "Zoom onto the repulsive physical caricature of a high-ranking town Alderman cornering a penniless woman.",
          "Think about why Priestley includes a corrupt civic leader who never even walks onstage — what does it prove about Brumley's elite?",
        ],
        commonError:
          "Dismissing Alderman Meggarty as an irrelevant minor mention instead of evidence that corruption pervades Brumley's entire civic hierarchy.",
        strategy: "Use offstage minor figures to prove systemic corruption",
      },
      {
        kind: "written",
        id: "lit-inspector-calls-p4-q05",
        difficulty: "core",
        guideRef: "edwardian-1912-vs-1945-irony",
        marks: 4,
        question:
          "Compare Arthur Birling's interrupted Act 1 maxim (*'a man has to mind his own business and look after himself and his own — and —'*) with his interrupted Act 3 taunt (*'the famous younger generation who know it all. And they can't even take a joke —'*). How does Priestley use this **structural echo** to punish hubris? *(4 marks)*",
        modelAnswer:
          "In Act 1, Priestley slices mid-clause across Birling's laissez-faire creed with the sharp front doorbell, acoustically staging socialist conscience invading capitalist selfishness at its rhetorical climax. In Act 3, Birling's smug relapse reaches an equally arrogant peak as he mocks his awakened children and trivialises Eva's tragedy as a mere prank. Immediately cutting off that second boast with the sharp hall telephone creates unmistakable structural symmetry, proving Birling learned nothing between the two acoustic intrusions. Through this paired comic-to-tragic interruption, Priestley dramatises hubris triggering swift, inescapable retribution.",
        markScheme: [
          {
            point: "Analyses the Act 1 doorbell cutting mid-clause across Birling's individualist dogma as socialist interruption.",
            keywords: ["doorbell", "mid-clause", "laissez-faire", "acoustically", "conscience", "creed"],
          },
          {
            point: "Examines Birling's Act 3 mockery trivialising Eva's death as a 'prank' or 'joke' while belittling youth.",
            keywords: ["prank", "trivialises", "mocks", "relapse", "awakened", "arrogant"],
          },
          {
            point: "Identifies the structural symmetry of the sharp telephone mirroring Act 1's doorbell to expose Birling's failure to learn.",
            keywords: ["symmetry", "telephone", "mirrors", "mirroring", "paired", "intrusions", "learned nothing"],
          },
          {
            point: "Concludes that Priestley weaponises precise sound-cue timing to punish bourgeois hubris with inescapable judgement.",
            keywords: ["retribution", "timing", "punish", "inescapable", "judgement", "hubris"],
          },
        ],
        hints: [
          "Notice the identical punctuation (trailing em-dash) AND the identical sharp sound-cue interruption in both Act 1 and Act 3.",
          "Show how Birling repeating his exact pattern of mid-sentence arrogance proves he never truly changed.",
        ],
        commonError:
          "Analysing the Act 1 doorbell and Act 3 telephone in separate silos instead of comparing them as a deliberate structural echo punishing repeated hubris.",
        strategy: "Pair Act 1 and Act 3 acoustic interruptions for structural AO2",
      },
      {
        kind: "written",
        id: "lit-inspector-calls-p4-q06",
        difficulty: "core",
        guideRef: "generational-divide-sheila-eric",
        marks: 4,
        question:
          "How does Priestley use repeated male attempts to send **Sheila Birling out of the dining room** (*'nothing to do with you, Sheila'*) — and her resolute refusal to leave — to dramatise female emancipation across Acts 1 and 2? *(4 marks)*",
        modelAnswer:
          "Under Edwardian patriarchal etiquette, Arthur and Gerald treat bourgeois daughters as fragile domestic ornaments to be shielded from sordid realities like the Palace bar, using patronising chivalry to conceal male sexual double standards. Initially, Sheila behaves as a sheltered Edwardian fiancée, making Gerald's and Arthur's dismissive commands appear natural to the household. However, Sheila's firm physical choice to stay onstage — insisting on hearing the truth alongside Goole — translates her intellectual awakening into visible spatial defiance. For Priestley's 1945 audience, where women had won equal suffrage and contributed vitally to wartime Britain, Sheila's stage presence heralds autonomous female citizenship breaking patriarchal silence.",
        markScheme: [
          {
            point: "Identifies patriarchal chivalry treating upper-middle-class women as fragile ornaments while hiding male double standards.",
            keywords: ["chivalry", "ornaments", "fragile", "double standards", "patronising", "shielded"],
          },
          {
            point: "Contrasts Sheila's early sheltered Act 1 baseline with her newfound courage to confront unpleasant truths.",
            keywords: ["sheltered", "awakening", "courage", "truth", "confront", "baseline"],
          },
          {
            point: "Analyses her physical refusal to exit as AO2 spatial defiance claiming equal moral presence onstage.",
            keywords: ["spatial", "defiance", "stage presence", "onstage", "physical", "refusal"],
          },
          {
            point: "Connects Sheila's autonomy to the 1945 post-war enfranchised audience and female emancipation.",
            keywords: ["1945", "suffrage", "autonomous", "citizenship", "emancipation", "wartime"],
          },
        ],
        hints: [
          "Ask what Arthur and Gerald are *really* protecting when they urge Sheila to leave — Sheila's feelings, or male secrets?",
          "Treat staying physically inside the room as deliberate AO2 stagecraft linked to female equality for a 1945 audience.",
        ],
        commonError:
          "Assuming Gerald and Arthur merely care tenderly for Sheila's feelings instead of unmasking patriarchal double standards and spatial control.",
        strategy: "Link physical stage presence/exits to gender politics (AO2)",
      },
      {
        kind: "written",
        id: "lit-inspector-calls-p4-q07",
        difficulty: "core",
        guideRef: "inspector-goole-mouthpiece-ending",
        marks: 4,
        question:
          "Compare how Priestley uses **pronouns, imagery, and sentence structure** in Arthur Birling's Act 1 creed (*'a man has to mind his own business'*) versus Inspector Goole's Act 3 thesis (*'We don't live alone. We are members of one body. We are responsible for each other'*). *(4 marks)*",
        modelAnswer:
          "Birling anchors capitalist self-interest in singular masculine possessives, isolating the bourgeois patriarch inside a commercial pun that collapses personal ethics into factory profits. By contrast, Inspector Goole demolishes individualism through insistent collective anaphora, hammering home inclusive solidarity at the start of three successive statements. Syntactically, Goole's crisp, end-stopped declaratives carry the rhythmic finality of unarguable moral commandments rather than rambling after-dinner bluster. Elevated by St Paul's organic corporeal metaphor from Corinthians, Priestley reframes harming the working class as an unnatural act of societal self-harm.",
        markScheme: [
          {
            point: "Analyses Birling's singular masculine possessives and commercial pun narrowing ethics to isolated profit.",
            keywords: ["singular", "possessives", "patriarch", "pun", "commercial", "isolated", "profits"],
          },
          {
            point: "Identifies Goole's inclusive plural anaphora ('We') overturning Birling's individualism into shared solidarity.",
            keywords: ["anaphora", "inclusive", "solidarity", "collective", "plural", "individualism"],
          },
          {
            point: "Analyses Goole's crisp, end-stopped declarative sentences projecting moral certainty against Birling's bluster.",
            keywords: ["declaratives", "declarative", "end-stopped", "commandments", "certainty", "bluster", "rhythmic"],
          },
          {
            point: "Unpacks the St Paul / biblical corporeal metaphor portraying harm to workers as societal self-harm.",
            keywords: ["st paul", "corinthians", "biblical", "corporeal", "organic", "self-harm"],
          },
        ],
        hints: [
          "Compare singular possessive grammar ('a man... his own') directly against plural clause-initial repetition ('We... We... We').",
          "Analyse sentence form (short end-stopped declaratives) AND the biblical source of Goole's organic metaphor.",
        ],
        commonError:
          "Noting only that Birling is selfish and Goole is caring without zooming onto pronouns, anaphora, declarative syntax, and biblical imagery.",
        strategy: "Pair micro-grammar (pronouns/syntax) with ideological imagery",
      },
      {
        kind: "written",
        id: "lit-inspector-calls-p4-q08",
        difficulty: "challenge",
        guideRef: "stagecraft-lighting-entrances",
        marks: 5,
        question:
          "Analyse how Priestley's adherence to the **classical unities** (one continuous evening, one single suburban room, one unbroken inquiry) and the **Act 1–2 frozen `'Well?'` bridge** intensify moral suffocation onstage. *(5 marks)*",
        modelAnswer:
          "Drawing on Aristotle's dramatic structure, Priestley traps all five affluent suspects inside a single suburban dining room across one real-time evening, stripping away any scene changes that might provide visual relief. Combined with the lighting shift from soft rose-pink to clinical glare, this spatial enclosure transforms a fortress of bourgeois privilege into an inescapable courtroom pressure-cooker. Keeping the inquiry strictly continuous prevents characters from cooling down, rehearsing excuses overnight, or escaping Goole's sequential exposure. At the exact midpoint between Act 1 and Act 2, freezing Gerald and Sheila across the interval and resuming on Goole's identical terse monosyllable denies both characters and theatregoers any temporal refuge. Thus dramatic form itself enacts the relentless moral reckoning that Edwardian elites can no longer evade.",
        markScheme: [
          {
            point: "Identifies Aristotelian unity of place trapping characters inside one enclosed room without scene-change relief.",
            keywords: ["aristotle", "aristotelian", "enclosure", "traps", "scene changes", "claustrophobic", "spatial"],
          },
          {
            point: "Connects the enclosed set with the harsher lighting shift turning domestic luxury into a courtroom pressure-cooker.",
            keywords: ["glare", "clinical", "courtroom", "pressure-cooker", "lighting", "fortress"],
          },
          {
            point: "Explains unity of time (unbroken real-time evening) denying suspects overnight respite to fabricate excuses.",
            keywords: ["real-time", "continuous", "overnight", "excuses", "cooling", "relentless"],
          },
          {
            point: "Analyses the zero-time-skip Act 1–2 curtain freeze on Goole's terse monosyllable trapping Gerald and audience.",
            keywords: ["interval", "monosyllable", "terse", "temporal", "refuge", "freezing", "gerald"],
          },
          {
            point: "Synthesises how structural form enacts inescapable moral scrutiny against Edwardian elites.",
            keywords: ["form", "reckoning", "scrutiny", "evade", "elites", "inescapable"],
          },
        ],
        hints: [
          "Explain each unity practically onstage: unity of place (no scene cuts), unity of time (no overnight breaks), unity of action (one relentless chain).",
          "Show how the frozen Act 1/2 interval bridge refuses to let tension drop between acts.",
          "Link lighting glare to spatial claustrophobia for maximum AO2 credit.",
        ],
        commonError:
          "Merely defining 'the three unities' from a textbook without linking spatial claustrophobia and the zero-time-skip Act 1/2 freeze to moral pressure.",
        strategy: "Turn classical dramatic form (unities) into visceral AO2 pressure",
      },
      {
        kind: "written",
        id: "lit-inspector-calls-p4-q09",
        difficulty: "challenge",
        guideRef: "edwardian-1912-vs-1945-irony",
        marks: 5,
        question:
          "Explain how Priestley harnesses his **1945 audience's lived memories of two World Wars, the 1926 General Strike, the 1930s Depression, and wartime solidarity** to turn a period 1912 setting into an urgent political choice rather than nostalgic costume drama. *(5 marks)*",
        modelAnswer:
          "Writing during the final winter of World War II as bombs still fell, Priestley deliberately selects Spring 1912 so the thirty-three intervening years of catastrophe judge Edwardian complacency silently from the stalls. Every post-war spectator who endured trench slaughter, the 1926 General Strike, mass 1930s unemployment, and Blitz air raids hears Birling's confident forecasts of unbroken prosperity as deadly political blindness. Because wartime evacuation and shared shelter had visibly levelled rigid class hierarchies, Goole's organic appeal for collective responsibility resonates with the exact democratic socialist mood behind Clement Attlee's July 1945 landslide and the NHS. Rather than letting viewers view 1912 smugly as safely finished history, Priestley stages the elders' Act 3 relapse to warn how swiftly privilege reasserts itself once danger recedes. Consequently, the period frame becomes an urgent post-war referendum on refusing to return to laissez-faire inequality.",
        markScheme: [
          {
            point: "Explains the strategic thirty-three-year hindsight gap turning 1912 complacency into live condemnation for 1945 spectators.",
            keywords: ["thirty-three", "catastrophe", "stalls", "complacency", "condemnation", "hindsight"],
          },
          {
            point: "Connects specific intervening traumas (World Wars, General Strike, 1930s slump, Blitz) directly to ironising Birling's Act 1 forecasts.",
            keywords: ["slaughter", "unemployment", "blitz", "forecasts", "blindness", "ironising"],
          },
          {
            point: "Links wartime class-levelling (evacuation, bombing raids) to post-war support for Attlee's Welfare State and NHS.",
            keywords: ["evacuation", "levelled", "attlee", "landslide", "nhs", "welfare state", "democratic socialist"],
          },
          {
            point: "Explains why the Act 3 relapse prevents smug nostalgia by warning how fast pre-war selfishness returns.",
            keywords: ["nostalgia", "relapse", "privilege", "reasserts", "smugly", "finished"],
          },
          {
            point: "Concludes that Priestley frames the drama as an urgent 1945 political choice against laissez-faire inequality.",
            keywords: ["referendum", "laissez-faire", "inequality", "urgent", "choice", "post-war"],
          },
        ],
        hints: [
          "Show how Priestley weaponises the 1912–1945 gap against nostalgia — spectators cannot simply relax and think 'thank goodness 1912 is over'.",
          "Connect wartime solidarity (Blitz, evacuation, Attlee's 1945 mandate) directly to Goole's thesis and Act 3's hoax relapse.",
          "Keep every historical reference anchored in Priestley's dramatic purpose and audience response (AO1 + AO2).",
        ],
        commonError:
          "Writing a chronological 1912–1945 history timeline without explaining how Priestley prevents nostalgic distance and confronts 1945 voters.",
        strategy: "Embed 1912–1945 history inside urgent audience rhetoric",
      },
      {
        kind: "written",
        id: "lit-inspector-calls-p4-q10",
        difficulty: "challenge",
        guideRef: "inspector-goole-mouthpiece-ending",
        marks: 6,
        question:
          "*'Priestley divides his characters not strictly by age, but by whether they can surrender class privilege when no legal penalty threatens them.'* Evaluate this argument across **Arthur, Sybil, Gerald, Sheila, and Eric** in Act 3, anchoring your response in Priestley's dramatic craft. *(6 marks)*",
        modelAnswer:
          "Priestley engineers the Act 3 hoax interlude specifically to test whether moral conscience survives once external legal jeopardy vanishes, revealing an ideological rather than purely chronological fault line. The instant Chief Constable Colonel Roberts discredits Goole's credentials, Arthur and Sybil celebrate escaping public scandal and a threatened knighthood, mocking their children and exposing complete moral ossification. Crucially, thirty-year-old Gerald Croft ruins any simplistic age binary: despite genuine Act 2 grief, his inherited aristocratic stake as Sir George Croft's heir drives him to spearhead the detective cover-up and breezily re-offer the engagement ring as though nothing happened. By contrast, Sheila internalises Goole's apocalyptic vocabulary verbatim, uses bitter anaphoric sarcasm to puncture parental denial, and firmly declines Gerald's ring. Standing beside her, Eric refuses to hide behind police technicalities despite committing grave theft and coercion, declaring bluntly that their shared actions killed the girl. Structurally, staging this five-way split right before the sharp cyclical telephone ring warns 1945 spectators that genuine social renewal demands relinquishing entrenched privilege, not merely growing younger.",
        markScheme: [
          {
            point: "Establishes the conceptual thesis: Act 3's hoax strips away legal peril to test ideological loyalty versus intrinsic conscience.",
            keywords: ["jeopardy", "ideological", "fault line", "hoax", "conscience", "legal"],
          },
          {
            point: "Evaluates Arthur and Sybil confusing legal immunity / escaping scandal and knighthood loss with moral innocence.",
            keywords: ["knighthood", "scandal", "colonel roberts", "ossification", "mocking", "immunity"],
          },
          {
            point: "Uses thirty-year-old Gerald as the decisive counterexample to pure age: aristocratic privilege drives his cover-up and ring offer.",
            keywords: ["binary", "aristocratic", "heir", "cover-up", "engagement ring", "thirty-year-old", "counterexample"],
          },
          {
            point: "Analyses Sheila's AO2 markers in Act 3: echoing Goole's prophetic triad, bitter sarcasm, and refusing the ring.",
            keywords: ["verbatim", "apocalyptic", "sarcasm", "declines", "anaphoric", "internalises"],
          },
          {
            point: "Evaluates Eric passing the moral test alongside Sheila despite his grave offences by insisting collective guilt still matters.",
            keywords: ["technicalities", "coercion", "theft", "collective", "bluntly", "shared"],
          },
          {
            point: "Synthesises the five-way Act 3 split before the cyclical telephone call as Priestley's call to surrender privilege in 1945.",
            keywords: ["cyclical", "telephone", "relinquishing", "renewal", "1945", "entrenched"],
          },
        ],
        hints: [
          "Agree with and sharpen the thesis: explain why thirty-year-old Gerald is the essential proof that the divide is about *class privilege*, not birthdays alone.",
          "Include specific AO2 craft for Act 3: Sheila echoing Goole's triad + refusing the ring prop + Birling's mockery + the cyclical telephone ring.",
          "Account for all five characters conceptually without slipping into plot narration.",
        ],
        commonError:
          "Treating Gerald as identical to Sheila and Eric because of his age, or forgetting to anchor Act 3 character comparisons in Priestley's stagecraft and lexical echoing.",
        strategy: "Synthesise all five characters conceptually around Act 3's hoax test",
      },
    ],
  },
];
