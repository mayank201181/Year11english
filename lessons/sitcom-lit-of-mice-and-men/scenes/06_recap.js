/* Scene 6: Save yourself some marks (3 memory hooks B-J-H-D-A, C-L-C-W, P-B-B-H-B-P
   + 6 rapid confessional Edexcel 4ET1 Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const banner = igcCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree memory hooks + six Edexcel 4ET1 Paper 1 Section C examiner traps', { w: 720, size: 30, stroke: IGC.gold, boldFill: '#FFE45C' });
  const hk1 = igcCard(d.fg, '**B-J-H-D-A:** Bindle-stiff · Jim Crow · Hollywood · Disposability · American Dream', { w: 720, size: 26, icon: 'tick', stroke: IGC.rose, boldFill: IGC.rose });
  const hk2 = igcCard(d.fg, '**C-L-C-W:** Section 4 outcasts — Crooks · Lennie · Candy · Curley’s Wife', { w: 720, size: 26, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });
  const hk3 = igcCard(d.fg, '**P-B-B-H-B-P:** Pool → Bunkhouse → Bunkhouse → Harness → Barn → Pool', { w: 720, size: 26, icon: 'tick', stroke: IGC.sky, boldFill: IGC.sky });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Opening with a bolt-on 1929 Hoover history paragraph\n✓  Start with **Steinbeck’s construct** & weave AO4 inside character analysis'],
    ['t2', 'TRAP 2', '✗  Expecting an extract / AO2 marks, or treating characters as real\n✓  Section C is **closed-book (20 AO1 + 20 AO4)** — analyse constructs!'],
    ['t3', 'TRAP 3', '✗  Flattening Curley’s wife or claiming “women had no rights”\n✓  Women won the vote in **1920** — yet domestic dependence trapped her'],
    ['t4', 'TRAP 4', '✗  Claiming California had no racism outside the Deep South\n✓  Crooks’s shed & **1905 civil code** expose de facto Jim Crow terror'],
    ['t5', 'TRAP 5', '✗  Giving Crooks’s quote to George, or blaming anger in Section 6\n✓  **Crooks** says “nobody gets no land”; **George** acts out of mercy!'],
    ['t6', 'TRAP 6', '✗  Plot retelling that misses Section 6 & ignores Slim / Carlson\n✓  Plan **3–4 conceptual ideas** & end on the heron + Carlson’s final line'],
  ].map(([id, tab, text]) => [id, igcCard(d.fg, text, { w: 700, size: 27, tab, tabCol: '#C62828', stroke: IGC.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'happy', jar: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'ms_chen', cast: { ms_chen: { x: 255, y: 455, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.0, mood: 'deadpan', depth: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'dev', cast: { dev: { x: 255, y: 455, s: 1.04, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.0, mood: 'annoyed', glow: 1 } } })
    .shot(at('t5') - 0.05, { conf: 'lens', cast: { lens: { x: 255, y: 440, s: 1.0, mood: 'happy', zoom: 0.8 } } })
    .shot(at('t6') - 0.05, { conf: 'ms_chen', cast: { ms_chen: { x: 255, y: 455, s: 1.04, mood: 'happy', jar: 1 } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 345);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 760, 210);
  d.pop(hk2, mid('hooks', 0.42), end('hooks') + 0.25, 760, 360);
  d.pop(hk3, mid('hooks', 0.72), end('hooks') + 0.25, 760, 510);

  TRAPS.forEach(([id, cardEl], idx) => {
    const tEnd = idx === TRAPS.length - 1 ? Infinity : end(id) + 0.2;
    d.pop(cardEl, at(id) + 0.06, tEnd, 780, 380);
  });

  return t => { d.upd(t); };
});
