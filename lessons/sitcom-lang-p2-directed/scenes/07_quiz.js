/* Scene 7: Quick-fire quiz + stinger (Ms Chen awards Dev the Grade-9 formal letter stamp;
   Dev responds with litotes, Hinge's dramatic colon pause, and "Yours sincerely, Dev!"). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 24, fill: 'rgba(14,22,38,0.96)', stroke: IGC.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -112, 'GRADE-9 FORMAL LETTER STAMP', { size: 26, weight: 800, anchor: 'middle', fill: IGC.gold, ls: 2 });
  const badge = T(panel, 0, 10, '✓  YOURS SINCERELY!', { size: 54, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const sub = T(panel, 0, 102, '“Dear Ms Chen… scarcely undeserved : Yours sincerely, Dev!”', { size: 22, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = igcQuizScene(S, {
    accent: IGC.rose,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      igcPop(panel, t, at('sting1'), 760, 395);
      op(badge, 0.35 + 0.65 * P(t, at('sting1') + 0.3, 0.35, pop));
      op(sub, P(t, mid('sting2', 0.35), 0.35, linear));
    },
  });
  return base;
});
