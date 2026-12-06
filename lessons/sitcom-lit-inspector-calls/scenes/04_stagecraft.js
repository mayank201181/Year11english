/* Scene 4: Stagecraft (AO2): lighting, props, doors & act cliffhangers.
   Classical unities & opening set description, Showpiece Animated 3-Act Lighting & Stagecraft Panel,
   symbolic props (engagement ring, port & whisky, photograph), subverting well-made whodunnit & stage directions,
   Act 1->2 'Well?' tableau & Act 2 Eric entrance, Stephen Daldry 1992 collapsing doll's-house staging. */
scene('stagecraft', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const cUni = igcCard(d.fg, '**AO2 = Performed Theatre (15/30 Marks):**\n• **Classical unities:** one continuous evening, one room, one plot.\n• Opening set: **“substantial and heavily comfortable, but not cosy and homelike”** — materially rich, emotionally frozen.', { w: 710, size: 26, stroke: '#56D69B', tab: 'CLASSICAL UNITIES', tabCol: '#15803D', boldFill: '#FFE45C' });

  // Showpiece SVG: Animated 3-Act Stagecraft & Lighting Shift Architecture
  const stG = G(d.fg);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 22, fill: 'rgba(15,23,42,0.97)', stroke: '#FACC15', 'stroke-width': 4 }, stG);
  T(stG, 0, -150, 'PRIESTLEY’S AO2 LIGHTING & STAGECRAFT ARCHITECTURE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const p1 = G(stG); tr(p1, -240, 12);
  E('rect', { x: -106, y: -138, width: 212, height: 276, rx: 14, fill: '#FCE7F3', stroke: '#F472B6', 'stroke-width': 3.5 }, p1);
  T(p1, 0, -104, 'PRE-INSPECTOR', { size: 19, weight: 800, anchor: 'middle', fill: '#831843' });
  T(p1, 0, -72, '“pink and intimate”', { size: 19, weight: 800, anchor: 'middle', fill: '#BE185D' });
  T(p1, 0, -32, 'Rose-tinted bubble', { size: 17, weight: 700, anchor: 'middle', fill: '#500724', font: FB });
  T(p1, 0, -4, 'Port, cigars & ring', { size: 17, weight: 700, anchor: 'middle', fill: '#500724', font: FB });
  T(p1, 0, 24, '“not cosy & homelike”', { size: 16, weight: 700, anchor: 'middle', fill: '#500724', font: FB });
  E('rect', { x: -90, y: 66, width: 180, height: 48, rx: 10, fill: '#BE185D' }, p1);
  T(p1, 0, 96, 'BELL RINGS SHARPLY', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const p2 = G(stG); tr(p2, 0, 12);
  E('rect', { x: -106, y: -138, width: 212, height: 276, rx: 14, fill: '#FEFCE8', stroke: '#EAB308', 'stroke-width': 4 }, p2);
  T(p2, 0, -104, 'GOOLE’S INQUIRY', { size: 19, weight: 800, anchor: 'middle', fill: '#713F12' });
  T(p2, 0, -72, '“brighter and harder”', { size: 18, weight: 800, anchor: 'middle', fill: '#A16207' });
  T(p2, 0, -32, 'Clinical spotlight', { size: 17, weight: 700, anchor: 'middle', fill: '#422006', font: FB });
  T(p2, 0, -4, '1 photo at a time', { size: 17, weight: 700, anchor: 'middle', fill: '#422006', font: FB });
  T(p2, 0, 24, 'Act 1→2 freeze: “Well?”', { size: 16, weight: 700, anchor: 'middle', fill: '#422006', font: FB });
  E('rect', { x: -90, y: 66, width: 180, height: 48, rx: 10, fill: '#CA8A04' }, p2);
  T(p2, 0, 96, 'RING HANDED BACK', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const p3 = G(stG); tr(p3, 240, 12);
  E('rect', { x: -106, y: -138, width: 212, height: 276, rx: 14, fill: '#FEE2E2', stroke: '#EF4444', 'stroke-width': 3.5 }, p3);
  T(p3, 0, -104, 'ACT 3 FINALE', { size: 19, weight: 800, anchor: 'middle', fill: '#7F1D1D' });
  T(p3, 0, -72, 'False Hoax Relief', { size: 19, weight: 800, anchor: 'middle', fill: '#B91C1C' });
  T(p3, 0, -32, 'Goole exits after', { size: 17, weight: 700, anchor: 'middle', fill: '#450A0A', font: FB });
  T(p3, 0, -4, 'prophetic sermon', { size: 17, weight: 700, anchor: 'middle', fill: '#450A0A', font: FB });
  T(p3, 0, 24, 'Elders laugh off guilt', { size: 16, weight: 700, anchor: 'middle', fill: '#450A0A', font: FB });
  E('rect', { x: -90, y: 66, width: 180, height: 48, rx: 10, fill: '#DC2626' }, p3);
  T(p3, 0, 96, 'TELEPHONE RINGS', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const cRing = igcCard(d.fg, '**Three Symbolic Props Across Acts 1–3:**\n• **Engagement Ring:** Act 1 accepted → Act 2 returned → Act 3 refused (**“No, not yet”**)\n• **Port & Whisky:** Birling’s snobbery vs Eric’s secret drinking\n• **Photograph:** **“one line of inquiry at a time”** — tension + hoax seed!', { w: 710, size: 25, stroke: IGC.sky, tab: 'SYMBOLIC PROPS', tabCol: '#0284C7', boldFill: '#FFE45C' });
  const cWho = igcCard(d.fg, '**Subverting the Well-Made Play + Stage Directions:**\n• Not one culprit among innocents — **EVERY suspect is guilty!**\n• Quote italicised AO2 cues: **[cutting through, massively]**, **[distressed]**, **[coldly]**, **[sharply]**.', { w: 710, size: 26, stroke: IGC.rose, tab: 'WHODUNNIT TWIST', tabCol: '#BE123C', boldFill: '#FFE45C' });
  const cCliffs = igcCard(d.fg, '**Frozen Tableaux & Act-Ending Cliffhangers (:)**\n• **Act 1 → Act 2:** frozen frame & Goole’s single word **“Well?”** — zero escape!\n• **Act 2 Curtain:** Sybil condemns the **“drunken young idler”** father → door slams → pale **Eric** walks in!', { w: 710, size: 26, stroke: IGC.amber, tab: 'ACT CLIFFHANGERS', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cDal = igcCard(d.fg, '**Performance Awareness — Stephen Daldry (1992):**\nNational Theatre staging perched the 1912 Birling **doll’s-house on stilts** above wet **1945 cobblestones** — physically cracking open & collapsing in Act 3!', { w: 710, size: 26, stroke: IGC.violet, tab: 'STAGING VISION', tabCol: '#6D28D9', boldFill: '#FFE45C' });

  d.shot(0, { set: 'dark', cast: { lens: { x: 195, y: 490, s: 0.92, mood: 'happy', zoom: 0.25 } } })
    .shot(at('lights') - 0.05, { set: 'dark', cast: { lens: { x: 185, y: 495, s: 0.88, mood: 'happy', zoom: 0.9 } } })
    .shot(at('ring') - 0.05, { set: 'room', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'smug', depth: 1 } } })
    .shot(at('whodunnit') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'happy' } } })
    .shot(at('cliffs') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.0, mood: 'smug', glow: 1 } } })
    .shot(at('daldry') - 0.05, { set: 'dark', cast: { lens: { x: 195, y: 490, s: 0.92, mood: 'happy', zoom: 0.7 } } });

  d.pop(cUni, at('unities') + 0.08, end('unities') + 0.2, 760, 365);
  d.pop(stG, at('lights') + 0.06, end('lights') + 0.25, 765, 385, 0.95);
  d.pop(cRing, at('ring') + 0.08, end('ring') + 0.2, 760, 370);
  d.pop(cWho, at('whodunnit') + 0.08, end('whodunnit') + 0.2, 760, 365);
  d.pop(cCliffs, at('cliffs') + 0.08, end('cliffs') + 0.2, 775, 370);
  d.pop(cDal, at('daldry') + 0.08, Infinity, 760, 370);

  return t => {
    d.upd(t);
    op(p1, P(t, mid('lights', 0.08), 0.25, linear));
    op(p2, P(t, mid('lights', 0.42), 0.25, linear));
    op(p3, P(t, mid('lights', 0.74), 0.25, linear));
  };
});
