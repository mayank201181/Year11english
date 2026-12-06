/* Scene 4: Discursive balance, concession & thesis control. Social media Candidate A vs Candidate B,
   steelmanning & modal nuance, animated THESIS-5 balance scale, exam-debate concession pivot,
   hypophora, antithesis & banning fake stats. */
scene('discursive', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('hinge');

  const cSoc = igcCard(d.fg, '✗ **Candidate A:** “I completely agree 100%!!… Everyone who uses apps is fake and lonely!”\n✓ **Candidate B:** “…overlooks how **diaspora families and isolated rural teenagers** sustain vital lifelines online**; nevertheless**,… companionship **risks** thinning into performance.”', { w: 720, size: 26, stroke: '#56D69B', tab: 'RANT vs BROADSHEET', tabCol: '#15803D', boldFill: '#FFE45C' });
  const cSteel = igcCard(d.fg, '**Discursive Craft = Measured Complexity:**\n• **Steelmanning:** present the **strongest, fairest opposing case** (opposite of mocking a weak **strawman**)\n• **Modal nuance:** **risks · may · tends to · seldom** beat extreme “100%” claims!', { w: 715, size: 27, stroke: IGC.sky, tab: 'STEELMANNING', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // Animated THESIS-5 Balance Scale & Architecture Diagram
  const scaleG = G(d.fg);
  E('rect', { x: -375, y: -185, width: 750, height: 370, rx: 22, fill: 'rgba(10,28,30,0.96)', stroke: '#2DD4BF', 'stroke-width': 4 }, scaleG);
  T(scaleG, 0, -142, 'THESIS-5 DISCURSIVE ARCHITECTURE', { size: 24, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  const steps = ['1. Hook', '2. Angle 1', '3. Angle 2', '4. Pivot', '5. Synthesis'].map((lbl, i) => {
    const p = G(scaleG); tr(p, -280 + i * 140, -96);
    E('rect', { x: -64, y: -22, width: 128, height: 44, rx: 10, fill: i === 3 ? '#0F766E' : 'rgba(20,48,50,0.96)', stroke: '#2DD4BF', 'stroke-width': 2.5 }, p);
    T(p, 0, 7, lbl, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return p;
  });
  // Triangle fulcrum + animated beam
  E('polygon', { points: '0,62 -32,126 32,126', fill: '#0D9488', stroke: '#5EEAD4', 'stroke-width': 3 }, scaleG);
  const beam = G(scaleG); tr(beam, 0, 56);
  E('line', { x1: -270, y1: 0, x2: 270, y2: 0, stroke: '#5EEAD4', 'stroke-width': 6, 'stroke-linecap': 'round' }, beam);
  E('rect', { x: -310, y: -90, width: 250, height: 80, rx: 12, fill: 'rgba(15,35,45,0.96)', stroke: '#38BDF8', 'stroke-width': 3 }, beam);
  T(beam, -185, -58, 'STEELMAN CONCESSION', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(beam, -185, -28, '“Admittedly, proponents…”', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });
  E('rect', { x: 60, y: -90, width: 250, height: 80, rx: 12, fill: 'rgba(13,58,52,0.96)', stroke: '#56D69B', 'stroke-width': 3.5 }, beam);
  T(beam, 185, -58, 'DEEPER REBUTTAL PIVOT', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(beam, 185, -28, '“; nevertheless, it overlooks…”', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(scaleG, 0, 158, 'Concede fairly → win on principle → reframe the question!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const qExam = igcQuote(d.fg, {
    text: 'Admittedly, anonymised terminal examinations remain one of education’s fairest shields against patronage… **Nevertheless**, when schooling narrows three years of inquiry into memorizing mark-scheme formulas… assessment **stops measuring curiosity and begins replacing it**.',
    who: 'Exam Debate · Worked Pivot', where: 'Concession → Rebuttal', w: 740, size: 25,
  });
  const cRhet = igcCard(d.fg, '**Broadsheet Rhetoric:**\n• **Hypophora:** sharp question + immediate answer\n• **Antithesis:** “We have multiplied credentials**;** we have rationed wisdom.”\n• **Markers:** Admittedly · Granted · Ostensibly · Conversely\n✗ BAN fake stats (“99.8% of doctors at Oxford”)!', { w: 720, size: 26, stroke: IGC.violet, tab: 'HIGH-BAND TOOLS', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('steel') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'smug', depth: 1 } } })
    .shot(at('thesis5') - 0.05, { set: 'dark', cast: { ms_chen: { x: 185, y: 495, s: 0.9, mood: 'happy' } } })
    .shot(at('exams') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'happy', pen: 1 } } })
    .shot(at('rhetoric') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'smug', glow: 1 } } });

  d.pop(cSoc, at('social') + 0.08, end('social') + 0.2, 760, 375);
  d.pop(cSteel, at('steel') + 0.08, end('steel') + 0.2, 775, 375);
  d.pop(scaleG, at('thesis5') + 0.06, end('thesis5') + 0.25, 765, 385, 0.95);
  d.pop(qExam, at('exams') + 0.08, end('exams') + 0.2, 760, 375);
  d.pop(cRhet, at('rhetoric') + 0.08, end('rhetoric') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    steps.forEach((p, i) => op(p, P(t, mid('thesis5', 0.08 + i * 0.16), 0.25, linear)));
    const tilt = lerp(-5, 5, P(t, mid('thesis5', 0.55), 1.4, ease));
    tr(beam, 0, 56, 1, tilt);
  };
});
