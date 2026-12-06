/* Scene 2: Transforming Section A sources without lifting. Fourth Wall Trap & verbatim lifting (4+ words),
   animated 3-stage Harvest -> Distil -> Re-Forge pipeline, Source E tree-canopy transformation, Source B 62%
   apprentices & 1905 looms, hostile Source C Meadow Park £14m flip, framing owns the fact & zero absurd stats. */
scene('sources', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('lens'); d.who('sub');

  const cWall = igcCard(d.fg, '**THE FOURTH WALL & LIFTING RULES:**\n• **Verbatim lifting:** copying **4+ consecutive words** from Section A = **0 original style credit**!\n• **Never write “As Source C says”:** real readers have never seen an exam insert!', { w: 720, size: 28, stroke: '#EF4444', tab: 'ZERO LIFTING', tabCol: '#DC2626', boldFill: '#FFE45C' });

  // Showpiece: 3-Stage Harvest -> Distil -> Re-Forge Pipeline
  const pipeG = G(d.fg);
  E('rect', { x: -375, y: -185, width: 750, height: 370, rx: 22, fill: 'rgba(12,18,34,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, pipeG);
  T(pipeG, 0, -142, 'SECTION A → SECTION B: HARVEST, DISTIL, RE-FORGE', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const stages = [
    ['1. HARVEST', '#F06A8A', -240, ['Star ★ 3–4 facts', 'in Section A pack', 'Stats, cases &', 'opposing claims']],
    ['2. DISTIL', '#F59E0B', 0, ['Drop “Source C”', 'Real-world credit:', '“Municipal audits”', 'Human scale ratios']],
    ['3. RE-FORGE', '#56D69B', 240, ['Active moral verbs', 'Antithesis & poise', 'Audience voice', '100% Style Credit!']],
  ].map(([head, col, cx, pts]) => {
    const b = G(pipeG); tr(b, cx, 14);
    E('rect', { x: -102, y: -116, width: 204, height: 232, rx: 16, fill: 'rgba(20,32,52,0.95)', stroke: col, 'stroke-width': 3.5 }, b);
    E('rect', { x: -102, y: -116, width: 204, height: 42, rx: 14, fill: col }, b);
    T(b, 0, -88, head, { size: 21, weight: 800, anchor: 'middle', fill: '#0B1220' });
    pts.forEach((ln, k) => T(b, 0, -40 + k * 34, ln, { size: 20, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB }));
    return b;
  });
  const a1 = arrow(pipeG, -134, 14, -106, 14, { color: '#FFE45C', width: 5 });
  const a2 = arrow(pipeG, 106, 14, 134, 14, { color: '#FFE45C', width: 5 });

  const qTree = igcQuote(d.fg, {
    text: 'Municipal tree-canopy loss reached **18%** between 2014 and 2024; asphalt pavement temperatures in treeless wards averaged **7°C hotter** during July peaks.',
    who: 'Raw Source E Factfile', where: 'Dry Report Register', w: 730, size: 27,
  });

  const cRef = igcCard(d.fg, '**Grade-9 Re-Forged Speech Upgrade:**\n“Having **stripped** **nearly a fifth** of our city’s living shade in a single decade, can we honestly feign surprise when bare concrete **bakes** poorer neighbourhoods seven degrees hotter every July?”', { w: 720, size: 26, stroke: '#56D69B', tab: 'RE-FORGED VOICE', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cTrain = igcCard(d.fg, '**Two More Pack Transformations:**\n• **62% quit unpaid placements** → “**more than three in five** young trainees… we are not testing grit — we are rationing ambition.”\n• **1905 “Twelve-hour looms”** → modern contrast against unpaid digital overtime!', { w: 720, size: 26, stroke: IGC.amber, tab: 'HUMAN RATIOS', tabCol: '#B45309', boldFill: '#FFE45C' });

  const cHost = igcCard(d.fg, '**Flip a Hostile Source (Meadow Park £14m Arena):**\n“Developers trumpet a promised **£14 million** boost… yet trading a century-old public meadow for overpriced match-day burger stalls confuses **transient private turnover** with **permanent civic wealth**.”', { w: 720, size: 26, stroke: IGC.rose, tab: 'HOSTILE FLIP', tabCol: '#BE123C', boldFill: '#FFE45C' });

  const cFrame = igcCard(d.fg, '**Framing Owns the Fact:**\n“Online lectures save 9 hours weekly” → **“liberated study time”** OR **“atomised bedroom isolation”**!\n✗ Never invent absurd stats (“99.9% of doctors cried”).', { w: 710, size: 27, stroke: IGC.sky, tab: 'FRAMING POWER', tabCol: '#0284C7', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 200, y: 495, s: 0.95, mood: 'deadpan', jar: 1 } } })
    .shot(at('pipe') - 0.05, { set: 'dark', cast: { lens: { x: 185, y: 490, s: 0.88, mood: 'happy', zoom: 0.6 } } })
    .shot(at('tree') - 0.05, { set: 'room', cast: { dev: { x: 200, y: 495, s: 0.95, mood: 'neutral', pen: 1 } } })
    .shot(at('reforge') - 0.05, { set: 'room', cast: { dev: { x: 200, y: 495, s: 0.95, mood: 'happy', pen: 1 } } })
    .shot(at('trainee') - 0.05, { set: 'room', cast: { ms_chen: { x: 200, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hostile') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'smug', depth: 1 } } })
    .shot(at('frame') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'deadpan', depth: 1 } } });

  d.pop(cWall, at('wall') + 0.08, end('wall') + 0.2, 765, 370);
  d.pop(pipeG, at('pipe') + 0.06, end('pipe') + 0.25, 765, 385, 0.96);
  d.pop(qTree, at('tree') + 0.08, end('tree') + 0.2, 765, 375);
  d.pop(cRef, at('reforge') + 0.08, end('reforge') + 0.2, 765, 375);
  d.pop(cTrain, at('trainee') + 0.08, end('trainee') + 0.2, 765, 375);
  d.pop(cHost, at('hostile') + 0.08, end('hostile') + 0.2, 775, 375);
  d.pop(cFrame, at('frame') + 0.08, end('frame') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    stages.forEach((b, i) => op(b, P(t, mid('pipe', 0.1 + i * 0.28), 0.28, linear)));
    a1.set(P(t, mid('pipe', 0.34), 0.28, ease));
    a2.set(P(t, mid('pipe', 0.62), 0.28, ease));
  };
});
