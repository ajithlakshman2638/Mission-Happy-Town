/* ==========================================================
   missions.js - the 18 activities of Mission Happy Town.
   Each builder gets (play, q, api): play = the play area,
   q = the question (content.js), api.get / api.set = the saved
   response as original option positions. Options are always shown
   word-for-word. Nothing here shows whether a choice is right.
   ========================================================== */
(function () {
  'use strict';
  var App = window.App, esc = App.esc, img = App.img, M = App.Missions = [];
  function obj(n, cls) { return img('Objects/' + n + '.png', '', cls); }
  function kid(n, cls) { return img('Characters/' + n + '.png', '', cls); }
  function one(api) { var a = api.get(); return Array.isArray(a) && a.length ? a[0] : null; }

  /* a choice card: pickable button */
  function opt(q, oi, sel, inner) {
    return '<div class="opt' + (sel ? ' is-picked' : '') + '"><button type="button" class="pick' + (sel ? ' is-picked' : '') + '" data-drag="' + oi + '" aria-pressed="' + !!sel + '">' + inner + '</button></div>';
  }
  function label(t) { return '<span class="pick__label">' + esc(t) + '</span>'; }
  function zoneAttrs(id, text) { return ' data-drop="' + id + '" tabindex="0" role="button" aria-label="' + esc(text) + '"'; }

  /* draw, keeping keyboard focus on the same control */
  function paint(play, html) {
    var f = document.activeElement, key = null;
    if (f && play.contains(f)) {
      ['data-drag', 'data-drop'].some(function (k) {
        if (!f.hasAttribute(k)) return false;
        key = '[' + k + '="' + f.getAttribute(k) + '"]'; return true;
      });
    }
    play.innerHTML = html;
    if (key) { var n = play.querySelector(key); if (n) n.focus({ preventScroll: true }); }
  }

  /* ONE choice: tap a card, or drag it onto the target */
  function single(play, q, api, cfg) {
    var order = App.order(q, q.options.length);
    function render() {
      var sel = one(api);
      paint(play, '<div class="m m--' + cfg.cls + '"><div class="m-target" data-drop="target">' + cfg.target(sel, sel != null ? q.options[sel] : '') + '</div>' +
        '<div class="m-tray m-tray--' + order.length + '">' + order.map(function (oi, i) { return opt(q, oi, sel === oi, cfg.option(oi, i)); }).join('') + '</div></div>');
    }
    function choose(id) { App.Sound.play('place'); api.set([+id]); render(); }
    App.DnD(play, { onTapItem: function (id) { choose(id); return true; }, onDrop: choose });
    render();
  }

  /* ONE thing to move, several places to put it (data-drag="it") */
  function placeOne(play, q, api, draw) {
    var order = App.order(q, q.options.length);
    function render() { paint(play, draw(one(api), order)); }
    function put(z) { App.Sound.play('place'); api.set(z === 'home' ? undefined : [+z]); render(); }
    App.DnD(play, {
      onDrop: function (id, z) { put(z); },
      onTapZone: function (z) { if (z !== 'home') put(z); }
    });
    render();
  }

  /* TWO choices: shared add / take-off rule */
  function toggler(api, render, fullText) {
    return function (oi, fromDrop) {
      var a = (api.get() || []).slice(), at = a.indexOf(oi);
      if (at > -1) { if (fromDrop) return; a.splice(at, 1); App.Sound.play('tap'); }
      else if (a.length >= 2) { render(fullText); return; }
      else { a.push(oi); App.Sound.play('place'); }
      api.set(a); render();
    };
  }

  /* ======================= MILESTONE 1 ======================= */

  /* 1 Household Helper: three places in one house picture */
  M[0] = function (play, q, api) {
    function render() {
      var sel = one(api);
      paint(play, '<div class="m m--house"><div class="house" style="background-image:url(' + App.IMG + 'Scenes/house.jpg)">' +
        (sel != null ? '<div class="house__adele house__adele--' + sel + '">' + kid('adele') + '</div>' : '') +
        [0, 1, 2].map(function (oi) {
          return '<div class="house__area' + (sel === oi ? ' is-on' : '') + '"><i class="ring"></i>' + opt(q, oi, sel === oi, label(q.options[oi])) + '</div>';
        }).join('') + '</div>' +
        '<div class="hook" data-drop="target"><b class="hook__h">Adele’s Job</b><i class="hook__peg"></i>' +
        (sel != null ? '<div class="hook__card is-new">' + esc(q.options[sel]) + '</div>' : '<div class="hook__card hook__card--empty">No job card yet</div>') + '</div></div>');
    }
    function choose(id) { App.Sound.play('place'); api.set([+id]); render(); }
    App.DnD(play, { onTapItem: function (id) { choose(id); return true; }, onDrop: choose });
    render();
  };

  /* 2 Thought Balloons */
  M[1] = function (play, q, api) {
    var art = ['thought_self', 'thought_friends', 'thought_clock'];
    single(play, q, api, {
      cls: 'balloons',
      target: function (sel, t) {
        return '<div class="tie">' + (sel != null ? '<i class="tie__s"></i><div class="tie__b is-new">' + obj(art[sel]) + '<span>' + esc(t) + '</span></div>' : '<div class="tie__empty">Adele is waiting<br>for a balloon</div>') + kid('adele', 'tie__kid') + '</div>';
      },
      option: function (oi) { return '<span class="balloon">' + obj(art[oi]) + label(q.options[oi]) + '</span>'; }
    });
  };

  /* 3 Start Line: move Adele to a flag */
  M[2] = function (play, q, api) {
    var art = ['flag_heart', 'flag_basket', 'flag_feather'];
    var tok = '<button type="button" class="token" data-drag="it" data-solo aria-label="Adele">' + kid('adele') + '</button>';
    placeOne(play, q, api, function (sel, order) {
      return '<div class="m m--start"><div class="home" data-drop="home"><b>So many tasks!</b><div class="pile"><i></i><i></i><i></i><i></i></div>' +
        (sel == null ? tok + '<small>Drag Adele, or tap a flag</small>' : '<small>Adele is at a flag. You can still move her.</small>') + '</div>' +
        order.map(function (oi) {
          return '<div class="lane' + (sel === oi ? ' is-on' : '') + '"' + zoneAttrs(oi, q.options[oi]) + '>' + obj(art[oi], 'lane__flag') +
            '<div class="lane__t"><p>' + esc(q.options[oi]) + '</p></div>' +
            '<div class="lane__path">' + (sel === oi ? tok : '<i></i><i></i><i></i>') + '</div></div>';
        }).join('') + '</div>';
    });
  };

  /* 4 Healthy Power Station: plug the cable into a panel */
  M[3] = function (play, q, api) {
    var art = ['bed', 'shield', 'ball'];
    function cable(x, y) {
      var p = play.querySelector('.cable path');
      if (p) p.setAttribute('d', 'M320 200 C 440 200, ' + (x - 130) + ' ' + y + ', ' + x + ' ' + y);
    }
    function route() {
      var m = play.querySelector('.m'), g = play.querySelector('.plug'); if (!m || !g) return;
      var a = m.getBoundingClientRect(), b = g.getBoundingClientRect();
      cable((b.left - a.left) / App.scale + 6, (b.top + b.height / 2 - a.top) / App.scale);
    }
    var plug = '<button type="button" class="plug" data-drag="it" data-solo aria-label="Plug"><i></i><i></i></button>';
    placeOne(play, q, api, function (sel, order) {
      setTimeout(route, 0);
      return '<div class="m m--power"><svg class="cable" aria-hidden="true"><path d="M320 200"/></svg>' +
        '<div class="unit">' + obj('plate') + '<b>Balanced meal</b></div>' +
        (sel == null ? '<div class="plug-home">' + plug + '<small>Drag the plug,<br>or tap a panel</small></div>' : '') +
        '<div class="panels">' + order.map(function (oi) {
          return '<div class="panel' + (sel === oi ? ' is-on' : '') + '"' + zoneAttrs(oi, q.options[oi]) + '><span class="panel__hole">' + (sel === oi ? plug : '') + '</span>' + obj(art[oi]) + label(q.options[oi]) + '</div>';
        }).join('') + '</div></div>';
    });
    /* the cable follows the plug anywhere on screen and settles when it is let go */
    function follow(e) {
      if (!play.isConnected) { ['pointermove', 'pointerup', 'pointercancel'].forEach(function (t) { document.removeEventListener(t, follow); }); return; }
      if (e.type !== 'pointermove') { setTimeout(route, 0); return; }
      if (!play.querySelector('.plug.is-dragging')) return;
      var r = play.querySelector('.m').getBoundingClientRect();
      cable((e.clientX - r.left) / App.scale, (e.clientY - r.top) / App.scale);
    }
    ['pointermove', 'pointerup', 'pointercancel'].forEach(function (t) { document.addEventListener(t, follow); });
  };

  /* 5 Build Aaron's Day: order the carriages */
  M[4] = function (play, q, api) {
    var art = ['soup', 'breakfast', 'sleep', 'water'], n = q.options.length, order = App.order(q, n);
    function slots() { var a = api.get(); return Array.isArray(a) && a.length === n ? a.slice() : new Array(n).fill(null); }
    function car(oi) {
      return '<div class="car"><button type="button" class="tile" data-drag="' + oi + '">' + obj(art[oi]) + '<span>' + esc(q.options[oi]) + '</span></button></div>';
    }
    function render() {
      var sl = slots(), pool = order.filter(function (oi) { return sl.indexOf(oi) < 0; });
      paint(play, '<div class="m m--train"><div class="yard" data-drop="pool">' +
        (pool.length ? pool.map(car).join('') : '<p>The train is ready. Tap a carriage to take it off again.</p>') + '</div>' +
        '<div class="track"><div class="engine">' + obj('engine') + '</div>' + sl.map(function (oi, i) {
          return '<div class="dock' + (oi != null ? ' is-filled' : '') + '"' + zoneAttrs('s' + i, 'Place ' + (i + 1)) + '><b>' + (i + 1) + '</b>' + (oi != null ? car(oi) : '<span>Place here</span>') + '</div>';
        }).join('') + '</div></div>');
    }
    App.DnD(play, {
      onDrop: function (id, z) {
        var oi = +id, sl = slots(), from = sl.indexOf(oi);
        if (z === 'pool') { if (from > -1) sl[from] = null; }
        else { var to = +z.slice(1), prev = sl[to]; if (from > -1) sl[from] = prev; sl[to] = oi; }
        App.Sound.play('place'); api.set(sl); render();
      },
      onTapItem: function (id, el) {
        if (!el.closest('.dock') || play.querySelector('.is-armed')) return false;
        var sl = slots(); sl[sl.indexOf(+id)] = null; App.Sound.play('tap'); api.set(sl); render(); return true;
      }
    });
    render();
  };

  /* 6 Habit Star Chart: pick two stickers */
  M[5] = function (play, q, api) {
    var art = ['bottle', 'emptybowl', 'pillow', 'fruit'], order = App.order(q, 4);
    function render(note) {
      var a = api.get() || [];
      paint(play, '<div class="m m--chart"><div class="chart" data-drop="target"><b>Aaron’s school star chart</b><div class="chart__in">' +
        [0, 1].map(function (i) {
          return a[i] != null ? '<button type="button" class="star is-full" data-drag="' + a[i] + '" aria-label="Take off: ' + esc(q.options[a[i]]) + '">' + obj(art[a[i]]) + '<span>' + esc(q.options[a[i]]) + '</span></button>'
            : '<div class="star"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>Sticker ' + (i + 1) + '</div>';
        }).join('') + '</div></div>' +
        '<div class="m-tray">' + order.map(function (oi) { return opt(q, oi, a.indexOf(oi) > -1, obj(art[oi]) + label(q.options[oi])); }).join('') + '</div>' +
        '<p class="m-note" role="status">' + (note || '') + '</p></div>');
    }
    var toggle = toggler(api, render, 'The chart is full. Tap a sticker to take it off first.');
    App.DnD(play, { onTapItem: function (id) { toggle(+id); return true; }, onDrop: function (id) { toggle(+id, true); } });
    render();
  };

  /* ======================= MILESTONE 2 ======================= */

  /* 7 Dream Shelf */
  M[6] = function (play, q, api) {
    var art = ['jar', 'goalbox', 'hobby'];
    var note = '<button type="button" class="note" data-drag="it" data-solo><b>Sam’s note</b>Learn to swim before the summer break</button>';
    placeOne(play, q, api, function (sel, order) {
      return '<div class="m m--shelf"><div class="desk" data-drop="home">' + (sel == null ? note + '<small>Drag the note, or tap a container</small>' : '<small>The note is on the shelf. You can still move it.</small>') + '</div>' +
        '<div class="shelf">' + order.map(function (oi) {
          return '<div class="box' + (sel === oi ? ' is-on' : '') + '"' + zoneAttrs(oi, q.options[oi]) + '><div class="box__art">' + obj(art[oi]) + (sel === oi ? note : '') + '</div><b>' + esc(q.options[oi]) + '</b></div>';
        }).join('') + '</div></div>';
    });
  };

  /* 8 Planner Dial */
  M[7] = function (play, q, api) {
    var order = App.order(q, 3), last = 0, TURN = [-32, 0, 32];
    function render() {
      var sel = one(api), ang = sel != null ? TURN[order.indexOf(sel)] : 0;
      paint(play, '<div class="m m--dial"><div class="plan"><b>Sam’s swimming plan</b><p>Practise at the pool every evening after school</p><div class="plan__win">' + (sel != null ? esc(q.options[sel]) : 'Turn the dial') + '</div></div>' +
        '<div class="dial" data-drop="target"><svg viewBox="0 0 260 260" aria-hidden="true"><circle cx="130" cy="130" r="120" class="d1"/><circle cx="130" cy="130" r="98" class="d2"/>' +
        TURN.map(function (g) { return '<circle cx="130" cy="18" r="8" class="d4" transform="rotate(' + (90 + g) + ' 130 130)"/>'; }).join('') +
        '<g class="hand"><path d="M112 130L120 50 130 32 140 50 148 130z" class="d3"/></g><circle cx="130" cy="130" r="30" class="d3"/><circle cx="130" cy="130" r="12" fill="#fff"/></svg></div>' +
        '<div class="stops">' + order.map(function (oi) { return opt(q, oi, sel === oi, label(q.options[oi])); }).join('') + '</div></div>');
      var h = play.querySelector('.hand');
      h.style.transform = 'rotate(' + (90 + last) + 'deg)'; void h.getBoundingClientRect();
      h.style.transform = 'rotate(' + (90 + ang) + 'deg)'; last = ang;
    }
    function choose(id) { App.Sound.play('tap'); api.set([+id]); render(); }
    App.DnD(play, {
      onTapItem: function (id) { choose(id); return true; }, onDrop: choose,
      onTapZone: function () { var s = one(api); choose(order[s == null ? 0 : (order.indexOf(s) + 1) % 3]); }
    });
    render();
  };

  /* 9 Lane Repair */
  M[8] = function (play, q, api) {
    var art = ['speech', 'calendar', 'list'], rope = '<span class="rope"><i></i><i></i><i></i><i></i><i></i></span>';
    single(play, q, api, {
      cls: 'lane',
      target: function (sel, t) {
        return '<div class="water"><div class="swim">' + kid('sam') + '</div><div class="line">' + rope +
          (sel != null ? '<div class="gap is-full">' + obj(art[sel]) + '<span>' + esc(t) + '</span></div>' : '<div class="gap">Something is missing here</div>') + rope + '</div></div>';
      },
      option: function (oi) { return obj(art[oi]) + label(q.options[oi]); }
    });
  };

  /* 10 Club Card Machine */
  M[9] = function (play, q, api) {
    single(play, q, api, {
      cls: 'machine',
      target: function (sel, t) {
        return '<div class="printer"><div class="printer__slot"></div><div class="card"><span class="card__pic">' + kid('noah') + '</span><div><small>Science Club Card</small><b>Noah</b><p>Curious is…</p>' +
          '<em class="' + (sel != null ? 'is-new' : 'is-empty') + '">' + (sel != null ? esc(t) : 'Pull a lever') + '</em></div></div></div>';
      },
      option: function (oi) { return '<span class="lever"><i></i></span>' + label(q.options[oi]); }
    });
  };

  /* 11 Missing Piece: every piece has the same outline */
  var JIG = 'M14 14H104C96 -6 148 -6 140 14H246V70C266 62 266 112 246 104V166H14V104C-6 112 -6 62 14 70Z';
  M[10] = function (play, q, api) {
    var cols = ['#2f7fd0', '#c9502b', '#7a35b0'], order = App.order(q, 3);
    function piece(c, cls) { return '<svg class="jig ' + cls + '" viewBox="-6 -8 272 180" preserveAspectRatio="none" aria-hidden="true"><path d="' + JIG + '" fill="' + c + '"/></svg>'; }
    single(play, q, api, {
      cls: 'jigsaw',
      target: function (sel, t) {
        return '<div class="pic" style="background-image:url(' + App.IMG + 'Scenes/club.jpg)"><svg class="pic__cuts" viewBox="0 0 600 270" preserveAspectRatio="none" aria-hidden="true"><path d="M200 0V270M400 0V270M0 135H200M400 135H600"/></svg>' +
          '<div class="pic__gap">' + (sel != null ? piece(cols[order.indexOf(sel)], '') : piece('#f4effb', 'jig--empty')) + '<span>' + (sel != null ? esc(t) : 'Missing piece') + '</span></div></div>';
      },
      option: function (oi, i) { return piece(cols[i], 'jig--sm') + label(q.options[oi]); }
    });
  };

  /* 12 Robot Gear */
  var GLYPH = [
    '<path d="M-15-11h30v18h-16l-8 7v-7h-6z"/>',
    '<path d="M-14 13v-12h12v12zM2 13v-12h12v12zM-6-1v-12h12v12z"/>',
    '<path d="M-10 15v-30M-10-14h23l-6 7 6 7h-23"/>'
  ];
  function gear(oi, cls) {
    var teeth = '';
    for (var i = 0; i < 8; i++) teeth += '<rect x="-9" y="-47" width="18" height="20" rx="4" transform="rotate(' + i * 45 + ')"/>';
    return '<svg class="gear ' + (cls || '') + '" viewBox="-50 -50 100 100" aria-hidden="true"><g class="gear__t">' + teeth + '<circle r="36"/></g><circle r="25" fill="#fff"/><g class="gear__g">' + GLYPH[oi] + '</g></svg>';
  }
  M[11] = function (play, q, api) {
    single(play, q, api, {
      cls: 'robot',
      target: function (sel, t) {
        return '<div class="bot">' + obj('robot', 'bot__img') + '<div class="bot__hole">' + (sel != null ? gear(sel) : '') + '</div></div>' +
          '<div class="bot__say">' + (sel != null ? '<small>Noah’s puzzle-solving skills</small>' + esc(t) : 'The robot needs one gear.') + '</div>';
      },
      option: function (oi) { return gear(oi) + label(q.options[oi]); }
    });
  };

  /* ======================= MILESTONE 3 ======================= */

  /* 13 Emotion Mirror */
  M[12] = function (play, q, api) {
    var art = ['mood_proud', 'mood_grateful', 'mood_love'];
    function mirror(oi) { return '<span class="mirror">' + obj(art[oi]) + '</span>'; }
    single(play, q, api, {
      cls: 'mirrors',
      target: function (sel) {
        return '<div class="hold">' + kid('nayla', 'hold__kid') + (sel != null ? '<div class="hold__m is-new">' + mirror(sel) + '</div>' : '<div class="hold__m hold__m--empty">Hold up a mirror</div>') + '</div>';
      },
      option: function (oi) { return mirror(oi) + label(q.options[oi]); }
    });
  };

  /* 14 Connect the Feelings: five cards, five pads */
  M[13] = function (play, q, api) {
    var L = q.leftItems.length, order = App.order(q, L);
    function slots() { var a = api.get(); return Array.isArray(a) && a.length === L ? a.slice() : new Array(L).fill(null); }
    function card(li) {
      return '<div class="fcard"><button type="button" class="tile" data-drag="' + li + '">' + img('Objects/feel_' + li + '.jpg', '') + '<span>' + esc(q.leftItems[li]) + '</span></button></div>';
    }
    /* label icons only explain the five map words; ribbons join each area to Nayla */
    var ICON = [
      '<circle cx="12" cy="12" r="8.5"/><path d="M8.2 14c1.8 2.6 5.800 2.600 7.600 0M9 9.500v.1M15 9.500v.1"/>',
      '<path d="M13.500 3L6 13.500h5L10.500 21 18 10.500h-5z"/>',
      '<circle cx="12" cy="5.500" r="2.600"/><path d="M5.500 10.500L12 11l6.500-.5M12 11v4.500M12 15.500L9 21M12 15.500L15 21"/>',
      '<path d="M7.500 16.500a4 4 0 0 1-.4-8 5 5 0 0 1 9.600-.6 4.300 4.300 0 0 1-.4 8.600zM7 20.500h.1"/>',
      '<path d="M8 12V6.500a1.500 1.500 0 0 1 3 0V11V4.500a1.500 1.500 0 0 1 3 0V11V6a1.500 1.500 0 0 1 3 0v8c0 4-2.200 6.500-5.500 6.500-3 0-4.500-1.800-6-4.500l-1.300-2.500a1.400 1.400 0 0 1 2.400-1.400z"/>'
    ];
    var ROPE = ['M50 25H28', 'M46 30C40 48 38 60 30 70', 'M50 30V60', 'M50 25H72', 'M54 30C60 48 62 60 70 70'];
    var HEART = 'M100 174C40 134 6 100 6 58C6 26 30 8 56 8C76 8 92 18 100 34C108 18 124 8 144 8C170 8 194 26 194 58C194 100 160 134 100 174Z';
    function render() {
      var sl = slots(), n = sl.filter(function (x) { return x != null; }).length;
      paint(play, '<div class="m m--feel"><div class="fpool" data-drop="pool">' + order.map(function (li) {
        return sl[li] == null ? card(li) : '<div class="fcard fcard--gone" aria-hidden="true"></div>';
      }).join('') + '</div>' +
        '<div class="fmap"><svg class="fmap__ropes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
        ROPE.map(function (d, oi) { return '<path class="rope-' + oi + (sl.indexOf(oi) > -1 ? ' is-on' : '') + '" d="' + d + '"/>'; }).join('') + '</svg>' +
        '<div class="fheart"><svg viewBox="0 0 200 180" aria-hidden="true"><defs><clipPath id="fhClip"><path d="' + HEART + '"/></clipPath></defs><path d="' + HEART + '" class="fh1"/>' +
        '<rect clip-path="url(#fhClip)" class="fh2" x="0" y="' + (180 - n * 36) + '" width="200" height="180"/><path d="' + HEART + '" class="fh3"/></svg>' + kid('nayla') +
        '<b role="status">' + n + ' of ' + L + ' cards</b></div>' +
        q.options.map(function (o, oi) {
          var li = sl.indexOf(oi);
          return '<div class="pad pad--' + oi + (li > -1 ? ' is-filled' : '') + '"' + zoneAttrs('o' + oi, o) + '><div class="pad__h"><i><svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[oi] + '</svg></i><b>' + esc(o) + '</b></div>' + (li > -1 ? card(li) : '<span class="pad__e">Place a card</span>') + '</div>';
        }).join('') + '</div></div>');
    }
    App.DnD(play, {
      onDrop: function (id, z) {
        var li = +id, sl = slots();
        if (z === 'pool') sl[li] = null;
        else { var oi = +z.slice(1), was = sl.indexOf(oi), from = sl[li]; if (was > -1 && was !== li) sl[was] = from; sl[li] = oi; }
        App.Sound.play('place'); api.set(sl); render();
      },
      onTapItem: function (id, el) {
        if (!el.closest('.pad') || play.querySelector('.is-armed')) return false;
        var sl = slots(); sl[+id] = null; App.Sound.play('tap'); api.set(sl); render(); return true;
      }
    });
    render();
  };

  /* 15 Kindness Comic: whole strips, never separate panels */
  M[14] = function (play, q, api) {
    var strip = [['share', 'grateful', 'return'], ['share', 'grateful', 'quiet'], ['share', 'proud', 'thank']];
    function panels(oi) { return '<span class="strip">' + strip[oi].map(function (p) { return img('Objects/comic_' + p + '.jpg', ''); }).join('') + '</span>'; }
    single(play, q, api, {
      cls: 'comic',
      target: function (sel, t) {
        return '<div class="page"><b>Nayla’s Kindness Comic</b>' + (sel != null ? '<div>' + panels(sel) + '<p>' + esc(t) + '</p></div>' : '<div class="page__e">Choose a strip to read it here</div>') + '</div>';
      },
      option: function (oi) { return panels(oi) + label(q.options[oi]); }
    });
  };

  /* 16 Book Return: True stays left, False stays right */
  M[15] = function (play, q, api) {
    var book = '<button type="button" class="book" data-drag="it" data-solo><span>Taking care of shared spaces like libraries is only the librarian’s job.</span></button>';
    placeOne(play, q, api, function (sel) {
      return '<div class="m m--return"><div class="desk" data-drop="home">' + (sel == null ? book + '<small>Drag the book, or tap a slot</small>' : '<small>The book is in the slot. You can still move it.</small>') + '</div><div class="slots">' +
        [0, 1].map(function (oi) {
          return '<div class="slot' + (sel === oi ? ' is-on' : '') + '"' + zoneAttrs(oi, q.options[oi]) + '><b>' + esc(q.options[oi]) + '</b><div class="slot__m">' + (sel === oi ? book : '') + '</div></div>';
        }).join('') + '</div></div>';
    });
  };

  /* 17 Ralph's Promise */
  M[16] = function (play, q, api) {
    var lead = 'Ralph decides to help reorganise the library because ';
    single(play, q, api, {
      cls: 'popup',
      target: function (sel, t) {
        return '<div class="pop"><div class="pop__l">' + kid('ralph') + '</div><div class="pop__r"><p>' + esc(lead) + (sel != null ? '<mark>' + esc(t) + '</mark>' : '<i>Place a ribbon here</i>') + '</p></div></div>';
      },
      option: function (oi) { return label(q.options[oi]); }
    });
  };

  /* 18 Library Rescue: two helper badges on four ideas */
  M[17] = function (play, q, api) {
    var art = ['readers', 'sort', 'report', 'teacher'];
    var bd = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="#f6a800" stroke="#fff" stroke-width="4"/><path d="M15 25v-7a2.5 2.5 0 0 1 5 0v-3a2.5 2.5 0 0 1 5 0v1a2.5 2.5 0 0 1 5 0v3a2.3 2.3 0 0 1 4 0v9c0 6-4 9-9 9-6 0-10-5-10-12z" fill="#fff"/></svg>';
    function render(note) {
      var a = api.get() || [];
      paint(play, '<div class="m m--rescue"><div class="badges"><b>Helper badges</b>' +
        [0, 1].map(function (i) { return i < 2 - a.length ? '<button type="button" class="hb" data-drag="b' + i + '" aria-label="Helper badge">' + bd + '</button>' : '<span class="hb hb--used"></span>'; }).join('') +
        '<p role="status">' + (note || (a.length === 2 ? 'Both badges are placed. Tap an idea to take its badge back.' : 'Drag a badge to an idea, or tap the idea.')) + '</p></div><div class="ideas">' +
        [0, 1, 2, 3].map(function (oi) {
          var on = a.indexOf(oi) > -1;
          return '<div class="idea' + (on ? ' is-on' : '') + '"' + zoneAttrs(oi, q.options[oi]) + ' aria-pressed="' + on + '">' + img('Objects/rescue_' + art[oi] + '.jpg', '') + '<p>' + esc(q.options[oi]) + '</p>' + (on ? '<span class="idea__b">' + bd + '</span>' : '') + '</div>';
        }).join('') + '</div></div>');
    }
    var toggle = toggler(api, render, 'Both badges are placed. Tap an idea to take its badge back first.');
    App.DnD(play, { onDrop: function (id, z) { toggle(+z, true); }, onTapZone: function (z) { toggle(+z); } });
    render();
  };
})();
