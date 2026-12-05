/* Scene 2: Lexical choice, semantic fields & imagery. Commuter herd semantic field, desert salt-flat extract,
   animated MICRO-3 3-ring bullseye target, personification vs pathetic fallacy, context-dependent sibilance. */
scene('lexical', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub');

  const qCrowd = igcQuote(d.fg, {
    text: 'The platform **funnelled** the **herd** through **steel chutes**, **wedging** shoulder to damp woollen shoulder until the doors hissed shut.',
    who: 'Commuter Journalism', where: 'Semantic Field', w: 730, size: 29,
  });
  const cField = igcCard(d.fg, '**Semantic field: industrial livestock**\nCluster: **“funnelled” · “herd” · “steel chutes”**\nEffect: passengers are **dehumanised** into passive cattle processed by a cold machine.', { w: 710, size: 29, stroke: IGC.rose, tab: 'SEMANTIC FIELD', tabCol: '#BE123C', boldFill: '#FFE45C' });
  const qSalt = igcQuote(d.fg, {
    text: 'By noon the salt-flat was an **operating theatre** of white glare: **heat-scalpels** peeled the skin from our knuckles while the horizon **flatlined** in every direction.',
    who: 'Desert Expedition Account', where: 'Grade-9 Zoom', w: 740, size: 28,
  });
  const targ = igcTarget(d.fg);
  const cZoom = igcCard(d.fg, '**Clinical surgery & mortality field:**\n• **“operating theatre”** → sterile, pitiless, invasive glare\n• **“heat-scalpels”** → razor precision actively **dissecting** flesh\n• **“flatlined”** → medical pun fusing emptiness + cardiac arrest', { w: 710, size: 28, stroke: '#56D69B', tab: 'GRADE-9 ANALYSIS', tabCol: '#15803D', boldFill: '#FFE45C' });
  const cPers = igcCard(d.fg, '**Personification + Simile (agency/intent):**\n“Gale-force gusts **interrogated** every loose slate… **like impatient bailiffs** demanding entry.”\nEffect: hostile, calculating authority threatening forced eviction.', { w: 710, size: 28, stroke: IGC.violet, tab: 'PERSONIFICATION', tabCol: '#6D28D9', boldFill: '#FFE45C' });
  const cPath = igcCard(d.fg, '**Pathetic fallacy (emotion projected onto weather):**\n“**Sullen, weeping** rain-clouds slumped low…”\n**Sound Warning:** sibilance (s, sh) is NOT always calming — in danger, it **hisses with menace**!', { w: 710, size: 28, stroke: IGC.amber, tab: 'PATHETIC FALLACY', tabCol: '#B45309', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('field') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'happy', pen: 1 } } })
    .shot(at('salt') - 0.05, { set: 'dark', cast: { ms_chen: { x: 195, y: 495, s: 0.92, mood: 'neutral' } } })
    .shot(at('micro3') - 0.05, { set: 'dark', cast: { ms_chen: { x: 195, y: 495, s: 0.92, mood: 'smug' } } })
    .shot(at('zoom') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pers') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'deadpan', depth: 0.8 } } })
    .shot(at('path') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.95, mood: 'annoyed', jar: 1 } } });

  d.pop(qCrowd, at('crowd') + 0.08, end('crowd') + 0.2, 760, 370);
  d.pop(cField, at('field') + 0.08, end('field') + 0.2, 760, 370);
  d.pop(qSalt, at('salt') + 0.08, end('salt') + 0.2, 760, 375);
  d.pop(targ, at('micro3') + 0.06, end('micro3') + 0.25, 765, 385, 0.96);
  d.pop(cZoom, at('zoom') + 0.08, end('zoom') + 0.2, 760, 375);
  d.pop(cPers, at('pers') + 0.08, end('pers') + 0.2, 775, 375);
  d.pop(cPath, at('path') + 0.08, end('path') + 0.25, 760, 375);

  return t => {
    d.upd(t);
    if (t >= at('micro3') && t < at('zoom')) {
      const p = clamp((t - at('micro3')) / Math.max(0.1, end('micro3') - at('micro3')));
      targ.step(1 + p * 2.4);
    }
  };
});
