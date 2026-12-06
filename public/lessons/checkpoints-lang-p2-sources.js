/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["OxfordAQA 9270 Paper 2A", "40 marks across 5–6 linked texts in ~60 minutes (~1.5 min per mark)."], ["Siloed summary", "Writing parallel monologues on separate texts instead of locking writers into conversation."], ["Vested interest", "A writer's personal, professional, or financial stake shaping their viewpoint and craft."], ["Empty reader clichés", "Generic effect phrases like 'paints a vivid picture' instead of naming precise connotations."]],
      qs: [
        { q: "How many marks, texts, and minutes make up OxfordAQA 9270 Paper 2 Section A?", o: ["20 marks across 2 unseen extracts in 45 minutes (~2.25 min per mark)", "40 marks across 5–6 linked texts in ~60 minutes (~1.5 min per mark)", "50 marks across 3 linked texts in 75 minutes (~1.5 min per mark)", "40 marks on a single literary non-fiction extract in 60 minutes"], a: 1, e: "OxfordAQA 9270 Paper 2A awards 40 marks across 5–6 linked texts in ~60 minutes (~1.5 min per mark)." },
        { q: "A Paper 2A question specifies Source A and Source C. Which approach avoids every mistake Ms Chen flags in the cold open?", o: ["Locking Source A and Source C into conversation around shared tensions, vested interests, and craft", "Summarising Source A fully, then Source C fully, and adding a supporting quote from Source E", "Labelling both Source A and Source C as having a negative viewpoint that paints a vivid picture", "Writing parallel monologues on all five texts in the pack to show thorough reading"], a: 0, e: "Grade-9 Paper 2A answers avoid siloed summary, flat labels, clichés, and unasked sources by linking only the named writers around shared tensions and vested interests." }
      ]
    },
    gapr: {
      title: "Decoding the stimulus pack (GAP-R)",
      words: [["Contextual header", "Italicised blurb above each extract revealing genre, role, audience, era, and agenda."], ["GAP-R triage", "4-minute scan (~45 s each): Genre, Audience, Purpose, Register, and Era."], ["Ethos, pathos, logos", "Rhetorical appeals to writer credibility (ethos), emotion (pathos), and logic or data (logos)."], ["Antithesis", "Balanced parallel contrast placing opposing ideas together ('not merely X; it is Y')."], ["Selection, framing, and scale", "Editorial choices letting tables or infographics manufacture slant with zero emotive adjectives."], ["Source cross-contamination", "Quoting an unasked source letter for zero marks; prevent by boxing stem letters."]],
      qs: [
        { q: "What does GAP-R stand for in the 4-minute stimulus pack triage?", o: ["Grammar, Analysis, Perspective, and Rhetoric", "Genre, Argument, Proof, and Repetition", "Genre, Audience, Purpose, and Register & Era", "Goals, Attitude, Pathos, and Reader response"], a: 2, e: "GAP-R triage tags Genre, Audience, Purpose (with vested interest), and Register & Era in ~4 minutes (~45 s per text)." },
        { q: "A transport security summary ('Nocturnal Disorder Metrics', 2023) presents tables showing percentage rises in incidents with zero emotive adjectives. Applying GAP-R triage, how should you analyse it?", o: ["Treat it as 100% neutral truth because it contains zero emotive adjectives", "Predict personal anecdotes, community ethos, and warm inclusive 'we' pronouns", "Ignore it when comparing sources because tables do not count as rhetorical choices", "Analyse how selection, framing, and scale manufacture alarm through institutional logos"], a: 3, e: "Statistical tables are never 100% neutral: selection, framing, and scale (such as percentage rises) manufacture alarm via institutional logos." }
      ]
    },
    synthesis: {
      title: "Synthesising implicit links",
      words: [["Conceptual synthesis", "Fusing texts on one conceptual axis via grouped implicit inferences and micro-quotes."], ["Siloed listing", "Bottom-band surface summary listing texts separately with zero conceptual bridge between them."], ["Micro-quotations", "Short 2–5 word phrases embedded smoothly into your own analytical syntax."], ["BRIDGE method", "Bucket concept, Retrieve micro-quotes, Infer subtext, Distinguish nuance, Glue hinges, Exclude unasked sources."], ["Convergent diagnosis, divergent priority", "Both texts identify the same problem yet split over causes, solutions, or priorities."], ["Paternalistic", "Authoritative, top-down control managing people 'for their own good', common in archival texts."]],
      qs: [
        { q: "On a Paper 2A synthesis question ('What do we learn…'), what does the mark scheme primarily reward?", o: ["Grouped implicit inferences across sources supported by 2–5 word micro-quotes", "Heavy analysis of language techniques and syntax in one source at a time", "Copying whole 15–20 word sentences sequentially from Source A then Source B", "Listing explicit surface facts about each text in separate paragraphs"], a: 0, e: "Synthesis ('What do we learn…') rewards grouped implicit inferences and 2–5 word micro-quotes; reserve heavy method analysis for 'how' stems." },
        { q: "Source B (1885) claims parks 'instil orderly Sabbath conduct' in tenement labourers, while Source E (2024) links parks to a '22% drop in salivary cortisol' and 'neighbourhood trust'. Which sentence achieves Grade-9 synthesis?", o: ["Source B talks about gravel walks and Sabbath conduct. Source E talks about cortisol and trust.", "Both texts treat parks as public health, yet Source B is paternalistic while Source E stresses physiology and community trust.", "Source B and Source E completely disagree because 1885 municipal reports denied that parks improved city life.", "Source B uses figurative metaphors about labourers, whereas Source E relies purely on objective facts with no agenda."], a: 1, e: "Grade-9 synthesis unites both texts on a shared concept (public health) while distinguishing nuance: paternalistic top-down control versus clinical physiology and community trust." }
      ]
    },
    viewpoints: {
      title: "Viewpoints & tonal shifts",
      words: [["Sardonic", "Grimly mocking, dryly cynical, or disdainfully humorous, sharper than light playfulness."], ["Ambivalent", "Pulled simultaneously in two conflicting emotional directions, unlike indifferent (not caring)."], ["ROLE-STAKE-ERA", "Positionality check explaining viewpoint splits via writer's role, stake, and era."], ["Tonal pivot", "Internal shift in attitude across a text, e.g. wry scepticism to reluctant awe."], ["Bathos", "Abrupt comic drop from serious danger or grandeur to trivial everyday detail."], ["Irony", "Literal praise masking contempt; never read 'a modest four-hour delay' at face value."]],
      qs: [
        { q: "How does an 'ambivalent' attitude differ from an 'indifferent' one?", o: ["Ambivalent means furious and scathing, while indifferent means mildly annoyed", "Ambivalent means neutral and forensic, while indifferent means openly biased", "Ambivalent means pulled in two conflicting emotional directions, while indifferent means not caring", "Ambivalent means mournful and elegiac, while indifferent means grimly mocking"], a: 2, e: "Ambivalent means torn simultaneously between conflicting feelings (such as awe and unease), whereas indifferent means not caring at all." },
        { q: "A rescue coordinator mocks reckless hikers as amateurs armed with 'a titanium flask and an influencer tripod'. Which method and tone pairing best describes this?", o: ["Elegiac nostalgia paired with a reverent, humble tone", "Neutral pragmatism paired with an indifferent, balanced viewpoint", "Ambivalent praise admiring the hikers' modern mountain equipment", "Bathos paired with a scathing, sardonic tone"], a: 3, e: "Dropping abruptly from serious mountain rescue danger to 'an influencer tripod' is bathos, conveying a scathing, sardonic tone." }
      ]
    },
    methods: {
      title: "Comparing rhetorical methods",
      words: [["Litotes", "Ironic understatement negating its contrary ('scarcely a triumph'), letting readers supply outrage."], ["Hypophora", "Posing a question and immediately answering it to control the logical argument."], ["Anaphora", "Repeating opening words across successive clauses to build rhythmic persuasive momentum."], ["Agentless passive", "Passive voice ('errors were incurred') deflecting blame, unlike active verbs assigning culpability."], ["Hyperbole", "Deliberate exaggeration (e.g. 'sweltering cattle-trucks of misery') to ignite visceral outrage."], ["False symmetry", "Forced fake contrast ('Source A uses adjectives whereas Source B uses verbs')."]],
      qs: [
        { q: "Which rhetorical device consists of posing a question and immediately answering it yourself to control the logic?", o: ["Anaphora", "Hypophora", "Litotes", "Hyperbole"], a: 1, e: "Hypophora poses a question and immediately answers it to anticipate reader scepticism and steer the logical argument." },
        { q: "Source B writes 'One can scarcely call standing wedged beneath a dripping air-vent… a triumph', while Source D says rush hour 'traps' commuters in 'sweltering cattle-trucks of misery'. Which comparison avoids false symmetry and accurately contrasts their methods?", o: ["Source B uses nouns whereas Source D uses verbs, which makes the reader want to read on", "Source B uses emotive hyperbole and pathos, whereas Source D uses detached quantitative logos", "Source B uses litotes and formal 'One' so readers supply outrage, whereas Source D uses hyperbole and zoomorphic metaphor", "Source B uses agentless passive voice to praise trains, whereas Source D uses anaphora to celebrate commuters"], a: 2, e: "Source B uses ironic understatement (litotes: 'scarcely call… a triumph') and formal 'One', contrasting with Source D's hyperbole and zoomorphic metaphor ('sweltering cattle-trucks')." }
      ]
    },
    weave: {
      title: "Woven Grade-9 paragraphs (WEAVE)",
      words: [["WEAVE paragraph", "Woven Thesis, Evidence Zoom 1, Analytical Hinge, Viewpoint Zoom 2, Evaluative 'Why' Clincher."], ["90-second T-grid", "Quick planning table mapping concepts and paired quotes before writing 3 WEAVE paragraphs."], ["Analytical hinge", "Calibrated connector carrying judgement, replacing 'However' or 'Similarly' (e.g. 'Diametrically opposed')."], ["Evaluative 'Why' clincher", "Closing line linking both sources' divergent choices back to role, audience, or purpose."], ["Personification", "Giving non-human things human traits or aggression, e.g. 'The Atlantic's iron fist'."], ["Paper 2A clock", "60 minutes total (~1.5 min/mark), saving 3 minutes to verify source letters."]],
      qs: [
        { q: "What do the five letters of a Grade-9 WEAVE comparative paragraph stand for?", o: ["Woven Thesis, Evidence Zoom (Text 1), Analytical Hinge, Viewpoint Zoom (Text 2), Evaluative 'Why' Clincher", "Writer's Name, Example Quote, Adjective Zoom, Verb Zoom, Ending Summary", "Whole-text Summary, Evidence List, Attitude Label, Voice Comment, Exam Check", "Woven Thesis, Emotive Quote, Antithesis, Visual Detail, Extra Source"], a: 0, e: "WEAVE stands for Woven Thesis, Evidence Zoom (Text 1), Analytical Hinge, Viewpoint Zoom (Text 2), and Evaluative 'Why' Clincher." },
        { q: "In the lighthouse pack, Source A's memoirist describes the sea's 'iron fist' and a sacred 'vigil', while Source D's brochure cites 'human fatigue errors' and 'slashing… 68%'. Which closing sentence best serves as an evaluative 'Why' clincher?", o: ["In conclusion, Source A uses good metaphors while Source D uses numbers to show lighthouses.", "However, Source D is more modern than Source A and makes the reader want to read on.", "Similarly, both writers share nostalgic pride in keeping manned lighthouses open at all costs.", "Ultimately, Source A's memoirist defends nostalgic duty, whereas Source D's brochure pitches ruthless cost-cutting to port budgets."], a: 3, e: "An evaluative 'Why' clincher keeps both sources in the closing line and links their contrasting choices to purpose (memoir pride versus a commercial budget pitch)." }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
