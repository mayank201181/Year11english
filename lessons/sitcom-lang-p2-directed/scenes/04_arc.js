/* Scene 4: Cohesion & steelman rebuttal. Shopping-list transitions ("Firstly / Secondly / In conclusion") Cliché Jar
   penalty, animated 5-Stage Persuasive Arc (H-C-E-R-C) with cyclical callback curve, echo transitions (lexical hooks /
   anadiplosis), steelman vs strawman, repair-workshop worked example, end-focus weight & cyclical close. */
scene('arc', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('lens'); d.who('sub'); d.who('hinge');

  const cShop = igcCard(d.fg, '✗  **Shopping-List Signposts (Band 3 Ceiling):**\n“Firstly…” · “Secondly…” · “Furthermore…” · “In conclusion…”\nGlues disconnected boxes from the outside instead of building flow!', { w: 710, size: 28, stroke: '#EF4444', tab: 'BAN SHOPPING LISTS', tabCol: '#DC2626', boldFill: '#FCA5A5' });

  // Showpiece: Animated 5-Stage Persuasive Arc (H-C-E-R-C)
  const arcG = G(d.fg);
  E('rect', { x: -375, y: -190, width: 750, height: 380, rx: 22, fill: 'rgba(10,20,30,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, arcG);
  T(arcG, 0, -146, '5-STAGE PERSUASIVE ARC: H-C-E-R-C', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cols = ['#38BDF8', '#818CF8', '#56D69B', '#F59E0B', '#F06A8A'];
  const stages = [
    ['1. HOOK', 'Concrete image\nor paradox'],
    ['2. CONTEXT', 'Widen lens &\nplant thesis'],
    ['3. PROOF', 'Re-forged facts\n& causal Logos'],
    ['4. REBUT', 'Admittedly…\n→ Yet… pivot'],
    ['5. CALL', 'Echo Hook 1\nwith urgency'],
  ].map(([head, sub], i) => {
    const b = G(arcG); tr(b, -288 + i * 144, -14);
    E('rect', { x: -64, y: -88, width: 128, height: 176, rx: 14, fill: 'rgba(18,32,48,0.96)', stroke: cols[i], 'stroke-width': 3.5 }, b);
    E('rect', { x: -64, y: -88, width: 128, height: 38, rx: 12, fill: cols[i] }, b);
    T(b, 0, -62, head, { size: 18, weight: 800, anchor: 'middle', fill: '#0B1220' });
    sub.split('\n').forEach((ln, k) => T(b, 0, 2 + k * 28, ln, { size: 17, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB }));
    return b;
  });
  const cycArc = E('path', { d: 'M288,82 C210,148 -210,148 -288,82', fill: 'none', stroke: '#F06A8A', 'stroke-width': 3.5, 'stroke-dasharray': '9 6' }, arcG);
  const cycLbl = T(arcG, 0, 158, 'Cyclical Motif Callback links Stage 5 back to Stage 1!', { size: 22, weight: 800, anchor: 'middle', fill: '#F472B6' });

  const cEcho = igcCard(d.fg, '**ECHO TRANSITIONS (Lexical Hooks / Anadiplosis):**\nPick up a key word or idea from the **end of Paragraph N** and twist it in the **opening clause of Paragraph N+1** — seamless broadsheet flow!', { w: 710, size: 28, stroke: IGC.sky, tab: 'ECHO TRANSITIONS', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const cSteel = igcCard(d.fg, '**STEELMAN, NEVER STRAWMAN (Paragraph 4):**\n✗ Ridiculing opponents as “clueless idiots” looks naive.\n✓ **Concession** (“Admittedly…”, “Granted…”) states their **strongest objection** → **“Yet…”** dismantles its premise!', { w: 720, size: 27, stroke: IGC.amber, tab: 'STEELMAN REBUTTAL', tabCol: '#B45309', boldFill: '#FFE45C' });

  const cShopEx = igcCard(d.fg, '**Repair-Workshop Worked Example:**\n• Para 3 end: “…warrant skill, not **instant** replacement.”\n• Para 4 echo + steelman: “**Admittedly**, treasurers… may view workshop lathes… as luxuries far costlier than **instant** digital simulations. **Yet** that short-term saving rests on a costly illusion…”', { w: 730, size: 25, stroke: '#56D69B', tab: 'ECHO + REBUTTAL', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cEndf = igcCard(d.fg, '**WHY CONCESSION FIRST, REBUTTAL SECOND?**\nEnglish syntax places **end-focus weight** on the final main clause — so your rebuttal lingers in judgement!\nTip: add one **single-sentence paragraph** for dramatic pacing.', { w: 710, size: 27, stroke: IGC.rose, tab: 'END-FOCUS WEIGHT', tabCol: '#BE123C', boldFill: '#FFE45C' });

  const cCyc = igcCard(d.fg, '**STAGE 5 — CYCLICAL HORIZON CLOSE:**\n• Return to the exact concrete motif from Paragraph 1, now transformed by your argument.\n✗ **Never** introduce a brand-new, unanalysed point in your conclusion!', { w: 710, size: 27, stroke: IGC.violet, tab: 'CYCLICAL CLOSE', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dev: { x: 200, y: 495, s: 0.95, mood: 'smug', pen: 1 } } })
    .shot(at('hcer') - 0.05, { set: 'dark', cast: { lens: { x: 185, y: 490, s: 0.88, mood: 'happy', zoom: 0.8 } } })
    .shot(at('echo') - 0.05, { set: 'dark', cast: { lens: { x: 195, y: 485, s: 0.92, mood: 'happy', zoom: 0.4 } } })
    .shot(at('steel') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'smug', depth: 1 } } })
    .shot(at('shop_ex') - 0.05, { set: 'room', cast: { dev: { x: 200, y: 495, s: 0.95, mood: 'happy', pen: 1 } } })
    .shot(at('endf') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'smug', glow: 1 } } })
    .shot(at('cyc') - 0.05, { set: 'room', cast: { ms_chen: { x: 200, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(cShop, at('shop') + 0.08, end('shop') + 0.2, 765, 370);
  d.pop(arcG, at('hcer') + 0.06, end('hcer') + 0.25, 765, 385, 0.96);
  d.pop(cEcho, at('echo') + 0.08, end('echo') + 0.2, 765, 375);
  d.pop(cSteel, at('steel') + 0.08, end('steel') + 0.2, 775, 375);
  d.pop(cShopEx, at('shop_ex') + 0.08, end('shop_ex') + 0.2, 765, 375);
  d.pop(cEndf, at('endf') + 0.08, end('endf') + 0.2, 775, 375);
  d.pop(cCyc, at('cyc') + 0.08, end('cyc') + 0.25, 765, 375);

  return t => {
    d.upd(t);
    stages.forEach((b, i) => op(b, P(t, mid('hcer', 0.08 + i * 0.16), 0.24, linear)));
    const cp = P(t, mid('hcer', 0.80), 0.3, linear);
    op(cycArc, cp); op(cycLbl, cp);
  };
});
