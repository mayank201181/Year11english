/* Scene 3: Sentence forms, syntax & punctuation craft. Deep-sea diving periodic sentence + minor fragment
   ("Dead zero."), pacing waveform diagram, cumulative vs periodic, length juxtaposition ("Nobody looked."),
   polysyndeton vs asyndeton, colon/semicolon/dashes hinges. */
scene('syntax', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('hinge');

  const qDive = igcQuote(d.fg, {
    text: 'Thirty metres of black water still pressed down between my mask and the hull, **cold, unyielding, indifferent** to arithmetic — and on my wrist, behind fogged glass, the needle touched zero. **Dead zero.**',
    who: 'Deep-Sea Diving Memoir', where: 'Delayed Reveal + Minor Drop', w: 740, size: 27,
  });

  // Animated syntactic waveform card
  const waveG = G(d.fg);
  E('rect', { x: -365, y: -175, width: 730, height: 350, rx: 22, fill: 'rgba(18,16,32,0.96)', stroke: IGC.amber, 'stroke-width': 4 }, waveG);
  T(waveG, 0, -126, 'SYNTACTIC PACING: BUILDUP  →  MINOR DROP', { size: 25, weight: 800, anchor: 'middle', fill: IGC.amber });
  E('rect', { x: -330, y: -92, width: 420, height: 156, rx: 14, fill: 'rgba(255,181,71,0.14)', stroke: '#F59E0B', 'stroke-width': 3 }, waveG);
  const wPath = E('path', { d: 'M-306,22 Q-245,0 -195,8 T-90,-10 T10,-26 T68,-36', fill: 'none', stroke: '#FACC15', 'stroke-width': 5, 'stroke-linecap': 'round' }, waveG);
  T(waveG, -120, -60, 'Multi-clause buildup + asyndetic tricolon', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(waveG, -120, 48, 'Reader holds breath across clauses', { size: 21, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  E('line', { x1: 112, y1: -92, x2: 112, y2: 76, stroke: '#EF4444', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, waveG);
  const dropBox = G(waveG);
  E('rect', { x: 132, y: -12, width: 204, height: 76, rx: 14, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 3.5 }, dropBox);
  T(dropBox, 234, 20, 'MINOR DROP', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(dropBox, 234, 50, '“Dead zero.”', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(waveG, 0, 128, 'Connect rhythm directly to physical / psychological state!', { size: 25, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const cCum = igcCard(d.fg, '**Periodic vs Cumulative:**\n• **Periodic** delays the main clause → **suspense / claustrophobia**\n• **Cumulative** leads with main clause + trailing detail → **overload**\n✗ NEVER write “a short sentence creates impact”!', { w: 710, size: 28, stroke: IGC.sky, tab: 'SENTENCE ARCHITECTURE', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cContr = igcCard(d.fg, '**Juxtaposition of length:**\nAfter a sprawling **38-word cumulative wave** of bazaar clamour, the two-word sentence **“Nobody looked.”** severs the rhythm — enacting abrupt emotional isolation.', { w: 710, size: 29, stroke: '#56D69B', tab: 'GRADE-9 CONTRAST', tabCol: '#15803D', boldFill: '#FFE45C' });
  const cLists = igcCard(d.fg, '**Count the conjunctions:**\n• **Polysyndeton** (“and over… and through…”) → endless exhaustion\n• **Asyndeton** (“darted, ducked, vanished”) → rapid, clipped tempo', { w: 710, size: 29, stroke: IGC.amber, tab: 'LISTING RHYTHMS', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cMarks = igcCard(d.fg, '**Punctuation Hinges:**\n• **Colon (:):** stark / ironic reveal (“until every tendon burned **:** ahead lay only another identical ridge”)\n• **Semicolon (;):** poised balance  ·  **Dashes (— … —):** candid aside', { w: 710, size: 28, stroke: IGC.rose, tab: 'HINGE MARKS', tabCol: '#BE123C', boldFill: '#FFE45C' });

  d.shot(0, { set: 'dark', cast: { hinge: { x: 195, y: 485, s: 0.94, mood: 'smug', glow: 0.6 } } })
    .shot(at('per') - 0.05, { set: 'dark', cast: { hinge: { x: 195, y: 485, s: 0.94, mood: 'happy', glow: 1 } } })
    .shot(at('cum') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'deadpan', jar: 1 } } })
    .shot(at('contr') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'happy', pen: 1 } } })
    .shot(at('lists') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'happy', glow: 0.8 } } })
    .shot(at('marks') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'smug', glow: 1 } } });

  d.pop(qDive, at('dive') + 0.08, end('dive') + 0.2, 760, 375);
  d.pop(waveG, at('per') + 0.06, end('per') + 0.25, 765, 385, 0.96);
  d.pop(cCum, at('cum') + 0.08, end('cum') + 0.2, 760, 375);
  d.pop(cContr, at('contr') + 0.08, end('contr') + 0.2, 760, 370);
  d.pop(cLists, at('lists') + 0.08, end('lists') + 0.2, 775, 375);
  d.pop(cMarks, at('marks') + 0.08, end('marks') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    op(dropBox, P(t, mid('per', 0.62), 0.3, linear));
  };
});
