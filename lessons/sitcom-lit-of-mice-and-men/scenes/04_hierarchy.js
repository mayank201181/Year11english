/* Scene 4: Crooks, Candy & the hierarchy of the ranch.
   Showpiece 4-Tier Ranch Power Pyramid SVG, Section 4 harness-room outcasts (C-L-C-W),
   Crooks's 1905 California civil code vs de facto Jim Crow lynching threat, loneliness sickness quote,
   1935 Social Security Act exclusion of farm hands, Candy's blind sheepdog allegory & Carlson's Luger. */
scene('hierarchy', S => {
  const { at, end, mid } = S;
  const d = igcDirector(S);

  d.add('room', igcPressRoom(d.bg));
  d.add('dark', igcDarkroom(d.bg));
  d.who('dev'); d.who('ms_chen'); d.who('sub'); d.who('lens'); d.who('hinge');

  // Showpiece SVG: 4-Tier Stepped Ranch Power Pyramid (generous widths so ZERO text ever overflows)
  const pyrG = G(d.fg);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 22, fill: 'rgba(18,16,24,0.96)', stroke: IGC.gold, 'stroke-width': 4 }, pyrG);
  T(pyrG, 0, -150, 'THE RANCH POWER PYRAMID (1930s MICROCOSM)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tiers = [
    [-124, 420, 'rgba(234,179,8,0.24)', '#EAB308', 'CAPITAL: Boss & Curley (Hire / Fire)', '#FEF08A'],
    [-50, 520, 'rgba(86,214,155,0.22)', '#56D69B', 'MORAL AUTHORITY: Slim (“prince of the ranch”)', '#A7F3D0'],
    [24, 610, 'rgba(90,180,224,0.22)', '#5AB4E0', 'ABLE-BODIED WHITE HANDS: George · Carlson · Whit', '#BAE6FD'],
    [98, 700, 'rgba(239,68,68,0.24)', '#EF4444', 'OUTCASTS (“all the weak ones”): Candy · Lennie · Wife · Crooks', '#FECACA'],
  ].map(([y, w, fill, stroke, txt, col]) => {
    const tG = G(pyrG);
    E('rect', { x: -w / 2, y, width: w, height: 60, rx: 12, fill, stroke, 'stroke-width': 3 }, tG);
    T(tG, 0, y + 37, txt, { size: 18.5, weight: 800, anchor: 'middle', fill: col });
    return tG;
  });

  const cSec4 = igcCard(d.fg, '**Section 4 — Sociological X-Ray (Harness Room):**\nFour outcasts (**C-L-C-W**): **Crooks** (race/spine) · **Lennie** (mind) · **Candy** (age/hand) · **Curley’s Wife** (gender).\nOppressive hierarchies fracture solidarity: outcasts **punch downward**!', { w: 710, size: 27, stroke: IGC.amber, tab: 'SECTION 4', tabCol: '#B45309', boldFill: '#FFE45C' });
  const qCrooks = igcQuote(d.fg, {
    text: '**a mauled copy of the California civil code for 1905**',
    who: 'Crooks (Sec 4)', where: 'Knows His Legal Rights', w: 710, size: 30,
  });
  const cJim = igcCard(d.fg, '**De Facto Jim Crow Terror in California (AO4):**\nCurley’s wife snaps: **“strung up on a tree so easy it ain’t even funny”**.\nExtra-legal lynching overrides 1905 law → Crooks must **“reduce himself to nothing”**.', { w: 710, size: 27, stroke: '#EF4444', tab: 'LAW vs TERROR', tabCol: '#B91C1C', boldFill: '#FFE45C' });
  const qSick = igcQuote(d.fg, {
    text: 'A guy goes nuts if he ain’t got nobody… **a guy gets too lonely an’ he gets sick.**',
    who: 'Crooks (Sec 4)', where: 'Isolation as Sickness', w: 710, size: 30,
  });
  const cCandy = igcCard(d.fg, '**Candy & Capitalist Disposability (AO4):**\nPresident Roosevelt’s **1935 Social Security Act** excluded farm workers.\nElderly, one-handed Candy dreads being **canned** once he can no longer sweep floors!', { w: 710, size: 27, stroke: IGC.amber, tab: '1935 EXCLUSION', tabCol: '#B45309', boldFill: '#FFE45C' });
  const cDog = igcCard(d.fg, '**Sheepdog Allegory & Carlson’s Luger (Section 3 → 6):**\n• Carlson shoots the blind dog (**“ain’t no good to himself”**) — cold utilitarian logic.\n• Candy’s regret — **“I ought to of shot that dog myself, George”** — plants George’s choice in Section 6!', { w: 710, size: 26, stroke: IGC.sky, tab: 'ALLEGORY', tabCol: '#0284C7', boldFill: '#FFE45C' });

  d.shot(0, { set: 'dark', cast: { lens: { x: 190, y: 495, s: 0.9, mood: 'happy', zoom: 0.3 } } })
    .shot(at('sec4') - 0.05, { set: 'room', cast: { dev: { x: 205, y: 495, s: 0.94, mood: 'neutral', pen: 1 } } })
    .shot(at('crooks') - 0.05, { set: 'dark', cast: { sub: { x: 195, y: 490, s: 0.92, mood: 'deadpan', depth: 1 } } })
    .shot(at('jimcrow') - 0.05, { set: 'room', cast: { ms_chen: { x: 205, y: 495, s: 0.94, mood: 'annoyed' } } })
    .shot(at('sick') - 0.05, { conf: 'sub', cast: { sub: { x: 255, y: 435, s: 1.02, mood: 'sad', depth: 1 } } })
    .shot(at('candy') - 0.05, { set: 'room', cast: { hinge: { x: 205, y: 485, s: 0.94, mood: 'sad', glow: 0.8 } } })
    .shot(at('dog') - 0.05, { set: 'dark', cast: { dev: { x: 205, y: 495, s: 0.94, mood: 'sad' } } });

  d.pop(pyrG, at('pyr') + 0.06, end('pyr') + 0.25, 765, 385, 0.96);
  d.pop(cSec4, at('sec4') + 0.08, end('sec4') + 0.2, 760, 370);
  d.pop(qCrooks, at('crooks') + 0.08, end('crooks') + 0.2, 760, 365);
  d.pop(cJim, at('jimcrow') + 0.08, end('jimcrow') + 0.2, 760, 375);
  d.pop(qSick, at('sick') + 0.08, end('sick') + 0.2, 775, 365);
  d.pop(cCandy, at('candy') + 0.08, end('candy') + 0.2, 760, 370);
  d.pop(cDog, at('dog') + 0.08, Infinity, 760, 375);

  return t => {
    d.upd(t);
    tiers.forEach((tg, i) => op(tg, P(t, mid('pyr', 0.06 + i * 0.21), 0.24, linear)));
  };
});
