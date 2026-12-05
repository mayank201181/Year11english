/* IGCSE English kit: recurring cast, sets and "English on screen" props of BETWEEN THE LINES,
   the Claude-inspired Sitcom for Year 11 IGCSE English (OxfordAQA 9270 / Edexcel 4ET1).
   Bundled after lib.js, kit.js and sitcom.js when META has "kit": ["sitcom", "igcse"].
   Every top-level name here starts with `igc` or `IGC`. */

const IGC = {
  parch: '#FBF4E2', parchEdge: '#C9AE74', ink: '#1E1A22',
  rose: '#F06A8A', roseDk: '#B8335A', gold: '#E8B838',
  sky: '#5AB4E0', teal: '#2BA39A', violet: '#B58CFF',
  amber: '#FFB547', emerald: '#56D69B', slate: '#1B2738',
};

const IGC_TECH = {
  inference: '#5AB4E0', lexical: '#FF7EB6', syntax: '#FFB547',
  structure: '#56D69B', tone: '#B58CFF', eval: '#F06A8A',
};

const IGC_CAST = {
  dev: { name: 'DEV NAIR, 15', role: 'Year 11 · Sub-editor · Reformed 25-word block-quoter.' },
  ms_chen: { name: 'MS CHEN', role: 'Senior English Teacher · Ex-Examiner · Owns a Cliché Jar.' },
  sub: { name: 'SUBTEXT', role: 'Implicit meaning · 80% below the waterline.' },
  lens: { name: 'LENS', role: 'Structure & focus director · Wide-to-micro specialist.' },
  hinge: { name: 'HINGE', role: 'Sentient colon (:) · Dramatic reveals & syntactic pivots.' },
};

const IGC_TINT = {
  dev: ['#10253A', '#1E4668'], ms_chen: ['#182E2B', '#28524B'],
  sub: ['#0C2A3B', '#165270'], lens: ['#201B38', '#3B3068'],
  hinge: ['#331A10', '#63331D'], narr: ['#131F33', '#223B5E'],
};

function igcConf(parent, who) { const c = IGC_TINT[who] || IGC_TINT.narr; return scConfessional(parent, c[0], c[1]); }
function igcLower(parent, kind) { const c = IGC_CAST[kind]; return scLowerThird(parent, c.name, c.role); }

/* ---------- scene helpers ---------- */
function igcOn(t, a, b) { return t >= a && t < b ? 1 : 0; }
function igcPop(el, t, t0, x, y, s, r) {
  const p = P(t, t0, 0.45, pop);
  op(el, clamp(p * 2.5)); tr(el, x, y, Math.max(0.01, (s || 1) * (0.6 + 0.4 * p)), r);
  return p;
}
function igcOut(el, t, t0, t1, x, y, s, r) {
  const p = P(t, t0, 0.45, pop), v = clamp(p * 2.5) * (1 - P(t, t1, 0.25, linear));
  op(el, v); if (v > 0) tr(el, x, y, Math.max(0.01, (s || 1) * (0.6 + 0.4 * p)), r);
  return v;
}
function igcView(el, k, fx, fy, sx, sy) {
  el.setAttribute('transform', `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) scale(${k.toFixed(4)}) translate(${(-fx).toFixed(1)} ${(-fy).toFixed(1)})`);
}
function igcOutline(t, col, w) {
  t.setAttribute('stroke', col); t.setAttribute('stroke-width', w); t.setAttribute('paint-order', 'stroke'); t.setAttribute('stroke-linejoin', 'round');
  return t;
}
function igcShake(t, t0, amp) {
  const k = t < t0 ? 0 : Math.max(0, 1 - (t - t0) / 0.5) * (amp || 10);
  return [Math.sin(t * 90) * k, Math.cos(t * 77) * k * 0.7];
}

function igcWrap(text, size, maxW, font, weight) {
  const out = [];
  String(text).split('\n').forEach(para => {
    const words = [];
    para.split(/(\*\*[^*]+\*\*)/).forEach(seg => {
      if (!seg) return;
      const bold = seg.startsWith('**');
      (bold ? seg.slice(2, -2) : seg).split(/\s+/).forEach((w, i) => {
        if (w) words.push({ w, bold, glue: !bold && i === 0 && !/^\s/.test(seg) && words.length > 0 });
      });
    });
    const str = ws => {
      let s = '', inB = false;
      ws.forEach((x, i) => {
        const sp = i === 0 || x.glue ? '' : ' ';
        if (x.bold && !inB) { s += sp + '**'; inB = true; s += x.w; }
        else if (!x.bold && inB) { s += '**' + sp + x.w; inB = false; }
        else s += sp + x.w;
      });
      return inB ? s + '**' : s;
    };
    let cur = [];
    words.forEach(x => {
      const tryL = cur.concat([x]);
      if (cur.length && textWidth(str(tryL), size, font || FD, weight || 700) > maxW && !x.glue) { out.push(str(cur)); cur = [x]; }
      else cur = tryL;
    });
    if (cur.length) out.push(str(cur));
  });
  return out;
}

/* ---------- recurring cast ---------- */
function igcCast(parent, kind, o) {
  o = o || {};
  const S = { s: o.s, mood: o.mood };
  let c;
  if (kind === 'dev') {
    let pen = null;
    c = scMake(parent, Object.assign(S, { seed: 11, bob: 2,
      draw: g => {
        const skin = '#C68D63', hair = '#161110';
        // navy sixth-form blazer + open white shirt
        E('path', { d: 'M-104,140 Q-98,58 -42,48 L42,48 Q98,58 104,140 Z', fill: '#1E2F4D', stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-30,48 L0,136 L30,48 Z', fill: '#F8FAFC', stroke: SC_INK, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
        E('path', { d: 'M-30,48 L-14,102 L-48,74 Z M30,48 L14,102 L48,74 Z', fill: '#16243D', stroke: SC_INK, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
        // press pass badge
        E('rect', { x: 42, y: 100, width: 34, height: 24, rx: 4, fill: '#FFE45C', stroke: SC_INK, 'stroke-width': 2.5 }, g);
        T(g, 59, 117, 'PR', { size: 14, weight: 800, anchor: 'middle', fill: '#1E2F4D' });
        E('rect', { x: -18, y: 26, width: 36, height: 28, fill: skin }, g);
        // ears + highlighter tucked behind right ear
        E('ellipse', { cx: -74, cy: -24, rx: 12, ry: 20, fill: skin, stroke: SC_INK, 'stroke-width': 3.5 }, g);
        E('ellipse', { cx: 74, cy: -24, rx: 12, ry: 20, fill: skin, stroke: SC_INK, 'stroke-width': 3.5 }, g);
        E('rect', { x: 64, y: -62, width: 12, height: 52, rx: 4, fill: '#FFE45C', stroke: SC_INK, 'stroke-width': 2.5, transform: 'rotate(24 70 -36)' }, g);
        E('ellipse', { cx: 0, cy: -32, rx: 72, ry: 80, fill: skin, stroke: SC_INK, 'stroke-width': 4 }, g);
        // tousled hair
        E('path', { d: 'M-74,-34 Q-82,-104 -20,-116 Q26,-124 68,-96 Q84,-68 74,-32 Q62,-72 20,-74 Q-20,-78 -56,-60 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, g);
        pen = G(g);
        E('rect', { x: -7, y: -74, width: 14, height: 84, rx: 4, fill: '#FFE45C', stroke: SC_INK, 'stroke-width': 3 }, pen);
        E('polygon', { points: '-7,-74 7,-74 0,-92', fill: '#F59E0B', stroke: SC_INK, 'stroke-width': 2 }, pen);
        op(pen, 0);
      },
      face: { x: 0, y: -24, eye: 14, gap: 50, mouthW: 36, mouthY: 34, lidCol: '#B07B54' },
      sweat: [[-68, -72], [70, -68]],
      upd: (t, g, st) => {
        const p = st.pen || 0; op(pen, p);
        if (p > 0) tr(pen, 108, 66 - 24 * p, 0.9, -18 + Math.sin(t * 4) * 5);
      },
    }));
  } else if (kind === 'ms_chen') {
    let jar = null;
    c = scMake(parent, Object.assign(S, { seed: 5, bob: 1.5, mood: o.mood || 'deadpan',
      draw: g => {
        const skin = '#F0CAA8', hair = '#181418';
        E('path', { d: 'M-76,-42 Q-92,38 -66,76 L66,76 Q92,38 76,-42 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
        // charcoal blazer + emerald scarf
        E('path', { d: 'M-104,140 Q-100,56 -42,48 L42,48 Q100,56 104,140 Z', fill: '#334155', stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-36,52 Q0,84 36,52 L28,128 Q0,118 -28,128 Z', fill: '#10B981', stroke: SC_INK, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
        E('rect', { x: -18, y: 26, width: 36, height: 28, fill: skin }, g);
        E('ellipse', { cx: 0, cy: -32, rx: 72, ry: 80, fill: skin, stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-74,-30 Q-78,-112 0,-114 Q78,-112 74,-30 Q54,-74 -16,-74 Q-52,-72 -74,-30 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
        // Cliché Penalty Jar prop
        jar = G(g);
        E('rect', { x: -34, y: -44, width: 68, height: 84, rx: 14, fill: 'rgba(224,242,254,0.88)', stroke: '#334155', 'stroke-width': 4 }, jar);
        E('rect', { x: -28, y: -56, width: 56, height: 14, rx: 5, fill: '#D97706', stroke: SC_INK, 'stroke-width': 3 }, jar);
        [[-14, 22], [6, 26], [16, 16], [-4, 12]].forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 9, fill: '#FACC15', stroke: '#92400E', 'stroke-width': 2 }, jar));
        T(jar, 0, -10, 'CLICHÉ', { size: 14, weight: 800, anchor: 'middle', fill: '#B91C1C' });
        op(jar, 0);
      },
      face: { x: 0, y: -24, eye: 13.5, gap: 50, mouthW: 34, mouthY: 36, lidCol: '#DDB28E' },
      sweat: [[-68, -76], [70, -70]],
      upd: (t, g, st) => {
        const j = st.jar || 0; op(jar, j);
        if (j > 0) tr(jar, 114, 72 - 20 * j, 0.95, Math.sin(t * 6) * 4 * j);
      },
    }));
    const gl = G(c.firstChild); tr(gl, 0, -24);
    [-25, 25].forEach(x => E('rect', { x: x - 22, y: -15, width: 44, height: 30, rx: 10, fill: 'rgba(255,255,255,0.12)', stroke: '#78350F', 'stroke-width': 4.5 }, gl));
    E('path', { d: 'M-3,-2 L3,-2 M-47,-3 L-70,-9 M47,-3 L70,-9', stroke: '#78350F', 'stroke-width': 4 }, gl);
  } else if (kind === 'sub') {
    let glowEl = null;
    c = scMake(parent, Object.assign(S, { seed: 19, bob: 5, mood: o.mood || 'deadpan',
      draw: g => {
        glowEl = E('ellipse', { cx: 0, cy: 10, rx: 150, ry: 170, fill: glow('#38BDF8'), opacity: 0.3 }, g);
        // deep underwater body
        E('path', { d: 'M-82,-12 L-108,82 L-46,144 L52,140 L108,76 L82,-12 Z', fill: linGrad('#38BDF8', '#0C4A6E', true), stroke: '#0284C7', 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
        // tip above waterline
        E('path', { d: 'M-82,-12 L-38,-108 L30,-94 L82,-12 Z', fill: '#F0F9FF', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
        // dashed waterline across torso
        E('line', { x1: -112, y1: -12, x2: 112, y2: -12, stroke: '#FFE45C', 'stroke-width': 4.5, 'stroke-dasharray': '10 6' }, g);
        // tiny detective trilby perched on tip
        const hat = G(g); tr(hat, -6, -108, 1, -8);
        E('ellipse', { cx: 0, cy: 6, rx: 52, ry: 10, fill: '#1E293B', stroke: SC_INK, 'stroke-width': 3 }, hat);
        E('path', { d: 'M-32,4 L-22,-26 Q0,-34 22,-26 L32,4 Z', fill: '#334155', stroke: SC_INK, 'stroke-width': 3 }, hat);
        E('rect', { x: -28, y: -6, width: 56, height: 8, fill: '#F06A8A' }, hat);
      },
      face: { x: 0, y: 34, eye: 16, gap: 56, mouthW: 36, mouthY: 42, lidCol: '#0284C7', iris: '#082F49' },
      sweat: [[-94, 16], [96, 20]],
      upd: (t, g, st) => { attr(glowEl, 'opacity', 0.25 + 0.4 * (st.depth || 0)); },
    }));
  } else if (kind === 'lens') {
    let iris = null, recDot = null;
    c = scMake(parent, Object.assign(S, { seed: 23, bob: 3, mood: o.mood || 'happy',
      draw: g => {
        // tripod legs
        E('path', { d: 'M-22,94 L-76,162 M22,94 L76,162 M0,96 L0,164', stroke: '#94A3B8', 'stroke-width': 9, 'stroke-linecap': 'round' }, g);
        // matte cinema lens housing
        E('circle', { cx: 0, cy: -6, r: 106, fill: ball('#334155', '#0F172A'), stroke: SC_INK, 'stroke-width': 5 }, g);
        E('circle', { cx: 0, cy: -6, r: 88, fill: '#1E293B', stroke: '#B58CFF', 'stroke-width': 4 }, g);
        iris = E('circle', { cx: 0, cy: -6, r: 66, fill: ball('#4F46E5', '#1E1B4B'), stroke: '#A78BFA', 'stroke-width': 3 }, g);
        // top red REC tally light
        E('rect', { x: -28, y: -124, width: 56, height: 22, rx: 8, fill: '#0F172A', stroke: '#64748B', 'stroke-width': 3 }, g);
        recDot = E('circle', { cx: 0, cy: -113, r: 6, fill: '#EF4444' }, g);
      },
      face: { x: 0, y: -14, eye: 15, gap: 52, mouthW: 34, mouthY: 44, lidCol: '#312E81' },
      sweat: [[-96, -68], [98, -64]],
      upd: (t, g, st) => {
        const z = st.zoom || 0;
        attr(iris, 'r', (66 - 24 * z).toFixed(1));
        attr(recDot, 'opacity', Math.sin(t * 5) > 0 ? 1 : 0.35);
      },
    }));
  } else if (kind === 'hinge') {
    let arms = [], halo = null;
    c = scMake(parent, Object.assign(S, { seed: 29, bob: 4, mood: o.mood || 'smug',
      draw: g => {
        halo = E('ellipse', { cx: 0, cy: 0, rx: 120, ry: 165, fill: glow('#FFB547'), opacity: 0.25 }, g);
        [-1, 1].forEach(sd => arms.push({ sd, a: E('path', { d: '', fill: 'none', stroke: SC_INK, 'stroke-width': 8, 'stroke-linecap': 'round' }, g) }));
        // two gleaming brass colon dots
        E('circle', { cx: 0, cy: 76, r: 64, fill: ball('#F5B731', '#A16207'), stroke: SC_INK, 'stroke-width': 5 }, g);
        E('circle', { cx: 0, cy: -58, r: 66, fill: ball('#FACC15', '#B45309'), stroke: SC_INK, 'stroke-width': 5 }, g);
        // burgundy bow tie between the two dots
        const bt = G(g); tr(bt, 0, 10);
        E('path', { d: 'M0,0 L-32,-16 L-32,16 Z M0,0 L32,-16 L32,16 Z', fill: '#9F1239', stroke: SC_INK, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, bt);
        E('circle', { r: 8, fill: '#F43F5E', stroke: SC_INK, 'stroke-width': 3 }, bt);
      },
      face: { x: 0, y: -64, eye: 14, gap: 46, mouthW: 32, mouthY: 36, lidCol: '#CA8A04' },
      sweat: [[-74, -104], [74, -98]],
      upd: (t, g, st) => {
        attr(halo, 'opacity', 0.2 + 0.5 * (st.glow || 0));
        arms.forEach(({ sd, a }) => {
          const w = Math.sin(t * TAU * 1.6 + sd) * 10;
          a.setAttribute('d', `M${sd * 60},68 Q${sd * 96},52 ${sd * 108},${(28 + w).toFixed(1)}`);
        });
      },
    }));
  } else throw new Error('igcCast: unknown kind ' + kind);
  return c;
}

/* ---------- title card ---------- */
function igcTitle(parent, epLine) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#14182C', '#0A0D18', true) }, g);
  // editorial margin lines
  E('line', { x1: 110, y1: 0, x2: 110, y2: 750, stroke: '#F06A8A', 'stroke-width': 3, opacity: 0.35 }, g);
  for (let y = 70; y < 750; y += 54) E('line', { x1: 0, y1: y, x2: 1200, y2: y, stroke: '#5AB4E0', 'stroke-width': 1.2, opacity: 0.12 }, g);
  const logo = G(g); tr(logo, 600, 285);
  const kTag = chip(logo, 'CLAUDE-INSPIRED SITCOM · IGCSE ENGLISH', { size: 25, fill: '#2B1424', stroke: '#F06A8A', sw: 3, color: '#FF9EB8' });
  tr(kTag, 0, -112);
  const t1 = T(logo, 0, -10, 'BETWEEN THE LINES', { size: 92, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 2 });
  igcOutline(t1, '#1A1026', 14);
  const ep = T(logo, 0, 74, epLine || 'Episode 1', { size: 38, weight: 700, anchor: 'middle', fill: '#E2F1FF' });
  g.logo = logo; g.ep = ep;
  g.set = p => { const q = pop(clamp(p)); op(logo, clamp(p * 2.5)); tr(logo, 600, 285, Math.max(0.01, 0.72 + 0.28 * q)); };
  g.set(1);
  return g;
}

/* ---------- sets ---------- */
function igcPressRoom(parent) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#EDE6DA', '#D9CEBC', true) }, g);
  E('rect', { x: 0, y: 590, width: 1200, height: 160, fill: '#8B7B68' }, g);
  E('rect', { x: 0, y: 582, width: 1200, height: 10, fill: '#645646' }, g);
  // window on right: Singapore rain trees & sky
  const w_ = G(g); tr(w_, 1010, 110);
  E('rect', { x: 0, y: 0, width: 165, height: 310, fill: linGrad('#7CCBFF', '#D9F1FF', true), stroke: '#334155', 'stroke-width': 8 }, w_);
  E('ellipse', { cx: 70, cy: 170, rx: 85, ry: 55, fill: '#2D6A4F' }, w_);
  E('ellipse', { cx: 110, cy: 205, rx: 70, ry: 45, fill: '#1B4332' }, w_);
  E('rect', { x: 66, y: 210, width: 16, height: 100, fill: '#5C4033' }, w_);
  E('path', { d: 'M82,0 L82,310 M0,155 L165,155', stroke: '#334155', 'stroke-width': 6 }, w_);
  // editorial corkboard / annotation board
  g.board = { x: 350, y: 108, w: 620, h: 334 };
  E('rect', { x: 340, y: 98, width: 640, height: 354, rx: 10, fill: '#8B5A2B', stroke: '#5A3A1A', 'stroke-width': 5 }, g);
  E('rect', { x: 354, y: 112, width: 612, height: 326, rx: 4, fill: '#C89E6B' }, g);
  // pinned extract sheet in middle of board
  E('rect', { x: 430, y: 136, width: 460, height: 276, rx: 4, fill: '#FFFDF6', stroke: '#9C8B70', 'stroke-width': 2.5 }, g);
  [[446, 150], [874, 150]].forEach(([x, y]) => E('circle', { cx: x, cy: y, r: 8, fill: '#EF4444', stroke: SC_INK, 'stroke-width': 2 }, g));
  T(g, 950, 140, 'S4', { size: 26, weight: 800, anchor: 'end', fill: '#5A3A1A' });
  // left wall editorial posters
  const post = (x, y, w, h, col, lines) => {
    const p = G(g); tr(p, x, y, 1, -2);
    E('rect', { x: 0, y: 0, width: w, height: h, rx: 6, fill: col, stroke: SC_INK, 'stroke-width': 3 }, p);
    lines.forEach((l, k) => T(p, w / 2, 38 + k * 30, l, { size: 23, weight: 800, anchor: 'middle', fill: SC_INK }));
  };
  post(56, 150, 210, 108, '#FDE68A', ['2–5 WORD', 'MICRO-QUOTES']);
  post(68, 295, 190, 140, '#FECDD3', ['NO', 'CLICHÉS!']);
  // Ms Chen's desk + Cliché Jar
  const desk = G(g); tr(desk, 180, 560);
  E('rect', { x: -145, y: -20, width: 290, height: 26, rx: 4, fill: '#7C5332', stroke: '#4A2F19', 'stroke-width': 4 }, desk);
  E('rect', { x: -135, y: 6, width: 270, height: 110, fill: '#6B4423', stroke: '#4A2F19', 'stroke-width': 4 }, desk);
  const jar = G(desk); tr(jar, 75, -56);
  E('rect', { x: -24, y: -32, width: 48, height: 66, rx: 10, fill: 'rgba(224,242,254,0.85)', stroke: '#334155', 'stroke-width': 3 }, jar);
  E('rect', { x: -20, y: -42, width: 40, height: 11, rx: 4, fill: '#D97706', stroke: SC_INK, 'stroke-width': 2.5 }, jar);
  const coins = [];
  for (let k = 0; k < 5; k++) coins.push(E('circle', { cx: -10 + (k % 3) * 10, cy: 22 - Math.floor(k / 3) * 12, r: 7, fill: '#FACC15', stroke: '#92400E', 'stroke-width': 1.5 }, jar));
  g.setCoins = n => coins.forEach((c, k) => op(c, k < n ? 1 : 0));
  g.setCoins(2);
  g.upd = () => {};
  return g;
}

function igcDarkroom(parent) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#141A2C', '#0A0D18', true) }, g);
  // filmstrip sprocket borders top & bottom
  E('rect', { x: 0, y: 0, width: 1200, height: 34, fill: '#080A12' }, g);
  E('rect', { x: 0, y: 716, width: 1200, height: 34, fill: '#080A12' }, g);
  for (let x = 22; x < 1200; x += 64) {
    E('rect', { x, y: 8, width: 32, height: 18, rx: 4, fill: '#27304A' }, g);
    E('rect', { x, y: 724, width: 32, height: 18, rx: 4, fill: '#27304A' }, g);
  }
  g.upd = () => {};
  return g;
}

/* ---------- English-on-screen props ---------- */
function igcCard(parent, text, o) {
  o = o || {};
  const w = o.w || 640, size = o.size || 31, padL = o.icon ? 86 : 38, padTop = o.tab ? 42 : 24;
  const lines = igcWrap(text, size, w - padL - 36, FD, 700);
  const h = Math.max(o.minH || 0, lines.length * size * 1.28 + padTop + 26);
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: o.fill || 'rgba(14,22,38,0.95)', stroke: o.stroke || IGC.gold, 'stroke-width': 4 }, g);
  lines.forEach((l, k) => T(g, -w / 2 + padL, -h / 2 + padTop + size * 0.92 + k * size * 1.28, l, { size, weight: 700, fill: o.color || '#FFFFFF', boldFill: o.boldFill || IGC.gold }));
  if (o.icon) tr(o.icon === 'tick' ? tick(g, 18) : cross(g, 15), -w / 2 + 46, 0);
  if (o.tab) { const tb = chip(g, o.tab, { size: 25, fill: o.tabCol || '#C62828', color: '#FFFFFF', stroke: '#FFFFFF', sw: 3 }); tr(tb, -w / 2 + 28 + tb.w / 2, -h / 2, 1, -2); }
  g.w = w; g.h = h;
  return g;
}

function igcQuote(parent, o) {
  o = o || {};
  const w = o.w || 740, size = o.size || 34, g = G(parent), inner = G(g);
  const lines = igcWrap(o.text || '', size, w - 136, FD, 600);
  const lh = size * 1.32, by = (o.who || o.where) ? 58 : 10;
  const h = lines.length * lh + 64 + by;
  E('rect', { x: -w / 2 + 8, y: -h / 2 + 10, width: w, height: h, rx: 18, fill: '#000000', opacity: 0.28 }, inner);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 18, fill: IGC.parch, stroke: IGC.parchEdge, 'stroke-width': 4 }, inner);
  E('rect', { x: -w / 2, y: -h / 2, width: 14, height: h, rx: 7, fill: IGC.rose }, inner);
  T(inner, -w / 2 + 30, -h / 2 + 72, '“', { size: 92, weight: 700, fill: IGC.rose });
  const y0 = -h / 2 + 38 + size * 0.92;
  lines.forEach((l, k) => T(inner, -w / 2 + 78, y0 + k * lh, l, { size, weight: 600, fill: IGC.ink, boldFill: IGC.roseDk }));
  if (o.who || o.where) {
    const byLine = [o.who, o.where].filter(Boolean).join(' · ');
    T(inner, w / 2 - 34, h / 2 - 22, byLine, { size: 24, weight: 700, anchor: 'end', fill: '#645A4A', font: FB });
  }
  g.w = w; g.h = h;
  return g;
}

function igcTech(parent, label, o) {
  o = o || {};
  const col = IGC_TECH[o.kind] || IGC.sky, size = o.size || 32;
  const g = G(parent);
  const w = o.w || Math.max(textWidth(label, size, FD, 800) + 64, o.def ? 420 : 220);
  const defLines = o.def ? igcWrap(o.def, 26, w - 40, FB, 700) : [];
  const h = 62 + (defLines.length ? defLines.length * 32 + 24 : 0);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 16, fill: 'rgba(14,22,38,0.95)', stroke: col, 'stroke-width': 4 }, g);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: 54, rx: 14, fill: col }, g);
  T(g, 0, -h / 2 + 37, label, { size, weight: 800, anchor: 'middle', fill: '#0E1626' });
  defLines.forEach((l, k) => T(g, 0, -h / 2 + 86 + k * 32, l, { size: 26, weight: 700, anchor: 'middle', fill: '#E2F1FF', font: FB }));
  g.w = w; g.h = h;
  return g;
}

function igcStamp(parent, text, col) {
  col = col || '#EF4444';
  const g = G(parent), inner = G(g);
  const w = textWidth(text, 50, FD, 800) + 64;
  E('rect', { x: -w / 2, y: -42, width: w, height: 84, rx: 12, fill: 'rgba(10,16,28,0.72)', stroke: col, 'stroke-width': 8 }, inner);
  E('rect', { x: -w / 2 + 10, y: -32, width: w - 20, height: 64, rx: 8, fill: 'none', stroke: col, 'stroke-width': 3 }, inner);
  T(inner, 0, 17, text, { size: 50, weight: 800, anchor: 'middle', fill: col, ls: 2 });
  g.w = w;
  g.set = p => { p = clamp(p); op(g, p > 0 ? 1 : 0); const k = p < 0.6 ? lerp(2.1, 0.94, p / 0.6) : lerp(0.94, 1, (p - 0.6) / 0.4); tr(inner, 0, 0, k, -7); inner.style.opacity = clamp(p * 3).toFixed(3); };
  g.set(1);
  return g;
}

/* Explicit vs Implicit Iceberg */
function igcIceberg(parent) {
  const g = G(parent);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 22, fill: '#0A1E30', stroke: '#38BDF8', 'stroke-width': 4 }, g);
  E('rect', { x: -371, y: -35, width: 742, height: 226, rx: 16, fill: '#0D3554' }, g);
  // iceberg polygon (cleanly placed in left half)
  E('polygon', { points: '-250,-35 -180,-152 -95,-128 -45,-35', fill: '#F0F9FF', stroke: '#7DD3FC', 'stroke-width': 4 }, g);
  E('polygon', { points: '-250,-35 -292,58 -210,158 -65,154 -5,52 -45,-35', fill: '#38BDF8', stroke: '#0284C7', 'stroke-width': 4, opacity: 0.84 }, g);
  E('line', { x1: -355, y1: -35, x2: 355, y2: -35, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '12 7' }, g);
  T(g, -350, -158, 'SURFACE WATERLINE', { size: 21, weight: 800, fill: '#FFE45C' });
  const l0 = G(g), l1 = G(g), l2 = G(g);
  T(l0, -148, -68, 'EXPLICIT', { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(l0, 195, -108, 'Stated directly', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(l0, 195, -74, 'stove died at 4:15 a.m.', { size: 23, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(l1, -148, 34, 'LAYER 1: TRAIT', { size: 23, weight: 800, anchor: 'middle', fill: '#082F49' });
  T(l1, 195, 22, 'Calm under pressure', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(l1, 195, 54, '“said nothing; simply…”', { size: 22, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });
  T(l2, -148, 114, 'LAYER 2: SUBTEXT', { size: 22, weight: 800, anchor: 'middle', fill: '#082F49' });
  T(l2, 195, 112, 'Twenty winters of', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(l2, 195, 144, 'seasoned authority', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });
  g.step = n => { op(l0, clamp(n)); op(l1, clamp(n - 1)); op(l2, clamp(n - 2)); };
  g.step(3);
  return g;
}

/* 3-ring MICRO-3 Connotative Zoom Target */
function igcTarget(parent) {
  const g = G(parent);
  E('rect', { x: -375, y: -195, width: 750, height: 390, rx: 22, fill: 'rgba(18,14,38,0.96)', stroke: '#A78BFA', 'stroke-width': 4 }, g);
  const r1 = G(g), r2 = G(g), r3 = G(g);
  E('circle', { cx: -192, cy: 4, r: 154, fill: 'rgba(167,139,250,0.22)', stroke: '#A78BFA', 'stroke-width': 4 }, r1);
  T(r1, -192, -112, '1. MICRO-QUOTE', { size: 19, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(r1, 152, -110, '1. Embed 2–5 words', { size: 26, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(r1, 152, -76, '“heat-scalpels peeled the skin”', { size: 23, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('circle', { cx: -192, cy: 4, r: 102, fill: 'rgba(139,92,246,0.34)', stroke: '#C4B5FD', 'stroke-width': 4 }, r2);
  T(r2, -192, -62, '2. ONE WORD', { size: 18, weight: 800, anchor: 'middle', fill: '#F5F3FF' });
  T(r2, 152, -12, '2. Isolate 1 word + class', { size: 26, weight: 800, anchor: 'middle', fill: '#FF9EB8' });
  T(r2, 152, 22, 'Compound metaphor “scalpels”', { size: 23, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('circle', { cx: -192, cy: 4, r: 48, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 3.5 }, r3);
  T(r3, -192, 13, 'ZOOM', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(r3, 152, 90, '3. Unpack 2 connotations', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(r3, 152, 126, 'Razor precision + surgical dissection', { size: 23, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  g.step = n => { op(r1, clamp(n)); op(r2, clamp(n - 1)); op(r3, clamp(n - 2)); };
  g.step(3);
  return g;
}

/* 5-rung PETAL Ladder */
function igcPetal(parent, rows, o) {
  o = o || {};
  const w = o.w || 740, g = G(parent);
  const cols = ['#F06A8A', '#5AB4E0', '#FFB547', '#B58CFF', '#56D69B'];
  const lets = ['P', 'E', 'T', 'A', 'L'];
  const items = rows.map((txt, i) => {
    const r = G(g); tr(r, 0, i * 82);
    E('rect', { x: -w / 2, y: 0, width: w, height: 70, rx: 14, fill: 'rgba(14,22,38,0.96)', stroke: cols[i], 'stroke-width': 3.5 }, r);
    E('rect', { x: -w / 2 + 8, y: 8, width: 56, height: 54, rx: 10, fill: cols[i] }, r);
    T(r, -w / 2 + 36, 46, lets[i], { size: 34, weight: 800, anchor: 'middle', fill: '#0E1626' });
    T(r, -w / 2 + 80, 44, txt, { size: 26, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C' });
    return r;
  });
  g.set = n => items.forEach((r, i) => {
    const p = clamp(n - i);
    op(r, p > 0 ? 1 : 0);
    if (p > 0) tr(r, 0, i * 82, 0.92 + 0.08 * pop(p));
  });
  g.set(rows.length);
  return g;
}

/* ---------- quick-fire quiz chapter ---------- */
function igcQuizScene(S, o) {
  o = o || {};
  const { at, end, mid } = S, root = S.root, lines = S.ch.lines;
  const strip = c => c.replace(/^\*\*[^*]+:\*\*\s*/, '');
  const has = id => lines.some(l => l.id === id);
  const Lbg = G(root), Lcast = G(root), Lfg = G(root);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad('#1A1030', '#0C081A', true) }, Lbg);
  let rays = '';
  for (let i = 0; i < 18; i++) { const a0 = i / 18 * TAU, a1 = a0 + TAU / 44; rays += `M0,0 L${(Math.cos(a0) * 1300).toFixed(0)},${(Math.sin(a0) * 1300).toFixed(0)} L${(Math.cos(a1) * 1300).toFixed(0)},${(Math.sin(a1) * 1300).toFixed(0)} Z `; }
  const rayP = E('path', { d: rays, fill: o.accent || IGC.rose, opacity: 0.1 }, Lbg);
  E('ellipse', { cx: 260, cy: 640, rx: 260, ry: 70, fill: glow('#FFE6A8'), opacity: 0.3 }, Lbg);
  E('rect', { x: 120, y: 600, width: 280, height: 40, rx: 10, fill: '#2A1840', stroke: IGC.gold, 'stroke-width': 4 }, Lbg);
  const headG = G(Lfg), head = T(headG, 0, 0, o.title || 'QUICK-FIRE QUIZ', { size: 70, weight: 800, anchor: 'middle', fill: IGC.gold });
  igcOutline(head, '#1E0A2E', 12);
  const sub = T(Lfg, 720, 410, 'Say each answer out loud before it appears.', { size: 30, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const counter = T(Lfg, 1150, 70, '', { size: 30, weight: 800, anchor: 'end', fill: IGC.gold });
  const mk = o.cast || ((p, who) => igcCast(p, who));
  const people = {};
  lines.forEach(l => { if (l.who && l.who !== 'narr' && !people[l.who]) { try { people[l.who] = mk(Lcast, l.who); } catch (e) {} } });
  const Q = [];
  for (let k = 1; k <= 9; k++) {
    if (!has('q' + k)) break;
    const ql = lines.find(l => l.id === 'q' + k), al = lines.find(l => l.id === 'a' + k);
    const qc = igcCard(Lfg, strip(ql.cap), { w: 690, size: 32, tab: 'QUESTION ' + k, tabCol: '#9F1239', stroke: IGC.rose });
    const ac = al ? igcCard(Lfg, strip(al.cap), { w: 690, size: 30, icon: 'tick', stroke: C.good, boldFill: C.good }) : null;
    const rg = ring(Lfg, 46, IGC.gold);
    Q.push({ k, qc, ac, rg });
  }
  const outroC = has('outro') ? igcCard(Lfg, strip(lines.find(l => l.id === 'outro').cap), { w: 700, size: 34, stroke: IGC.gold }) : null;
  return t => {
    tr(rayP, 600, 400, 1, (t * 4) % 360);
    const pIntro = P(t, at(lines[0].id), 0.5, pop);
    const qStart = Q.length ? at('q1') : 1e9;
    const small = t >= qStart - 0.05;
    op(headG, clamp(pIntro * 2)); tr(headG, small ? 760 : 720, small ? 140 : 325, small ? 0.6 : 0.9);
    op(sub, t < qStart ? P(t, mid(lines[0].id, 0.4), 0.4, linear) : 0);
    let who = '';
    for (const l of lines) if (t >= l.start - S.ch.start - 0.05) who = l.who || who;
    for (const k in people) {
      const on = k === who && k !== 'narr';
      op(people[k], on ? 1 : 0);
      if (on) { tr(people[k], 255, 465, 1.02); people[k].set({ t, talk: scTalk(S, t, k), mood: k === 'ms_chen' ? 'neutral' : 'happy', look: 0.5 }); }
    }
    let shown = '';
    Q.forEach(({ k, qc, ac, rg }) => {
      const qid = 'q' + k, aid = 'a' + k;
      const nextQ = has('q' + (k + 1)) ? at('q' + (k + 1)) : (has('outro') ? at('outro') : S.D + 5);
      const vis = t >= at(qid) - 0.05 && t < nextQ - 0.05;
      op(qc, 0); if (ac) op(ac, 0); op(rg, 0);
      if (!vis) return;
      shown = `${k} / ${Q.length}`;
      igcPop(qc, t, at(qid), 760, 320);
      const think0 = end(qid), think1 = ac ? at(aid) : think0 + 4;
      if (t >= think0 && t < think1 + 0.3) { op(rg, 1 - P(t, think1, 0.3, linear)); tr(rg, 760, 560); rg.set(clamp((t - think0) / Math.max(0.1, think1 - think0))); }
      if (ac && t >= at(aid) - 0.02) igcPop(ac, t, at(aid), 760, 535);
    });
    setText(counter, shown);
    if (outroC) {
      const outroEnd = has('sting1') ? at('sting1') - 0.05 : S.D + 5;
      if (t >= at('outro') - 0.05 && t < outroEnd) igcPop(outroC, t, at('outro'), 750, 395); else op(outroC, 0);
    }
    if (o.extra) o.extra(t);
  };
}

/* ---------- director ---------- */
function igcDirector(S) {
  const root = S.root;
  const world = G(root), bg = G(world), castL = G(world), fg = G(root), hud = G(root);
  const sets = {}, people = {}, shots = [], cues = [], lowers = [], pops = [], shakes = [], confs = {};
  const d = { world, bg, cast: castL, fg, hud, people };
  d.add = (name, g, upd) => { sets[name] = { g, upd }; op(g, 0); return g; };
  d.who = (kind, o) => {
    const mk = typeof cast === 'function' ? cast : igcCast;
    const g = mk(castL, kind, o || {}); people[kind] = g; op(g, 0); return g;
  };
  d.shot = (t0, spec) => { shots.push({ t0, spec }); shots.sort((a, b) => a.t0 - b.t0); return d; };
  d.mood = (who, t0, mood) => { cues.push({ who, t0, k: 'mood', v: mood }); return d; };
  d.look = (who, t0, look) => { cues.push({ who, t0, k: 'look', v: look }); return d; };
  d.x = (who, t0, extras) => { cues.push({ who, t0, k: 'x', v: extras }); return d; };
  d.lower = (who, t0, dur) => {
    const g = Array.isArray(who) ? scLowerThird(hud, who[0], who[1]) : igcLower(hud, who);
    lowers.push({ g, t0, dur: dur || 3.2 }); g.set(0); return g;
  };
  d.pop = (el, t0, t1, x, y, s, r) => { pops.push({ el, t0, t1: t1 === undefined ? Infinity : t1, x, y, s, r }); op(el, 0); return el; };
  d.shake = (t0, amp) => { shakes.push({ t0, amp }); return d; };
  const conf = who => { if (!confs[who]) { confs[who] = igcConf(bg, who); bg.insertBefore(confs[who], bg.firstChild); } return confs[who]; };
  d.upd = t => {
    let i = 0; shots.forEach((s, k) => { if (t >= s.t0) i = k; });
    const sh = shots[i] || { t0: 0, spec: {} }, spec = sh.spec, t1 = shots[i + 1] ? shots[i + 1].t0 : S.D + 2;
    for (const n in sets) { const on = n === spec.set; op(sets[n].g, on ? 1 : 0); if (on) { if (sets[n].upd) sets[n].upd(t, sets[n].g); else if (sets[n].g.upd) sets[n].g.upd(t); } }
    if (spec.conf) conf(spec.conf);
    for (const w in confs) confs[w].set(w === spec.conf ? 1 : 0, t);
    let k = 1, fx = 600, fy = 375;
    if (spec.cam) { const p = clamp((t - sh.t0) / Math.max(0.1, t1 - sh.t0)); k = lerp(spec.cam[0], spec.cam[1], ease(p)); fx = spec.cam[2] || 600; fy = spec.cam[3] || 375; }
    let sx = 0, sy = 0;
    shakes.forEach(({ t0, amp }) => { const v = igcShake(t, t0, amp); sx += v[0]; sy += v[1]; });
    igcView(world, k, fx, fy, fx + sx, fy + sy);
    const placed = spec.cast || (spec.conf ? { [spec.conf]: [320, 415, 1.35] } : {});
    const speaker = scWho(S, t), pos = {};
    for (const w in placed) { const v = placed[w]; pos[w] = Array.isArray(v) ? v[0] : v.x; }
    for (const w in people) {
      const g = people[w], v = placed[w];
      if (!v) { op(g, 0); continue; }
      op(g, 1);
      const o = Array.isArray(v) ? { x: v[0], y: v[1], s: v[2] } : v;
      tr(g, o.x, o.y, o.s || 1);
      const st = Object.assign({}, o, { t, talk: scTalk(S, t, w) });
      delete st.x; delete st.y; delete st.s;
      let look = null, mood = o.mood;
      cues.forEach(c => { if (c.who === w && t >= c.t0) { if (c.k === 'mood') mood = c.v === null ? o.mood : c.v; else if (c.k === 'look') look = c.v; else Object.assign(st, c.v); } });
      if (mood) st.mood = mood; else delete st.mood;
      if (look !== null) st.look = look;
      else if (o.look === undefined) st.look = speaker && speaker !== w && pos[speaker] !== undefined ? clamp((pos[speaker] - o.x) / 260, -1, 1) * 0.9 : 0;
      g.set(st);
    }
    lowers.forEach(({ g, t0, dur }) => g.set(win(t, t0, t0 + dur, 0.3)));
    pops.forEach(({ el, t0, t1, x, y, s, r }) => { if (t < t0 - 0.02 || t > t1 + 0.3) op(el, 0); else igcOut(el, t, t0, t1, x, y, s, r); });
    return { i, spec, t0: sh.t0, t1 };
  };
  return d;
}
