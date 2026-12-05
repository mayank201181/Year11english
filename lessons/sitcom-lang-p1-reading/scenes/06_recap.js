/* Scene 6: Save yourself some marks (recap formulas + 6 rapid confessional Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const banner = igcCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree Grade-9 formulas + six OxfordAQA Paper 1A examiner traps', { w: 720, size: 31, stroke: IGC.gold, boldFill: '#FFE45C' });
  const hk1 = igcCard(d.fg, '**MICRO-3:** 2–5 word quote → 1 word + class → 2 connotations', { w: 710, size: 28, icon: 'tick', stroke: IGC.rose, boldFill: IGC.rose });
  const hk2 = igcCard(d.fg, '**Z-P-C:** Zoom (wide→micro) · Pivot (tone/flashback) · Cycle', { w: 710, size: 28, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });
  const hk3 = igcCard(d.fg, '**PETAL:** Point · Evidence · Technique · Analysis · Link (whole arc)', { w: 710, size: 28, icon: 'tick', stroke: IGC.sky, boldFill: IGC.sky });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Quoting Section 3 when asked about Section 1 or 2\n✓  **Box the named section first** — stray quotes score **0 for that point**!'],
    ['t2', 'TRAP 2', '✗  Paraphrasing surface actions in synonyms\n✓  Prove unspoken emotion/motive: **“betrays / implies / exposes”**'],
    ['t3', 'TRAP 3', '✗  Empty clichés & 25-word block quotations\n✓  Slice to **2–5 words** and zoom onto **1 load-bearing word**'],
    ['t4', 'TRAP 4', '✗  Feature-spotting or claiming sibilance is always “calming”\n✓  Tie sound & syntax **100% to context and meaning**'],
    ['t5', 'TRAP 5', '✗  Analysing adjectives on a structure question\n✓  Ask **“Why THIS detail HERE?”** and track camera shifts'],
    ['t6', 'TRAP 6', '✗  Taking dry irony literally or quoting Section 1 only\n✓  Use **precise tone** + sample **Opening, Pivot & Ending**'],
  ].map(([id, tab, text]) => [id, igcCard(d.fg, text, { w: 690, size: 29, tab, tabCol: '#C62828', stroke: IGC.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy', jar: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'ms_chen', cast: { ms_chen: { x: 255, y: 455, s: 1.05, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'deadpan', depth: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'dev', cast: { dev: { x: 255, y: 455, s: 1.05, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'annoyed', glow: 1 } } })
    .shot(at('t5') - 0.05, { conf: 'lens', cast: { lens: { x: 255, y: 440, s: 1.02, mood: 'happy', zoom: 0.8 } } })
    .shot(at('t6') - 0.05, { conf: 'ms_chen', cast: { ms_chen: { x: 255, y: 455, s: 1.05, mood: 'happy', jar: 1 } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 345);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 760, 210);
  d.pop(hk2, mid('hooks', 0.35), end('hooks') + 0.25, 760, 360);
  d.pop(hk3, mid('hooks', 0.70), end('hooks') + 0.25, 760, 510);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
