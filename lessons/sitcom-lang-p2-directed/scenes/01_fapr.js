/* Scene 1: Form, audience & purpose. FAP-R overview, animated 4-Genre Blueprint Board (Letter, Broadsheet Article,
   Live Speech, Formal Essay), Never-Two-S's Rule, verbatim Dear Editor smartphone-ban opening, peer vs authority
   register, genre evaporation & open-letter dual audience. */
scene('fapr', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('lens'); d.who('sub');

  const cFapr = igcCard(d.fg, '**FAP-R BEFORE LINE ONE (40 marks · ~60 min):**\n• **F**orm (genre architecture)  ·  **A**udience (relationship)\n• **P**urpose (desired outcome)  ·  **R**egister (tone & formality)\nChoice of **2 tasks** linked to Section A’s **5–6 sources**.', { w: 720, size: 27, stroke: IGC.gold, tab: 'LOCK IN FAP-R', tabCol: '#B45309', boldFill: '#FFE45C' });

  // Showpiece: 4-Genre Blueprint Board (2x2 animated grid)
  const boardG = G(d.fg);
  E('rect', { x: -375, y: -200, width: 750, height: 400, rx: 22, fill: 'rgba(12,18,34,0.96)', stroke: IGC.sky, 'stroke-width': 4 }, boardG);
  T(boardG, 0, -158, 'PAPER 2B: FOUR DISTINCT GENRE BLUEPRINTS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const genres = [
    ['FORMAL LETTER', '#38BDF8', -178, -56, ['Named → Yours sincerely', 'Unnamed → Yours faithfully', 'Diplomatic steel & duty']],
    ['BROADSHEET ARTICLE', '#F59E0B', 178, -56, ['Headline + 1-line Strapline', 'Crisp subheadings optional', '✗ Zero drawn columns!']],
    ['LIVE SPEECH', '#F06A8A', -178, 102, ['Direct room address · “we”', 'Oral rhythm & pauses', '✗ Zero [applause] tags!']],
    ['FORMAL ESSAY', '#56D69B', 178, 102, ['No headline or salutation', 'Conceptual thesis opener', 'Dialectical authority']],
  ].map(([head, col, cx, cy, pts]) => {
    const b = G(boardG); tr(b, cx, cy);
    E('rect', { x: -164, y: -68, width: 328, height: 136, rx: 14, fill: 'rgba(20,32,52,0.95)', stroke: col, 'stroke-width': 3.5 }, b);
    E('rect', { x: -164, y: -68, width: 328, height: 38, rx: 12, fill: col }, b);
    T(b, 0, -42, head, { size: 20, weight: 800, anchor: 'middle', fill: '#0B1220' });
    pts.forEach((ln, k) => T(b, -146, -2 + k * 28, ln, { size: 20, weight: 700, fill: ln.startsWith('✗') ? '#FCA5A5' : '#E2F1FF', font: FB }));
    return b;
  });

  const cTwoS = igcCard(d.fg, '**THE NEVER-TWO-S’s LAW (Formal Letters):**\n• Dear **S**ir or Madam / Dear Editor  →  **Yours faithfully**\n• Named (Dear Councillor Tan / Dear Mrs Henderson)  →  **Yours sincerely**\nNever put two S’s together!', { w: 720, size: 27, stroke: IGC.rose, tab: 'NEVER TWO S’s', tabCol: '#BE123C', boldFill: '#FFE45C' });

  const qEd = igcQuote(d.fg, {
    text: 'Dear Editor, Recent calls to police commuters’ pockets on morning trains confuse a **symptom of urban exhaustion** with its cause — and risk turning ticket inspectors into **reluctant arbiters of etiquette**.  —  **Yours faithfully**',
    who: 'Letter to the Editor', where: 'Smartphone Ban Model', w: 740, size: 26,
  });

  const cPeers = igcCard(d.fg, '**Dev’s Question:**\n“If I speak to **Year 11 peers** (‘Parents, governors, and fellow Year 11s —’), can I use **‘lowkey’** and **‘gonna’** to sound relatable?”', { w: 700, size: 28, stroke: IGC.amber, boldFill: '#FFE45C' });

  const cDist = igcCard(d.fg, '**Calibrating Audience Distance:**\n• **Peers:** shared references & inclusive “we” — ALWAYS **Standard English**, never slang!\n• **Governors / Ministers / Editors:** **diplomatic steel** — challenge the policy while respecting the office.', { w: 720, size: 27, stroke: '#56D69B', tab: 'AUDIENCE REGISTER', tabCol: '#15803D', boldFill: '#FFE45C' });

  const cDual = igcCard(d.fg, '**Two Subtle Traps:**\n✗ **Genre evaporation:** saying “Good morning Year 11” then writing a detached essay.\n✓ **Dual audience (Open Letter):** addresses one minister while performing before public readers!', { w: 710, size: 27, stroke: IGC.sky, tab: 'SUBTEXT ALERT', tabCol: '#0284C7', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { ms_chen: { x: 200, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('forms') - 0.05, { set: 'dark', cast: { lens: { x: 185, y: 490, s: 0.88, mood: 'happy', zoom: 0.7 } } })
    .shot(at('twos') - 0.05, { set: 'room', cast: { ms_chen: { x: 200, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('editor') - 0.05, { set: 'room', cast: { ms_chen: { x: 200, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('peers') - 0.05, { set: 'room', cast: { dev: { x: 200, y: 495, s: 0.95, mood: 'happy', pen: 1 } } })
    .shot(at('dist') - 0.05, { set: 'room', cast: { ms_chen: { x: 200, y: 495, s: 0.95, mood: 'deadpan', jar: 1 } } })
    .shot(at('dual') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 440, s: 1.02, mood: 'smug', depth: 1 } } });

  d.pop(cFapr, at('fapr') + 0.08, end('fapr') + 0.2, 765, 370);
  d.pop(boardG, at('forms') + 0.06, end('forms') + 0.25, 765, 385, 0.96);
  d.pop(cTwoS, at('twos') + 0.08, end('twos') + 0.2, 765, 375);
  d.pop(qEd, at('editor') + 0.08, end('editor') + 0.2, 765, 375);
  d.pop(cPeers, at('peers') + 0.08, end('peers') + 0.2, 765, 370);
  d.pop(cDist, at('dist') + 0.08, end('dist') + 0.2, 765, 375);
  d.pop(cDual, at('dual') + 0.08, end('dual') + 0.25, 775, 375);

  return t => {
    d.upd(t);
    genres.forEach((b, i) => op(b, P(t, mid('forms', 0.08 + i * 0.22), 0.28, linear)));
  };
});
