/* Scene 3: Generational divide: Sheila, Eric & Gerald.
   Impressionable youth quote, Sheila's linguistic arc (mummy -> antithesis -> Mother & Goole proxy),
   Eric's dual nature & anagnorisis, Gerald Croft as aristocratic foil,
   Showpiece Animated Diverging Moral Trajectories Chart (Act 1 -> Act 3 Hoax Test). */
scene('divide', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens');

  const qYoung = igcQuote(d.fg, {
    text: 'We often do on **the young ones.** They’re **more impressionable.**',
    who: 'Inspector Goole (Act 2)', where: 'Hope for 1945 Reconstruction', w: 710, size: 30,
  });
  const cSh1 = igcCard(d.fg, '**Sheila’s Register Shift & Peripeteia (Act 1):**\n• Starts infantile: **“mummy”**, **“squiffy”**, **“Now I really feel engaged”**\n• Turning point (antithesis): **“But these girls aren’t cheap labour — they’re people.”**\n• Confesses Milwards: **“I’ll never, never do it again to anybody.”**', { w: 710, size: 25, stroke: '#56D69B', tab: 'SHEILA: ACT 1', tabCol: '#15803D', boldFill: '#FFE45C' });
  const cSh2 = igcCard(d.fg, '**Sheila Becomes Goole’s Proxy (Acts 2–3):**\n• Shifts to **“Mother”**; warns **“You mustn’t try to build up a kind of wall”**\n• Returns ring (**“aren’t the same people”**); echoes Goole: **“Fire and blood and anguish. And it frightens me the way you talk”**', { w: 710, size: 25, stroke: IGC.sky, tab: 'SHEILA: ACTS 2–3', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cEric = igcCard(d.fg, '**Eric Birling — Fractured Home & Anagnorisis:**\n• **“not quite at ease, half shy, half assertive”** · cold father\n• Grave Act 3 crimes: coercion (**“turns nasty”**), pregnancy, theft\n• Accepts guilt: **“the girl’s dead and we all helped to kill her — and that’s what matters.”**', { w: 710, size: 25, stroke: IGC.amber, tab: 'ERIC BIRLING', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cGer = igcCard(d.fg, '**Gerald Croft — The Nuanced Foil (Age vs Class):**\n• Aged **30**, shows brief Act 2 pity for Daisy Renton\n• Yet as heir to **Sir George & Lady Croft**, leads the Act 3 hoax cover-up & re-offers the ring — **class privilege overrides youth!**', { w: 710, size: 26, stroke: IGC.violet, tab: 'GERALD FOIL', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  // Showpiece SVG: Animated Diverging Moral Trajectories Chart
  const grG = G(d.fg);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 22, fill: 'rgba(12,20,34,0.96)', stroke: '#56D69B', 'stroke-width': 4 }, grG);
  T(grG, 0, -148, 'MORAL TRAJECTORIES: ACT 1 → ACT 3 HOAX TEST', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes
  E('line', { x1: -230, y1: 118, x2: 335, y2: 118, stroke: '#94A3B8', 'stroke-width': 3 }, grG);
  E('line', { x1: -230, y1: -108, x2: -230, y2: 118, stroke: '#94A3B8', 'stroke-width': 3 }, grG);
  T(grG, -356, -88, 'CONSCIENCE', { size: 17, weight: 800, anchor: 'start', fill: '#56D69B' });
  T(grG, -356, 112, 'DENIAL', { size: 17, weight: 800, anchor: 'start', fill: '#EF4444' });
  T(grG, -190, 152, 'Act 1', { size: 20, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(grG, 45, 152, 'Act 2', { size: 20, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(grG, 265, 152, 'Act 3 (Hoax)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const lineYoung = G(grG);
  E('polyline', { points: '-190,74 -50,-10 105,-54 270,-82', fill: 'none', stroke: '#22C55E', 'stroke-width': 5.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, lineYoung);
  E('circle', { cx: 270, cy: -82, r: 9, fill: '#22C55E', stroke: '#FFFFFF', 'stroke-width': 2.5 }, lineYoung);
  T(lineYoung, 140, -92, 'Sheila & Eric (lasting guilt)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const lineGer = G(grG);
  E('polyline', { points: '-190,84 -35,14 95,4 270,82', fill: 'none', stroke: '#818CF8', 'stroke-width': 4.5, 'stroke-dasharray': '10 6', 'stroke-linejoin': 'round' }, lineGer);
  E('circle', { cx: 270, cy: 82, r: 9, fill: '#818CF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, lineGer);
  T(lineGer, 175, -10, 'Gerald (pity → ring U-turn)', { size: 18, weight: 800, anchor: 'middle', fill: '#A5B4FC' });

  const lineOld = G(grG);
  E('polyline', { points: '-190,98 45,96 270,104', fill: 'none', stroke: '#EF4444', 'stroke-width': 5, 'stroke-linejoin': 'round' }, lineOld);
  E('circle', { cx: 270, cy: 104, r: 9, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2.5 }, lineOld);
  T(lineOld, 55, 84, 'Arthur & Sybil (“a public scandal”)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('sheila1') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.94, mood: 'happy', pen: 1 } } })
    .shot(at('sheila2') - 0.05, { set: 'dark', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'smug', depth: 1 } } })
    .shot(at('eric') - 0.05, { set: 'dark', cast: { dev: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('gerald') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'deadpan' } } })
    .shot(at('graph') - 0.05, { set: 'dark', cast: { lens: { x: 185, y: 495, s: 0.88, mood: 'happy', zoom: 0.85 } } });

  d.pop(qYoung, at('young') + 0.08, end('young') + 0.2, 760, 365);
  d.pop(cSh1, at('sheila1') + 0.08, end('sheila1') + 0.2, 760, 370);
  d.pop(cSh2, at('sheila2') + 0.08, end('sheila2') + 0.2, 760, 370);
  d.pop(cEric, at('eric') + 0.08, end('eric') + 0.2, 760, 370);
  d.pop(cGer, at('gerald') + 0.08, end('gerald') + 0.2, 760, 370);
  d.pop(grG, at('graph') + 0.06, Infinity, 765, 385, 0.95);

  return t => {
    d.upd(t);
    op(lineYoung, P(t, mid('graph', 0.12), 0.25, linear));
    op(lineGer, P(t, mid('graph', 0.36), 0.25, linear));
    op(lineOld, P(t, mid('graph', 0.60), 0.25, linear));
  };
});
