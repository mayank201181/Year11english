# Season 1, Episode 5: "Rabbits, Red Shoes And Soledad"
# Topic: lit-of-mice-and-men (Pearson Edexcel 4ET1 Paper 1 Section C — Of Mice and Men)

EP = dict(
    topic="lit-of-mice-and-men",
    logline="Dad tries opening Vani's Steinbeck essay with a giant Wikipedia lecture on President Hoover until Quill poofs in to banish bolt-on history and map the Salinas ranch hierarchy.",
)

DIAG_BOLT_ON = (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 260">'
    '<rect x="8" y="8" width="584" height="244" rx="16" fill="#0f172a" stroke="#4ade80" stroke-width="3"/>'
    '<text x="300" y="50" font-size="30" font-weight="bold" text-anchor="middle" fill="#fde047" font-family="sans-serif">AO4: BOLT-ON vs WOVEN</text>'
    '<text x="300" y="106" font-size="28" font-weight="bold" text-anchor="middle" fill="#fca5a5" font-family="sans-serif">✘ 1929 Crash &amp; Hoover dump</text>'
    '<text x="300" y="160" font-size="28" font-weight="bold" text-anchor="middle" fill="#86efac" font-family="sans-serif">✔ Construct + micro-quote</text>'
    '<text x="300" y="214" font-size="28" font-weight="bold" text-anchor="middle" fill="#dcfce7" font-family="sans-serif">+ 1930s lens woven inside!</text>'
    '</svg>'
)

DIAG_SECTION_FOUR = (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 260">'
    '<rect x="8" y="8" width="584" height="244" rx="16" fill="#1e293b" stroke="#fbbf24" stroke-width="3"/>'
    '<text x="300" y="48" font-size="30" font-weight="bold" text-anchor="middle" fill="#fde68a" font-family="sans-serif">SEC 4: "ALL THE WEAK ONES"</text>'
    '<text x="300" y="98" font-size="28" font-weight="bold" text-anchor="middle" fill="#f8fafc" font-family="sans-serif">Crooks: Jim Crow Civil Code</text>'
    '<text x="300" y="146" font-size="28" font-weight="bold" text-anchor="middle" fill="#fde68a" font-family="sans-serif">Lennie: childlike dream</text>'
    '<text x="300" y="194" font-size="28" font-weight="bold" text-anchor="middle" fill="#86efac" font-family="sans-serif">Candy: aged · $350 stake</text>'
    '<text x="300" y="238" font-size="28" font-weight="bold" text-anchor="middle" fill="#fca5a5" font-family="sans-serif">Curley\'s Wife: nameless threat</text>'
    '</svg>'
)

DIAG_CYCLE = (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 260">'
    '<rect x="8" y="8" width="584" height="244" rx="16" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>'
    '<text x="300" y="50" font-size="30" font-weight="bold" text-anchor="middle" fill="#bae6fd" font-family="sans-serif">CYCLICAL LOOP (SECS 1–6)</text>'
    '<text x="300" y="106" font-size="28" font-weight="bold" text-anchor="middle" fill="#4ade80" font-family="sans-serif">Sec 1 Pool: golden sun · snake</text>'
    '<text x="300" y="160" font-size="28" font-weight="bold" text-anchor="middle" fill="#fde68a" font-family="sans-serif">Secs 2–5: Ranch → Shed → Barn</text>'
    '<text x="300" y="214" font-size="28" font-weight="bold" text-anchor="middle" fill="#fca5a5" font-family="sans-serif">Sec 6 Pool: heron kills snake</text>'
    '</svg>'
)

# ------------------------------ COLD OPEN ----------------------------------
scene("living", [("vani", 320), ("dad", 820)], "Tanglin Revision Night · Literature 4ET1")
L("dad", "Hold everything, Vani! I have drafted the ultimate opening page for your Of Mice and Men essay.", mood="excited", shot="two", prop="book")
L("vani", "Dad, please tell me you actually mentioned George or Lennie on page one.", mood="worried", shot="two", prop="tablet")
L("dad", "Characters can wait till page three! First we dazzle the examiner with Wall Street stock tickers!", mood="smug", shot="close")
L("vani", "You wrote three whole paragraphs on soybean tariffs and tractor carburettors?", mood="shock", shot="close")
L("dad", "Pure historical authority, kiddo! Who needs quotes when you have grain statistics?", mood="happy", shot="two")
sfx("buzzer")
freeze("BOLT-ON ALERT!", dur=2.4, s="scratch", narrator="Zero Steinbeck quotes detected.")
poof("quill", 570)
L("quill", "Drop that encyclopaedia immediately, sir! This is Literature Paper One Section C, not a tractor manual!", mood="annoyed", shot="wide")

title()

# ---------------------- ACT 1: AO1 + AO4 WEAVING ---------------------------
scene("living", [("vani", 260), ("quill", 600), ("dad", 940)], "40 Marks: 20 AO1 + 20 AO4")
L("vani", "Thank goodness you poofed in, Quill. Paper One Section C is completely closed-book, right?", mood="thinking", shot="two")
L("quill", "No copy of the novella and no printed extract in the exam hall!", mood="teach", shot="close", boardClear=True, board="4ET1 Prose: Closed-Book (No Extract)")
L("quill", "Forty marks total: twenty for close textual insight, and twenty for historical context.", mood="teach", shot="two", board="20 marks AO1 + 20 marks AO4")
L("dad", "Aha! Half the marks are context! That proves my Hoover lecture is genius!", mood="excited", shot="close")
L("quill", "Wrong! Examiners cap standalone history blocks down in Band Two.", mood="annoyed", shot="two", board="Bolt-on history = capped in Band 2", diagram=DIAG_BOLT_ON)

card("EXAMINER GRADE-9 TRAP", "Never write standalone history paragraphs! Fuse 1930s context inside Steinbeck's characters and micro-quotes.", dur=3.0)

L("vani", "So every contextual point has to grow directly out of a character or a short memorised quote?", mood="thinking", shot="close")
L("quill", "Precisely! Look at sentence one: Steinbeck sets the ranch a few miles south of Soledad.", mood="teach", shot="close", boardClear=True, board="Soledad = Spanish for loneliness")
L("vani", "And Soledad means loneliness in Spanish! Migrant isolation is baked straight into the map.", mood="excited", shot="two")
L("quill", "Even the title comes from Robert Burns's Scots poem To a Mouse, where a plough ruins a mouse's nest.", mood="teach", shot="close", board="Burns 'To a Mouse' -> fatalistic ruin")
L("dad", "Wait, what was Steinbeck's original working title before he picked Burns?", mood="thinking", shot="close")
L("vani", "Something That Happened! Because naturalism observes human tragedy without villains.", mood="happy", shot="two", board="'Something That Happened' = naturalism")
L("quill", "Now test your weave on Section Two, when the Boss glares at George and asks: what stake you got in this guy?", mood="teach", shot="close", board="Boss: 'What stake you got in this guy?'")
L("vani", "Steinbeck exposes how post-Crash ranch capitalism turned itinerant bindle-stiffs into competing strangers, making loyal brotherhood look suspicious!", mood="determined", shot="close")
sfx("ding")
L("quill", "Sublime! Seven quoted words unlocking twenty marks of context.", mood="happy", shot="two")

confess("dad", "Kitchen-Table Confessional")
L("dad", "In fairness, when Vani asked me what a bindle-stiff was, I confidently told her it was a Bavarian pretzel.", mood="deadpan", shot="close")
L("dad", "Turns out a bindle is a rolled blanket bundle carried by migrant farm drifters. Nobody tell Mum.", mood="worried", shot="close")

# --------------- ACT 2: DREAM, CURLEY'S WIFE & SECTION 4 -------------------
scene("kitchen", [("mum", 250), ("vani", 590), ("quill", 930)], "Dreams, Red Mules & The Harness Shed")
L("mum", "I always tear up when Lennie begs George to tell how they will live off the fatta the lan.", mood="sad", shot="two", prop="plate")
L("quill", "Notice Steinbeck's zoomorphism first, Mum! Lennie drags his feet like a bear and snorts in the pool like a horse.", mood="teach", shot="wide", boardClear=True, board="Zoomorphism: 'bear' = innocent mass")
L("vani", "Animal similes show childlike instinct paired with uncalibrated strength in an era with zero humane disability care.", mood="teach", shot="close")
L("quill", "And why does grumpy George never actually abandon Lennie on the highway?", mood="thinking", shot="two")
L("vani", "Because Lennie saves George from hollow bindle-stiff loneliness! Look at George playing solitaire alone in the bunkhouse.", mood="determined", shot="close", board="Solitaire = George's solo fate")
L("mum", "Then in Section Three, elderly one-handed Candy overhears their farm plan and everything changes!", mood="excited", shot="two")
L("vani", "Suddenly the myth feels real because Candy pledges his injury savings toward the six-hundred-dollar homestead!", mood="excited", shot="close", board="Sec 3 Peak: Candy's stake -> 'swing her'")

challenge(
    1,
    "How many dollars in total savings does Candy offer toward the $600 farm in Section 3?",
    "350",
    "$250 hand compensation + $100 saved/due = $350",
    "Quick closed-book check! How many dollars in total savings does Candy pledge toward the six-hundred-dollar farm in Section Three?",
    "Three hundred and fifty dollars! Mostly compensation for losing his right hand, lifting hope to its tragic peak.",
)

L("mum", "What about Curley's wife? Candy and George immediately call her poison and a tart.", mood="worried", shot="two")
L("vani", "Steinbeck withholds her first name completely! Calling her Curley's wife uses grammar to expose patriarchal possession.", mood="determined", shot="close", boardClear=True, board="'Curley's wife' = patriarchal chattel")
L("quill", "Look at her theatrical Section Two entrance: the rectangle of sunshine in the doorway was cut off.", mood="teach", shot="close", board="Doorway sunshine 'cut off' + red mules")
L("mum", "Plus those red ostrich-feather slippers echoing the girl's red dress back in Weed!", mood="happy", shot="two")
L("quill", "Careful though! Does Steinbeck make her a blameless saint?", mood="thinking", shot="two")
L("vani", "Never! In Section Four's segregated harness shed, all four ranch outcasts gather on Saturday night.", mood="teach", shot="wide", boardClear=True, board="Outcasts punch downward under hierarchy", diagram=DIAG_SECTION_FOUR)
L("quill", "Crooks owns a mauled copy of the California civil code from early in the century, proving proud literacy.", mood="teach", shot="close", board="'mauled... civil code' vs lynch threat")
L("vani", "Yet the second Crooks orders her out, humiliated Curley's wife threatens to get him strung up on a tree, crushing written law with Jim Crow terror!", mood="shock", shot="close")
L("mum", "And then in Section Five's quiet barn, she confides her broken Hollywood pitchers dream right before her neck breaks.", mood="sad", shot="two")
L("quill", "And in death, Steinbeck writes that the ache for attention vanishes, leaving her face sweet and young.", mood="sad", shot="close", board="Sec 5: 'ache for attention' -> 'sweet'")

challenge(
    2,
    "Which town's Spanish name near the ranch translates into English as 'loneliness'?",
    "Soledad",
    "'a few miles south of Soledad' = solitude",
    "Pause challenge two! Which California town near the ranch has a Spanish name that literally translates as loneliness?",
    "Soledad! Steinbeck builds migrant solitude straight into the Salinas landscape.",
)

# ---------------- ACT 3: PLAY-NOVELETTE & CYCLICAL ENDING ------------------
scene("classroom", [("teacher", 250), ("vani", 600), ("quill", 950)], "Mock Essay Sprint · Section 6 Clincher")
L("teacher", "Five minutes left on your mock essay, Vanishree! Land a whole-text structural conclusion.", mood="determined", shot="two", prop="book")
L("vani", "On it, Ms Lim! Steinbeck built a six-section play-novelette: Salinas pool, four tight ranch rooms, then back to the exact same pool.", mood="determined", shot="close", boardClear=True, board="6-scene play-novelette closed loop", diagram=DIAG_CYCLE)
L("quill", "Compare the water snake at that pool! Section One versus Section Six!", mood="teach", shot="two")
L("vani", "In Section One the snake glides safely; in Section Six a motionless heron swallows it whole, signalling Darwinian fatalism!", mood="excited", shot="close", board="Heron eats snake = predatory naturalism")
L("teacher", "Now tie Section Three's bunkhouse shooting to George's final act!", mood="thinking", shot="two")
L("vani", "Carlson shoots Candy's blind dog out of cold utility, and Candy wishes he had shot his own dog himself rather than letting a stranger do it.", mood="sad", shot="close", boardClear=True, board="Candy's dog -> George's merciful Luger")
L("vani", "So George takes Carlson's Luger and recites the dream one last time to spare Lennie Curley's shotgun or an asylum cage!", mood="sad", shot="two", board="Spares Lennie shotgun or asylum 'cage'")
L("quill", "One final jewel for full marks: who speaks the very last line of the novella?", mood="excited", shot="two")

challenge(
    3,
    "Who speaks the final baffled line: 'Now what the hell ya suppose is eatin' them two guys?'",
    "Carlson",
    "Carlson cannot comprehend George and Slim's grief",
    "Final Grade Nine challenge! Which emotionally numb ranch hand speaks the very last line of Of Mice and Men?",
    "Carlson! While Slim comforts heartbroken George, Carlson cannot even fathom grieving for a friend.",
)

L("teacher", "Top-band clincher, Vanishree! Ending on Carlson's emotional blindness indicts an entire Depression ranch culture.", mood="happy", shot="wide", board="Carlson's final line = numb survivalism")
sfx("ding")
L("vani", "Hear that, Dad? Zero soybean tariffs and forty out of forty in sight!", mood="happy", shot="close")
L("dad", "Wait till you hear my opening for An Inspector Calls! Four pages on iceberg density in the North Atlantic!", offstage=True, mood="excited", shot="close")
L("quill", "Merciful heavens, confiscate his shipping almanacs at once!", mood="eyeroll", shot="two")

end_card()
