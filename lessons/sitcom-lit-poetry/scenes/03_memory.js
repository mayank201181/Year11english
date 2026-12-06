/* Scene 3: Cluster 3 — Love, memory & loss (Poems 10–16 of 16):
   Sonnet 116 (Shakespeare), Remember (Rossetti), La Belle Dame sans Merci (Keats),
   Do not go gentle into that good night (Thomas), Piano (Lawrence), Poem at Thirty-Nine (Walker),
   Hide and Seek (Scannell). */
scene('memory', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  // Showpiece 1: Dual Sonnet Architectures (Sonnet 116 vs Remember)
  const sonG = G(d.fg);
  E('rect', { x: -375, y: -185, width: 750, height: 370, rx: 22, fill: 'rgba(14,22,38,0.96)', stroke: IGC.violet, 'stroke-width': 4 }, sonG);
  T(sonG, 0, -142, 'TWO 14-LINE SONNET ARCHITECTURES', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sLeft = G(sonG); tr(sLeft, -182, 10);
  E('rect', { x: -172, y: -120, width: 344, height: 262, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, sLeft);
  T(sLeft, 0, -88, 'Sonnet 116 — Shakespeare', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  ['3 Quatrains (ABAB CDCD EFEF)', '“ever-fixed mark” · guiding “star”', 'Defies “Time’s fool”', 'Couplet (GG): “I never writ…”'].forEach((ln, k) => {
    E('rect', { x: -154, y: -64 + k * 48, width: 308, height: 38, rx: 8, fill: k === 3 ? 'rgba(56,189,248,0.34)' : 'rgba(15,23,42,0.8)' }, sLeft);
    T(sLeft, 0, -39 + k * 48, ln, { size: 19, weight: 700, anchor: 'middle', fill: k === 3 ? '#FFE45C' : '#FFFFFF', font: FB });
  });
  const sRight = G(sonG); tr(sRight, 182, 10);
  E('rect', { x: -172, y: -120, width: 344, height: 262, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: IGC.rose, 'stroke-width': 3 }, sRight);
  T(sRight, 0, -88, 'Remember — Rossetti', { size: 21, weight: 800, anchor: 'middle', fill: '#FF9EB8' });
  E('rect', { x: -154, y: -64, width: 308, height: 84, rx: 8, fill: 'rgba(15,23,42,0.8)' }, sRight);
  T(sRight, 0, -34, 'Octave (Lines 1–8 · ABBAABBA)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(sRight, 0, -4, '“Remember” · “the silent land”', { size: 19, weight: 700, anchor: 'middle', fill: '#FECDD3', font: FB });
  E('rect', { x: -154, y: 32, width: 308, height: 94, rx: 8, fill: 'rgba(240,106,138,0.32)', stroke: IGC.rose, 'stroke-width': 2.5 }, sRight);
  T(sRight, 0, 62, 'LINE-9 VOLTA → Sestet (CDDECE)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sRight, 0, 94, '“forget and smile” vs “be sad”', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const cRos = igcCard(d.fg, '**Remember — Christina Rossetti (Petrarchan Sonnet):**\n✗ NOT indifferent — the **8-line octave** clings anxiously before **“the silent land”**\n✓ **Line-9 volta** (**“Yet if you should forget me”**) + closing **antithesis** (**“forget and smile”** vs **“remember and be sad”**) = costly, selfless love!', { w: 710, size: 25, stroke: IGC.rose, tab: 'LINE-9 VOLTA', tabCol: '#BE123C', boldFill: '#FFE45C' });

  const cKeats = igcCard(d.fg, '**La Belle Dame sans Merci — John Keats:**\n• **12 ABCB ballad quatrains** with a **truncated 4th line** (**“And no birds sing”**) starving the rhythm\n• Floral death emblems (**“lily on thy brow”**, **“fading rose”**)\n• Cyclical frame traps the **“Alone and palely loitering”** knight', { w: 710, size: 25, stroke: '#56D69B', tab: 'BALLAD QUATRAINS', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cThom = igcCard(d.fg, '**Do not go gentle into that good night — Dylan Thomas:**\n• **19-line villanelle** (5 ABA tercets + ABAA quatrain) locked around twin obsessive refrains\n• **“wise”**, **“good”**, **“wild”**, **“grave”** men + **epizeuxis** (**“Rage, rage against the dying of the light”**)\n• Oxymoron **“Curse, bless, me now”** defies passive death', { w: 710, size: 25, stroke: IGC.amber, tab: '19-LINE VILLANELLE', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Showpiece 2: Parental Memory Contrast (Piano vs Poem at Thirty-Nine)
  const parG = G(d.fg);
  E('rect', { x: -375, y: -185, width: 750, height: 370, rx: 22, fill: 'rgba(14,22,38,0.96)', stroke: IGC.gold, 'stroke-width': 4 }, parG);
  T(parG, 0, -142, 'PARENTAL MEMORY: REGRESSIVE vs INTEGRATIVE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pL = G(parG); tr(pL, -182, 12);
  E('rect', { x: -172, y: -120, width: 344, height: 262, rx: 14, fill: 'rgba(255,181,71,0.14)', stroke: IGC.amber, 'stroke-width': 3 }, pL);
  T(pL, 0, -86, 'Piano — D.H. Lawrence', { size: 22, weight: 800, anchor: 'middle', fill: '#FFB547' });
  T(pL, 0, -52, '3 rolling AABB quatrains', { size: 19, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(pL, 0, -12, '✗ NOT happy nostalgia!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(pL, 0, 26, '“insidious mastery of song', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pL, 0, 54, '/ Betrays me back”', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pL, 0, 102, '“weep like a child for the past”', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pR = G(parG); tr(pR, 182, 12);
  E('rect', { x: -172, y: -120, width: 344, height: 262, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, pR);
  T(pR, 0, -86, 'Poem at Thirty-Nine — Walker', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pR, 0, -52, '6 relaxed free-verse stanzas', { size: 19, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(pR, 0, -12, 'Punctuation volta:  .  →  !', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pR, 0, 26, '“How I miss my father.”', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(pR, 0, 54, '→ “How I miss my father!”', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pR, 0, 102, '“seasoning none of my life…”', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cScan = igcCard(d.fg, '**Hide and Seek — Vernon Scannell (Poem 16 of 16):**\n• **Single unbroken 27-line block** traps you in the **“salty dark”** shed (**“Don’t breathe. Don’t move. Stay dumb.”**)\n• Eerie **pathetic fallacy:** **“The darkening garden watches. Nothing stirs.”**\n• Closing betrayal: **“But where are they who sought you?”**', { w: 710, size: 25, stroke: IGC.sky, tab: '27-LINE BLOCK', tabCol: '#0284C7', boldFill: '#FFE45C' });

  d.shot(0, { set: 'dark', cast: { ms_chen: { x: 190, y: 495, s: 0.9, mood: 'happy' } } })
    .shot(at('rossetti') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'deadpan', depth: 1 } } })
    .shot(at('keats') - 0.05, { set: 'dark', cast: { lens: { x: 195, y: 490, s: 0.92, mood: 'neutral', zoom: 0.8 } } })
    .shot(at('thomas') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'smug', glow: 1 } } })
    .shot(at('parents') - 0.05, { set: 'room', cast: { dev: { x: 190, y: 495, s: 0.9, mood: 'happy', pen: 1 } } })
    .shot(at('scannell') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'shock', depth: 1 } } });

  d.pop(sonG, at('sonnets') + 0.06, end('sonnets') + 0.25, 765, 385, 0.95);
  d.pop(cRos, at('rossetti') + 0.08, end('rossetti') + 0.2, 775, 375);
  d.pop(cKeats, at('keats') + 0.08, end('keats') + 0.2, 760, 375);
  d.pop(cThom, at('thomas') + 0.08, end('thomas') + 0.2, 775, 375);
  d.pop(parG, at('parents') + 0.06, end('parents') + 0.25, 765, 385, 0.95);
  d.pop(cScan, at('scannell') + 0.08, end('scannell') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    op(sLeft, P(t, at('sonnets') + 0.15, 0.3, linear));
    op(sRight, P(t, mid('sonnets', 0.52), 0.3, linear));
    op(pL, P(t, at('parents') + 0.12, 0.3, linear));
    op(pR, P(t, mid('parents', 0.50), 0.3, linear));
  };
});
