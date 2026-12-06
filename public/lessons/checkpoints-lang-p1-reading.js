/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["OxfordAQA Paper 1A", "One unseen literary non-fiction text split into numbered sections, worth 40 marks."], ["Cliché filler", "Empty stock phrases like 'paints a vivid picture' that earn zero marks."], ["Feature-spotting", "Naming techniques or features without decoding meaning or connotations; capped at Band 2."], ["Block quotation", "Overlong copied sentences (like 25 words) that waste time instead of micro-quotes."]],
      qs: [
        { q: "What is the format and mark total of OxfordAQA 9270 Paper 1 Section A?", o: ["Two comparative Victorian fiction extracts worth 50 marks", "One unseen literary non-fiction text in numbered sections worth 40 marks", "One studied anthology memoir and one unseen poem worth 40 marks", "Three short journalism articles without section numbers worth 30 marks"], a: 1, e: "OxfordAQA Paper 1A tests a single unseen literary non-fiction text divided into numbered sections for 40 marks." },
        { q: "A student copies a 25-word sentence and writes: 'This metaphor paints a vivid picture and makes the reader want to read on.' Why is this capped at Band 2?", o: ["Because metaphors should only be analysed in poetry, not literary non-fiction", "Because it focuses too heavily on syntax and narrative camera work", "Because it relies on an overlong block quote, empty clichés, and naming a feature without decoding meaning", "Because it should paraphrase the quotation in synonyms before naming any technique"], a: 2, e: "Copying block quotes, using cliché filler, and naming features without decoding meaning keeps analysis above the waterline in Band 2." }
      ]
    },
    inference: {
      title: "Explicit retrieval vs implicit inference",
      words: [["Section boxing", "Drawing a box around named lines first; outside evidence scores zero marks."], ["Explicit retrieval", "Stating surface facts directly given in the designated lines of the text."], ["Implicit inference", "Deducing unstated feelings, traits, or motives from clues below the surface."], ["Paraphrasing", "Repeating literal surface meaning in synonyms without uncovering subtext; earns zero inference credit."], ["Micro-quotes", "Short 2–5 word quotations embedded smoothly into your own analytical sentence."]],
      qs: [
        { q: "What happens if a candidate quotes accurate evidence from outside the section or line range named in a Paper 1A question?", o: ["It scores zero marks, which is why you must box the named lines first", "It earns half marks if the quotation is shortened to 2–5 words", "It still receives full credit if it supports an implicit inference", "It is rewarded as holistic whole-text knowledge in Band 4"], a: 0, e: "Ms Chen's rule zero is to box the exact section or lines named because evidence pulled from outside scores zero marks." },
        { q: "In a memoir, a father hides 'chipped mugs' behind flour tins and speaks 'half an octave higher' for his London aunt. Which response shows Grade-9 implicit inference rather than Band-2 paraphrasing?", o: ["He puts away broken cups behind flour tins and talks in a higher voice than usual.", "He tidies the kitchen mugs because his aunt visits from London and he wants clean cups.", "The writer uses domestic objects and speech to paint a vivid picture of a family visit.", "Concealing 'chipped mugs' and speaking 'half an octave higher' expose social insecurity and anxious performance."], a: 3, e: "Surface paraphrases and cliché filler stay in Band 2, whereas embedding 'chipped mugs' and 'half an octave higher' deduces unstated social insecurity and anxious performance." }
      ]
    },
    lexical: {
      title: "Lexical choice, semantic fields & imagery",
      words: [["Semantic field", "A cluster of words from one shared domain sustaining an underlying framing."], ["MICRO-3", "Embed a 2–5 word quote, isolate one word plus class, unpack two connotations."], ["Personification", "Giving human agency or intent to an inanimate object or force."], ["Pathetic fallacy", "Projecting human emotion onto weather or nature to mirror a scene's mood."], ["Context-dependent sibilance", "Repeated s-sounds whose effect follows meaning: menacing hiss in danger, not always calming."]],
      qs: [
        { q: "In the MICRO-3 method for lexical zoom, what are the three steps from Ring 1 to Bullseye?", o: ["Copy a full sentence, paraphrase it in synonyms, and name three language devices", "Spot a semantic field, count the syllables, and explain how it hooks the reader", "Embed a 2–5 word micro-quote, isolate one load-bearing word plus word class, and unpack two connotations", "Define the literal meaning, check the section number, and label the tone positive or negative"], a: 2, e: "MICRO-3 moves from an embedded 2–5 word micro-quote to one isolated word and its word class, then two distinct connotations." },
        { q: "A desert expedition extract calls the noon salt-flat an 'operating theatre' where 'heat-scalpels' peel skin and the horizon 'flatlined'. Which comment achieves Grade-9 lexical analysis?", o: ["The clinical surgery semantic field casts the desert as sterile and invasive, with 'flatlined' fusing emptiness with cardiac arrest.", "The writer uses pathetic fallacy to show the desert weather feels lonely and depressed.", "The sibilance in 'heat-scalpels' automatically creates a calm, peaceful atmosphere across the empty salt-flat.", "The metaphor 'operating theatre' paints a vivid picture showing that the desert is really hot and dangerous."], a: 0, e: "Naming the clinical surgery semantic field and zooming onto 'flatlined' unpacks precise connotations instead of cliché or mislabelled techniques." }
      ]
    },
    syntax: {
      title: "Sentence forms, syntax & punctuation",
      words: [["Minor sentence (fragment)", "Incomplete sentence lacking a finite main verb, arresting pace to isolate stark shock."], ["Periodic vs cumulative", "Periodic delays the main clause for suspense; cumulative opens with it, piling detail."], ["Juxtaposition of length", "Contrasting a sprawling multi-clause wave with a sudden short sentence to jolt rhythm."], ["Polysyndeton", "Repeating conjunctions ('and… and…') so physical effort or burdens feel relentless and endless."], ["Asyndeton", "Omitting conjunctions with commas alone ('darted, ducked, vanished') to accelerate pace."], ["Punctuation hinges", "Colon unveils a reveal; semicolon balances linked clauses; parenthetical dashes insert an aside."]],
      qs: [
        { q: "What is the key structural difference between a periodic sentence and a cumulative sentence?", o: ["A periodic sentence uses semicolons, whereas a cumulative sentence uses only commas", "A periodic sentence omits all finite verbs, whereas a cumulative sentence repeats conjunctions", "A periodic sentence opens with the main clause, whereas a cumulative sentence hides it until the end", "A periodic sentence withholds its main clause until the end for suspense, whereas a cumulative sentence states it first and piles on trailing detail"], a: 3, e: "Periodic sentences delay the main clause to build suspense, while cumulative sentences open with it and pile on trailing detail for sensory overload." },
        { q: "Read: 'We hauled the sledge over ridges of blue ice and over rubble-fields of shattered shale and through slush that sucked at our gaiters until every tendon burned: ahead lay only another identical ridge.' Which two craft choices work together here?", o: ["Asyndeton creates breathless speed, while the colon balances two cheerful independent clauses.", "Polysyndeton stretches out relentless exhaustion, while the colon acts as a hinge unveiling bleak anti-climax.", "Parenthetical dashes insert a candid aside, while a minor fragment ends the sentence abruptly.", "A short sentence creates generic dramatic impact, while a semicolon separates unrelated events."], a: 1, e: "Repeated 'and's create polysyndeton that makes exhaustion feel endless, while the colon hinges onto the futile reveal of another identical ridge." }
      ]
    },
    structure: {
      title: "Structural shifts & narrative focus",
      words: [["Panoramic-to-micro zoom", "Narrowing narrative focus from a wide scene onto one telling detail or object."], ["Analepsis", "Structural flashback breaking chronology backward into past memory to supply backstory or contrast."], ["Transformed cyclical frame", "Ending echoes an opening motif or setting but with altered emotional meaning."], ["External-to-internal shift", "Pivoting from outward physical chaos or action into private memory, reflection, or grief."], ["One-sentence paragraph", "A single isolated line acting as a structural fulcrum between two contrasting sections."], ["Bathos", "An abrupt drop from elevated heroic grandeur to mundane or comic anti-climax."]],
      qs: [
        { q: "In structural analysis, what are 'analepsis' and 'bathos'?", o: ["Analepsis is a flash-forward to the ending; bathos is projecting human feelings onto weather", "Analepsis is a flashback into past memory; bathos is an abrupt drop from heroic grandeur to comic anti-climax", "Analepsis is repeating conjunctions for speed; bathos is echoing Section 1 at the close", "Analepsis is zooming onto one object; bathos is isolating a single line in its own paragraph"], a: 1, e: "Analepsis breaks chronology backward into flashback, while bathos abruptly drops from elevated grandeur to comic or mundane anti-climax." },
        { q: "In the coastal lighthouse memoir, Section 1 shows sunlit tourists and Section 2 zooms onto a 'rusted padlock'. Which response makes a genuine structural point rather than a language point?", o: ["The adjective 'rusted' has connotations of decay, age, and metallic corrosion.", "The plosive 'p' in 'padlock' creates a harsh sound that makes the reader want to read on.", "'Rusted padlock' is a metaphor for the tourists' closed minds and paints a vivid picture.", "Positioning the close-up on the 'rusted padlock' directly after sunlit tourists pivots the mood from holiday postcard to forbidden neglect."], a: 3, e: "Structure asks 'Why this detail here?': placing the padlock straight after sunlit tourists pivots the mood, whereas word connotations are language." }
      ]
    },
    viewpoint: {
      title: "Writer's perspective, tone & PETAL",
      words: [["Sardonic / self-deprecating tone", "Using wry irony and mocking one's own failure to invite comic reader alignment."], ["Ambivalence", "Holding two simultaneous, conflicting attitudes, such as visceral vulnerability alongside reverent awe."], ["PETAL", "Point, micro-Evidence, Technique, Analytical zoom (two connotations), Link to reader alignment."], ["Whole-text coverage", "Sampling Opening, Middle Pivot, and Ending rather than clustering quotes in Section 1."], ["Time-per-mark rule", "Spend 10 minutes actively annotating sections, then about 1.25 minutes writing per mark."]],
      qs: [
        { q: "What do the letters in PETAL stand for in a Grade-9 whole-text evaluation paragraph?", o: ["Paraphrase, Example, Theme, Adjective, Length", "Plot, Extract, Tone, Alliteration, Line", "Point, Evidence (micro-quote), Technique, Analytical zoom, Link to reader alignment", "Perspective, Effect, Timing, Analepsis, Literal meaning"], a: 2, e: "PETAL weaves a nuanced Point, 2–5 word micro-Evidence, lexical/structural Technique, two-connotation Analytical zoom, and a Link to reader alignment." },
        { q: "In the Scottish camping travelogue, the narrator kneels in peat-soup with six surplus aluminium poles and 'admired the copywriter's boundless gift for fiction'. Which evaluation best avoids tonal misreading?", o: ["The tone is wry, sardonic, and self-deprecating, using irony to invite readers to laugh with the writer's comic humbling.", "The tone is angry and depressed, showing the writer genuinely believes the copywriter is an inspirational novelist.", "The tone stays purely positive throughout, so the candidate should cluster all quotations in Section 1.", "The tone is flatly sad and tragic, proving the writer feels traumatic hatred toward camping."], a: 0, e: "Taking ironic travel writing literally misreads the extract; recognising wry, self-deprecating humour captures how the writer invites comic alignment." }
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
