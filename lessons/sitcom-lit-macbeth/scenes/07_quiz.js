/* Scene 7: Quick-fire quiz + stinger (Ms Chen returns $1 from the Cliché Jar; Dev says "MACBETH!" again and triggers a Scottish Play blackout!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const dim = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#050814', opacity: 0 }, stg);
  const panel = G(stg);
  E('rect', { x: -340, y: -175, width: 680, height: 350, rx: 24, fill: 'rgba(14,22,38,0.96)', stroke: IGC.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -112, 'CLICHÉ JAR REFUND', { size: 28, weight: 800, anchor: 'middle', fill: IGC.gold, ls: 2 });
  const coin = T(panel, 0, 8, '+$1  (0 clichés!)', { size: 64, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const jinx = T(panel, 0, 108, '“THE SCOTTISH PLAY” JINX — LIGHTS OUT!', { size: 25, weight: 800, anchor: 'middle', fill: '#F87171', font: FB });

  const base = igcQuizScene(S, {
    accent: IGC.rose,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      igcPop(panel, t, at('sting1'), 760, 395);
      op(coin, 0.35 + 0.65 * P(t, at('sting1') + 0.3, 0.35, pop));
      const pJinx = P(t, mid('sting2', 0.48), 0.30, linear);
      op(jinx, pJinx);
      op(dim, 0.58 * pJinx);
    },
  });
  return base;
});
