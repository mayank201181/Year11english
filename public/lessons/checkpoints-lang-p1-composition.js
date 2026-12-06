/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Paper 1B mark split", "One composition in about 60 minutes worth 40 marks: 30 content/organisation, 10 SPaG."], ["SPaG", "Spelling, punctuation, and grammar, worth 10 of the 40 Section B marks."], ["Prompt genres", "One extended composition chosen from descriptive, narrative, or discursive prompts."], ["Thesaurus stuffing", "Forcing obscure fancy words like 'lugubrious, cerulean precipitation' instead of deliberate craft."]],
      qs: [
        { q: "In OxfordAQA 9270 Paper 1 Section B, how are the exam time and 40 marks allocated?", o: ["One composition in about 60 minutes: 30 marks for content/organisation and 10 for SPaG", "Two compositions in 60 minutes: 20 marks each, with SPaG not separately assessed", "One composition in 45 minutes: 20 marks for content/organisation and 20 for SPaG", "One composition in 90 minutes: 35 marks for content/organisation and 5 for SPaG"], a: 0, e: "Paper 1 Section B gives about 60 minutes for one 40-mark composition: 30 marks for content and organisation plus 10 marks (one quarter) for SPaG." },
        { q: "A student writing a descriptive mock about a railway station opens with 'very cold, empty, and scary', then adds a sudden mugging, a helicopter crash, 'it was all a dream', and 'lugubrious, cerulean precipitation'. Which diagnosis best explains why this misses Grade 9?", o: ["It needs even more dramatic plot twists to fill the 60-minute writing window", "It commits telling not showing, an action hijack, a cliché ending, and thesaurus stuffing instead of deliberate craft", "It focuses too closely on descriptive mood rather than writing a discursive essay", "It spends too many marks on punctuation and grammar instead of inventing action"], a: 1, e: "Ms Chen and Subtext diagnose telling not showing, action hijacks, 'it was all a dream' clichés, and thesaurus stuffing as traps that lose out to deliberate craft." }
      ]
    },
    sensory: {
      title: "Sensory zoom & show-don't-tell",
      words: [["Show-don't-tell", "Evoking emotion via concrete sensory evidence instead of abstract feeling labels like 'scary'."], ["ZOOM-5", "Five-lens descriptive plan: Wide Sky, Mid-Ground, Micro-Object, Non-Visual Senses, and altered Sky Return."], ["Pathetic fallacy", "Projecting human mood or emotion onto the weather, sky, or atmosphere."], ["Extended metaphor", "One sustained central comparison developed across a paragraph rather than clashing similes."], ["Non-visual senses", "Auditory (sound), olfactory (smell), tactile (touch), and gustatory (taste) sensory imagery."], ["Compound modifiers", "Fresh hyphenated two-word adjectives like 'rain-varnished', 'salt-stiffened', or 'neon-bruised' for lexical originality."]],
      qs: [
        { q: "In the ZOOM-5 descriptive camera plan, what are the five stages in exact order?", o: ["Micro-Object, Action Twist, Dialogue, Flashback, and Cliffhanger", "Wide Sky, Plot Climax, Olfactory Shift, Character Speech, and Moral Conclusion", "Wide Sky (pathetic fallacy), Mid-Ground (extended metaphor), Micro-Object Close-Up, Non-Visual Senses, and altered Sky Return", "Hook Thesis, Mid-Ground, Concession Pivot, Micro-Object, and Synthesised Ending"], a: 2, e: "ZOOM-5 moves from Wide Sky (pathetic fallacy) to Mid-Ground (extended metaphor), Micro-Object Close-Up, Non-Visual Senses, and a Sky Return with altered light." },
        { q: "Which rewrite best upgrades 'I sat in the waiting room feeling very anxious while rain fell outside' using show-don't-tell, pathetic fallacy, and non-visual senses?", o: ["I felt terrified as pitch black clouds made my heart pound like a drum in the rain.", "Suddenly a masked stranger burst into the quiet-as-a-mouse waiting room and stole the travel magazine.", "The waiting room was cold as ice, very scary, and completely empty while wet rain fell outside.", "A neurotic drizzle drummed irregular Morse code against the sill; sharp clove-oil antiseptic hung in the air as my thumb worried a dog-eared magazine corner."], a: 3, e: "It projects anxiety onto weather ('neurotic drizzle'), layers auditory and olfactory detail ('drummed', 'clove-oil antiseptic'), and shows tension via a micro-object without emotion labels or clichés." }
      ]
    },
    narrative: {
      title: "Cyclical framing & tight narratives",
      words: [["Rule of One", "1 protagonist, max 2 characters, 1 tension, at most 15 real-time minutes (500–650 words)."], ["ARC-4", "Narrative blueprint: in medias res and motif, brief analepsis, quiet epiphany, transformed cyclical ending."], ["In medias res", "Opening straight inside an active physical moment, cutting slow morning-routine preamble."], ["Motif", "A concrete symbolic object recurring through the story to track emotional change."], ["Analepsis", "One brief flashback explaining emotional stakes, signalled cleanly with past perfect tense."], ["Action-as-subtext", "Conveying feeling via a physical gesture instead of explicit speeches like 'I forgive you'."]],
      qs: [
        { q: "Which grammatical tense should cleanly signal entry into a brief analepsis (flashback) inside a past-tense narrative?", o: ["Present simple tense throughout so the memory feels faster", "Past perfect tense (e.g. 'Three winters earlier, he had promised…')", "Future tense to foreshadow how the story's ending will resolve", "Imperative mood commanding the reader to picture an earlier winter"], a: 1, e: "Signalling analepsis with past perfect ('Three winters earlier, he had promised…') keeps tense control clear before returning smoothly to past simple." },
        { q: "A story about a difficult apology opens at a kitchen sink steaming the 'hairline glue-scar' on a blue porcelain cup. Which closing best achieves a transformed cyclical ending with action-as-subtext?", o: ["Setting the warm blue cup between us — glue-scar turned outward in the morning light — I poured the tea and waited for her to sit.", "Suddenly I woke up in bed and realised the cracked cup and quarrel had all been a dream.", "I handed her a spare mug and gave a long speech declaring, 'I forgive you for everything.'", "Five years later, after surviving a helicopter crash in Cairo, I finally bought a replacement cup."], a: 0, e: "Revisiting the blue porcelain cup with its glue-scar turned outward transforms the opening motif and shows reconciliation via physical action-as-subtext rather than corny speech." }
      ]
    },
    rhythm: {
      title: "Sentence rhythm & punctuation",
      words: [["Comma splice", "Illegally joining two complete independent clauses with only a bare comma."], ["Punctuation Quartet", "Four craft marks: colon (:), semicolon (;), em-dash (—), and restrained ellipsis (…)."], ["Colon & semicolon rules", "Colon needs a complete left clause; clause-linking semicolons require complete clauses on both sides."], ["3-Speed Cadence", "Fronted opener, then a 28–38 word periodic/cumulative wave, followed by a 2–6 word drop."], ["Tricolon", "A rhythmic three-part list or phrase sequence (e.g. 'dry, hollow, accusing')."], ["Polysyndeton", "Deliberate repetition of conjunctions to build momentum inside an expansive sentence wave."]],
      qs: [
        { q: "What are Hinge's two iron grammatical rules for colons and clause-linking semicolons in prose?", o: ["Colons replace commas after any verb, and semicolons join fragments to full sentences", "Colons should be paired with '!!' for drama, and semicolons must always come before 'and'", "Colons only introduce dialogue, and semicolons may be used at most once per essay", "A colon's left side must be a complete clause, and both sides of a clause-linking semicolon must stand alone"], a: 3, e: "In prose, the words before a colon must form a complete clause, and both sides of a clause-linking semicolon must stand alone as complete independent clauses." },
        { q: "Which revision accurately fixes the comma splice in 'Rain lashed the glass, the candle flickered' while following the Punctuation Quartet rules?", o: ["The things I noticed were: rain lashed the glass, the candle flickered.", "Rain lashed the glass, the candle flickered — BOOM!!", "Rain lashed the glass; the candle flickered.", "Rain lashed the glass, while; the candle flickered."], a: 2, e: "Both sides are complete independent clauses, so replacing the bare comma with a semicolon cures the comma splice accurately without breaking colon or register rules." }
      ]
    },
    discursive: {
      title: "Discursive balance & steelmanning",
      words: [["Steelmanning", "Building the strongest, fairest opposing argument before refuting it (opposite of a weak strawman)."], ["Modal nuance", "Qualifying claims using 'risks', 'may', 'tends to', or 'seldom' instead of sweeping extremes."], ["THESIS-5", "Five-paragraph discursive plan: Hook/Thesis, Social Angle, Values Angle, Concession Pivot, and Measured Synthesis."], ["Concession & rebuttal", "Granting a valid counter-point ('Admittedly…') before pivoting ('Nevertheless…') to its deeper flaw."], ["Hypophora", "Posing a sharp framing question and immediately answering it with authority."], ["Antithesis", "Balanced parallel contrast (e.g. 'We have multiplied credentials; we have rationed wisdom.')."]],
      qs: [
        { q: "What does 'steelmanning' mean in a Grade-9 discursive essay?", o: ["Presenting the strongest, fairest version of the opposing viewpoint before refuting or qualifying it", "Mocking a weak, exaggerated caricature of the opposing side to make your view look obvious", "Inventing dramatic survey percentages from famous universities to prove your opinion", "Ignoring every counter-argument so your essay remains 100% one-sided"], a: 0, e: "Steelmanning builds the strongest, fairest version of the opposing viewpoint (the opposite of mocking a weak strawman), demonstrating mature discursive balance." },
        { q: "For the prompt 'Competitive school examinations do more harm than good. Discuss.', which sentence best models steelmanning, modal nuance, and a concession-and-rebuttal pivot?", o: ["In this essay I am going to discuss both sides of competitive school examinations and give my opinion.", "I completely agree 100%!! Everyone who sits exams hates learning and 99.8% of Oxford doctors say exams are evil.", "Some silly people defend exams, which is obviously foolish because tests ruin every single student's life.", "Admittedly, anonymised terminal examinations remain a fair shield against patronage; nevertheless, obsessive mark-scheme drilling risks replacing curiosity rather than measuring it."], a: 3, e: "It concedes the strongest genuine merit ('Admittedly'), pivots cleanly ('nevertheless'), uses modal nuance ('risks'), and avoids throat-clearing, rants, and fabricated statistics." }
      ]
    },
    polish: {
      title: "Precision register & PACE audit",
      words: [["Purple prose & malapropism", "Overstuffed fancy adjectives and misused obscure words (e.g. 'plethora-like') that obscure meaning."], ["Muscular verbs", "Exact dynamic verbs (e.g. 'trudged', 'scrutinised', 'eroded') that outperform weak verb-plus-adverb stacks."], ["TiPToP", "Start a new paragraph when Time, Place, Topic, or Person (speaker) shifts."], ["PACE audit", "Final 5-minute SPaG check: Punctuation, Agreement/tense, Confusables, and Echoes/'very' cuts."], ["its vs it's", "'its' (no apostrophe) shows possession; 'it's' always contracts 'it is' or 'it has'."], ["affect vs effect", "Standard usage: 'affect' is the verb (influence), while 'effect' is the noun (result)."]],
      qs: [
        { q: "What does the PACE acronym stand for in the final 5-minute SPaG proofreading audit?", o: ["Plot, Adjectives, Climax, and Exclamation marks", "Paragraphs, Alliteration, Contractions, and Ellipses", "Punctuation (splices, its/it's), Agreement & tense, Confusables (affect/effect), and Echoes/'very' cuts", "Planning, Action hijacks, Characters, and Extended metaphors"], a: 2, e: "PACE stands for Punctuation & splices, Agreement & tense drift, Confusable spellings/homophones, and Echoes & 'very/really' cuts." },
        { q: "Which revision fixes ALL four PACE errors in: 'The storm severely effected the harbour, waves crashed over it's stone wall and pushes fishing boats onto the shingle.'?", o: ["The storm severely effected the harbour; waves crashed over its stone wall and hurled fishing boats onto the shingle.", "The storm severely affected the harbour; waves crashed over its stone wall and hurled fishing boats onto the shingle.", "The storm severely affected the harbour, waves crashed over its stone wall and hurled fishing boats onto the shingle.", "The storm severely affected the harbour; waves crashed over it's stone wall and pushes fishing boats onto the shingle."], a: 1, e: "It fixes the confusable verb ('affected'), cures the comma splice with a semicolon, uses possessive 'its' without an apostrophe, and corrects tense drift ('hurled')." }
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
