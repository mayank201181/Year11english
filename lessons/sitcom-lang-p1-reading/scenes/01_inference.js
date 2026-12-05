/* Scene 1: Explicit retrieval vs implicit inference. Box the section first, mountain travelogue (Guide Tenzing),
   animated Iceberg, paraphrasing trap, ferry crossing Band-2 vs Grade-9 micro-quotes, father's chipped mugs memoir. */
scene('inference', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub');

  const cBox = igcCard(d.fg, '**RULE ZERO — BOX THE SECTION FIRST**\nDraw a box around the exact lines/section named in the question.\nEvidence pulled from outside that box scores **0 marks**.', { w: 710, size: 30, stroke: '#EF4444', tab: 'EXAM RULE', tabCol: '#DC2626', boldFill: '#FFE45C' });
  const qTenz = igcQuote(d.fg, {
    text: 'At 4:15 a.m. the paraffin stove coughed twice and died. Guide Tenzing **said nothing; he simply unclipped** the spare flint — **polished bright as a coin by twenty winters** — and struck again.',
    who: 'Mountain Travelogue', where: 'Guide Discovery', w: 740, size: 28,
  });
  const ice = igcIceberg(d.fg);
  const cPara = igcCard(d.fg, '✗  **Paraphrasing Trap:** “cleaned for twenty years” (merely swaps synonyms!)\n✓  **Because / Therefore test:** push one layer deeper into **psychological state, motive, or power dynamic**.', { w: 710, size: 28, stroke: IGC.amber, tab: 'NO PARAPHRASING', tabCol: '#B45309', boldFill: '#56D69B' });
  const qFerry = igcQuote(d.fg, {
    text: 'I stood **wedged** beside a crate of **damp cabbages** while diesel fumes thickened the stair-well, counting the **rust-blisters** along the lifeboat davits and **calculating** how fast woollen boots sink.',
    who: 'Ferry Crossing Extract', where: '4-Mark Inference', w: 740, size: 28,
  });
  const cG9 = igcCard(d.fg, '**Grade-9 Layered Inference (2–5 word micro-quotes):**\n• **“wedged”** → claustrophobic indignity\n• **“rust-blisters”** → hyper-vigilant distrust of neglect\n• **“calculating”** → wry, self-deprecating unease', { w: 710, size: 28, stroke: '#56D69B', tab: 'GRADE-9 UPGRADE', tabCol: '#15803D', boldFill: '#FFE45C' });
  const cMugs = igcCard(d.fg, '**Memoir Worked Example:**\nExplicit: father hides the **“chipped mugs”** behind flour tins.\nImplicit: paired with voice **“half an octave higher”**, it exposes **social insecurity & anxious performance**.', { w: 710, size: 28, stroke: IGC.sky, tab: 'QUOTE-CLUSTER-CONCEPT', tabCol: '#0284C7', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('tenz') - 0.05, { set: 'dark', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'deadpan', depth: 0.5 } } })
    .shot(at('ice') - 0.05, { set: 'dark', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'smug', depth: 1 } } })
    .shot(at('para') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'neutral', pen: 1 } } })
    .shot(at('ferry') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('grade9') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'smug', depth: 1 } } })
    .shot(at('mugs') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(cBox, at('box') + 0.08, end('box') + 0.2, 760, 365);
  d.pop(qTenz, at('tenz') + 0.08, end('tenz') + 0.2, 760, 375);
  d.pop(ice, at('ice') + 0.06, end('ice') + 0.25, 765, 385, 0.96);
  d.pop(cPara, at('para') + 0.08, end('para') + 0.2, 760, 370);
  d.pop(qFerry, at('ferry') + 0.08, end('ferry') + 0.2, 760, 375);
  d.pop(cG9, at('grade9') + 0.08, end('grade9') + 0.2, 775, 375);
  d.pop(cMugs, at('mugs') + 0.08, end('mugs') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    if (t >= at('ice') && t < at('para')) {
      const p = clamp((t - at('ice')) / Math.max(0.1, end('ice') - at('ice')));
      ice.step(1 + p * 2.4);
    }
  };
});
