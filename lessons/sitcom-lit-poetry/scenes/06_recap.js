/* Scene 6: Save yourself some marks (3 memory hooks + 6 rapid confessional Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const banner = igcCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree Grade-9 poetry formulas + six Edexcel 4ET1 examiner traps', { w: 720, size: 30, stroke: IGC.gold, boldFill: '#FFE45C' });
  const hk1 = igcCard(d.fg, '**S-M-I-L-E:** Structure · Meaning · Imagery · Language · Ending', { w: 710, size: 27, icon: 'tick', stroke: IGC.rose, boldFill: IGC.rose });
  const hk2 = igcCard(d.fg, '**BOTH → POEM A → HINGE → POEM B:** woven comparison', { w: 710, size: 27, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });
  const hk3 = igcCard(d.fg, '**T-V-S-E:** Title · Volta · Semantic fields · Ending (7-min Unseen)', { w: 710, size: 27, icon: 'tick', stroke: IGC.sky, boldFill: IGC.sky });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Writing AO4 poet biography on Paper 1 Sections A or B\n✓  **0 marks for AO4!** Spend **100%** on craft and comparison'],
    ['t2', 'TRAP 2', '✗  Two separate block essays glued together in Part 2\n✓  Weave **both poems inside every paragraph**, comparing **methods**'],
    ['t3', 'TRAP 3', '✗  Writing “enjambment makes it flow” or bare technique-spotting\n✓  Explain exact local effects with **enactment verbs**'],
    ['t4', 'TRAP 4', '✗  Misreading Piano as happy nostalgia or Remember as cold\n✓  Track **reluctance** (“In spite of myself”) & **sacrificial volta**'],
    ['t5', 'TRAP 5', '✗  Spending 55 mins on Unseen and starving the 30-mark essay\n✓  Stick strictly to **35 mins Unseen** / **40 mins Anthology**'],
    ['t6', 'TRAP 6', '✗  Skipping form & structure on Unseen or panicking at 1 word\n✓  Track **beginning → volta → ending** & never confuse poets'],
  ].map(([id, tab, text]) => [id, igcCard(d.fg, text, { w: 690, size: 28, tab, tabCol: '#C62828', stroke: IGC.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy', jar: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'ms_chen', cast: { ms_chen: { x: 255, y: 455, s: 1.05, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'annoyed', glow: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'dev', cast: { dev: { x: 255, y: 455, s: 1.05, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'deadpan', depth: 1 } } })
    .shot(at('t5') - 0.05, { conf: 'ms_chen', cast: { ms_chen: { x: 255, y: 455, s: 1.05, mood: 'deadpan', jar: 1 } } })
    .shot(at('t6') - 0.05, { conf: 'lens', cast: { lens: { x: 255, y: 440, s: 1.02, mood: 'happy', zoom: 0.85 } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 345);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 760, 210);
  d.pop(hk2, mid('hooks', 0.35), end('hooks') + 0.25, 760, 360);
  d.pop(hk3, mid('hooks', 0.70), end('hooks') + 0.25, 760, 510);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
