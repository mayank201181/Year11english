/* Scene 5: Woven Grade-9 comparative paragraphs (WEAVE). Draft 1 vs Draft 2 factory peril comparison,
   4 top-band criteria in 1 sentence, animated 5-rung WEAVE comparative blueprint, upgraded analytical hinges,
   lighthouse keeping worked example (Source A memoir vs Source D automation brochure), and Paper 2A 60-min clock. */
scene('weave', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('hinge');

  const qDraft = igcQuote(d.fg, {
    text: 'Draft 1: “In Source A, the writer uses lots of metaphors… **‘furnace jaws’**. Also, in Source C, the writer uses statistics.”\nDraft 2: “Both writers expose the **physical peril** of industrial labour, **yet whereas** Source A’s eyewitness demonises the machinery… via **‘furnace jaws’**, Source C’s inspectorate report… relying on stark fatality ratios (**‘fourteen per thousand’**) to compel parliamentary reform.”',
    who: '12–16 Mark Comparison Opening', where: 'Band 2 vs Grade 9', w: 745, size: 22,
  });
  const cFour = igcCard(d.fg, '**4 Top-Band Criteria Inside ONE Sentence:**\n1. Overarching conceptual thesis (**“physical peril”**)\n2. Sharp comparative hinge (**“yet whereas”**)\n3. Paired zoomed micro-quotes (**“furnace jaws”** vs **“fourteen per thousand”**)\n4. Contextualised purpose (**eyewitness dread** vs **parliamentary reform**)', { w: 725, size: 25, stroke: '#56D69B', tab: '4 IN 1 SENTENCE', tabCol: '#15803D', boldFill: '#FFE45C' });

  // Showpiece: Animated 5-Rung WEAVE Comparative Ladder (centred vertically)
  const wvG = G(d.fg);
  const wRows = [
    ['W', 'Woven Thesis: shared tension + sharp axis of contrast', '#38BDF8'],
    ['E', 'Evidence Zoom (Text 1): 2–5 word quote + method + effect', '#F06A8A'],
    ['A', 'Analytical Hinge: “Whereas…” / “Diametrically opposed…”', '#FFB547'],
    ['V', 'Viewpoint Zoom (Text 2): paired quote + contrasting method', '#B58CFF'],
    ['E', 'Evaluative “Why” Clincher: link split to Role, Audience, Era', '#56D69B'],
  ].map(([lt, txt, col], i) => {
    const r = G(wvG); tr(r, 0, -162 + i * 81);
    E('rect', { x: -370, y: -34, width: 740, height: 68, rx: 14, fill: 'rgba(14,22,38,0.96)', stroke: col, 'stroke-width': 3.5 }, r);
    E('rect', { x: -362, y: -26, width: 54, height: 52, rx: 10, fill: col }, r);
    T(r, -335, 11, lt, { size: 34, weight: 800, anchor: 'middle', fill: '#0E1626' });
    T(r, -292, 8, txt, { size: 21, weight: 700, fill: '#FFFFFF' });
    return r;
  });

  const cHinge = igcCard(d.fg, '**Retire Repetitive “However” & “Similarly”!**\n• **Divergent:** “Whereas Writer A weaponises…” · “Diametrically opposed in register…” · “Tempering this alarmism…”\n• **Nuanced similarity:** “Corroborating this urgency — albeit through clinical statistics…”', { w: 725, size: 25, stroke: IGC.amber, tab: 'ANALYTICAL HINGES', tabCol: '#B45309', boldFill: '#FFE45C' });
  const qLight = igcQuote(d.fg, {
    text: 'Source A (memoir): “The Atlantic’s **iron fist** battered our lantern pane, yet inside that salt-caked cylinder we kept a stubborn **vigil**.”\nSource D (brochure): “Unmanned solar beacons eliminate **human fatigue errors** while **slashing** annual coastal staffing expenditure by **68%**.”',
    who: 'Lighthouse Keeping', where: 'WEAVE Worked Example', w: 745, size: 24,
  });
  const cClinch = igcCard(d.fg, '**Lock BOTH Sources in Opening + Closing Line:**\n• **Source A:** personifies **“iron fist”** + sacred noun **“vigil”** → nostalgic pride\n• **Hinge:** “Diametrically opposed in register…”\n• **Source D:** jargon **“human fatigue errors”** + ruthless verb **“slashing… 68%”** → commercial budget pitch!', { w: 725, size: 25, stroke: IGC.sky, tab: 'EVALUATIVE WHY', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cClk = igcCard(d.fg, '**Paper 2A Clock (~1.5 min / mark ≈ 60 min for 40 marks):**\n• **4 min** GAP-R triage · **20–22 min** for **3 WEAVE paragraphs** (after 90s T-grid)\n• Save **3 min** to verify exact source letters → protects full **60 min** for Paper 2B!', { w: 725, size: 25, stroke: '#56D69B', tab: 'PACING RULE', tabCol: '#15803D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('four') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('weave') - 0.05, { set: 'dark', cast: { dev: { x: 185, y: 500, s: 0.9, mood: 'happy', pen: 1 } } })
    .shot(at('hinges') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'smug', glow: 1 } } })
    .shot(at('light') - 0.05, { set: 'room', cast: { sub: { x: 200, y: 490, s: 0.92, mood: 'deadpan', depth: 0.6 } } })
    .shot(at('clincher') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'smug', depth: 1 } } })
    .shot(at('clock') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(qDraft, at('drafts') + 0.08, end('drafts') + 0.2, 760, 375);
  d.pop(cFour, at('four') + 0.08, end('four') + 0.2, 760, 375);
  d.pop(wvG, at('weave') + 0.06, end('weave') + 0.25, 765, 380, 0.96);
  d.pop(cHinge, at('hinges') + 0.08, end('hinges') + 0.2, 775, 375);
  d.pop(qLight, at('light') + 0.08, end('light') + 0.2, 760, 375);
  d.pop(cClinch, at('clincher') + 0.08, end('clincher') + 0.2, 775, 375);
  d.pop(cClk, at('clock') + 0.08, end('clock') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    wRows.forEach((r, i) => op(r, P(t, mid('weave', 0.14 + i * 0.16), 0.24, linear)));
  };
});
