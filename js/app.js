/* ==========================================================
   app.js – screens, navigation, header tools and floating actions
   (one primary action floats in the workspace; no Back, Reset or footer).
   Game progression is separate from scoring: badges unlock on
   completion, never on correctness. Answers lock on each CTA.
   ========================================================== */
(function () {
  'use strict';
  var App = window.App, esc = App.esc, img = App.img, icon = App.icon;
  var $ = function (id) { return document.getElementById(id); };
  var host, titleEl, kickerEl, taskEl, btnNext, btnNextLabel, workspace, appEl;
  var view = null; // current screen controller: { cta(), back(), progress() }
  var line = 0;    // dialogue line index

  var BADGE_COL = { 1: ['#1f9d8b', '#127566'], 2: ['#e0603a', '#b04322'], 3: ['#8a3fc4', '#6a2a9c'] };
  var BADGE_GLYPH = {
    1: '<path d="M50 26L26 47h7v21h34V47h7z" fill="#fff"/><path d="M50 62c-13-8-9-17-4-17 2 0 4 2 4 3 0-1 2-3 4-3 5 0 9 9-4 17z" fill="#1f9d8b"/>',
    2: '<path d="M50 70V44" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M50 50C30 52 27 38 28 31c14-1 23 5 22 19zM50 44c0-13 9-19 22-18 1 9-5 20-22 18z" fill="#fff"/>',
    3: '<path d="M50 69C22 52 28 30 40 30c6 0 10 5 10 8 0-3 4-8 10-8 12 0 18 22-10 39z" fill="#fff"/>'
  };
  App.badgeSvg = function (n, earned, size) {
    var c = earned ? BADGE_COL[n] : ['#cfc8dc', '#b3aac4'];
    return '<svg class="badge-svg" width="' + size + '" height="' + size + '" viewBox="0 0 100 100" aria-hidden="true">' +
      '<path d="M30 70 L22 98 L36 90 L44 99 L50 74Z" fill="' + c[1] + '"/><path d="M70 70 L78 98 L64 90 L56 99 L50 74Z" fill="' + c[1] + '"/>' +
      '<circle cx="50" cy="48" r="38" fill="' + c[0] + '" stroke="#fff" stroke-width="5"/><circle cx="50" cy="48" r="30" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="2" stroke-dasharray="4 4"/>' +
      BADGE_GLYPH[n] + '</svg>';
  };

  App.SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>';

  function setTask(t) {
    if (taskEl.textContent === t) return;
    taskEl.textContent = t || ''; taskEl.classList.remove('is-new'); void taskEl.offsetWidth; taskEl.classList.add('is-new');
  }
  function setTitle(t, kicker) { titleEl.firstChild.nodeValue = t; kickerEl.textContent = kicker || ''; }

  /* ---------------- mission progress ---------------- */
  function renderProgress(step) {
    var steps = $('progressSteps'), fill = $('progressFill'), s = App.State.get();
    var zone = step.zone, items, cur = -1, done = 0;
    if (zone) {
      var qs = []; App.MISSIONS.forEach(function (m, qi) { if (App.FLOW.some(function (f) { return f.type === 'mission' && f.q === qi && f.zone === zone; })) qs.push(qi); });
      items = qs.map(function (qi) { return { label: App.MISSIONS[qi].short, n: qi + 1, done: !!s.locked[window.CONTENT.questions[qi].qid], cur: step.type === 'mission' && step.q === qi }; });
    } else {
      items = App.ZONES.map(function (z) { return { label: z.name, n: z.n, done: s.badges.indexOf(z.n) > -1, cur: false }; });
    }
    steps.style.gridTemplateColumns = 'repeat(' + items.length + ',1fr)';
    steps.innerHTML = items.map(function (it, i) {
      if (it.done) done++; if (it.cur) cur = i;
      return '<li class="pstep is-' + (it.done ? 'done' : it.cur ? 'active' : 'open') + (it.cur ? ' is-current' : '') + '"><span class="pstep__dot"><span class="pstep__num">' + it.n + '</span>' + icon('check', 'pstep__ok') + '</span><span class="pstep__label">' + esc(it.label) + '</span></li>';
    }).join('');
    var segs = Math.max(1, items.length - 1);
    var pos = cur > -1 ? cur / segs : (done ? Math.min(1, (done - 1) / segs) : 0);
    if (!zone && done === items.length) pos = 1;
    if (zone && step.type !== 'mission') pos = done ? Math.min(1, (done - 1) / segs) : 0;
    fill.style.width = (pos * 100) + '%';
    var tr = $('progressTrack'); tr.style.left = tr.style.right = (50 / items.length) + '%';
  }

  function renderBadges() {
    var s = App.State.get();
    $('badgePill').innerHTML = App.ZONES.map(function (z) {
      return '<span class="bp' + (s.badges.indexOf(z.n) > -1 ? ' is-on' : '') + '" title="' + esc(z.badge) + '">' + App.badgeSvg(z.n, s.badges.indexOf(z.n) > -1, 30) + '</span>';
    }).join('');
    $('badgePill').setAttribute('aria-label', s.badges.length + ' of 3 badges collected');
  }

  /* ---------------- screens ---------------- */
  var Screens = {};

  Screens.title = function (stage) {
    workspace.classList.add('is-full');
    setTitle('Mission Happy Town', 'Level 1 · Life Skills');
    stage.innerHTML = '<div class="title-scr" style="background-image:url(' + App.IMG + 'Scenes/festival_entrance.jpg)">' +
      '<div class="title-card pop-in"><p class="title-card__kicker">The Little Life Champions</p><h2 class="title-card__h">Mission Happy Town</h2>' +
      '<p class="title-card__p">Become a <b>Little Life Champion</b>! Visit 3 places, help 6 friends and collect 3 badges to open the Friendship Festival.</p>' +
      '<ul class="title-card__zones">' + App.ZONES.map(function (z) { return '<li>' + App.badgeSvg(z.n, true, 42) + '<span><b>' + esc(z.name) + '</b>' + esc(z.place) + '</span></li>'; }).join('') + '</ul>' +
      '<p class="title-card__note">Take your time. You can change your choice until you press the big purple button.</p></div>' +
      img('Characters/adele.png', 'Adele', 'title-scr__char title-scr__char--a') + img('Characters/ralph.png', 'Ralph', 'title-scr__char title-scr__char--b') + '</div>';
    return { cta: function () { return { label: 'Start Adventure', go: true }; } };
  };

  Screens.dialog = function (stage, step) {
    var d = App.DIALOGUE[step.id], who = App.CHARS[d.who], scene = d.scene || who.scene, out = /_out$/.test(step.id);
    workspace.classList.add('is-full');
    setTitle(step.id === 'finale' ? 'The Friendship Festival' : step.id === 'opening' ? 'Welcome to Happy Town' : who.place, step.zone ? 'Milestone ' + step.zone : '');
    var cast = '';
    if (step.id === 'finale') cast = '<div class="cast">' + ['adele', 'aaron', 'sam', 'noah', 'nayla', 'ralph'].map(function (c) {
      return '<figure>' + img(App.CHARS[c].stall, '', 'cast__stall') + img(App.CHARS[c].img, App.CHARS[c].name, 'cast__kid') + '</figure>'; }).join('') + '</div>';
    stage.innerHTML = '<div class="dlg' + (cast ? ' dlg--finale' : '') + '" style="background-image:url(' + App.IMG + scene + ')">' + cast +
      img(who.img, who.name, 'dlg__char') +
      (out ? '<div class="stall-new pop-in">' + img(who.stall, '') + '<b>' + esc(who.stallName) + '</b><span>New on your town map!</span></div>' : '') +
      (step.id === 'opening' ? '<div class="passport" id="passport" hidden><b>Life Champion Passport</b><div>' + [1, 2, 3].map(function (n) { return App.badgeSvg(n, false, 54); }).join('') + '</div></div>' : '') +
      '<div class="dlg__bubble"><p class="dlg__name">' + esc(who.name) + '</p><p class="dlg__text" id="dlgText"></p><p class="dlg__count" id="dlgCount"></p></div></div>';
    if (step.id === 'finale') App.confetti(stage.firstChild, 80);
    function show() {
      var t = $('dlgText'); t.textContent = d.lines[line];
      t.classList.remove('is-new'); void t.offsetWidth; t.classList.add('is-new');
      $('dlgCount').textContent = d.lines.length > 1 ? (line + 1) + ' / ' + d.lines.length : '';
      if ($('passport')) { $('passport').hidden = line < 2; if (line === 2) App.pop($('passport')); }
      App.Voice.say(step.id + '_' + (line + 1), d.lines[line], d.who);
    }
    show();
    return {
      cta: function () { return { label: line < d.lines.length - 1 ? 'Next' : (step.id === 'finale' ? 'See Your Trophy' : 'Continue'), go: line >= d.lines.length - 1, act: function () { line++; show(); Nav.refresh(); } }; }
    };
  };

  Screens.map = function (stage, step) {
    var s = App.State.get(), zone = App.ZONES[step.zone - 1];
    workspace.classList.add('is-full');
    setTitle('Happy Town Map', '');
    var kids = []; App.ZONES.forEach(function (z) { z.chars.forEach(function (c) { kids.push({ c: c, on: s.badges.indexOf(z.n) > -1 }); }); });
    stage.innerHTML = '<div class="map" style="background-image:url(' + App.IMG + 'Scenes/map.jpg)">' +
      App.ZONES.map(function (z) {
        var st = s.badges.indexOf(z.n) > -1 ? 'done' : z.n === step.zone ? 'next' : 'locked';
        return '<button type="button" class="zpin zpin--' + st + '" style="left:' + z.x + '%;top:' + z.y + '%" ' + (st === 'next' ? 'data-enter' : 'disabled') + ' aria-label="Milestone ' + z.n + ': ' + esc(z.name) + '">' +
          '<span class="zpin__badge">' + App.badgeSvg(z.n, st === 'done', 64) + (st === 'locked' ? '<span class="zpin__lock">' + icon('lock') + '</span>' : '') + '</span>' +
          '<span class="zpin__card"><small>Milestone ' + z.n + '</small><b>' + esc(z.name) + '</b>' +
          '<span class="zpin__chars">' + z.chars.map(function (c) { return img(App.CHARS[c].img, App.CHARS[c].name); }).join('') + '</span>' +
          '<em>' + (st === 'done' ? esc(z.badge) : st === 'next' ? 'Tap to enter' : 'Locked') + '</em></span></button>';
      }).join('') +
      '<div class="ground" aria-hidden="true">' + kids.map(function (k) { return '<span class="ground__spot' + (k.on ? ' is-on' : '') + '">' + (k.on ? img(App.CHARS[k.c].stall, App.CHARS[k.c].stallName) : '') + '</span>'; }).join('') + '</div></div>';
    var enter = stage.querySelector('[data-enter]');
    if (enter) enter.addEventListener('click', function () { if (this._used) return; this._used = true; Nav.go(+1); });
    App.Voice.say('map_' + step.zone, App.DIALOGUE.map.lines[step.zone - 1], 'coordinator');
    return { cta: function () { return { label: 'Enter ' + zone.name, go: true }; } };
  };

  Screens.mission = function (stage, step) {
    var q = window.CONTENT.questions[step.q], m = App.MISSIONS[step.q], ch = App.CHARS[m.char];
    var clip = 'mission_' + (step.q < 9 ? '0' : '') + (step.q + 1);
    workspace.classList.remove('is-full');
    setTitle('Activity ' + (step.q + 1) + ' · ' + m.title, 'Milestone ' + step.zone);
    setTask(m.guide);
    stage.innerHTML = '<div class="mission-scr" style="background-image:linear-gradient(rgba(255,255,255,.72),rgba(255,255,255,.82)),url(' + App.IMG + ch.scene + ')">' +
      '<div class="talk">' + img(ch.img, ch.name, 'talk__face') +
        '<div class="talk__bubble"><p class="talk__say"><b>' + esc(ch.name) + ':</b> “' + esc(m.say) + '”</p>' +
          '<p class="talk__ask"><span>Question</span>' + esc(m.ask) + '</p>' +
          '<button type="button" class="talk__play" id="btnReplay" aria-label="Hear it again" data-tip="Hear it again">' + App.SPK + '</button>' +
        '</div></div>' +
      '<div class="play"><div class="play__in" id="play"></div></div></div>';
    var line = m.say + ' ... ' + m.ask, waiting = true, playBox = stage.querySelector('.play'), bar = $('listenBar');
    $('btnReplay').addEventListener('click', function () { if (!waiting) App.Voice.say(clip, line, m.char); });
    /* the choices can be seen at once, but only used after the whole question has been heard */
    function hold(on) {
      waiting = on;
      $('play').inert = on; playBox.classList.toggle('is-waiting', on); $('btnReplay').disabled = on;
      if (on) playBox.setAttribute('aria-busy', 'true'); else playBox.removeAttribute('aria-busy');
    }
    function listen() {
      bar.hidden = false; bar.className = 'listen'; $('listenText').textContent = 'Listen to the question first';
      hold(true);
      App.Voice.say(clip, line, m.char, {
        progress: function (p) {
          $('listenFill').style.width = (p * 100).toFixed(1) + '%'; $('listenTrack').setAttribute('aria-valuenow', Math.round(p * 100));
          if (p > 0 && p < 1) $('listenText').textContent = 'Listen to the question first';
        },
        blocked: function () { $('listenText').textContent = 'Tap anywhere to hear the question'; },
        end: function () {
          if (!playBox.isConnected) return;
          hold(false); bar.classList.add('is-done'); $('listenText').textContent = 'Your turn!'; App.Sound.play('tap'); Nav.refresh();
        }
      });
    }
    /* an early tap or key press does nothing except point to the bar */
    ['pointerdown', 'click', 'keydown'].forEach(function (t) {
      playBox.addEventListener(t, function (e) {
        if (!waiting || e.key === 'Tab') return;
        e.stopPropagation(); e.preventDefault();
        if (t !== 'click') { bar.classList.remove('is-nudge'); void bar.offsetWidth; bar.classList.add('is-nudge'); }
      }, true);
    });
    var api = {
      get: function () { return App.State.answer(q.qid); },
      set: function (v) { App.State.setAnswer(q.qid, v); Nav.refresh(); }
    };
    App.Missions[step.q]($('play'), q, api);
    listen();
    return {
      cta: function () { return { label: m.cta, go: true, enabled: !waiting && App.isValid(q, api.get()), lock: q.qid }; },
      /* same short animation and message for every choice */
      onLock: function () { $('play').classList.add('is-locked'); $('play').insertAdjacentHTML('beforeend', '<div class="saved" role="status">' + icon('star') + ' Saved in your passport!</div>'); }
    };
  };

  Screens.badge = function (stage, step) {
    var z = App.ZONES[step.zone - 1], s = App.State.get();
    if (s.badges.indexOf(z.n) < 0) s.badges.push(z.n);
    workspace.classList.add('is-full');
    setTitle(z.badge + ' unlocked!', 'Milestone ' + z.n);
    stage.innerHTML = '<div class="badge-scr"><div class="rays"></div>' +
      '<div class="badge-scr__b">' + App.badgeSvg(z.n, true, 220) + '</div>' +
      '<p class="badge-scr__k">Milestone ' + z.n + ' complete · ' + esc(z.name) + '</p><h2 class="badge-scr__h">' + esc(z.badge) + '</h2>' +
      '<p class="badge-scr__p">You finished all six activities with ' + z.chars.map(function (c) { return App.CHARS[c].name; }).join(' and ') + '. ' +
      (z.n < 3 ? 'The next place on the map is open!' : 'All three places are complete!') + '</p></div>';
    renderBadges(); App.Sound.play('badge'); App.confetti(stage.firstChild, 70);
    App.Voice.say('badge_' + z.n, App.DIALOGUE.badge.lines[z.n - 1], 'coordinator');
    return { cta: function () { return { label: z.n < 3 ? 'Back to the Map' : 'Open the Gate', go: true }; } };
  };

  Screens.trophy = function (stage) {
    workspace.classList.add('is-full');
    setTitle('Little Life Champion', '');
    stage.innerHTML = '<div class="badge-scr badge-scr--trophy" style="background-image:url(' + App.IMG + 'Scenes/celebration.jpg)"><div class="rays"></div>' +
      '<div class="merge">' + [1, 2, 3].map(function (n) { return '<span class="merge__b merge__b--' + n + '">' + App.badgeSvg(n, true, 110) + '</span>'; }).join('') +
      '<svg class="trophy" viewBox="0 0 120 140" aria-hidden="true"><path d="M30 12h60v30a30 30 0 0 1-60 0z" fill="#f6c343" stroke="#b07a00" stroke-width="4"/><path d="M30 20H14a14 14 0 0 0 16 26M90 20h16a14 14 0 0 1-16 26" fill="none" stroke="#b07a00" stroke-width="5"/><rect x="52" y="72" width="16" height="22" fill="#e0a92a"/><rect x="34" y="94" width="52" height="16" rx="4" fill="#410099"/><rect x="26" y="110" width="68" height="14" rx="4" fill="#33007a"/><path d="M60 22l5 10 11 1.6-8 7.8 1.9 11L60 47l-9.9 5.4 1.9-11-8-7.8L55 32z" fill="#fff"/></svg></div>' +
      '<div class="trophy-card"><p class="badge-scr__k">All 18 activities complete</p><h2 class="badge-scr__h">Little Life Champion</h2><p class="badge-scr__p">Press <b>Submit &amp; See Results</b> to finish your passport.</p></div></div>';
    App.Sound.play('badge'); App.confetti(stage.firstChild, 90);
    return { cta: function () { return { label: 'Submit & See Results', go: true, submit: true }; } };
  };

  Screens.report = function (stage) {
    var s = App.State.get(), r = App.evaluate();
    workspace.classList.add('is-full');
    setTitle('Champion’s Report', '');
    var ilmChar = { L1LS09: 'adele', L1LS10: 'aaron', L1LS11: 'sam', L1LS12: 'noah', L1LS13: 'nayla', L1LS14: 'ralph' };
    stage.innerHTML = '<div class="report-scr">' +
      '<div class="rep-hero"><div class="rep-crest rep-crest--' + r.bandObj.band.toLowerCase() + '"><b>' + r.totalRankPoints + '</b><span>of ' + r.maxRankPoints + '</span><small>Rank Points</small></div>' +
        '<p class="rep-band">' + esc(r.bandObj.band) + ' band</p><h2 class="rep-title">' + esc(r.bandObj.title) + '</h2>' +
        '<p class="rep-sub">' + r.percent + '% · ' + r.totalCorrect + ' of ' + r.totalQuestions + ' activities correct · ' + Math.round(r.durationSec / 60) + ' min</p>' +
        '<div class="rep-badges">' + [1, 2, 3].map(function (n) { return App.badgeSvg(n, s.badges.indexOf(n) > -1, 54); }).join('') + '</div></div>' +
      '<div class="rep-panel"><h3>Skills explored</h3>' + r.byIlm.map(function (b) {
        var c = App.CHARS[ilmChar[b.code]];
        return '<div class="rep-row">' + img(c.img, c.name, 'rep-row__face') + '<div class="rep-row__t"><b>' + esc(b.name) + '</b><span class="bar"><i style="width:' + (b.rankPoints / b.maxRankPoints * 100) + '%"></i></span></div><span class="rep-row__n">' + b.rankPoints + '/' + b.maxRankPoints + '</span></div>';
      }).join('') + '</div>' +
      '<div class="rep-panel rep-panel--sm"><h3>Thinking levels</h3>' + Object.keys(r.byThinking).map(function (k) {
        var t = r.byThinking[k];
        return '<div class="rep-tl"><span>' + esc(t.label) + '</span><span class="bar"><i style="width:' + (t.maxRankPoints ? t.rankPoints / t.maxRankPoints * 100 : 0) + '%"></i></span><b>' + t.correct + '/' + t.total + '</b></div>';
      }).join('') + '<p class="rep-mode">Result sent · mode: ' + App.LMS.mode() + '</p><button type="button" class="btn btn--ghost btn--sm" id="btnPayload">View result data</button></div>' +
      '</div>';
    $('btnPayload').addEventListener('click', function () { $('payloadView').textContent = JSON.stringify(r.payload, null, 2); openModal('modalPayload'); });
    App.Voice.say('report', App.DIALOGUE.report.lines[0], 'coordinator');
    /* with an LMS connected the attempt is final; on its own the game can be replayed */
    return { cta: function () { return App.LMS.mode() === 'standalone' ? { label: 'Play Again', restart: true } : null; } };
  };

  /* ---------------- navigation ---------------- */
  var Nav = {
    go: function (d) {
      var s = App.State.get();
      s.step = Math.max(0, Math.min(App.FLOW.length - 1, s.step + d));
      line = 0; this.mount();
    },
    mount: function () {
      var s = App.State.get(), step = App.FLOW[s.step];
      App.Voice.stop();
      appEl.setAttribute('data-zone', step.zone || '');
      host.innerHTML = ''; $('listenBar').hidden = true;
      setTask('');
      var stage = App.el('section', 'stage stage--' + step.type + (App.reduced() ? '' : ' stage-enter'));
      host.appendChild(stage);
      view = Screens[step.type](stage, step) || {};
      renderProgress(step);
      this.refresh();
    },
    refresh: function () {
      var c = view && view.cta ? view.cta() : null;
      btnNext.hidden = !c;
      if (c) {
        btnNextLabel.textContent = c.label;
        btnNext.disabled = c.enabled === false;
        btnNext.classList.toggle('is-ready', c.enabled !== false);
      }
      $('btnRestart').hidden = App.State.get().submitted && App.LMS.mode() !== 'standalone';
      renderBadges();
    },
    next: function () {
      var c = view && view.cta ? view.cta() : null;
      if (!c || c.enabled === false) return;
      if (c.restart) { restartAll(); return; }
      if (c.act && !c.go) { App.Sound.play('tap'); c.act(); return; }
      if (this._locking) return;
      if (c.lock) {
        App.State.lock(c.lock); App.Sound.play('lock'); App.Voice.stop();
        if (view.onLock) {
          var self = this; this._locking = true; btnNext.disabled = true; btnNext.classList.remove('is-ready'); view.onLock();
          this._timer = setTimeout(function () { self._locking = false; self.go(+1); }, App.reduced() ? 900 : 1700);
          return;
        }
      }
      else App.Sound.play('whoosh');
      if (c.submit) {
        var s = App.State.get(); s.submittedAt = new Date().toISOString(); s.submitted = true;
        App.LMS.submit(App.evaluate());
      }
      this.go(+1);
    }
  };
  App.Nav = Nav;

  function restartAll() {
    App.Voice.stop(); clearTimeout(Nav._timer); Nav._locking = false;
    App.State.resetAll();
    Nav.mount(); renderBadges(); paintSound();
  }

  /* ---------------- header tools ---------------- */
  function paintSound() {
    var m = App.State.get().muted, b = $('btnSound');
    b.classList.toggle('is-muted', m); b.setAttribute('aria-pressed', m ? 'true' : 'false');
    b.setAttribute('aria-label', m ? 'Turn sound on' : 'Mute sound'); b.setAttribute('data-tip', m ? 'Sound off' : 'Sound on');
  }
  function openModal(id) { var m = $(id); m.hidden = false; App.pop(m.firstElementChild); m.querySelector('button').focus(); }
  function closeModals() { document.querySelectorAll('.modal').forEach(function (m) { m.hidden = true; }); }

  var restartArmed = false, restartTimer = null;
  function initTools() {
    $('btnSound').addEventListener('click', function () { var s = App.State.get(); s.muted = !s.muted; if (s.muted) App.Voice.hush(); App.BGM.sync(); paintSound(); App.Sound.play('tap'); });
    $('btnHelp').addEventListener('click', function () { openModal('modalHelp'); });
    $('btnRestart').addEventListener('click', function () {
      var b = $('btnRestart');
      if (!restartArmed) {
        restartArmed = true; b.classList.add('is-armed'); b.setAttribute('data-tip', 'Click again to start over'); showTip(b);
        restartTimer = setTimeout(function () { restartArmed = false; b.classList.remove('is-armed'); b.setAttribute('data-tip', 'Start over'); hideTip(); }, 3000);
        return;
      }
      clearTimeout(restartTimer); restartArmed = false; b.classList.remove('is-armed'); b.setAttribute('data-tip', 'Start over'); hideTip();
      restartAll();
    });
    document.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', closeModals); });
    $('btnCopy').addEventListener('click', function () { try { navigator.clipboard.writeText($('payloadView').textContent); $('btnCopy').textContent = 'Copied!'; } catch (e) { /* ignore */ } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModals(); });
    paintSound();
  }

  /* tooltips for icon buttons (same behaviour as the sample) */
  var tipEl;
  function showTip(t) {
    tipEl.textContent = t.getAttribute('data-tip'); tipEl.classList.add('is-show');
    var r = t.getBoundingClientRect(), tw = tipEl.offsetWidth;
    tipEl.style.left = Math.max(6, Math.min(innerWidth - tw - 6, r.left + r.width / 2 - tw / 2)) + 'px';
    tipEl.style.top = (r.bottom + 8) + 'px';
  }
  function hideTip() { tipEl.classList.remove('is-show'); }
  function initTips() {
    tipEl = $('tooltip');
    document.addEventListener('pointerover', function (e) { var t = e.target.closest && e.target.closest('[data-tip]'); if (t && e.pointerType === 'mouse') showTip(t); });
    document.addEventListener('pointerout', function (e) { var t = e.target.closest && e.target.closest('[data-tip]'); if (t) hideTip(); });
  }

  /* ---------------- boot ---------------- */
  function logoIntro(done) {
    var target = document.querySelector('.topbar__logo');
    if (App.reduced()) { done(); return; }
    var splash = App.el('div', 'splash'), logo = App.el('img', 'splash__logo');
    logo.src = target.getAttribute('src'); logo.alt = '';
    splash.appendChild(logo); document.body.appendChild(splash);
    appEl.classList.add('is-booting'); target.style.visibility = 'hidden';
    var finished = false;
    function finish() { if (finished) return; finished = true; splash.remove(); appEl.classList.remove('is-booting'); target.style.visibility = ''; done(); }
    function start() {
      var tr = target.getBoundingClientRect(), lr = logo.getBoundingClientRect();
      var dx = (tr.left + tr.width / 2) - (lr.left + lr.width / 2), dy = (tr.top + tr.height / 2) - (lr.top + lr.height / 2), sc = tr.height / lr.height;
      logo.animate([{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1)', opacity: 1, offset: .3 }, { transform: 'scale(1)', opacity: 1, offset: .55 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sc + ')', opacity: 1 }],
        { duration: 2000, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }).onfinish = finish;
      splash.animate([{ backgroundColor: 'rgba(255,255,255,1)' }, { backgroundColor: 'rgba(255,255,255,1)', offset: .55 }, { backgroundColor: 'rgba(255,255,255,0)' }], { duration: 2000, fill: 'forwards' });
      setTimeout(finish, 2600);
    }
    if (logo.complete) start(); else { logo.onload = start; logo.onerror = finish; }
  }

  function boot() {
    host = $('stageHost'); titleEl = $('stageTitle'); kickerEl = $('stageKicker'); taskEl = $('taskText');
    btnNext = $('btnNext'); btnNextLabel = $('btnNextLabel'); workspace = $('workspace'); appEl = $('app');
    App.fit(); window.addEventListener('resize', App.fit);
    document.addEventListener('dragstart', function (e) { e.preventDefault(); });
    App.LMS.init();
    btnNext.addEventListener('click', function () { if (btnNext._busy) return; btnNext._busy = true; setTimeout(function () { btnNext._busy = false; }, 350); Nav.next(); });
    initTools(); initTips();
    App.BGM.start();
    logoIntro(function () { Nav.mount(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
