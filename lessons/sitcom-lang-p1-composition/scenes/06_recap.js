/* Scene 6: Save yourself some marks (recap formulas ZOOM-5, ARC-4 & TiPToP, PACE + 6 rapid confessional Examiner Traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const banner = igcCard(d.fg, '**SAVE YOURSELF SOME MARKS**\nThree Grade-9 memory hooks + six OxfordAQA Paper 1B examiner traps', { w: 720, size: 30, stroke: IGC.gold, boldFill: '#FFE45C' });
  const hk1 = igcCard(d.fg, '**ZOOM-5:** Wide Sky → Mid-Ground → Micro-Object → Non-Visual → Sky Return', { w: 720, size: 26, icon: 'tick', stroke: IGC.rose, boldFill: IGC.rose });
  const hk2 = igcCard(d.fg, '**ARC-4 & TiPToP:** In Medias Res + Motif → Analepsis → Epiphany → Cycle', { w: 720, size: 26, icon: 'tick', stroke: '#56D69B', boldFill: '#56D69B' });
  const hk3 = igcCard(d.fg, '**PACE (Final 5 min):** Punctuation · Agreement · Confusables · Echoes', { w: 720, size: 26, icon: 'tick', stroke: IGC.sky, boldFill: IGC.sky });

  const TRAPS = [
    ['t1', 'TRAP 1', '✗  Repeated comma splices or “posh-comma” semicolons\n✓  **Check both sides stand alone** — cure with **;**  **:**  or full stop!'],
    ['t2', 'TRAP 2', '✗  Turning description into action plot or ending “it was all a dream”\n✓  Move your **ZOOM-5 camera**; close stories with a **cyclical motif**'],
    ['t3', 'TRAP 3', '✗  Purple prose (“lugubrious, gargantuan, azure ocean”)\n✓  **One exact dynamic verb** beats four random thesaurus adjectives'],
    ['t4', 'TRAP 4', '✗  One-sided discursive rants or fake stats (“94.7% of professors”)\n✓  **Steelman** fairly (“Admittedly…”), then pivot on deeper principle'],
    ['t5', 'TRAP 5', '✗  Accidental tense drift (“walked… whispers”) & walls of text\n✓  Stay consistent and break every **TiPToP** shift cleanly'],
    ['t6', 'TRAP 6', '✗  Writing until “pens down” and skipping proofreading\n✓  Protect **5 min for PACE** (**its/it’s**, **affect/effect**, **definitely**)!'],
  ].map(([id, tab, text]) => [id, igcCard(d.fg, text, { w: 695, size: 28, tab, tabCol: '#C62828', stroke: IGC.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy', jar: 1 } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'ms_chen', cast: { ms_chen: { x: 255, y: 455, s: 1.05, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'lens', cast: { lens: { x: 255, y: 440, s: 1.02, mood: 'annoyed', zoom: 0.9 } } })
    .shot(at('t3') - 0.05, { conf: 'dev', cast: { dev: { x: 255, y: 455, s: 1.05, mood: 'smug' } } })
    .shot(at('t4') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'deadpan', depth: 1 } } })
    .shot(at('t5') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'annoyed', glow: 1 } } })
    .shot(at('t6') - 0.05, { conf: 'ms_chen', cast: { ms_chen: { x: 255, y: 455, s: 1.05, mood: 'happy', jar: 1 } } });

  d.pop(banner, at('intro') + 0.08, end('intro') + 0.2, 760, 345);
  d.pop(hk1, at('hooks') + 0.06, end('hooks') + 0.25, 760, 210);
  d.pop(hk2, mid('hooks', 0.35), end('hooks') + 0.25, 760, 360);
  d.pop(hk3, mid('hooks', 0.70), end('hooks') + 0.25, 760, 510);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
