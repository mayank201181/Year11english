/* Scene 5: Syntax, tone & top-band SPaG. Double comma splice + slang felony, Hinge's animated 4 Architectural
   Punctuation Power Moves board (Colon, Semicolon, Em-Dashes, Short Sentence), repaired transport sentence,
   modal verbs + formal subjunctive (Board of Governors), surgical verbs & varied openers, 60-min SPaG audit bar. */
scene('polish', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('hinge'); d.who('sub');

  const qSplice = igcQuote(d.fg, {
    text: 'Public transport fares have risen three times this year**,** commuters are **totally fed up,** something needs to be done **ASAP**.',
    who: 'Double Comma Splice + Slang', where: 'Instant Technical Penalty', w: 730, size: 27,
  });

  // Showpiece: Hinge's 4 Architectural Punctuation Power Moves (2x2 grid)
  const puncG = G(d.fg);
  E('rect', { x: -375, y: -200, width: 750, height: 400, rx: 22, fill: 'rgba(18,14,28,0.96)', stroke: IGC.amber, 'stroke-width': 4 }, puncG);
  T(puncG, 0, -158, 'FOUR ARCHITECTURAL PUNCTUATION MOVES', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const moves = [
    ['COLON ( : ) = REVEAL', '#38BDF8', -178, -56, ['After a complete clause:', '“…one inescapable truth:', 'austerity cost twice…”']],
    ['SEMICOLON ( ; ) = FULCRUM', '#56D69B', 178, -56, ['Balanced antithesis:', '“Cynics see an expense;', 'educators see an investment.”']],
    ['EM-DASHES ( — … — )', '#F59E0B', -178, 102, ['Wry mid-clause aside:', '“The consultation — all', '48 hours of it — convinced…”']],
    ['SHORT SENTENCE (2–5w)', '#F06A8A', 178, 102, ['Judicial snap after build:', '“Nothing changed.”', '“That excuse has expired.”']],
  ].map(([head, col, cx, cy, pts]) => {
    const b = G(puncG); tr(b, cx, cy);
    E('rect', { x: -164, y: -68, width: 328, height: 136, rx: 14, fill: 'rgba(26,22,42,0.96)', stroke: col, 'stroke-width': 3.5 }, b);
    E('rect', { x: -164, y: -68, width: 328, height: 38, rx: 12, fill: col }, b);
    T(b, 0, -42, head, { size: 19, weight: 800, anchor: 'middle', fill: '#0B1220' });
    pts.forEach((ln, k) => T(b, -150, -2 + k * 28, ln, { size: 18, weight: 700, fill: '#E2F1FF', font: FB }));
    return b;
  });

  const cFix = igcCard(d.fg, '✓  **Repaired with a Colon (Zero Comma Splices):**\n“Public transport fares have climbed three times in twelve months**:** commuters are exhausted, household budgets are strained, and reform can no longer wait.”', { w: 720, size: 27, icon: 'tick', stroke: '#56D69B', tab: 'GRADE-9 REPAIR', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cSubj = igcCard(d.fg, '**MODALITY + FORMAL SUBJUNCTIVE (Governors Letter):**\n• Shaded modals: **may · ought to · cannot responsibly** (cut won’t / can’t!)\n• Subjunctive: “**Were the Board to curtail** curricular music provision, the consequences would be deeply inequitable…”', { w: 720, size: 26, stroke: IGC.violet, tab: 'SUBJUNCTIVE POISE', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  const cVerbs = igcCard(d.fg, '**PRECISION VERBS & VARIED OPENERS:**\n• 1 surgical verb (**erodes · commodifies · contended**) beats “argued strongly”!\n• Vary openers: **participle** (“Stripped of funding,…”) · **concessive** (“Granted,…”) · **prepositional** (“Behind the glossy brochure,…”)', { w: 720, size: 26, stroke: IGC.sky, tab: 'NO THESAURUS BLOAT', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // 60-Minute Paper 2B Clock + 4-Minute Audit Card
  const auditG = G(d.fg);
  E('rect', { x: -365, y: -185, width: 730, height: 370, rx: 22, fill: 'rgba(14,22,38,0.96)', stroke: IGC.gold, 'stroke-width': 4 }, auditG);
  T(auditG, 0, -140, 'PAPER 2B CLOCK: 60 MINUTES (40 MARKS)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Proportional timeline bar (6 / 50 / 4 of 660 px -> 66, 550, 44 -> slightly widened ends for readability: 110, 420, 130)
  E('rect', { x: -330, y: -102, width: 120, height: 54, rx: 10, fill: '#38BDF8' }, auditG);
  T(auditG, -270, -68, '6m PLAN', { size: 20, weight: 800, anchor: 'middle', fill: '#0B1220' });
  E('rect', { x: -202, y: -102, width: 394, height: 54, rx: 10, fill: '#56D69B' }, auditG);
  T(auditG, -5, -68, '50 min CRAFTED DRAFTING', { size: 22, weight: 800, anchor: 'middle', fill: '#0B1220' });
  E('rect', { x: 200, y: -102, width: 130, height: 54, rx: 10, fill: '#F06A8A' }, auditG);
  T(auditG, 265, -68, '4m AUDIT', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const checks = [
    '1. Scan every comma → fix comma splices with ; : or full stop!',
    '2. Apostrophes: its vs it’s (it is); plural students’ vs student’s',
    '3. Spellings: privilege · consensus · indispensable · unequivocally',
    '4. Verify letter sign-off: Dear Sir/Madam → Yours faithfully!',
  ];
  checks.forEach((ln, k) => T(auditG, -332, -4 + k * 42, ln, { size: 20, weight: 700, fill: k === 3 ? '#FFE45C' : '#E2F1FF', font: FB }));

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 200, y: 495, s: 0.95, mood: 'deadpan', jar: 1 } } })
    .shot(at('hinges') - 0.05, { set: 'dark', cast: { hinge: { x: 185, y: 485, s: 0.9, mood: 'happy', glow: 1 } } })
    .shot(at('fix') - 0.05, { set: 'room', cast: { dev: { x: 200, y: 495, s: 0.95, mood: 'happy', pen: 1 } } })
    .shot(at('subj') - 0.05, { set: 'room', cast: { ms_chen: { x: 200, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('verbs') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'smug', depth: 1 } } })
    .shot(at('audit') - 0.05, { set: 'room', cast: { ms_chen: { x: 200, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(qSplice, at('splice') + 0.08, end('splice') + 0.2, 765, 375);
  d.pop(puncG, at('hinges') + 0.06, end('hinges') + 0.25, 765, 385, 0.96);
  d.pop(cFix, at('fix') + 0.08, end('fix') + 0.2, 765, 375);
  d.pop(cSubj, at('subj') + 0.08, end('subj') + 0.2, 765, 375);
  d.pop(cVerbs, at('verbs') + 0.08, end('verbs') + 0.2, 775, 375);
  d.pop(auditG, at('audit') + 0.06, end('audit') + 0.25, 765, 385, 0.96);

  return t => {
    d.upd(t);
    moves.forEach((b, i) => op(b, P(t, mid('hinges', 0.08 + i * 0.22), 0.25, linear)));
  };
});
