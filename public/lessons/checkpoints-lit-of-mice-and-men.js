/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Closed-book essay", "One 40-mark essay with no printed extract; relies on memorised micro-quotes."], ["AO1 (20 marks)", "Critical thesis, memorised micro-quotes, and analysis of Steinbeck's craft."], ["AO4 (20 marks)", "Weaving 1930s context into Steinbeck's prose rather than detached history."], ["AO2 not separately weighted", "Analysis of Steinbeck's language and structure rewards AO1 rather than AO2."], ["Microcosm", "A tiny world, like the ranch, representing Depression-era America."]],
      qs: [
        { q: "How are the 40 marks split in Edexcel 4ET1 Paper 1 Section C for Of Mice and Men?", o: ["20 marks AO1 and 20 marks AO2, using a printed extract", "20 marks AO1 and 20 marks AO4, closed-book with no extract", "10 marks AO1, 20 marks AO2, and 10 marks AO4, closed-book", "30 marks AO1 and 10 marks AO4, with a printed extract"], a: 1, e: "Paper 1 Section C is a closed-book 40-mark essay split equally between AO1 (20) and AO4 (20), with no separate AO2 weighting." },
        { q: "Which essay sentence best applies the concept of the ranch as a microcosm for top-band AO1 and AO4?", o: ["In October 1929 the Wall Street Crash caused mass unemployment under President Hoover.", "Lennie is a nice neighbour who never meant to hurt anyone on the farm.", "Steinbeck constructs the ranch as a tiny world exposing the harsh social divisions of 1930s America.", "The printed extract on page two proves Curley's wife is an evil temptress."], a: 2, e: "Treating the ranch as Steinbeck's deliberate microcosm of 1930s America earns AO1 and AO4, unlike bolt-on history or treating characters as real people." }
      ]
    },
    context: {
      title: "1930s context & AO4 fusion",
      words: [["Bolt-on history", "Detached textbook facts penalised by examiners when unlinked to Steinbeck's text."], ["Soledad", "Spanish for loneliness, building migrant isolation directly into the novella's geography."], ["Bindle-stiffs", "Itinerant bedroll migrants made disposable by Dust Bowl overcrowding and work agencies."], ["'To a Mouse' (Robert Burns)", "1785 poem inspiring the title, warning that fragile human plans often shatter."], ["Non-teleological naturalism", "Viewing humans objectively like biology shaped by harsh social and environmental forces."], ["AO1 + AO4 fusion", "Leading with Steinbeck's craft and micro-quote before connecting it to 1930s context."]],
      qs: [
        { q: "What does the title allusion to Robert Burns's 1785 poem 'To a Mouse' ('Gang aft agley') signify in Steinbeck's novella?", o: ["Hard-working bindle-stiffs will eventually overcome Depression-era poverty", "Nature in California shields migrant workers from predatory ranch bosses", "Steinbeck originally titled the novella 'Migrant Mother' after Dorothea Lange", "Fragile human plans frequently go awry under harsh, indifferent forces"], a: 3, e: "Burns's 1785 line 'The best laid schemes o' Mice an' Men / Gang aft agley' foreshadows how fragile human dreams shatter." },
        { q: "A student writes: 'In the 1930s ranch workers were suspicious of each other because of capitalism.' Which rewrite best applies AO1 + AO4 fusion?", o: ["Through the Boss's suspicion — 'What stake you got in this guy?' — Steinbeck exposes how predatory 1930s ranch capitalism made selfless loyalty unimaginable.", "In October 1929 the Wall Street Crash hit 25 percent unemployment, and later the Boss meets George and Lennie on the ranch.", "John Steinbeck was born in Salinas in 1902 and worked on Spreckels sugar-beet ranches in the 1920s.", "The Boss is rude to George because Murray and Ready's gave out bus tickets during the Great Depression."], a: 0, e: "Starting with Steinbeck's craft and an embedded micro-quote ('What stake you got in this guy?') fuses AO1 and AO4 instead of bolting on detached history." }
      ]
    },
    dream: {
      title: "George, Lennie & the broken Dream",
      words: [["American Dream", "1931 myth (James Truslow Adams) that hard work earns independence and land."], ["Physical antithesis", "Direct contrast placing 'small and quick' George beside 'huge', 'shapeless' Lennie."], ["Zoomorphism", "Describing Lennie through animal traits ('bear', 'horse'), pairing innocence with lethal force."], ["Secular liturgy", "Repeated farm chant ('Tell how it's gonna be') acting as a comforting ritual."], ["Candy's $350 stake", "Offered toward the $600 farm in Section 3, briefly making hope feel real."], ["1930s disability attitudes", "Lack of welfare care meant Lennie faced 'a cage' or mob lynching."]],
      qs: [
        { q: "What technique does Steinbeck use when Lennie drags his feet 'the way a bear drags his paws' and drinks 'snorting into the water like a horse'?", o: ["Personification, giving the Salinas pool human feelings and desires", "Pathetic fallacy, using stormy weather to mirror Lennie's anger", "Zoomorphism, describing a human through animal traits to pair innocence with lethal force", "Alliteration, repeating hard consonant sounds to mock George's impatience"], a: 2, e: "Zoomorphism applies animal traits ('bear', 'horse', 'terrier', 'bull', 'lamb') to Lennie, highlighting both pre-moral innocence and uncontrollable physical force." },
        { q: "Why does Candy's offer of $350 toward the $600 farm in Section 3 make the novella's ending more tragic?", o: ["It proves George never truly wanted land and only wanted Candy's $50 monthly wages", "It momentarily turns their comforting myth into tangible possibility ('I bet we could swing her') before it shatters", "It convinces Crooks to abandon his scepticism and invest his own savings in the farm", "It allows George and Lennie to buy the farm immediately after leaving Weed"], a: 1, e: "Candy's $350 shifts the farm from spoken liturgy to a briefly achievable peak in Section 3, intensifying the tragic fall in Sections 5–6." }
      ]
    },
    wife: {
      title: "Curley's Wife & patriarchal myth",
      words: [["Genitive namelessness", "The possessive apostrophe in 'Curley's wife' reduces her to patriarchal property."], ["Focalisation", "Whose perspective frames a character, such as hostile ranch men branding her 'poison'."], ["Red motif", "Recurring red imagery (Weed dress, rouged lips, red mules) linking vitality with danger."], ["Hollywood Dream ('in the pitchers')", "1930s cinema escapism offering a glamorous illusion parallel to the farm Dream."], ["Polysyndeton", "Repeated 'and's in Section 5 unmasking the 'ache for attention' behind her persona."], ["Critical balance", "Evaluating Curley's wife as both lonely patriarchal victim and cruel oppressor."]],
      qs: [
        { q: "What effect does Steinbeck achieve by withholding Curley's wife's first name and using the genitive label 'Curley's wife'?", o: ["The possessive apostrophe grammatically reduces her to patriarchal property rather than an autonomous individual", "It shows she chose to hide her identity after fleeing from Weed with George", "It matches every other character on the ranch, since none of the workers or animals have names", "It proves Steinbeck fully agreed with the men calling her an evil temptress"], a: 0, e: "Even minor hands like Whit and Slim's dog Lulu have names; the possessive apostrophe in 'Curley's wife' encodes 1930s patriarchal ownership." },
        { q: "In Section 5, Steinbeck writes: 'the meanness and the plannings and the discontent and the ache for attention were all gone from her face… sweet and young.' How does this technique shift our judgement from Section 2?", o: ["It confirms that the bunkhouse men's focalisation of her as 'poison' was completely objective", "It uses zoomorphism to compare her directly to Curley's vaseline-filled glove", "It proves her Hollywood ambition 'in the pitchers' actually succeeded before she married Curley", "Its polysyndeton strips away her defensive performance, unmasking the lonely youth beneath the ranch's misogyny"], a: 3, e: "The repeated 'and's (polysyndeton) dissolve her performative mask in death, contrasting the hostile male focalisation of Section 2 with Steinbeck's compassionate unmasking." }
      ]
    },
    hierarchy: {
      title: "Crooks, Candy & ranch hierarchy",
      words: [["Ranch hierarchy", "Power pyramid from Boss, Curley, and Slim down to marginalised ranch outcasts."], ["'All the weak ones'", "The four Section 4 outcasts who punch downward instead of uniting."], ["De facto Jim Crow", "Unofficial yet enforced segregation and lynching terror overriding written legal rights."], ["1905 California civil code", "Crooks's 'mauled' law book proving legal awareness crushed by lynching threats."], ["1935 Social Security Act", "New Deal law excluding farm hands, leaving elderly Candy terrified of dismissal."], ["Allegory (Candy's sheepdog)", "Emblem of capitalist disposability shot by Carlson's Luger, seeding Section 6."]],
      qs: [
        { q: "What does Crooks's 'mauled copy of the California civil code for 1905' reveal when contrasted with Curley's wife's lynching threat?", o: ["California had no racial prejudice because it was outside the Deep South", "Crooks knows his legal rights by heart, yet de facto Jim Crow terror overrides written statute law", "Crooks secretly plans to sue the Boss under the 1935 Social Security Act", "Slim gave Crooks the book so he could sleep inside the white bunkhouse"], a: 1, e: "The worn 1905 code proves Crooks's literacy and awareness of rights, which vanish instantly when Curley's wife threatens to have him 'strung up on a tree'." },
        { q: "Why is Carlson shooting Candy's old sheepdog with his Luger ('ain't no good to himself') an allegory for 1930s ranch capitalism?", o: ["It shows that Slim ('prince of the ranch') opposed utilitarian ranch rules and saved the dog", "It illustrates how the 1935 Social Security Act protected elderly farm workers from being dismissed", "It symbolises capitalist disposability: once elderly, one-handed Candy loses utility — with no farm-worker Social Security — he fears being discarded too", "It proves Crooks and Candy successfully united in Section 4 to overthrow Curley and the Boss"], a: 2, e: "Because farm hands were excluded from the 1935 Social Security Act, the dog's disposal mirrors Candy's terror of being 'canned'—and his regret seeds Section 6." }
      ]
    },
    structure: {
      title: "Play-novelette structure & fatalism",
      words: [["Play-novelette", "Short novel framed like a stage play, opening each section with lighting cues."], ["Cyclical structure", "Ending where it began at the Salinas pool, trapping four cramped ranch interiors."], ["Foreshadowing", "Planting earlier clues of inevitability, from dead mice and Weed to Carlson's Luger."], ["Heron and water snake", "Section 6 predation inverting Section 1's safe pool into fatalistic naturalism."], ["George's mercy killing", "George takes Carlson's Luger to spare Lennie Curley's shotgun or an asylum cage."], ["Bathos", "Jarring drop from tragedy to banality in Carlson's baffled final line."]],
      qs: [
        { q: "What is the exact cyclical six-section spatial sequence of Steinbeck's play-novelette?", o: ["Pool, Bunkhouse, Bunkhouse, Harness Room, Barn, Pool", "Weed, Bunkhouse, Harness Room, Barn, Soledad, Pool", "Pool, Barn, Bunkhouse, Harness Room, Bunkhouse, Soledad", "Salinas, Bunkhouse, Boss's House, Harness Room, Barn, Salinas"], a: 0, e: "The sequence Pool, Bunkhouse, Bunkhouse, Harness Room, Barn, Pool traps four enclosed ranch interiors inside a closed Salinas River loop." },
        { q: "Right after Slim consoles devastated George ('A guy got to sometimes'), Carlson asks Curley: 'Now what the hell ya suppose is eatin' them two guys?' What literary effect does this closing shift achieve?", o: ["Zoomorphism, showing that Carlson views George and Lennie as dangerous wild animals", "Comic relief proving George and Slim quickly recover and joke with Curley", "An optimistic resolution showing ranch hands finally understand loyal friendship", "Bathos, dropping jarringly from tragedy to banality to expose how 1930s ranch culture numbs men to grief"], a: 3, e: "Closing with bathos through Carlson's baffled remark indicts a 1930s itinerant culture so calloused that grief over a friend is incomprehensible." }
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
