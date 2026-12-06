/* Scene 7: Quick-fire quiz + stinger (Ms Chen returns $1 from the Cliché Jar for Dev's silo-free rewrite;
   Dev celebrates using litotes and Hinge's colon). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -175, width: 690, height: 350, rx: 24, fill: 'rgba(14,22,38,0.96)', stroke: IGC.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -112, 'CLICHÉ JAR REFUND', { size: 28, weight: 800, anchor: 'middle', fill: IGC.gold, ls: 2 });
  const coin = T(panel, 0, 10, '+$1  (0 silos!)', { size: 68, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const sub = T(panel, 0, 108, '“Scarcely unmerited — Source A & C are on speaking terms!”', { size: 23, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = igcQuizScene(S, {
    accent: IGC.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      igcPop(panel, t, at('sting1'), 760, 395);
      op(coin, 0.35 + 0.65 * P(t, at('sting1') + 0.3, 0.35, pop));
      op(sub, P(t, mid('sting2', 0.35), 0.35, linear));
    },
  });
  return base;
});
