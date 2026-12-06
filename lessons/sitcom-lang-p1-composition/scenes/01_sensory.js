/* Scene 1: Sensory zoom, pathetic fallacy & show-don't-tell. Railway station Draft A vs Draft B,
   show-don't-tell breakdown, animated ZOOM-5 camera lens strip, non-visual senses, Grade-9 market,
   dentist waiting room upgrade, compound modifiers & dead clichés. */
scene('sensory', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens');

  const qRail = igcQuote(d.fg, {
    text: 'Sodium lamps bled amber slicks across the **rain-varnished tarmac**; overhead, the departure board **clicked through blank black slats** to an **audience of chained luggage trolleys**.',
    who: 'Railway Station · Draft B', where: 'Grade-9 Opening', w: 740, size: 27,
  });
  const cShow = igcCard(d.fg, '**Show-Don’t-Tell (zero emotion labels!):**\n• Cold damp → **“rain-varnished tarmac”**\n• Eerie unease → **“clicked through blank black slats”**\n• Abandonment → **“audience of chained luggage trolleys”**', { w: 710, size: 28, stroke: IGC.sky, tab: 'SHOW-DON’T-TELL', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // Animated 5-box ZOOM-5 descriptive camera strip
  const zoomG = G(d.fg);
  E('rect', { x: -375, y: -185, width: 750, height: 370, rx: 22, fill: 'rgba(12,20,38,0.96)', stroke: '#38BDF8', 'stroke-width': 4 }, zoomG);
  T(zoomG, 0, -140, 'ZOOM-5 DESCRIPTIVE CAMERA PLAN (ZERO PLOT BLOAT)', { size: 23, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const boxes = [
    ['1. SKY', 'Wide Shot', 'Pathetic\nfallacy', '#38BDF8'],
    ['2. MID', 'Mid-Ground', 'Extended\nmetaphor', '#A78BFA'],
    ['3. ZOOM', 'Micro-Lens', '1 tiny\ndetail', '#FACC15'],
    ['4. SENSE', 'Non-Visual', 'Smell, sound\n& touch', '#F06A8A'],
    ['5. ECHO', 'Sky Return', 'Altered\nlight', '#56D69B'],
  ].map(([num, head, sub, col], i) => {
    const b = G(zoomG); tr(b, -284 + i * 142, -12);
    E('rect', { x: -64, y: -88, width: 128, height: 176, rx: 13, fill: 'rgba(20,32,54,0.96)', stroke: col, 'stroke-width': 3.5 }, b);
    T(b, 0, -56, num, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, -24, head, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    sub.split('\n').forEach((ln, k) => T(b, 0, 20 + k * 28, ln, { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB }));
    return b;
  });
  const echoArc = E('path', { d: 'M284,84 C190,148 -190,148 -284,84', fill: 'none', stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '8 5' }, zoomG);
  const echoLbl = T(zoomG, 0, 158, 'Box 5 echoes Box 1 with altered light or weather!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const cSenses = igcCard(d.fg, '**Anchor every paragraph in 2+ non-visual senses:**\n• **Auditory** (sound)   ·   **Olfactory** (smell)\n• **Tactile** (touch / temp)   ·   **Gustatory** (taste)\n✗ Ditch visual-only clichés like “hot as fire”!', { w: 710, size: 28, stroke: IGC.violet, tab: 'BEYOND SIGHT', tabCol: '#6D28D9', boldFill: '#FFE45C' });
  const qMkt = igcQuote(d.fg, {
    text: '…crushed **cardamom and diesel exhaust** thickened the alley air into a warm, peppery broth. **Brass scales chimed**… a fishmonger’s thumb — **silvered with herring scales** — slit ice-blocks that **hissed** onto warm cobbles.',
    who: 'Old Market Upgrade', where: 'Smell · Sound · Touch', w: 740, size: 25,
  });
  const cDent = igcCard(d.fg, '✗ “feeling very anxious while rain fell outside”\n✓ **Pathetic fallacy:** “neurotic drizzle drummed irregular Morse code”\n✓ **Olfactory + Gesture:** sharp **“clove-oil antiseptic”** + thumb worrying a **“dog-eared corner”** of a magazine.', { w: 715, size: 27, stroke: '#56D69B', tab: 'WORKED UPGRADE', tabCol: '#15803D', boldFill: '#FFE45C' });
  const cClich = igcCard(d.fg, '✓ **Compound Modifiers:** **rain-varnished** · **salt-stiffened** · **neon-bruised**\n✗ **Kill Dead Clichés:** “cold as ice” · “quiet as a mouse” · “pitch black” · “heart pounding like a drum”', { w: 710, size: 28, stroke: '#EF4444', tab: 'FRESH vs DEAD', tabCol: '#DC2626', boldFill: '#56D69B' });

  d.shot(0, { set: 'dark', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'deadpan', depth: 0.6 } } })
    .shot(at('show') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'smug', depth: 1 } } })
    .shot(at('zoom5') - 0.05, { set: 'dark', cast: { lens: { x: 185, y: 495, s: 0.88, mood: 'happy', zoom: 0.9 } } })
    .shot(at('senses') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('market') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'happy', pen: 1 } } })
    .shot(at('dentist') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('cliches') - 0.05, { conf: 'lens', cast: { lens: { x: 255, y: 440, s: 1.02, mood: 'annoyed', zoom: 1 } } });

  d.pop(qRail, at('raila') + 0.08, end('raila') + 0.2, 760, 375);
  d.pop(cShow, at('show') + 0.08, end('show') + 0.2, 775, 375);
  d.pop(zoomG, at('zoom5') + 0.06, end('zoom5') + 0.25, 765, 385, 0.95);
  d.pop(cSenses, at('senses') + 0.08, end('senses') + 0.2, 760, 370);
  d.pop(qMkt, at('market') + 0.08, end('market') + 0.2, 760, 375);
  d.pop(cDent, at('dentist') + 0.08, end('dentist') + 0.2, 760, 375);
  d.pop(cClich, at('cliches') + 0.08, end('cliches') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    boxes.forEach((b, i) => op(b, P(t, mid('zoom5', 0.08 + i * 0.17), 0.25, linear)));
    const ep = P(t, mid('zoom5', 0.80), 0.3, linear);
    op(echoArc, ep); op(echoLbl, ep);
  };
});
