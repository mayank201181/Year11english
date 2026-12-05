/* Scene 5: Writer's perspective, tone & PETAL. Scottish drizzle Alpine Sovereign tent (wry/sardonic/self-deprecating),
   bull orca ambivalence (dread -> '; yet' -> 'trespassing humility'), animated 5-rung PETAL ladder,
   whole-text coverage (Opening -> Pivot -> Ending) & 40-mark timing. */
scene('viewpoint', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub');

  const qTent = igcQuote(d.fg, {
    text: '…forty minutes later, kneeling in **peat-soup** with six surplus aluminium poles and my hood filling steadily like a **rain-butt**, I admired the copywriter’s **boundless gift for fiction**.',
    who: 'Scottish Camping Travelogue', where: 'Ironic Tone', w: 740, size: 26,
  });
  const cTone = igcCard(d.fg, '**Precision Tone (ditch “positive / angry / sad”):**\n• **Humorous:** wry, sardonic, self-deprecating, dryly understated\n• **Conflicted:** ambivalent, reluctant admiration, awe + dread\n• **Reflective / Critical:** wistful, reverent, scathing, disillusioned', { w: 710, size: 27, stroke: IGC.violet, tab: 'GRADE-9 TONE BANK', tabCol: '#6D28D9', boldFill: '#FFE45C' });
  const cOrca = igcCard(d.fg, '**Ambivalence in the Bull Orca Memoir:**\n• **Initial dread:** dashes frame **“six tonnes of night-gloss muscle”** & **“idle shrug”**\n• **Fulcrum (; yet):** pivots to **“unhurried and ancient”** + **“trespassing humility”** (reverent awe!)', { w: 710, size: 27, stroke: IGC.sky, tab: 'TRACK THE SHIFT', tabCol: '#0284C7', boldFill: '#FFE45C' });

  const petal = igcPetal(d.fg, [
    '**Point:** nuanced attitude or shift (“Initially… yet…”)',
    '**Evidence:** 2–5 word micro-quotes woven inline',
    '**Technique:** lexical choice + syntax / structure',
    '**Analysis:** isolate 1 key word → unpack 2 connotations',
    '**Link:** reader alignment & whole-text evolution',
  ], { w: 740 });

  const cArc = igcCard(d.fg, '**Whole-Text High-Tariff Rules:**\n• Sample **Opening → Middle Pivot → Ending** (never Sec 1 only!)\n• **40-Mark Timing:** ~**10 min** active section annotation + **~1.25 min per mark** writing.', { w: 710, size: 29, stroke: '#56D69B', tab: 'WHOLE-TEXT MASTERY', tabCol: '#15803D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('tone') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('orca') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'smug', depth: 1 } } })
    .shot(at('petal') - 0.05, { set: 'dark', cast: { dev: { x: 195, y: 500, s: 0.92, mood: 'happy', pen: 1 } } })
    .shot(at('arc') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(qTent, at('tent') + 0.08, end('tent') + 0.2, 760, 370);
  d.pop(cTone, at('tone') + 0.08, end('tone') + 0.2, 760, 375);
  d.pop(cOrca, at('orca') + 0.08, end('orca') + 0.2, 775, 375);
  d.pop(petal, at('petal') + 0.06, end('petal') + 0.25, 765, 195);
  d.pop(cArc, at('arc') + 0.08, end('arc') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    if (t >= at('petal') && t < at('arc')) {
      const p = clamp((t - at('petal')) / Math.max(0.1, end('petal') - at('petal')));
      petal.set(1 + p * 4.5);
    }
  };
});
