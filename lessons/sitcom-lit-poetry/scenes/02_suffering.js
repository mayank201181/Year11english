/* Scene 2: Cluster 2 — Suffering, awe & witness (Poems 6–9 of 16):
   Prayer Before Birth (MacNeice), War Photographer (Duffy), Blessing (Dharker), The Tyger (Blake). */
scene('suffering', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  // Showpiece: 4-column animated Page Silhouette diagram
  const silhG = G(d.fg);
  E('rect', { x: -375, y: -185, width: 750, height: 370, rx: 22, fill: 'rgba(14,22,38,0.96)', stroke: IGC.rose, 'stroke-width': 4 }, silhG);
  T(silhG, 0, -142, 'PAGE SILHOUETTE ENACTS MEANING (CLUSTER 2)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cols = [
    { x: -268, title: 'Prayer Before', sub: 'Birth', col: '#94A3B8', note: 'Cascading →\n2-line drop', bars: [[0, -68, 52, 10], [14, -52, 74, 10], [28, -36, 94, 10], [0, -12, 60, 10]] },
    { x: -90, title: 'War', sub: 'Photographer', col: '#F06A8A', note: '4 rigid ABBCDD\nsestets', bars: [[-52, -68, 104, 14], [-52, -48, 104, 14], [-52, -28, 104, 14], [-52, -8, 104, 14]] },
    { x: 90, title: 'Blessing', sub: 'Dharker', col: '#38BDF8', note: '2 → 4 → 11 → 6\npipe bursts', bars: [[-36, -68, 72, 9], [-44, -53, 88, 13], [-58, -34, 116, 28], [-46, 0, 92, 14]] },
    { x: 268, title: 'The Tyger', sub: 'Blake', col: '#FFB547', note: '6 AABB anvils\nCould → Dare', bars: [[-48, -68, 96, 16], [-48, -46, 96, 24], [-48, -16, 96, 16]] },
  ].map(c => {
    const b = G(silhG); tr(b, c.x, 12);
    E('rect', { x: -80, y: -124, width: 160, height: 268, rx: 14, fill: 'rgba(22,32,52,0.94)', stroke: c.col, 'stroke-width': 3 }, b);
    T(b, 0, -98, c.title, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, -78, c.sub, { size: 18, weight: 700, anchor: 'middle', fill: c.col, font: FB });
    c.bars.forEach(([bx, by, bw, bh], bi) => {
      const rx = c.x === -268 ? -64 + bx : bx;
      E('rect', { x: rx, y: by + 18, width: bw, height: bh, rx: 3, fill: (c.x === -268 && bi === 3) ? '#EF4444' : c.col }, b);
    });
    c.note.split('\n').forEach((ln, k) => T(b, 0, 84 + k * 26, ln, { size: 19, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB }));
    return b;
  });

  const cMac = igcCard(d.fg, '**Prayer Before Birth — Louis MacNeice:**\n• Unborn dramatic monologue · **8 cascading stanzas** + **anaphora** (**“I am not yet born…”**)\n• Claustrophobic internal rhyme (**“bat or the rat or the stoat”**) & **“cog in a machine”**\n• Stark **2-line coda:** **“Let them not make me a stone… / Otherwise kill me.”**', { w: 710, size: 25, stroke: IGC.sky, tab: 'UNBORN MONOLOGUE', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const qWp = igcQuote(d.fg, {
    text: '**Belfast. Beirut. Phnom Penh.** All flesh is grass… **tears** between the bath and pre-lunch **beers**.',
    who: 'Carol Ann Duffy', where: 'War Photographer (ABBCDD)', w: 730, size: 29,
  });

  const cWp = igcCard(d.fg, '**Caesura, Allusion & Bathos:**\n• Full-stop **caesurae** (**“Belfast. Beirut. Phnom Penh.”**) click like camera shutters\n• Isaiah allusion **“All flesh is grass”** → solemn mortality\n• Internal rhyme **“tears… beers”** triggers bitter **bathos** → **“spools of suffering”** meet **“they do not care.”**', { w: 710, size: 25, stroke: IGC.amber, tab: 'WAR PHOTOGRAPHER', tabCol: '#B45309', boldFill: '#FFE45C' });

  const cBles = igcCard(d.fg, '**Blessing — Imtiaz Dharker (4 irregular stanzas: 2, 4, 11, 6 lines):**\n• Drought scarcity: **“The skin cracks like a pod”**\n• Stanza 3 flood: **“The municipal pipe bursts”** → **“silver crashes to the ground”** & **“liquid sun”**\n• Sacred epiphany: **“the voice of a kindly god”** singing **“over their small bones.”**', { w: 710, size: 25, stroke: '#38BDF8', tab: 'POEM 8 OF 16', tabCol: '#0369A1', boldFill: '#FFE45C' });

  const cTyg = igcCard(d.fg, '**The Tyger — William Blake (6 AABB quatrains):**\n• **Catalectic trochaic tetrameter** strikes like a blacksmith’s **“hammer”** on an **“anvil”**\n• **14 questions** probe **oxymoron** **“fearful symmetry”** & **“Did he who made the Lamb make thee?”**\n• Cyclical 1-word shift: **“Could”** (Stanza 1) → **“Dare”** (Stanza 6)!', { w: 710, size: 25, stroke: '#FB923C', tab: 'COULD → DARE', tabCol: '#C2410C', boldFill: '#FFE45C' });

  d.shot(0, { set: 'dark', cast: { lens: { x: 185, y: 495, s: 0.88, mood: 'happy', zoom: 0.8 } } })
    .shot(at('macneice') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'deadpan', depth: 1 } } })
    .shot(at('wpquote') - 0.05, { set: 'dark', cast: { hinge: { x: 195, y: 485, s: 0.94, mood: 'neutral', glow: 0.5 } } })
    .shot(at('wpzoom') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'smug', glow: 1 } } })
    .shot(at('blessing') - 0.05, { set: 'dark', cast: { ms_chen: { x: 200, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('tyger') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'happy', pen: 1 } } });

  d.pop(silhG, at('silh') + 0.06, end('silh') + 0.25, 765, 385, 0.95);
  d.pop(cMac, at('macneice') + 0.08, end('macneice') + 0.2, 775, 375);
  d.pop(qWp, at('wpquote') + 0.08, end('wpquote') + 0.2, 760, 370);
  d.pop(cWp, at('wpzoom') + 0.08, end('wpzoom') + 0.2, 775, 375);
  d.pop(cBles, at('blessing') + 0.08, end('blessing') + 0.2, 760, 375);
  d.pop(cTyg, at('tyger') + 0.08, end('tyger') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    cols.forEach((b, i) => op(b, P(t, mid('silh', 0.06 + i * 0.18), 0.25, linear)));
  };
});
