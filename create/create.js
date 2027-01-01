'use strict';
/* Snapshot 123 (7751-7760, KI6, Version 2027.01.01-119,
   Ziel ?v=119; Basis 122): News-Knopf Snapshot 123,
   Hub Dating/Chat/Live/Gaming/Profil, Dating nur mit
   eigenem Profil, Auto-Live 20 s + Stand 60 s nur
   sichtbar, 429/Offline ehrlich, kein Doppel-Poll,
   Fokus ohne Scroll-Sprung. Geprueft, keine Logik-
   Aenderung noetig (Offline/429/Bann/Session-Races
   aus 121/122 halten).
   Snapshot 122 (7651-7660, KI6, Version 2027.01.01-118,
   Ziel ?v=118; Basis 121): News Snapshot 122, Offline
   schlaegt 429-Text und raeumt alten Stand weg, Sperre erst
   nach gueltiger Profil-Antwort aufgehoben, Fokus ohne Scroll.
   Snapshot 121 (7551-7560, KI6, Version 2027.01.01-117,
   Ziel ?v=117; Basis 120): News-Knopf Snapshot 121, Stand-
   Takt 60 s sichtbar (Dating quasi live ohne manuell, gleicher
   Stand = kein DOM-/Fokus-Flackern), Bann verwirft parallele
   Antworten (zeigte Dating/Live sonst wieder), Session stoppt
   Timer, Online-Ladung nicht versteckt.
   Snapshot 120 (7451-7460, KI6, Version 2027.01.01-116,
   Ziel ?v=116; Basis 119): Create ist ein ehrlich
   schlanker Start-Hub (Dating/Chat/Live/Spiele/Profil).
   Kein Video-Upload, kein Video-Plattform-Bereich, keine
   Filter/Vorlagen, keine Bearbeitung, kein doppeltes Menue,
   keine Text-Kommunikation ausser Live/Spiele. Dating-Karte
   nur mit eigenem Dating-Profil (echter Server-Stand,
   ehrlicher Fallback + Retry, nie geraten). 6892: Live-Badge/
   Meta echt aus /api/live quasi live (20 s sichtbar) - in
   113 stand das Badge nur im HTML/CSS, das Fetch fehlte. */
(function () {
  var ROUTES = {
    live: { msg: 'flivanto:open-live', path: '../live/index.html#live' },
    chat: { msg: 'flivanto:open-chat', path: '../chat/index.html' },
    dating: {
      msg: { type: 'flivanto:open-profile', view: 'dating' },
      path: '../profile/index.html?view=dating'
    },
    games: { msg: 'flivanto:open-games', path: '../games/index.html' },
    profile: {
      msg: { type: 'flivanto:open-profile', view: 'profile' },
      path: '../profile/index.html?view=profile'
    }
  };
  var leaving = false, leavingTimer = null;
  function setLeaving(on) {
    leaving = on;
    clearTimeout(leavingTimer); leavingTimer = null;
    document.querySelectorAll('.card').forEach(function (c) {
      if (on) c.setAttribute('aria-disabled', 'true');
      else c.removeAttribute('aria-disabled');
    });
  }
  function go(key) {
    var r = ROUTES[key];
    if (!r || leaving) return;
    setLeaving(true);
    leavingTimer = setTimeout(function () { setLeaving(false); }, 2500);
    if (parent !== window) parent.postMessage(r.msg, location.origin);
    else location.href = r.path;
  }
  document.querySelectorAll('[data-go]').forEach(function (c) {
    c.addEventListener('click', function () {
      go(c.getAttribute('data-go'));
    });
  });
  /* 121: News wie auf Home - Shell zeigt das News-Sheet
     (Entfernt/Hinzugefügt/Repariert Snapshot 123), allein
     geöffnet ehrlich zur Startseite mit #news. Kein Karten-
     Schloss: der Hub bleibt dahinter, Fokus bleibt hier. */
  var newsBtn = document.getElementById('newsHint');
  if (newsBtn) {
    if (parent === window) {
      newsBtn.removeAttribute('aria-haspopup');
      var nt = newsBtn.querySelector('.newsText');
      if (nt) nt.innerHTML =
        '<b>Neuigkeiten (Snapshot 123):</b> Entfernt · ' +
        'Hinzugefügt · Repariert – tippe hier zur Startseite, ' +
        'dort steht alles oben im <b>☰ Menü</b> unter ' +
        '<b>📰 News</b>.';
    }
    newsBtn.addEventListener('click', function () {
      if (parent !== window)
        parent.postMessage(
          { type: 'flivanto:open-news', fromHash: false },
          location.origin);
      else location.href = '../index.html#news';
    });
  }
  addEventListener('pageshow', function () {
    if (!sessionGone) setLeaving(false); /* 116: Session-Sperre bleibt */
    if (Date.now() - standAt > 15000) loadStand(false);
    else if (Date.now() - liveAt > 15000) loadLive();
  });

  /* Kein Upload: gezogene/eingefuegte Dateien laden nichts. */
  function noUpload(e) {
    e.preventDefault();
    var s = document.getElementById('hubStatus');
    var t = 'Kein Upload in Flivanto – hier gibt es Live, Chaträume, Dating und Spiele.';
    if (s && s.textContent !== t) s.textContent = t;
  }
  addEventListener('dragover', function (e) {
    if (e.dataTransfer &&
        Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') >= 0) {
      e.preventDefault(); e.dataTransfer.dropEffect = 'none';
    }
  });
  addEventListener('drop', function (e) {
    if (e.dataTransfer && e.dataTransfer.files &&
        e.dataTransfer.files.length) noUpload(e);
  });
  addEventListener('paste', function (e) {
    if (e.clipboardData && e.clipboardData.files &&
        e.clipboardData.files.length) noUpload(e);
  });

  /* APK ist nur Android: auf iPhone/iPad (auch iPadOS mit
     Desktop-Kennung + Touch) APK-Satz weg, iOS-Info bleibt. */
  var ua = navigator.userAgent || '';
  if (/iPhone|iPad|iPod/i.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
    var apk = document.getElementById('apkLine');
    if (apk) apk.hidden = true;
  }

  /* Dating-Sichtbarkeit nur aus echtem Stand (/api/me/profile):
     ohne dating_profile_created bleibt die Karte unsichtbar.
     Fehler/offline = ehrlich sagen + Retry, nichts raten. */
  var statusEl = document.getElementById('hubStatus');
  function setStatusText(t) {
    if (statusEl && statusEl.textContent !== t) statusEl.textContent = t;
  }
  var retryBtn = document.getElementById('retryStand');
  var datingCard = document.getElementById('datingCard');
  var loading = false, rateUntil = 0, rateStep = 0, standAt = 0;
  var standSeq = 0, standQueued = false, standManualQueued = false;
  var sessionGone = false, authBlocked = false, wakeTimer = null;
  var liveAt = 0;
  function scheduleWake() {
    if (wakeTimer || Date.now() >= rateUntil) return;
    wakeTimer = setTimeout(function () {
      wakeTimer = null;
      if (!document.hidden && navigator.onLine) {
        loadStand(false); loadLive();
      }
    }, Math.min(rateUntil - Date.now() + 50, 300050));
  }
  function sessionTextFor(e) {
    if (e && e.apiCode === 'age_not_eligible')
      return 'Mit diesem Konto ist keine Anmeldung möglich (nur 18 bis 120 Jahre).';
    if (e && e.apiCode === 'email_not_verified')
      return 'Bitte bestätige zuerst deine E-Mail-Adresse – du wirst zur Anmeldung gebracht.';
    if (e && e.apiCode === 'deactivated')
      return 'Dieses Konto ist deaktiviert.';
    return 'Anmeldung abgelaufen – du wirst zur Anmeldung gebracht.';
  }
  function isSessionError(e) {
    return !!(e && (e.code === 401 ||
      ['age_not_eligible', 'email_not_verified', 'deactivated']
        .indexOf(e.apiCode) >= 0));
  }
  function isBannedError(e) {
    return !!(e && ['account_banned', 'suspended', 'permanent_ban']
      .indexOf(e.apiCode) >= 0);
  }
  function handleSession(e) {
    if (sessionGone) return;
    sessionGone = true; standSeq++; liveSeq++;
    /* 121: keine Timer/Queue mehr - Seite geht zur Anmeldung,
       ein Poll dürfte danach nichts mehr anfassen. */
    clearTimeout(liveTimer); clearTimeout(wakeTimer);
    wakeTimer = null; standQueued = false;
    standManualQueued = false;
    hideDating(); clearLive('');
    setStatusText(sessionTextFor(e));
    setRetry(true); setLeaving(true);
    if (parent !== window)
      parent.postMessage('flivanto:session-expired', location.origin);
    else location.href = '../index.html';
  }
  function handleBanned() {
    authBlocked = true;
    /* 121: parallele zweite Antwort (Profil/Live) darf die
       Sperre nicht wieder aufheben und Dating/Live zeigen -
       Sequenzen verwerfen wie bei Session-Ende. Der 60-s-Takt
       prüft ehrlich neu, ob die Sperre aufgehoben ist. */
    standSeq++; liveSeq++;
    standQueued = false; standManualQueued = false;
    hideDating(); clearLive('');
    setStatusText(
      'Dein Konto ist gesperrt. Einspruch geht im Profil unter Konto-Status.');
    setRetry(true);
  }
  function noteRate(r) {
    if (r.status === 429) {
      var ra = r.headers && r.headers.get
        ? r.headers.get('retry-after') : null;
      var ms = /^\d+$/.test(String(ra || '').trim()) ? +ra * 1000
        : (ra && Date.parse(ra) > Date.now() ? Date.parse(ra) - Date.now() : 0);
      if (!ms) ms = Math.min(60000, 5000 * Math.pow(2, rateStep));
      /* 120: laengere Wartezeit nie durch zweite 429 verkuerzen */
      rateUntil = Math.max(rateUntil,
        Date.now() + Math.min(Math.max(ms, 1000), 300000));
      rateStep = Math.min(rateStep + 1, 4);
      scheduleWake();
    } else if (r.ok && Date.now() >= rateUntil) rateStep = 0;
  }
  function setRetry(hidden) {
    if (!retryBtn) return;
    if (hidden && document.activeElement === retryBtn) {
      var first = document.querySelector('.card:not([hidden])');
      if (first) first.focus({ preventScroll: true });
    }
    retryBtn.hidden = hidden;
  }
  function hideDating() {
    var dm = document.getElementById('datingMeta');
    if (dm && dm.textContent) dm.textContent = '';
    if (!datingCard) return;
    if (document.activeElement === datingCard) {
      /* 119: naechste Karte in Hub-Reihenfolge ist Chat. */
      var g = document.querySelector('[data-go="chat"]') ||
        document.querySelector('.card:not([hidden])');
      if (g && g !== datingCard) g.focus({ preventScroll: true });
    }
    datingCard.hidden = true;
  }
  function loadStand(manual) {
    if (sessionGone) return;
    if (loading) { /* 116: Wunsch nicht verlieren (wie Feed) */
      standQueued = true;
      if (manual) standManualQueued = true;
      return;
    }
    if (Date.now() < rateUntil) {
      /* 122: Offline schlaegt den 429-Text - sonst ueberschrieb
         der Minuten-Takt die Offline-Meldung und alter Dating-/
         Live-Stand blieb als frisch stehen. */
      if (!navigator.onLine) {
        standAt = Date.now();
        hideDating(); clearLive('Live-Stand offline nicht ladbar');
        setStatusText(
          'Du bist gerade offline – Dating zeigt sich erst mit echtem Stand. Alle anderen Bereiche bleiben antippbar.');
        setRetry(false); scheduleWake();
        return;
      }
      var sec = Math.ceil((rateUntil - Date.now()) / 1000);
      setStatusText(
        'Zu viele Anfragen – echter Stand lädt in ' + sec +
        ' Sek. wieder. Alle Bereiche bleiben nutzbar.');
      setRetry(false); scheduleWake();
      return;
    }
    if (!navigator.onLine) {
      standAt = Date.now();
      hideDating(); clearLive('Live-Stand offline nicht ladbar');
      setStatusText(
        'Du bist gerade offline – Dating zeigt sich erst mit echtem Stand. Alle anderen Bereiche bleiben antippbar.');
      setRetry(false);
      return;
    }
    loading = true; standAt = Date.now();
    var wasBlocked = authBlocked;
    var seq = ++standSeq;
    /* 120: Retry nicht deaktivieren - das warf den Fokus auf
       body. Doppel-Tipps reiht loadStand ein (standQueued). */
    if (retryBtn) retryBtn.setAttribute('aria-busy', 'true');
    if (statusEl) {
      statusEl.setAttribute('aria-busy', 'true');
      if (manual) setStatusText('Echter Stand wird geladen …');
    }
    var ctrl = ('AbortController' in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 6000) : null;
    fetch('/api/me/profile', {
      credentials: 'same-origin', cache: 'no-store',
      headers: { 'x-flivanto-csrf': '1' },
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      noteRate(r);
      return r.json().catch(function () { return {}; })
        .then(function (d) {
          if (!d || typeof d !== 'object' || Array.isArray(d)) d = {};
          if (!r.ok || d.ok === false) {
            var e = new Error('Stand nicht ladbar');
            e.code = r.status;
            e.apiCode = typeof d.code === 'string' ? d.code : '';
            throw e;
          }
          return d;
        });
    }).then(function (d) {
      if (seq !== standSeq) return; /* 116: alter Stand verworfen */
      var p = d.profile;
      if (!p || typeof p !== 'object' || Array.isArray(p)) {
        throw new Error('Profil-Antwort unvollständig');
      }
      /* 122: Sperre erst nach gueltiger Profil-Antwort aufheben -
         vorher loeschte schon eine kaputte Antwort authBlocked
         und der Live-Poll lief trotz Sperre wieder. */
      authBlocked = false;
      if (p.dating_profile_created === true) {
        if (datingCard) datingCard.hidden = false;
        var dm = document.getElementById('datingMeta');
        var dt = p.dating_suspended === true
          ? 'Dating ist für dein Konto gesperrt'
          : p.dating_visible === true
            ? 'Dein Dating-Profil ist sichtbar geschaltet'
            : 'Dein Dating-Profil ist gerade nicht sichtbar';
        if (dm && dm.textContent !== dt) dm.textContent = dt;
        setStatusText(
          'Echter Stand geladen – tippe auf einen Bereich.');
      } else {
        hideDating();
        setStatusText(
          'Dating ist erst sichtbar, wenn du selbst ein Dating-Profil erstellt hast (im Profil). Alle anderen Bereiche gehen schon.');
      }
      setRetry(true);
      /* 120/121: nach Sperr-Ende Live sofort frisch, sonst nur
         wenn der Live-Stand alt ist - der 20-s-Poll läuft schon,
         ein Extra-Fetch alle 60 s wäre nur Last/429-Risiko. */
      if (wasBlocked || Date.now() - liveAt > 15000) loadLive();
    }).catch(function (e) {
      if (seq !== standSeq) return;
      if (isSessionError(e)) { handleSession(e); return; }
      if (isBannedError(e)) { handleBanned(); return; }
      hideDating();
      if (e && e.code === 429) {
        var sec = Math.max(1, Math.ceil((rateUntil - Date.now()) / 1000));
        setStatusText(
          'Zu viele Anfragen – echter Stand lädt in ' + sec +
          ' Sek. wieder. Alle Bereiche bleiben nutzbar.');
        setRetry(false); scheduleWake(); return;
      }
      setStatusText(!navigator.onLine
        ? 'Du bist gerade offline – Dating zeigt sich erst mit echtem Stand. Alle anderen Bereiche bleiben antippbar.'
        : 'Echter Stand gerade nicht ladbar – Dating bleibt versteckt, bis er da ist. Alle anderen Bereiche bleiben nutzbar.');
      setRetry(false);
    }).finally(function () {
      if (timer) clearTimeout(timer);
      loading = false;
      if (retryBtn) retryBtn.removeAttribute('aria-busy');
      if (statusEl) statusEl.removeAttribute('aria-busy');
      if (standQueued) {
        var m = standManualQueued;
        standQueued = false; standManualQueued = false;
        /* 121: nach Session-/Bann-Ende keine sofortige Neuladung
           aus der Queue (Bann prüft der 60-s-Takt neu). */
        if (!sessionGone && !authBlocked) loadStand(m);
      }
    });
  }

  /* 6892: echtes Live-Badge wie auf Home (feed), nur echte
     /api/live-Antworten. Fehler/offline raeumt alten Stand weg,
     Sequenz gegen Ueberholen, 429-Cooldown geteilt mit dem
     Dating-Stand, Poll nur sichtbar+online alle 20 s. */
  var liveBadge = document.getElementById('liveBadge');
  var liveMeta = document.getElementById('liveMeta');
  var liveBtn = document.getElementById('liveBtn');
  var liveSeq = 0, liveLoading = false, liveSig = null, liveTimer = null;
  function cleanText(v) {
    if (typeof v !== 'string') return '';
    var s = v.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\ufeff\u2060\u2066-\u2069]/g, ' ')
      .replace(/\s+/g, ' ').trim().slice(0, 200);
    if (/[\ud800-\udbff]$/.test(s)) s = s.slice(0, -1);
    return s.trimEnd();
  }
  function clearLive(text) {
    var sig = 'clear:' + (text || '');
    if (sig === liveSig) return; /* 119: gleicher Stand, kein Flackern */
    liveSig = sig;
    var lc = document.getElementById('liveCard');
    if (lc) lc.setAttribute('aria-label',
      'Live öffnen: live gehen oder echte Lives ansehen');
    if (liveBadge) {
      liveBadge.hidden = true; liveBadge.textContent = '';
      liveBadge.classList.remove('neutral');
    }
    if (liveBtn) liveBtn.textContent = 'Jetzt live gehen \u2192';
    if (liveMeta) liveMeta.textContent = text || '';
  }
  function renderLive(d) {
    if (!d || !Array.isArray(d.live)) throw new Error('Live-Antwort unvollstaendig');
    var n = d.live.length;
    var mine = !!(d.current_live &&
      typeof d.current_live === 'object' &&
      !Array.isArray(d.current_live));
    var names = d.live.slice(0, 2).map(function (r) {
      return cleanText(r && (r.host_display_name || r.host_username));
    }).filter(Boolean);
    var aria = mine ? 'Live öffnen: zurück in dein Live'
      : 'Live öffnen: live gehen oder echte Lives ansehen';
    var btn = mine ? 'Zur\u00fcck ins Live \u2192' : 'Jetzt live gehen \u2192';
    var badge = n ? ('\u25cf ' + (n >= 30 ? 'mind. ' : '') + n + ' LIVE')
      : 'Gerade kein Live';
    var meta = mine
      ? 'Du bist gerade in einem Live dabei \u2013 tippe, um zur\u00fcckzugehen'
      : n ? (n === 1 ? '1 echtes Live wird dir gezeigt'
              : (n >= 30 ? 'Mindestens ' : '') + n + ' echte Lives werden dir gezeigt')
            + (names.length ? ' \u00b7 mit ' + names.join(', ')
               + (n > names.length ? ' und mehr' : '') : '')
      : 'Starte selbst ein Live oder schau gleich wieder rein';
    var sig = [aria, btn, badge, meta].join('|');
    if (sig === liveSig) return; /* 119: gleicher Stand, kein Flackern */
    liveSig = sig;
    var lc = document.getElementById('liveCard');
    if (lc) lc.setAttribute('aria-label', aria);
    if (liveBtn) liveBtn.textContent = btn;
    if (liveBadge) {
      liveBadge.hidden = false;
      liveBadge.classList.toggle('neutral', n === 0);
      liveBadge.textContent = badge;
    }
    if (liveMeta) liveMeta.textContent = meta;
  }
  /* 119: Poll-Timer startet bei jeder echten Live-Ladung neu -
     kein Doppel-Poll 1 s nach Sichtbar-/Online-Ladung, und der
     20-s-Takt auf der Karte bleibt trotzdem ehrlich. */
  function scheduleLivePoll() {
    clearTimeout(liveTimer);
    liveTimer = setTimeout(function () {
      loadLive(); scheduleLivePoll();
    }, 20000);
  }
  function loadLive() {
    if (liveLoading || document.hidden || !navigator.onLine ||
        sessionGone || authBlocked) return;
    if (Date.now() < rateUntil) { scheduleWake(); return; }
    liveLoading = true; liveAt = Date.now(); scheduleLivePoll();
    var seq = ++liveSeq;
    var ctrl = ('AbortController' in window) ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 6000) : null;
    fetch('/api/live', {
      credentials: 'same-origin', cache: 'no-store',
      headers: { 'x-flivanto-csrf': '1' },
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      noteRate(r);
      return r.json().catch(function () { return {}; })
        .then(function (d) {
          if (!r.ok || !d || d.ok === false) {
            var e = new Error('Live nicht ladbar');
            e.code = r.status;
            e.apiCode = d && typeof d.code === 'string' ? d.code : '';
            throw e;
          }
          return d;
        });
    }).then(function (d) {
      if (seq === liveSeq) renderLive(d);
    }).catch(function (e) {
      if (seq !== liveSeq) return;
      if (isSessionError(e)) { handleSession(e); return; }
      if (isBannedError(e)) { handleBanned(); return; }
      /* 120: 429/Offline ehrlich statt generisch */
      if (e && e.code === 429) {
        clearLive('Zu viele Anfragen – Live-Stand lädt in ' +
          Math.max(1, Math.ceil((rateUntil - Date.now()) / 1000)) +
          ' Sek. wieder');
        scheduleWake();
      } else if (!navigator.onLine) {
        clearLive('Live-Stand offline nicht ladbar');
      } else clearLive('Live-Stand gerade nicht ladbar');
    }).finally(function () {
      if (timer) clearTimeout(timer);
      liveLoading = false;
    });
  }
  scheduleLivePoll();
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) {
      if (Date.now() - standAt > 15000) loadStand(false);
      else if (Date.now() - liveAt > 15000) loadLive();
    }
  });
  addEventListener('offline', function () {
    liveSeq++; standSeq++; liveAt = 0;
    clearLive('Live-Stand offline nicht ladbar'); hideDating();
    if (!sessionGone) setStatusText(
      'Du bist gerade offline – Dating zeigt sich erst mit echtem Stand. Alle anderen Bereiche bleiben antippbar.');
    if (!sessionGone) setRetry(false);
    loadStand(false);
  });
  if (retryBtn) retryBtn.addEventListener('click', function () {
    loadStand(true);
  });
  loadStand(false);
  loadLive();
  /* 121: Stand-Takt wie Home (60 s, nur sichtbar) - Dating-
     Sichtbarkeit/Sperre aktualisiert sich quasi live ohne
     manuell; gleicher Stand schreibt nichts neu (kein
     Flackern/Fokus-Verlust), Auto-Takt reiht sich nicht ein. */
  setInterval(function () {
    if (!document.hidden && !sessionGone && !loading)
      loadStand(false);
  }, 60000);
  addEventListener('online', function () {
    if (document.hidden) return; /* Sichtbar-Werden lädt frisch */
    loadStand(false); loadLive();
  });
})();
