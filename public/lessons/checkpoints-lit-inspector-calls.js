/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Paper 2 Section A", "Open-book essay with no printed extract, worth 30 marks total."], ["AO1 (15 marks)", "Close textual knowledge and critical personal response across the whole play."], ["AO2 (15 marks)", "Priestley's dramatic craft: dramatic irony, lighting, stage directions, props, doors, and cliffhangers."], ["Zero separate AO4", "No standalone context marks; 1912 versus 1945 only scores as AO2 method."]],
      qs: [
        { q: "How are the 30 marks weighted on Edexcel 4ET1 Paper 2 Section A for An Inspector Calls?", o: ["10 marks AO1, 10 marks AO2, and 10 marks AO4 context", "15 marks AO1 for textual knowledge and 15 marks AO2 for dramatic craft, with zero separate AO4", "20 marks AO1 for plot knowledge and 10 marks AO4 for historical context", "15 marks AO2 for an extract analysis and 15 marks AO4 for 1945 history"], a: 1, e: "Paper 2 Section A is an open-book, no-extract 30-mark essay split equally between AO1 (15) and AO2 (15), with zero separate AO4." },
        { q: "A student writes two detached pages on the Titanic and the 1945 Labour election, plus claims Goole felt sad because he knew Eva personally. Which revision fixes BOTH mistakes?", o: ["Add extra dates on Edwardian strikes and speculate about Goole's private backstory", "Replace the history with plot summary and conclude that the play 'makes the audience want to watch on'", "Frame 1912 versus 1945 as Priestley's AO2 dramatic irony and analyse Goole as a dramatic method rather than a real person", "Remove all stage directions and quote only Arthur Birling's spoken dialogue"], a: 2, e: "Because AO4 carries zero separate marks, history must be analysed as Priestley's AO2 craft, and characters must never be treated like real people." }
      ]
    },
    irony: {
      title: "1912 vs 1945 & dramatic irony",
      words: [["Didactic", "Designed to teach a moral or political lesson, here Priestley's socialist message."], ["Double time-frame", "Written in 1944–45 yet set in Spring 1912, weaponising history as AO2."], ["Dramatic irony", "The audience knows crucial historical facts that characters on stage miss."], ["Epizeuxis", "Immediate word repetition exposing Birling's certainty in 'unsinkable, absolutely unsinkable'."], ["Hubris", "Arrogant blindness and overconfidence, exposed through Birling's catastrophically wrong 1912 predictions."], ["Laissez-faire individualism", "Self-interested capitalism rejecting collective duty ('community and all that nonsense')."]],
      qs: [
        { q: "In Birling's boast 'unsinkable, absolutely unsinkable', which pair of terms names his immediate repetition and arrogant blindness?", o: ["Epizeuxis and hubris", "Anaphora and euphemism", "Tricolon and peripeteia", "Polysyndeton and anagnorisis"], a: 0, e: "Immediate repetition is epizeuxis, which exposes Birling's hubris (arrogant blindness) before a 1945 audience who know the Titanic sank on 15 April 1912." },
        { q: "Why does Priestley place Birling's wrong predictions about the Titanic, Germany, and Russia BEFORE Inspector Goole rings the front doorbell?", o: ["To show that Birling understands European politics better than Gerald", "To prove that Edwardian factory owners supported Clement Attlee's 1945 Labour landslide", "To reassure the 1945 audience that Birling's capitalist philosophy is trustworthy", "To demolish Birling's credibility through dramatic irony so the audience rejects his laissez-faire individualism by association"], a: 3, e: "Using the double time-frame as AO2, Priestley lets Birling's factual errors discredit his dismissal of 'community and all that nonsense' before Goole arrives." }
      ]
    },
    class: {
      title: "Capitalism vs socialism: Birling, Sybil & Eva",
      words: [["Democratic socialism", "Ideology of shared collective responsibility, opposing laissez-faire capitalism's chase for private profit."], ["Allegory (Eva / Daisy)", "Voiceless offstage symbol: Eve plus commonest surname; crushed flower 'rented' and discarded."], ["B-S-G-E-S chain of events", "Five cumulative abuses by Birling, Sheila, Gerald, Eric, and Sybil proving shared guilt."], ["Euphemism", "Softened phrasing hiding ugliness, shattered by Goole's visceral 'Burnt her inside out'."], ["Anaphora", "Repeating opening words ('We') in Goole's biblical thesis echoing Corinthians' 'one body'."], ["Charitable hypocrisy", "Sybil chairs a women's charity for prestige yet blocks 'girls of that class'."]],
      qs: [
        { q: "In Goole's 'chain of events' (B-S-G-E-S), which order accurately tracks each character's harm against Eva Smith / Daisy Renton?", o: ["Birling sacks her -> Gerald gets her fired at Milwards -> Sheila blocks charity -> Eric keeps her at Morgan Terrace -> Sybil steals 'about fifty pounds'", "Sybil blocks charity -> Birling sacks her -> Sheila meets her at the Palace Variety Theatre -> Gerald forces entry -> Eric fires her at Milwards", "Birling sacks her -> Sheila has her fired at Milwards -> Gerald keeps her at Morgan Terrace -> Eric forces entry and steals 'about fifty pounds' -> Sybil blocks charity", "Birling sacks her -> Eric forces entry -> Sheila has her fired at Milwards -> Sybil blocks charity -> Gerald keeps her at Morgan Terrace"], a: 2, e: "B-S-G-E-S traces Birling's 1910 sacking, Sheila's Milwards temper, Gerald's Palace Bar affair at Morgan Terrace, Eric's coercion and theft of 'about fifty pounds', and Sybil's charity refusal." },
        { q: "An essay contrasts Birling's 'a man has to mind his own business' with Goole's 'We don't live alone. We are members of one body. We are responsible for each other.' Which AO2 analysis is sharpest?", o: ["Singular commercial punning ('his own business') clashes with biblical anaphora ('We') urging democratic socialist responsibility", "Polite Edwardian euphemism from Birling clashes with casual working-class slang from Goole", "Collective pronouns from Birling clash with laissez-faire individualism from Goole", "Stage-direction silence from Birling clashes with allegorical naming from Goole"], a: 0, e: "Priestley opposes Birling's singular pun ('mind his own business') against Goole's repeated 'We' (anaphora) echoing Corinthians' 'one body' imagery." }
      ]
    },
    divide: {
      title: "Generational divide: Sheila, Eric & Gerald",
      words: [["Register", "Speech style shifting in Sheila from childish 'mummy' to perceptive adult 'Mother'."], ["Peripeteia", "A character's dramatic turning point, seen when Sheila rejects Birling's 'cheap labour' view."], ["Antithesis", "Direct contrast, as in Sheila's 'these girls aren't cheap labour — they're people'."], ["Anagnorisis", "Moral recognition, reached when Eric admits 'we all helped to kill her'."], ["Foil (Gerald Croft)", "Contrasting character whose aristocratic class interest overrides youth during Act 3's hoax."], ["Goole's proxy", "Sheila echoes Goole's conscience after he exits: 'Fire and blood and anguish.'"]],
      qs: [
        { q: "Which term names the moral recognition Eric reaches when he states 'the girl's dead and we all helped to kill her — and that's what matters'?", o: ["Hubris", "Euphemism", "Epizeuxis", "Anagnorisis"], a: 3, e: "Anagnorisis is moral recognition: despite drunken coercion and theft, Eric accepts lasting guilt regardless of Goole's legal status." },
        { q: "A candidate writes: 'All the younger characters learn Priestley's lesson, while only the older parents stay selfish.' Which piece of textual evidence best nuances this claim?", o: ["Sheila keeps using childish register like 'mummy' in Act 3 and enthusiastically accepts Gerald's ring back", "Gerald Croft, aged thirty and heir to Sir George and Lady Croft, acts as a foil who feels brief Act 2 pity yet leads the Act 3 hoax cover-up", "Eric refuses to admit his guilt and joins Arthur in celebrating escaping 'a public scandal'", "Sybil agrees with Sheila that they must not 'build up a kind of wall between us and that girl'"], a: 1, e: "Gerald proves aristocratic class interest can override age: while Sheila and Eric retain conscience, Gerald U-turns to offer the ring back in Act 3." }
      ]
    },
    stagecraft: {
      title: "Stagecraft (AO2): lighting, props & cliffhangers",
      words: [["Classical unities", "One continuous evening, one dining room, and one unbroken plot creating claustrophobia."], ["Lighting shift", "'Pink and intimate' rose-tinted illusion snaps into 'brighter and harder' interrogation glare."], ["Symbolic props", "Engagement ring, port and whisky, and photograph carry character arcs and dramatic tension."], ["Subverted well-made play", "Overturns neat drawing-room whodunnits: instead of one culprit, every suspect is guilty."], ["Italicised stage directions", "Cues like [cutting through, massively], [distressed], and [coldly] give vital AO2 evidence."], ["Tableaux", "Frozen silent stage pictures framing cliffhangers like 'Well?' and Eric's Act 2 entrance."]],
      qs: [
        { q: "How does Priestley's opening stage direction instruct the lighting to shift when Inspector Goole enters?", o: ["From 'brighter and harder' to 'pink and intimate'", "From complete darkness to soft pink candlelight", "From 'pink and intimate' to 'brighter and harder'", "From harsh white interrogation lamps to warm domestic glow"], a: 2, e: "Shifting from 'pink and intimate' to 'brighter and harder' snaps rose-tinted bourgeois illusion into clinical interrogation glare." },
        { q: "Which AO2 point best explains how Priestley uses tableaux and act endings to subvert a comfortable drawing-room whodunnit?", o: ["Bridging Act 1's end and Act 2's opening on Goole's monosyllable 'Well?', then slamming the door for pale Eric's entrance as Sybil condemns the father, traps the family in relentless guilt", "Moving the action from the Birling dining room to Milwards and Morgan Terrace breaks the classical unities to relieve claustrophobia", "Having Goole display the photograph to the entire table at once reveals a single culprit among innocents", "Ending Act 2 with Sheila happily accepting the engagement ring restores Edwardian harmony before Act 3"], a: 0, e: "Frozen tableaux around 'Well?' and Eric's silent entrance heighten claustrophobic pressure inside one room, proving every suspect guilty rather than one." }
      ]
    },
    goole: {
      title: "Inspector Goole & the cyclical final twist",
      words: [["Tricolon", "Three-part list, as in Goole's 'massiveness, solidity and purposefulness', asserting moral authority."], ["M-G-C (Goole's roles)", "Authorial Mouthpiece for 1945 socialism, spectral Ghoul, and Dramatic Catalyst driving change."], ["Homophone", "Identical-sounding pun: 'Goole' echoes 'ghoul', hinting at a spectral messenger."], ["Polysyndeton", "Repeated 'and's piling up urgency, as in 'fire and blood and anguish'."], ["Intrinsic conscience test", "Act 3's hoax removes legal fear, exposing who truly changed without police threat."], ["Cyclical structure", "Final sharp telephone ring echoes Act 1's doorbell, trapping unrepentant elders in judgement."]],
      qs: [
        { q: "What does the M-G-C mnemonic represent for Inspector Goole's threefold dramatic role?", o: ["Magistrate, Gentleman, and Capitalist", "Authorial Mouthpiece, spectral Ghoul (homophone), and Dramatic Catalyst", "Metaphor, Generational conflict, and Cliffhanger", "Mayor, Guardian, and Chief Constable"], a: 1, e: "Goole acts as Priestley's 1945 socialist Mouthpiece, a spectral Ghoul (homophone of Goole), and the Dramatic Catalyst driving every turning point." },
        { q: "Why does Priestley include BOTH the Act 3 hoax discovery AND the final sharp telephone ring instead of ending the play when Goole exits?", o: ["To show that Colonel Roberts misfiled Goole's badge number at Brumley police station", "To reward Arthur and Sybil for protecting their family from 'a public scandal'", "To reveal that Sheila staged the interrogation with Gerald's police sergeant", "To remove legal fear as a test of intrinsic conscience, then snap shut a cyclical structure where a real inspector is coming"], a: 3, e: "The hoax exposes who genuinely changed without police threat (Sheila and Eric pass; Arthur, Sybil, and Gerald fail), before the telephone ring triggers a cyclical reckoning." }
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
