/* Scene 1: Cluster 1 — Voice, identity & control (Poems 1–5 of 16):
   If— (Kipling), My Last Duchess (Browning), Search For My Tongue (Bhatt),
   Half-caste (Agard), Half-past Two (Fanthorpe). */
scene('voice', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens');

  const cIntro = igcCard(d.fg, '**RULE ONE OF POETRY AO2:**\nPoetic form **enacts psychology** — never describe form neutrally!\n**Cluster 1 (Poems 1–5):** If— · My Last Duchess · Search For My Tongue · Half-caste · Half-past Two', { w: 710, size: 27, stroke: IGC.gold, tab: 'CLUSTER 1: 1–5 OF 16', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Custom dual-architecture SVG: If— periodic patience vs My Last Duchess couplets
  const archG = G(d.fg);
  E('rect', { x: -370, y: -185, width: 740, height: 370, rx: 22, fill: 'rgba(14,22,38,0.96)', stroke: IGC.sky, 'stroke-width': 4 }, archG);
  T(archG, 0, -142, 'FORM ENACTS CONTROL: IF— (KIPLING)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const octs = ['Octave 1', 'Octave 2', 'Octave 3', 'Octave 4'].map((lbl, i) => {
    const b = G(archG); tr(b, -264 + i * 176, -54);
    E('rect', { x: -78, y: -56, width: 156, height: 112, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, b);
    T(b, 0, -24, lbl, { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
    T(b, 0, 8, '“If you can…”', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(b, 0, 38, i < 3 ? 'Delayed clause' : 'Line 32 payoff!', { size: 19, weight: 700, anchor: 'middle', fill: i < 3 ? '#CBD5E1' : '#56D69B', font: FB });
    return b;
  });
  const resBox = G(archG);
  E('rect', { x: -346, y: 24, width: 692, height: 132, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, resBox);
  T(resBox, 0, 58, '32 lines · 1 single periodic conditional sentence (ABABCDCD)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(resBox, 0, 94, '“Triumph and Disaster” = “two impostors” (personification + antithesis)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(resBox, 0, 128, 'Climax: “you’ll be a Man, my son!” → forces stoic self-command', { size: 19, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const qMld = igcQuote(d.fg, {
    text: 'This grew**;** I gave commands**;** / Then **all smiles stopped together**.',
    who: 'Robert Browning', where: 'My Last Duchess (AABB)', w: 720, size: 32,
  });

  const cMld = igcCard(d.fg, '**Dramatic Monologue** (1 speaker → silent listener):\n• **Enjambment** (spilling over line breaks) + semicolon **caesurae** (mid-line pauses) leak obsessive arrogance\n• Hissing **sibilance** + **euphemism** disguise wife-murder\n• Closing prop: bronze **“Neptune… / Taming a sea-horse”**', { w: 710, size: 26, stroke: IGC.rose, tab: 'MY LAST DUCHESS', tabCol: '#BE123C', boldFill: '#FFE45C' });

  const cBhatt = igcCard(d.fg, '**Search For My Tongue — Sujata Bhatt:**\n• **3-part free verse** (no fixed rhyme or metre) + **code-switching** into untranslated **Gujarati script**\n• Fear: mother tongue will **“rot and die in your mouth”**\n• Dream **volta** (turn): **“it blossoms out of my mouth”**', { w: 710, size: 26, stroke: IGC.violet, tab: 'BILINGUAL REBIRTH', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  const cAgard = igcCard(d.fg, '**Half-caste — John Agard:**\n• Unpunctuated phonetic **Caribbean Creole** performance free verse\n• Satirical **“standing on one leg”** + **Picasso**, **English weather**, **Tchaikovsky** (**“mix a black key / wid a white key”**)\n• Closing challenge: return **“wid de whole of yu mind”**', { w: 710, size: 26, stroke: '#56D69B', tab: 'SATIRICAL VOICE', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cFan = igcCard(d.fg, '**Half-past Two — U.A. Fanthorpe (11 tercets):**\n• Capitalised dread **“Something Very Wrong”** vs adult parentheses **“(I forget what it was)”**\n• Compound coinage **“Gettinguptime”** + **synaesthesia** (**“the silent noise his hangnail made”**)\n• Escape into **“the clockless land for ever”**', { w: 710, size: 26, stroke: IGC.amber, tab: '11 TERCETS', tabCol: '#B45309', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ifduch') - 0.05, { set: 'dark', cast: { lens: { x: 190, y: 490, s: 0.9, mood: 'happy', zoom: 0.6 } } })
    .shot(at('mldquote') - 0.05, { set: 'dark', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'deadpan', depth: 0.6 } } })
    .shot(at('mldzoom') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'smug', depth: 1 } } })
    .shot(at('bhatt') - 0.05, { set: 'dark', cast: { ms_chen: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('agard') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'happy', pen: 1 } } })
    .shot(at('fanthorpe') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'deadpan', depth: 0.8 } } });

  d.pop(cIntro, at('intro') + 0.08, end('intro') + 0.2, 760, 365);
  d.pop(archG, at('ifduch') + 0.06, end('ifduch') + 0.25, 765, 385, 0.96);
  d.pop(qMld, at('mldquote') + 0.08, end('mldquote') + 0.2, 760, 370);
  d.pop(cMld, at('mldzoom') + 0.08, end('mldzoom') + 0.2, 775, 375);
  d.pop(cBhatt, at('bhatt') + 0.08, end('bhatt') + 0.2, 760, 375);
  d.pop(cAgard, at('agard') + 0.08, end('agard') + 0.2, 760, 375);
  d.pop(cFan, at('fanthorpe') + 0.08, end('fanthorpe') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    octs.forEach((b, i) => op(b, P(t, mid('ifduch', 0.08 + i * 0.14), 0.25, linear)));
    op(resBox, P(t, mid('ifduch', 0.58), 0.3, linear));
  };
});
