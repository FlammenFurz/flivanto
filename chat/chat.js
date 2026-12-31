/* Flivanto Snapshot 28 / KI1 – Chaträume: privat (Einladung/Anfrage),
   Emoji-Picker, echte kleine Bilder (komprimiert, DB), Admin-Meldungen.
   Regeln: nur echte Räume/Nachrichten aus der API (keine Fake-Daten,
   keine erfundenen Zahlen), ehrliche deutsche Fehler, Busy-Schutz,
   XSS-sicher: Nutzerdaten nur per textContent / setAttribute, nie innerHTML.
   Polling alle 3 s nur bei sichtbarer Seite + offenem Chat.
   Auto-Scroll nur, wenn man schon unten ist (sonst „Neue Nachrichten“). */
(function () {
  'use strict';
  var root = document.getElementById('flv-chat-root');
  if (!root) return;
  var API = (root.getAttribute('data-api-base') || '/api').replace(/\/$/, '');
  var $ = function (id) { return document.getElementById(id); };

  var els = {
    listView: $('flvc-list-view'), chatView: $('flvc-chat-view'),
    rooms: $('flvc-rooms'), listStatus: $('flvc-list-status'),
    search: $('flvc-search'), searchClear: $('flvc-search-clear'),
    filters: $('flvc-filters'), roomCount: $('flvc-room-count'),
    refresh: $('flvc-refresh'),
    createOpen: $('flvc-create-open'),
    roomName: $('flvc-room-name'), roomMeta: $('flvc-room-meta'),
    chatStatus: $('flvc-chat-status'), messages: $('flvc-messages'),
    jump: $('flvc-jump-new'), sendForm: $('flvc-send-form'),
    input: $('flvc-input'), send: $('flvc-send'),
    back: $('flvc-back'), membersOpen: $('flvc-members-open'),
    adminOpen: $('flvc-admin-open'), emojiOpen: $('flvc-emoji-open'),
    emojiPanel: $('flvc-emoji-panel'), imageOpen: $('flvc-image-open'),
    imageFile: $('flvc-image-file'), imagePreview: $('flvc-image-preview'),
    imagePreviewImg: $('flvc-image-preview-img'),
    imagePreviewInfo: $('flvc-image-preview-info'),
    imageRemove: $('flvc-image-remove'),
    roomMenuOpen: $('flvc-room-menu-open'), members: $('flvc-members'),
    membersTitle: $('flvc-members-title')
  };

  var state = {
    rooms: [], roomsLoaded: false, query: '', filter: 'all',
    room: null,          // aktueller Raum (aus messages.room oder Liste)
    me: null,            // {id, role} aus messages.me
    members: [], messages: [], seenIds: {},
    lastId: 0, nearBottom: true, pollTimer: null, polling: false,
    busy: {},            // Busy-Schutz pro Aktion
    actionCtx: null,     // {kind:'message'|'member'|'room', userId, name, messageId, role}
    myId: null,          // eigene ID aus der Raumliste (me.id)
    hasMoreOlder: false, // aeltere Historie per before_id nachladbar
    lastReadSent: 0,     // zuletzt an /read gemeldete Nachrichten-ID
    roomsPending: false, // Suche waehrend laufendem Laden erneut ausfuehren
    inviteSeq: 0,        // Race-Schutz fuer die Einladungs-Suche
    canModerateGlobal: false, // nur eigenes Recht (Admin-Sheet), nie fremde Rollen
    pendingImage: null,  // {mime,data_base64,width,height,byte_size,previewUrl}
    reportCtx: null, confirmFn: null, lastFocus: null
  };

  /* ---------- kleine Helfer ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function str(v) { return v == null ? '' : String(v); }
  function num(v) { var n = Number(v); return isFinite(n) ? n : null; }
  function nameOf(u) {
    if (!u) return 'Unbekannt';
    return str(u.display_name || u.username || 'Unbekannt');
  }
  function roleLabel(role) {
    if (role === 'owner') return 'Inhaber';
    if (role === 'moderator') return 'Moderator';
    return '';
  }
  function canModerate() {
    return !!(state.me && (state.me.role === 'owner' || state.me.role === 'moderator'));
  }
  function isOwner() { return !!(state.me && state.me.role === 'owner'); }

  var toastTimer = null;
  function toast(msg) {
    var t = $('flvc-toast');
    t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 3600);
  }
  function setStatus(node, msg, isError) {
    if (!msg) { node.hidden = true; node.textContent = ''; return; }
    node.textContent = msg;
    node.className = 'flvc-status' + (isError ? ' err' : '');
    node.hidden = false;
  }

  /* ---------- API ---------- */
  function friendlyError(status, data) {
    var serverMsg = data && (data.error || data.message);
    // Server-Meldung nur übernehmen, wenn sie wie ein deutscher Satz aussieht
    // (keine technischen Codes an den Nutzer durchreichen).
    if (serverMsg && /[ äöüÄÖÜß]/.test(String(serverMsg)) && String(serverMsg).length <= 200) {
      return String(serverMsg);
    }
    if (status === 401 || status === 403) return 'Bitte melde dich an, um die Chaträume zu nutzen.';
    if (status === 404) return 'Dieser Chatraum wurde nicht gefunden. Vielleicht wurde er gelöscht.';
    if (status === 409) return 'Das geht gerade nicht – der Stand hat sich geändert. Bitte aktualisiere die Ansicht.';
    if (status === 429) return 'Zu viele Anfragen. Bitte warte kurz und versuche es dann erneut.';
    if (status >= 500) return 'Server gerade nicht erreichbar. Bitte versuche es gleich erneut.';
    return 'Das hat nicht geklappt. Bitte versuche es erneut.';
  }
  function api(path, opts) {
    opts = opts || {};
    return fetch(API + path, {
      method: opts.method || 'GET', credentials: 'same-origin',
      headers: Object.assign({ 'x-flivanto-csrf': '1' },
        opts.body ? { 'Content-Type': 'application/json' } : {}),
      body: opts.body ? JSON.stringify(opts.body) : undefined
    }).then(function (r) {
      return r.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) { /* kein JSON */ }
        if (!r.ok || !data || data.ok === false) {
          var err = new Error(friendlyError(r.status, data));
          err.status = r.status;
          err.code = data && data.code ? String(data.code) : null;
          throw err;
        }
        return data;
      });
    }, function () {
      throw new Error('Keine Verbindung. Bitte prüfe dein Internet und versuche es erneut.');
    });
  }

  /* Busy-Schutz: gleiche Aktion nicht doppelt ausführen, Button sperren. */
  function withBusy(key, btn, label, fn) {
    if (state.busy[key]) return Promise.resolve();
    state.busy[key] = true;
    var old = btn ? btn.textContent : null;
    if (btn) { btn.disabled = true; if (label) btn.textContent = label; }
    function done() {
      delete state.busy[key];
      if (btn && btn.isConnected) { btn.disabled = false; if (label) btn.textContent = old; }
    }
    var p;
    try { p = Promise.resolve(fn()); } catch (e) { p = Promise.reject(e); }
    return p.then(function (v) { done(); return v; },
                  function (e) { done(); throw e; });
  }

  /* ---------- Avatar (XSS-sicher) ---------- */
  function avatar(user) {
    var box = el('div', 'flvc-ava');
    var url = user && user.avatar_url ? String(user.avatar_url) : '';
    if (/^(https:\/\/|\/(?!\/))/.test(url)) {
      var img = document.createElement('img');
      img.alt = '';
      img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';
      img.addEventListener('error', function () {
        img.remove();
        box.textContent = (nameOf(user).trim()[0] || '?').toUpperCase();
      });
      img.src = url;
      box.appendChild(img);
    } else {
      box.textContent = (nameOf(user).trim()[0] || '?').toUpperCase();
    }
    return box;
  }

  /* ---------- Zeit ---------- */
  function parseDate(ts) {
    if (!ts) return null;
    var s = String(ts);
    var d = new Date(s.replace(' ', 'T') + (/Z|[+-]\d\d:?\d\d$/.test(s) ? '' : 'Z'));
    return isNaN(d) ? null : d;
  }
  function timeLabel(ts) {
    var d = parseDate(ts);
    if (!d) return '';
    return d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  }
  function dayLabel(ts) {
    var d = parseDate(ts);
    if (!d) return '';
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var that = new Date(d); that.setHours(0, 0, 0, 0);
    var diff = Math.round((today - that) / 86400000);
    if (diff === 0) return 'Heute';
    if (diff === 1) return 'Gestern';
    return d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }

  /* ================= Raumliste ================= */
  /* Snapshot 32: Filter-Chips + klare Reihenfolge (Ungelesen/Einladung
     zuerst, dann eigene Räume, dann Rest alphabetisch). Gefiltert wird
     nur die bereits geladene echte Liste, Suche bleibt serverseitig. */
  var ROOM_FILTERS = [
    ['all', 'Alle'], ['mine', 'Meine'], ['public', '🌍 Öffentlich'],
    ['private', '🔒 Privat'], ['invites', '✉️ Eingeladen']
  ];
  function roomMatchesFilter(room, filter) {
    if (filter === 'mine') return !!room.joined;
    if (filter === 'public') return !room.is_private;
    if (filter === 'private') return !!room.is_private;
    if (filter === 'invites') return !!(room.my_invite && !room.joined);
    return true;
  }
  function roomPriority(room) {
    var unread = num(room.unread_count);
    if (room.joined && unread != null && unread > 0) return 0;
    if (room.my_invite && !room.joined) return 1;
    if (room.joined) return 2;
    if (room.my_join_request) return 3;
    return 4;
  }
  function renderFilters() {
    if (!els.filters) return;
    els.filters.replaceChildren();
    ROOM_FILTERS.forEach(function (f) {
      var count = state.rooms.filter(function (r) {
        return roomMatchesFilter(r, f[0]);
      }).length;
      var b = el('button', 'flvc-filter' + (state.filter === f[0] ? ' on' : ''),
                 f[1] + ' (' + count + ')');
      b.type = 'button';
      b.setAttribute('aria-pressed', state.filter === f[0] ? 'true' : 'false');
      b.addEventListener('click', function () {
        state.filter = f[0]; renderRooms();
      });
      els.filters.appendChild(b);
    });
  }
  function renderRooms() {
    els.rooms.replaceChildren();
    renderFilters();
    var rooms = state.rooms.filter(function (r) {
      return roomMatchesFilter(r, state.filter);
    }).sort(function (a, b) {
      return roomPriority(a) - roomPriority(b) ||
        str(a.name).localeCompare(str(b.name), 'de');
    });
    if (els.roomCount) {
      els.roomCount.textContent = !state.roomsLoaded ? ''
        : rooms.length === 1 ? '1 Raum' : rooms.length + ' Räume';
    }

    if (!state.roomsLoaded) {
      els.rooms.appendChild(el('div', 'flvc-load', 'Chaträume werden geladen …'));
      return;
    }
    if (state.rooms.length === 0 && state.query.trim()) {
      var noneQ = el('div', 'flvc-empty');
      noneQ.appendChild(el('span', 'big', '🔎'));
      noneQ.appendChild(el('div', null, 'Kein Chatraum passt zu deiner Suche.'));
      els.rooms.appendChild(noneQ);
      return;
    }
    if (state.rooms.length === 0) {
      var empty = el('div', 'flvc-empty');
      empty.appendChild(el('span', 'big', '💬'));
      empty.appendChild(el('div', null, 'Noch keine Chaträume – erstelle den ersten.'));
      var b = el('button', 'flvc-btn primary', '＋ Raum erstellen');
      b.type = 'button';
      b.addEventListener('click', openCreate);
      empty.appendChild(b);
      els.rooms.appendChild(empty);
      return;
    }
    if (rooms.length === 0) {
      var none = el('div', 'flvc-empty');
      none.appendChild(el('span', 'big', '🔎'));
      none.appendChild(el('div', null,
        'In dieser Auswahl ist kein Chatraum.'));
      var all = el('button', 'flvc-btn primary', 'Alle Räume zeigen');
      all.type = 'button';
      all.addEventListener('click', function () {
        state.filter = 'all'; renderRooms();
      });
      none.appendChild(all);
      els.rooms.appendChild(none);
      return;
    }

    rooms.forEach(function (room) {
      var card = el('article', 'flvc-room');
      var ava = el('div', 'flvc-room-ava', (str(room.name).trim()[0] || '#').toUpperCase());
      ava.setAttribute('aria-hidden', 'true');
      card.appendChild(ava);

      var main = el('div', 'flvc-room-main');
      var title = el('h2', 'flvc-room-name', str(room.name) || 'Chatraum');
      if (room.is_private) title.appendChild(el('span', 'flvc-badge', '🔒 Privat'));
      if (room.my_invite && !room.joined) title.appendChild(el('span', 'flvc-badge invite', '✉️ Eingeladen'));
      var unread = num(room.unread_count);
      if (room.joined && unread != null && unread > 0) {
        title.appendChild(el('span', 'flvc-badge unread',
          (unread > 99 ? '99+' : unread) + ' neu'));
      }
      main.appendChild(title);
      if (str(room.description).trim()) {
        main.appendChild(el('p', 'flvc-room-desc', str(room.description)));
      }
      var meta = el('p', 'flvc-room-meta');
      var parts = [];
      var count = num(room.member_count);
      if (count != null) parts.push(count === 1 ? '1 Teilnehmer' : count + ' Teilnehmer');
      if (str(room.owner_name).trim()) parts.push('von ' + str(room.owner_name));
      meta.textContent = parts.join(' · ');
      if (room.joined) {
        if (parts.length) meta.appendChild(document.createTextNode(' · '));
        meta.appendChild(el('span', 'joined', 'Du bist dabei'));
      } else if (room.my_join_request) {
        if (parts.length) meta.appendChild(document.createTextNode(' · '));
        meta.appendChild(el('span', 'pending', 'Anfrage läuft'));
      }
      if (meta.textContent) main.appendChild(meta);
      card.appendChild(main);

      var actions = el('div', 'flvc-room-actions');
      function roomBtn(label, cls, fn) {
        var b = el('button', 'flvc-btn sm ' + cls, label);
        b.type = 'button';
        b.addEventListener('click', function () { fn(b); });
        actions.appendChild(b);
        return b;
      }
      if (room.joined) {
        roomBtn('Öffnen', 'primary', function () { openRoom(room); });
      } else if (room.my_invite) {
        roomBtn('Einladung annehmen', 'primary', function (b) { acceptInvite(room, b); });
        roomBtn('Ablehnen', 'ghost', function (b) { declineInvite(room, b); });
      } else if (room.is_private && room.my_join_request) {
        roomBtn('Anfrage zurückziehen', 'ghost', function (b) { withdrawRequest(room, b); });
      } else if (room.is_private) {
        roomBtn('Beitritt anfragen', 'ghost', function (b) { requestJoin(room, b); });
      } else {
        roomBtn('Beitreten', 'ghost', function (b) { joinRoom(room, b); });
      }
      card.appendChild(actions);
      if (room.joined) {
        card.classList.add('openable');
        card.title = 'Raum öffnen';
        card.addEventListener('click', function (ev) {
          if (!ev.target.closest('button')) openRoom(room);
        });
      }
      els.rooms.appendChild(card);
    });
  }

  function loadRooms(showBusyBtn) {
    if (state.busy['load-rooms']) { state.roomsPending = true; return Promise.resolve(); }
    var q = state.query.trim();
    var url = '/chat-rooms?limit=100' + (q ? '&q=' + encodeURIComponent(q) : '');
    return withBusy('load-rooms', showBusyBtn || null, 'Lädt …', function () {
      return api(url).then(function (data) {
        state.rooms = (Array.isArray(data.rooms) ? data.rooms : []).map(function(r){
          return Object.assign({}, r, { owner_id: r.creator && r.creator.id,
            owner_name: r.creator && (r.creator.display_name || r.creator.username) });
        });
        state.roomsLoaded = true;
        if (data.me && data.me.id != null) state.myId = data.me.id;
        state.canModerateGlobal = !!(data.me && data.me.can_moderate_global);
        els.adminOpen.hidden = !state.canModerateGlobal;
        setStatus(els.listStatus, '');
        renderRooms();
      }).catch(function (e) {
        state.roomsLoaded = true;
        renderRooms();
        var box = el('div', 'flvc-empty');
        box.appendChild(el('span', 'big', '⚠️'));
        box.appendChild(el('div', null, e.message));
        var retry = el('button', 'flvc-btn primary', 'Erneut versuchen');
        retry.type = 'button';
        retry.addEventListener('click', function () { loadRooms(retry); });
        box.appendChild(retry);
        els.rooms.replaceChildren(box);
        throw e;
      });
    }).catch(function () { /* Fehler steht schon ehrlich in der Liste */ })
      .then(function () {
        if (state.roomsPending) { state.roomsPending = false; loadRooms(); }
      });
  }

  function joinRoom(room, btn) {
    return withBusy('join-' + room.id, btn, 'Beitritt …', function () {
      return api('/chat-rooms/' + encodeURIComponent(room.id) + '/join', { method: 'POST', body: {} })
        .then(function () {
          room.joined = true;
          toast('Du bist dem Raum „' + str(room.name) + '“ beigetreten.');
          renderRooms();
          openRoom(room);
        });
    }).catch(function (e) { toast(e.message); });
  }

  function acceptInvite(room, btn) {
    return withBusy('invite-accept-' + room.id, btn, 'Beitritt …', function () {
      return api('/chat-rooms/' + encodeURIComponent(room.id) + '/invites/accept',
        { method: 'POST', body: {} }).then(function (data) {
          var joined = data.room || room;
          joined.joined = true; joined.my_invite = false;
          toast('Du bist dem Raum „' + str(joined.name || room.name) + '“ beigetreten.');
          loadRooms();
          openRoom(joined);
        });
    }).catch(function (e) { toast(e.message); });
  }
  function declineInvite(room, btn) {
    return withBusy('invite-decline-' + room.id, btn, '…', function () {
      return api('/chat-rooms/' + encodeURIComponent(room.id) + '/invites/decline',
        { method: 'POST', body: {} }).then(function () {
          room.my_invite = false;
          toast('Einladung zu „' + str(room.name) + '“ abgelehnt.');
          renderRooms();
        });
    }).catch(function (e) { toast(e.message); });
  }
  function requestJoin(room, btn) {
    return withBusy('join-req-' + room.id, btn, 'Senden …', function () {
      return api('/chat-rooms/' + encodeURIComponent(room.id) + '/join-request',
        { method: 'POST', body: {} }).then(function () {
          room.my_join_request = true;
          toast('Beitrittsanfrage gesendet. Der Ersteller oder ein Raum-Moderator entscheidet.');
          renderRooms();
        });
    }).catch(function (e) { toast(e.message); });
  }
  function withdrawRequest(room, btn) {
    return withBusy('join-req-wd-' + room.id, btn, '…', function () {
      return api('/chat-rooms/' + encodeURIComponent(room.id) + '/join-request',
        { method: 'DELETE' }).then(function () {
          room.my_join_request = false;
          toast('Beitrittsanfrage zurückgezogen.');
          renderRooms();
        });
    }).catch(function (e) { toast(e.message); });
  }

  /* ================= Chat öffnen / Polling ================= */
  function showChat() {
    els.listView.hidden = true;
    els.chatView.hidden = false;
    window.scrollTo(0, 0);
  }
  function showList() {
    stopPolling();
    clearPendingImage();
    els.emojiPanel.hidden = true;
    state.room = null; state.me = null; state.members = [];
    state.messages = []; state.seenIds = {}; state.lastId = 0;
    state.hasMoreOlder = false; state.lastReadSent = 0;
    els.chatView.hidden = true;
    els.listView.hidden = false;
    els.jump.hidden = true;
    setStatus(els.chatStatus, '');
    renderRooms();
  }

  function openRoom(room) {
    state.room = room;
    state.me = null; state.members = []; state.messages = [];
    state.seenIds = {}; state.lastId = 0; state.nearBottom = true;
    state.hasMoreOlder = false; state.lastReadSent = 0;
    syncSendForm();
    els.roomName.textContent = str(room.name) || 'Chatraum';
    els.roomMeta.textContent = str(room.description) || '';
    els.messages.replaceChildren(el('div', 'flvc-load', 'Nachrichten werden geladen …'));
    setStatus(els.chatStatus, '');
    els.jump.hidden = true;
    showChat();
    loadMessages(true).then(
      function () { if (state.room) startPolling(); },
      function () { if (state.room) startPolling(); });
  }

  function startPolling() {
    stopPolling();
    state.pollTimer = setInterval(function () {
      if (document.visibilityState !== 'visible') return;  // nur sichtbar
      if (!state.room || els.chatView.hidden) return;
      loadMessages(false).catch(function () { /* Status zeigt den Fehler */ });
    }, 3000);
  }
  function stopPolling() {
    if (state.pollTimer) { clearInterval(state.pollTimer); state.pollTimer = null; }
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && state.room && !els.chatView.hidden) {
      loadMessages(false).catch(function () {});
    }
  });

  function normalizeMsg(m) {
    var sender = m.sender || {};
    return Object.assign({}, m, {
      user_id: sender.id != null ? sender.id : m.user_id,
      username: sender.username || m.username,
      display_name: sender.display_name || m.display_name,
      avatar_url: sender.avatar_url || m.avatar_url,
      body: m.body || ''
    });
  }
  /* Nachrichten einpflegen: neue anhaengen, bekannte aktualisieren
     (z. B. von Moderation geloescht). Bei einem frischen Fenster
     (latest=true) verschwinden lokal gezeigte Nachrichten, die der
     Server im selben ID-Bereich nicht mehr liefert (z. B. nach
     Blockieren) – eigene Nachrichten bleiben immer. */
  function mergeMessages(list, latest) {
    var changed = false;
    var byId = {};
    state.messages.forEach(function (m) { byId[String(m.id)] = m; });
    var incoming = {};
    list.forEach(function (raw) {
      if (!raw || raw.id == null) return;
      var m = normalizeMsg(raw);
      incoming[String(m.id)] = true;
      var old = byId[String(m.id)];
      if (old) {
        if (!!old.deleted !== !!m.deleted || str(old.body) !== str(m.body) ||
            !!old.image !== !!m.image) {
          Object.assign(old, m);
          changed = true;
        }
      } else {
        state.seenIds[String(m.id)] = true;
        state.messages.push(m);
        changed = true;
      }
      var idn = num(m.id);
      if (idn != null && idn > state.lastId) state.lastId = idn;
    });
    if (latest && list.length) {
      var ids = list.map(function (m) { return num(m.id); })
        .filter(function (n) { return n != null; });
      if (ids.length) {
        var lo = Math.min.apply(null, ids), hi = Math.max.apply(null, ids);
        var before = state.messages.length;
        state.messages = state.messages.filter(function (m) {
          var idn = num(m.id);
          var mine = state.me && String(m.user_id) === String(state.me.id);
          var drop = !mine && idn != null && idn >= lo && idn <= hi &&
                     !incoming[String(m.id)];
          if (drop) delete state.seenIds[String(m.id)];
          return !drop;
        });
        if (state.messages.length !== before) changed = true;
      }
    }
    state.messages.sort(function (a, b) { return (num(a.id) || 0) - (num(b.id) || 0); });
    return changed;
  }
  function markRead() {
    if (!state.room || !state.room.joined || !state.lastId) return;
    if (state.lastId <= state.lastReadSent) return;
    state.lastReadSent = state.lastId;
    api('/chat-rooms/' + encodeURIComponent(state.room.id) + '/read', {
      method: 'POST', body: { last_read_message_id: state.lastId }
    }).catch(function () { /* Lesestand ist Komfort, kein Fehler fuer den Nutzer */ });
  }

  function loadMessages(initial) {
    if (!state.room || state.polling) return Promise.resolve();
    state.polling = true;
    var roomId = state.room.id;
    var base = '/chat-rooms/' + encodeURIComponent(roomId);
    /* Start: neuestes Fenster (ohne after_id). Mit after_id=0 kaemen
       die AELTESTEN 100 Nachrichten statt der neuesten. Polling danach
       per after_id; parallel ein frisches Fenster, damit Loeschungen
       und Blockierungen auch ohne Neuoeffnen sichtbar werden. */
    var url = initial ? base + '/messages?limit=100'
      : base + '/messages?after_id=' + encodeURIComponent(state.lastId || 0) + '&limit=100';
    return Promise.all([
      api(url),
      api(base + '/members?limit=200').catch(function(){return null;}),
      initial ? api(base).catch(function(){return null;})
              : api(base + '/messages?limit=100').catch(function(){return null;})
    ]).then(function (all) {
      var data = all[0] || {};
      if (!state.room || String(state.room.id) !== String(roomId)) return;
      if (all[1] && Array.isArray(all[1].members)) {
        state.members = all[1].members.map(function(m){
          return Object.assign({}, m, { role: m.role === 'creator' ? 'owner' : m.role });
        });
      }
      if (initial && all[2] && all[2].room) {
        state.room = Object.assign({}, state.room, all[2].room);
        els.roomName.textContent = str(state.room.name) || 'Chatraum';
      }
      /* Eigene Rolle: aus der Teilnehmerliste; globale Moderation ohne
         Mitgliedschaft (Meldungs-Ansicht) bekommt Moderator-Rechte in
         der UI, ist aber kein Teilnehmer (Senden bleibt gesperrt). */
      var mine = state.members.filter(function(m){ return m.is_me; })[0];
      if (mine) {
        state.me = { id: mine.user_id, role: mine.role };
        if (state.room) state.room.joined = true;
      } else if (state.canModerateGlobal && state.myId != null) {
        state.me = { id: state.myId, role: 'moderator', global: true };
      } else if (state.room && state.room.my_role) {
        state.me = { id: state.myId,
                     role: state.room.my_role === 'creator' ? 'owner' : state.room.my_role };
      }
      updateRoomMeta();
      syncSendForm();
      var changed = mergeMessages(Array.isArray(data.messages) ? data.messages : [], initial);
      if (initial) state.hasMoreOlder = !!data.has_more;
      if (!initial && all[2] && Array.isArray(all[2].messages)) {
        changed = mergeMessages(all[2].messages, true) || changed;
      }
      setStatus(els.chatStatus, '');
      if (initial || changed) renderMessages(initial);
      if (initial || state.nearBottom) markRead();
      if (!$('flvc-members-sheet').hidden) renderMembers();
    }).catch(function (e) {
      if (!state.room || String(state.room.id) !== String(roomId)) return;
      /* Entfernt/gesperrt/Raum weg: ehrlich zurueck zur Liste statt
         in einem toten Chat haengen zu bleiben. */
      if (e.code === 'not_member' || e.code === 'room_banned' ||
          e.code === 'room_not_found') {
        toast(e.message);
        showList();
        loadRooms();
        return;
      }
      if (initial) {
        els.messages.replaceChildren();
        var box = el('div', 'flvc-chat-empty');
        box.appendChild(el('span', 'big', '⚠️'));
        box.appendChild(el('div', null, e.message));
        var retry = el('button', 'flvc-btn primary', 'Erneut versuchen');
        retry.type = 'button';
        retry.style.marginTop = '14px';
        retry.addEventListener('click', function () {
          els.messages.replaceChildren(el('div', 'flvc-load', 'Nachrichten werden geladen …'));
          loadMessages(true).catch(function () {});
        });
        box.appendChild(retry);
        var back = el('button', 'flvc-btn ghost', 'Zur Raumliste');
        back.type = 'button';
        back.style.marginTop = '8px';
        back.addEventListener('click', function () { showList(); loadRooms(); });
        box.appendChild(el('div'));
        box.appendChild(back);
        els.messages.appendChild(box);
      } else {
        setStatus(els.chatStatus, e.message, true);
      }
      throw e;
    }).then(function () { state.polling = false; },
            function (e) { state.polling = false; throw e; });
  }

  function loadOlder(btn) {
    if (!state.room || !state.messages.length || state.busy['older']) return;
    var roomId = state.room.id;
    var oldest = state.messages[0].id;
    withBusy('older', btn, 'Lädt …', function () {
      return api('/chat-rooms/' + encodeURIComponent(roomId) +
        '/messages?before_id=' + encodeURIComponent(oldest) + '&limit=100')
        .then(function (data) {
          if (!state.room || String(state.room.id) !== String(roomId)) return;
          mergeMessages(Array.isArray(data.messages) ? data.messages : [], false);
          state.hasMoreOlder = !!data.has_more;
          renderMessages('keep');
        });
    }).catch(function (e) { toast(e.message); });
  }

  function updateRoomMeta() {
    var bits = [];
    /* Teilnehmerliste kann Inaktive ausblenden: groesseren echten Wert zeigen. */
    var count = Math.max(state.members.length,
      state.room ? (num(state.room.member_count) || 0) : 0);
    if (count) bits.push(count === 1 ? '1 Teilnehmer' : count + ' Teilnehmer');
    if (state.room && state.room.is_private) bits.push('🔒 Privat');
    if (state.room && str(state.room.description).trim()) bits.push(str(state.room.description));
    els.roomMeta.textContent = bits.join(' · ');
    els.membersOpen.textContent = state.members.length ? '👥 ' + state.members.length : '👥';
  }

  /* ================= Nachrichten rendern ================= */
  function isNearBottom() {
    var m = els.messages;
    return m.scrollHeight - m.scrollTop - m.clientHeight < 90;
  }
  els.messages.addEventListener('scroll', function () {
    state.nearBottom = isNearBottom();
    if (state.nearBottom) els.jump.hidden = true;
  });
  els.jump.addEventListener('click', function () {
    els.messages.scrollTop = els.messages.scrollHeight;
    state.nearBottom = true;
    els.jump.hidden = true;
    markRead();
  });

  function renderMessages(forceScroll) {
    var keepPos = forceScroll === 'keep';
    var wasNear = (!keepPos && forceScroll) || state.nearBottom || isNearBottom();
    var prevCount = els.messages.querySelectorAll('.flvc-msg-row').length;
    var prevHeight = els.messages.scrollHeight, prevTop = els.messages.scrollTop;
    els.messages.replaceChildren();
    if (state.hasMoreOlder && state.messages.length) {
      var older = el('button', 'flvc-btn ghost flvc-older', 'Ältere Nachrichten laden');
      older.type = 'button';
      older.addEventListener('click', function () { loadOlder(older); });
      els.messages.appendChild(older);
    }

    if (state.messages.length === 0) {
      var empty = el('div', 'flvc-chat-empty');
      empty.appendChild(el('span', 'big', '💬'));
      empty.appendChild(el('div', null, 'Noch keine Nachrichten in diesem Raum. Schreib die erste!'));
      els.messages.appendChild(empty);
      return;
    }

    var lastDay = '';
    state.messages.forEach(function (m) {
      var day = dayLabel(m.created_at);
      if (day && day !== lastDay) {
        lastDay = day;
        els.messages.appendChild(el('div', 'flvc-day', day));
      }
      var mine = !!(state.me && String(m.user_id) === String(state.me.id));
      var row = el('div', 'flvc-msg-row' + (mine ? ' mine' : ''));
      row.appendChild(avatar(m));

      var wrap = el('div', 'flvc-msg-wrap');
      var who = nameOf(m) + (mine ? ' (du)' : '');
      wrap.appendChild(el('p', 'flvc-msg-who', who));
      var bubble = el('div', 'flvc-msg');
      if (m.deleted) {
        bubble.textContent = 'Nachricht gelöscht';
      } else {
        if (m.image && m.image.url) {
          var img = document.createElement('img');
          img.className = 'flvc-msg-img';
          img.alt = 'Bild von ' + nameOf(m);
          img.loading = 'lazy';
          if (m.image.width && m.image.height) {
            img.width = m.image.width; img.height = m.image.height;
          }
          img.addEventListener('error', function () {
            var note = el('span', null, 'Bild konnte nicht geladen werden.');
            img.replaceWith(note);
          });
          img.addEventListener('click', function () {
            window.open(API + '/chat-rooms/' + encodeURIComponent(state.room.id) +
              '/messages/' + encodeURIComponent(m.id) + '/image', '_blank', 'noopener');
          });
          // Same-origin: Session-Cookie geht mit, Server prüft Mitgliedschaft.
          img.src = API + '/chat-rooms/' + encodeURIComponent(state.room.id) +
            '/messages/' + encodeURIComponent(m.id) + '/image';
          bubble.appendChild(img);
        }
        if (str(m.body).trim()) bubble.appendChild(document.createTextNode(str(m.body)));
        if (!bubble.childNodes.length) bubble.textContent = str(m.body);
      }
      wrap.appendChild(bubble);
      var t = timeLabel(m.created_at);
      if (t) wrap.appendChild(el('p', 'flvc-msg-time', t));
      row.appendChild(wrap);

      if (!m.deleted) {
        var menu = el('button', 'flvc-msg-menu', '⋯');
        menu.type = 'button';
        menu.setAttribute('aria-label', 'Aktionen zur Nachricht von ' + nameOf(m));
        menu.setAttribute('aria-haspopup', 'dialog');
        menu.addEventListener('click', function () {
          openActionMenu({ kind: 'message', userId: m.user_id, name: nameOf(m),
                           messageId: m.id, role: memberRole(m.user_id) });
        });
        row.appendChild(menu);
      }
      els.messages.appendChild(row);
    });

    var grew = state.messages.length > prevCount;
    if (keepPos) {
      els.messages.scrollTop = prevTop + (els.messages.scrollHeight - prevHeight);
    } else if (wasNear) {
      els.messages.scrollTop = els.messages.scrollHeight;
      state.nearBottom = true;
      els.jump.hidden = true;
    } else if (grew && !forceScroll) {
      els.jump.hidden = false;   // nicht wegscrollen, nur Hinweis zeigen
    }
  }

  function memberRole(userId) {
    for (var i = 0; i < state.members.length; i++) {
      if (String(state.members[i].user_id) === String(userId)) return state.members[i].role;
    }
    return null;
  }

  /* ================= Senden ================= */
  function clientMsgId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
  }
  function syncSendBtn() {
    var joined = !state.room || state.room.joined !== false;
    els.send.disabled = !joined ||
      (!els.input.value.trim() && !state.pendingImage) || !!state.busy.send;
  }
  /* Globale Moderation darf mitlesen/moderieren, aber nur Teilnehmer
     schreiben (Server lehnt sonst ab) – ehrlich sperren statt Fehler. */
  function syncSendForm() {
    var joined = !state.room || state.room.joined !== false;
    els.input.disabled = !joined;
    els.emojiOpen.disabled = !joined;
    els.imageOpen.disabled = !joined;
    els.input.placeholder = joined ? 'Nachricht schreiben …'
      : 'Moderations-Ansicht – nur Teilnehmer können schreiben.';
    syncSendBtn();
  }

  /* Emoji-Picker: normale Unicode-Emoji, werden in den Text eingefügt. */
  var EMOJIS = ['😀','😂','🤣','😊','😍','😘','😎','🤔','😴','🥳','😭','😡','🥺','😴','👍','👎','👏','🙏','💪','🔥','❤️','💯','🎉','🎶','🍻','☕','🍕','⚽','🎮','🚗','🌙','☀️','⭐','💎','👑','🐶','🐱','🌹','😜','🤯','👀','✅','❌','⏰','📷','💬','🫶','🤝'];
  EMOJIS.forEach(function (e) {
    var b = el('button', 'flvc-emoji', e);
    b.type = 'button';
    b.setAttribute('aria-label', 'Emoji ' + e + ' einfügen');
    b.addEventListener('click', function () {
      var start = els.input.selectionStart != null ? els.input.selectionStart : els.input.value.length;
      var end = els.input.selectionEnd != null ? els.input.selectionEnd : start;
      els.input.value = (els.input.value.slice(0, start) + e + els.input.value.slice(end)).slice(0, 500);
      els.input.focus();
      var pos = Math.min(start + e.length, els.input.value.length);
      try { els.input.setSelectionRange(pos, pos); } catch (err) {}
      els.input.dispatchEvent(new Event('input'));
    });
    els.emojiPanel.appendChild(b);
  });
  els.emojiOpen.addEventListener('click', function () {
    var open = els.emojiPanel.hidden;
    els.emojiPanel.hidden = !open;
    els.emojiOpen.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) els.input.focus();
  });

  /* Bild: ehrlich komprimieren (Canvas -> JPEG, max. 1280px, Ziel
     <=180 KB), Vorschau zeigen, erst Server-Erfolg zählt als gesendet.
     Kein Fake-Upload: bei Fehler bleibt das Bild in der Vorschau. */
  function clearPendingImage() {
    if (state.pendingImage && state.pendingImage.previewUrl)
      URL.revokeObjectURL(state.pendingImage.previewUrl);
    state.pendingImage = null;
    els.imagePreview.hidden = true;
    els.imagePreviewImg.removeAttribute('src');
    els.imageFile.value = '';
    syncSendBtn();
  }
  els.imageRemove.addEventListener('click', clearPendingImage);
  els.imageOpen.addEventListener('click', function () { els.imageFile.click(); });
  els.imageFile.addEventListener('change', function () {
    var file = els.imageFile.files && els.imageFile.files[0];
    if (!file) return;
    if (['image/jpeg', 'image/png', 'image/webp'].indexOf(file.type) === -1) {
      toast('Nur JPEG-, PNG- oder WebP-Bilder sind erlaubt.');
      els.imageFile.value = '';
      return;
    }
    compressImage(file).then(function (img) {
      clearPendingImage();
      state.pendingImage = img;
      els.imagePreviewImg.src = img.previewUrl;
      els.imagePreviewInfo.textContent =
        'Bild bereit (' + img.width + '×' + img.height + ', ca. ' +
        Math.max(1, Math.round(img.byte_size / 1024)) + ' KB). ' +
        'Optional Text dazu schreiben, dann Senden.';
      els.imagePreview.hidden = false;
      syncSendBtn();
      els.input.focus();
    }).catch(function (e) {
      toast(e.message || 'Bild konnte nicht gelesen werden.');
      els.imageFile.value = '';
    });
  });
  function compressImage(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var maxSide = 1280;
          var scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
          var w = Math.max(1, Math.round(img.naturalWidth * scale));
          var h = Math.max(1, Math.round(img.naturalHeight * scale));
          var attempts = [
            { w: w, h: h, q: 0.82 }, { w: w, h: h, q: 0.65 },
            { w: Math.round(w * 0.7), h: Math.round(h * 0.7), q: 0.6 },
            { w: Math.round(w * 0.5), h: Math.round(h * 0.5), q: 0.55 },
            { w: 640, h: Math.max(1, Math.round(640 * h / w)), q: 0.5 }
          ];
          var i = 0;
          (function tryNext() {
            if (i >= attempts.length) {
              URL.revokeObjectURL(url);
              reject(new Error('Bild ist auch komprimiert zu groß. Bitte ein kleineres Bild wählen.'));
              return;
            }
            var a = attempts[i++];
            var canvas = document.createElement('canvas');
            canvas.width = Math.max(1, a.w); canvas.height = Math.max(1, a.h);
            var ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            canvas.toBlob(function (blob) {
              if (!blob) { tryNext(); return; }
              if (blob.size > 180 * 1024) { tryNext(); return; }
              var reader = new FileReader();
              reader.onload = function () {
                var dataUrl = String(reader.result || '');
                var b64 = dataUrl.split(',')[1] || '';
                if (!b64) { tryNext(); return; }
                resolve({
                  mime: 'image/jpeg', data_base64: b64,
                  width: canvas.width, height: canvas.height,
                  byte_size: blob.size, previewUrl: URL.createObjectURL(blob)
                });
                URL.revokeObjectURL(url);
              };
              reader.onerror = function () { tryNext(); };
              reader.readAsDataURL(blob);
            }, 'image/jpeg', a.q);
          })();
        } catch (e) {
          URL.revokeObjectURL(url);
          reject(new Error('Bild konnte nicht verarbeitet werden.'));
        }
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('Bild konnte nicht gelesen werden.'));
      };
      img.src = url;
    });
  }
  function syncInputCount() {
    var c = $('flvc-input-count'); if (!c) return;
    var n = els.input.value.length;
    c.hidden = n < 400;
    c.textContent = n + '/500';
    c.classList.toggle('warn', n >= 500);
  }
  els.input.addEventListener('input', function () {
    syncInputCount();
    els.input.style.height = 'auto';
    els.input.style.height = Math.min(els.input.scrollHeight, 120) + 'px';
    syncSendBtn();
  });
  els.input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      els.sendForm.requestSubmit ? els.sendForm.requestSubmit() : sendMessage();
    }
  });
  els.sendForm.addEventListener('submit', function (e) {
    e.preventDefault();
    sendMessage();
  });

  function sendMessage() {
    var body = els.input.value.trim();
    var image = state.pendingImage;
    if ((!body && !image) || !state.room) return;
    if (body.length > 500) { toast('Nachricht: maximal 500 Zeichen.'); return; }
    var roomId = state.room.id;
    withBusy('send', els.send, 'Senden …', function () {
      return (body ? api('/moderation/check-text', { method: 'POST', body: { text: body, context: 'chat' } }) : Promise.resolve()).then(function () {
      return api('/chat-rooms/' + encodeURIComponent(roomId) + '/messages', {
        method: 'POST',
        body: {
          body: body, client_msg_id: clientMsgId(),
          image: image ? { mime: image.mime, data_base64: image.data_base64,
                           width: image.width, height: image.height } : null
        }
      }).then(function (data) {
        els.input.value = '';
        syncInputCount();
        clearPendingImage();
        els.emojiPanel.hidden = true;
        els.input.style.height = 'auto';
        state.nearBottom = true;
        els.jump.hidden = true;
        /* Server antwortet {id,duplicate,created_at,image}, nicht mit
           der ganzen Nachricht – aus echter Antwort + eigenem
           Teilnehmer-Eintrag zusammensetzen statt auf Polling warten. */
        var m = data && data.message;
        if (!m && data && data.id != null) {
          var meMember = state.members.filter(function (x) { return x.is_me; })[0] || {};
          m = { id: data.id, body: body, image: data.image || null,
                created_at: data.created_at || new Date().toISOString(),
                user_id: state.me ? state.me.id : meMember.user_id,
                username: meMember.username, display_name: meMember.display_name,
                avatar_url: meMember.avatar_url };
        }
        if (m && m.id != null) {
          mergeMessages([m], false);
          renderMessages(true);
          markRead();
        } else {
          return loadMessages(false).catch(function () {});
        }
      });
      });
    }).then(syncSendBtn, function (e) {
      syncSendBtn();
      toast(e.message);   // Text bleibt im Feld, nichts geht verloren
    });
  }

  /* ================= Sheets (allgemein) ================= */
  var sheets = ['create', 'members', 'action', 'report', 'confirm', 'manage', 'admin'];
  function openSheet(name) {
    sheets.forEach(function (s) {
      $('flvc-' + s + '-sheet').hidden = s !== name;
      $('flvc-' + s + '-backdrop').hidden = s !== name;
    });
    state.lastFocus = document.activeElement;
    var sheet = $('flvc-' + name + '-sheet');
    var focusable = sheet.querySelector('input,textarea,select,button:not([disabled])');
    if (focusable) setTimeout(function () { focusable.focus(); }, 30);
  }
  function closeSheets() {
    sheets.forEach(function (s) {
      $('flvc-' + s + '-sheet').hidden = true;
      $('flvc-' + s + '-backdrop').hidden = true;
    });
    state.actionCtx = null;
    if (state.lastFocus && state.lastFocus.isConnected) state.lastFocus.focus();
  }
  sheets.forEach(function (s) {
    $('flvc-' + s + '-backdrop').addEventListener('click', closeSheets);
  });
  ['create', 'members', 'action', 'report', 'manage', 'admin'].forEach(function (s) {
    $('flvc-' + s + '-close').addEventListener('click', closeSheets);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSheets();
  });

  /* ================= Raum erstellen ================= */
  function openCreate() {
    $('flvc-create-error').hidden = true;
    openSheet('create');
  }
  els.createOpen.addEventListener('click', openCreate);

  $('flvc-create-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('flvc-create-name').value.trim();
    var desc = $('flvc-create-desc').value.trim();
    var errBox = $('flvc-create-error');
    if (name.length < 3) {
      errBox.textContent = 'Raumname: mindestens 3 Zeichen.';
      errBox.hidden = false;
      $('flvc-create-name').focus();
      return;
    }
    errBox.hidden = true;
    withBusy('create-room', $('flvc-create-submit'), 'Wird erstellt …', function () {
      var visEl = document.querySelector('input[name="flvc-create-vis"]:checked');
      var visibility = visEl && visEl.value === 'private' ? 'private' : 'public';
      return api('/chat-rooms', { method: 'POST',
        body: { name: name, description: desc, visibility: visibility } })
        .then(function (data) {
          var room = data.room || {};
          room.joined = true;
          $('flvc-create-name').value = '';
          $('flvc-create-desc').value = '';
          $('flvc-create-name').dispatchEvent(new Event('input'));
          $('flvc-create-desc').dispatchEvent(new Event('input'));
          closeSheets();
          toast('Chatraum „' + str(room.name || name) + '“ erstellt.');
          loadRooms();
          if (room.id != null) openRoom(room);
        });
    }).catch(function (err) {
      errBox.textContent = err.message;
      errBox.hidden = false;
    });
  });

  /* ================= Teilnehmer ================= */
  function renderMembers() {
    els.membersTitle.textContent = state.members.length
      ? 'Teilnehmer (' + state.members.length + ')' : 'Teilnehmer';
    els.members.replaceChildren();
    if (!state.members.length) {
      els.members.appendChild(el('p', 'flvc-note',
        'Teilnehmerliste gerade nicht verfügbar. Bitte öffne den Raum erneut.'));
      return;
    }
    var order = { owner: 0, moderator: 1, member: 2 };
    var sorted = state.members.slice().sort(function (a, b) {
      return (order[a.role] != null ? order[a.role] : 3) -
             (order[b.role] != null ? order[b.role] : 3);
    });
    sorted.forEach(function (member) {
      var row = el('div', 'flvc-member');
      row.appendChild(avatar(member));
      var who = el('div', 'flvc-member-who');
      var mine = !!(state.me && String(member.user_id) === String(state.me.id));
      who.appendChild(el('b', null, nameOf(member) + (mine ? ' (du)' : '')));
      if (member.username) who.appendChild(el('span', null, '@' + str(member.username)));
      row.appendChild(who);
      var label = roleLabel(member.role);
      if (label) row.appendChild(el('span', 'flvc-role' + (member.role === 'owner' ? ' owner' : ''), label));
      if (!mine) {
        var menu = el('button', 'flvc-icon', '⋯');
        menu.type = 'button';
        menu.setAttribute('aria-label', 'Aktionen zu ' + nameOf(member));
        menu.setAttribute('aria-haspopup', 'dialog');
        menu.addEventListener('click', function () {
          openActionMenu({ kind: 'member', userId: member.user_id, name: nameOf(member),
                           messageId: null, role: member.role });
        });
        row.appendChild(menu);
      }
      els.members.appendChild(row);
    });
  }
  els.membersOpen.addEventListener('click', function () {
    renderMembers();
    openSheet('members');
  });

  /* ================= Aktions-Menü ================= */
  function actionButton(title, sub, danger, onClick) {
    var b = el('button', 'flvc-action' + (danger ? ' danger' : ''));
    b.type = 'button';
    b.appendChild(document.createTextNode(title));
    if (sub) b.appendChild(el('small', null, sub));
    b.addEventListener('click', function () { onClick(b); });
    return b;
  }

  function openActionMenu(ctx) {
    state.actionCtx = ctx;
    var list = $('flvc-action-list');
    list.replaceChildren();
    $('flvc-action-title').textContent =
      ctx.kind === 'room' ? str(state.room && state.room.name) || 'Raum' : ctx.name;

    if (ctx.kind === 'room') {
      list.appendChild(actionButton('👥 Teilnehmer anzeigen', null, false, function () {
        renderMembers(); openSheet('members');
      }));
      if (canModerate()) {
        list.appendChild(actionButton('✉️ Zugang verwalten',
          'Personen einladen, Einladungen und Beitrittsanfragen sehen.', false, function () {
          openManage();
        }));
      }
      if (isOwner()) {
        var toPrivate = !(state.room && state.room.is_private);
        list.appendChild(actionButton(
          toPrivate ? '🔒 Raum privat machen' : '🌍 Raum öffentlich machen',
          toPrivate
            ? 'Danach kommen nur noch Eingeladene oder freigegebene Anfragen hinein. Bestehende Mitglieder bleiben.'
            : 'Danach kann jeder registrierte Erwachsene beitreten.',
          false, function () {
            closeSheets();
            confirmAction(toPrivate ? 'Raum privat machen?' : 'Raum öffentlich machen?',
              toPrivate
                ? '„' + str(state.room.name) + '“ wird privat. Bestehende Mitglieder bleiben im Raum.'
                : '„' + str(state.room.name) + '“ wird öffentlich, jeder kann beitreten.',
              toPrivate ? 'Ja, privat' : 'Ja, öffentlich',
              function () { return setVisibility(toPrivate ? 'private' : 'public'); });
          }));
      }
      if (!isOwner()) {
        list.appendChild(actionButton('🚩 Raum melden',
          'Geht an die Flivanto-Moderation / den Admin.', false, function () {
          openReport({ kind: 'room', userId: null, name: str(state.room.name), messageId: null });
        }));
      }
      /* Inhaber kann nicht verlassen (nur loeschen), Nicht-Teilnehmer
         (Moderations-Ansicht) ebenfalls nicht. */
      if (!isOwner() && state.room && state.room.joined) {
        list.appendChild(actionButton('🚪 Raum verlassen',
          state.room.is_private
            ? 'Wieder hinein geht es nur per Einladung oder freigegebener Anfrage.'
            : 'Du kannst später wieder beitreten.', false, function () {
            closeSheets();
            confirmAction('Raum verlassen?',
              'Du verlässt „' + str(state.room.name) + '“. Deine bisherigen Nachrichten bleiben im Raum.',
              'Ja, verlassen', leaveRoom);
          }));
      }
      if (isOwner()) {
        list.appendChild(actionButton('🗑️ Raum löschen',
          'Der Raum und alle Nachrichten werden endgültig gelöscht.', true, function () {
            closeSheets();
            confirmAction('Raum endgültig löschen?',
              '„' + str(state.room.name) + '“ und alle Nachrichten darin werden endgültig gelöscht. Das kann nicht rückgängig gemacht werden.',
              'Ja, löschen', deleteRoom);
          }));
      }
    } else if (state.me && String(ctx.userId) === String(state.me.id)) {
      if (ctx.kind === 'message') {
        list.appendChild(actionButton('🗑️ Nachricht löschen',
          'Die Nachricht (inkl. Bild) wird für alle entfernt.', true, function () {
          closeSheets();
          confirmAction('Nachricht löschen?', 'Diese Nachricht wird für alle im Raum gelöscht.',
            'Ja, löschen', function () { return deleteMessage(ctx); });
        }));
      }
    } else {
      list.appendChild(actionButton('🚩 Melden',
        ctx.kind === 'message' ? 'Diese Nachricht und die Person melden.'
                               : 'Diese Person melden.', false, function () {
        openReport(ctx);
      }));
      list.appendChild(actionButton('⛔ Blockieren',
        'Du siehst diese Person nicht mehr und sie kann dich nicht mehr erreichen.', true, function () {
        closeSheets();
        confirmAction('Person blockieren?',
          '„' + ctx.name + '“ wird blockiert. Du kannst das später in deinen Einstellungen wieder aufheben, falls dort angeboten.',
          'Ja, blockieren', function () { return blockUser(ctx); });
      }));
      // Entfernen nur für Inhaber/Moderator, nie den Inhaber selbst,
      // Moderatoren entfernen nur normale Teilnehmer.
      var mayRemove = canModerate() && ctx.role !== 'owner' &&
        (isOwner() || ctx.role !== 'moderator');
      if (isOwner() && ctx.kind === 'member' && ctx.role !== 'owner') {
        var makeMod = ctx.role !== 'moderator';
        list.appendChild(actionButton(
          makeMod ? '🛡️ Zum Raum-Moderator machen' : '🛡️ Moderator-Rechte entfernen',
          makeMod ? 'Kann Teilnehmer entfernen und Zugang verwalten.' : null,
          false, function () {
            closeSheets();
            return setModerator(ctx, makeMod).catch(function (e) { toast(e.message); });
          }));
      }
      if (mayRemove) {
        list.appendChild(actionButton('👢 Aus dem Raum entfernen',
          'Die Person wird aus diesem Chatraum entfernt.', true, function () {
          closeSheets();
          confirmAction('Aus dem Raum entfernen?',
            '„' + ctx.name + '“ wird aus „' + str(state.room.name) + '“ entfernt.',
            'Ja, entfernen', function () { return removeUser(ctx); });
        }));
        list.appendChild(actionButton('⛔ Entfernen und sperren',
          'Die Person kann diesem Raum nicht wieder beitreten.', true, function () {
          closeSheets();
          confirmAction('Entfernen und sperren?',
            '„' + ctx.name + '“ wird aus „' + str(state.room.name) + '“ entfernt und für diesen Raum gesperrt.',
            'Ja, sperren', function () { return removeUser(ctx, true); });
        }));
      }
    }
    openSheet('action');
  }
  els.roomMenuOpen.addEventListener('click', function () {
    openActionMenu({ kind: 'room' });
  });

  /* ================= Melden ================= */
  function openReport(ctx) {
    state.reportCtx = ctx;
    $('flvc-report-who').textContent = ctx.kind === 'message'
      ? 'Du meldest eine Nachricht von „' + ctx.name + '“ in diesem Raum.'
      : ctx.kind === 'room'
        ? 'Du meldest den Raum „' + ctx.name + '“.'
        : 'Du meldest „' + ctx.name + '“ in diesem Raum.';
    $('flvc-report-error').hidden = true;
    openSheet('report');
  }
  $('flvc-report-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var ctx = state.reportCtx;
    if (!ctx || !state.room) return;
    var reason = $('flvc-report-reason').value;
    var note = $('flvc-report-note').value.trim();
    var errBox = $('flvc-report-error');
    if (!reason) {
      errBox.textContent = 'Bitte wähle einen Grund aus.';
      errBox.hidden = false;
      $('flvc-report-reason').focus();
      return;
    }
    errBox.hidden = true;
    withBusy('report', $('flvc-report-submit'), 'Wird gesendet …', function () {
      return api('/chat-rooms/' + encodeURIComponent(state.room.id) + '/report', {
        method: 'POST',
        body: {
          reported_user_id: ctx.userId,
          message_id: ctx.messageId != null ? ctx.messageId : null,
          reason: reason, details: note || null
        }
      }).then(function (data) {
        $('flvc-report-reason').value = '';
        $('flvc-report-note').value = '';
        closeSheets();
        toast(data && data.duplicate
          ? 'Diese Meldung liegt der Moderation / dem Admin bereits vor.'
          : 'Danke, deine Meldung wurde an die Moderation / den Admin gesendet.');
      });
    }).catch(function (err) {
      errBox.textContent = err.message;
      errBox.hidden = false;
    });
  });

  /* ================= Bestätigen + Raum-Aktionen ================= */
  function confirmAction(title, text, okLabel, fn) {
    $('flvc-confirm-title').textContent = title;
    $('flvc-confirm-text').textContent = text;
    var ok = $('flvc-confirm-ok');
    ok.textContent = okLabel;
    state.confirmFn = fn;
    openSheet('confirm');
  }
  $('flvc-confirm-cancel').addEventListener('click', closeSheets);
  $('flvc-confirm-ok').addEventListener('click', function () {
    var fn = state.confirmFn;
    if (!fn) { closeSheets(); return; }
    withBusy('confirm', $('flvc-confirm-ok'), 'Bitte warten …', function () {
      return Promise.resolve(fn()).then(closeSheets);
    }).catch(function (e) { toast(e.message); });
  });

  function leaveRoom() {
    var room = state.room;
    return api('/chat-rooms/' + encodeURIComponent(room.id) + '/leave', { method: 'POST', body: {} })
      .then(function () {
        toast('Du hast „' + str(room.name) + '“ verlassen.');
        showList();
        return loadRooms();
      });
  }
  function deleteRoom() {
    var room = state.room;
    return api('/chat-rooms/' + encodeURIComponent(room.id), { method: 'DELETE' })
      .then(function () {
        toast('Chatraum „' + str(room.name) + '“ wurde gelöscht.');
        showList();
        return loadRooms();
      });
  }
  function blockUser(ctx) {
    return api('/chat-rooms/blocks', { method: 'POST', body: { target_user_id: ctx.userId } })
      .then(function () {
        toast('„' + ctx.name + '“ wurde blockiert.');
        /* Server blendet die Person aus: lokal sofort entfernen,
           Polling wuerde alte Nachrichten sonst stehen lassen. */
        state.messages = state.messages.filter(function (m) {
          var drop = String(m.user_id) === String(ctx.userId);
          if (drop) delete state.seenIds[String(m.id)];
          return !drop;
        });
        renderMessages(false);
        return loadMessages(false).catch(function () {});
      });
  }
  function setVisibility(visibility) {
    return api('/chat-rooms/' + encodeURIComponent(state.room.id) + '/visibility', {
      method: 'POST', body: { visibility: visibility }
    }).then(function (data) {
      if (data.room) state.room = Object.assign({}, state.room, data.room);
      updateRoomMeta();
      toast(visibility === 'private' ? 'Raum ist jetzt privat. 🔒' : 'Raum ist jetzt öffentlich. 🌍');
      loadRooms();
    });
  }
  function deleteMessage(ctx) {
    return api('/chat-rooms/' + encodeURIComponent(state.room.id) +
      '/messages/' + encodeURIComponent(ctx.messageId), { method: 'DELETE' })
      .then(function () {
        state.messages = state.messages.map(function (m) {
          return String(m.id) === String(ctx.messageId)
            ? Object.assign({}, m, { deleted: true, body: '', image: null }) : m;
        });
        renderMessages(false);
        toast('Nachricht gelöscht.');
      });
  }
  function setModerator(ctx, makeMod) {
    return api('/chat-rooms/' + encodeURIComponent(state.room.id) +
      '/moderators/' + encodeURIComponent(ctx.userId),
      { method: makeMod ? 'POST' : 'DELETE', body: makeMod ? {} : undefined })
      .then(function () {
        toast(makeMod ? '„' + ctx.name + '“ ist jetzt Raum-Moderator.'
                      : 'Moderator-Rechte von „' + ctx.name + '“ entfernt.');
        return loadMessages(false).catch(function () {});
      });
  }
  function removeUser(ctx, ban) {
    return api('/chat-rooms/' + encodeURIComponent(state.room.id) +
      '/members/' + encodeURIComponent(ctx.userId) + '/remove', {
      method: 'POST', body: { ban: !!ban }
    }).then(function () {
      toast(ban ? '„' + ctx.name + '“ wurde entfernt und für diesen Raum gesperrt.'
                : '„' + ctx.name + '“ wurde aus dem Raum entfernt.');
      state.members = state.members.filter(function (m) {
        return String(m.user_id) !== String(ctx.userId);
      });
      updateRoomMeta(); renderMembers();
      return loadMessages(false).catch(function () {});
    });
  }

  /* ================= Zugang verwalten (Einladen/Anfragen) ================= */
  function personRow(person, buttons) {
    var row = el('div', 'flvc-member');
    row.appendChild(avatar(person));
    var who = el('div', 'flvc-member-who');
    who.appendChild(el('b', null, nameOf(person)));
    if (person.username) who.appendChild(el('span', null, '@' + str(person.username)));
    row.appendChild(who);
    (buttons || []).forEach(function (b) { row.appendChild(b); });
    return row;
  }
  function smallBtn(label, cls, fn) {
    var b = el('button', 'flvc-btn sm ' + cls, label);
    b.type = 'button';
    b.addEventListener('click', function () { fn(b); });
    return b;
  }
  function openManage() {
    if (!state.room) return;
    $('flvc-invite-search').value = '';
    $('flvc-invite-results').replaceChildren(
      el('p', 'flvc-note', 'Tippe mindestens 2 Zeichen, um eine Person zu finden.'));
    openSheet('manage');
    loadManageLists();
  }
  function loadManageLists() {
    if (!state.room) return;
    var roomId = state.room.id;
    var inviteBox = $('flvc-invite-list');
    var requestBox = $('flvc-request-list');
    inviteBox.replaceChildren(el('p', 'flvc-note', 'Wird geladen …'));
    requestBox.replaceChildren(el('p', 'flvc-note', 'Wird geladen …'));
    api('/chat-rooms/' + encodeURIComponent(roomId) + '/invites').then(function (data) {
      if (!state.room || String(state.room.id) !== String(roomId)) return;
      inviteBox.replaceChildren();
      var invites = Array.isArray(data.invites) ? data.invites : [];
      if (!invites.length) {
        inviteBox.appendChild(el('p', 'flvc-note', 'Keine offenen Einladungen.'));
        return;
      }
      invites.forEach(function (person) {
        inviteBox.appendChild(personRow(person, [
          smallBtn('Zurückziehen', 'ghost', function (btn) {
            withBusy('invite-del-' + person.user_id, btn, '…', function () {
              return api('/chat-rooms/' + encodeURIComponent(roomId) + '/invites/' +
                encodeURIComponent(person.user_id), { method: 'DELETE' })
                .then(function () {
                  toast('Einladung an „' + nameOf(person) + '“ zurückgezogen.');
                  loadManageLists();
                });
            }).catch(function (e) { toast(e.message); });
          })
        ]));
      });
    }).catch(function (e) {
      inviteBox.replaceChildren(el('p', 'flvc-note', e.message));
    });
    api('/chat-rooms/' + encodeURIComponent(roomId) + '/join-requests').then(function (data) {
      if (!state.room || String(state.room.id) !== String(roomId)) return;
      requestBox.replaceChildren();
      var requests = Array.isArray(data.join_requests) ? data.join_requests : [];
      if (!requests.length) {
        requestBox.appendChild(el('p', 'flvc-note', 'Keine offenen Beitrittsanfragen.'));
        return;
      }
      requests.forEach(function (person) {
        requestBox.appendChild(personRow(person, [
          smallBtn('Freigeben', 'primary', function (btn) {
            decideRequest(roomId, person, 'approve', btn);
          }),
          smallBtn('Ablehnen', 'ghost', function (btn) {
            decideRequest(roomId, person, 'reject', btn);
          })
        ]));
      });
    }).catch(function (e) {
      requestBox.replaceChildren(el('p', 'flvc-note', e.message));
    });
  }
  function decideRequest(roomId, person, verb, btn) {
    withBusy('req-' + verb + '-' + person.user_id, btn, '…', function () {
      return api('/chat-rooms/' + encodeURIComponent(roomId) + '/join-requests/' +
        encodeURIComponent(person.user_id) + '/' + verb, { method: 'POST', body: {} })
        .then(function () {
          toast(verb === 'approve'
            ? '„' + nameOf(person) + '“ ist jetzt im Raum.'
            : 'Anfrage von „' + nameOf(person) + '“ abgelehnt.');
          loadManageLists();
          loadMessages(false).catch(function () {});
        });
    }).catch(function (e) { toast(e.message); });
  }
  var inviteSearchTimer = null;
  $('flvc-invite-search').addEventListener('input', function () {
    clearTimeout(inviteSearchTimer);
    var q = $('flvc-invite-search').value.trim();
    var box = $('flvc-invite-results');
    var seq = ++state.inviteSeq;
    if (q.length < 2) {
      box.replaceChildren(el('p', 'flvc-note', 'Tippe mindestens 2 Zeichen, um eine Person zu finden.'));
      return;
    }
    inviteSearchTimer = setTimeout(function () {
      if (!state.room) return;
      var roomId = state.room.id;
      box.replaceChildren(el('p', 'flvc-note', 'Suche läuft …'));
      api('/chat-rooms/user-search?q=' + encodeURIComponent(q)).then(function (data) {
        if (seq !== state.inviteSeq || !state.room ||
            String(state.room.id) !== String(roomId)) return;
        box.replaceChildren();
        var users = Array.isArray(data.users) ? data.users : [];
        if (!users.length) {
          box.appendChild(el('p', 'flvc-note', 'Keine Person gefunden. Prüfe die Schreibweise.'));
          return;
        }
        users.forEach(function (person) {
          var isMember = state.members.some(function (m) {
            return String(m.user_id) === String(person.user_id);
          });
          box.appendChild(personRow(person, [
            isMember
              ? el('span', 'flvc-role', 'Schon dabei')
              : smallBtn('Einladen', 'primary', function (btn) {
                  withBusy('invite-' + person.user_id, btn, 'Senden …', function () {
                    return api('/chat-rooms/' + encodeURIComponent(roomId) + '/invites', {
                      method: 'POST', body: { user_id: person.user_id }
                    }).then(function (res) {
                      toast(res && res.duplicate
                        ? '„' + nameOf(person) + '“ ist bereits eingeladen.'
                        : 'Einladung an „' + nameOf(person) + '“ gesendet.');
                      loadManageLists();
                    });
                  }).catch(function (e) { toast(e.message); });
                })
          ]));
        });
      }).catch(function (e) {
        if (seq !== state.inviteSeq) return;
        box.replaceChildren(el('p', 'flvc-note', e.message));
      });
    }, 300);
  });

  /* ================= Admin/Moderation: Meldungen ================= */
  var REASON_LABELS = {
    harassment: 'Beleidigung/Belästigung', spam: 'Spam/Werbung',
    sexual_content: 'Unangemessener Inhalt', scam: 'Betrug/Täuschung',
    fake_profile: 'Fake-Profil', underage_suspected: 'Verdacht: minderjährig',
    other: 'Sonstiges'
  };
  els.adminOpen.addEventListener('click', function () {
    openSheet('admin');
    loadAdminReports();
  });
  function loadAdminReports() {
    var box = $('flvc-admin-list');
    box.replaceChildren(el('p', 'flvc-note', 'Meldungen werden geladen …'));
    api('/chat-rooms/admin/reports?status=open').then(function (data) {
      box.replaceChildren();
      var reports = Array.isArray(data.reports) ? data.reports : [];
      if (!reports.length) {
        box.appendChild(el('p', 'flvc-note', 'Keine offenen Meldungen. 🎉'));
        return;
      }
      reports.forEach(function (r) {
        var card = el('article', 'flvc-admin-card');
        card.appendChild(el('p', null,
          '🚩 ' + (REASON_LABELS[r.reason] || str(r.reason)) +
          ' · Raum „' + str(r.room && r.room.name) + '“' +
          (r.room && r.room.visibility === 'private' ? ' (privat)' : '')));
        card.appendChild(el('p', 'meta',
          'Gemeldet von ' + nameOf(r.reporter) +
          (r.reported_user ? ' · Gemeldet: ' + nameOf(r.reported_user) : ' · Raum-Meldung') +
          (r.created_at ? ' · ' + dayLabel(r.created_at) + ' ' + timeLabel(r.created_at) : '')));
        if (r.message) {
          card.appendChild(el('p', null, r.message.deleted
            ? 'Nachricht bereits gelöscht.'
            : 'Nachricht: ' + (str(r.message.body) || '(nur Bild)') +
              (r.message.has_image ? ' [mit Bild]' : '')));
        }
        if (str(r.details).trim()) card.appendChild(el('p', null, 'Ergänzung: ' + str(r.details)));
        var actions = el('div', 'flvc-admin-actions');
        [['reviewing', 'In Prüfung', 'ghost'], ['actioned', 'Erledigt (Maßnahme)', 'primary'],
         ['dismiss', 'Verwerfen', 'danger']].forEach(function (cfg) {
          actions.appendChild(smallBtn(cfg[1], cfg[2], function (btn) {
            withBusy('admin-report-' + r.id, btn, '…', function () {
              return api('/chat-rooms/admin/reports/' + encodeURIComponent(r.id) + '/action', {
                method: 'POST', body: { action: cfg[0] }
              }).then(function () {
                toast('Meldung aktualisiert.');
                loadAdminReports();
              });
            }).catch(function (e) { toast(e.message); });
          }));
        });
        if (r.room && r.room.id != null) {
          actions.appendChild(smallBtn('Raum öffnen', 'ghost', function () {
            closeSheets();
            openRoom({ id: r.room.id, name: r.room.name, joined: false,
                       is_private: r.room.visibility === 'private' });
          }));
        }
        card.appendChild(actions);
        box.appendChild(card);
      });
    }).catch(function (e) {
      box.replaceChildren(el('p', 'flvc-note', e.message));
    });
  }

  /* ================= Liste: Suche / Aktualisieren / Zurück ================= */
  var searchTimer = null;
  function syncSearchClear() {
    if (els.searchClear) els.searchClear.hidden = !els.search.value;
  }
  if (els.searchClear) els.searchClear.addEventListener('click', function () {
    els.search.value = ''; state.query = ''; syncSearchClear();
    loadRooms(); els.search.focus();
  });
  els.search.addEventListener('input', function () {
    syncSearchClear();
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      state.query = els.search.value;
      loadRooms();   /* serverseitig suchen, nicht nur die ersten 50 filtern */
    }, 300);
  });
  els.refresh.addEventListener('click', function () { loadRooms(els.refresh); });
  els.back.addEventListener('click', function () { showList(); loadRooms(); });

  /* Zeichenzähler im Erstellen-Formular (Snapshot 32). */
  [['flvc-create-name', 'flvc-create-name-count'],
   ['flvc-create-desc', 'flvc-create-desc-count']].forEach(function (pair) {
    var input = $(pair[0]), out = $(pair[1]);
    if (!input || !out) return;
    var sync = function () {
      out.textContent = input.value.length + '/' + input.maxLength;
    };
    input.addEventListener('input', sync); sync();
  });

  /* ================= Start ================= */
  renderRooms();          // zeigt ehrlich „werden geladen …“
  loadRooms();
})();
