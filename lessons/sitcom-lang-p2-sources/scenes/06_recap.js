/* Scene 6: Save yourself some marks (4 Grade-9 memory hooks + 6 rapid confessional Paper 2A Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const banner = igcCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour Grade-9 memory hooks + six OxfordAQA Paper 2A examiner traps', { w: 720, size: 30, stroke: IGC.gold, boldFill: '#FFE45C' });
  const hk1 = igcCard(d.fg, '**GAP-R:** Genre · Audience · Purpose · Register', { w: 720, size: 24, icon: 'tick', stroke: IGC.sky, boldFill: IGC.sky });
  const hk2 = igcCard(d.fg, '**BRIDGE:** Bucket · Micro-quotes · Infer · Hinge · Exclude', { w: 720, size: 24, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });
  const hk3 = igcCard(d.fg, '**ROLE-STAKE-ERA:** Why writers’ viewpoints diverge', { w: 720, size: 24, icon: 'tick', stroke: IGC.violet, boldFill: IGC.violet });
  const hk4 = igcCard(d.fg, '**WEAVE:** Thesis · Zoom 1 · Hinge · Zoom 2 · Why', { w: 720, size: 24, icon: 'tick', stroke: IGC.amber, boldFill: IGC.amber });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Source drift: quoting Source E on a Source A & C question\n✓  **Box the permitted source letters** first — stray quotes score **0**!'],
    ['t2', 'TRAP 2', '✗  Silo essays (“Source A says… Source B says…”) & walk-throughs\n✓  Open every paragraph with a **woven conceptual thesis**'],
    ['t3', 'TRAP 3', '✗  Mixing up synthesis (“What”) vs methods (“How”) + 25-word quotes\n✓  Match the stem & slice every quote to **2–5 words**'],
    ['t4', 'TRAP 4', '✗  Static tone fallacy (“negative / angry throughout”) & literal irony\n✓  Track **mid-text pivots** & decode dry **litotes** irony'],
    ['t5', 'TRAP 5', '✗  Neutral-data myth, false symmetry (“adjectives vs verbs”) & clichés\n✓  Analyse **selective framing** & ban “paints a vivid picture”'],
    ['t6', 'TRAP 6', '✗  Burning 15 min on a 4-mark question & rushing the 16-mark climax\n✓  Hold **~1.5 min per mark** (~60 min total for 40 marks)'],
  ].map(([id, tab, text]) => [id, igcCard(d.fg, text, { w: 705, size: 27, tab, tabCol: '#C62828', stroke: IGC.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy', jar: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'happy', pen: 1 } } })
    .shot(at('t1') - 0.05, { conf: 'ms_chen', cast: { ms_chen: { x: 255, y: 455, s: 1.05, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'deadpan', depth: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'dev', cast: { dev: { x: 255, y: 455, s: 1.05, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'lens', cast: { lens: { x: 255, y: 440, s: 1.02, mood: 'happy', zoom: 0.8 } } })
    .shot(at('t5') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'annoyed', glow: 1 } } })
    .shot(at('t6') - 0.05, { conf: 'ms_chen', cast: { ms_chen: { x: 255, y: 455, s: 1.05, mood: 'happy', jar: 1 } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 355);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 760, 178);
  d.pop(hk2, mid('hooks', 0.27), end('hooks') + 0.25, 760, 300);
  d.pop(hk3, mid('hooks', 0.54), end('hooks') + 0.25, 760, 422);
  d.pop(hk4, mid('hooks', 0.78), end('hooks') + 0.25, 760, 544);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
