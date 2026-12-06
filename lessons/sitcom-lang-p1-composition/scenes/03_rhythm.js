/* Scene 3: Sentence rhythm & high-impact punctuation. Comma splice spot-check, animated Punctuation Surgery
   board, High-Impact Quartet, two iron rules, animated 3-Speed Cadence waveform, and corridor upgrade. */
scene('rhythm', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('hinge');

  const qSplice = igcQuote(d.fg, {
    text: 'The ferry horn echoed across the harbour**,** gulls rose in a white cloud from the pier.',
    who: 'Harbour Extract', where: 'Comma Splice Trap', w: 730, size: 30,
  });
  const stmp = igcStamp(d.fg, 'COMMA SPLICE!', '#EF4444');

  // Animated Punctuation Surgery Board
  const surgG = G(d.fg);
  E('rect', { x: -375, y: -180, width: 750, height: 360, rx: 22, fill: 'rgba(24,14,24,0.96)', stroke: IGC.rose, 'stroke-width': 4 }, surgG);
  T(surgG, 0, -138, 'PUNCTUATION SURGERY: KILL EVERY COMMA SPLICE', { size: 23, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  E('rect', { x: -340, y: -112, width: 680, height: 64, rx: 12, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 3 }, surgG);
  T(surgG, 0, -72, '✗ BANNED: “Rain lashed the glass, the candle flickered.”', { size: 24, weight: 800, anchor: 'middle', fill: '#FECACA' });
  const cures = [
    ['1. Semicolon ( ; )', 'Clause 1 ; Clause 2', 'Poised twin balance'],
    ['2. Colon ( : )', 'Full Clause : Reveal', 'Spotlight / verdict'],
    ['3. Stop / Conj. / Sub.', '.  |  , and  |  As…', 'Clean clause boundary'],
  ].map(([head, form, sub], i) => {
    const c = G(surgG); tr(c, -228 + i * 228, 56);
    E('rect', { x: -104, y: -88, width: 208, height: 176, rx: 14, fill: 'rgba(12,34,28,0.96)', stroke: '#10B981', 'stroke-width': 3.5 }, c);
    T(c, 0, -46, head, { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(c, 0, 2, form, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(c, 0, 48, sub, { size: 19, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
    return c;
  });

  const cQuart = igcCard(d.fg, '**The High-Impact Punctuation Quartet:**\n• **Colon (:):** “One truth remained**:** nobody was coming.”\n• **Semicolon (;):** “Outside, hail lashed the slate**;** inside, peat embers glowed.”\n• **Em-dash (—):** “I reached for the handle **—** and froze.”  ·  **Ellipsis (…):** once max!', { w: 720, size: 26, stroke: IGC.amber, tab: 'THE QUARTET', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cRules = igcCard(d.fg, '**Two Iron Rules:**\n• **Colon left side** = complete clause (✗ “The things I saw were: trees…”)\n• **Semicolon** = NOT a posh comma (**both sides** must stand alone!)\n• ✗ Never use **“!!”**, **“?!”**, or all-caps **“BOOM!”**', { w: 715, size: 27, stroke: '#EF4444', tab: 'ZERO ERRORS', tabCol: '#DC2626', boldFill: '#FFE45C' });

  // Animated 3-Speed Cadence Waveform
  const waveG = G(d.fg);
  E('rect', { x: -375, y: -180, width: 750, height: 360, rx: 22, fill: 'rgba(14,18,34,0.96)', stroke: IGC.amber, 'stroke-width': 4 }, waveG);
  T(waveG, 0, -134, 'MUSICAL PACING: THE 3-SPEED CADENCE', { size: 24, weight: 800, anchor: 'middle', fill: IGC.amber });
  const sp1 = G(waveG);
  E('rect', { x: -346, y: -96, width: 200, height: 176, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, sp1);
  T(sp1, -246, -58, '1. OPENER', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(sp1, -246, -16, 'Participial / Prep.', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sp1, -246, 26, '“Shivering beneath\nthe awning, …”', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const sp2 = G(waveG);
  E('rect', { x: -130, y: -96, width: 280, height: 176, rx: 14, fill: 'rgba(255,181,71,0.14)', stroke: '#F59E0B', 'stroke-width': 3 }, sp2);
  T(sp2, 10, -58, '2. 28–38 WORD WAVE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('path', { d: 'M-104,18 Q-52,-20 0,8 T122,-18', fill: 'none', stroke: '#FACC15', 'stroke-width': 5, 'stroke-linecap': 'round' }, sp2);
  T(sp2, 10, 52, 'Periodic · Tricolon · Polysyndeton', { size: 16, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  const sp3 = G(waveG);
  E('rect', { x: 166, y: -96, width: 180, height: 176, rx: 14, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 3.5 }, sp3);
  T(sp3, 256, -58, '3. DROP', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(sp3, 256, -12, '2–6 words', { size: 19, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
  T(sp3, 256, 36, '“Nobody\nanswered.”', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(waveG, 0, 134, 'Alternate all 3 speeds inside every paragraph!', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const cCorr = igcCard(d.fg, '**Grade-9 Corridor Upgrade:**\n“With every hesitant step down the corridor, warped floorboards groaned beneath my boots **— dry, hollow, accusing —** while a cellar draught coiled icy fingers around my ankles**: I froze.**”\n• **First-word check:** never three “I” or “The” starts in a row!', { w: 720, size: 26, stroke: '#56D69B', tab: 'WORKED UPGRADE', tabCol: '#15803D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'dark', cast: { hinge: { x: 195, y: 485, s: 0.94, mood: 'smug', glow: 0.7 } } })
    .shot(at('cure') - 0.05, { set: 'dark', cast: { ms_chen: { x: 190, y: 495, s: 0.9, mood: 'happy' } } })
    .shot(at('quartet') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'happy', glow: 1 } } })
    .shot(at('rules') - 0.05, { conf: 'hinge', cast: { hinge: { x: 255, y: 435, s: 1.02, mood: 'annoyed', glow: 1 } } })
    .shot(at('cadence') - 0.05, { set: 'dark', cast: { dev: { x: 190, y: 495, s: 0.9, mood: 'happy', pen: 1 } } })
    .shot(at('corridor') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.shake(mid('splice', 0.52), 7);
  d.pop(qSplice, at('splice') + 0.08, end('splice') + 0.2, 760, 355);
  d.pop(stmp, mid('splice', 0.52), end('splice') + 0.2, 760, 520);
  d.pop(surgG, at('cure') + 0.06, end('cure') + 0.25, 765, 385, 0.95);
  d.pop(cQuart, at('quartet') + 0.08, end('quartet') + 0.2, 775, 375);
  d.pop(cRules, at('rules') + 0.08, end('rules') + 0.2, 775, 375);
  d.pop(waveG, at('cadence') + 0.06, end('cadence') + 0.25, 765, 385, 0.95);
  d.pop(cCorr, at('corridor') + 0.08, end('corridor') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    if (t >= mid('splice', 0.52) && t < at('cure')) stmp.set(P(t, mid('splice', 0.52), 0.35, linear));
    cures.forEach((c, i) => op(c, P(t, mid('cure', 0.22 + i * 0.23), 0.25, linear)));
    op(sp1, P(t, mid('cadence', 0.12), 0.25, linear));
    op(sp2, P(t, mid('cadence', 0.40), 0.25, linear));
    op(sp3, P(t, mid('cadence', 0.72), 0.25, linear));
  };
});
