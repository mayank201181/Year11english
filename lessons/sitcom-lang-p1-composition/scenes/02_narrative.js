/* Scene 2: Cyclical framing, motifs & tight narrative arcs. Candidate X vs Candidate Y (12-min piano recital),
   Rule of One, animated ARC-4 transformed cyclical loop, cracked blue porcelain cup opening & closing,
   brass latchkey last-line planning, dialogue/past-perfect/fulcrum rules. */
scene('narrative', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens');

  const cCand = igcCard(d.fg, '✗ **Candidate X:** secret map → Cairo crash → curse → “it was all a dream”\n✓ **Candidate Y (Grade 9):** **500 words** during a **12-minute piano recital**, where a **chipped metronome** echoes a family quarrel.', { w: 715, size: 28, stroke: IGC.rose, tab: '60-MINUTE SCOPE', tabCol: '#BE123C', boldFill: '#56D69B' });
  const cRule1 = igcCard(d.fg, '**The Rule of One (500–650 words):**\n• **1 protagonist** (max **2 characters** total)\n• **1 central emotional tension**\n• **At most 15 minutes** of real-time scene (+ 1 short flashback)', { w: 710, size: 28, stroke: '#56D69B', tab: 'RULE OF ONE', tabCol: '#15803D', boldFill: '#FFE45C' });

  // Animated ARC-4 transformed cyclical narrative loop
  const arcG = G(d.fg);
  E('rect', { x: -375, y: -185, width: 750, height: 370, rx: 22, fill: 'rgba(26,12,38,0.96)', stroke: '#E879F9', 'stroke-width': 4 }, arcG);
  T(arcG, 0, -140, 'ARC-4 MICRO-NARRATIVE: TRANSFORMED CYCLICAL LOOP', { size: 23, weight: 800, anchor: 'middle', fill: '#F0ABFC' });
  E('circle', { cx: -200, cy: 18, r: 102, fill: 'none', stroke: '#C026D3', 'stroke-width': 4, 'stroke-dasharray': '9 6' }, arcG);
  E('circle', { cx: -200, cy: 18, r: 44, fill: 'rgba(232,121,249,0.2)', stroke: '#F0ABFC', 'stroke-width': 3 }, arcG);
  T(arcG, -200, 14, 'MOTIF', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(arcG, -200, 38, 'Object', { size: 18, weight: 700, anchor: 'middle', fill: '#F5D0FE', font: FB });
  const nodePos = [[-200, -84], [-98, 18], [-200, 120], [-302, 18]];
  const stepData = [
    ['1. In Medias Res + Motif', '#38BDF8'],
    ['2. Brief Analepsis (Flashback)', '#FACC15'],
    ['3. Quiet Epiphany / Choice', '#F06A8A'],
    ['4. Transformed Cyclical Return', '#56D69B'],
  ];
  const nodes = nodePos.map(([nx, ny], i) => {
    const n = G(arcG);
    E('circle', { cx: nx, cy: ny, r: 22, fill: stepData[i][1], stroke: '#0F172A', 'stroke-width': 3 }, n);
    T(n, nx, ny + 8, String(i + 1), { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
    return n;
  });
  const rows = stepData.map(([txt, col], i) => {
    const r = G(arcG); tr(r, 155, -72 + i * 66);
    E('rect', { x: -195, y: -25, width: 390, height: 50, rx: 12, fill: 'rgba(18,16,38,0.95)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -176, 8, txt, { size: 22, weight: 800, fill: '#FFFFFF' });
    return r;
  });

  const qCup1 = igcQuote(d.fg, {
    text: 'Hot tap-water hissed over my knuckles, steaming the **hairline glue-scar** along my mother’s **blue porcelain cup** while her footsteps paused on the stairs behind me.',
    who: 'Apology Narrative · Opening', where: 'In Medias Res + Motif', w: 740, size: 27,
  });
  const qCup2 = igcQuote(d.fg, {
    text: 'Setting the warm blue cup between us — **glue-scar turned outward in the morning light** — I poured the tea and waited for her to sit.',
    who: 'Apology Narrative · Closing', where: 'Action-as-Subtext', w: 740, size: 28,
  });
  const cKey = igcCard(d.fg, '**Draft Your Last Line on Scrap Paper First:**\n“On the hallway table lay the **brass latchkey** — no longer a cold weight anchoring me to my father’s silence, but **light enough, at last, to leave behind** beside the unlatched door.”', { w: 715, size: 27, stroke: IGC.sky, tab: 'CYCLICAL DESTINATION', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cBans = igcCard(d.fg, '• **Minimal dialogue:** 2–4 oblique lines beat ping-pong chatter\n• **Flashback tense:** past perfect (“Three winters earlier, he **had promised**…”)\n• **1-sentence fulcrum paragraph** · ✗ BAN “it was all a dream”!', { w: 715, size: 27, stroke: IGC.amber, tab: 'CRAFT RULES', tabCol: '#B45309', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('rule1') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('arc4') - 0.05, { set: 'dark', cast: { lens: { x: 185, y: 495, s: 0.88, mood: 'happy', zoom: 0.85 } } })
    .shot(at('teacup') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'happy', pen: 1 } } })
    .shot(at('teacup2') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'smug', depth: 1 } } })
    .shot(at('latchkey') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('bans') - 0.05, { conf: 'dev', cast: { dev: { x: 255, y: 450, s: 1.04, mood: 'smug' } } });

  d.pop(cCand, at('candxy') + 0.08, end('candxy') + 0.2, 760, 375);
  d.pop(cRule1, at('rule1') + 0.08, end('rule1') + 0.2, 760, 370);
  d.pop(arcG, at('arc4') + 0.06, end('arc4') + 0.25, 765, 385, 0.95);
  d.pop(qCup1, at('teacup') + 0.08, end('teacup') + 0.2, 760, 375);
  d.pop(qCup2, at('teacup2') + 0.08, end('teacup2') + 0.2, 775, 375);
  d.pop(cKey, at('latchkey') + 0.08, end('latchkey') + 0.2, 760, 375);
  d.pop(cBans, at('bans') + 0.08, end('bans') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    nodes.forEach((n, i) => {
      const p = P(t, mid('arc4', 0.1 + i * 0.21), 0.25, linear);
      op(n, p); op(rows[i], p);
    });
  };
});
