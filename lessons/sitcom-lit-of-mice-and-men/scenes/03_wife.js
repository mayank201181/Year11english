/* Scene 3: Curley's Wife — namelessness, red symbolism & Hollywood myth.
   Genitive possessive apostrophe, Section 2 male focalisation & doorway sunlight cut off,
   red motif (Weed -> rouged lips -> red ostrich-feather mules), 1930s Hollywood (>60M weekly tickets)
   & Curley's vaseline glove, Showpiece 3-Lens Balance Diagram (1937 interview vs 1938 Claire Luce letter),
   Section 5 post-mortem polysyndeton unmasking. */
scene('wife', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const cName = igcCard(d.fg, '**Grammatical Ownership — “Curley’s wife”**\nEven Whit, Carlson, and Slim’s dog **Lulu** get personal names.\nThe **genitive** (possessive apostrophe) marks her as **patriarchal property**.', { w: 710, size: 28, stroke: IGC.rose, tab: 'NAMELESSNESS', tabCol: '#BE123C', boldFill: '#FFE45C' });
  const qGaze = igcQuote(d.fg, {
    text: 'the **rectangle of sunshine** in the doorway was **cut off**',
    who: 'Sec 2 Male Gaze', where: '“tart” · “jail bait” · “poison”', w: 710, size: 31,
  });
  const cRed = igcCard(d.fg, '**Steinbeck’s Red Motif (Recurring Symbolic Colour):**\n• Girl’s **red dress** in Weed  →  **“full, rouged lips”**\n• **“red mules… little bouquets of red ostrich feathers”**\nFuses trapped passion & vitality with escalating danger.', { w: 710, size: 27, stroke: '#EF4444', tab: 'RED MOTIF', tabCol: '#B91C1C', boldFill: '#FCA5A5' });
  const cHolly = igcCard(d.fg, '**1930s Golden Age Hollywood Escapism (AO4):**\n• Over **60 million** Americans bought cheap cinema tickets weekly\n• Trapped beside Curley’s **vaseline-filled glove**, she dreamed of starring **“in the pitchers”** — her mirror of the farm myth!', { w: 710, size: 27, stroke: IGC.amber, tab: 'HOLLYWOOD MYTH', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Showpiece SVG: Three-Lens Critical Balance Diagram
  const lensG = G(d.fg);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 22, fill: 'rgba(14,18,34,0.96)', stroke: IGC.rose, 'stroke-width': 4 }, lensG);
  T(lensG, 0, -148, 'GRADE-9 BALANCE: THREE LENSES ON CURLEY’S WIFE', { size: 23, weight: 800, anchor: 'middle', fill: '#FF9EB8' });
  const cols = [
    ['1. RANCH GAZE', ['Sec 2 doorway', '“tart” / “poison”', 'Red ostrich mules', 'Male scapegoat'], '#F06A8A'],
    ['2. SEC 4 CRUELTY', ['Harness room', 'Jim Crow threat', '“strung up on a tree”', 'Victim → oppressor'], '#F59E0B'],
    ['3. SEC 5 TRUTH', ['Hollywood “pitchers”', '“ache for attention”', '“sweet and young”', 'Narrator restores her'], '#38BDF8'],
  ].map(([head, rows, col], i) => {
    const b = G(lensG); tr(b, -242 + i * 242, -2);
    E('rect', { x: -112, y: -112, width: 224, height: 224, rx: 14, fill: 'rgba(22,30,48,0.96)', stroke: col, 'stroke-width': 3.5 }, b);
    T(b, 0, -76, head, { size: 19, weight: 800, anchor: 'middle', fill: col });
    rows.forEach((r, k) => T(b, 0, -28 + k * 34, r, { size: 18, weight: 700, anchor: 'middle', fill: k === 3 ? '#FFE45C' : '#E2E8F0', font: FB }));
    return b;
  });
  T(lensG, 0, 154, '1937 interview (“symbol”)  vs  1938 Claire Luce letter (“nice, kind girl”)', { size: 20, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const qDeath = igcQuote(d.fg, {
    text: 'the meanness **and** the plannings **and** the discontent **and** the ache for attention were all gone from her face… **sweet and young**.',
    who: 'Section 5 Barn', where: 'Polysyndeton Unmasking', w: 710, size: 27,
  });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'deadpan' } } })
    .shot(at('gaze') - 0.05, { set: 'dark', cast: { lens: { x: 195, y: 490, s: 0.92, mood: 'neutral', zoom: 0.85 } } })
    .shot(at('red') - 0.05, { set: 'dark', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'deadpan', depth: 1 } } })
    .shot(at('holly') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.94, mood: 'happy', pen: 1 } } })
    .shot(at('both') - 0.05, { set: 'dark', cast: { ms_chen: { x: 190, y: 495, s: 0.9, mood: 'happy' } } })
    .shot(at('death') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.0, mood: 'sad', glow: 0.8 } } });

  d.pop(cName, at('name') + 0.08, end('name') + 0.2, 760, 365);
  d.pop(qGaze, at('gaze') + 0.08, end('gaze') + 0.2, 760, 365);
  d.pop(cRed, at('red') + 0.08, end('red') + 0.2, 760, 375);
  d.pop(cHolly, at('holly') + 0.08, end('holly') + 0.2, 760, 375);
  d.pop(lensG, at('both') + 0.06, end('both') + 0.25, 765, 385, 0.96);
  d.pop(qDeath, at('death') + 0.08, Infinity, 775, 370);

  return t => {
    d.upd(t);
    cols.forEach((b, i) => op(b, P(t, mid('both', 0.05 + i * 0.26), 0.25, linear)));
  };
});
