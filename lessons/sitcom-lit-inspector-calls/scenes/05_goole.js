/* Scene 5: Inspector Goole & the cyclical final twist.
   Goole's entrance presence tricolon & reclaiming duty, Showpiece 3-Layer M-G-C Construct Diagram,
   Act 3 prophetic polysyndeton sermon ('fire and blood and anguish'), Act 3 hoax litmus test,
   Showpiece Animated Cyclical Reckoning Loop (Act 1 Doorbell -> Act 3 Sharp Telephone Ring). */
scene('goole', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const qPres = igcQuote(d.fg, {
    text: 'creates at once an impression of **massiveness, solidity and purposefulness.**',
    who: 'Act 1 Stage Direction', where: 'Reclaims “I’m on duty”', w: 710, size: 29,
  });

  // Showpiece SVG 1: 3-Layer M-G-C Inspector Goole Construct
  const mgcG = G(d.fg);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 22, fill: 'rgba(12,18,34,0.97)', stroke: '#38BDF8', 'stroke-width': 4 }, mgcG);
  T(mgcG, 0, -150, 'INSPECTOR GOOLE: DRAMATIC CONSTRUCT (M-G-C)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cols = [
    ['1. MOUTHPIECE', '#38BDF8', '1945 socialist\nvoice', '1940 BBC Postscripts\n(16M+ listeners)', '“members of\none body”'],
    ['2. GHOUL', '#F59E0B', 'Homophone:\nGoole / ghoul', 'Omniscient spirit\nof conscience', 'Beyond police\nbureaucracy'],
    ['3. CATALYST', '#F06A8A', 'Zero private\nbackstory', 'Drives turning\npoints & split', '[cutting through,\nmassively]'],
  ].map(([head, col, a, b, c], i) => {
    const g = G(mgcG); tr(g, -240 + i * 240, 14);
    E('rect', { x: -106, y: -136, width: 212, height: 272, rx: 14, fill: 'rgba(24,34,54,0.96)', stroke: col, 'stroke-width': 3.5 }, g);
    T(g, 0, -100, head, { size: 19, weight: 800, anchor: 'middle', fill: col });
    a.split('\n').forEach((ln, k) => T(g, 0, -56 + k * 24, ln, { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB }));
    b.split('\n').forEach((ln, k) => T(g, 0, 12 + k * 23, ln, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB }));
    c.split('\n').forEach((ln, k) => T(g, 0, 82 + k * 23, ln, { size: 16, weight: 800, anchor: 'middle', fill: col, font: FB }));
    return g;
  });

  const qSermon = igcQuote(d.fg, {
    text: 'millions and millions and millions of Eva Smiths and John Smiths… taught it in **fire and blood and anguish.**',
    who: 'Goole’s Act 3 Sermon', where: 'Blitz · Trenches · Grief', w: 710, size: 28,
  });

  const cHoax = igcCard(d.fg, '**Why Include the Act 3 Hoax Discovery?**\n• Gerald’s sergeant, Chief Constable **Colonel Roberts** & the **Infirmary** remove fear of legal scandal.\n• Moral litmus test: **Arthur, Sybil & Gerald** fail by gloating; **Sheila & Eric** pass with intrinsic conscience!', { w: 710, size: 25, stroke: IGC.amber, tab: 'THE HOAX LITMUS TEST', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Showpiece SVG 2: Animated Cyclical Moral Trap Loop
  const lpG = G(d.fg);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 22, fill: 'rgba(14,16,30,0.97)', stroke: '#EF4444', 'stroke-width': 4 }, lpG);
  T(lpG, 0, -150, 'CYCLICAL RECKONING: ACT 1 DOORBELL → ACT 3 PHONE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const steps = [
    ['ACT 1', 'Sharp Doorbell', 'Cuts Birling off\nmid-sentence', '#F59E0B'],
    ['ACTS 1–3', 'Goole’s Rehearsal', 'Sermon + chance\nto repent', '#38BDF8'],
    ['ACT 3', 'Hoax Gloating', 'Elders refuse\nto change', '#A78BFA'],
  ].map(([tag, head, sub, col], i) => {
    const b = G(lpG); tr(b, -236 + i * 236, -42);
    E('rect', { x: -102, y: -74, width: 204, height: 148, rx: 14, fill: 'rgba(24,32,52,0.96)', stroke: col, 'stroke-width': 3.5 }, b);
    T(b, 0, -44, tag, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, -14, head, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    sub.split('\n').forEach((ln, k) => T(b, 0, 22 + k * 26, ln, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB }));
    return b;
  });
  const phoneBox = G(lpG);
  E('rect', { x: -245, y: 64, width: 490, height: 102, rx: 14, fill: '#7F1D1D', stroke: '#FCA5A5', 'stroke-width': 3.5 }, phoneBox);
  T(phoneBox, 0, 100, '“THE TELEPHONE RINGS SHARPLY.”', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(phoneBox, 0, 130, 'Real inspector coming · “stare guiltily and dumbfounded”', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(phoneBox, 0, 155, 'Dunne & Ouspensky time-loop: relive judgement until you learn!', { size: 16, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  E('path', { d: 'M278,34 L278,115 L252,115', fill: 'none', stroke: '#EF4444', 'stroke-width': 4 }, phoneBox);
  E('polygon', { points: '247,115 262,107 262,123', fill: '#EF4444' }, phoneBox);
  E('path', { d: 'M-247,115 L-278,115 L-278,40', fill: 'none', stroke: '#56D69B', 'stroke-width': 4, 'stroke-dasharray': '8 5' }, phoneBox);
  E('polygon', { points: '-278,34 -286,49 -270,49', fill: '#56D69B' }, phoneBox);

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'deadpan' } } })
    .shot(at('mgc') - 0.05, { set: 'dark', cast: { sub: { x: 185, y: 495, s: 0.88, mood: 'smug', depth: 1 } } })
    .shot(at('sermon') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.0, mood: 'annoyed', glow: 1 } } })
    .shot(at('hoax') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.94, mood: 'happy', pen: 1 } } })
    .shot(at('loop') - 0.05, { set: 'dark', cast: { lens: { x: 185, y: 495, s: 0.88, mood: 'shock', zoom: 0.95 } } });

  d.shake(mid('loop', 0.25), 9);

  d.pop(qPres, at('presence') + 0.08, end('presence') + 0.2, 760, 365);
  d.pop(mgcG, at('mgc') + 0.06, end('mgc') + 0.25, 765, 385, 0.95);
  d.pop(qSermon, at('sermon') + 0.08, end('sermon') + 0.2, 775, 365);
  d.pop(cHoax, at('hoax') + 0.08, end('hoax') + 0.2, 760, 370);
  d.pop(lpG, at('loop') + 0.06, Infinity, 765, 385, 0.95);

  return t => {
    d.upd(t);
    cols.forEach((g, i) => op(g, P(t, mid('mgc', 0.08 + i * 0.28), 0.25, linear)));
    steps.forEach((b, i) => op(b, P(t, mid('loop', 0.04 + i * 0.12), 0.2, linear)));
    op(phoneBox, P(t, mid('loop', 0.24), 0.28, linear));
  };
});
