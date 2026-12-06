/* Scene 2: Capitalism vs socialism: Birling, Sybil & Eva Smith.
   Ideological clash, Arthur Birling's merger & 1910 wage strike, Sybil's charity prejudice,
   Eva Smith / Daisy Renton allegory, Showpiece Animated 5-Link B-S-G-E-S Chain of Events,
   visceral disinfectant disruption of euphemism, pronoun & biblical anaphora contrast. */
scene('class', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  const cClash = igcCard(d.fg, '**Core Ideological Clash:**\n• **Laissez-Faire Capitalism** (Arthur & Sybil): private profit with zero welfare duty\n• **Democratic Socialism** (Goole): shared collective responsibility', { w: 710, size: 27, stroke: IGC.gold, tab: 'CAPITALISM vs SOCIALISM', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cArthur = igcCard(d.fg, '**Arthur Birling — Human Commodification:**\n• Engagement = merger (**“for lower costs and higher prices”**)\n• Autumn 1910 strike (**“twenty-two and six”** → **“twenty-five shillings”**): **“It’s my duty to keep labour costs down.”**', { w: 710, size: 26, stroke: IGC.amber, tab: 'ARTHUR BIRLING', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cSybil = igcCard(d.fg, '**Sybil Birling — Performative Charity & Snobbery:**\n• Opening note: **“a rather cold woman and her husband’s social superior”**\n• Brumley Women’s Charity Organisation: **“a piece of gross impertinence”**, **“prejudiced”**, **“girls of that class”**', { w: 710, size: 26, stroke: IGC.rose, tab: 'SYBIL BIRLING', tabCol: '#BE123C', boldFill: '#FFE45C' });
  const cEva = igcCard(d.fg, '**Eva Smith / Daisy Renton — Offstage Allegory:**\n• Voiceless & invisible = universal working-class symbol\n• **Eva** (Eve, first woman) + **Smith** (commonest surname)\n• **Daisy** (crushed flower) + **Renton** (“rented” & discarded)', { w: 710, size: 26, stroke: IGC.sky, tab: 'SYMBOLIC NAMING', tabCol: '#0284C7', boldFill: '#FFE45C' });

  // Showpiece SVG: Animated 5-Link B-S-G-E-S Chain of Events
  const chG = G(d.fg);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 22, fill: 'rgba(18,16,28,0.96)', stroke: '#F59E0B', 'stroke-width': 4 }, chG);
  T(chG, 0, -148, 'GOOLE’S “CHAIN OF EVENTS” (B-S-G-E-S)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const links = [
    ['1. ARTHUR', 'Sacks Eva\n25s strike', '“labour\ncosts down”', '#F59E0B'],
    ['2. SHEILA', 'Milwards\njealousy', '“furious\ntemper”', '#EC4899'],
    ['3. GERALD', 'Palace bar\nMorgan Terr.', 'Keeps &\ndrops Daisy', '#818CF8'],
    ['4. ERIC', 'Coercion &\npregnancy', 'Steals\n“about £50”', '#EF4444'],
    ['5. SYBIL', 'Blocks\ncharity', '“girls of\nthat class”', '#94A3B8'],
  ].map(([who, act, q, col], i) => {
    const b = G(chG); tr(b, -284 + i * 142, -16);
    E('rect', { x: -64, y: -96, width: 128, height: 192, rx: 12, fill: 'rgba(22,30,46,0.96)', stroke: col, 'stroke-width': 3.5 }, b);
    T(b, 0, -64, who, { size: 17, weight: 800, anchor: 'middle', fill: col });
    act.split('\n').forEach((ln, k) => T(b, 0, -30 + k * 24, ln, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB }));
    q.split('\n').forEach((ln, k) => T(b, 0, 44 + k * 22, ln, { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB }));
    return b;
  });
  const resBar = G(chG);
  E('rect', { x: -344, y: 108, width: 688, height: 58, rx: 14, fill: '#991B1B', stroke: '#FCA5A5', 'stroke-width': 3 }, resBar);
  T(resBar, 0, 145, 'Collective Guilt: Disinfectant Suicide — “We are members of one body”', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const qEuph = igcQuote(d.fg, {
    text: 'swallowed a lot of strong disinfectant. **Burnt her inside out, of course.**',
    who: 'Inspector Goole (Act 1)', where: 'Shatters Polite Euphemism', w: 710, size: 29,
  });
  const cPron = igcCard(d.fg, '**Pronoun & Lexical Contrast (AO2 Grade 9):**\n• Birling’s singular commercial pun: **“a man has to mind his own business”**\n• Goole’s biblical **anaphora** (Corinthians): **“We don’t live alone. We are members of one body. We are responsible for each other.”**', { w: 710, size: 25, stroke: '#56D69B', tab: 'PRONOUN CLASH', tabCol: '#15803D', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'deadpan' } } })
    .shot(at('arthur') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.94, mood: 'annoyed', pen: 1 } } })
    .shot(at('sybil') - 0.05, { set: 'dark', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'deadpan', depth: 1 } } })
    .shot(at('eva') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 435, s: 1.02, mood: 'sad', depth: 1 } } })
    .shot(at('chain') - 0.05, { set: 'dark', cast: { lens: { x: 185, y: 495, s: 0.88, mood: 'happy', zoom: 0.85 } } })
    .shot(at('euph') - 0.05, { set: 'dark', cast: { hinge: { x: 195, y: 485, s: 0.92, mood: 'shock', glow: 1 } } })
    .shot(at('pronouns') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'happy' } } });

  d.pop(cClash, at('clash') + 0.08, end('clash') + 0.2, 760, 365);
  d.pop(cArthur, at('arthur') + 0.08, end('arthur') + 0.2, 760, 365);
  d.pop(cSybil, at('sybil') + 0.08, end('sybil') + 0.2, 760, 365);
  d.pop(cEva, at('eva') + 0.08, end('eva') + 0.2, 775, 370);
  d.pop(chG, at('chain') + 0.06, end('chain') + 0.25, 765, 385, 0.95);
  d.pop(qEuph, at('euph') + 0.08, end('euph') + 0.2, 760, 365);
  d.pop(cPron, at('pronouns') + 0.08, Infinity, 760, 370);

  return t => {
    d.upd(t);
    links.forEach((b, i) => op(b, P(t, mid('chain', 0.08 + i * 0.16), 0.22, linear)));
    op(resBar, P(t, mid('chain', 0.86), 0.25, linear));
  };
});
