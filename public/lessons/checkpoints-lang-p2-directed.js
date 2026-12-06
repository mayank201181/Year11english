/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Paper 2 Section B", "Worth 40 marks, half of OxfordAQA 9270 Paper 2, testing authentic directed writing."], ["Real-world illusion", "Writing as a genuine council or newspaper contributor, never mentioning an exam insert."], ["Section B pitfalls", "Botched sign-offs, verbatim lifting, fake statistics, and sketched columns that lose marks."], ["Five-stage persuasive arc", "A structured five-stage argument replacing shopping-list paragraphs and ending in a cyclical close."]],
      qs: [
        { q: "In OxfordAQA 9270 Paper 2, how many marks is Section B worth?", o: ["20 marks — a quarter of Paper 2", "30 marks — a third of Paper 2", "40 marks — half of Paper 2", "60 marks — three-quarters of Paper 2"], a: 2, e: "OxfordAQA 9270 Paper 2 Section B carries 40 marks, representing half of the entire Paper 2 grade." },
        { q: "A student writes 'As Source E says, tree-canopy loss reached 18%' and draws newspaper columns on their exam page. Which Section B pitfalls have they committed?", o: ["Breaking the real-world illusion, verbatim source lifting, and sketching fake layout", "Omitting Section A references, inventing fake statistics, and botching a letter sign-off", "Using shopping-list transitions, skipping a cyclical close, and overusing colons", "Re-forging sources, adopting authentic form, and using classical rhetoric"], a: 0, e: "Real readers never see an exam insert like 'Source E', copying source wording is verbatim lifting, and sketched columns earn zero marks." }
      ]
    },
    fapr: {
      title: "Form, audience & purpose",
      words: [["FAP-R", "Form, Audience, Purpose, and Register: the four parameters calibrating tone, formality, and structure."], ["Strapline", "A crisp one-sentence sub-headline below a broadsheet headline summarising the article's core tension."], ["Never two S's", "Dear Sir or Madam/Editor closes 'Yours faithfully'; a named recipient closes 'Yours sincerely'."], ["Diplomatic steel", "Challenging a policy firmly while respecting the office of governors, ministers, or editors."], ["Genre evaporation", "Opening with a token form greeting, then reverting to a detached generic essay."], ["Dual audience", "An open letter addressing one decision-maker while performing publicly to apply reputational pressure."]],
      qs: [
        { q: "What does 'genre evaporation' mean in Paper 2 Section B directed writing?", o: ["Skipping subheadings and salutations when writing a formal discursive essay", "Greeting the audience in line one, then abandoning the form for a detached essay", "Addressing one minister in an open letter while performing for public newspaper readers", "Placing a crisp one-sentence strapline directly underneath a broadsheet article headline"], a: 1, e: "Genre evaporation happens when you bolt on a greeting like 'Good morning Year 11' and then write a detached generic essay without sustaining the form." },
        { q: "You are writing a formal letter opening with 'Dear Councillor Tan,' to oppose closing Saturday library hours. Which sign-off and register approach should you use?", o: ["Close 'Yours faithfully' and use diplomatic steel to challenge the policy firmly", "Close 'Yours sincerely' and use colloquial slang to sound relatable and urgent", "Close 'Yours faithfully' and insert '[applause]' cues to heighten public pressure", "Close 'Yours sincerely' and use diplomatic steel to challenge the policy firmly"], a: 3, e: "Named recipients ('Dear Councillor Tan') take 'Yours sincerely' under the never-two-S's rule, paired with diplomatic steel in Standard English." }
      ]
    },
    sources: {
      title: "Transforming Section A sources",
      words: [["Verbatim lifting", "Copying four or more consecutive words from Section A, earning zero original style credit."], ["Harvest, Distil, Re-Forge", "Star 3–4 facts, attribute in real-world terms, and recast scale and syntax originally."], ["Human ratio", "Converting dry percentages into vivid proportions, like turning 18% into 'nearly a fifth'."], ["Hostile source", "An opposing Section A text whose figures you reframe to support your own argument."], ["Framing owns the fact", "Shaping how a neutral statistic is interpreted through your chosen vocabulary and perspective."]],
      qs: [
        { q: "Under the 'Harvest, Distil, Re-Forge' pipeline, what counts as verbatim lifting from Section A?", o: ["Copying four or more consecutive words from a Section A source", "Converting a Section A percentage into a human ratio like 'nearly a fifth'", "Attributing a Section A fact to 'municipal transport audits' instead of 'Source B'", "Reframing a hostile source's figure to support your own counter-argument"], a: 0, e: "Copying four or more consecutive words from a Section A text is verbatim lifting and receives zero credit for original style." },
        { q: "Section A Source B states: '62% of apprentices quit unpaid placements within six months.' Which sentence best applies 'Harvest, Distil, Re-Forge' for an article?", o: ["As Source B states, 62% of apprentices quit unpaid placements within six months, proving unpaid work is wrong.", "62% of apprentices quit unpaid placements within six months, and 99.9% of careers advisers cried at the news.", "When industry data show more than three in five young trainees priced out before winter, we are rationing ambition.", "Apprenticeships face serious issues, though concrete data from Section A should never be referenced in Section B."], a: 2, e: "It uses real-world attribution ('industry data'), converts 62% into a human ratio ('more than three in five'), and re-forges the syntax originally." }
      ]
    },
    rhetoric: {
      title: "Ethos, logos, pathos & rhetoric",
      words: [["ELP Triad", "Balancing Ethos (credibility), Logos (causal evidence), and Pathos (dignified concrete human detail)."], ["Hypophora", "Asking a pointed question and immediately answering it yourself to steer the audience."], ["Escalating tricolon", "Three widening clauses moving from individual to institution to principle, avoiding near-synonyms."], ["Antithesis", "Sharp, balanced syntactic contrast setting two opposing ideas side by side."], ["Chiasmus", "An AB → BA mirror inversion of grammatical phrasing for memorable aphoristic balance."], ["Litotes", "Cool, ironic understatement replacing wild hyperbole, such as calling a policy 'scarcely a triumph'."]],
      qs: [
        { q: "Which rhetorical device uses an AB → BA mirror inversion, as in 'A city that closes its libraries to save money will soon need money to save its city'?", o: ["Anaphora", "Hypophora", "Litotes", "Chiasmus"], a: 3, e: "Chiasmus uses an AB → BA mirror inversion of phrasing, whereas anaphora repeats openings, hypophora answers its own question, and litotes uses understatement." },
        { q: "A student wants to replace 'This cut is atrocious, horrific, and devastating!' with an escalating tricolon. Which revision achieves that?", o: ["This cut is terrible, dreadful, and utterly appalling for everyone involved.", "It narrows a student's curiosity, impoverishes our classrooms, and reduces education to an assembly line.", "What does this cut actually save? Barely the cost of resurfacing two car parks.", "Replacing trained counsellors with a chatbot is scarcely a triumph of pastoral care."], a: 1, e: "An escalating tricolon widens from individual ('student's curiosity') to institution ('our classrooms') to principle ('education to an assembly line'), avoiding stacked synonyms." }
      ]
    },
    arc: {
      title: "Cohesion & steelman rebuttal",
      words: [["H-C-E-R-C arc", "Five stages: Hook, Context and Thesis, Evidential Core, Preemptive Steelman Rebuttal, Cyclical Call."], ["Echo transition", "Picking up a keyword from one paragraph's close to open the next seamlessly."], ["Steelmanning", "Representing an opponent's strongest, fairest objection before dismantling it, rather than mocking a caricature."], ["Concession", "Briefly granting a valid opposing point ('Admittedly…', 'Granted…') to build ethos before pivoting."], ["End-focus weight", "Emphasis English places on the final main clause, ensuring a closing rebuttal lingers longest."], ["Cyclical callback", "Returning in the conclusion to Paragraph 1's opening motif, transformed, with zero new arguments."]],
      qs: [
        { q: "Why should a counter-argument put the concession first and the rebuttal second ('Admittedly… Yet…')?", o: ["English places end-focus weight on the final main clause, so your rebuttal lingers longest", "Putting the concession first hides the opposing viewpoint so sceptical readers miss it", "It removes the need for an evidential core in Paragraph 3 of the H-C-E-R-C arc", "It allows you to introduce a brand-new, unanalysed argument inside the conclusion"], a: 0, e: "Because English syntax places end-focus weight on the final main clause, ending on your rebuttal ensures your own argument lingers longest." },
        { q: "Paragraph 3 ends: '…repair workshops teach teenagers that broken objects warrant skill, not instant replacement.' Which Paragraph 4 opening best combines an echo transition with a steelman concession and rebuttal?", o: ["Furthermore, clueless idiots who want to cut repair workshops clearly have no idea how teenagers learn.", "In conclusion, workshops also cut landfill waste, which is a brand-new reason to keep them open.", "Admittedly, stretched treasurers may favour instant digital simulations over workshop lathes; yet that saving is a costly illusion.", "Secondly, another point in favour of repair workshops is that practical lessons engage many students."], a: 2, e: "It echoes 'instant' from Paragraph 3's ending, fairly steelmans budget pressures ('Admittedly'), and pivots ('yet') to expose a short-term illusion." }
      ]
    },
    polish: {
      title: "Syntax, tone & top-band SPaG",
      words: [["Comma splice", "Joining two complete independent clauses with a comma alone, without a conjunction or semicolon."], ["Colon (:)", "Follows a complete main clause to spotlight a reveal, explanation, verdict, or list."], ["Semicolon (;)", "Links two closely balanced independent clauses without a conjunction, ideal for sharp antithesis."], ["Formal subjunctive", "Elevated hypothetical phrasing such as 'Were the Board to curtail…' to project authoritative register."], ["Thesaurus bloat", "Cramming clunky obscure words instead of choosing one surgical verb like 'erodes' or 'contended'."], ["6–50–4 time split", "6 minutes planning, 50 minutes drafting, and 4 minutes strictly for a SPaG audit."]],
      qs: [
        { q: "What grammatical rule must be satisfied immediately before placing a colon (:) in formal directed writing?", o: ["The text before the colon must be a sentence fragment ending in a verb", "The clause before the colon must be a complete, standalone main clause", "A coordinating conjunction such as 'and' or 'but' must precede the colon", "Parenthetical em-dashes must enclose the clause immediately before the colon"], a: 1, e: "In formal prose, a colon must follow a complete, standalone main clause before spotlighting a reveal, explanation, or list." },
        { q: "Which revision best fixes the comma splice and informal contractions in 'If the school cuts music it's a mistake, students wont get creative skills' for a formal letter to governors?", o: ["If the school cuts music, it's a massive mistake, and students won't gain creative skills.", "Were the Board to curtail music provision: pupils would lose vital creative skills.", "The Board must not cut music; because pupils will not develop creative skills.", "Were the Board to curtail music provision, the damage would be clear: pupils would lose vital creative skills."], a: 3, e: "It removes the comma splice and informal contractions, uses the formal subjunctive ('Were the Board to curtail'), and places a complete main clause before the colon." }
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
