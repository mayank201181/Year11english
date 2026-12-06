/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["AO2 (Language, Form & Structure)", "Marks poetic craft: stanzas, metre, caesura, enjambment, volta, and language."], ["AO3 (Anthology Comparison)", "Worth 15 marks in Section B for sustained comparison across poems."], ["AO4 (Biographical Context)", "Not assessed on Paper 1 Sections A and B; earns zero marks."], ["Section A (Unseen Poetry)", "Worth 20 marks of pure AO2 analysis on an unseen poem."], ["Section B (Anthology Comparison)", "Worth 30 marks (15 AO2 plus 15 AO3) across 16 poems."]],
      qs: [
        { q: "In Pearson Edexcel 4ET1 Paper 1, how are the 50 marks across Sections A and B split?", o: ["Section A Unseen is 25 marks (AO2 + AO4) and Section B Anthology is 25 marks (AO3).", "Section A Unseen is 20 marks (pure AO2) and Section B Anthology is 30 marks (15 AO2 + 15 AO3).", "Section A Unseen is 30 marks (15 AO2 + 15 AO3) and Section B Anthology is 20 marks (pure AO2).", "Section A Unseen is 20 marks (AO2 + AO4) and Section B Anthology is 30 marks (AO2 + AO3 + AO4)."], a: 1, e: "Section A Unseen carries 20 marks of pure AO2, while Section B Anthology carries 30 marks split evenly between AO2 and AO3, with zero AO4." },
        { q: "A student is planning a Paper 1 Section B essay on a Robert Browning Anthology poem. Which approach avoids the mistakes Ms Chen warns against?", o: ["Start with half a page on Robert Browning's Victorian biography to secure AO4 context marks.", "Write about Poem A in full, then glue Poem B onto the second half to cover both Anthology poems.", "Comment that 'enjambment makes the poem flow nicely' to cover structure quickly.", "Weave both poems together while analysing how language, form, and structure — such as stanzas, caesura, and enjambment — shape meaning."], a: 3, e: "Paper 1 awards zero AO4 biography marks and penalises block essays and vague 'makes it flow' filler, rewarding woven comparison of AO2 craft instead." }
      ]
    },
    voice: {
      title: "Voice, identity & control",
      words: [["Dramatic monologue", "One speaker addressing a silent listener, unwittingly exposing their own psychology."], ["Enjambment", "A sentence spilling across a line break without end punctuation."], ["Caesura", "A deliberate mid-line pause created by punctuation such as a semicolon."], ["Code-switching", "Shifting between languages, like Bhatt's untranslated Gujarati script inside English verse."], ["Volta", "A structural or tonal turn pivoting a poem's emotion or argument."], ["Synaesthesia", "Blending two different senses, as in 'the silent noise his hangnail made'."]],
      qs: [
        { q: "In U.A. Fanthorpe's Half-past Two, what poetic technique blends two different senses in 'the silent noise his hangnail made'?", o: ["Synaesthesia", "Code-switching", "Sibilance", "Euphemism"], a: 0, e: "Synaesthesia blends sensory impressions — turning the physical sensation of a hangnail into an audible 'silent noise' — to capture the child's heightened, eerie focus in Half-past Two." },
        { q: "Applying Rule One of Poetry AO2 ('poetic form enacts psychology'), what does Kipling's single 32-line conditional sentence in If— ('If you can…' until 'you'll be a Man, my son!') achieve?", o: ["It uses code-switching into untranslated script to mirror linguistic exclusion in a dream.", "It disguises murder behind hissing sibilance and polite euphemism inside rhyming couplets.", "It delays the main clause across four octaves to force the reader into the stoic patience the father teaches.", "It relies on unpunctuated phonetic Creole to mock racist stereotyping through absurd analogies."], a: 2, e: "Withholding the resolution across four octaves until line 32 forces the reader to practise the exact stoic patience Kipling's speaker teaches." }
      ]
    },
    suffering: {
      title: "Suffering, awe & witness",
      words: [["Sestet", "A six-line stanza, used rigidly in Duffy's War Photographer to contain trauma."], ["Anaphora", "Repeating opening words across lines or stanzas, like 'I am not yet born…'."], ["Bathos", "An abrupt drop from solemn tragedy to trivial comfort, exposing shallow apathy."], ["Quatrain", "A four-line stanza, forming the six AABB stanzas of Blake's The Tyger."], ["Catalectic trochaic tetrameter", "Clipped four-beat trochaic metre striking like a blacksmith's hammer on an anvil."], ["Oxymoron", "A clashing pair of contradictory words placed together, like 'fearful symmetry'."]],
      qs: [
        { q: "In Carol Ann Duffy's War Photographer, what literary effect is triggered when the solemn gravity of 'All flesh is grass' gives way to 'tears' chiming with 'pre-lunch beers'?", o: ["Anaphora — repeating opening words at the start of each stanza.", "Oxymoron — placing two contradictory terms directly side by side.", "Bathos — dropping abruptly from solemn tragedy to trivial domestic comfort.", "Catalectic trochaic tetrameter — hammering clipped four-beat lines like a blacksmith's hammer on an anvil."], a: 2, e: "Pairing 'tears' with 'pre-lunch beers' creates bitter bathos, exposing how quickly comfortable Western readers move on from war atrocities." },
        { q: "A student checks the page silhouette of Imtiaz Dharker's Blessing (stanzas of 2, 4, 11, and 6 lines) against Duffy's War Photographer (four ABBCDD sestets). Which AO2 analysis accurately links stanza shape to meaning?", o: ["Dharker's sudden expansion from 2 lines to 11 lines visually enacts the municipal pipe bursting after drought, whereas Duffy's rigid sestets contain war trauma inside strict order.", "Dharker's irregular stanzas enact an unborn child's escalating panic, whereas Duffy's six AABB quatrains hammer like a blacksmith's anvil.", "Both poets use four identical regular sestets to show that water scarcity and war zones follow calm, predictable routines.", "Dharker ends with a stark 2-line coda ('Otherwise kill me.') to show fear of water, whereas Duffy shifts 'Could' to 'Dare' to celebrate war."], a: 0, e: "In Blessing, expanding from 2 to 11 lines mirrors the burst pipe flooding parched ground, while Duffy's rigid ABBCDD sestets impose formal order over traumatic memories." }
      ]
    },
    memory: {
      title: "Love, memory & loss",
      words: [["Petrarchan sonnet", "Eight-line octave plus six-line sestet, turning at the line-9 volta."], ["Antithesis", "Balanced contrast of opposites, like 'forget and smile' versus 'remember and be sad'."], ["Ballad quatrain", "Four-line ABCB stanza; Keats truncates line four to starve the rhythm."], ["Villanelle", "Nineteen-line form: five ABA tercets plus an ABAA quatrain with twin refrains."], ["Epizeuxis", "Immediate repetition of a word for emphasis, as in 'Rage, rage'."], ["Pathetic fallacy", "Giving human emotion or watchfulness to nature, like 'The darkening garden watches'."]],
      qs: [
        { q: "In Dylan Thomas's Do not go gentle into that good night, what is the poetic form and the immediate-repetition device used in 'Rage, rage against the dying of the light'?", o: ["A Petrarchan sonnet using closing antithesis.", "A Shakespearean sonnet using a heroic couplet.", "A 12-stanza ballad using pathetic fallacy.", "A 19-line villanelle using epizeuxis."], a: 3, e: "Do not go gentle into that good night is a 19-line villanelle (five ABA tercets plus an ABAA quatrain), and 'Rage, rage' is epizeuxis — immediate repetition." },
        { q: "A student writes that Christina Rossetti's speaker in Remember 'does not care if she is forgotten' and that D.H. Lawrence's speaker in Piano is 'enjoying happy nostalgia'. Which correction accurately fixes both misreadings?", o: ["Rossetti refuses to let the beloved forget her, whereas Lawrence rejects his mother's piano playing in relaxed free verse.", "Rossetti's octave clings anxiously before her line-9 volta ('Yet if you should forget me') shows costly selfless love, whereas Lawrence's 'insidious mastery of song / Betrays me back' shows involuntary, overwhelming grief.", "Both speakers trap the reader inside one unbroken 27-line block to dramatise childhood abandonment in a dark shed.", "Rossetti shifts from a full stop to an exclamation mark to celebrate healing, whereas Lawrence uses a truncated fourth line to starve his ballad rhythm."], a: 1, e: "Remember turns from anxious attachment in the octave to selfless release at the line-9 volta, while Piano uses 'insidious' and 'Betrays me back' to show reluctant surrender to tears." }
      ]
    },
    compare: {
      title: "Anthology Part 2: woven comparison",
      words: [["Block Essay (Band-3 Trap)", "Writing all of Poem A then Poem B separately, capping AO3 marks."], ["3-Row Comparison Grid", "Five-minute plan: Form and Voice, Imagery and Sound, Volta and Ending."], ["Divergent Thesis", "Pairs similarity and divergence: 'Both explore X, yet whereas Poet A…, Poet B…'."], ["BOTH — POEM A — HINGE — POEM B", "Woven paragraph structure keeping both poems and contrasting methods inside every paragraph."], ["Evaluative Hinge", "Comparative connective like 'Whereas' or 'Conversely' pivoting between Poem A and Poem B."]],
      qs: [
        { q: "In the 40-minute Anthology Part 2 essay, what three rows should you sketch in your 5-minute comparison grid before writing?", o: ["Form & Voice, Imagery & Sound, and Volta & Ending.", "Poet Biography, Historical Context, and Plot Summary.", "Poem A in Full, a 'Similarly' Link, and Poem B in Full.", "Character List, Quotation Count, and Word Length."], a: 0, e: "A 3-row grid of Form & Voice, Imagery & Sound, and Volta & Ending guarantees balanced AO2 craft coverage alongside woven AO3 comparison." },
        { q: "Which sentence best applies the woven BOTH → POEM A → HINGE → POEM B method to compare Sonnet 116 and My Last Duchess?", o: ["First I will discuss Shakespeare's metaphors in Sonnet 116, and later I will discuss Browning's My Last Duchess.", "Shakespeare wrote Sonnet 116 in the Renaissance, and similarly Browning wrote My Last Duchess in the Victorian era.", "Both Sonnet 116 and My Last Duchess are poems about love and relationships that use poetic techniques.", "Both poets use form to reveal contrasting ethics of devotion: Shakespeare's poised ABAB quatrains elevate love as a 'star to every wand'ring bark', whereas Browning subverts couplets with restless enjambment ('none puts by / The curtain… but I') to expose lethal possession."], a: 3, e: "A woven comparison pairs a shared conceptual focus with micro-quotes, contrasting AO2 formal methods, and an evaluative hinge ('whereas') inside the same point." }
      ]
    },
    unseen: {
      title: "Unseen Poetry: 4-pass framework",
      words: [["35-Minute Unseen Budget", "Seven minutes for four reading passes, then 28 minutes writing (20 marks)."], ["T-V-S-E (4-Pass Routine)", "Four reading passes: Title, Volta, contrasting Semantic fields, and Ending prosody."], ["Semantic Field", "A cluster of related words; bracket two contrasting fields in Pass 3."], ["Monosyllabic", "Made of single-syllable words, giving a closing line stark, quiet finality."], ["Enactment Verbs", "Precise verbs (mirrors, fractures, arrests, stretches, contains, subverts) replacing vague filler."], ["SMILE Checklist", "Final AO2 check: Structure, Meaning, Imagery, Language, and Ending."]],
      qs: [
        { q: "In the 7-minute T-V-S-E reading routine for Unseen Modern Poetry, what do the four letters stand for?", o: ["Tone, Verses, Similes, and Enjambment.", "Title, Volta, Semantic fields, and Ending.", "Theme, Voice, Sonnet form, and Evaluation.", "Timing, Vocabulary, Sibilance, and Effect."], a: 1, e: "T-V-S-E guides the four reading passes: Title and literal situation, stanza silhouette and Volta, two contrasting Semantic fields, and Ending resonance." },
        { q: "How would a Grade-9 candidate best analyse the final line of Sorting the Shed ('Nothing here knows yet that you will not come.') using enactment verbs and AO2 precision?", o: ["The poet uses a short final sentence to create drama and grab attention, making the poem flow smoothly.", "The poem ends with a happy celebration of gardening tools and proves the speaker enjoys tidying the shed.", "Personifying the shed ('Nothing here knows yet') in an almost wholly monosyllabic final line arrests the scene in stark disbelief, projecting fresh grief onto ordinary objects.", "The poet uses rhyming heroic couplets and historical biography to explain when the shed was built."], a: 2, e: "Replacing banned filler ('creates drama', 'makes it flow') with an enactment verb ('arrests'), personification, and monosyllabic sound directly links AO2 craft to disbelief and grief." }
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
