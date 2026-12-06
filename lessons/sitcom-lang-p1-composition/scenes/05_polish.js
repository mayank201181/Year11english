/* Scene 5: Precision vocabulary, register & SPaG accuracy. Purple prose / malapropism vs crisp precision,
   verbs beat adjectives, 60-min clock & TiPToP paragraphing, animated 4-tile PACE Examiner Audit,
   and live 4-flaw harbour storm SPaG fix. */
scene('polish', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const qPurp = igcQuote(d.fg, {
    text: 'The **lugubrious, cerulean precipitation** cascaded **plethora-like** upon my multitudinous emerald umbrella while I **perambulated lugubriously**.',
    who: 'Thesaurus Syndrome', where: 'Purple Prose & Malapropism', w: 740, size: 27,
  });
  const cMal = igcCard(d.fg, '✗ **Malapropism:** “plethora” is a noun · blue rain makes no sense · “lugubriously” repeats!\n✓ **Grade-9 Precision:** “Slanted sleet **needled** the **canvas ribs** of my umbrella as I **ducked** into the station arch.”', { w: 715, size: 27, stroke: '#56D69B', tab: 'EXACTNESS WINS', tabCol: '#15803D', boldFill: '#FFE45C' });
  const cVerb = igcCard(d.fg, '**Muscular Verbs Beat Stacked Adjectives:**\n• walked slowly & tiredly → **trudged**  ·  looked closely → **scrutinised**\n• shone unsteadily → **guttered / smouldered**  ·  made weaker → **eroded**\n• Delete **“very”** & **“really”** everywhere (“very tired” → **exhausted**)!', { w: 720, size: 26, stroke: IGC.sky, tab: 'VERB UPGRADES', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cClk = igcCard(d.fg, '**60-Minute Split:** **5–10 min** plan · **45 min** draft (**450–650 words**) · **5 min** proofread\n**TiPToP Paragraphs:** **Ti**me · **P**lace · **To**pic · **P**erson\n**Dialogue:** new speaker = new line · punctuation inside quotes (**“Wait here,”** she whispered.)', { w: 720, size: 26, stroke: IGC.amber, tab: 'CLOCK & TiPToP', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Animated 4-Tile PACE 5-Minute Examiner Audit Grid
  const paceG = G(d.fg);
  E('rect', { x: -375, y: -185, width: 750, height: 370, rx: 22, fill: 'rgba(26,22,10,0.96)', stroke: IGC.gold, 'stroke-width': 4 }, paceG);
  T(paceG, 0, -140, 'FINAL 5-MINUTE EXAMINER AUDIT: P · A · C · E (10 / 40 SPaG)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tiles = [
    ['P', 'Punctuation', 'Kill splices\nits vs it’s\n: and ; check', '#FACC15'],
    ['A', 'Agreement', 'Zero tense drift\nPast vs Present\nVerb match', '#38BDF8'],
    ['C', 'Confusables', 'affect / effect\ntheir / there\ndefinitely', '#F06A8A'],
    ['E', 'Echoes', 'Cut repeats\nDelete ‘very’\nDelete ‘really’', '#56D69B'],
  ].map(([let_, head, body, col], i) => {
    const tl = G(paceG); tr(tl, -267 + i * 178, 8);
    E('rect', { x: -80, y: -112, width: 160, height: 224, rx: 14, fill: 'rgba(20,24,38,0.96)', stroke: col, 'stroke-width': 3.5 }, tl);
    E('rect', { x: -28, y: -98, width: 56, height: 50, rx: 10, fill: col }, tl);
    T(tl, 0, -61, let_, { size: 36, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(tl, 0, -18, head, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    body.split('\n').forEach((ln, k) => T(tl, 0, 22 + k * 30, ln, { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB }));
    return tl;
  });
  T(paceG, 0, 158, 'Catching 4 slips in 5 minutes can lift a whole SPaG mark band!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cHarb = igcCard(d.fg, '✗ “The storm severely **effected** the harbour**,** waves crashed over **it’s** stone wall and **pushes** fishing boats onto the shingle.”\n✓ “The storm severely **affected** the harbour**;** waves crashed over **its** stone wall and **hurled** fishing boats onto the shingle.”', { w: 720, size: 26, stroke: '#56D69B', tab: '4 ERRORS FIXED LIVE', tabCol: '#15803D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('malaprop') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'deadpan', jar: 1 } } })
    .shot(at('verbs') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'smug', depth: 1 } } })
    .shot(at('clock') - 0.05, { set: 'dark', cast: { lens: { x: 195, y: 490, s: 0.9, mood: 'happy', zoom: 0.7 } } })
    .shot(at('pace') - 0.05, { set: 'dark', cast: { ms_chen: { x: 185, y: 495, s: 0.9, mood: 'happy' } } })
    .shot(at('harbour') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'happy', glow: 1 } } });

  d.pop(qPurp, at('purple') + 0.08, end('purple') + 0.2, 760, 375);
  d.pop(cMal, at('malaprop') + 0.08, end('malaprop') + 0.2, 760, 375);
  d.pop(cVerb, at('verbs') + 0.08, end('verbs') + 0.2, 775, 375);
  d.pop(cClk, at('clock') + 0.08, end('clock') + 0.2, 760, 375);
  d.pop(paceG, at('pace') + 0.06, end('pace') + 0.25, 765, 385, 0.95);
  d.pop(cHarb, at('harbour') + 0.08, end('harbour') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    tiles.forEach((tl, i) => op(tl, P(t, mid('pace', 0.14 + i * 0.20), 0.25, linear)));
  };
});
