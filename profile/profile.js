/* Flivanto neu – Profil / Freunde / Posteingang / Dating
   Regeln: nur echte, registrierte Nutzer; keine erfundenen Zahlen
   (Fehler = „–“, echte 0 bleibt 0); Admins nie erkennbar (Rolle wird
   nie angezeigt); Stadt nur bei ausdruecklichem Opt-in; Dating nur
   mit selbst erstelltem Profil + aktivierter Stadt/grobem Standort,
   Dating-Einstieg ist immer sichtbar, Inhalte erst nach selbst erstelltem Profil; Chat nur nach Match. */
(function () {
  'use strict';
  var root = document.getElementById('flv-profile-root');
  if (!root) return;
  var API = (root.getAttribute('data-api-base') || '/api').replace(/\/$/, '');
  var $ = function (s, el) { return (el || root).querySelector(s); };
  var state = { me: null, dating: null, friendsTab: 'friends', inboxTab: 'activity',
                chat: null, chatPoll: null, cards: [], cardIdx: 0, loaded: {} };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function toast(msg) {
    var t = $('#flv-toast'); t.textContent = msg; t.hidden = false;
    clearTimeout(t._h); t._h = setTimeout(function () { t.hidden = true; }, 3400);
  }
  function api(path, opts) {
    opts = opts || {};
    return fetch(API + path, {
      method: opts.method || 'GET', credentials: 'same-origin',
      headers: Object.assign({ 'x-flivanto-csrf': '1' }, opts.body ? { 'Content-Type': 'application/json' } : {}),
      body: opts.body ? JSON.stringify(opts.body) : undefined
    }).then(function (r) {
      return r.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) { /* kein JSON */ }
        if (!data) throw new Error('Server gerade nicht erreichbar. Bitte erneut versuchen.');
        if (!r.ok || data.ok === false) {
          var err = new Error(data.error || 'Das hat nicht geklappt.');
          err.code = data.code || null; err.status = r.status; throw err;
        }
        return data;
      });
    }, function () {
      throw new Error('Keine Verbindung. Bitte prüfe dein Internet und versuche es erneut.');
    });
  }
  function initial(name) { return esc((String(name || '?').trim()[0] || '?').toUpperCase()); }
  function avatar(u, sm) {
    var name = u.display_name || u.username || '?';
    var url = u.avatar_url && /^(https:\/\/|\/(?!\/))/.test(u.avatar_url) ? u.avatar_url : null;
    return '<div class="flv-ava' + (sm ? ' sm' : '') + '">' +
      (url ? '<img alt="" src="' + esc(url) + '">' : initial(name)) + '</div>';
  }
  function when(ts) {
    if (!ts) return '';
    var d = new Date(String(ts).replace(' ', 'T') + (/Z|[+-]\d\d:?\d\d$/.test(ts) ? '' : 'Z'));
    if (isNaN(d)) return '';
    var diff = (Date.now() - d.getTime()) / 1000;
    if (diff < 60) return 'jetzt';
    if (diff < 3600) return Math.floor(diff / 60) + ' Min.';
    if (diff < 86400) return Math.floor(diff / 3600) + ' Std.';
    return d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }
  function empty(icon, text) {
    return '<div class="flv-card flv-empty"><span class="big">' + icon + '</span>' + esc(text) + '</div>';
  }
  function loading(el) { el.innerHTML = '<div class="flv-load">Lädt …</div>'; }
  function fail(el, e, view) {
    el.innerHTML = empty('⚠️', e && e.status === 401
      ? 'Bitte melde dich an, um das zu sehen.'
      : (e && e.message) || 'Das hat nicht geklappt.') +
      (view ? '<div class="flv-row"><button class="flv-btn" data-retry="' + view +
        '">Erneut versuchen</button></div>' : '');
    var b = el.querySelector('[data-retry]');
    if (b) b.addEventListener('click', function () { refresh(view); });
  }

  /* Snapshot 32: Zeichenzähler an Formularfeldern (data-count-for). */
  function bindCounters(scope) {
    (scope || root).querySelectorAll('[data-count-for]').forEach(function (out) {
      var input = document.getElementById(out.getAttribute('data-count-for'));
      if (!input || !input.maxLength || input.maxLength < 0) return;
      var sync = function () {
        out.textContent = input.value.length + '/' + input.maxLength;
      };
      input.addEventListener('input', sync); sync();
    });
  }

  /* ---------- Nachrichtenblasen-Designs (Snapshot 22) ----------
     IDs: standard | frog | capybara | fire | heart | neon.
     Schnittstelle fuer Backend/Hook (KI4):
     - Anzeige: data-bubble-design am Chat (#flv-chat-card), am Root und
       an jeder Blase (.flv-msg). Kommt pro Nachricht m.bubble_design vom
       Server, gewinnt das fuer diese Blase (data-bubble-explicit="1") und
       wird von der Chat-Auswahl nicht ueberschrieben.
     - Startwert im Chat: r.bubble_design (GET /messages) oder
       conv.bubble_design (GET /inbox), sonst lokal gespeicherte Auswahl
       pro Chat, sonst zuletzt gewaehltes Design, sonst "standard".
     - Aenderung: setBubbleDesign(id, {matchId, source}) setzt DOM,
       speichert lokal (localStorage, pro Chat + als Vorgabe) und meldet:
       CustomEvent "flivanto:bubble-design" (bubbles, detail:
       {design, previous, match_id, source}) am Root sowie, falls gesetzt,
       window.FlivantoHooks.onBubbleDesignChange(detail) (Promise ok,
       Fehler = Hinweis, lokale Auswahl bleibt). So kann KI4 das Design
       ans Backend haengen, ohne dass hier ein toter Endpunkt gerufen wird.
     - Auch als window.setBubbleDesign / FlivantoProfile.setBubbleDesign. */
  var BUBBLE_DESIGNS = [
    { id: 'standard', label: 'Standard', icon: '💬' },
    { id: 'frog', label: 'Frosch', icon: '🐸' },
    { id: 'capybara', label: 'Capybara', icon: '🦫' },
    { id: 'fire', label: 'Feuer', icon: '🔥' },
    { id: 'heart', label: 'Herz', icon: '💗' },
    { id: 'neon', label: 'Neon', icon: '⚡' }
  ];
  var bubbleState = { design: 'standard', matchId: null };
  function bubbleId(id) {
    if (id && typeof id === 'object') id = id.preset;
    id = String(id || '');
    if (id === 'flame') id = 'fire';
    if (id === 'forest') id = 'frog';
    if (id === 'candy') id = 'heart';
    return BUBBLE_DESIGNS.some(function (d) { return d.id === id; }) ? id : 'standard';
  }
  function bubbleMeta(id) {
    return BUBBLE_DESIGNS.filter(function (d) { return d.id === bubbleId(id); })[0];
  }
  function readStoredBubble(matchId) {
    try {
      return localStorage.getItem('flivanto:bubble-design:' + (matchId || 'global')) ||
        localStorage.getItem('flivanto:bubble-design:global');
    } catch (e) { return null; }
  }
  function storeBubble(design, matchId, alsoGlobal) {
    try {
      if (matchId) localStorage.setItem('flivanto:bubble-design:' + matchId, design);
      if (alsoGlobal || !matchId) localStorage.setItem('flivanto:bubble-design:global', design);
    } catch (e) { /* z. B. privater Modus: Auswahl gilt dann nur fuer die Sitzung */ }
  }
  function setBubbleDesign(design, opts) {
    opts = opts || {};
    design = bubbleId(design);
    var previous = bubbleState.design;
    var matchId = opts.matchId != null ? Number(opts.matchId)
      : (bubbleState.matchId != null ? bubbleState.matchId
        : (state.chat ? Number(state.chat.match_id) : null));
    bubbleState.design = design;
    if (matchId) bubbleState.matchId = matchId;
    root.setAttribute('data-bubble-design', design);
    var card = $('#flv-chat-card');
    if (card) card.setAttribute('data-bubble-design', design);
    var preview = $('#flv-bubble-preview');
    if (preview) preview.setAttribute('data-bubble-design', design);
    /* Bestehende Nachrichten behalten ihr gespeichertes Design. */
    root.querySelectorAll('[data-bubble-option]').forEach(function (b) {
      var on = b.getAttribute('data-bubble-option') === design;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var cur = $('#flv-bubble-current');
    if (cur) cur.textContent = bubbleMeta(design).icon + ' ' + bubbleMeta(design).label;
    if (opts.persist !== false) storeBubble(design, matchId, opts.storeGlobal !== false);
    if (!opts.silent) {
      var detail = { design: design, previous: previous, match_id: matchId,
                     source: opts.source || 'api' };
      root.dispatchEvent(new CustomEvent('flivanto:bubble-design',
        { bubbles: true, detail: detail }));
      if (opts.persist !== false && opts.source !== 'load') {
        api('/me/bubble-design', { method: 'PUT', body: { preset: design } })
          .catch(function () { toast('Design konnte nicht auf dem Server gespeichert werden.'); });
      }
      var hook = window.FlivantoHooks && window.FlivantoHooks.onBubbleDesignChange;
      if (typeof hook === 'function') {
        try {
          var p = hook(detail);
          if (p && p.catch) p.catch(function () {
            toast('Design hier gespeichert, Server-Speicherung hat nicht geklappt.');
          });
        } catch (e) {
          toast('Design hier gespeichert, Server-Speicherung hat nicht geklappt.');
        }
      }
    }
    return design;
  }
  function getBubbleDesign() { return bubbleState.design; }
  function bubblePickerHtml(design) {
    var opts = BUBBLE_DESIGNS.map(function (d) {
      return '<button type="button" class="flv-bubble-opt' + (d.id === design ? ' on' : '') +
        '" data-bubble-option="' + d.id + '" aria-pressed="' + (d.id === design) +
        '" aria-label="Design ' + d.label + '">' +
        '<span class="tick" aria-hidden="true">✓</span>' +
        '<span class="flv-bubble-opt-preview">' +
        '<span class="flv-msg" data-bubble-design="' + d.id + '">Hallo!</span>' +
        '<span class="flv-msg me" data-bubble-design="' + d.id + '">Hi! ✨</span></span>' +
        '<span class="lbl">' + d.icon + ' ' + d.label + '</span></button>';
    }).join('');
    return '<button type="button" class="flv-bubble-bar" id="flv-bubble-btn" ' +
      'aria-expanded="false" aria-controls="flv-bubble-picker">🎨 Nachrichten-Design: ' +
      '<b id="flv-bubble-current">' + bubbleMeta(design).icon + ' ' + bubbleMeta(design).label +
      '</b><span class="chev" id="flv-bubble-chev" aria-hidden="true">▾</span></button>' +
      '<div class="flv-bubble-picker" id="flv-bubble-picker" role="group" ' +
      'aria-label="Nachrichten-Design wählen" hidden>' +
      '<div class="flv-bubble-head"><b>Blasen-Design</b>' +
      '<button type="button" class="flv-bubble-close" id="flv-bubble-close" ' +
      'aria-label="Design-Auswahl schließen">✕</button></div>' +
      '<div class="flv-chat flv-bubble-preview" id="flv-bubble-preview" ' +
      'data-bubble-design="' + design + '">' +
      '<div class="flv-msg" data-bubble-design="' + design + '">Hey! 👋</div>' +
      '<div class="flv-msg me" data-bubble-design="' + design + '">So sehen deine Nachrichten aus ✨</div></div>' +
      '<p class="flv-bubble-note">So sieht es aus – gilt für alle deine Chats, aber nur für Nachrichten nach dem Speichern.</p>' +
      '<div class="flv-bubble-grid">' + opts + '</div></div>';
  }
  function bindBubblePicker(matchId) {
    var btn = $('#flv-bubble-btn'), picker = $('#flv-bubble-picker');
    if (!btn || !picker) return;
    var setOpen = function (open) {
      picker.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      $('#flv-bubble-chev').textContent = open ? '▴' : '▾';
    };
    btn.addEventListener('click', function () { setOpen(picker.hidden); });
    $('#flv-bubble-close').addEventListener('click', function () {
      setOpen(false); btn.focus();
    });
    picker.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') { setOpen(false); btn.focus(); }
    });
    picker.querySelectorAll('[data-bubble-option]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = setBubbleDesign(b.getAttribute('data-bubble-option'),
          { matchId: matchId, source: 'picker' });
        toast(bubbleMeta(id).icon + ' ' + bubbleMeta(id).label + '-Design aktiv');
      });
    });
  }

  /* ---------- Navigation ---------- */
  function show(view) {
    if (['profile', 'friends', 'inbox', 'dating'].indexOf(view) < 0) view = 'profile';
    try { history.replaceState(null, '', location.pathname + '?view=' + view); } catch (e) {}
    root.querySelectorAll('.flv-tabs button').forEach(function (b) {
      var on = b.getAttribute('data-view') === view;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    ['profile', 'friends', 'inbox', 'dating'].forEach(function (v) {
      $('#flv-view-' + v).hidden = v !== view;
    });
    if (view !== 'inbox') stopChatPoll();
    flivoOnView(view); /* Flivo-Einstieg nur im Posteingang */
    if (!state.loaded[view]) { state.loaded[view] = true; load(view); }
  }
  root.querySelectorAll('.flv-tabs button').forEach(function (b) {
    b.addEventListener('click', function () { show(b.getAttribute('data-view')); });
  });
  /* Snapshot 32: Tabs auch mit Pfeiltasten/Home/End bedienbar. */
  var tabBar = root.querySelector('.flv-tabs');
  if (tabBar) tabBar.addEventListener('keydown', function (ev) {
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].indexOf(ev.key) < 0) return;
    var tabs = Array.prototype.slice.call(tabBar.querySelectorAll('button'));
    var i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    ev.preventDefault();
    var next = ev.key === 'Home' ? 0 : ev.key === 'End' ? tabs.length - 1
      : (i + (ev.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    show(tabs[next].getAttribute('data-view'));
    tabs[next].focus();
  });
  function load(view) {
    if (view === 'profile') loadProfile();
    if (view === 'friends') loadFriends();
    if (view === 'inbox') loadInbox();
    if (view === 'dating') loadDating();
  }
  function refresh(view) { state.loaded[view] = true; load(view); }

  /* ---------- Profil ---------- */
  function loadProfile() {
    var el = $('#flv-view-profile'); loading(el);
    Promise.all([
      api('/me'), api('/me/profile').catch(function () { return null; }),
      api('/me/stats').catch(function () { return null; }),
      api('/me/videos').catch(function () { return null; })
    ]).then(function (r) {
      var me = r[0].user || {}; state.me = me;
      var p = (r[1] && r[1].profile) || null; /* null = Laden fehlgeschlagen */
      var pv = p || {};
      var st = (r[2] && r[2].stats) || null;
      var videos = (r[3] && r[3].videos) || null;
      var num = function (v) { return st && v != null ? Number(v).toLocaleString('de-DE') : '–'; };
      var city = pv.show_city && (pv.city || me.city) ? ' · 📍 ' + esc(pv.city || me.city) : '';
      el.innerHTML =
        '<div class="flv-card flv-hero">' + avatar({ display_name: me.display_name, username: me.username, avatar_url: pv.avatar_url }) +
          '<div class="flv-name">' + esc(me.display_name || me.username || '') + '</div>' +
          '<p class="flv-user">@' + esc(me.username || '') + city + '</p>' +
          (me.bio || pv.bio ? '<p class="flv-bio">' + esc(me.bio || pv.bio) + '</p>' : '') +
          (pv.interests ? '<div class="flv-chips" style="justify-content:center">' +
            String(pv.interests).split(',').map(function (i) {
              return i.trim() ? '<span>' + esc(i.trim()) + '</span>' : ''; }).join('') + '</div>' : '') +
          '<div class="flv-stats">' +
            '<div><b>' + num(st && st.following) + '</b><span>Gefolgt</span></div>' +
            '<div><b>' + num(st && st.followers) + '</b><span>Follower</span></div>' +
            '<div><b>' + num(st && st.likes_received) + '</b><span>Likes</span></div>' +
          '</div>' +
          '<div class="flv-row"><button class="flv-btn" id="flv-edit-btn">Profil bearbeiten</button>' +
          '<button class="flv-btn alt" id="flv-share-btn">Profil teilen</button></div>' +
          '<div class="flv-row"><button class="flv-btn blue" id="flv-dating-btn">💘 ' +
          ((state.dating && state.dating.profile_created) || pv.dating_profile_created ? 'Dating öffnen' : 'Dating-Profil erstellen') +
          '</button></div>' +
          (p && (!(me.bio || pv.bio) || !pv.interests)
            ? '<p class="flv-note flv-hint">💡 ' +
              (!(me.bio || pv.bio) && !pv.interests ? 'Bio und Interessen fehlen noch'
               : !(me.bio || pv.bio) ? 'Eine Bio fehlt noch' : 'Interessen fehlen noch') +
              ' – über „Profil bearbeiten“ ergänzen.</p>' : '') +
          '<p class="flv-note">' +
          (pv.dating_profile_created
            ? '💘 Dating-Profil vorhanden – ob Dating an ist, siehst du im Dating-Bereich.'
            : '💘 Noch kein Dating-Profil. Dating geht nur mit eigenem Profil, gezeigter Stadt und grobem Standort.') +
          '</p>' +
          '<div id="flv-edit-slot"></div>' +
        '</div>' +
        '<div class="flv-card"><b>Meine Videos</b>' +
          (videos === null ? '<p class="flv-note">Videos konnten nicht geladen werden.</p>'
           : videos.length ? '<div class="flv-grid">' + videos.map(function (v) {
               var thumb = v.thumbnail_url && /^(https:\/\/|\/(?!\/))/.test(v.thumbnail_url)
                 ? '<img alt="" src="' + esc(v.thumbnail_url) + '">' : '🎬';
               return '<figure data-own-video="' + Number(v.id) + '" tabindex="0" role="button" ' +
                 'title="Video ansehen" aria-label="Video ansehen">' + thumb + '<figcaption>▶ ' +
                 (v.views == null ? '–' : Number(v.views).toLocaleString('de-DE')) +
                 (v.pinned ? ' 📌' : '') + '</figcaption></figure>';
             }).join('') + '</div>'
           : '<div class="flv-empty"><span class="big">🎬</span>Noch keine Videos.</div>') +
        '</div>';
      $('#flv-share-btn').addEventListener('click', function () {
        /* Keine oeffentliche /@-Profilseite: App-Link + Benutzername teilen,
           sonst waere der geteilte Link tot (404). */
        var text = 'Ich bin @' + (me.username || '') + ' auf Flivanto 🔥 ' + location.origin + '/';
        if (navigator.share) navigator.share({ title: 'Flivanto', text: text, url: location.origin + '/' })
          .catch(function () {});
        else if (navigator.clipboard) navigator.clipboard.writeText(text)
          .then(function () { toast('Profil-Link kopiert.'); })
          .catch(function () { toast(text); });
        else toast(text);
      });
      $('#flv-edit-btn').addEventListener('click', function () {
        if (!p) return toast('Profil konnte nicht geladen werden. Bitte erneut versuchen.');
        editForm(me, p);
      });
      $('#flv-dating-btn').addEventListener('click', function () { show('dating'); });
      el.querySelectorAll('[data-own-video]').forEach(function (f) {
        var open = function () {
          location.href = '../feed/index.html#video=' + f.getAttribute('data-own-video');
        };
        f.addEventListener('click', open);
        f.addEventListener('keydown', function (ev) {
          if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); open(); }
        });
      });
    }).catch(function (e) { fail(el, e, 'profile'); });
  }
  function editForm(me, p) {
    var slot = $('#flv-edit-slot');
    slot.innerHTML =
      '<label class="flv-label">Anzeigename <span class="flv-count" data-count-for="flv-f-name"></span></label>' +
      '<input class="flv-input" id="flv-f-name" maxlength="50" value="' + esc(me.display_name || '') + '">' +
      '<label class="flv-label">Bio <span class="flv-count" data-count-for="flv-f-bio"></span></label>' +
      '<textarea class="flv-textarea" id="flv-f-bio" maxlength="200">' + esc(me.bio || p.bio || '') + '</textarea>' +
      '<label class="flv-label">Interessen (mit Komma trennen) <span class="flv-count" data-count-for="flv-f-interests"></span></label>' +
      '<input class="flv-input" id="flv-f-interests" maxlength="200" value="' + esc(p.interests || '') + '">' +
      '<label class="flv-check"><input type="checkbox" id="flv-f-city"' + (p.show_city ? ' checked' : '') +
      '> Meine Stadt anderen zeigen (sonst bleibt sie versteckt)</label>' +
      '<p class="flv-note">Benutzername, Geburtstag und Stadt sind fest und können nicht geändert werden.</p>' +
      '<div class="flv-row"><button class="flv-btn" id="flv-f-save">Speichern</button>' +
      '<button class="flv-btn alt" id="flv-f-cancel">Abbrechen</button></div>';
    bindCounters(slot);
    $('#flv-f-name').focus();
    $('#flv-f-cancel').addEventListener('click', function () { slot.innerHTML = ''; });
    $('#flv-f-save').addEventListener('click', function (ev) {
      if (!$('#flv-f-name').value.trim()) return toast('Anzeigename darf nicht leer sein.');
      if (p.dating_visible && !$('#flv-f-city').checked &&
          !confirm('Stadt ausblenden schaltet Dating aus und beendet deine Matches und Chats. Trotzdem speichern?')) return;
      ev.target.disabled = true;
      api('/me/profile', { method: 'PATCH', body: {
        display_name: $('#flv-f-name').value.trim(),
        bio: $('#flv-f-bio').value.trim() || null,
        interests: $('#flv-f-interests').value.trim() || null,
        show_city: $('#flv-f-city').checked
      }}).then(function () { toast('Profil gespeichert.'); refresh('profile'); })
        .catch(function (e) { ev.target.disabled = false; toast(e.message); });
    });
  }

  /* ---------- Freunde ---------- */
  function personRow(u, following) {
    var st = following === 'requested' ? 'requested' : following ? 'following' : 'none';
    return '<div class="flv-person">' + avatar(u, true) +
      '<div class="who"><b>' + esc(u.display_name || u.username) + '</b>' +
      '<span>@' + esc(u.username) + (u.mutual ? ' · Freunde' : '') + '</span></div>' +
      '<button class="flv-btn sm ' + (st !== 'none' ? 'alt' : '') + '" data-follow="' +
      Number(u.user_id || u.id) + '" data-state="' + st + '">' +
      (st === 'requested' ? 'Angefragt' : st === 'following' ? 'Folge ich' : 'Folgen') +
      '</button></div>';
  }
  function bindFollow(el, after) {
    el.querySelectorAll('[data-follow]').forEach(function (b) {
      b.addEventListener('click', function () {
        var cur = b.getAttribute('data-state');
        var unfollow = cur !== 'none';
        b.disabled = true;
        api('/follow', { method: 'POST', body: {
          following_id: Number(b.getAttribute('data-follow')),
          action: unfollow ? 'unfollow' : 'follow' } })
          .then(function (r) {
            toast(r.requested ? 'Follow-Anfrage gesendet.'
              : cur === 'requested' ? 'Anfrage zurückgezogen.'
              : unfollow ? 'Entfolgt.' : 'Du folgst jetzt.');
            if (after === 'inplace') {
              /* Suchergebnisse stehen lassen, nur den Knopf umschalten. */
              var st = unfollow ? 'none' : r.requested ? 'requested' : 'following';
              b.disabled = false;
              b.setAttribute('data-state', st);
              b.classList.toggle('alt', st !== 'none');
              b.textContent = st === 'requested' ? 'Angefragt'
                : st === 'following' ? 'Folge ich' : 'Folgen';
            } else if (after) after(); else refresh('friends');
          }).catch(function (e) { b.disabled = false; toast(e.message); });
      });
    });
  }
  function loadFriends() {
    var el = $('#flv-view-friends'); loading(el);
    api('/friends').then(function (r) {
      var lists = { friends: r.friends || [], followers: r.followers || [], following: r.following || [] };
      var tab = state.friendsTab;
      var followingIds = {};
      lists.following.forEach(function (u) { followingIds[u.user_id] = true; });
      var seg = [['friends', 'Freunde'], ['followers', 'Follower'], ['following', 'Gefolgt']]
        .map(function (t) {
          return '<button data-ftab="' + t[0] + '" class="' + (tab === t[0] ? 'on' : '') + '">' +
            t[1] + ' (' + lists[t[0]].length + (lists[t[0]].length >= 200 ? '+' : '') + ')</button>';
        }).join('');
      ['friends', 'followers', 'following'].forEach(function (k) {
        lists[k] = lists[k].slice().sort(function (a, b) {
          return String(a.display_name || a.username || '')
            .localeCompare(String(b.display_name || b.username || ''), 'de');
        });
      });
      el.innerHTML =
        '<p class="flv-note" style="margin-top:14px">👥 Freunde seid ihr, wenn ihr euch gegenseitig folgt.</p>' +
        '<input class="flv-search" id="flv-f-search" type="search" placeholder="🔎 Leute suchen …" autocomplete="off">' +
        '<div id="flv-f-results"></div>' +
        '<div class="flv-seg">' + seg + '</div>' +
        '<div class="flv-card">' + (lists[tab].length
          ? lists[tab].map(function (u) { return personRow(u, !!followingIds[u.user_id]); }).join('')
          : '<div class="flv-empty"><span class="big">👥</span>' +
            (tab === 'friends' ? 'Noch keine Freunde. Freunde sind Leute, die sich gegenseitig folgen.'
             : tab === 'followers' ? 'Noch keine Follower.' : 'Du folgst noch niemandem.') + '</div>') +
        '</div>';
      el.querySelectorAll('[data-ftab]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.friendsTab = b.getAttribute('data-ftab'); refresh('friends');
        });
      });
      bindFollow(el);
      var input = $('#flv-f-search'), timer = null, searchSeq = 0;
      input.addEventListener('input', function () {
        clearTimeout(timer);
        var q = input.value.trim();
        var seq = ++searchSeq;
        if (q.length < 2) {
          $('#flv-f-results').innerHTML = q.length === 1
            ? '<p class="flv-note">Bitte mindestens 2 Zeichen eingeben.</p>' : '';
          return;
        }
        timer = setTimeout(function () {
          api('/search?q=' + encodeURIComponent(q)).then(function (r2) {
            if (seq !== searchSeq) return;
            var users = r2.users || [];
            var box = $('#flv-f-results');
            box.innerHTML = '<div class="flv-card"><b>Suche</b>' + (users.length
              ? users.map(function (u) {
                  return personRow(u, u.following_by_me ? true
                    : u.requested_by_me ? 'requested' : false);
                }).join('')
              : '<div class="flv-empty">Niemand gefunden.</div>') + '</div>';
            bindFollow(box, 'inplace');
          }).catch(function (e) { if (seq === searchSeq) toast(e.message); });
        }, 350);
      });
    }).catch(function (e) { fail(el, e, 'friends'); });
  }

  /* ---------- Posteingang ---------- */
  var ACT_ICON = { follow: '➕', follow_request: '🙋', like: '❤️', comment: '💬',
                   gift: '🎁', repost: '🔁' };
  function setUnread(n) {
    var b = $('#flv-unread');
    b.hidden = !n; b.textContent = n > 99 ? '99+' : String(n || '');
  }
  function markActivityRead(chatUnread) {
    /* Nur Aktivitaet als gelesen markieren; ungelesene Match-Nachrichten
       bleiben im Badge stehen. */
    api('/me/activity/read', { method: 'POST', body: {} })
      .then(function () { setUnread(chatUnread || 0); }).catch(function () {});
  }
  function loadInbox() {
    var el = $('#flv-view-inbox');
    if (state.chat) return loadChat(el, state.chat);
    loading(el);
    Promise.all([
      api('/me/activity').catch(function (e) { return { error: e }; }),
      api('/inbox').catch(function (e) { return { error: e, conversations: [] }; })
    ]).then(function (r) {
      var act = r[0], inbox = r[1];
      if (act.error && inbox.error) return fail(el, act.error, 'inbox');
      var tab = state.inboxTab;
      if (tab === 'activity' && !act.error) {
        setUnread(inbox.unread_total || 0);
        markActivityRead(inbox.unread_total || 0);
      } else {
        setUnread((act.unread || 0) + (inbox.unread_total || 0));
      }
      var seg = '<div class="flv-seg">' +
        '<button data-itab="activity" class="' + (tab === 'activity' ? 'on' : '') + '">Aktivität</button>' +
        '<button data-itab="chats" class="' + (tab === 'chats' ? 'on' : '') + '">Nachrichten</button></div>';
      var body = '';
      if (tab === 'activity') {
        var items = act.activity || [];
        if (act.error) body = empty('⚠️', act.error.message || 'Aktivität konnte nicht geladen werden.');
        else
        body = '<div class="flv-card">' + (items.length ? items.map(function (a) {
          var req = a.type === 'follow_request'
            ? '<div class="flv-row"><button class="flv-btn sm" data-req="accept" data-uid="' +
              Number(a.user_id) + '">Annehmen</button><button class="flv-btn sm alt" data-req="decline" data-uid="' +
              Number(a.user_id) + '">Ablehnen</button></div>' : '';
          return '<div class="flv-act"><span class="ic">' + (ACT_ICON[a.type] || '🔔') + '</span>' +
            '<div class="tx">' + esc(a.text || '') + req + '</div><time>' + when(a.created_at) + '</time></div>';
        }).join('') : '<div class="flv-empty"><span class="big">📥</span>Noch keine Aktivität.</div>') + '</div>';
      } else {
        var convs = inbox.conversations || [];
        body = inbox.error
          ? (['dating_profile_required', 'dating_not_active', 'dating_location_required']
              .indexOf(inbox.error.code) >= 0
              ? empty('💘', 'Nachrichten gibt es nur mit aktivem Dating und nach einem Match.')
              : empty('⚠️', inbox.error.message || 'Nachrichten konnten nicht geladen werden.'))
          : '<div class="flv-card">' + (convs.length ? convs.map(function (c) {
              return '<div class="flv-person" data-chat="' + Number(c.match_id) + '" style="cursor:pointer">' +
                avatar(c.user, true) + '<div class="who"><b>' +
                esc(c.user.display_name || c.user.username) + '</b><span>' +
                esc(c.last_body || 'Ihr habt ein Match! Schreib etwas.') + '</span></div>' +
                (c.unread ? '<span class="flv-badge">' + Number(c.unread) + '</span>' : '') +
                '<time style="color:var(--mut);font-size:12px">' + when(c.last_at || c.matched_at) + '</time></div>';
            }).join('') : '<div class="flv-empty"><span class="big">💬</span>Noch keine Matches.</div>') + '</div>';
      }
      el.innerHTML = seg + body;
      el.querySelectorAll('[data-itab]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.inboxTab = b.getAttribute('data-itab'); refresh('inbox');
        });
      });
      el.querySelectorAll('[data-req]').forEach(function (b) {
        b.addEventListener('click', function () {
          el.querySelectorAll('[data-req][data-uid="' + b.getAttribute('data-uid') + '"]')
            .forEach(function (x) { x.disabled = true; });
          api('/follow-requests', { method: 'POST', body: {
            user_id: Number(b.getAttribute('data-uid')), action: b.getAttribute('data-req') } })
            .then(function () { toast('Erledigt.'); refresh('inbox'); refresh('friends'); })
            .catch(function (e) {
              el.querySelectorAll('[data-req][data-uid="' + b.getAttribute('data-uid') + '"]')
                .forEach(function (x) { x.disabled = false; });
              toast(e.message);
            });
        });
      });
      el.querySelectorAll('[data-chat]').forEach(function (row) {
        row.addEventListener('click', function () {
          var id = Number(row.getAttribute('data-chat'));
          state.chat = (inbox.conversations || []).filter(function (c) {
            return Number(c.match_id) === id; })[0] || { match_id: id, user: {} };
          loadChat(el, state.chat);
        });
      });
    });
  }
  function chatMsgHtml(m) {
    return '<div class="flv-msg' + (m.mine ? ' me' : '') + '" data-bubble-design="' +
      bubbleId(m.bubble_design) + '" data-bubble-explicit="1">' + esc(m.body) + '</div>';
  }
  function stopChatPoll() {
    if (state.chatPoll) { clearInterval(state.chatPoll); state.chatPoll = null; }
  }
  function loadChat(el, conv) {
    stopChatPoll();
    loading(el);
    Promise.all([
      api('/messages?match_id=' + Number(conv.match_id)),
      api('/me/bubble-design').catch(function () { return null; })
    ]).then(function (all) {
      var r = all[0], saved = all[1];
      var msgs = r.messages || [];
      var design = bubbleId((saved && saved.bubble_design) ||
        readStoredBubble(Number(conv.match_id)) || bubbleState.design);
      el.innerHTML =
        '<div class="flv-card flv-chat-card" id="flv-chat-card" data-bubble-design="' + design + '">' +
        '<div class="flv-person" style="border:0;padding:0">' +
        '<button class="flv-btn sm alt" id="flv-chat-back">←</button>' + avatar(conv.user || {}, true) +
        '<div class="who"><b>' + esc((conv.user || {}).display_name || (conv.user || {}).username || 'Chat') +
        '</b><span>Match-Chat</span></div>' +
        '<button class="flv-btn sm alt" id="flv-chat-report" title="Melden" aria-label="Melden">⚠️</button>' +
        '<button class="flv-btn sm alt" id="flv-chat-block" title="Blockieren" aria-label="Blockieren">🚫</button>' +
        '<button class="flv-btn sm alt" id="flv-chat-menu" title="Match aufheben" aria-label="Match aufheben">•••</button></div>' +
        bubblePickerHtml(design) +
        (msgs.length >= 50
          ? '<div class="flv-row"><button class="flv-btn alt" id="flv-chat-older">Ältere Nachrichten laden</button></div>'
          : '') +
        '<div class="flv-chat" id="flv-chat-list">' + (msgs.length ? msgs.map(chatMsgHtml).join('')
          : '<div class="flv-empty">Noch keine Nachrichten. Sag Hallo!</div>') + '</div>' +
        '<form class="flv-send" id="flv-send"><input id="flv-send-input" maxlength="1000" ' +
        'placeholder="Nachricht …" autocomplete="off"><button type="submit">Senden</button></form></div>';
      window.scrollTo(0, document.body.scrollHeight);
      setBubbleDesign(design, { matchId: Number(conv.match_id), silent: true,
                                storeGlobal: false, source: 'load' });
      bindBubblePicker(Number(conv.match_id));
      api('/messages/read', { method: 'POST', body: { match_id: Number(conv.match_id) } })
        .then(function () {
          var b = $('#flv-unread');
          var cur = parseInt(b.textContent, 10) || 0;
          setUnread(Math.max(0, cur - (Number(conv.unread) || 0)));
          conv.unread = 0;
        }).catch(function () {});
      /* Neue Nachrichten des Matches live nachladen (nur anhaengen,
         Eingabefeld bleibt stehen), nur bei sichtbarer Seite. */
      state.chatPoll = setInterval(function () {
        if (document.visibilityState !== 'visible' || !state.chat ||
            Number(state.chat.match_id) !== Number(conv.match_id)) return;
        api('/messages?match_id=' + Number(conv.match_id)).then(function (r2) {
          if (!state.chat || Number(state.chat.match_id) !== Number(conv.match_id)) return;
          var known = {};
          msgs.forEach(function (m) { known[String(m.id)] = true; });
          var fresh = (r2.messages || []).filter(function (m) { return !known[String(m.id)]; });
          if (!fresh.length) return;
          msgs = msgs.concat(fresh);
          var list = $('#flv-chat-list');
          if (!list) return;
          var emptyEl = list.querySelector('.flv-empty');
          if (emptyEl) emptyEl.remove();
          list.insertAdjacentHTML('beforeend', fresh.map(chatMsgHtml).join(''));
          window.scrollTo(0, document.body.scrollHeight);
          api('/messages/read', { method: 'POST', body: { match_id: Number(conv.match_id) } })
            .catch(function () {});
        }).catch(function () { /* naechster Poll versucht es erneut */ });
      }, 5000);
      var olderBtn = $('#flv-chat-older');
      if (olderBtn) olderBtn.addEventListener('click', function () {
        if (olderBtn.disabled || !msgs.length) return;
        olderBtn.disabled = true; olderBtn.textContent = 'Lädt …';
        api('/messages?match_id=' + Number(conv.match_id) +
            '&before_id=' + Number(msgs[0].id))
          .then(function (r2) {
            var older = r2.messages || [];
            if (!older.length) { olderBtn.remove(); return; }
            msgs = older.concat(msgs);
            var list = $('#flv-chat-list');
            var y = window.scrollY, h = document.body.scrollHeight;
            list.insertAdjacentHTML('afterbegin', older.map(chatMsgHtml).join(''));
            window.scrollTo(0, y + (document.body.scrollHeight - h));
            if (older.length < 50) olderBtn.remove();
            else { olderBtn.disabled = false; olderBtn.textContent = 'Ältere Nachrichten laden'; }
          }).catch(function (e) {
            olderBtn.disabled = false; olderBtn.textContent = 'Ältere Nachrichten laden';
            toast(e.message);
          });
      });
      $('#flv-chat-back').addEventListener('click', function () {
        stopChatPoll(); state.chat = null; refresh('inbox');
      });
      $('#flv-chat-menu').addEventListener('click', function () {
        if (confirm('Match aufheben? Der Chat wird geschlossen.')) {
          api('/unmatch', { method: 'POST', body: { match_id: Number(conv.match_id) } })
            .then(function () { stopChatPoll(); state.chat = null; toast('Match aufgehoben.'); refresh('inbox'); })
            .catch(function (e) { toast(e.message); });
        }
      });
      $('#flv-chat-report').addEventListener('click', function () {
        var uid = Number((conv.user || {}).id || r.other_user_id);
        if (!uid) return toast('Melden gerade nicht möglich.');
        var reason = prompt('Warum meldest du diese Person?');
        if (!reason) return;
        api('/report', { method: 'POST', body: {
          target_user_id: uid, reason: 'other', details: reason.slice(0, 500), context: 'chat' } })
          .then(function () { toast('Meldung gesendet. Danke.'); })
          .catch(function (e) { toast(e.message); });
      });
      $('#flv-chat-block').addEventListener('click', function () {
        var uid = Number((conv.user || {}).id || r.other_user_id);
        if (!uid) return toast('Blockieren gerade nicht möglich.');
        if (!confirm('Diese Person blockieren? Match und Chat enden.')) return;
        api('/block', { method: 'POST', body: { target_user_id: uid } })
          .then(function () { stopChatPoll(); state.chat = null; toast('Blockiert.'); refresh('inbox'); })
          .catch(function (e) { toast(e.message); });
      });
      $('#flv-send').addEventListener('submit', function (ev) {
        ev.preventDefault();
        var input = $('#flv-send-input'), text = input.value.trim();
        var sendBtn = ev.target.querySelector('button[type=submit]');
        if (!text || (sendBtn && sendBtn.disabled)) return;
        if (sendBtn) sendBtn.disabled = true;
        input.value = '';
        api('/moderation/check-text', { method: 'POST', body: { text: text, context: 'chat' } })
        .then(function () {
          return api('/messages', { method: 'POST', body: {
          match_id: Number(conv.match_id), body: text,
            client_msg_id: 'c' + Date.now() + Math.random().toString(36).slice(2, 9) } });
        })
          .then(function () { loadChat(el, conv); })
          .catch(function (e) {
            input.value = text;
            if (sendBtn) sendBtn.disabled = false;
            toast(e.message);
          });
      });
    }).catch(function (e) { stopChatPoll(); state.chat = null; fail(el, e, 'inbox'); });
  }

  /* ---------- Dating ---------- */
  function datingActive(p) {
    return !!(p && p.profile_created && p.dating_visible && p.show_city && p.has_location);
  }
  function loadDating() {
    var el = $('#flv-view-dating'); loading(el);
    api('/dating/profile').then(function (r) {
      state.dating = r.profile || {};
      $('#flv-dating-tab').hidden = false; /* Einstieg immer sichtbar */
      if (!state.dating.profile_created) return datingCreate(el, false);
      if (!datingActive(state.dating)) return datingCreate(el, true);
      datingDiscover(el);
    }).catch(function (e) { fail(el, e, 'dating'); });
  }
  function datingCreate(el, exists) {
    var p = state.dating || {};
    el.innerHTML =
      '<div class="flv-card"><h2 style="margin:0 0 6px">💘 ' +
      (exists ? 'Dating ist aus' : 'Dating-Profil erstellen') + '</h2>' +
      '<p class="flv-note">Dating geht nur mit eigenem Dating-Profil. Dafür musst du deine ' +
      'Stadt zeigen und deinen groben Standort aktivieren. Genaue Adresse oder Koordinaten ' +
      'sieht niemand – nur Stadt und ungefähre Entfernung. Ohne aktives Dating sieht man ' +
      'nichts vom Dating.</p>' +
      '<ol class="flv-steps" aria-label="Schritte zum Dating">' +
      '<li id="flv-d-step-profile">1. Profil ausfüllen</li>' +
      '<li id="flv-d-step-city">2. Stadt zeigen</li>' +
      '<li id="flv-d-step-loc">3. Groben Standort aktivieren</li></ol>' +
      '<label class="flv-label">Ich bin</label><select class="flv-select" id="flv-d-gender">' +
      '<option value="">Bitte wählen</option>' +
      [['female', 'Frau'], ['male', 'Mann'], ['diverse', 'Divers']].map(function (o) {
        return '<option value="' + o[0] + '"' + (p.gender === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select>' +
      '<label class="flv-label">Ich suche</label><select class="flv-select" id="flv-d-seek">' +
      [['all', 'Alle'], ['female', 'Frauen'], ['male', 'Männer'], ['diverse', 'Divers']].map(function (o) {
        var cur = (p.preferences || {}).looking_for_gender || 'all';
        return '<option value="' + o[0] + '"' + (cur === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select>' +
      '<label class="flv-label">Über mich (Pflicht) <span class="flv-count" data-count-for="flv-d-bio"></span></label>' +
      '<textarea class="flv-textarea" id="flv-d-bio" maxlength="300" placeholder="Kurz über dich …">' +
      esc(p.bio || '') + '</textarea>' +
      '<label class="flv-label">Interessen (Pflicht, mit Komma trennen) <span class="flv-count" data-count-for="flv-d-interests"></span></label>' +
      '<input class="flv-input" id="flv-d-interests" maxlength="200" placeholder="z. B. Musik, Spiele, Natur" value="' +
      esc(p.interests || '') + '">' +
      '<label class="flv-label">Ich suche … (Pflicht, kurz) <span class="flv-count" data-count-for="flv-d-looking"></span></label>' +
      '<input class="flv-input" id="flv-d-looking" maxlength="60" placeholder="z. B. Ernsthaftes Kennenlernen" value="' +
      esc(p.looking_for || '') + '">' +
      '<div class="flv-row"><div style="flex:1"><label class="flv-label">Alter von</label>' +
      '<input class="flv-input" id="flv-d-agemin" type="number" min="18" max="120" value="' +
      esc((p.preferences || {}).age_min || 18) + '"></div>' +
      '<div style="flex:1"><label class="flv-label">bis</label>' +
      '<input class="flv-input" id="flv-d-agemax" type="number" min="18" max="120" value="' +
      esc((p.preferences || {}).age_max || 120) + '"></div>' +
      '<div style="flex:1"><label class="flv-label">Umkreis</label>' +
      '<select class="flv-select" id="flv-d-dist">' +
      [[5, '5 km'], [10, '10 km'], [25, '25 km'], [50, '50 km'], [100, '100 km'], [0, 'Überall']]
        .map(function (o) {
          var cur = (p.preferences || {}).max_distance_km;
          if (cur == null) cur = 50;
          return '<option value="' + o[0] + '"' + (Number(cur) === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
        }).join('') + '</select></div></div>' +
      '<label class="flv-check"><input type="checkbox" id="flv-d-city"' +
      (p.show_city ? ' checked' : '') + '> Ich zeige meine Stadt im Dating</label>' +
      '<label class="flv-check"><input type="checkbox" id="flv-d-loc"' +
      (p.has_location ? ' checked' : '') + '> Groben Standort aktivieren (Pflicht für Dating)</label>' +
      '<div class="flv-row"><button class="flv-btn" id="flv-d-save">' +
      (exists ? 'Dating einschalten' : 'Dating-Profil erstellen') + '</button></div>' +
      (exists ? '<div class="flv-row"><button class="flv-btn danger" id="flv-d-delete">' +
        'Dating-Profil löschen</button></div>' : '') +
      '</div>';
    bindCounters(el);
    /* Checkliste live mitführen, ohne etwas zu speichern. */
    var syncSteps = function () {
      var profileDone = !!($('#flv-d-gender').value &&
        $('#flv-d-bio').value.trim() && $('#flv-d-interests').value.trim() &&
        $('#flv-d-looking').value.trim());
      var set = function (id, done) {
        var li = $(id); if (!li) return;
        li.classList.toggle('done', !!done);
        li.textContent = (done ? '✅ ' : '') +
          li.textContent.replace(/^✅ /, '');
      };
      set('#flv-d-step-profile', profileDone);
      set('#flv-d-step-city', $('#flv-d-city').checked);
      set('#flv-d-step-loc', $('#flv-d-loc').checked);
    };
    el.querySelectorAll('input, select, textarea').forEach(function (f) {
      f.addEventListener('input', syncSteps);
      f.addEventListener('change', syncSteps);
    });
    syncSteps();
    var datingFail = function (sel, msg) {
      toast(msg);
      var f = $(sel);
      if (f) { f.focus(); f.scrollIntoView({ block: 'center' }); }
    };
    $('#flv-d-save').addEventListener('click', function (ev) {
      var gender = $('#flv-d-gender').value;
      var bio = $('#flv-d-bio').value.trim();
      var interests = $('#flv-d-interests').value.trim();
      var looking = $('#flv-d-looking').value.trim();
      var ageMin = Number($('#flv-d-agemin').value), ageMax = Number($('#flv-d-agemax').value);
      if (!gender) return datingFail('#flv-d-gender', 'Bitte wählen: Ich bin …');
      if (!bio) return datingFail('#flv-d-bio', 'Bitte kurz etwas über dich schreiben (Pflicht).');
      if (!interests) return datingFail('#flv-d-interests', 'Bitte Interessen angeben (Pflicht).');
      if (!looking) return datingFail('#flv-d-looking', 'Bitte angeben, was du suchst (Pflicht).');
      if (!(Number.isInteger(ageMin) && Number.isInteger(ageMax) && ageMin >= 18 && ageMax <= 120 && ageMax >= ageMin))
        return datingFail('#flv-d-agemin', 'Alter bitte von 18 bis 120 Jahren angeben (von ≤ bis).');
      if (!$('#flv-d-city').checked) return datingFail('#flv-d-city', 'Für Dating musst du deine Stadt zeigen.');
      if (!$('#flv-d-loc').checked) return datingFail('#flv-d-loc', 'Für Dating musst du den groben Standort aktivieren.');
      var btn = ev.target, label = btn.textContent, stage = 0;
      var fields = {
        gender: gender, bio: bio, interests: interests, looking_for: looking,
        looking_for_gender: $('#flv-d-seek').value,
        age_min: ageMin, age_max: ageMax,
        max_distance_km: Number($('#flv-d-dist').value),
        show_city: true, show_distance: true };
      if (p.has_location) {
        /* Grober Standort ist schon gespeichert: ein Schritt, kein GPS. */
        btn.disabled = true; btn.textContent = 'Wird gespeichert …';
        fields.dating_visible = true;
        api('/dating/profile', { method: 'POST', body: fields })
          .then(function () { toast('Dating ist an.'); refresh('dating'); })
          .catch(function (e) {
            toast(e.message); btn.disabled = false; btn.textContent = label;
          });
        return;
      }
      if (!navigator.geolocation) return toast('Standort geht auf diesem Gerät nicht.');
      btn.disabled = true; btn.textContent = 'Standort wird ermittelt …';
      navigator.geolocation.getCurrentPosition(function (pos) {
        btn.textContent = 'Wird gespeichert …';
        fields.dating_visible = false;
        api('/dating/profile', { method: 'POST', body: fields })
          .then(function () {
            stage = 1;
            return api('/dating/location', { method: 'POST', body: {
              latitude: pos.coords.latitude, longitude: pos.coords.longitude } });
          })
          .then(function () {
            stage = 2;
            return api('/dating/profile', { method: 'POST', body: { dating_visible: true } });
          })
          .then(function () { toast('Dating ist an.'); refresh('dating'); })
          .catch(function (e) {
            toast(e.message);
            /* Profil schon erstellt, aber Standort/Aktivierung offen:
               Formular mit echtem Stand neu laden. Sonst Eingaben behalten. */
            if (stage > 0) refresh('dating');
            else { btn.disabled = false; btn.textContent = label; }
          });
      }, function () {
        btn.disabled = false; btn.textContent = label;
        toast('Standort wurde nicht erlaubt. Ohne Standort kein Dating.');
      }, { timeout: 12000, maximumAge: 600000 });
    });
    var del = $('#flv-d-delete');
    if (del) del.addEventListener('click', function () {
      if (!confirm('Dating-Profil wirklich löschen? Matches und Chats enden.')) return;
      api('/dating/profile', { method: 'DELETE' })
        .then(function () { toast('Dating-Profil gelöscht.'); refresh('dating'); })
        .catch(function (e) { toast(e.message); });
    });
  }
  function datingDiscover(el) {
    loading(el);
    api('/dating/discover').then(function (r) {
      state.cards = r.profiles || []; state.cardIdx = 0;
      renderCard(el);
    }).catch(function (e) {
      if (e.code === 'dating_profile_required' || e.code === 'dating_not_active' ||
          e.code === 'dating_location_required') { refresh('dating'); return; }
      fail(el, e, 'dating');
    });
  }
  function renderCard(el) {
    var c = state.cards[state.cardIdx];
    var off = '<div class="flv-row"><button class="flv-btn alt" id="flv-d-off">Dating ausschalten</button></div>';
    if (!c) {
      el.innerHTML = empty('💘', 'Gerade keine weiteren Profile in deiner Nähe.') +
        '<div class="flv-card"><div class="flv-row">' +
        '<button class="flv-btn" id="flv-d-reload">Neu laden</button></div>' + off + '</div>';
      $('#flv-d-reload', el).addEventListener('click', function () { refresh('dating'); });
      return bindDatingOff(el);
    }
    var photo = (c.photos && c.photos[0]) || c.avatar_url;
    var meta = [c.age ? c.age + ' Jahre' : '', c.city ? '📍 ' + c.city : '',
                c.distance_label || (c.distance_km != null ? 'ca. ' + c.distance_km + ' km' : '')]
      .filter(Boolean).join(' · ');
    el.innerHTML =
      '<div class="flv-card flv-dcard"><div class="flv-dphoto">' +
      (photo && /^(https:\/\/|\/(?!\/))/.test(photo)
        ? '<img alt="" src="' + esc(photo) + '">' : initial(c.display_name || c.username)) + '</div>' +
      '<div class="flv-dbody"><div class="flv-name">' + esc(c.display_name || c.username) + '</div>' +
      '<p class="flv-user">@' + esc(c.username) + (meta ? ' · ' + esc(meta) : '') + '</p>' +
      (c.dating_bio || c.bio ? '<p class="flv-bio">' + esc(c.dating_bio || c.bio) + '</p>' : '') +
      (c.looking_for ? '<p class="flv-note">Sucht: ' + esc(c.looking_for) + '</p>' : '') +
      (c.interests ? '<div class="flv-chips">' + String(c.interests).split(',').map(function (i) {
        return i.trim() ? '<span>' + esc(i.trim()) + '</span>' : ''; }).join('') + '</div>' : '') +
      '<div class="flv-swipe"><button id="flv-sw-no" aria-label="Nein">✕</button>' +
      '<button id="flv-sw-super" class="super" aria-label="Super-Herz">⭐</button>' +
      '<button id="flv-sw-yes" class="like" aria-label="Gefällt mir">❤️</button></div>' +
      '<div class="flv-row"><button class="flv-btn alt" id="flv-sw-report">Melden</button>' +
      '<button class="flv-btn alt" id="flv-sw-block">Blockieren</button></div>' +
      off + '</div></div>';
    var swipe = function (liked, superLike) {
      ['#flv-sw-no', '#flv-sw-super', '#flv-sw-yes'].forEach(function (id) {
        var b = $(id, el); if (b) b.disabled = true;
      });
      api('/dating/swipe', { method: 'POST', body: {
        to_user_id: Number(c.id || c.user_id), liked: liked, super_like: !!superLike } })
        .then(function (r) {
          if (r.match || r.matched || r.match_id) {
            toast('💘 Match! Schreib im Posteingang.');
            state.loaded.inbox = false;
          }
          state.cardIdx++; renderCard(el);
        }).catch(function (e) {
          if (e.status === 409) {
            toast('Deine Entscheidung zu diesem Profil steht schon.');
            state.cardIdx++; renderCard(el); return;
          }
          if (e.code === 'dating_profile_required' || e.code === 'dating_not_active' ||
              e.code === 'dating_location_required') {
            toast('Dating ist gerade nicht aktiv.'); refresh('dating'); return;
          }
          ['#flv-sw-no', '#flv-sw-super', '#flv-sw-yes'].forEach(function (id) {
            var b = $(id, el); if (b) b.disabled = false;
          });
          toast(e.message);
        });
    };
    $('#flv-sw-no').addEventListener('click', function () { swipe(false); });
    $('#flv-sw-yes').addEventListener('click', function () { swipe(true); });
    $('#flv-sw-super').addEventListener('click', function () { swipe(true, true); });
    $('#flv-sw-block').addEventListener('click', function () {
      if (!confirm('Diese Person blockieren?')) return;
      api('/block', { method: 'POST', body: { target_user_id: Number(c.id || c.user_id) } })
        .then(function () { toast('Blockiert.'); state.cardIdx++; renderCard(el); })
        .catch(function (e) { toast(e.message); });
    });
    $('#flv-sw-report').addEventListener('click', function () {
      var reason = prompt('Warum meldest du dieses Profil?');
      if (!reason) return;
      api('/report', { method: 'POST', body: {
        target_user_id: Number(c.id || c.user_id), reason: 'other',
        details: reason.slice(0, 500), context: 'dating' } })
        .then(function () { toast('Meldung gesendet. Danke.'); state.cardIdx++; renderCard(el); })
        .catch(function (e) { toast(e.message); });
    });
    bindDatingOff(el);
  }
  function bindDatingOff(el) {
    var b = $('#flv-d-off', el);
    if (!b) return;
    b.addEventListener('click', function () {
      if (!confirm('Dating ausschalten? Matches und Chats enden.')) return;
      api('/dating/profile', { method: 'POST', body: { dating_visible: false } })
        .then(function () { toast('Dating ist aus.'); refresh('dating'); })
        .catch(function (e) { toast(e.message); });
    });
  }

  /* ---------- Flivo, der Flivanto-Assistent (Snapshot 22) ----------
     UI: Einstiegskarte oben im Posteingang (#flv-flivo-entry), Chat als
     Bottom-Sheet (#flv-flivo-panel). Verlauf nur im Speicher dieser
     Ansicht, nichts wird hier gespeichert oder erfunden.
     Schnittstelle fuer die Antwort-Logik (KI2), Prioritaet in dieser
     Reihenfolge:
     1. Event "flivanto:flivo-send" auf #flv-profile-root (bubbles).
        detail: { text, history, source, claim, respond, fail }.
        Wer antworten will, ruft synchron detail.claim() und danach
        detail.respond(antwort) oder detail.fail(fehler).
     2. window.FlivantoFlivo.setHandler(fn) mit
        fn({ text, history, source }) -> Promise<antwort>|antwort.
        setHandler(null) meldet den Handler wieder ab.
     3. Optional data-flivo-endpoint="/assistant/chat" am Root:
        POST an API-Basis + Pfad, Body { message, history },
        Antwort { ok:true, reply|text|answer|message, action? }.
     4. KI2-Logik aus assistant.js, falls geladen:
        window.FlivoAssistant.answer(text, { history }) ->
        { text, suggestions? } (rein lokal, siehe assistant.js).
     5. Eingebaute Hilfe zu Dating/Freunden/Posteingang/Profil; sonst
        ehrlicher Hinweis, dass noch keine Logik verbunden ist und
        nichts an einen Server gesendet wurde.
     antwort: String oder { text, action:{ label, view } } mit view aus
     profile|friends|inbox|dating (Button oeffnet den Bereich).
     history: letzte max. 20 Nachrichten VOR der aktuellen, als
     [{ role:"user"|"assistant", text }]. Antwort-Timeout: 30 s,
     danach Fehlerblase mit "Erneut versuchen".
     Weitere Events (bubbles, auf dem Root): flivanto:flivo-open,
     flivanto:flivo-close, flivanto:flivo-clear,
     flivanto:flivo-error (detail { text, message }).
     API: window.FlivantoFlivo = { open, close, toggle, isOpen, send,
     setHandler, addMessage(role, text), clear } und
     window.FlivantoProfile.flivo (dasselbe Objekt). */
  var flivo = { open: false, busy: false, handler: null, history: [], lastFocus: null };
  var flivoEls = {
    wrap: $('#flv-flivo-wrap'), entry: $('#flv-flivo-entry'),
    backdrop: $('#flv-flivo-backdrop'), panel: $('#flv-flivo-panel'),
    msgs: $('#flv-flivo-messages'), status: $('#flv-flivo-status'),
    form: $('#flv-flivo-form'), input: $('#flv-flivo-input'),
    send: $('#flv-flivo-send'), close: $('#flv-flivo-close'),
    clear: $('#flv-flivo-clear')
  };
  var flivoWelcome = '';
  function flivoEmit(name, detail) {
    try {
      root.dispatchEvent(new CustomEvent(name, { bubbles: true, detail: detail || {} }));
    } catch (e) { /* Events sind nur ein Hook, nie ein Blocker */ }
  }
  function flivoScroll() {
    if (flivoEls.msgs) flivoEls.msgs.scrollTop = flivoEls.msgs.scrollHeight;
  }
  function flivoAdd(role, text, opts) {
    opts = opts || {};
    var el = document.createElement('div');
    el.className = 'flv-flivo-msg ' +
      (role === 'user' ? 'me' : role === 'system' ? 'sys' : 'bot');
    el.textContent = String(text == null ? '' : text);
    if (opts.action && ['profile', 'friends', 'inbox', 'dating'].indexOf(opts.action.view) >= 0) {
      var act = document.createElement('button');
      act.type = 'button'; act.className = 'flv-flivo-act';
      act.textContent = String(opts.action.label || 'Öffnen').slice(0, 60);
      act.addEventListener('click', function () {
        flivoClose({ restoreFocus: false }); show(opts.action.view);
      });
      el.appendChild(act);
    }
    if (opts.suggestions && opts.suggestions.length) {
      var sugg = document.createElement('span');
      sugg.className = 'flv-flivo-sugg';
      opts.suggestions.forEach(function (s) {
        var chip = document.createElement('button');
        chip.type = 'button'; chip.className = 'flv-flivo-act';
        chip.textContent = s;
        chip.addEventListener('click', function () { flivoSend(s, 'suggestion'); });
        sugg.appendChild(chip);
      });
      el.appendChild(sugg);
    }
    if (opts.retryText) {
      var retry = document.createElement('button');
      retry.type = 'button'; retry.className = 'flv-flivo-act';
      retry.textContent = 'Erneut versuchen';
      retry.addEventListener('click', function () {
        if (el.parentNode) el.parentNode.removeChild(el);
        flivoSend(opts.retryText, 'retry', { retry: true });
      });
      el.appendChild(retry);
    }
    if (flivoEls.msgs) flivoEls.msgs.appendChild(el);
    if (opts.record !== false && (role === 'user' || role === 'assistant')) {
      flivo.history.push({ role: role, text: String(text == null ? '' : text) });
      if (flivo.history.length > 60) flivo.history = flivo.history.slice(-60);
    }
    flivoScroll();
    return el;
  }
  function flivoSetBusy(busy) {
    flivo.busy = busy;
    if (flivoEls.status) {
      flivoEls.status.hidden = !busy;
      if (busy) flivoEls.status.innerHTML = 'Flivo schreibt<i></i><i></i><i></i>';
    }
    if (flivoEls.send) flivoEls.send.disabled = busy || !flivoEls.input.value.trim();
    if (flivoEls.clear) flivoEls.clear.disabled = busy;
    if (flivoEls.panel) flivoEls.panel.querySelectorAll('[data-flivo-prompt]')
      .forEach(function (b) { b.disabled = busy; });
  }
  function flivoOpen() {
    if (!flivoEls.panel || flivo.open) return;
    flivo.open = true;
    flivo.lastFocus = document.activeElement;
    flivoEls.backdrop.hidden = false;
    flivoEls.panel.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    flivoScroll();
    if (flivoEls.input) flivoEls.input.focus();
    flivoEmit('flivanto:flivo-open', {});
  }
  function flivoClose(opts) {
    if (!flivoEls.panel || !flivo.open) return;
    flivo.open = false;
    flivoEls.backdrop.hidden = true;
    flivoEls.panel.hidden = true;
    document.documentElement.style.overflow = '';
    if ((!opts || opts.restoreFocus !== false) && flivo.lastFocus &&
        document.contains(flivo.lastFocus) && flivoEls.wrap && !flivoEls.wrap.hidden) {
      flivo.lastFocus.focus();
    }
    flivoEmit('flivanto:flivo-close', {});
  }
  function flivoOnView(view) {
    if (flivoEls.wrap) flivoEls.wrap.hidden = view !== 'inbox';
    if (view !== 'inbox') flivoClose({ restoreFocus: false });
  }
  function flivoClear() {
    if (flivo.busy || !flivoEls.msgs) return;
    flivoEls.msgs.innerHTML = '';
    flivo.history = [];
    flivoAdd('assistant', flivoWelcome);
    flivoEmit('flivanto:flivo-clear', {});
    if (flivoEls.input) flivoEls.input.focus();
  }
  /* Eingebaute Hilfe: nur echte Funktionen dieser Seite, keine Zahlen. */
  function flivoLocalAnswer(text) {
    var t = ' ' + String(text).toLowerCase() + ' ';
    var rules = [
      [/dating|match|swipe|herz/, 'Dating geht nur mit einem Dating-Profil, das du selbst erstellst. Dafür zeigst du deine Stadt und aktivierst deinen groben Standort – genaue Adresse oder Koordinaten sieht niemand. Chatten kannst du nach einem Match hier im Posteingang.',
        { label: '💘 Dating öffnen', view: 'dating' }],
      [/freund|folgen|follower|leute suchen|suchen/, 'Unter „Freunde“ suchst du Leute und siehst, wer dir folgt und wem du folgst. Freunde seid ihr, wenn ihr euch gegenseitig folgt.',
        { label: '👥 Freunde öffnen', view: 'friends' }],
      [/posteingang|aktivit|nachricht|chat/, 'Im Posteingang siehst du unter „Aktivität“, was passiert ist (z. B. neue Follower oder Likes). Unter „Nachrichten“ sind deine Match-Chats – die gibt es nur mit aktivem Dating und nach einem Match.',
        { label: '📥 Posteingang öffnen', view: 'inbox' }],
      [/profil|bio|stadt zeigen/, 'In deinem Profil kannst du Anzeigename, Bio und Interessen ändern und festlegen, ob andere deine Stadt sehen. Benutzername, Geburtstag und Stadt selbst sind fest.',
        { label: '👤 Profil öffnen', view: 'profile' }],
      [/standort|koordinaten|adresse|entfernung/, 'Deine genaue Adresse und deine Koordinaten werden nie gezeigt. Im Dating sehen andere nur deine Stadt und eine ungefähre Entfernung – und nur, wenn dein Dating aktiv ist.', null],
      [/melden|blockier|unmatch|match aufheben/, 'Ein Dating-Profil kannst du direkt auf der Karte melden oder blockieren. Einen Match hebst du im Chat über „•••“ auf, der Chat wird dann geschlossen.', null],
      [/^( hallo| hi| hey| moin| servus)/, 'Hi! 🔥 Frag mich zum Beispiel: „Wie erstelle ich ein Dating-Profil?“, „Wie finde ich Freunde?“ oder „Was sehe ich im Posteingang?“', null],
      [/danke/, 'Gern geschehen! 🔥 Wenn noch etwas ist, frag einfach.', null],
      [/hilfe|was kannst du|wer bist du/, 'Ich bin Flivo, dein Flivanto-Assistent. Ich helfe dir hier zu Dating, Freunden, Posteingang und Profil – tippe unten auf einen Vorschlag oder schreib deine Frage.', null]
    ];
    for (var i = 0; i < rules.length; i++) {
      if (rules[i][0].test(t)) return { text: rules[i][1], action: rules[i][2] };
    }
    return null;
  }
  function flivoNormalize(r) {
    if (typeof r === 'string') return r.trim() ? { text: r } : null;
    if (!r || typeof r !== 'object') return null;
    var text = r.text || r.reply || r.answer || r.message;
    if (!text || !String(text).trim()) return null;
    var out = { text: String(text) };
    if (r.action && typeof r.action === 'object') out.action = r.action;
    if (Array.isArray(r.suggestions)) {
      out.suggestions = r.suggestions.filter(function (s) {
        return typeof s === 'string' && s.trim();
      }).slice(0, 4).map(function (s) { return s.trim().slice(0, 120); });
    }
    return out;
  }
  function flivoAsk(text, history, source) {
    var claimed = null, claimResolve = null, claimReject = null;
    var claimPromise = new Promise(function (res, rej) {
      claimResolve = res; claimReject = rej;
    });
    flivoEmit('flivanto:flivo-send', {
      text: text, history: history, source: source,
      claim: function () { claimed = true; },
      respond: function (r) { claimResolve(r); },
      fail: function (e) { claimReject(e instanceof Error ? e : new Error(String(e || 'Fehler'))); }
    });
    var work;
    if (claimed) {
      work = claimPromise;
    } else if (flivo.handler) {
      work = Promise.resolve().then(function () {
        return flivo.handler({ text: text, history: history, source: source });
      });
    } else {
      var ep = root.getAttribute('data-flivo-endpoint') || '';
      if (/^\/[A-Za-z0-9/_-]+$/.test(ep)) {
        work = api(ep, { method: 'POST', body: { message: text, history: history } });
      } else if (window.FlivoAssistant &&
                 typeof window.FlivoAssistant.answer === 'function') {
        work = Promise.resolve().then(function () {
          return window.FlivoAssistant.answer(text, { history: history });
        });
      } else {
        return Promise.resolve(flivoLocalAnswer(text));
      }
    }
    var timer = null;
    var timeout = new Promise(function (_, rej) {
      timer = setTimeout(function () { rej(new Error('timeout')); }, 30000);
    });
    return Promise.race([work, timeout]).then(function (r) {
      clearTimeout(timer);
      var out = flivoNormalize(r);
      if (!out) throw new Error('empty');
      return out;
    }, function (e) {
      clearTimeout(timer);
      throw e;
    });
  }
  function flivoSend(text, source, opts) {
    opts = opts || {};
    text = String(text == null ? '' : text).trim().slice(0, 1000);
    if (!text || flivo.busy || !flivoEls.msgs) return Promise.resolve(false);
    var history = flivo.history.slice(-20);
    if (opts.retry && history.length &&
        history[history.length - 1].role === 'user' &&
        history[history.length - 1].text === text) {
      history = history.slice(0, -1);
    }
    if (!opts.retry) flivoAdd('user', text);
    flivoSetBusy(true);
    return flivoAsk(text, history, source || 'input').then(function (reply) {
      if (reply) {
        flivoAdd('assistant', reply.text,
          { action: reply.action, suggestions: reply.suggestions });
      } else {
        flivoAdd('system', 'Dazu habe ich noch keine verbundene Antwort-Logik – ' +
          'deine Nachricht wurde nicht an einen Server gesendet. Frag mich gern ' +
          'zu Dating, Freunden oder deinem Posteingang.', { record: false });
      }
    }).catch(function (e) {
      flivoEmit('flivanto:flivo-error', { text: text, message: e && e.message });
      flivoAdd('system', e && e.message === 'timeout'
        ? 'Flivo hat zu lange gebraucht. Versuch es bitte erneut.'
        : 'Flivo konnte gerade nicht antworten. Versuch es bitte erneut.',
        { record: false, retryText: text });
    }).then(function () {
      flivoSetBusy(false);
      flivoScroll();
      return true;
    });
  }
  if (flivoEls.entry && flivoEls.panel && flivoEls.msgs) {
    var welcomeEl = flivoEls.msgs.querySelector('[data-flivo-welcome]');
    flivoWelcome = welcomeEl ? welcomeEl.textContent.trim()
      : 'Hi, ich bin Flivo 🔥 Frag mich etwas zu Flivanto.';
    flivo.history = [{ role: 'assistant', text: flivoWelcome }];
    flivoEls.entry.addEventListener('click', flivoOpen);
    flivoEls.close.addEventListener('click', function () { flivoClose(); });
    flivoEls.backdrop.addEventListener('click', function () { flivoClose(); });
    flivoEls.clear.addEventListener('click', flivoClear);
    flivoEls.input.addEventListener('input', function () {
      flivoEls.send.disabled = flivo.busy || !flivoEls.input.value.trim();
    });
    flivoEls.form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var text = flivoEls.input.value.trim();
      if (!text || flivo.busy) return;
      flivoEls.input.value = '';
      flivoSend(text, 'input');
    });
    flivoEls.panel.querySelectorAll('[data-flivo-prompt]').forEach(function (b) {
      b.addEventListener('click', function () {
        flivoSend(b.getAttribute('data-flivo-prompt'), 'chip');
      });
    });
    flivoEls.panel.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') { ev.preventDefault(); flivoClose(); return; }
      if (ev.key !== 'Tab') return;
      var focusable = Array.prototype.filter.call(
        flivoEls.panel.querySelectorAll('button:not(:disabled), input:not(:disabled)'),
        function (el) { return el.offsetParent !== null; });
      if (!focusable.length) return;
      var first = focusable[0], last = focusable[focusable.length - 1];
      if (ev.shiftKey && document.activeElement === first) {
        ev.preventDefault(); last.focus();
      } else if (!ev.shiftKey && document.activeElement === last) {
        ev.preventDefault(); first.focus();
      }
    });
  }
  window.FlivantoFlivo = {
    open: flivoOpen,
    close: function () { flivoClose(); },
    toggle: function () { if (flivo.open) flivoClose(); else flivoOpen(); },
    isOpen: function () { return flivo.open; },
    send: function (text) { return flivoSend(text, 'api'); },
    setHandler: function (fn) {
      flivo.handler = typeof fn === 'function' ? fn : null;
    },
    addMessage: function (role, text) {
      if (['user', 'assistant', 'system'].indexOf(role) < 0) role = 'assistant';
      flivoAdd(role, text, { record: role !== 'system' });
    },
    clear: flivoClear
  };

  /* ---------- Start: alle Bereiche immer sichtbar ---------- */
  $('#flv-dating-tab').hidden = false;
  api('/dating/profile').then(function (r) {
    state.dating = r.profile || {};
    var db = $('#flv-dating-btn');
    if (db && state.dating.profile_created) db.textContent = '💘 Dating öffnen';
  }).catch(function () { /* Einstieg bleibt auch ohne Login sichtbar */ });
  window.FlivantoProfile = { show: show, refresh: refresh, flivo: window.FlivantoFlivo,
    setBubbleDesign: setBubbleDesign, getBubbleDesign: getBubbleDesign,
    BUBBLE_DESIGNS: BUBBLE_DESIGNS.slice() };
  window.setBubbleDesign = setBubbleDesign;
  var startView = new URLSearchParams(location.search).get('view') ||
    location.hash.replace('#', '') || 'profile';
  show(startView);
})();
