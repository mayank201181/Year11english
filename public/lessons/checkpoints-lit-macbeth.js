/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["AO1", "Assured critical argument supported by apt textual references."], ["AO2", "Analysis of Shakespeare's language, form and dramatic structure."], ["AO4", "1606 Jacobean context integrated into analysis, never bolted on."], ["Regicide", "Murdering an anointed king, which shatters cosmic order."], ["Open-book", "Allows a clean copy of the play, not four-line quote dumps."]],
      qs: [
        { q: "Which three assessment objectives are assessed in the Edexcel 4ET1 Paper 2 Section B Macbeth essay?", o: ["AO1 (plot summary), AO2 (biographical dates) and AO3 (spelling and punctuation)", "AO1 (argument), AO2 (language, form and structure) and AO4 (1606 Jacobean context)", "AO2 (language only), AO3 (comparison with another play) and AO4 (modern staging)", "AO1 (memorised four-line quotes), AO3 (creative writing) and AO4 (plot chronology)"], a: 1, e: "Paper 2 Section B assesses AO1 critical argument, AO2 language, form and structure, and AO4 1606 Jacobean context." },
        { q: "A student writes a standalone history paragraph on King James, copies four lines from Act 1, and writes 'alliteration makes it flow'. Which revision follows Ms Chen, Subtext and Lens's advice?", o: ["Add an even longer quotation to prove you used the clean open-book copy thoroughly.", "Keep the separate history paragraph and add that the Witches control Macbeth like a puppet.", "Replace the cliché and bolt-on history by weaving Jacobean context into tight analysis of short quotes.", "Remove all references to 1606 context so the essay focuses exclusively on plot events."], a: 2, e: "Top essays avoid clichés, quote dumps and bolt-on history by integrating AO4 context into focused AO2 analysis." }
      ]
    },
    jacobean: {
      title: "Jacobean context, metre & equivocation",
      words: [["Blank verse", "Unrhymed iambic pentameter (five rising da-DUM beats) of noble order."], ["Trochaic tetrameter", "Four falling DUM-da beats, often catalectic, setting the Witches apart."], ["Chiasmus", "Mirror reversal of words, as in 'Fair is foul, and foul is fair'."], ["Divine Right of Kings", "Jacobean belief that an anointed king is God's earthly representative."], ["Great Chain of Being", "Jacobean cosmic hierarchy overturned when regicide unleashes unnatural chaos."], ["Equivocation", "Deceptive half-truths concealing treason, echoed in Father Garnet's 1606 trial."]],
      qs: [
        { q: "How does the metre of the Witches' chants contrast with the verse of noble order in Macbeth?", o: ["The Witches speak four falling beats (trochaic tetrameter), inverting nobles' five rising beats (iambic pentameter).", "The Witches speak unrhymed iambic pentameter, whereas noble characters chant in catalectic trochaic tetrameter.", "The Witches speak everyday prose, whereas noble characters speak exclusively in rhyming couplets.", "The Witches speak five rising beats (blank verse), matching Duncan's courtly rhythm."], a: 0, e: "Nobles speak unrhymed iambic pentameter (blank verse, five rising da-DUM beats), while the Witches invert order with trochaic tetrameter (four falling DUM-da beats)." },
        { q: "Which analytical sentence best fuses AO4 context into AO2 analysis using a textual anchor from Act 1 or Act 2?", o: ["King James I wrote Daemonologie in 1597 and survived the 1605 Gunpowder Plot; anyway, Macbeth kills Duncan in Act 2.", "Calling Duncan 'The Lord's anointed temple' (2.3) invokes the Divine Right of Kings to frame regicide as sacrilege, not mere murder.", "Macbeth's first line 'So foul and fair a day' proves the Witches control him like a puppet against his will.", "The Porter jokes about an 'equivocator' in 2.3 solely to explain why Duncan's horses eat each other in 2.4."], a: 1, e: "Linking 'The Lord's anointed temple' (2.3) directly to the Divine Right of Kings fuses AO4 context into AO2 analysis without history-dumping." }
      ]
    },
    tragedy: {
      title: "Macbeth's tragic arc & soliloquies",
      words: [["Hamartia", "A tragic hero's fatal flaw or error, like Macbeth's 'vaulting ambition'."], ["Soliloquy", "A speech delivered alone onstage, exposing Macbeth's inner conscience."], ["Euphemism", "Indirect wording that dodges naming murder, as in 'If it were done'."], ["Apostrophe", "Addressing an imaginary object, such as the hallucinated dagger (2.1)."], ["Polysyndeton", "Repeated 'and' conjunctions dragging time into a weary crawl (5.5)."], ["Metatheatre", "Play-about-a-play imagery shrinking life to 'a poor player... Signifying nothing' (5.5)."]],
      qs: [
        { q: "In Aristotelian tragedy, what is hamartia, and how does Macbeth identify his own in Act 1 Scene 7?", o: ["The purging of pity and terror, shown when he cries 'Out, out, brief candle!'.", "A speech alone onstage, shown when he asks 'Is this a dagger which I see before me, / The handle toward my hand?'.", "A moment of recognition, shown when he says 'O, full of scorpions is my mind, dear wife!'.", "A tragic hero's fatal flaw or error of judgement, named as 'Vaulting ambition, which o'erleaps itself'."], a: 3, e: "Hamartia is the tragic hero's fatal flaw or error of judgement, which Macbeth explicitly diagnoses as his 'vaulting ambition' in Act 1 Scene 7." },
        { q: "In Act 5 Scene 5, Macbeth says 'Tomorrow, and tomorrow, and tomorrow, / Creeps in this petty pace' and calls life 'a poor player'. Which pair of techniques explains this bleak effect?", o: ["Polysyndeton drags time into an endless crawl, while metatheatre reduces life to a hollow stage performance.", "Euphemism avoids naming Duncan's murder aloud, while apostrophe addresses an imaginary weapon.", "Trochaic tetrameter mimics the Witches' incantations, while equivocation conceals a treasonous half-truth.", "Chiasmus reverses noble order, while catharsis restores Macbeth's optimistic faith in his kingship."], a: 0, e: "Repeated 'and' (polysyndeton) slows time into a weary crawl, while calling life 'a poor player' uses metatheatre to convey nihilism." }
      ]
    },
    ladymacbeth: {
      title: "Lady Macbeth's chiasmic arc & guilt",
      words: [["Chiasmic arc", "X-shaped marital crossover: she collapses into guilt while he hardens into tyranny."], ["Prose", "Everyday unmeasured speech; nobles drop blank verse for prose in madness (5.1)."], ["Somnambulism", "Sleepwalking in Act 5 Scene 1, exposing Lady Macbeth's repressed conscience."], ["Gender subversion", "Defying Jacobean patriarchy by begging spirits to 'unsex me here' (1.5)."], ["Macduff's manhood", "Uniting grief with courage ('feel it as a man', 4.3), refuting cruel manhood."]],
      qs: [
        { q: "Why does Shakespeare switch Lady Macbeth from poised blank verse into fragmented prose during her somnambulism in Act 5 Scene 1?", o: ["Because she is conversing with the Witches and imitating their trochaic tetrameter chants.", "Because she never speaks blank verse in any earlier scene of the play.", "Because noble Shakespearean characters drop blank verse into prose to signal madness and mental breakdown.", "Because she is reading a formal royal letter aloud to the Doctor."], a: 2, e: "Noble characters lose blank verse only in comedy, letters or madness; Lady Macbeth's fragmented prose in 5.1 signals psychological collapse." },
        { q: "A student argues that Lady Macbeth is a pure, heartless monster from start to finish. Which pair of quotations best disproves this claim?", o: ["'When you durst do it, then you were a man' (1.7) and 'dash'd the brains out' (1.7).", "'A little water clears us of this deed' (2.2) and 'his fiend-like queen' (5.9).", "'Fair is foul, and foul is fair' (1.1) and 'O, full of scorpions is my mind' (3.2).", "'Had he not resembled / My father as he slept, I had done't' (2.2) and 'All the perfumes of Arabia will not sweeten this little hand' (5.1)."], a: 3, e: "Her inability to kill Duncan because he resembled her father (2.2) and her despairing guilt in sleepwalking (5.1) prove she retains a conscience." }
      ]
    },
    motifs: {
      title: "Four whole-play motifs (B-S-L-R)",
      words: [["Motif", "A recurring image cluster whose meaning shifts across the play's acts."], ["B-S-L-R", "Mnemonic for Macbeth's four whole-play motifs: Blood, Sleep, Light and Robes."], ["Pathetic fallacy", "Nature mirroring moral chaos, as when 'dark night strangles the travelling lamp' (2.4)."], ["Sartorial motif", "Clothing imagery ('borrow'd robes' to 'giant's robe') exposing ill-fitting usurped power."], ["Antithesis", "Contrasted opposites, like Angus's 'giant's robe' against 'dwarfish thief' (5.2)."], ["Disease imagery", "Scotland as a 'sickly weal' contrasted with Edward's healing prayer and Malcolm's 'med'cine'."]],
      qs: [
        { q: "In Act 2 Scene 4, Ross observes that 'dark night strangles the travelling lamp'. Which technique is Shakespeare using here?", o: ["Pathetic fallacy — nature violently mirrors the moral chaos unleashed by regicide.", "Polysyndeton — repeated conjunctions slow down the rhythm of the rising sun.", "Metatheatre — Ross reminds the audience they are watching actors under stage lights.", "Somnambulism — Ross describes Lady Macbeth sleepwalking with a lit taper candle."], a: 0, e: "Personifying dark night violently choking the sun ('travelling lamp') uses pathetic fallacy so nature mirrors the moral chaos of regicide." },
        { q: "Angus says Macbeth's title hangs 'like a giant's robe / Upon a dwarfish thief' (5.2). How should you analyse this for top whole-play AO2 marks?", o: ["Explain that Macbeth is physically shorter than Duncan, proving he cannot win a sword fight.", "Link it back to 'borrow'd robes' (1.3) and unpack the antithesis ('giant's' vs 'dwarfish thief') showing stolen kingship shrinks the usurper.", "Argue that the clothing motif shows Macbeth has successfully healed Scotland's 'sickly weal'.", "Identify it as Latinate polysyllabic diction contrasting with Anglo-Saxon monosyllables."], a: 1, e: "Connecting Angus's antithesis ('giant's robe' vs 'dwarfish thief') back to 'borrow'd robes' (1.3) tracks the sartorial motif across acts to critique usurpation." }
      ]
    },
    structure: {
      title: "Symmetry, stagecraft & natural order",
      words: [["Cyclical symmetry", "Framing the play with severed heads: traitor Macdonwald (1.2) mirrored by Macbeth (5.9)."], ["Stichomythia", "Rapid alternating dialogue splitting ten syllables across half-lines to create breathless panic (2.2)."], ["Bathos", "Tragic drop to low prose, seen in the drunken Porter scene (2.3)."], ["Dramatic irony", "Audience knows what a character misses, as in the Porter's 'hell-gate' jokes (2.3)."], ["Peripeteia", "Act 3 turning point where Fleance escapes (3.3) and Macbeth loses control."], ["Foil kings", "Trusting Duncan, healing Edward and shrewd Malcolm contrasting Macbeth's sterile tyranny."]],
      qs: [
        { q: "Immediately after Duncan's murder in Act 2 Scene 2, Macbeth and Lady Macbeth exchange rapid split half-lines ('Did not you speak?' / 'When?' / 'Now.'). What is this technique called and what effect does it create?", o: ["Bathos — it drops the scene into drunken prose to provide light relief.", "Peripeteia — it marks the turning point where Fleance escapes Macbeth's murderers.", "Cyclical symmetry — it mirrors the execution of the traitor Macdonwald in Act 1.", "Stichomythia — splitting ten syllables across shared half-lines creates breathless conspiratorial panic."], a: 3, e: "Stichomythia is rapid alternating dialogue; splitting ten syllables across short half-lines creates breathless panic right after regicide." },
        { q: "A classmate claims the drunken Porter in Act 2 Scene 3 is just pointless comic filler you can ignore. Which response uses Shakespeare's dramatic craft to correct them?", o: ["The Porter is vital because he reveals onstage that Macduff was 'from his mother's womb / Untimely ripp'd'.", "The Porter matters only because he speaks noble iambic pentameter to restore the Great Chain of Being.", "Far from filler, his bathos lets bloodied actors wash while dramatic irony makes his 'hell-gate' jokes prove Inverness has become Hell.", "The Porter marks the play's peripeteia because he helps Fleance escape after Banquo's murder."], a: 2, e: "The Porter's low-prose bathos gives bloodied actors time to wash while dramatic irony turns his 'porter of hell-gate' satire into literal truth." }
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
