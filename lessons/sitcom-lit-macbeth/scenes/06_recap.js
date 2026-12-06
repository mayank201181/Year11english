/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional Macbeth Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const banner = igcCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree Grade-9 formulas + six Edexcel 4ET1 Macbeth examiner traps', { w: 720, size: 30, stroke: IGC.gold, boldFill: '#FFE45C' });
  const hk1 = igcCard(d.fg, '**CAT → CRACK → CROWN:** Act 1 Catalyst → Acts 2–3 Crack → Acts 4–5 Crown', { w: 710, size: 26, icon: 'tick', stroke: IGC.rose, boldFill: IGC.rose });
  const hk2 = igcCard(d.fg, '**THESIS → QUOTE → CRAFT → KING:** AO1 + Micro-Quote + AO2 + AO4', { w: 710, size: 26, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });
  const hk3 = igcCard(d.fg, '**B-S-L-R:** Four whole-play motifs — **Blood, Sleep, Light, Robes**', { w: 710, size: 26, icon: 'tick', stroke: IGC.sky, boldFill: IGC.sky });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Chronological plot retelling or bolt-on King James history\n✓  Organise **3 conceptual shifts** & weave **AO4 inside AO2 quotes**!'],
    ['t2', 'TRAP 2', '✗  Calling Macbeth a Witch-puppet or misattributing quotes\n✓  Witches never say “murder” in 1.3 — Macbeth never says **“unsex me here”**!'],
    ['t3', 'TRAP 3', '✗  Treating characters as real people or Lady Macbeth as a pure monster\n✓  Centre **Shakespeare’s craft** & cite her 2.2 **“resembled / My father”** crack'],
    ['t4', 'TRAP 4', '✗  4-line quote dumps, banned clichés, or treating the play like a novel\n✓  Slice to **2–5 words** & analyse **stagecraft, props, prose & metre**!'],
    ['t5', 'TRAP 5', '✗  Running out of time in Acts 1–2 or skipping Act 4 Scene 3\n✓  Prove **Level 5 whole-text reach** across **Acts 1 to 5** (including 4.3)!'],
    ['t6', 'TRAP 6', '✗  Scrambling the Three M’s in the exam hall!\n✓  **Macdonwald** (rebel 1.2) · **Macduff** (slays Macbeth 5.8) · **Malcolm** (King)'],
  ].map(([id, tab, text]) => [id, igcCard(d.fg, text, { w: 695, size: 27, tab, tabCol: '#C62828', stroke: IGC.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy', jar: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'ms_chen', cast: { ms_chen: { x: 255, y: 455, s: 1.05, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'deadpan', depth: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'dev', cast: { dev: { x: 255, y: 455, s: 1.05, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'annoyed', glow: 1 } } })
    .shot(at('t5') - 0.05, { conf: 'lens', cast: { lens: { x: 255, y: 440, s: 1.02, mood: 'happy', zoom: 0.8 } } })
    .shot(at('t6') - 0.05, { conf: 'ms_chen', cast: { ms_chen: { x: 255, y: 455, s: 1.05, mood: 'happy', jar: 1 } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 355);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 760, 215);
  d.pop(hk2, mid('hooks', 0.36), end('hooks') + 0.25, 760, 365);
  d.pop(hk3, mid('hooks', 0.70), end('hooks') + 0.25, 760, 515);

  TRAPS.forEach(([id, cardEl], idx) => d.pop(cardEl, at(id) + 0.06, idx === TRAPS.length - 1 ? Infinity : end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
