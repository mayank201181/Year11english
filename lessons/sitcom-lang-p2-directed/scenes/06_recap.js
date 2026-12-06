/* Scene 6: Save yourself some marks (4 Grade-9 Paper 2B memory hooks + 6 rapid confessional Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const banner = igcCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nFour Grade-9 formulas + six OxfordAQA Paper 2B examiner traps', { w: 720, size: 31, stroke: IGC.gold, boldFill: '#FFE45C' });
  const hk1 = igcCard(d.fg, '**FAP-R:** Form · Audience · Purpose · Register', { w: 720, size: 24, icon: 'tick', stroke: IGC.sky, boldFill: IGC.sky });
  const hk2 = igcCard(d.fg, '**NEVER TWO S’s:** Sir/Madam → faithfully · Named → sincerely', { w: 720, size: 24, icon: 'tick', stroke: IGC.rose, boldFill: IGC.rose });
  const hk3 = igcCard(d.fg, '**ELP TRIAD:** Ethos · Logos · Pathos (zero shrill clichés!)', { w: 720, size: 24, icon: 'tick', stroke: IGC.amber, boldFill: IGC.amber });
  const hk4 = igcCard(d.fg, '**H-C-E-R-C:** Hook · Context · Proof · Rebuttal · Cycle (6+50+4m)', { w: 720, size: 24, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Dear Sir or Madam + Yours sincerely, or drawn newspaper columns\n✓  Obey **never two S’s** + use **Headline, Strapline & authentic register**'],
    ['t2', 'TRAP 2', '✗  Verbatim lifting (4+ words) or writing “As Source C says”\n✓  **Harvest, Distil & Re-Forge** into real-world attribution'],
    ['t3', 'TRAP 3', '✗  Fake absurd statistics (“98.7%”) or noisy DAFOREST stuffing (“?!”)\n✓  Balance **Ethos, Logos & restrained Pathos** (hypophora, antithesis)'],
    ['t4', 'TRAP 4', '✗  Genre evaporation & “Firstly / Secondly / In conclusion”\n✓  Sustain voice throughout + link paragraphs via **echo transitions**'],
    ['t5', 'TRAP 5', '✗  Strawman ridicule (“clueless idiots”) or ignoring objections\n✓  **Steelman** the strongest opposing case (**Admittedly… Yet…**)'],
    ['t6', 'TRAP 6', '✗  Comma splices, peer slang, apostrophe slips, or 80 min on Sec A\n✓  Protect **60 minutes** (6 plan + 50 draft + **4-minute SPaG audit**)!'],
  ].map(([id, tab, text]) => [id, igcCard(d.fg, text, { w: 700, size: 27, tab, tabCol: '#C62828', stroke: IGC.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 200, y: 495, s: 0.95, mood: 'happy', jar: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { dev: { x: 200, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'ms_chen', cast: { ms_chen: { x: 255, y: 455, s: 1.04, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'deadpan', depth: 1 } } })
    .shot(at('t3') - 0.05, { conf: 'dev', cast: { dev: { x: 255, y: 455, s: 1.04, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'lens', cast: { lens: { x: 255, y: 440, s: 1.02, mood: 'happy', zoom: 0.8 } } })
    .shot(at('t5') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'smug', depth: 1 } } })
    .shot(at('t6') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'annoyed', glow: 1 } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 765, 355);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 765, 165);
  d.pop(hk2, mid('hooks', 0.24), end('hooks') + 0.25, 765, 290);
  d.pop(hk3, mid('hooks', 0.48), end('hooks') + 0.25, 765, 415);
  d.pop(hk4, mid('hooks', 0.72), end('hooks') + 0.25, 765, 540);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 780, 380));

  return t => { d.upd(t); };
});
