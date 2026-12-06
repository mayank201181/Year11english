/* Scene 4: Comparing rhetorical methods. Fast-fashion landfill extracts, animated Empirical vs Visceral
   Rhetorical Engines Arena, 5 non-fiction method families (including hypophora, agentless passive vs active,
   anaphora), commuter trains litotes vs hyperbole/zoomorphic metaphor, and banning technique-spotting & false symmetry. */
scene('methods', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const qFash = igcQuote(d.fg, {
    text: 'Source C: “**Every 60 seconds**, a refuse truck’s weight in unworn polyester is incinerated or buried — representing **$100 billion** in squandered raw materials annually.”\nSource D: “**Stand on the dunes** outside Atacama at dusk… a **suffocating tide** of price-tagged party dresses.”',
    who: 'Fast-Fashion Landfill Pack', where: 'Method Contrast', w: 740, size: 24,
  });

  // Showpiece: Contrasting Rhetorical Engines Arena (Empirical VS Visceral)
  const engG = G(d.fg);
  E('rect', { x: -375, y: -190, width: 750, height: 380, rx: 22, fill: 'rgba(12,18,34,0.96)', stroke: IGC.gold, 'stroke-width': 4 }, engG);
  T(engG, 0, -148, 'CONTRASTING RHETORICAL ENGINES ON ONE TOPIC', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left blue empirical engine
  const leftE = G(engG);
  E('rect', { x: -350, y: -116, width: 304, height: 274, rx: 16, fill: 'rgba(30,58,138,0.34)', stroke: '#38BDF8', 'stroke-width': 3.5 }, leftE);
  T(leftE, -198, -76, 'EMPIRICAL ENGINE', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(leftE, -198, -44, '(Source C · Macro Logos)', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  ['• Compressed time (“60 secs”)', '• Monetised waste (“$100B”)', '• Institutional / rational logos'].forEach((ln, k) =>
    T(leftE, -330, 0 + k * 36, ln, { size: 18, weight: 700, fill: '#FFFFFF', font: FB }));
  E('rect', { x: -332, y: 102, width: 268, height: 42, rx: 10, fill: '#0284C7' }, leftE);
  T(leftE, -198, 129, 'Compels rational assent', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Centre VS badge
  const vsB = G(engG);
  E('rect', { x: -34, y: -26, width: 68, height: 56, rx: 12, fill: '#0F172A', stroke: '#FFE45C', 'stroke-width': 3.5 }, vsB);
  T(vsB, 0, 12, 'VS', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Right rose visceral engine
  const rightE = G(engG);
  E('rect', { x: 46, y: -116, width: 304, height: 274, rx: 16, fill: 'rgba(131,24,67,0.34)', stroke: '#F06A8A', 'stroke-width': 3.5 }, rightE);
  T(rightE, 198, -76, 'VISCERAL ENGINE', { size: 22, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(rightE, 198, -44, '(Source D · Sensory Pathos)', { size: 18, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  ['• Direct imperative (“Stand”)', '• Metaphor (“suffocating tide”)', '• Intimate sensory immersion'].forEach((ln, k) =>
    T(rightE, 66, 0 + k * 36, ln, { size: 18, weight: 700, fill: '#FFFFFF', font: FB }));
  E('rect', { x: 64, y: 102, width: 268, height: 42, rx: 10, fill: '#BE123C' }, rightE);
  T(rightE, 198, 129, 'Provokes moral complicity', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const cFam1 = igcCard(d.fg, '**Method Families 1–3:**\n1. **Evidential Framing:** macro-statistics vs intimate micro-anecdote\n2. **Figurative Patterns:** semantic fields · **hyperbole** vs **litotes**\n3. **Rhetorical Logic:** **hypophora** (Q + instant answer) · **antithesis** · concession', { w: 725, size: 25, stroke: IGC.sky, tab: 'FAMILIES 1–3', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cFam2 = igcCard(d.fg, '**Method Families 4–5:**\n4. **Voice:** inclusive “we/our” vs “you” · **agentless passive** (“errors were incurred”) vs dynamic active (“executives gutted”)\n5. **Syntactic Pacing:** **anaphora** (repeated openings) · tricolons · minor drops · **bathos**', { w: 725, size: 25, stroke: IGC.amber, tab: 'FAMILIES 4–5', tabCol: '#B45309', boldFill: '#FFE45C' });

  const qTrain = igcQuote(d.fg, {
    text: 'Source B: “**One can scarcely call** standing wedged beneath a dripping air-vent for forty miles **a triumph** of twenty-first-century engineering.”\nSource D: “Every morning rush hour **traps** thousands of commuters inside **sweltering cattle-trucks** of misery!”',
    who: 'Commuter Rail Criticism', where: 'Litotes vs Hyperbole', w: 740, size: 24,
  });
  const cLit = igcCard(d.fg, '• **Source B — Litotes (ironic understatement):** negates contrary (“scarcely… a triumph”) + detached “One” → cool poise; reader supplies the outrage!\n• **Source D — Hyperbole + Zoomorphic Metaphor:** “traps… sweltering cattle-trucks” → dehumanising populist anger.', { w: 725, size: 25, stroke: '#56D69B', tab: 'LITOTES VS HYPERBOLE', tabCol: '#15803D', boldFill: '#FFE45C' });
  const cSpot = igcCard(d.fg, '**Terminology Is a Lens, Never a Trophy!**\n✗ Effect-free spotting (“Writer B uses hypophora”)\n✗ **False symmetry** (“Source A uses adjectives whereas Source B uses verbs”)\n✗ Ban **“makes the reader want to read on”**!', { w: 720, size: 26, stroke: '#EF4444', tab: 'NO FEATURE-SPOTTING', tabCol: '#DC2626', boldFill: '#FFE45C' });

  d.shot(0, { set: 'dark', cast: { lens: { x: 195, y: 485, s: 0.92, mood: 'neutral', zoom: 0.4 } } })
    .shot(at('engines') - 0.05, { set: 'dark', cast: { lens: { x: 185, y: 490, s: 0.9, mood: 'happy', zoom: 0.9 } } })
    .shot(at('fams1') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('fams2') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'smug', glow: 1 } } })
    .shot(at('trains') - 0.05, { set: 'room', cast: { sub: { x: 200, y: 490, s: 0.92, mood: 'deadpan', depth: 0.6 } } })
    .shot(at('litotes') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'smug', depth: 1 } } })
    .shot(at('spot') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'annoyed', pen: 1 } } });

  d.pop(qFash, at('fashion') + 0.08, end('fashion') + 0.2, 760, 375);
  d.pop(engG, at('engines') + 0.06, end('engines') + 0.25, 765, 385, 0.95);
  d.pop(cFam1, at('fams1') + 0.08, end('fams1') + 0.2, 760, 375);
  d.pop(cFam2, at('fams2') + 0.08, end('fams2') + 0.2, 775, 375);
  d.pop(qTrain, at('trains') + 0.08, end('trains') + 0.2, 760, 375);
  d.pop(cLit, at('litotes') + 0.08, end('litotes') + 0.2, 775, 375);
  d.pop(cSpot, at('spot') + 0.08, end('spot') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    op(leftE, P(t, mid('engines', 0.14), 0.25, linear));
    op(vsB, P(t, mid('engines', 0.44), 0.25, pop));
    op(rightE, P(t, mid('engines', 0.56), 0.25, linear));
  };
});
