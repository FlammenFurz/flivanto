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
                chat: null, cards: [], cardIdx: 0, loaded: {} };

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
    });
  }
  function initial(name) { return esc((String(name || '?').trim()[0] || '?').toUpperCase()); }
  function avatar(u, sm) {
    var name = u.display_name || u.username || '?';
    var url = u.avatar_url && /^(https:\/\/|\/)/.test(u.avatar_url) ? u.avatar_url : null;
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
  function fail(el, e) {
    el.innerHTML = empty('⚠️', e && e.status === 401
      ? 'Bitte melde dich an, um das zu sehen.'
      : (e && e.message) || 'Das hat nicht geklappt.');
  }

  /* ---------- Navigation ---------- */
  function show(view) {
    if (['profile', 'friends', 'inbox', 'dating'].indexOf(view) < 0) view = 'profile';
    try { history.replaceState(null, '', location.pathname + '?view=' + view); } catch (e) {}
    root.querySelectorAll('.flv-tabs button').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-view') === view);
    });
    ['profile', 'friends', 'inbox', 'dating'].forEach(function (v) {
      $('#flv-view-' + v).hidden = v !== view;
    });
    if (!state.loaded[view]) { state.loaded[view] = true; load(view); }
    if (view === 'inbox') markActivityRead();
  }
  root.querySelectorAll('.flv-tabs button').forEach(function (b) {
    b.addEventListener('click', function () { show(b.getAttribute('data-view')); });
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
      var p = (r[1] && r[1].profile) || {};
      var st = (r[2] && r[2].stats) || null;
      var videos = (r[3] && r[3].videos) || null;
      var num = function (v) { return st && v != null ? Number(v).toLocaleString('de-DE') : '–'; };
      var city = p.show_city && (p.city || me.city) ? ' · 📍 ' + esc(p.city || me.city) : '';
      el.innerHTML =
        '<div class="flv-card flv-hero">' + avatar(me) +
          '<div class="flv-name">' + esc(me.display_name || me.username || '') + '</div>' +
          '<p class="flv-user">@' + esc(me.username || '') + city + '</p>' +
          (me.bio || p.bio ? '<p class="flv-bio">' + esc(me.bio || p.bio) + '</p>' : '') +
          (p.interests ? '<div class="flv-chips" style="justify-content:center">' +
            String(p.interests).split(',').map(function (i) {
              return i.trim() ? '<span>' + esc(i.trim()) + '</span>' : ''; }).join('') + '</div>' : '') +
          '<div class="flv-stats">' +
            '<div><b>' + num(st && st.following) + '</b><span>Gefolgt</span></div>' +
            '<div><b>' + num(st && st.followers) + '</b><span>Follower</span></div>' +
            '<div><b>' + num(st && st.likes_received) + '</b><span>Likes</span></div>' +
          '</div>' +
          '<div class="flv-row"><button class="flv-btn" id="flv-edit-btn">Profil bearbeiten</button>' +
          '<button class="flv-btn alt" id="flv-share-btn">Profil teilen</button></div>' +
          '<div class="flv-row"><button class="flv-btn blue" id="flv-dating-btn">💘 ' +
          (state.dating && state.dating.profile_created ? 'Dating öffnen' : 'Dating-Profil erstellen') +
          '</button></div>' +
          '<div id="flv-edit-slot"></div>' +
        '</div>' +
        '<div class="flv-card"><b>Meine Videos</b>' +
          (videos === null ? '<p class="flv-note">Videos konnten nicht geladen werden.</p>'
           : videos.length ? '<div class="flv-grid">' + videos.map(function (v) {
               var thumb = v.thumbnail_url && /^(https:\/\/|\/)/.test(v.thumbnail_url)
                 ? '<img alt="" src="' + esc(v.thumbnail_url) + '">' : '🎬';
               return '<figure>' + thumb + '<figcaption>▶ ' +
                 Number(v.views || 0).toLocaleString('de-DE') +
                 (v.pinned ? ' 📌' : '') + '</figcaption></figure>';
             }).join('') + '</div>'
           : '<div class="flv-empty"><span class="big">🎬</span>Noch keine Videos.</div>') +
        '</div>';
      $('#flv-share-btn').addEventListener('click', function () {
        var url = location.origin + '/@' + encodeURIComponent(me.username || '');
        if (navigator.share) navigator.share({ title: 'Flivanto', url: url }).catch(function () {});
        else if (navigator.clipboard) navigator.clipboard.writeText(url)
          .then(function () { toast('Profil-Link kopiert.'); });
      });
      $('#flv-edit-btn').addEventListener('click', function () { editForm(me, p); });
      $('#flv-dating-btn').addEventListener('click', function () { show('dating'); });
    }).catch(function (e) { fail(el, e); });
  }
  function editForm(me, p) {
    var slot = $('#flv-edit-slot');
    slot.innerHTML =
      '<label class="flv-label">Anzeigename</label>' +
      '<input class="flv-input" id="flv-f-name" maxlength="50" value="' + esc(me.display_name || '') + '">' +
      '<label class="flv-label">Bio</label>' +
      '<textarea class="flv-textarea" id="flv-f-bio" maxlength="300">' + esc(me.bio || p.bio || '') + '</textarea>' +
      '<label class="flv-label">Interessen (mit Komma trennen)</label>' +
      '<input class="flv-input" id="flv-f-interests" maxlength="200" value="' + esc(p.interests || '') + '">' +
      '<label class="flv-check"><input type="checkbox" id="flv-f-city"' + (p.show_city ? ' checked' : '') +
      '> Meine Stadt anderen zeigen (sonst bleibt sie versteckt)</label>' +
      '<p class="flv-note">Benutzername, Geburtstag und Stadt sind fest und können nicht geändert werden.</p>' +
      '<div class="flv-row"><button class="flv-btn" id="flv-f-save">Speichern</button>' +
      '<button class="flv-btn alt" id="flv-f-cancel">Abbrechen</button></div>';
    $('#flv-f-cancel').addEventListener('click', function () { slot.innerHTML = ''; });
    $('#flv-f-save').addEventListener('click', function (ev) {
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
    return '<div class="flv-person">' + avatar(u, true) +
      '<div class="who"><b>' + esc(u.display_name || u.username) + '</b>' +
      '<span>@' + esc(u.username) + (u.mutual ? ' · Freunde' : '') + '</span></div>' +
      '<button class="flv-btn sm ' + (following ? 'alt' : '') + '" data-follow="' + Number(u.user_id || u.id) +
      '" data-state="' + (following ? '1' : '0') + '">' + (following ? 'Folge ich' : 'Folgen') + '</button></div>';
  }
  function bindFollow(el, after) {
    el.querySelectorAll('[data-follow]').forEach(function (b) {
      b.addEventListener('click', function () {
        var following = b.getAttribute('data-state') === '1';
        b.disabled = true;
        api('/follow', { method: 'POST', body: {
          following_id: Number(b.getAttribute('data-follow')),
          action: following ? 'unfollow' : 'follow' } })
          .then(function (r) {
            toast(r.requested ? 'Follow-Anfrage gesendet.' : following ? 'Entfolgt.' : 'Du folgst jetzt.');
            if (after) after(); else refresh('friends');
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
            t[1] + ' (' + lists[t[0]].length + ')</button>';
        }).join('');
      el.innerHTML =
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
      var input = $('#flv-f-search'), timer = null;
      input.addEventListener('input', function () {
        clearTimeout(timer);
        var q = input.value.trim();
        if (q.length < 2) { $('#flv-f-results').innerHTML = ''; return; }
        timer = setTimeout(function () {
          api('/search?q=' + encodeURIComponent(q)).then(function (r2) {
            var users = r2.users || [];
            var box = $('#flv-f-results');
            box.innerHTML = '<div class="flv-card"><b>Suche</b>' + (users.length
              ? users.map(function (u) {
                  return personRow(u, !!u.following_by_me || !!u.requested_by_me);
                }).join('')
              : '<div class="flv-empty">Niemand gefunden.</div>') + '</div>';
            bindFollow(box, function () { refresh('friends'); });
          }).catch(function (e) { toast(e.message); });
        }, 350);
      });
    }).catch(function (e) { fail(el, e); });
  }

  /* ---------- Posteingang ---------- */
  var ACT_ICON = { follow: '➕', follow_request: '🙋', like: '❤️', comment: '💬',
                   gift: '🎁', repost: '🔁' };
  function setUnread(n) {
    var b = $('#flv-unread');
    b.hidden = !n; b.textContent = n > 99 ? '99+' : String(n || '');
  }
  function markActivityRead() {
    api('/me/activity/read', { method: 'POST', body: {} })
      .then(function () { setUnread(0); }).catch(function () {});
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
      if (act.error && inbox.error) return fail(el, act.error);
      setUnread((act.unread || 0) + (inbox.unread_total || 0));
      var tab = state.inboxTab;
      var seg = '<div class="flv-seg">' +
        '<button data-itab="activity" class="' + (tab === 'activity' ? 'on' : '') + '">Aktivität</button>' +
        '<button data-itab="chats" class="' + (tab === 'chats' ? 'on' : '') + '">Nachrichten</button></div>';
      var body = '';
      if (tab === 'activity') {
        var items = act.activity || [];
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
          ? empty('💘', 'Nachrichten gibt es nur mit aktivem Dating und nach einem Match.')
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
          b.disabled = true;
          api('/follow-requests', { method: 'POST', body: {
            user_id: Number(b.getAttribute('data-uid')), action: b.getAttribute('data-req') } })
            .then(function () { toast('Erledigt.'); refresh('inbox'); refresh('friends'); })
            .catch(function (e) { b.disabled = false; toast(e.message); });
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
  function loadChat(el, conv) {
    loading(el);
    api('/messages?match_id=' + Number(conv.match_id)).then(function (r) {
      var msgs = r.messages || [];
      el.innerHTML =
        '<div class="flv-card"><div class="flv-person" style="border:0;padding:0">' +
        '<button class="flv-btn sm alt" id="flv-chat-back">←</button>' + avatar(conv.user || {}, true) +
        '<div class="who"><b>' + esc((conv.user || {}).display_name || (conv.user || {}).username || 'Chat') +
        '</b><span>Match-Chat</span></div>' +
        '<button class="flv-btn sm alt" id="flv-chat-menu">•••</button></div>' +
        '<div class="flv-chat">' + (msgs.length ? msgs.map(function (m) {
          return '<div class="flv-msg' + (m.mine ? ' me' : '') + '">' + esc(m.body) + '</div>';
        }).join('') : '<div class="flv-empty">Noch keine Nachrichten. Sag Hallo!</div>') + '</div>' +
        '<form class="flv-send" id="flv-send"><input id="flv-send-input" maxlength="1000" ' +
        'placeholder="Nachricht …" autocomplete="off"><button type="submit">Senden</button></form></div>';
      window.scrollTo(0, document.body.scrollHeight);
      api('/messages/read', { method: 'POST', body: { match_id: Number(conv.match_id) } })
        .catch(function () {});
      $('#flv-chat-back').addEventListener('click', function () {
        state.chat = null; refresh('inbox');
      });
      $('#flv-chat-menu').addEventListener('click', function () {
        if (confirm('Match aufheben? Der Chat wird geschlossen.')) {
          api('/unmatch', { method: 'POST', body: { match_id: Number(conv.match_id) } })
            .then(function () { state.chat = null; toast('Match aufgehoben.'); refresh('inbox'); })
            .catch(function (e) { toast(e.message); });
        }
      });
      $('#flv-send').addEventListener('submit', function (ev) {
        ev.preventDefault();
        var input = $('#flv-send-input'), text = input.value.trim();
        if (!text) return;
        input.value = '';
        api('/messages', { method: 'POST', body: {
          match_id: Number(conv.match_id), body: text,
          client_msg_id: 'c' + Date.now() + Math.random().toString(36).slice(2, 9) } })
          .then(function () { loadChat(el, conv); })
          .catch(function (e) { input.value = text; toast(e.message); });
      });
    }).catch(function (e) { state.chat = null; fail(el, e); });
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
    }).catch(function (e) { fail(el, e); });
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
      '<label class="flv-label">Über mich</label>' +
      '<textarea class="flv-textarea" id="flv-d-bio" maxlength="300" placeholder="Kurz über dich …">' +
      esc(p.bio || '') + '</textarea>' +
      '<div class="flv-row"><div style="flex:1"><label class="flv-label">Alter von</label>' +
      '<input class="flv-input" id="flv-d-agemin" type="number" min="18" max="120" value="' +
      esc((p.preferences || {}).age_min || 18) + '"></div>' +
      '<div style="flex:1"><label class="flv-label">bis</label>' +
      '<input class="flv-input" id="flv-d-agemax" type="number" min="18" max="120" value="' +
      esc((p.preferences || {}).age_max || 120) + '"></div>' +
      '<div style="flex:1"><label class="flv-label">Umkreis km</label>' +
      '<input class="flv-input" id="flv-d-dist" type="number" min="1" max="500" value="' +
      esc((p.preferences || {}).max_distance_km || 50) + '"></div></div>' +
      '<label class="flv-check"><input type="checkbox" id="flv-d-city"> Ich zeige meine Stadt im Dating</label>' +
      '<label class="flv-check"><input type="checkbox" id="flv-d-loc"> Groben Standort aktivieren (Pflicht für Dating)</label>' +
      '<div class="flv-row"><button class="flv-btn" id="flv-d-save">' +
      (exists ? 'Dating einschalten' : 'Dating-Profil erstellen') + '</button></div>' +
      (exists ? '<div class="flv-row"><button class="flv-btn danger" id="flv-d-delete">' +
        'Dating-Profil löschen</button></div>' : '') +
      '</div>';
    $('#flv-d-save').addEventListener('click', function (ev) {
      var gender = $('#flv-d-gender').value;
      if (!gender) return toast('Bitte wählen: Ich bin …');
      if (!$('#flv-d-city').checked) return toast('Für Dating musst du deine Stadt zeigen.');
      if (!$('#flv-d-loc').checked) return toast('Für Dating musst du den groben Standort aktivieren.');
      if (!navigator.geolocation) return toast('Standort geht auf diesem Gerät nicht.');
      ev.target.disabled = true; ev.target.textContent = 'Standort wird ermittelt …';
      navigator.geolocation.getCurrentPosition(function (pos) {
        api('/dating/profile', { method: 'POST', body: {
          gender: gender, bio: $('#flv-d-bio').value.trim() || null,
          looking_for_gender: $('#flv-d-seek').value,
          age_min: Number($('#flv-d-agemin').value) || 18,
          age_max: Number($('#flv-d-agemax').value) || 120,
          max_distance_km: Number($('#flv-d-dist').value) || 50,
          show_city: true, show_distance: true, dating_visible: false } })
          .then(function () {
            return api('/dating/location', { method: 'POST', body: {
              latitude: pos.coords.latitude, longitude: pos.coords.longitude } });
          })
          .then(function () {
            return api('/dating/profile', { method: 'POST', body: { dating_visible: true } });
          })
          .then(function () { toast('Dating ist an.'); refresh('dating'); })
          .catch(function (e) { ev.target.disabled = false; toast(e.message); refresh('dating'); });
      }, function () {
        ev.target.disabled = false; ev.target.textContent = 'Erneut versuchen';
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
      fail(el, e);
    });
  }
  function renderCard(el) {
    var c = state.cards[state.cardIdx];
    var off = '<div class="flv-row"><button class="flv-btn alt" id="flv-d-off">Dating ausschalten</button></div>';
    if (!c) {
      el.innerHTML = empty('💘', 'Gerade keine weiteren Profile in deiner Nähe.') +
        '<div class="flv-card">' + off + '</div>';
      return bindDatingOff(el);
    }
    var photo = (c.photos && c.photos[0]) || c.avatar_url;
    var meta = [c.age ? c.age + ' Jahre' : '', c.city ? '📍 ' + c.city : '',
                c.distance_label || (c.distance_km != null ? 'ca. ' + c.distance_km + ' km' : '')]
      .filter(Boolean).join(' · ');
    el.innerHTML =
      '<div class="flv-card flv-dcard"><div class="flv-dphoto">' +
      (photo && /^(https:\/\/|\/)/.test(photo)
        ? '<img alt="" src="' + esc(photo) + '">' : initial(c.display_name || c.username)) + '</div>' +
      '<div class="flv-dbody"><div class="flv-name">' + esc(c.display_name || c.username) + '</div>' +
      '<p class="flv-user">@' + esc(c.username) + (meta ? ' · ' + esc(meta) : '') + '</p>' +
      (c.dating_bio || c.bio ? '<p class="flv-bio">' + esc(c.dating_bio || c.bio) + '</p>' : '') +
      (c.interests ? '<div class="flv-chips">' + String(c.interests).split(',').map(function (i) {
        return i.trim() ? '<span>' + esc(i.trim()) + '</span>' : ''; }).join('') + '</div>' : '') +
      '<div class="flv-swipe"><button id="flv-sw-no" aria-label="Nein">✕</button>' +
      '<button id="flv-sw-super" class="super" aria-label="Super-Herz">⭐</button>' +
      '<button id="flv-sw-yes" class="like" aria-label="Gefällt mir">❤️</button></div>' +
      '<div class="flv-row"><button class="flv-btn alt" id="flv-sw-report">Melden</button>' +
      '<button class="flv-btn alt" id="flv-sw-block">Blockieren</button></div>' +
      off + '</div></div>';
    var swipe = function (liked, superLike) {
      api('/dating/swipe', { method: 'POST', body: {
        to_user_id: Number(c.id || c.user_id), liked: liked, super_like: !!superLike } })
        .then(function (r) {
          if (r.match || r.matched || r.match_id) {
            toast('💘 Match! Schreib im Posteingang.');
            state.loaded.inbox = false;
          }
          state.cardIdx++; renderCard(el);
        }).catch(function (e) { toast(e.message); });
    };
    $('#flv-sw-no').addEventListener('click', function () { swipe(false); });
    $('#flv-sw-yes').addEventListener('click', function () { swipe(true); });
    $('#flv-sw-super').addEventListener('click', function () { swipe(true, true); });
    $('#flv-sw-block').addEventListener('click', function () {
      if (!confirm('Diese Person blockieren?')) return;
      api('/block', { method: 'POST', body: { user_id: Number(c.id || c.user_id) } })
        .then(function () { toast('Blockiert.'); state.cardIdx++; renderCard(el); })
        .catch(function (e) { toast(e.message); });
    });
    $('#flv-sw-report').addEventListener('click', function () {
      var reason = prompt('Warum meldest du dieses Profil?');
      if (!reason) return;
      api('/report', { method: 'POST', body: {
        user_id: Number(c.id || c.user_id), reason: reason.slice(0, 300), context: 'dating' } })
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

  /* ---------- Start: alle Bereiche immer sichtbar ---------- */
  $('#flv-dating-tab').hidden = false;
  api('/dating/profile').then(function (r) {
    state.dating = r.profile || {};
  }).catch(function () { /* Einstieg bleibt auch ohne Login sichtbar */ });
  window.FlivantoProfile = { show: show, refresh: refresh };
  var startView = new URLSearchParams(location.search).get('view') ||
    location.hash.replace('#', '') || 'profile';
  show(startView);
})();
