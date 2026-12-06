/* Scene 2: George, Lennie & the broken American Dream.
   1931 James Truslow Adams, physical antithesis, zoomorphism, 1930s lack of disability care,
   secular liturgy ($50 stake vs fatta the lan'), animated 4-Stage Dream Arc Chart (Candy's $350 / $600),
   Crooks's doubt & George's tragic admission. */
scene('dream', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const cAdams = igcCard(d.fg, '**The American Dream (James Truslow Adams, 1931):**\nThe meritocratic promise that hard work earns **land, dignity, and independence** — put on trial through George Milton & Lennie Small.', { w: 710, size: 28, stroke: IGC.gold, tab: '1931 MYTH', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cAnti = igcCard(d.fg, '**Physical Antithesis (Direct Contrast Side by Side):**\n• **George:** “small and quick… restless eyes and sharp, strong features”\n• **Lennie:** “a huge man, shapeless of face”', { w: 710, size: 28, stroke: '#56D69B', tab: 'ANTITHESIS', tabCol: '#15803D', boldFill: '#FFE45C' });
  const cZoo = igcCard(d.fg, '**Zoomorphism (Human → Animal Imagery):**\n• “the way a **bear** drags his paws”  ·  “snorting… like a **horse**”\n• Plus **terrier**, **bull**, and **lamb** — pre-moral innocence + lethal strength', { w: 710, size: 28, stroke: IGC.sky, tab: 'ZOOMORPHISM', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cCare = igcCard(d.fg, '**1930s Disability Context (AO4):**\nZero welfare or community care for intellectual disability.\nWithout George as a buffer, Lennie risked **“a cage”** in an asylum or being **“strung up”** by a vigilante mob.', { w: 710, size: 28, stroke: IGC.rose, tab: 'AO4 REALITY', tabCol: '#BE123C', boldFill: '#FFE45C' });
  const qLit = igcQuote(d.fg, {
    text: '“Tell how it’s gonna be” … **“An’ live off the fatta the lan’”**',
    who: 'Secular Liturgy', where: 'Beats $50 loneliness', w: 710, size: 30,
  });

  // Showpiece SVG: Animated 4-Stage American Dream Arc Chart
  const arcG = G(d.fg);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 22, fill: 'rgba(18,16,28,0.96)', stroke: IGC.amber, 'stroke-width': 4 }, arcG);
  T(arcG, 0, -150, 'ARC OF THE AMERICAN DREAM (SECTIONS 1 → 6)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(arcG, 0, -116, 'Candy’s $350 ($250 hand + $50 saved + $50 wages) toward $600 farm', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  // axes
  E('line', { x1: -330, y1: 112, x2: 335, y2: 112, stroke: '#94A3B8', 'stroke-width': 3 }, arcG);
  E('polyline', { points: '-262,62 -88,-42 88,16 262,88', fill: 'none', stroke: '#F59E0B', 'stroke-width': 5.5, 'stroke-linejoin': 'round' }, arcG);
  const pts = [
    [-262, 62, '#F59E0B', 'SEC 1: MYTH', '“fatta\nthe lan’”', -32],
    [-88, -42, '#22C55E', 'SEC 3 PEAK: $350', '“we could\nswing her”', -24],
    [88, 16, '#FB923C', 'SEC 4: DOUBT', '“nobody gets\nno land”', -24],
    [262, 88, '#EF4444', 'SECS 5–6', '“knowed from\nthe first”', -24],
  ].map(([x, y, col, top, sub, dy]) => {
    const p = G(arcG);
    E('circle', { cx: x, cy: y, r: 12, fill: col, stroke: '#FFFFFF', 'stroke-width': 3 }, p);
    T(p, x, y + dy, top, { size: 18, weight: 800, anchor: 'middle', fill: col });
    sub.split('\n').forEach((ln, k) => T(p, x, 144 + k * 23, ln, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB }));
    return p;
  });

  const cFall = igcCard(d.fg, '**The Dream Collapses (Sections 4–6):**\n• **Crooks (Sec 4):** “Nobody never gets to heaven, and nobody gets no land.”\n• **George (Sec 5):** “I think I knowed from the very first” — a merciful bedtime illusion.', { w: 710, size: 27, stroke: '#EF4444', tab: 'TRAGIC DROP', tabCol: '#DC2626', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'deadpan' } } })
    .shot(at('anti') - 0.05, { set: 'dark', cast: { lens: { x: 195, y: 490, s: 0.92, mood: 'happy', zoom: 0.5 } } })
    .shot(at('zoo') - 0.05, { set: 'dark', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'deadpan', depth: 1 } } })
    .shot(at('care') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.94, mood: 'sad' } } })
    .shot(at('liturgy') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.0, mood: 'happy', glow: 1 } } })
    .shot(at('arc') - 0.05, { set: 'dark', cast: { ms_chen: { x: 190, y: 495, s: 0.9, mood: 'happy' } } })
    .shot(at('fall') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 435, s: 1.02, mood: 'sad', depth: 1 } } });

  d.pop(cAdams, at('adams') + 0.08, end('adams') + 0.2, 760, 365);
  d.pop(cAnti, at('anti') + 0.08, end('anti') + 0.2, 760, 365);
  d.pop(cZoo, at('zoo') + 0.08, end('zoo') + 0.2, 760, 370);
  d.pop(cCare, at('care') + 0.08, end('care') + 0.2, 760, 370);
  d.pop(qLit, at('liturgy') + 0.08, end('liturgy') + 0.2, 775, 365);
  d.pop(arcG, at('arc') + 0.06, end('arc') + 0.25, 765, 385, 0.96);
  d.pop(cFall, at('fall') + 0.08, Infinity, 775, 375);

  return t => {
    d.upd(t);
    pts.forEach((p, i) => op(p, P(t, mid('arc', 0.05 + i * 0.22), 0.25, linear)));
  };
});
