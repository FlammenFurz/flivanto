/* Flivanto Snapshot 27 / KI2 – Chaträume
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
    search: $('flvc-search'), refresh: $('flvc-refresh'),
    createOpen: $('flvc-create-open'),
    roomName: $('flvc-room-name'), roomMeta: $('flvc-room-meta'),
    chatStatus: $('flvc-chat-status'), messages: $('flvc-messages'),
    jump: $('flvc-jump-new'), sendForm: $('flvc-send-form'),
    input: $('flvc-input'), send: $('flvc-send'),
    back: $('flvc-back'), membersOpen: $('flvc-members-open'),
    roomMenuOpen: $('flvc-room-menu-open'), members: $('flvc-members'),
    membersTitle: $('flvc-members-title')
  };

  var state = {
    rooms: [], roomsLoaded: false, query: '',
    room: null,          // aktueller Raum (aus messages.room oder Liste)
    me: null,            // {id, role} aus messages.me
    members: [], messages: [], seenIds: {},
    lastId: 0, nearBottom: true, pollTimer: null, polling: false,
    busy: {},            // Busy-Schutz pro Aktion
    actionCtx: null,     // {kind:'message'|'member'|'room', userId, name, messageId, role}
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
  function renderRooms() {
    els.rooms.replaceChildren();
    var q = state.query.trim().toLowerCase();
    var rooms = state.rooms.filter(function (r) {
      if (!q) return true;
      return (str(r.name) + ' ' + str(r.description) + ' ' + str(r.owner_name))
        .toLowerCase().indexOf(q) !== -1;
    });

    if (!state.roomsLoaded) {
      els.rooms.appendChild(el('div', 'flvc-load', 'Chaträume werden geladen …'));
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
      none.appendChild(el('div', null, 'Kein Chatraum passt zu deiner Suche.'));
      els.rooms.appendChild(none);
      return;
    }

    rooms.forEach(function (room) {
      var card = el('article', 'flvc-room');
      var ava = el('div', 'flvc-room-ava', (str(room.name).trim()[0] || '#').toUpperCase());
      ava.setAttribute('aria-hidden', 'true');
      card.appendChild(ava);

      var main = el('div', 'flvc-room-main');
      main.appendChild(el('h2', 'flvc-room-name', str(room.name) || 'Chatraum'));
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
      }
      if (meta.textContent) main.appendChild(meta);
      card.appendChild(main);

      var actions = el('div', 'flvc-room-actions');
      var btn = el('button', 'flvc-btn sm ' + (room.joined ? 'primary' : 'ghost'),
                   room.joined ? 'Öffnen' : 'Beitreten');
      btn.type = 'button';
      btn.addEventListener('click', function () {
        if (room.joined) openRoom(room);
        else joinRoom(room, btn);
      });
      actions.appendChild(btn);
      card.appendChild(actions);
      els.rooms.appendChild(card);
    });
  }

  function loadRooms(showBusyBtn) {
    return withBusy('load-rooms', showBusyBtn || null, 'Lädt …', function () {
      return api('/chat-rooms').then(function (data) {
        state.rooms = (Array.isArray(data.rooms) ? data.rooms : []).map(function(r){
          return Object.assign({}, r, { owner_id: r.creator && r.creator.id,
            owner_name: r.creator && (r.creator.display_name || r.creator.username) });
        });
        state.roomsLoaded = true;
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
    }).catch(function () { /* Fehler steht schon ehrlich in der Liste */ });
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

  /* ================= Chat öffnen / Polling ================= */
  function showChat() {
    els.listView.hidden = true;
    els.chatView.hidden = false;
    window.scrollTo(0, 0);
  }
  function showList() {
    stopPolling();
    state.room = null; state.me = null; state.members = [];
    state.messages = []; state.seenIds = {}; state.lastId = 0;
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
    els.roomName.textContent = str(room.name) || 'Chatraum';
    els.roomMeta.textContent = str(room.description) || '';
    els.messages.replaceChildren(el('div', 'flvc-load', 'Nachrichten werden geladen …'));
    setStatus(els.chatStatus, '');
    els.jump.hidden = true;
    showChat();
    loadMessages(true).then(startPolling, startPolling);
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

  function loadMessages(initial) {
    if (!state.room || state.polling) return Promise.resolve();
    state.polling = true;
    var roomId = state.room.id;
    var url = '/chat-rooms/' + encodeURIComponent(roomId) + '/messages' +
              '?after_id=' + encodeURIComponent(state.lastId || 0) + '&limit=100';
    return Promise.all([
      api(url),
      api('/chat-rooms/' + encodeURIComponent(roomId) + '/members?limit=200').catch(function(){return null;}),
      api('/chat-rooms/' + encodeURIComponent(roomId)).catch(function(){return null;})
    ]).then(function (all) {
      var data = all[0] || {};
      if (all[1] && Array.isArray(all[1].members)) {
        data.members = all[1].members.map(function(m){
          return Object.assign({}, m, { role: m.role === 'creator' ? 'owner' : m.role });
        });
        var mine = data.members.filter(function(m){ return m.is_me; })[0];
        if (mine) data.me = { id: mine.user_id, role: mine.role };
      }
      if (all[2] && all[2].room) data.room = all[2].room;
      data.messages = (Array.isArray(data.messages) ? data.messages : []).map(function(m){
        var s = m.sender || {};
        return Object.assign({}, m, {
          user_id: s.id, username: s.username, display_name: s.display_name,
          avatar_url: s.avatar_url, body: m.deleted ? 'Nachricht gelöscht' : m.body
        });
      });
      if (!state.room || String(state.room.id) !== String(roomId)) return;
      if (data.room && typeof data.room === 'object') {
        state.room = Object.assign({}, state.room, data.room);
        els.roomName.textContent = str(state.room.name) || 'Chatraum';
      }
      if (data.me && typeof data.me === 'object') state.me = data.me;
      if (Array.isArray(data.members)) state.members = data.members;
      updateRoomMeta();
      var fresh = (Array.isArray(data.messages) ? data.messages : []).filter(function (m) {
        return m && m.id != null && !state.seenIds[String(m.id)];
      });
      fresh.sort(function (a, b) { return (num(a.id) || 0) - (num(b.id) || 0); });
      fresh.forEach(function (m) {
        state.seenIds[String(m.id)] = true;
        state.messages.push(m);
        var idn = num(m.id);
        if (idn != null && idn > state.lastId) state.lastId = idn;
      });
      setStatus(els.chatStatus, '');
      if (initial || fresh.length) renderMessages(initial);
      if (!$('flvc-members-sheet').hidden) renderMembers();
    }).catch(function (e) {
      if (!state.room || String(state.room.id) !== String(roomId)) return;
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

  function updateRoomMeta() {
    var bits = [];
    if (state.members.length) {
      bits.push(state.members.length === 1 ? '1 Teilnehmer' : state.members.length + ' Teilnehmer');
    } else {
      var count = state.room ? num(state.room.member_count) : null;
      if (count != null) bits.push(count === 1 ? '1 Teilnehmer' : count + ' Teilnehmer');
    }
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
  });

  function renderMessages(forceScroll) {
    var wasNear = forceScroll || state.nearBottom || isNearBottom();
    var prevCount = els.messages.querySelectorAll('.flvc-msg-row').length;
    els.messages.replaceChildren();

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
      wrap.appendChild(el('div', 'flvc-msg', str(m.body)));
      var t = timeLabel(m.created_at);
      if (t) wrap.appendChild(el('p', 'flvc-msg-time', t));
      row.appendChild(wrap);

      if (!mine) {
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
    if (wasNear) {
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
    els.send.disabled = !els.input.value.trim() || !!state.busy.send;
  }
  els.input.addEventListener('input', function () {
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
    if (!body || !state.room) return;
    var roomId = state.room.id;
    withBusy('send', els.send, 'Senden …', function () {
      return api('/chat-rooms/' + encodeURIComponent(roomId) + '/messages', {
        method: 'POST',
        body: { body: body, client_msg_id: clientMsgId() }
      }).then(function (data) {
        els.input.value = '';
        els.input.style.height = 'auto';
        state.nearBottom = true;
        els.jump.hidden = true;
        var m = data && data.message;
        if (m && m.id != null && !state.seenIds[String(m.id)]) {
          state.seenIds[String(m.id)] = true;
          state.messages.push(m);
          var idn = num(m.id);
          if (idn != null && idn > state.lastId) state.lastId = idn;
          renderMessages(true);
        } else {
          return loadMessages(false).catch(function () {});
        }
      });
    }).then(syncSendBtn, function (e) {
      syncSendBtn();
      toast(e.message);   // Text bleibt im Feld, nichts geht verloren
    });
  }

  /* ================= Sheets (allgemein) ================= */
  var sheets = ['create', 'members', 'action', 'report', 'confirm'];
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
  ['create', 'members', 'action', 'report'].forEach(function (s) {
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
    if (!name) {
      errBox.textContent = 'Bitte gib dem Raum einen Namen.';
      errBox.hidden = false;
      $('flvc-create-name').focus();
      return;
    }
    errBox.hidden = true;
    withBusy('create-room', $('flvc-create-submit'), 'Wird erstellt …', function () {
      return api('/chat-rooms', { method: 'POST', body: { name: name, description: desc } })
        .then(function (data) {
          var room = data.room || {};
          room.joined = true;
          $('flvc-create-name').value = '';
          $('flvc-create-desc').value = '';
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
      {
        list.appendChild(actionButton('🚪 Raum verlassen',
          'Du kannst später wieder beitreten.', false, function () {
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
      if (mayRemove) {
        list.appendChild(actionButton('👢 Aus dem Raum entfernen',
          'Die Person wird aus diesem Chatraum entfernt.', true, function () {
          closeSheets();
          confirmAction('Aus dem Raum entfernen?',
            '„' + ctx.name + '“ wird aus „' + str(state.room.name) + '“ entfernt.',
            'Ja, entfernen', function () { return removeUser(ctx); });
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
      }).then(function () {
        $('flvc-report-reason').value = '';
        $('flvc-report-note').value = '';
        closeSheets();
        toast('Danke, deine Meldung wurde gesendet.');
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
        // Nachrichten/Teilnehmer frisch laden, falls der Server sie ausblendet.
        return loadMessages(false).catch(function () {});
      });
  }
  function removeUser(ctx) {
    return api('/chat-rooms/' + encodeURIComponent(state.room.id) +
      '/members/' + encodeURIComponent(ctx.userId) + '/remove', {
      method: 'POST', body: {}
    }).then(function () {
      toast('„' + ctx.name + '“ wurde aus dem Raum entfernt.');
      state.members = state.members.filter(function (m) {
        return String(m.user_id) !== String(ctx.userId);
      });
      updateRoomMeta(); renderMembers();
      return loadMessages(false).catch(function () {});
    });
  }

  /* ================= Liste: Suche / Aktualisieren / Zurück ================= */
  var searchTimer = null;
  els.search.addEventListener('input', function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      state.query = els.search.value;
      renderRooms();
    }, 120);
  });
  els.refresh.addEventListener('click', function () { loadRooms(els.refresh); });
  els.back.addEventListener('click', function () { showList(); loadRooms(); });

  /* ================= Start ================= */
  renderRooms();          // zeigt ehrlich „werden geladen …“
  loadRooms();
})();
