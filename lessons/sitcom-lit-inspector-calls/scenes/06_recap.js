/* Scene 6: Save yourself some marks (4 memory hooks + 6 rapid confessional Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const banner = igcCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour Grade-9 memory hooks + six Edexcel 4ET1 examiner traps', { w: 720, size: 30, stroke: IGC.gold, boldFill: '#FFE45C' });
  const hk1 = igcCard(d.fg, '**LIGHTS:** Light · Doors · Cues · House · Props · Cliffs', { w: 740, size: 23, icon: 'tick', stroke: IGC.rose, boldFill: IGC.rose });
  const hk2 = igcCard(d.fg, '**B-S-G-E-S:** Birling → Sheila → Gerald → Eric → Sybil', { w: 740, size: 23, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });
  const hk3 = igcCard(d.fg, '**M-G-C:** Mouthpiece · Ghoul · Catalyst (construct)', { w: 740, size: 23, icon: 'tick', stroke: IGC.sky, boldFill: IGC.sky });
  const hk4 = igcCard(d.fg, '**ACT-CRAFT-AIM:** Act → micro-quote/stagecraft → aim', { w: 740, size: 23, icon: 'tick', stroke: IGC.amber, boldFill: IGC.amber });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Bolt-on Titanic or 1945 history paragraphs for AO4\n✓  **Zero separate AO4 marks** — frame 1912 vs 1945 as **AO2 dramatic irony**!'],
    ['t2', 'TRAP 2', '✗  Analysing speeches like a prose novel with zero stagecraft\n✓  Weave **2+ stagecraft cues** (lighting, props, doors, **[cutting through, massively]**)'],
    ['t3', 'TRAP 3', '✗  Treating Goole or Eva as real people with private lives\n✓  Open with **“Priestley constructs…”**, **“juxtaposes…”**, **“punctures…”**'],
    ['t4', 'TRAP 4', '✗  Claiming “all the younger generation change”\n✓  Nuance **Gerald Croft (30)**: brief Act 2 pity → leads Act 3 cover-up!'],
    ['t5', 'TRAP 5', '✗  Retelling plot Act 1 → 3 or “makes the audience want to watch on”\n✓  Organise **conceptually across all 3 acts** & name the exact tension'],
    ['t6', 'TRAP 6', '✗  Stopping at “fire and blood and anguish” & skipping the final 10 mins\n✓  Analyse the **hoax litmus test** + **sharp telephone ring** cyclical trap!'],
  ].map(([id, tab, text]) => [id, igcCard(d.fg, text, { w: 695, size: 27, tab, tabCol: '#C62828', stroke: IGC.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'happy', jar: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { dev: { x: 200, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'ms_chen', cast: { ms_chen: { x: 255, y: 455, s: 1.05, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'lens', cast: { lens: { x: 255, y: 440, s: 1.02, mood: 'happy', zoom: 0.85 } } })
    .shot(at('t3') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'deadpan', depth: 1 } } })
    .shot(at('t4') - 0.05, { conf: 'dev', cast: { dev: { x: 255, y: 455, s: 1.05, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'annoyed', glow: 1 } } })
    .shot(at('t6') - 0.05, { conf: 'ms_chen', cast: { ms_chen: { x: 255, y: 455, s: 1.05, mood: 'happy', jar: 1 } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 345);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 765, 175);
  d.pop(hk2, mid('hooks', 0.28), end('hooks') + 0.25, 765, 290);
  d.pop(hk3, mid('hooks', 0.54), end('hooks') + 0.25, 765, 405);
  d.pop(hk4, mid('hooks', 0.78), end('hooks') + 0.25, 765, 520);

  TRAPS.forEach(([id, cardEl], idx) => d.pop(cardEl, at(id) + 0.06, idx === TRAPS.length - 1 ? Infinity : end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
