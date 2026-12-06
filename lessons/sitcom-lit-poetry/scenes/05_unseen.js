/* Scene 5: Unseen Modern Poetry (Part 1: 20 Marks, Pure AO2) — 35-Minute Split,
   Read Title + Opening + Ending First, 4-Pass Decoding Engine (T-V-S-E),
   Worked Example "Sorting the Shed", Enactment Verbs & SMILE checklist. */
scene('unseen', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens');

  const cClock = igcCard(d.fg, '**SECTION A (PART 1): UNSEEN POETRY · 20 MARKS (PURE AO2)**\n• **35 minutes total:** **7 mins** 4-pass reading + **28 mins** writing\n• Saves a full **40 minutes** for your 30-mark Anthology Comparison!', { w: 710, size: 26, stroke: IGC.gold, tab: 'TIMING DISCIPLINE', tabCol: '#B45309', boldFill: '#FFE45C' });

  const cEnd = igcCard(d.fg, '**READ TITLE + OPENING + ENDING FIRST!**\nModern lyric poems almost always pivot on a **volta** in the final third — turning an everyday object into grief or epiphany.\nNever spot a random simile in line 3 before knowing where the poem lands!', { w: 710, size: 26, stroke: IGC.violet, tab: 'SEE THE WHOLE ARC', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  // Showpiece: 4-Pass Decoding Engine (T-V-S-E)
  const fpG = G(d.fg);
  E('rect', { x: -375, y: -185, width: 750, height: 370, rx: 22, fill: 'rgba(14,22,38,0.96)', stroke: IGC.sky, 'stroke-width': 4 }, fpG);
  T(fpG, 0, -142, '7-MINUTE 4-PASS DECODING ENGINE (T-V-S-E)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const passes = [
    ['PASS 1', 'Title', 'Literal story\n“I” vs “you”\nsituation', '#38BDF8'],
    ['PASS 2', 'Volta', 'Stanza shape\nTone / tense\npivot point', '#B58CFF'],
    ['PASS 3', 'Semantics', '2 contrasting\nword fields &\n2–4 word zoom', '#FFB547'],
    ['PASS 4', 'Ending', 'Caesura vs\nenjambment &\nfinal resonance', '#56D69B'],
  ].map(([num, head, desc, col], i) => {
    const b = G(fpG); tr(b, -268 + i * 179, 14);
    E('rect', { x: -80, y: -118, width: 160, height: 256, rx: 14, fill: 'rgba(22,32,52,0.95)', stroke: col, 'stroke-width': 3.5 }, b);
    T(b, 0, -82, num, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, -48, head, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    desc.split('\n').forEach((ln, k) => T(b, 0, 2 + k * 34, ln, { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB }));
    return b;
  });

  const qShed = igcQuote(d.fg, {
    text: 'Three rusted trowels, twine knotted by **your thumb**,\ntin jars of bent nails hoarded against waste.\nI lift your canvas coat from its iron hook **—**\n**woodsmoke and rain still cling** inside the cuff.\n**Nothing here knows yet that you will not come.**',
    who: 'Sorting the Shed', where: 'Unseen 4-Pass Example', w: 740, size: 23,
  });

  const cShed = igcCard(d.fg, '**How T-V-S-E Unlocks Grief (without “sad” or “dead”):**\n• Direct address (**“your thumb”**) + thrifty objects (**“rusted trowels”**, **“bent nails”**)\n• Line-3 em-dash pivot → scent (**“woodsmoke and rain still cling”**)\n• Final line: **personification** (**“Nothing here knows yet”**) + stark **monosyllabic** heartbreak!', { w: 710, size: 25, stroke: '#56D69B', tab: 'GRADE-9 UNSEEN', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cVerb = igcCard(d.fg, '**BAN “makes it flow” & “creates drama”!**\n• Use **enactment verbs:** **mirrors · fractures · arrests · stretches · contains · subverts**\n• Final checklist — **S-M-I-L-E:** **S**tructure · **M**eaning · **I**magery · **L**anguage · **E**nding', { w: 710, size: 26, stroke: IGC.rose, tab: 'ENACTMENT + SMILE', tabCol: '#BE123C', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('whyend') - 0.05, { conf: 'lens', cast: { lens: { x: 255, y: 440, s: 1.02, mood: 'happy', zoom: 0.85 } } })
    .shot(at('fourpass') - 0.05, { set: 'dark', cast: { sub: { x: 185, y: 495, s: 0.88, mood: 'smug', depth: 1 } } })
    .shot(at('shedquote') - 0.05, { set: 'dark', cast: { sub: { x: 190, y: 495, s: 0.9, mood: 'deadpan', depth: 0.7 } } })
    .shot(at('shedzoom') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'happy', pen: 1 } } })
    .shot(at('verbs') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'smug', jar: 1 } } });

  d.pop(cClock, at('clock') + 0.08, end('clock') + 0.2, 760, 370);
  d.pop(cEnd, at('whyend') + 0.08, end('whyend') + 0.2, 775, 375);
  d.pop(fpG, at('fourpass') + 0.06, end('fourpass') + 0.25, 765, 385, 0.95);
  d.pop(qShed, at('shedquote') + 0.08, end('shedquote') + 0.2, 760, 380);
  d.pop(cShed, at('shedzoom') + 0.08, end('shedzoom') + 0.2, 760, 375);
  d.pop(cVerb, at('verbs') + 0.08, end('verbs') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    passes.forEach((b, i) => op(b, P(t, mid('fourpass', 0.08 + i * 0.21), 0.25, linear)));
  };
});
