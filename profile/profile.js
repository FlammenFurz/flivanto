/* Flivanto neu – Profil / Freunde / Posteingang / Dating
   Regeln: nur echte, registrierte Nutzer; keine erfundenen Zahlen
   (Fehler = „… laden“, echte 0 bleibt 0); Admins nie erkennbar (Rolle wird
   nie angezeigt); Stadt nur bei ausdruecklichem Opt-in; Dating nur
   mit selbst erstelltem Profil + aktivierter Stadt/grobem Standort,
   Dating ist ohne selbst erstelltes Profil unsichtbar (auch oben); Chat nur nach Match. */
(function () {
  'use strict';
  var root = document.getElementById('flv-profile-root');
  if (!root) return;
  var API = (root.getAttribute('data-api-base') || '/api').replace(/\/$/, '');
  var $ = function (s, el) { return (el || root).querySelector(s); };
  var state = { me: null, dating: null, friendsTab: 'friends', inboxTab: 'activity',
                chat: null, chatPoll: null, cards: [], cardIdx: 0, loaded: {}, datingUndo143: null }; /*143/9714*/

  /* ---------- Snapshot 71 (2561-2570): Zurueck = ein Schritt ----------
     Hats-Regel: Zurueck einmal schliesst genau eine Ebene
     (Overlay/Editor/Zuschnitt/Akkordeon/Chat/Unteransicht/Reiter),
     nie sofort die App; erst am Anfang (Startansicht, nichts offen)
     gibt es keinen eigenen Verlaufseintrag mehr und Zurueck
     verlaesst die App/den Bereich. Jede geoeffnete Ebene bekommt
     genau einen Verlaufseintrag. Schliessen per Knopf verbraucht
     den Eintrag (unterdruecktes history.back), Schliessen ausser
     der Reihe markiert ihn tot - beim Zurueck wird er automatisch
     uebersprungen, damit ein Druck immer genau einen sichtbaren
     Schritt macht. Vorwaerts in eine geschlossene Ebene wird
     rueckgaengig gemacht. Ebenen einer anderen Ansicht werden
     beim Reiterwechsel geparkt und bei Rueckkehr neu eingetragen,
     damit Zurueck nie unsichtbar etwas in einer fremden Ansicht
     schliesst. */
  var navStack = [], navSuspended = [], navSeq = 0, navSubSeq = 0;
  var navCurSeq = 0, navDead = {}, navSuppress = {}, navPushQueue = [];
  var navCurrentView = null, navInitialView = null;
  try {
    var navInitState = history.state;
    if (navInitState && typeof navInitState.flvBack === 'number') {
      navSeq = navCurSeq = navInitState.flvBack;
      navDead[navCurSeq] = 1;
    }
  } catch (e) {}
  function navFind(id) {
    var all = navStack.concat(navSuspended);
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }
  function navEntryDone(layer) {
    if (layer.seq == null) {
      navPushQueue = navPushQueue.filter(function (l) { return l !== layer; });
      return;
    }
    var cur = null;
    try { cur = history.state && history.state.flvBack; } catch (e) {}
    if (cur === layer.seq) {
      navSuppress[layer.seq] = 1;
      try { history.back(); } catch (e) { delete navSuppress[layer.seq]; }
    } else navDead[layer.seq] = 1;
    layer.seq = null;
  }
  function navFlushPushes() {
    if (Object.keys(navSuppress).length) return;
    while (navPushQueue.length) {
      var layer = navPushQueue.shift();
      if (navStack.indexOf(layer) < 0) continue;
      layer.seq = ++navSeq;
      try {
        history.pushState({ flvBack: layer.seq, flvBackId: layer.id }, '');
        navCurSeq = layer.seq;
      } catch (e) { layer.seq = null; }
    }
  }
  function navPush(id, view, close, alive) {
    var layer = navFind(id);
    if (layer) { layer.close = close; layer.alive = alive; return layer; }
    layer = { id: id, view: view, close: close, alive: alive, seq: null };
    navStack.push(layer);
    navPushQueue.push(layer);
    if (Object.keys(navSuppress).length) {
      setTimeout(navFlushPushes, 80);
      setTimeout(navFlushPushes, 400);
    } else navFlushPushes();
    return layer;
  }
  function navRemove(id) {
    var layer = navFind(id);
    if (!layer) return;
    var inStack = navStack.indexOf(layer) >= 0;
    navStack = navStack.filter(function (l) { return l !== layer; });
    navSuspended = navSuspended.filter(function (l) { return l !== layer; });
    if (inStack) navEntryDone(layer);
  }
  function navPrune() {
    navStack.concat(navSuspended).forEach(function (layer) {
      if (layer.alive && !layer.alive()) navRemove(layer.id);
    });
  }
  function navSuspendView(view) {
    navStack.filter(function (l) { return l.view === view; })
      .forEach(function (layer) {
        navStack = navStack.filter(function (l) { return l !== layer; });
        navEntryDone(layer);
        navSuspended.push(layer);
      });
  }
  function navResumeView(view) {
    navSuspended.filter(function (l) { return l.view === view; })
      .forEach(function (layer) {
        navSuspended = navSuspended.filter(function (l) { return l !== layer; });
        if (layer.alive && !layer.alive()) return;
        navStack.push(layer);
        navPushQueue.push(layer);
      });
    if (Object.keys(navSuppress).length) {
      setTimeout(navFlushPushes, 80);
      setTimeout(navFlushPushes, 400);
    } else navFlushPushes();
  }
  function navBack() {
    if (!navStack.length) return false;
    /* Snapshot 87 (4159): Ebene noch in der Push-Warteschlange
       (kein Verlaufseintrag) - genau diese Ebene schliessen statt
       per history.back() einen fremden Eintrag zu verbrauchen.
       Der spaetere Flush ueberspringt die entfernte Ebene. */
    var top = navStack[navStack.length - 1];
    if (top.seq == null) {
      navStack.pop();
      navPushQueue = navPushQueue.filter(function (l) { return l !== top; });
      if (top.close && top.close() === false) {
        navStack.push(top); navPushQueue.push(top); navFlushPushes();
      }
      return true;
    }
    try { history.back(); } catch (e) { return false; }
    return true;
  }
  window.addEventListener('popstate', function (ev) {
    var evSeq = ev.state && typeof ev.state.flvBack === 'number'
      ? ev.state.flvBack : 0;
    var fromSeq = navCurSeq;
    navCurSeq = evSeq;
    if (navSuppress[fromSeq]) {
      delete navSuppress[fromSeq];
      navFlushPushes();
      return;
    }
    if (evSeq === fromSeq && fromSeq !== 0) return;
    if (evSeq > fromSeq) {
      /* Landung auf einer noch offenen Ebene von einem fremden
         Eintrag darueber (z. B. Deep-Link-Hash zwischen zwei
         Ebenen): unsichtbaren Eintrag im selben Druck
         ueberspringen und die Ebene darunter schliessen. */
      if (navStack.some(function (l) { return l.seq === evSeq; })) {
        try { history.back(); } catch (e) {}
        return;
      }
      navSuppress[evSeq] = 1;
      try { history.back(); } catch (e) { delete navSuppress[evSeq]; }
      return;
    }
    if (fromSeq && navDead[fromSeq]) {
      delete navDead[fromSeq];
      try { history.back(); } catch (e) {}
      return;
    }
    var top = navStack.pop();
    if (!top) {
      try { history.back(); } catch (e) {}
      return;
    }
    if (top.close && top.close() === false) {
      navStack.push(top);
      top.seq = null;
      navPushQueue.push(top);
      navFlushPushes();
    }
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape' || !navStack.length) return;
    var t = ev.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' ||
        t.tagName === 'SELECT' || t.isContentEditable)) return;
    if (navBack()) ev.preventDefault();
  });

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  /* Snapshot 61 (1562): Server-Text nur als echter String - ein
     Objekt darf nie als '[object Object]' im Profil stehen. */
  function strVal(v) { return typeof v === 'string' ? v : ''; }
  function toast(msg) {
    var t = $('#flv-toast'); t.textContent = msg; t.hidden = false;
    clearTimeout(t._h); t._h = setTimeout(function () { t.hidden = true; }, 3400);
  }
  /* 135/8961 + 138/9211-9220 Fehlerliste/Protokoll: JS-, API- und
     Ladefehler automatisch, Liste/Download/Teilen/Kopieren/An-Admin.
     Zwei Quellen werden ehrlich zusammengefuehrt: diese Sitzung
     (Profil) + globale Fehlerdatei aller Bereiche (fehler.js,
     localStorage 'flivanto:errorLog:v1'). Profil-Fehler werden
     zusaetzlich dorthin geschrieben (bleiben nach Neuladen da).
     NIE Passwoerter/private Inhalte: alles wird beim Schreiben
     UND beim Lesen erneut bereinigt (E-Mail, Token/JWT, Secret-
     Werte, Query, Nutzername/ID in Pfaden, Koordinaten, IBAN),
     keine Chat-/Formularinhalte, nichts wird automatisch
     gesendet - Download/Teilen/Admin nur per Knopf. */
  var flvErrLog = [];
  var FLV_ERR_KEY = 'flivanto:errorLog:v1';
  function flvErrClean(v) {
    /* 143/KI6: eine Bereinigung (fehler.js, im Head geladen) -
       die Profil-Kopie liess Passwort lautet:, zitierte Inhalte,
       Adresse, mein Name ist und [at]-Mail durch. Pfad-Regeln
       der Kopie stehen jetzt auch in fehler.js. Fallback unten. */
    if (window.flvCleanError) return window.flvCleanError(v);
    return String(v == null ? '' : v)

      .replace(/\b(?:sk-[A-Za-z0-9_-]{8,}|ghp_[A-Za-z0-9]{8,}|xox[baprs]-[A-Za-z0-9-]{8,}|AKIA[0-9A-Z]{16}|AIza[A-Za-z0-9_-]{10,})/g,'[entfernt]') /*153*/
      .replace(/\b(seed[\s_-]?phrase|mnemonic|credentials|anmeldedaten)\b\s*(?:ist|lautet|[:=])?\s*[^\n]*/gi,'$1=[entfernt]')
      .replace(/\b(pw|einmalpasswort|zugangscode|freischaltcode|authcode|client[\s_-]?secret|csrf[\s_-]?token|_csrf|2fa|mfa|cvv|cvc)\b\s*(?:code\s+)?(?:ist|lautet|[:=])?\s*\S+/gi,'$1=[entfernt]')
      .replace(/\b(bio|profiltext|live[\s_-]?titel|titel|beschreibung|kommentar|beitrag)\s*(?:[:=]|ist|lautet)\s+[^\n]{2,}/gi,'$1: [Inhalt]')
      .replace(/\b(profilname|anzeigename|vorname|nachname|name|kontoinhaber|geburtsort|ssid)\b\s*(?:ist|lautet|[:=])?\s*[A-ZÄÖÜ][\wäöüß-]*(?:\s+(?!(?:vorname|nachname)\b)[A-ZÄÖÜ][\wäöüß-]*)?/gi,'$1 [Name]')
      .replace(/\b(chat|dm|sprachnachricht|avatar|profilbild)\s+(mit|von)\s+[A-ZÄÖÜ][\wäöüß-]*(?:\s+[A-ZÄÖÜ][\wäöüß-]*)?(?:\s*:\s*[^\n]*)?/gi,'$1 $2 [Name]')
      .replace(/\/(uploads?|media|avatars?|images?|files?)\/[^\s'"]+/gi,'/[Datei]')
      .replace(/\b[\w-]+\.(jpe?g|png|gif|webp|mp4|mp3|pdf)\b/gi,'Datei (.$1)')
      .replace(/\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b/gi,'[Gerät]')
      .replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, '[E-Mail]')
      .replace(/https?:\/\/[^\s'"]+/g, '[Link]')
      .replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g, '[…]')
      .replace(/\b(Bearer|Basic)\s+\S+/gi, '$1 […]')
      .replace(/\b[A-Z]{2}\d{2}(?:\s?\d{4}){3,}(?:\s?\d{1,3})?\b/g, '[IBAN]')
      .replace(/\b\d{1,3}\.\d{2,}\s*,\s*\d{1,3}\.\d{2,}\b/g, '[Standort]')
      /* 140/9456: Koordinaten auch deutsch (50,9795, 11,0328)
         und Kartennummern (13-19 Ziffern) sind privat;
         Datum/Betrag mit Punkten bleiben stehen. */
      .replace(/\b\d{1,3},\d{3,}\s*,\s*\d{1,3},\d{3,}\b/g, '[Standort]')
      .replace(/\b(?:\d[ -]?){12,18}\d\b/g, '[Karte]')
      /* 139/9356: Telefonnummer ist privat wie E-Mail/IBAN -
         Datum (02.01.2027) und Betrag (1.000) bleiben stehen. */
      .replace(/(?:\+|00)\d[\d\s\/-]{6,}\d/g, '[Telefon]')
      .replace(/\b0\d{2,4}[\s\/-]\d{3,}(?:[\s\/-]\d+)?\b/g, '[Telefon]')
      .replace(/\b01[5-7]\d{8,9}\b/g, '[Telefon]')
      /* 139/9356: /profile/avatar/<Name> zuerst - die alte
         Ein-Segment-Regel machte /profile/[…]/<Name> und der
         Benutzername stand in der Fehlerdatei. */
      .replace(/\/(profile)\/(avatar|banner)\/([^/?#\s'"]+)/g,
        '/$1/$2/[…]')
      /* 140/9456: auch /dating|friends|inbox/<Name> ist privat;
         generische Support-/Wallet-Pfade bleiben lesbar, nur
         reine Nummern-/E-Mail-Segmente fallen weg. */
      .replace(/\/(support|admin|wallet|shop|games|news|gifts|subscriptions|sessions|blocks)\/(\d+|[^/?#\s'"]*(?:@|%40)[^/?#\s'"]*)/g,
        '/$1/[…]')
      .replace(/\/(avatar|banner|users|user|profile|chat|rooms|room|live|dating|friends|inbox)\/(?!me\b|self\b|avatar\b|banner\b)([^/?#\s'"]+)/g,
        function (m, seg, name) {
          return /\.(js|css|html|png|jpe?g|svg|json|webmanifest)$/i
            .test(name) ? m : '/' + seg + '/[…]';
        })
      .replace(/\?[^\s'"]*/g, '')
      .replace(/\b(token|password|passwort|kennwort|sicherheitsantwort|passphrase|secret|cookie|session|authorization|api[-_ ]?key|private[-_ ]?key|recovery[-_ ]?code|wiederherstellungscode|totp|auth|code|otp|pin)\b\s*(?:[:=]|ist|lautet)?\s*["']?[^\s"',;]+/gi, '$1=[…]') /* 147 */
      .replace(/\b[A-Za-z0-9+/=_-]{24,}\b/g, '[…]')
      .replace(/[\u0000-\u001f\u007f]/g, ' ')
      .replace(/\s+/g, ' ').trim().slice(0, 180);
  }
  function flvErrKind(area, msg) {
    if (/^(GET|POST|PUT|PATCH|DELETE) \//.test(area)) return 'api';
    if (area === 'Bild') return 'laden';
    if (area === 'Netz') return 'netz';
    if (area === 'Sicherheit') return 'sicherheit';
    return 'js';
  }
  function flvErrStored() {
    try {
      var a = JSON.parse(localStorage.getItem(FLV_ERR_KEY) || '[]');
      if (!Array.isArray(a)) return [];
      return a.filter(function (e) {
        return e && typeof e === 'object';
      }).slice(-100).map(function (e) {
        var at = Date.parse(e.t);
        return { at: isFinite(at) ? at : 0,
          area: flvErrClean(e.area).slice(0, 40) || 'App',
          kind: flvErrClean(e.kind).slice(0, 20) || 'fehler',
          msg: flvErrClean(e.msg) || 'Fehler',
          /* 144/9863: Version/Geraet nicht wegwerfen. */
          version: /^[\d.-]{1,20}$/.test(e.version || '')
            ? String(e.version) : '',
          device: /^(Android|iOS|Web|Windows|Mac) \d+x\d+ (online|offline)$/ /* 147 */
            .test(e.device || '') ? String(e.device) : '',
          count: Math.max(1, Math.min(999, Number(e.n) || 1)) };
      }).filter(function (e) { return e.at > 0; });
    } catch (e) { return []; }
  }
  /* 138/9214: Sitzung + globale Datei, neueste zuerst, gleiche
     Meldung binnen 10 s nur einmal (Profil + fehler.js loggen
     denselben JS-/Ladefehler sonst doppelt). */
  function flvErrAll() {
    var session = flvErrLog.map(function (e) {
      var kind = flvErrKind(e.area, e.msg);
      return { at: e.at, area: 'Profil', kind: kind,
        msg: kind === 'js' ? e.msg : e.area + ': ' + e.msg,
        version: '', device: '', count: e.count };
    });
    var all = session.concat(flvErrStored())
      .sort(function (a, b) { return b.at - a.at; });
    var out = [];
    /* 139/9356: derselbe Fehler kommt als 'Bild: img …'
       (Profil) und 'img …' (fehler.js) - Praefix zaehlt
       beim Zusammenfuehren nicht, sonst steht er 3x da. */
    var errKey = function (m) {
      return String(m).replace(
        /^(Bild|Netz|Sicherheit|App|Profil): /, '');
    };
    all.forEach(function (e) {
      var dup = null;
      for (var i = 0; i < out.length; i++) {
        if (errKey(out[i].msg) === errKey(e.msg) &&
            Math.abs(out[i].at - e.at) < 10000) { dup = out[i]; break; }
      }
      if (dup) dup.count = Math.max(dup.count, e.count);
      else out.push(e);
    });
    return out.slice(0, 100);
  }
  function flvErrPersist(area, msg) {
    try {
      var kind = flvErrKind(area, msg);
      var entry = { t: new Date().toISOString(), area: 'Profil',
        kind: kind, msg: kind === 'js' ? msg : area + ': ' + msg,
        version: '', device: '', n: 1 };
      try {
        var sc = document.querySelector(
          'script[src*="profile.js"]');
        var m = sc && /[?&]v=([\w.-]+)/.exec(
          sc.getAttribute('src') || '');
        if (m) entry.version = m[1];
        var ua = navigator.userAgent || '';
        entry.device = (/Android/i.test(ua) ? 'Android'
          : /iPhone|iPad/i.test(ua) ? 'iOS'
          : /Windows/i.test(ua) ? 'Windows'
          : /Macintosh|Mac OS/i.test(ua) ? 'Mac' : 'Web') + ' ' + /* 149 ehrlich */
          (screen.width || 0) + 'x' + (screen.height || 0) + ' ' +
          (navigator.onLine ? 'online' : 'offline');
      } catch (e) {}
      var a = [];
      try {
        var raw = JSON.parse(localStorage.getItem(FLV_ERR_KEY) ||
          '[]');
        if (Array.isArray(raw)) a = raw;
      } catch (e) {}
      var last = a[a.length - 1];
      if (last && last.kind === entry.kind &&
          last.area === entry.area && last.msg === entry.msg &&
          Date.now() - Date.parse(last.t) < 60000) {
        last.n = (Number(last.n) || 1) + 1; last.t = entry.t;
      } else a.push(entry);
      localStorage.setItem(FLV_ERR_KEY,
        JSON.stringify(a.slice(-100)));
    } catch (e) {}
  }
  function flvLogError(area, msg) {
    try {
      var a = flvErrClean(area).slice(0, 40) || 'App';
      var m = flvErrClean(msg) || 'Fehler';
      var now = Date.now(), last = flvErrLog[flvErrLog.length - 1];
      if (last && last.area === a && last.msg === m &&
          now - last.at < 30000) {
        last.count++; last.at = now;
      } else {
        flvErrLog.push({ at: now, area: a, msg: m, count: 1 });
        if (flvErrLog.length > 50) flvErrLog.shift();
      }
      flvErrPersist(a, m);
    } catch (e) {}
  }
  /* 138/9219: maxLen = Support-Formular (2000): Kopf + neueste
     Eintraege, die ehrlich passen, Rest als Zahl genannt -
     vorher schnitt slice(0,1900) die NEUESTEN Fehler ab. */
  function flvErrText(maxLen) {
    var all = flvErrAll();
    var lines = ['Flivanto Fehlerliste',
      'Version: ' + (all[0] && all[0].version || 'unbekannt') +
        ' · Gerät: ' + (all[0] && all[0].device || 'unbekannt'),
      'Erstellt: ' + new Date().toLocaleString('de-DE'),
      'Gespeicherte Fehler dieses Geräts (alle Bereiche).',
      'Ohne private Inhalte (keine E-Mail, kein Passwort, ' +
      'keine Chats).', ''];
    if (!all.length) lines.push('Keine Fehler gespeichert.');
    var omitted = 0;
    all.forEach(function (e) {
      var line = new Date(e.at).toLocaleString('de-DE') +
        ' · ' + e.area + ' · ' + e.kind +
        (e.version ? ' · Version ' + e.version : '') +
        (e.device ? ' · ' + e.device : '') + ': ' + e.msg +
        (e.count > 1 ? ' (' + e.count + '×)' : '');
      if (maxLen && lines.join('\n').length + line.length + 40 >
          maxLen) { omitted++; return; }
      lines.push(line);
    });
    if (omitted) lines.push('… und ' + omitted +
      ' ältere Fehler (Download enthält alle).');
    return lines.join('\n');
  }
  function flvErrClear() {
    flvErrLog.length = 0;
    try { if (window.flvErrorClear) window.flvErrorClear();
      else localStorage.removeItem(FLV_ERR_KEY); } catch (e) {} /* 143 */
    try { /* Zaehler im Hauptmenue (Eltern-Dokument) ehrlich 0 */
      var b = window.parent && window.parent !== window &&
        window.parent.document.getElementById('errCount');
      if (b) b.textContent = '';
    } catch (e) {}
  }
  /* 138/9211: JS-Fehler mit Datei:Zeile (nur Dateiname, kein
     Pfad/Query), Ladefehler in Capture-Phase - gleiches Format
     wie fehler.js, damit die Zusammenfuehrung dedupliziert.
     Avatar-Bilder bleiben beim Retry-Handler unten. */
  window.addEventListener('error', function (ev) {
    try {
      var t = ev && ev.target;
      if (t && t !== window && t.tagName) {
        if (t.tagName === 'IMG' && t.closest &&
            t.closest('.flv-ava,.flv-dphoto')) return;
        var src = String(t.src || t.href || '').split('?')[0]
          .replace(location.origin, '');
        flvLogError('Bild', t.tagName.toLowerCase() +
          ' lädt nicht: ' + src);
        return;
      }
      if (ev && ev.message) {
        flvLogError('App', ev.message + (ev.filename
          ? ' ' + String(ev.filename).split('/').pop()
              .split('?')[0] + ':' + (ev.lineno || '')
          : ''));
      }
    } catch (e) {}
  }, true);
  window.addEventListener('unhandledrejection', function (ev) {
    var r = ev && ev.reason;
    flvLogError('App', (r && r.message) ||
      (typeof r === 'string' ? r : 'Unbekannter Fehler'));
  });
  try {
    var origConsoleError = console.error;
    console.error = function () {
      try {
        flvLogError('App', Array.prototype.map.call(arguments,
          function (x) {
            return (x && x.message) || String(x);
          }).join(' '));
      } catch (e) {}
      return origConsoleError.apply(console, arguments);
    };
  } catch (e) {}
  window.addEventListener('offline', function () {
    flvLogError('Netz', 'Offline');
  });
  document.addEventListener('securitypolicyviolation',
    function (ev) {
      try {
        flvLogError('Sicherheit', 'CSP: ' +
          (ev.violatedDirective || 'Regel') + ' ' +
          String(ev.blockedURI || '').split('?')[0]
            .replace(location.origin, ''));
      } catch (e) {}
    });
  /* 138/9213: langsames Laden ehrlich protokollieren. */
  window.addEventListener('load', function () {
    try {
      var nav = performance.getEntriesByType &&
        performance.getEntriesByType('navigation')[0];
      var ms = nav ? (nav.domContentLoadedEventEnd || nav.duration)
        : 0;
      if (ms > 10000) flvLogError('Bild',
        'Profil lädt langsam (' + Math.round(ms / 1000) + ' s)');
    } catch (e) {}
  });
  /* Snapshot 98 (5259): 429-Backoff ehrlich - Retry-After (Header
     Sekunden/HTTP-Datum oder retry_after-Felder) wird gelesen,
     die Wartezeit ehrlich genannt und derselbe Aufruf bis dahin
     lokal gestoppt statt den Server weiter zu haemmmern. Kein
     automatischer Retry, kein Fake-Erfolg. Ohne Server-Angabe
     gelten ehrliche 5 Sekunden Mindestpause. */
  var apiBackoffUntil = {};
  function parseRetryAfterSec(headerVal, data, nowMs) {
    var cap = function (n) {
      return isFinite(n) && n > 0 ? Math.min(3600, Math.ceil(n)) : null;
    };
    if (data && typeof data === 'object') {
      var fields = ['retry_after_seconds', 'retry_after_sec',
        'retry_after', 'retryAfterSeconds', 'retryAfter'];
      for (var i = 0; i < fields.length; i++) {
        var v = data[fields[i]];
        if (typeof v === 'number') { var n = cap(v); if (n) return n; }
        if (typeof v === 'string' && /^\d+(\.\d+)?$/.test(v.trim())) {
          var n2 = cap(Number(v.trim())); if (n2) return n2;
        }
      }
    }
    if (typeof headerVal === 'string' && headerVal.trim()) {
      var h = headerVal.trim();
      if (/^\d+(\.\d+)?$/.test(h)) return cap(Number(h));
      var t = Date.parse(h);
      if (isFinite(t)) return cap((t - (nowMs || Date.now())) / 1000);
    }
    if (typeof headerVal === 'number') return cap(headerVal);
    return null;
  }
  function waitText(sec) {
    var s = Math.max(1, Math.ceil(Number(sec) || 0));
    if (s < 60) return s + (s === 1 ? ' Sekunde' : ' Sekunden');
    var m = Math.ceil(s / 60);
    return m + (m === 1 ? ' Minute' : ' Minuten');
  }
  function rateLimitError(sec) {
    var wait = sec || 5;
    var e = new Error('Zu viele Versuche. Bitte ' + waitText(wait) +
      ' warten und dann erneut versuchen – es wurde nichts ' +
      'als gespeichert bestätigt.');
    e.status = 429; e.code = 'rate_limited';
    e.retryAfterSec = wait; e.retryAt = Date.now() + wait * 1000;
    return e;
  }
  function api(path, opts) {
    opts = opts || {};
    var method = opts.method || 'GET';
    var apiStartedAt = Date.now(); /* 138/9212 langsam */
    var backoffKey = method + ' ' + path;
    var until = apiBackoffUntil[backoffKey] || 0;
    if (until > Date.now()) {
      return Promise.reject(rateLimitError(
        Math.ceil((until - Date.now()) / 1000)));
    }
    /* 111/6551: haengender Lese-Call darf Profil/Zahlen/
       Beitraege nicht ewig auf 'Laedt' lassen - nur apiRetry
       setzt ein Timeout, Mutationen nie (Buchung unklar). */
    var ctrl = opts.timeoutMs && typeof AbortController !== 'undefined'
      ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () {
      try { ctrl.abort(); } catch (e) {}
    }, opts.timeoutMs) : null;
    return fetch(API + path, {
      method: method, credentials: 'same-origin',
      signal: ctrl ? ctrl.signal : undefined,
      headers: Object.assign({ 'x-flivanto-csrf': '1' }, opts.body ? { 'Content-Type': 'application/json' } : {}),
      body: opts.body ? JSON.stringify(opts.body) : undefined
    }).then(function (r) {
      return r.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) { /* kein JSON */ }
        if (!data || typeof data !== 'object' || Array.isArray(data)) {
          if (r.status === 429) { /* 5259: Backoff auch ohne JSON */
            var rl1 = rateLimitError(parseRetryAfterSec(
              r.headers && r.headers.get
                ? r.headers.get('retry-after') : null, null));
            apiBackoffUntil[backoffKey] = rl1.retryAt;
            flvLogError(method + ' ' + path.split('?')[0],
              'HTTP 429'); /* 138/9212 */
            throw rl1;
          }
          var httpErr = new Error(r.status === 401 ? 'Bitte melde dich an, um das zu sehen.'
            : r.status >= 500 ? 'Serverfehler (' + r.status + '). Bitte erneut versuchen.'
            : 'Server-Antwort nicht lesbar (' + r.status + '). Bitte erneut versuchen.');
          httpErr.status = r.status;
          flvLogError(method + ' ' + path.split('?')[0],
            'HTTP ' + r.status);
          throw httpErr;
        }
        /* Snapshot 87 (4153): Widerspruch oben (success:false,
           status:failed, errors/error_code) ist nie Erfolg,
           auch mit ok:true - kein Fake-Erfolg in Lade-/Aktions-
           pfaden, die nur auf die Antwort warten. */
        var contra = ['success', 'succeeded', 'completed', 'done',
          'applied'].some(function (f) {
            return data[f] === false || data[f] === 0 ||
              (typeof data[f] === 'string' &&
               /^(false|0|no|nein|off|failed|error)$/i.test(data[f].trim()));
          }) || ['status', 'state', 'result', 'outcome'].some(
            function (f) {
              return typeof data[f] === 'string' &&
                /^(failed|failure|error|denied|rejected)$/i.test(data[f].trim());
            }) || (Array.isArray(data.errors) && data.errors.length > 0) ||
          (data.error_code !== undefined && data.error_code !== null &&
           data.error_code !== 0 && data.error_code !== '0' &&
           data.error_code !== '');
        if (!r.ok || data.ok === false || contra) {
          /* Snapshot 87 (4152): rohe DB-/interne Serverfehler
             (D1/SQLite/SQL/Stack/HTML) nie als Toast zeigen -
             ehrlich generisch, nichts als gespeichert behaupten.
             Normale kurze Validierungsmeldungen bleiben. */
          var rawErr = typeof data.error === 'string' ? data.error.trim() : '';
          /* 105/5953: 'Interner Fehler' (deutsch) matchte die
             interne Regex nicht und stand roh im Profil
             (Beiträge). 5xx-Text ist nie eine ehrliche
             Nutzer-Meldung - immer generisch. */
          var internalErr = !rawErr || rawErr.length > 240 ||
            r.status >= 500 ||
            /[<>\u0000-\u001f\u007f]/.test(rawErr) ||
            /\b(d1|sqlite|sql|database|datenbank|no such (table|column)|syntax error|constraint failed|foreign key|unique constraint|internal server|internal error|interner fehler|serverfehler|server error|gerade nicht m(ö|oe)glich|temporarily unavailable|stack|traceback|cloudflare|worker|exception|undefined|null is not|cannot read propert|econn|fetch failed|d1_error|sqlite_error|internal_error)\b/i
              .test(rawErr);
          if (r.status === 429 || data.code === 'rate_limited') {
            /* 5259: ehrliche Wartezeit statt 'kurz warten',
               Server-Text darf sie nicht verkuerzen. */
            var rl2 = rateLimitError(parseRetryAfterSec(
              r.headers && r.headers.get
                ? r.headers.get('retry-after') : null, data));
            apiBackoffUntil[backoffKey] = rl2.retryAt;
            flvLogError(method + ' ' + path.split('?')[0],
              'HTTP 429'); /* 138/9212 */
            rl2.data = data; throw rl2;
          }
          var err = new Error(internalErr
            ? (r.status === 401 ? 'Bitte melde dich an, um das zu sehen.'
              : 'Das hat gerade nicht geklappt. Bitte erneut versuchen – es wurde nichts als gespeichert bestätigt.')
            : rawErr);
          err.code = data.code || null; err.status = r.status; err.data = data;
          flvLogError(method + ' ' + path.split('?')[0],
            'HTTP ' + r.status + (err.code ? ' ' + err.code : ''));
          throw err;
        }
        /* 138/9212: Erfolg, aber >10 s = Ladeproblem im Protokoll */
        if (Date.now() - apiStartedAt > 10000) {
          flvLogError(method + ' ' + path.split('?')[0],
            'Langsam (' + Math.round(
              (Date.now() - apiStartedAt) / 1000) + ' s)');
        }
        return data;
      }, function () {
        /* 138/9212: Antwort-Body nicht lesbar war vorher
           unprotokolliert und ohne ehrliche Meldung. */
        flvLogError(method + ' ' + path.split('?')[0],
          'Antwort nicht lesbar (HTTP ' + r.status + ')');
        var readErr = new Error('Server-Antwort nicht lesbar (' +
          r.status + '). Bitte erneut versuchen.');
        readErr.status = r.status;
        throw readErr;
      });
    }, function (fetchErr) {
      /* 138/9212: eigener Timeout/Abbruch ist kein Netzfehler. */
      var aborted = fetchErr && fetchErr.name === 'AbortError';
      flvLogError(method + ' ' + path.split('?')[0],
        aborted ? 'Zeitüberschreitung'
          : (navigator.onLine === false
            ? 'Keine Verbindung (offline)' : 'Keine Verbindung'));
      throw new Error(aborted
        ? 'Zeitüberschreitung. Bitte erneut versuchen.'
        : 'Keine Verbindung. Bitte prüfe dein Internet und versuche es erneut.');
    }).then(function (v) { clearTimeout(timer); return v; },
      function (e) { clearTimeout(timer); throw e; });
  }
  /* Snapshot 99: Sekundaere Profil-Daten (Details/Zahlen/Abo)
     bei kurzem Netz-/Serverfehler automatisch erneut laden,
     statt sofort eine falsche Fehlermeldung zu zeigen.
     429 wird respektiert: nur retryen, wenn die Wartezeit
     kurz ist, und nie vor Ablauf der Wartezeit. */
  function apiRetry(path, tries, attempt) {
    return api(path, { timeoutMs: 12000 }).catch(function (e) {
      /* Snapshot 100 (5451): nur voruebergehende Fehler erneut
         versuchen (Netz, 408/425/429-kurz/5xx). 400/401/403/
         404/409/422 sind endgueltig - kein sinnloses Warten
         und kein Haemmern, ehrlicher Fehler sofort. */
      var st = e && e.status;
      var transient = !st || st === 408 || st === 425 ||
        st === 429 || st >= 500;
      if (!tries || !transient) throw e;
      /* Snapshot 101 Zusatz: Profil/Wallet feuern mehrere
         Lese-Calls parallel; synchrones Retry aller nach exakt
         700 ms erzeugte den naechsten 500/503-Sturm
         ('Interner Fehler'/'Gerade nicht moeglich') trotz
         gesunder Verbindung. Backoff + Jitter entzerrt. */
      var wait = 600 * Math.pow(2, attempt || 0) +
        Math.floor(Math.random() * 500);
      if (e && e.status === 429) {
        var ra = Number(e.retryAfterSec) || 0;
        if (ra > 5) throw e; /* ehrlich warten, nicht haemmmern */
        wait = Math.max(wait, ra * 1000 + 100);
      }
      return new Promise(function (res) { setTimeout(res, wait); })
        .then(function () { return apiRetry(path, tries - 1, (attempt || 0) + 1); });
    });
  }
  function initial(name) { /* 122/7641 Emoji/Codepoint, kein halbes Surrogat */
    return esc((Array.from(String(name || '?').trim())[0] || '?').toUpperCase());
  }
  /* 5752: Bildfehler ist oft nur kurz (503/429 bei parallelen
     Profil-Calls) - erst 2x mit Abstand neu laden, dann ehrlich
     Initiale/'laedt nicht'. Vorher war das Profilbild nach einem
     einzigen Fehler fuer die ganze Ansicht weg. Nur eigene
     Pfade/https, data: nie erneut (wuerde gleich fehlschlagen). */
  function retryImg(im) {
    var src = im.getAttribute('src') || '';
    var tries = Number(im.getAttribute('data-img-retry') || 0);
    if (!src || src.indexOf('data:') === 0 || tries >= 2) return false;
    im.setAttribute('data-img-retry', String(tries + 1));
    /* 135: Zeitstempel statt flvretry=1/2 - ein gecachtes 404
       unter der vorhersagbaren Retry-URL kam sonst wieder.
       137/9137: Fragment ans Ende, sonst landet der Buster im
       Fragment und der Cache liefert denselben Fehler. */
    var hashAt = src.indexOf('#');
    var frag = hashAt >= 0 ? src.slice(hashAt) : '';
    var base = (hashAt >= 0 ? src.slice(0, hashAt) : src)
      .replace(/([?&])(flvretry|flvbust)=[^&]*&?/g, '$1')
      .replace(/[?&]$/, '');
    setTimeout(function () {
      if (!im.isConnected) return;
      im.src = base + (base.indexOf('?') >= 0 ? '&' : '?') +
        'flvretry=' + Date.now() + frag;
    }, 700 * (tries + 1) + Math.floor(Math.random() * 400));
    return true;
  }
  document.addEventListener('error', function (ev) {
    var im = ev.target;
    if (!im || im.tagName !== 'IMG' ||
        !im.closest || !im.closest('.flv-ava,.flv-dphoto') ||
        im.closest('#flv-hero-avatar-btn')) return;
    if (retryImg(im)) return;
    /*155/12999 Thumbnail-URL kaputt != kein Bild: einmal das
      Hauptbild ohne thumb=1 versuchen, erst dann Initiale.
      (Server faellt sonst selbst aufs Hauptbild zurueck;
      dies faengt Thumb-spezifische Fehler ab.) */
    var src155 = im.getAttribute('src') || '';
    if (/[?&]thumb=1(&|$)/.test(src155) &&
        !im.getAttribute('data-main-tried155')) {
      im.setAttribute('data-main-tried155', '1');
      im.removeAttribute('data-img-retry');
      im.src = src155.replace(/([?&])thumb=1&?/g, '$1')
        .replace(/[?&]$/, '');
      return;
    }
    flvLogError('Bild', 'Bild lädt nicht: ' +
      (im.getAttribute('src') || '').split('?')[0]);
    var ava = im.parentNode;
    if (ava) ava.textContent = im.getAttribute('data-initial') || '?';
    /*155/KI11 13007: Lupe aufs endgueltig kaputte Bild ist
      Sackgasse (bisher nur Hero) - Personen-Knopf entpacken
      (Initiale bleibt), Dating-Lupe entfernen.*/
    var lupeBtn155 = im.closest('.flv-ava-lupe148');
    if (lupeBtn155 && ava && lupeBtn155.parentNode)
      lupeBtn155.parentNode.replaceChild(ava, lupeBtn155);
    var dphoto155 = im.closest('.flv-dphoto');
    if (dphoto155) dphoto155.querySelectorAll(
      '[data-flv-zoom155],[data-flv-zoom148]')
      .forEach(function (b) { b.remove(); });
  }, true);
  /* 109/6353: Bild-Aliase sind dasselbe gespeicherte Bild -
     sonst stand 'einrichten', obwohl Profilbild/Banner da ist.
     Upload-/Entfernen-Echo bleibt streng avatar_url/banner_url. */
  function avatarUrlOf(u) {
    if (!u || typeof u !== 'object') return null;
    /* 137/9136: ausdrueckliches Aus (null/'') im Hauptfeld
       schlaegt alte Alias-Felder - sonst taucht ein entferntes
       Profilbild ueber photo_url u. a. wieder auf. */
    /* 141/9552: auch nur Leerzeichen ist ausdruecklich
       entfernt und schlaegt alte Alias-Felder. */
    if ('avatar_url' in u && (u.avatar_url === null ||
        (typeof u.avatar_url === 'string' &&
         !u.avatar_url.trim()))) return null;
    return safeImgUrl(u.avatar_url) || safeImgUrl(u.avatar) ||
      safeImgUrl(u.profile_picture_url) ||
      safeImgUrl(u.profile_image_url) || safeImgUrl(u.photo_url) ||
      safeImgUrl(u.image_url) || null;
  }
  function bannerUrlOf(u) {
    if (!u || typeof u !== 'object') return null;
    if ('banner_url' in u && (u.banner_url === null ||
        (typeof u.banner_url === 'string' &&
         !u.banner_url.trim()))) return null; /* 141/9552 */
    return safeImgUrl(u.banner_url) || safeImgUrl(u.banner) ||
      safeImgUrl(u.cover_url) || safeImgUrl(u.header_url) ||
      safeImgUrl(u.cover_image_url) || null;
  }
  /* 141/9552: ausdrueckliches Aus in der Profil-Quelle
     (pv avatar_url null/leer) schlaegt ein altes Bild aus
     /me - sonst taucht ein entferntes Profilbild wieder
     auf. Fehlt das Feld in pv, traegt /me wie bisher. */
  function avatarUrl2(pv, me) {
    if (pv && typeof pv === 'object' && 'avatar_url' in pv &&
        (pv.avatar_url === null ||
         (typeof pv.avatar_url === 'string' &&
          !pv.avatar_url.trim()))) return null;
    return avatarUrlOf(pv) || avatarUrlOf(me) || null;
  }
  /*155/KI11 13008: thumb=1 vor Fragment (sonst landet er
    im Fragment und Server liefert das volle Bild), nie doppelt.*/
  function withThumb155(url) {
    if (!url || /[?&]thumb=/.test(url)) return url;
    var h = url.indexOf('#');
    var base = h >= 0 ? url.slice(0, h) : url;
    return base + (base.indexOf('?') >= 0 ? '&' : '?') +
      'thumb=1' + (h >= 0 ? url.slice(h) : '');
  }
  function avatar(u, sm) {
    var name = safeDisplayName(u) || '?'; /* 122/7645 kein Schild-Initial */
    var url = avatarUrlOf(u);
    /* 146: kleine Avatare als echtes Thumbnail (?thumb=1,
       Server faellt ehrlich aufs Hauptbild zurueck) + lazy. */
    if (sm && url && /\/profile\/avatar\//.test(url))
      url = withThumb155(url);
    /* 137/9135: kein Referrer an fremde Bild-Hosts, kleine
       Avatare lazy (Hero gross bleibt sofort). */
    return '<div class="flv-ava' + (sm ? ' sm' : '') + '">' +
      (url ? '<img alt="" decoding="async" referrerpolicy="no-referrer"' +
        /* 140/9451: Hero-Profilbild zuerst laden, kleine lazy. */
        (sm ? ' loading="lazy"' : ' fetchpriority="high"') +
        ' data-initial="' + initial(name) +
        '" src="' + esc(url) + '">' : initial(name)) + '</div>';
  }
  /* 148/10224 Profilbild-Lupe: gross ansehen, ohne Editor.
     Nur die schon sichtbare, gepruefte Bild-URL (kein
     Namens-Raten, entferntes/privates Bild bleibt weg),
     Thumbnail-Parameter raus = Hauptbild. Zurueck/Esc
     schliesst genau die Lupe (navPush), Fokus kehrt zum
     Ausloeser zurueck, Ladefehler ehrlich statt kaputt. */
  function lupeUrl148(url) {
    var u = safeImgUrl(url);
    if (!u || u.indexOf('data:') === 0) return u;
    return u.replace(/([?&])thumb=1&?/g, '$1').replace(/[?&]$/, '');
  }
  function openAvatarLupe148(url, name, trigger, altLabel) {
    var u = lupeUrl148(url);
    if (!u) return toast('Kein Profilbild vorhanden.');
    closeAvatarLupe148();
    /*155/KI11 13006: eigene/data-Bilder einheitlich in die
      Zoom-Lightbox (Personen-Lupe hatte gar keinen Zoom,
      Hero/Dating keine Zurueck-Ebene + Doppel-Escape).
      navPush schliesst genau die Lupe; Schliessen per
      Knopf/Hintergrund verbraucht die Ebene (onClose).
      Fremdes https bleibt ehrlich statisch unten.*/
    if (window.flvZoom148 && window.flvZoomClose148 &&
        (/^\/(api|media|profile)\//.test(u) ||
         u.indexOf('data:image/') === 0) &&
        window.flvZoom148(u,
          altLabel || ('Profilbild von ' + (name || 'Nutzer')),
          trigger, function () { navRemove('lupe148'); })) {
      navPush('lupe148', navCurrentView || 'profile',
        function () { window.flvZoomClose148(true); },
        function () {
          var ov = document.querySelector('.flv-zoom148');
          return !!ov && !ov.hidden;
        });
      return;
    }
    var box = document.createElement('div');
    box.className = 'flv-lupe-overlay151'; /*151 Overlay != Knopf*/
    box.id = 'flv-lupe148';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label',
      (altLabel || ('Profilbild von ' + (name || 'Nutzer'))) +
      ' gross');
    box.innerHTML =
      '<button type="button" class="flv-lupe-close148" ' +
      'aria-label="Lupe schließen">✕</button>' +
      '<img alt="' + esc(altLabel || name || '') +
      '" draggable="false" decoding="async" fetchpriority="high" referrerpolicy="no-referrer" src="' +
      esc(u) + '">' + /*153/12335 Lupe sofort*/
      '<p class="flv-lupe-name148">' + esc(name || '') + '</p>' +
      '<p class="flv-lupe-note148" role="status" hidden>' +
      '⚠️ Bild lädt gerade nicht.</p>';
    root.appendChild(box);
    var close = function () {
      box.remove();
      if (trigger && document.contains(trigger)) {
        trigger.focus({ preventScroll: true });
      }
    };
    box._flvClose148 = close;
    navPush('lupe148', navCurrentView || 'profile', function () {
      close();
    }, function () { return document.contains(box); });
    box.querySelector('.flv-lupe-close148')
      .addEventListener('click', function () {
        navRemove('lupe148'); close();
      });
    box.addEventListener('click', function (ev) {
      if (ev.target === box) { navRemove('lupe148'); close(); }
    });
    var im = box.querySelector('img');
    im.addEventListener('error', function () {
      if (retryImg(im)) return;
      im.remove();
      box.querySelector('.flv-lupe-note148').hidden = false;
    });
    if (im.complete && im.naturalWidth === 0 && im.getAttribute('src')) {
      im.dispatchEvent(new Event('error'));
    }
    /*155: Fokus bleibt im modalen Dialog (nur Schliessen).*/
    box.addEventListener('keydown', function (ev) {
      if (ev.key === 'Tab') {
        ev.preventDefault();
        box.querySelector('.flv-lupe-close148').focus();
      }
    });
    box.querySelector('.flv-lupe-close148').focus();
  }
  /*155/KI11 13006: Hero-/Dating-Lupe ueber dieselbe
    navPush-Zoom-Lupe statt ui153-Direktklick ohne Ebene.*/
  document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest &&
      ev.target.closest('[data-flv-zoom155]');
    if (!b) return;
    ev.preventDefault();
    openAvatarLupe148(b.getAttribute('data-flv-zoom155'),
      b.getAttribute('data-lupe-name155') || '', b,
      b.getAttribute('data-flv-zoom-alt155') || 'Bild');
  });
  function closeAvatarLupe148() {
    var old = document.getElementById('flv-lupe148');
    if (old) { navRemove('lupe148'); old.remove(); }
    if (window.flvZoomClose148) window.flvZoomClose148(true);
  }
  function when(ts) {
    if (!ts) return '';
    /* 122/7641 Epoch-Zahl wie fmtDate; Zukunft ist nicht 'jetzt'. */
    var d = typeof ts === 'number' && isFinite(ts) && ts > 0
      ? new Date(ts < 1e12 ? ts * 1000 : ts)
      : typeof ts === 'string'
      ? new Date(ts.replace(' ', 'T') +
          (/Z|[+-]\d\d:?\d\d$/.test(ts) ? '' : 'Z'))
      : new Date(NaN);
    if (isNaN(d)) return '';
    var diff = (Date.now() - d.getTime()) / 1000;
    /* 132/8681: Zukunft ist kein '-1 Min.' - ehrlich Datum. */
    if (diff < 0) return d.toLocaleDateString('de-DE',
      { day: '2-digit', month: '2-digit', year: 'numeric' });
    if (diff < 60) return 'jetzt';
    if (diff < 3600) return Math.floor(diff / 60) + ' Min.';
    if (diff < 86400) return Math.floor(diff / 3600) + ' Std.';
    return d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }
  function empty(icon, text) {
    return '<div class="flv-card flv-empty"><span class="big">' + icon + '</span>' + esc(text) + '</div>';
  }
  function loading(el) {
    el.innerHTML = '<div class="flv-load">Lädt …</div>';
    /* Snapshot 82 (3670): Ansicht ersetzt = Editor/Zuschnitt/
       Akkordeon darin sind tot - Ebene gleich abraeumen, sonst
       schliesst ein Zurueck-Druck unsichtbar nur die tote Ebene
       statt sichtbar genau einen Schritt zu gehen. */
    navPrune();
  }
  function fail(el, e, view) {
    el.innerHTML = empty('⚠️', e && e.status === 401
      ? 'Bitte melde dich an, um das zu sehen.'
      : (e && e.message) || 'Das hat nicht geklappt.') +
      (view ? '<div class="flv-row"><button class="flv-btn" data-retry="' + view +
        '">Erneut versuchen</button></div>' : '') +
      /* 107/6156: Support/Bug melden bleibt auch sichtbar, wenn
         das Profil selbst nicht laedt (kein 'Interner Fehler'
         als Sackgasse) - Formular laedt echt per lazyDetails. */
      (view === 'profile' ? supportCardHtml() : '');
    navPrune(); /* 3670: Fehleransicht ersetzt tote Ebenen */
    var b = el.querySelector('[data-retry]');
    if (b) bindRetryBackoff(b, e, function () { refresh(view); });
    if (view === 'profile') {
      lazyDetails('flv-support-acc', 'Support', loadSupport);
      var sacc = el.querySelector('#flv-support-acc');
      if (sacc) sacc.addEventListener('toggle', navSyncAccordions);
      /* 140/9455: #fehlerliste/#support oeffnet auch, wenn
         das Profil selbst nicht laedt (401/Serverfehler) -
         die Fehlerliste ist lokal, Download/Kopieren geht. */
      if (pendingSection && openSection(pendingSection)) {
        pendingSection = null; cleanSetupUrl();
      }
    }
  }
  /* 5259: Retry-Knopf bleibt waehrend des 429-Backoffs ehrlich
     gesperrt (Restzeit im Knopf), danach wieder aktiv. */
  function bindRetryBackoff(btn, e, fn) {
    var left = e && e.status === 429 && e.retryAt
      ? Math.ceil((e.retryAt - Date.now()) / 1000) : 0;
    if (left > 0) {
      btn.disabled = true;
      btn.textContent = 'Bitte warten (' + waitText(left) + ')';
      setTimeout(function () {
        if (!btn.isConnected) return;
        btn.disabled = false; btn.textContent = 'Erneut versuchen';
      }, left * 1000 + 50);
    }
    btn.addEventListener('click', function () {
      if (!btn.disabled) fn();
    });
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
     - Snapshot 92: kein Picker/Textchat mehr im Profil (Dating nur
       Voice); API bleibt fuer die Shell, setzt nur Root-Attribut.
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
    if (opts.persist !== false) storeBubble(design, matchId, opts.storeGlobal !== false);
    if (!opts.silent) {
      var detail = { design: design, previous: previous, match_id: matchId,
                     source: opts.source || 'api' };
      root.dispatchEvent(new CustomEvent('flivanto:bubble-design',
        { bubbles: true, detail: detail }));
      if (opts.persist !== false && opts.source !== 'load') {
        api('/me/bubble-design', { method: 'PUT', body: { preset: design } })
          .then(function (r) {
            if (!echoOk(r)) throw new Error('kein Echo');
          })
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
  /* Snapshot 64 (1811): Profilbild-Einrichtung per Deep-Link leicht
     auffindbar (Onboarding): profile/index.html#avatar bzw.
     ?view=profile&section=avatar (auch profilbild/banner/edit/
     bearbeiten/bio/links, ?setup=avatar). Der Link oeffnet nach dem
     echten Laden direkt den Editor an der richtigen Stelle und wird
     dann aus der URL entfernt (kein Wieder-Oeffnen bei Refresh).
     Bei Ladefehler/401 bleibt er stehen, damit "Erneut versuchen"
     bzw. Anmelden + Neuladen noch ans Ziel fuehrt. */
  var pendingSetup = null;
  var pendingSection = null;
  var pendingErr = false; /* 140/9455: direkt zur Fehlerliste */
  /* Snapshot 65 (1968): Wallet/Shop/Admin & Co. per Deep-Link
     (#wallet/#shop/#admin/#buchungen/#geschenke/#einstellungen,
     ?section=..., FlivantoProfile.setup('wallet')) direkt oeffnen -
     Akkordeon auf, hinscrollen, kurz hervorheben, Link danach weg. */
  function sectionTarget(raw) {
    var v = String(raw || '').trim().toLowerCase().replace(/^#/, '');
    var map = { wallet: 'wallet', guthaben: 'wallet', shop: 'shop',
      transactions: 'transactions', buchungen: 'transactions',
      gifts: 'gifts', geschenke: 'gifts', admin: 'admin',
      settings: 'settings', einstellungen: 'settings',
      mod: 'mod', visibility: 'visibility', sichtbarkeit: 'visibility',
      blocks: 'blocks', subscriptions: 'subscriptions', abos: 'subscriptions',
      sessions: 'sessions', geraete: 'sessions', password: 'password',
      support: 'support', bug: 'support', bugs: 'support',
      hilfe: 'support', 'fehler-melden': 'support',
      /* 125/7947: Support/Premium/Wallet auch per
         naheliegendem Deep-Link erreichbar. */
      'bug-report': 'support', fehler: 'support',
      /* 140/9455: Fehlerdatei auch unter ihrem Namen
         erreichbar (#fehlerliste/#fehlerdatei), nicht nur
         versteckt im Support-Formular. */
      fehlerliste: 'support', fehlerdatei: 'support',
      'fehler-datei': 'support', 'fehler-liste': 'support',
      errorlog: 'support', 'error-log': 'support',
      errors: 'support', fehlerprotokoll: 'support',
      'support-bug': 'support', premium: 'premium', /* 141/9554 */
      coins: 'wallet', diamanten: 'wallet',
      passwort: 'password' }; /* 124: posts/highlights weg */
    return map[v] || null;
  }
  function errTarget(raw) {
    var v = String(raw || '').trim().toLowerCase().replace(/^#/, '');
    return ['fehler', 'fehlerliste', 'fehlerdatei', 'fehler-datei',
      'fehler-liste', 'errorlog', 'error-log', 'errors',
      'fehlerprotokoll'].indexOf(v) >= 0;
  }
  function openSection(kind) {
    /* 141/9554: #premium/setup('premium') landet in der
       Premium-Kategorie (Extras), nicht nur im Shop. */
    if (kind === 'premium') {
      if (typeof shopState !== 'undefined' && shopState) {
        shopState.category = 'premium';
        shopState.q = ''; shopState.affordable = false;
        var pBody = document.querySelector(
          '#flv-shop-acc .flv-acc-body');
        if (pBody && shopState.catalog &&
            shopState.catalog._owner === ownKey()) {
          renderShop(pBody);
        }
      }
      kind = 'shop';
    }
    var secCard = { wallet: 'flv-wallet-card', settings: 'flv-settings-card',
      shop: 'flv-wallet-card', transactions: 'flv-wallet-card',
      gifts: 'flv-wallet-card', admin: 'flv-admin-card',
      mod: 'flv-settings-card', visibility: 'flv-settings-card',
      blocks: 'flv-settings-card', subscriptions: 'flv-settings-card',
      sessions: 'flv-settings-card', password: 'flv-settings-card',
      support: 'flv-support-card' };
    var secAcc = { mod: 'flv-mod-acc', shop: 'flv-shop-acc',
      transactions: 'flv-tx-acc', gifts: 'flv-gifts-acc',
      visibility: 'flv-vis-acc', blocks: 'flv-blocks-acc',
      subscriptions: 'flv-subs-acc', sessions: 'flv-sessions-acc',
      password: 'flv-password-acc',
      support: 'flv-support-acc' };
    if (!secCard[kind]) return false;
    var acc = secAcc[kind] && document.getElementById(secAcc[kind]);
    if (acc) {
      var wasOpen140 = acc.open;
      acc.open = true; navSyncAccordions();
      /* 140/9454+9455: schon offenes, aber fehlgeschlagenes
         Akkordeon (kein data-loaded, kein Toggle mehr) laedt
         sonst nie neu - Premium/Fehlerliste blieben Sackgasse. */
      if (wasOpen140 && !acc.getAttribute('data-loaded') &&
          typeof accLoaders !== 'undefined' && accLoaders[acc.id]) {
        acc.setAttribute('data-loaded', '1');
        accLoaders[acc.id](acc.querySelector('.flv-acc-body'));
      }
    }
    var target = acc || document.getElementById(secCard[kind]);
    if (!target) {
      if (kind === 'admin') toast('Dieser Bereich ist in deinem Profil nicht verfügbar.'); /* 74 (2870): kein Rang-Hinweis */
      return false;
    }
    target.classList.add('flv-setup-focus');
    setTimeout(function () { target.classList.remove('flv-setup-focus'); }, 2600);
    var reduced = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (kind === 'support' && pendingErr) {
      /* 140/9455: Fehlerliste steht unter dem Support-
         Formular - direkt dorthin scrollen, sobald der
         Lazy-Loader sie gerendert hat (Toggle ist async). */
      var tries140 = 0;
      var scrollErr140 = function () {
        var head = document.getElementById('flv-err-head');
        if (head) {
          pendingErr = false;
          head.classList.add('flv-setup-focus');
          setTimeout(function () {
            head.classList.remove('flv-setup-focus');
          }, 2600);
          head.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth',
            block: 'start' });
          return;
        }
        if (++tries140 < 8) setTimeout(scrollErr140, 150);
        else pendingErr = false;
      };
      setTimeout(scrollErr140, 60);
      return true;
    }
    setTimeout(function () {
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth',
        block: 'start' });
    }, 60);
    return true;
  }
  var editDraftRestore = null;
  var imgOpBusy = false;
  function setupTarget(raw) {
    var v = String(raw || '').trim().toLowerCase().replace(/^#/, '');
    var map = { avatar: 'avatar', profilbild: 'avatar',
      'profile-picture': 'avatar', 'setup-avatar': 'avatar',
      banner: 'banner', edit: 'edit', bearbeiten: 'edit',
      'profil-bearbeiten': 'edit', bio: 'bio', links: 'links' };
    return map[v] || null;
  }
  function parseSetupLink() {
    try {
      var qs = new URLSearchParams(location.search);
      return setupTarget(location.hash) ||
        setupTarget(qs.get('section')) || setupTarget(qs.get('setup'));
    } catch (e) { return setupTarget(location.hash); }
  }
  function cleanSetupUrl() {
    try {
      var qs = new URLSearchParams(location.search);
      if (setupTarget(qs.get('section')) ||
          sectionTarget(qs.get('section'))) qs.delete('section');
      qs.delete('setup');
      history.replaceState(history.state, '', location.pathname + '?' +
        qs.toString());
    } catch (e) {}
  }
  pendingSetup = parseSetupLink();
  if (!pendingSetup) {
    try {
      var qs0 = new URLSearchParams(location.search);
      pendingSection = sectionTarget(location.hash) ||
        sectionTarget(qs0.get('section')) || sectionTarget(qs0.get('setup'));
      pendingErr = errTarget(location.hash) ||
        errTarget(qs0.get('section')) || errTarget(qs0.get('setup'));
    } catch (e) {
      pendingSection = sectionTarget(location.hash);
      pendingErr = errTarget(location.hash);
    }
  }

  /* ---------- Navigation ---------- */
  function navPushViewLayer() {
    navPush('view', null, function () {
      show(navInitialView, { noPush: true });
    }, null);
  }
  function show(view, opts) {
    opts = opts || {};
    if (['profile', 'friends', 'inbox', 'dating'].indexOf(view) < 0) view = 'profile';
    if (navCurrentView === null) {
      navInitialView = view; navCurrentView = view;
    } else if (view !== navCurrentView) {
      navSuspendView(navCurrentView);
      var returningInitial = view === navInitialView;
      navCurrentView = view;
      if (returningInitial) navRemove('view');
      else if (!opts.noPush && !navFind('view')) navPushViewLayer();
      navResumeView(view);
    }
    try { var qs = new URLSearchParams(location.search); qs.set('view', view);
      /* 1811: Hash (z. B. #avatar) nicht wegwerfen, sonst ist der
         Onboarding-Link vor dem Laden/Anmelden verloren.
         71: history.state erhalten (Zurueck-Eintrag der Ebene). */
      history.replaceState(history.state, '', location.pathname + '?' +
        qs.toString() + location.hash); } catch (e) {}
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
    b.addEventListener('click', function () {
      if (b.getAttribute('data-view') !== 'profile' &&
          (pendingSetup || pendingSection)) {
        pendingSetup = null; pendingSection = null;
        pendingErr = false; cleanSetupUrl();
      }
      show(b.getAttribute('data-view'));
    });
  });
  /* 1811: Deep-Link auch, wenn die Profilseite schon offen ist. */
  window.addEventListener('hashchange', function () {
    var t = setupTarget(location.hash);
    var sec = t ? null : sectionTarget(location.hash);
    if (!t && !sec) return;
    pendingSetup = t; pendingSection = sec;
    pendingErr = !t && errTarget(location.hash); /* 140/9455 */
    show('profile');
    if (state.loaded.profile && state.me) {
      if (t) consumePendingSetup();
      else if (openSection(sec)) { pendingSection = null; cleanSetupUrl(); }
    }
  });
  /* Snapshot 32: Tabs auch mit Pfeiltasten/Home/End bedienbar. */
  var tabBar = root.querySelector('.flv-tabs');
  if (tabBar) tabBar.addEventListener('keydown', function (ev) {
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].indexOf(ev.key) < 0) return;
    /* Snapshot 66 (2061): versteckter Dating-Tab ist kein
       Tastatur-Ziel, solange kein Dating-Profil existiert. */
    var tabs = Array.prototype.slice.call(tabBar.querySelectorAll('button'))
      .filter(function (b) { return !b.hidden; });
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

  /* ---------- Snapshot 53 (KI1, 701-710): Profil-Frontend Maximum ----------
     Vertrag (Backend): liefert avatar_url, banner_url,
     profile_links [{label,url}]. Endpunkte (API-Basis /api):
     POST /profile/avatar {data_url}, DELETE /profile/avatar,
     POST /profile/banner {data_url}, DELETE /profile/banner,
     PUT /profile/links {links}. Bilder werden lokal zugeschnitten
     und komprimiert (Avatar max. 512px, Banner max. 1280px,
     WebP wenn moeglich, sonst JPEG) und als data_url gesendet.
     Erfolg wird erst nach Server-Antwort mit der neuen URL gezeigt;
     Fehler heisst ehrlich: nichts gespeichert, alte Anzeige bleibt.
     Weiter echt: PATCH /me/profile, GET /friends,
     (124: Beitraege/Highlights/eigene Videos entfernt)
     Keine Fake-Daten. */
  /* Snapshot 75 (2961-2963): Echo eines fremden/kaputten Kontos ist
     kein Erfolgsbeweis - username in Antwort/profile/user muss,
     wenn vorhanden, der eigene sein (Schreibweise egal, kaputter
     Typ = Widerspruch). Ohne username entscheidet das Fach-Echo. */
  function echoForeignAccount(data, ownAccount) {
    var ownAcc = ownAccount || state.me;
    var own = strVal(ownAcc && ownAcc.username).trim().toLowerCase();
    var ownId = ownAcc && ownAcc.id;
    /* Snapshot 78 (3264): Fremdkonto auch per ID erkennen -
       user_id (oben/profile/wallet) und user.id muessen die
       eigene ID sein, kaputte/fremde ID ist kein Echo-Beweis.
       profile.id/top.id sind keine Nutzer-ID und zaehlen nicht. */
    /* Snapshot 79 (3362): Fremdkonto auch in me/account/owner/
       konto/data-Wrapper und ueber owner_id/account_id/
       user_name/owner_username erkennen - ein fremdes Echo in
       irgendeiner Quelle ist nie ein Erfolgsbeweis. */
    /* Snapshot 80 (3462): auch result/response/payload-Wrapper
       und camelCase-Felder (userId/userName) sind Echo-Quellen -
       ein fremdes Konto darin ist nie ein Erfolgsbeweis. */
    /* Snapshot 82 (3662): auch verschachtelte Container
       (profile.user, user.profile, data.user.profile) sind
       Echo-Quellen - ein fremdes Konto darin ist nie Beweis. */
    /* Snapshot 83 (3762): auch Array-Wrapper (data:[{...}]),
       tiefere Wrapper und handle/login/uid/member_id sind
       Echo-Quellen - fremdes Konto darin ist nie Beweis.
       Listen wie gifts/blocks bleiben aussen vor (fremde
       Absender dort sind echt, kein eigenes Echo). */
    var objs = [], idObjs = [];
    var collect = function (o, depth, isIdObj) {
      if (!o || typeof o !== 'object' || depth > 6 ||
          objs.indexOf(o) >= 0) return;
      if (Array.isArray(o)) {
        o.forEach(function (x) { collect(x, depth + 1, isIdObj); });
        return;
      }
      objs.push(o);
      if (isIdObj) idObjs.push(o);
      /* Snapshot 84 (3862): auch body/content-Wrapper und
         member-Objekt sind Echo-Quellen - fremdes Konto
         darin ist nie ein Erfolgsbeweis. */
      ['data', 'result', 'response', 'payload', 'profile',
       'wallet', 'body', 'content',
       /* Snapshot 85 (3963): envelope/message/record/details/
          info/output/value- und *_data-Wrapper sind ebenso
          Echo-Quellen - fremdes Konto darin ist nie Beweis. */
       'envelope', 'message', 'record', 'details', 'info',
       'output', 'value', 'user_data', 'profile_data',
       'account_data'].forEach(
        function (k) { collect(o[k], depth + 1, false); });
      ['user', 'me', 'account', 'owner', 'konto', 'member',
       'author', 'person', 'identity', 'principal'].forEach(
        function (k) { collect(o[k], depth + 1, true); });
    };
    collect(data, 0, false);
    var idFields = ['user_id', 'owner_id', 'account_id',
      'userId', 'ownerId', 'accountId', 'uid', 'member_id',
      'memberId'];
    var idBad = objs.some(function (o) {
      if (!o || typeof o !== 'object') return false;
      return idFields.some(function (f) {
        /* 111/6555: eigene ID unbekannt (Profil-Fallback ohne
           id) vergiftet gesundes Echo nicht; kaputte ID schon. */
        return f in o && (!validId(o[f]) ||
          (validId(ownId) && intVal(o[f]) !== intVal(ownId)));
      });
    }) || idObjs.some(function (o) {
        return !!(o && typeof o === 'object' && 'id' in o &&
          (!validId(o.id) ||
           (validId(ownId) && intVal(o.id) !== intVal(ownId))));
      });
    if (idBad) return true;
    var nameFields = ['username', 'user_name', 'owner_username',
      'userName', 'ownerUsername', 'account_username', 'handle',
      'user_handle', 'login',
      /* 3862: screen/account/member-Name ist dasselbe Konto. */
      'screen_name', 'account_name', 'member_name',
      'member_username',
      /* 3963: login/owner/account/profile-Name ist dasselbe
         Konto - fremder Wert darin ist kein Erfolgsbeweis. */
      'login_name', 'login_username', 'owner_name',
      'owner_handle', 'account_handle', 'profile_handle',
      'creator_username'];
    return objs.some(
      function (o) {
        if (!o || typeof o !== 'object') return false;
        return nameFields.some(function (f) {
          if (!(f in o)) return false;
          return typeof o[f] !== 'string' ||
            !o[f].trim() ||
            (!!own && o[f].trim().toLowerCase() !== own);
        });
      });
  }
  /* Snapshot 80 (3463): alle Echo-Container einer Antwort
     (oben, profile/user/me/account und data/result/response/
     payload-Wrapper samt Unterobjekten) - Erfolg nur, wenn
     jede vorhandene Quelle denselben eigenen Wert meldet. */
  function echoSources(data) {
    /* Snapshot 81 (3562): owner/konto sind Echo-Quellen wie
       user/me/account - ein widersprechendes Bild-/Links-Echo
       darin ist kein Erfolgsbeweis. */
    /* Snapshot 82 (3662): verschachtelte Container
       (profile.user/user.profile/Wrapper darin) ebenso -
       Widerspruch dort ist kein Erfolgsbeweis. */
    var out = [];
    var collect = function (o, depth) {
      if (!o || typeof o !== 'object' || depth > 6 ||
          out.indexOf(o) >= 0) return;
      /* 3762: Array-Wrapper (data:[{...}]) ebenso. */
      if (Array.isArray(o)) {
        o.forEach(function (x) { collect(x, depth + 1); });
        return;
      }
      out.push(o);
      ['data', 'result', 'response', 'payload', 'profile',
       'user', 'me', 'account', 'owner', 'konto', 'wallet',
       'body', 'content', 'member', /* 3862 */
       'envelope', 'message', 'record', 'details', 'info',
       'output', 'value', 'user_data', 'profile_data',
       'account_data', 'author', 'person', 'identity',
       'principal'] /* 3963 */
        .forEach(function (k) { collect(o[k], depth + 1); });
    };
    collect(data, 0);
    return out;
  }
  /* Snapshot 83 (3766): Erfolg nur ohne Widerspruch - ein
     ausdrueckliches Aus (false/0/'false') zu einem der Felder
     in irgendeiner Echo-Quelle schlaegt ein ok:true oben. */
  function echoNoContradiction(data, fields) {
    /* Snapshot 84 (3866): auch success:false, error:true,
       'failed'/'disabled' und -1 widersprechen einem ok:true
       oben - dann ist es kein Erfolgsbeweis. */
    var all = (fields || []).concat(['success', 'succeeded',
      'completed', 'done', 'applied']);
    return !echoSources(data).some(function (o) {
      if (o.error === true ||
          (typeof o.error === 'string' && o.error.trim())) {
        return true;
      }
      /* Snapshot 85 (3966): status/state/result 'failed' u. a.,
         error_code und errors-Liste widersprechen einem
         ok:true oben - dann ist es kein Erfolgsbeweis. */
      if (['status', 'state', 'result', 'outcome'].some(
            function (f) {
              return typeof o[f] === 'string' &&
                /^(failed|failure|error|denied|rejected|disabled|cancelled|canceled)$/i
                  .test(o[f].trim());
            }) ||
          (o.error_code !== undefined && o.error_code !== null &&
           o.error_code !== 0 && o.error_code !== '0' &&
           o.error_code !== '') ||
          (Array.isArray(o.errors) && o.errors.length > 0)) {
        return true;
      }
      return all.some(function (f) {
        if (!(f in o)) return false;
        var v = o[f];
        return v === false || v === 0 || v === -1 ||
          (typeof v === 'string' &&
           /^(false|0|-1|no|nein|off|failed|failure|error|disabled|denied|rejected)$/i
             .test(v.trim()));
      });
    });
  }
  /* Snapshot 87 (4156-4158): Erfolg nur mit ok:true-Echo ohne
     Fremdkonto/Widerspruch - eine leere/kaputte Antwort ist
     kein Erfolg (Dating/Follow/Block/Meldung/Unmatch). */
  function echoOk(data) {
    return !!data && data.ok === true && !echoForeignAccount(data) &&
      echoNoContradiction(data, ['ok']);
  }
  /* Snapshot 100 (5451/5453/5458): reine Lese-Antworten
     (Profil/Wallet/Shop/Abos) sind gesund, wenn api()
     aufgeloest hat (HTTP ok, kein ok:false/Widerspruch oben)
     und die Form stimmt - ein fehlendes ok oder ok:1 ist
     kein Ladefehler und darf keine '-'/'konnte nicht
     geladen'-Anzeige erzeugen. Fremdkonto/Widerspruch in
     irgendeiner Quelle bleibt ein Fehler. Mutationen
     brauchen weiter das strenge echoOk/ok:true-Echo. */
  function readOk(data, ownAccount) {
    return !!data && typeof data === 'object' &&
      !Array.isArray(data) && data.ok !== false &&
      !echoForeignAccount(data, ownAccount) &&
      echoNoContradiction(data, ['ok']);
  }
  /* Snapshot 78 (3261): Stadt/Entfernung nur bei ausdruecklichem
     Opt-in und ohne Widerspruch - ein ausdrueckliches Aus
     (false/0/'false'/'0') in einer Quelle schlaegt ein altes
     An in der anderen (privat gewinnt, nie umgekehrt). */
  function optInFlag(sources, field) {
    var on = false;
    var off = (sources || []).some(function (o) {
      if (!o || typeof o !== 'object' || !(field in o)) return false;
      var v = o[field];
      if (v === true || v === 1) { on = true; return false; }
      return v === false || v === 0 ||
        (typeof v === 'string' &&
         /^(false|0|no|nein|off)$/i.test(v.trim()));
    });
    return on && !off;
  }
  /* Snapshot 79 (3361): Stadt nur als echter Stadtname - nie
     Adresse/Strasse/PLZ/Koordinate/E-Mail. Gilt fuer Profilkopf,
     Editor, Einstellungen und Dating-Karte gleichermassen;
     genaue Daten werden nirgends gezeigt. */
  function safeCityName(v) {
    var t = strVal(v).replace(/\s+/g, ' ').trim();
    /* Snapshot 80 (3461): auch Weg/Platz/Damm/Ufer/Steig-Strassen,
       'Am Markt'-Formen, URL-artige ('evil.de') und Symbol-/
       Emoji-Texte sind keine Stadt - nur Buchstaben, Leerzeichen,
       Bindestrich, Apostroph, Punkt (St. Peter) und Klammern
       (Frankfurt (Oder)) bleiben als Stadtname stehen. */
    if (!t || t.length > 60 || /\d/.test(t) ||
        /[@,;\/\\]/.test(t) || /\S\.\S/.test(t) ||
        !/^[\p{L}][\p{L}\s.'’()\-]*$/u.test(t) ||
        /* Snapshot 82 (3663): auch Auf dem/An den/Vor der/
           Unter der/Zum/Zur/Gegenueber sind Adressformen,
           keine Stadt - genaue Daten nie zeigen. */
        /* Snapshot 83 (3763): auch Zwischen/Links/Rechts/
           Oberhalb/Ausserhalb/Mitten/Naehe/Richtung und
           Stadtteil/Ortsteil/Vorort sind keine Stadt. */
        /^(am|an der|an den|an dem|im|in der|bei|hinter|vor dem|vor der|vor den|unter den|unter der|unter dem|auf dem|auf der|auf den|zum|zur|gegenüber|neben dem|neben der|zwischen den|zwischen der|zwischen dem|links vom|links von der|rechts vom|rechts von der|oberhalb|unterhalb|außerhalb|ausserhalb|innerhalb|mitten in|nähe|naehe|richtung|stadtteil|ortsteil|vorort|wohngebiet)\s/i.test(t) ||
        /* Snapshot 84 (3863): Umgebung/Zentrum/Innenstadt/
           Altstadt/Bahnhof sind genaue Lage, Grossraum/Region
           und Platzhalter (Zuhause/Unbekannt) keine Stadt. */
        /^(großraum|grossraum|region|um|altstadt|innenstadt|zentrum|bahnhof)\s/i.test(t) ||
        /\s(umgebung|zentrum|innenstadt|altstadt|bahnhof|city|downtown)$/i.test(t) ||
        /* Snapshot 85 (3964): Bindestrich-Lage (Eisenach-Nord/
           -Zentrum, Altstadt-Eisenach), Verwaltungsformen
           (Stadt/Gemeinde/Landkreis/Kreis) und nahe/in/aus-
           Formen sind keine reine Stadtangabe. */
        /^(altstadt|innenstadt|zentrum|bahnhof|stadt|gemeinde|landkreis|kreis|nahe|in|aus)[\s-]/i.test(t) ||
        /[\s-](nord|süd|sued|ost|west|mitte|zentrum|innenstadt|altstadt|bahnhof|stadt|gemeinde|landkreis|kreis|nähe|naehe|dorf|siedlung|viertel|stadtteil)$/i.test(t) ||
        /^(zuhause|daheim|hier|überall|ueberall|irgendwo|geheim|privat|unbekannt|nicht angegeben|keine angabe)$/i.test(t) ||
        /\s(nord|süd|sued|ost|west|mitte)$/i.test(t) ||
        /\b(str\.|hausnummer|postfach|etage|wohnung|adresse)\b/i.test(t) ||
        /(^|\s)\S*(straße|strasse|chaussee|allee|gasse|weg|platz|damm|ufer|steig|pfad|zeile)(\s|$)/i.test(t)) {
      return '';
    }
    return t;
  }
  function safeImgUrl(v) {
    if (typeof v !== 'string') return null;
    /* 140/9451: Leerzeichen um die gespeicherte URL sind
       kein kaputtes Bild (stand sonst 'einrichten'). */
    v = v.trim();
    if (!v) return null;
    /* Backend darf das Bild als Pfad, https-URL oder data_url liefern. */
    /* Snapshot 62 (1661): GIF ist ein gueltiges Profilbild-Format
       (Backend-Vertrag); Base64 nur mit korrekter Fuellung. */
    if (/^data:image\/(jpeg|png|webp|gif|avif);base64,([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/i.test(v) &&
        v.indexOf(',') < v.length - 1) {
      return v.length <= 3000000 ? v : null;
    }
    /* Snapshot 61 (1561): Backslash/Steuerzeichen wuerden aus
       '/\\fremd.example' im Browser eine fremde Adresse machen;
       https nur mit echtem Host und ohne Zugangsdaten. */
    if (/[\s"'<>\\\u0000-\u001f\u007f]/.test(v)) return null;
    /* 137/9137: bekannter Bildpfad ohne fuehrenden Slash ist
       derselbe eigene Pfad (relativ wuerde er unter /profile/
       falsch landen); alles andere Relative bleibt draussen. */
    if (/^(api\/)?profile\/(avatar|banner)\/[^/?#]+/.test(v)) {
      v = '/' + v;
    }
    if (/^\/(?!\/)/.test(v)) {
      /* Snapshot 62 (1661): '..'/'.' (auch %2e/%2f/%5c-kodiert)
         wuerde der Browser zu einem anderen Pfad normalisieren -
         angezeigt wuerde ein anderes Bild als gespeichert. */
      var seg = v.split(/[?#]/)[0].split('/');
      var badSeg = seg.some(function (x) {
        var d = x.toLowerCase();
        /* Snapshot 84 (3870): '..;' normalisieren manche
           Server wie '..' - anderes Bild als gespeichert. */
        return d === '.' || d === '..' || d.indexOf('..;') === 0 ||
          d.indexOf('%2e') >= 0 ||
          d.indexOf('%2f') >= 0 || d.indexOf('%5c') >= 0;
      });
      return badSeg ? null : v;
    }
    try {
      var iu = new URL(v);
      /* 137/9137: absolute eigene URL auf den Pfad kuerzen -
         sonst greift der Cache-Buster (nur '/'-Pfade) nicht und
         nach dem Wechsel steht das alte Bild aus dem Cache da.
         Zugangsdaten bleiben auch hier draussen. */
      if (typeof location !== 'undefined' && location.origin &&
          iu.origin === location.origin && !iu.username &&
          !iu.password) {
        return safeImgUrl(iu.pathname + iu.search + iu.hash);
      }
      /* Snapshot 70 (2461/2462): https-Bilder nur von oeffentlichen
         Hosts - localhost/IP/.local waere ein lokaler Probe-/
         Tracking-Abruf aus fremden Profil-/Thumbnail-Daten. */
      var iLabels = iu.hostname.toLowerCase().split('.');
      var iHostOk = iLabels.length >= 2 && iLabels.every(function (l) {
        return /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/.test(l);
      }) && /^([a-z]{2,}|xn--[a-z0-9-]+)$/.test(iLabels[iLabels.length - 1]) &&
        !/\.(local|internal|localhost|invalid|test|example|onion|alt|corp|home|lan|intranet|localdomain|arpa)$/
          .test(iu.hostname.toLowerCase()) &&
        /* 3870: Wildcard-DNS/Metadaten-Hosts loesen auf
           lokale Ziele auf - kein Bild-Probe-Abruf. */
        !/(^|\.)(lvh\.me|localtest\.me|vcap\.me|local\.gd|nip\.io|sslip\.io|xip\.io|traefik\.me|localho\.st|localhost\.direct)$/
          .test(iu.hostname.toLowerCase()) &&
        iu.hostname.toLowerCase() !== 'metadata.google.com' &&
        /* Snapshot 85 (3970): Tunnel-Hosts (ngrok/Cloudflare-
           Tunnel/localtunnel/serveo) zeigen auf einen lokalen
           Rechner - kein automatischer Bild-Probe-Abruf aus
           fremden Profil-Daten. Profil-Links bleiben wie im
           Backend (Klick des Nutzers, kein Auto-Abruf). */
        !/(^|\.)(ngrok\.io|ngrok-free\.app|ngrok\.app|trycloudflare\.com|loca\.lt|serveo\.net|localhost\.run)$/
          .test(iu.hostname.toLowerCase()) &&
        !/\.home\.arpa$/.test(iu.hostname.toLowerCase()) &&
        /* 126/8041: Bild-Auto-Abruf von Fake-Flivanto-Host
           (flivanto.de & Co.) ist Tracking/Phishing -
           echt ist nur flivanto.pages.dev. */
        !(iu.hostname.toLowerCase() !== 'flivanto.pages.dev' &&
          iLabels.some(function (l) {
            return l.indexOf('flivanto') >= 0; }));
      /* Snapshot 78 (3270): Fremd-Port ist ein Probe-Abruf. */
      return iu.protocol === 'https:' && iHostOk && !iu.port &&
        !iu.username && !iu.password ? v : null;
    } catch (e) { return null; }
  }
  /* Nach Upload/Entfernen kann die URL gleich bleiben (fester Pfad):
     Cache-Buster nur fuer die eigene Anzeige, damit kein altes Bild
     aus dem Browser-Cache als 'neu' gezeigt wird. */
  var imgBust = 0;
  function bustUrl(url) {
    if (!url || !imgBust || url.indexOf('data:') === 0 ||
        url.indexOf('/') !== 0) return url;
    /* 135: eigener Parameter statt zweitem v= (v=etag bleibt
       die Server-Version); alte Buster raus, Fragment ans Ende. */
    var hash = url.indexOf('#');
    var base = (hash >= 0 ? url.slice(0, hash) : url)
      .replace(/([?&])(flvbust|flvretry)=[^&]*&?/g, '$1')
      .replace(/[?&]$/, '');
    return base + (base.indexOf('?') >= 0 ? '&' : '?') +
      'flvbust=' + imgBust + (hash >= 0 ? url.slice(hash) : '');
  }
  /* Snapshot 57 (1162): Label exakt wie Backend saeubern (Steuer-/
     Bidi-/Zero-Width raus, Whitespace kollabieren, 40 Zeichen), sonst
     meldet das Echo-Vergleichen gespeicherte Links als 'andere'. */
  function cleanLinkLabel(raw, hostname) {
    var v = strVal(raw) /* 1562: Objekt-Label ist kein Label */
      .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g, '')
      .replace(/\s+/g, ' ').trim();
    /* 121/7544: Imitations-Pruefung auf dem VOLLEN Text,
       nicht erst nach 40 Zeichen - sonst rutschte
       'aaaa...(41) Admin' als ehrliches Label durch. */
    var label = Array.from(v).slice(0, 40).join('').trim();
    /* Snapshot 80 (3464): Link-Name darf keinen Admin-/Support-/
       Offiziell-Rang vortaeuschen - Admins sind oeffentlich nie
       erkennbar, fremde Konten duerfen sich nicht so ausgeben.
       Dann steht ehrlich nur die Ziel-Domain da. */
    /* Snapshot 81 (3561): auch Plural/Feminin/Unterstrich-Formen
       (Admins, Administratorin, flivanto_official) sind Imitation -
       \b scheiterte am Unterstrich und an Endungen. */
    /* Snapshot 82 (3661/3664): auch Mod/Mods/Moderation,
       Admin-/Moderatoren-Team, Supporterin, Verified/
       Verifiziert und nur 'Flivanto' taeuschen Rang/Offiziell
       vor; Homoglyphen (kyrillisches a, Vollbreite) ebenso -
       geprueft wird eine normalisierte Kopie, angezeigt
       bleibt sonst das echte Label ('Modellbau' bleibt). */
    var checkLabel = v.normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[аА]/g, 'a').replace(/[еЕ]/g, 'e')
      .replace(/[оО]/g, 'o').replace(/[рР]/g, 'p')
      .replace(/[сС]/g, 'c').replace(/[хХ]/g, 'x')
      .replace(/[уУ]/g, 'y').replace(/[іІ]/g, 'i')
      .replace(/ı/g, 'i')
      /* Snapshot 83 (3761): griechische/kleine kyrillische
         Homoglyphen (Αdmin, mοderator, suppοrt) ebenso. */
      .replace(/[Αα]/g, 'a').replace(/[Εε]/g, 'e')
      .replace(/[Ιι]/g, 'i').replace(/[Κκ]/g, 'k')
      .replace(/[Μμ]/g, 'm').replace(/[Οο]/g, 'o')
      .replace(/[Ρρ]/g, 'p').replace(/[Ττ]/g, 't')
      .replace(/[Χχ]/g, 'x').replace(/[Υυ]/g, 'y')
      .replace(/[Ζζ]/g, 'z').replace(/[Вв]/g, 'b')
      .replace(/[Кк]/g, 'k').replace(/[Мм]/g, 'm')
      .replace(/[Нн]/g, 'h').replace(/[Тт]/g, 't')
      .replace(/[Ѕѕ]/g, 's').replace(/[Јј]/g, 'j');
    /* 3761: auch Staff, FlivantoOfficial/OfficialFlivanto
       und 'Flivanto✓' taeuschen Offiziell vor ('Flivanto
       Fan'/'Mein Team' bleiben ehrliche Labels). */
    /* Snapshot 84 (3861): Leet-Schreibweise (Adm1n, Supp0rt,
       M0derator, 4dmin) ist dieselbe Imitation - geprueft
       wird die zurueckgelesene Form, 'Modellbau' bleibt. */
    checkLabel = checkLabel.replace(/1/g, 'i').replace(/0/g, 'o')
      .replace(/4/g, 'a').replace(/3/g, 'e').replace(/5/g, 's')
      .replace(/7/g, 't').replace(/@/g, 'a');
    var compactLabel = checkLabel.toLowerCase()
      .replace(/[^a-zäöüß0-9]/g, '');
    /* 123/7741+7750: Fake-Domain als Label (auch
       'flivanto . de', 'flivanto[.]de', Unicode-Punkt)
       taeuscht die echte Adresse vor, wenn das Ziel
       eine andere ist; echtes Label zur echten
       Adresse bleibt. */
    var domainLabel = v.toLowerCase()
      .replace(/[\u3002\uff0e\u2024]/g, '.')
      .replace(/\[\s*(\.|dot)\s*\]|\(\s*(\.|dot)\s*\)/g, '.')
      .replace(/\s+(dot|punkt)\s+/g, '.') /* 124/7841 + 126/8041 punkt */
      .replace(/\s*\.\s*/g, '.');
    var fakeDomainLabel =
      /(^|[^a-z0-9-])(www\.)?flivanto[.-][a-z]{2,}/.test(domainLabel) &&
      domainLabel.trim() !== String(hostname || '').toLowerCase();
    if (/(^|[^a-zäöüß])(admins?|administrator(in|en)?|super[\s_-]*admins?|haupt[\s_-]*admins?|moderator(in|en)?|moderation|mods?|support(er(in|en)?)?|staff|offiziell(e|er|es|em|en)?|officials?|verified|verifiziert(e|er|es|em|en)?)([^a-zäöüß]|$)/i.test(checkLabel) ||
        /(admin|moderator(en)?|support|moderation)[\s_-]*team/i.test(checkLabel) ||
        /* 3861: Kundenservice/-dienst, Service-/Hilfe-/
           Safety-Team und Flivanto Service/Crew/System
           taeuschen Betreiber vor ('Mein Service' bleibt). */
        /(^|[^a-zäöüß])(kundenservice|kundendienst)([^a-zäöüß]|$)/i.test(checkLabel) ||
        /(service|hilfe|safety|community)[\s_-]*team/i.test(checkLabel) ||
        /trust[\s_-]*(and|&)[\s_-]*safety/i.test(checkLabel) ||
        /flivanto[\s_-]*team|team[\s_-]*flivanto/i.test(checkLabel) ||
        /(official|offiziell|staff|support|admin|moderator|team|hilfe|bot|service|crew|system|kundenservice)flivanto|flivanto(official|offiziell|staff|support|admin|moderator|team|hilfe|bot|service|crew|system|kundenservice)/.test(compactLabel) ||
        /* 5160: Komposita (Kundensupport, Adminbereich,
           Supportbereich, Moderationsbereich) und
           'Flivanto Account/Profil/App' taeuschen Betreiber
           vor - 'Flivanto Fan'/'Mein Team' bleiben ehrlich. */
        /(kundensupport|adminbereich|supportbereich|moderationsbereich|moderatorbereich)/.test(compactLabel) ||
        /flivanto(account|profil|profile|app|konto|seite|page|kanal|channel)/.test(compactLabel) ||
        /(account|profil|profile|konto)(von)?flivanto/.test(compactLabel) ||
        /* Snapshot 85 (3962): Customer Service, Help-/Service-
           Desk, Betreiber, Sysadmin, Hilfe-/Supportzentrum und
           Flivanto Help taeuschen Betreiber vor ('Mein Service',
           'Hilfe', 'Safety' allein bleiben ehrliche Labels). */
        /(^|[^a-zäöüß])(customer[\s_-]*service|help[\s_-]*desk|service[\s_-]*desk|betreiber(in)?|sysadmins?|systemadmins?|hilfezentrum|supportzentrum|kundencenter|kundenzentrum)([^a-zäöüß]|$)/i.test(checkLabel) ||
        /flivanto[\s_-]*(help|hilfe|betreiber)|(help|hilfe|betreiber)[\s_-]*flivanto/i.test(checkLabel) ||
        /* Snapshot 86 (4049): getrennte Schreibweise
           (A.d.m.i.n, A d m i n, S u p p o r t) ist dieselbe
           Imitation - kompakt exakt geprueft, 'Modellbau'
           und 'Mein Team' bleiben ehrliche Labels. */
        ['admin', 'admins', 'administrator', 'administratorin',
         'superadmin', 'hauptadmin', 'moderator', 'moderatoren',
         'moderation', 'support', 'supporter', 'supporterin',
         'staff', 'official', 'officials', 'offiziell',
         'verified', 'verifiziert', 'adminteam', 'supportteam',
         'moderatorteam', 'flivanto'].indexOf(compactLabel) >= 0 ||
        /* 119/7345: Owner/Inhaber/Gruender/Chef/CEO taeuschen
           Betreiber vor (Admin versteckt, kein Badge) und ein
           reines Schild-/Kronen-/Haken-Zeichen ist ein Badge,
           kein Name. 'Chefkoch'/'Ownerin des Herzens' mit
           weiterem Text bleibt ehrliches Label. */
        /(^|[^a-zäöüß])(owner|inhaber(in)?|gruender(in)?|gründer(in)?|founder|ceo|chef|boss)([^a-zäöüß]|$)/i.test(checkLabel) ||
        /* 121/7544: Schild/Krone/Haken als Namens-Praefix
           ist ein Badge ('🛡️ Max'), kein Name - Admin
           versteckt, kein Badge. 'Chefkoch' bleibt ehrlich. */
        /^(🛡️|🛡|👑|✔️|☑️|✅|🔰)/.test(v) ||
        /flivanto(chef|owner|inhaber|gruender|founder)|(chef|owner|inhaber|gruender|founder)flivanto/.test(compactLabel) ||
        /* 122/7645: AdminMax/MaxAdmin/ModeratorMax ist
           dieselbe Imitation ohne Trenner ('Chefkoch'
           bleibt ehrlich, chef steht hier nicht). */
        /^(superadmin|hauptadmin|sysadmin|admin|moderator)/.test(compactLabel) ||
        /(superadmin|hauptadmin|sysadmin|admin|moderator)$/.test(compactLabel) ||
        /* 123/7745: SupportMax/MaxSupport/OfficialMax
           und Badge-Zeichen am Namensende ('Max \u{1F451}')
           sind dieselbe Imitation wie am Anfang;
           'Chefkoch'/'Staffel' bleiben ehrlich. */
        /^(support|supporter|official|verified|owner|inhaber|founder)/.test(compactLabel) ||
        /(support|supporter|staff|official|verified|owner|inhaber|founder)$/.test(compactLabel) ||
        /(^|[^a-zäöüß])staff[A-ZÄÖÜ]/.test(checkLabel) ||
        fakeDomainLabel ||
        /(🛡️|🛡|👑|✔️|☑️|✅|🔰|⭐|🌟)/.test(v) || /* 124/7841 + 126/8041 Premium-Stern ist Badge */
        /^(🛡️|🛡|👑|✔️|☑️|✅|🔰)+$/.test(v.replace(/\s/g, ''))) {
      label = '';
    }
    return label || String(hostname || '').replace(/^www\./, '').slice(0, 40);
  }
  function safeProfileLink(v, maxLen) {
    /* Snapshot 62 (1662): Anzeige darf laenger sein als die Eingabe -
       die normalisierte href (Punycode/%-Kodierung) kann die 300
       Eingabezeichen ueberschreiten und waere sonst nach dem
       Speichern unsichtbar. Eingabe bleibt bei 300 (Editor). */
    /* Snapshot 79 (3364): Leerzeichen/Steuerzeichen im Link und
       Port 0 lehnt das Backend ab - Vorschau darf kein ✓ fuer
       eine Liste zeigen, die beim Speichern komplett scheitert. */
    /* Snapshot 80 (3464): %-kodierte Steuerzeichen und Port mit
       fuehrender Null (:0443) lehnt das Backend ab - die
       Vorschau darf dafuer kein ✓ zeigen. */
    var portM = typeof v === 'string'
      ? v.trim().match(/^https:\/\/[^/?#]*:(\d+)(?:[/?#]|$)/i) : null;
    /* Snapshot 83 (3764): Backslash wuerde der Browser zu '/'
       normalisieren (anderer Pfad als eingegeben/gespeichert)
       - Vorschau darf dafuer kein ✓ zeigen. */
    if (typeof v !== 'string' || v.trim().length > (maxLen || 300) ||
        /\\/.test(v) || /\s/.test(v.trim()) ||
        /%(0[0-9a-f]|1[0-9a-f]|7f)/i.test(v) ||
        (portM && portM[1].length > 1 && portM[1][0] === '0') ||
        /[\u0000-\u001f\u007f]/.test(v)) return null;
    try {
      var u = new URL(v.trim());
      var host = u.hostname.toLowerCase();
      /* Snapshot 57 (1163): keine IP-/lokalen Hosts als Profil-Link
         (https://127.0.0.1, .local/.internal/.localhost) - nur echte
         oeffentliche https-Adressen wie im Backend-Vertrag. */
      /* Snapshot 58 (1263): Punkt am Ende / leere Labels / numerische
         TLD umgingen die IP-/Lokal-Pruefung (127.0.0.1., foo.local.).
         Nur echte Hostnamen: Labels alphanumerisch mit Bindestrich,
         TLD mit Buchstaben. */
      var labels = host.split('.');
      /* 124/7841: Homoglyphen-Host ist Flivanto-Imitation. */
      var hostRaw = v.trim().replace(/^https:\/\//i, '')
        .split(/[/?#]/)[0].toLowerCase()
        .replace(/[аАα]/g, 'a').replace(/[еЕε]/g, 'e')
        .replace(/[оОο]/g, 'o').replace(/[іІι]/g, 'i')
        .replace(/[сС]/g, 'c').replace(/[хХχ]/g, 'x');
      var hostOk = labels.length >= 2 && labels.every(function (l) {
        return /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/.test(l);
      }) && /^([a-z]{2,}|xn--[a-z0-9-]+)$/.test(labels[labels.length - 1]);
      if (u.protocol !== 'https:' || u.username || u.password ||
          u.port === '0' || !hostOk ||
          /* Snapshot 69 (2363): .example/.home.arpa lehnt das
             Backend ab - Vorschau darf kein ✓ zeigen, das beim
             Speichern die ganze Liste scheitern laesst. */
          /\.(local|internal|localhost|invalid|test|example|onion|alt|corp|home|lan|intranet|localdomain|arpa)$/.test(host) ||
          /* Snapshot 84 (3864): Wildcard-DNS/Metadaten-Hosts
             (lvh.me, nip.io, metadata.google.com u. a.) lehnt
             das Backend ab - Vorschau darf kein ✓ zeigen. */
          /(^|\.)(lvh\.me|localtest\.me|vcap\.me|local\.gd|nip\.io|sslip\.io|xip\.io|traefik\.me|localho\.st|localhost\.direct)$/.test(host) ||
          host === 'metadata.google.com' ||
          host === 'home.arpa' || /\.home\.arpa$/.test(host) ||
          /* Snapshot 87 (4154): Kurzlinks verstecken das echte
             Ziel (Moderation umgangen) und Flivanto-Imitation
             als Subdomain/Label ist Phishing - beides kein
             Profil-Link, Vorschau/Anzeige/Speichern gleich. */
          /(^|\.)(bit\.ly|tinyurl\.com|t\.co|goo\.gl|ow\.ly|is\.gd|v\.gd|rb\.gy|cutt\.ly|shorturl\.at|rebrand\.ly|bl\.ink|short\.io|s\.id|lnkd\.in|buff\.ly|tiny\.cc|adf\.ly|ouo\.io|sh\.st|t\.ly|qr\.ae|short\.gy|clck\.ru|vk\.cc|u\.to)$/.test(host) || /* 106/6058 mehr Kurzlinks */
          /* 106/6058: Flivanto hat KEINE eigene Domain - echt
             ist nur flivanto.pages.dev. flivanto.de/.com/.app
             gehoeren Flivanto nicht (nicht gekauft) und jede
             andere Domain mit 'flivanto' im Label ist eine
             Imitation/Phishing, kein Profil-Link. */
          (host !== 'flivanto.pages.dev' &&
           (labels.some(function (l) {
             return l.indexOf('flivanto') >= 0;
           }) || hostRaw.indexOf('flivanto') >= 0)) ||
          /* 106/6057/6059: direkter Programm-Download als
             Profil-Link (APK/EXE/...) ist Spam/Malware-Weg -
             die echte App gibt es nur auf flivanto.pages.dev. */
          (host !== 'flivanto.pages.dev' &&
           /(\.|%2e)(apk|exe|msi|dmg|pkg|bat|cmd|scr|jar|ps1|sh|deb|rpm|appimage|zip|rar|7z|iso|img|com|pif|vbs|js|wsf|hta)(\/|$)/i
             .test(u.pathname)) || /* 126/8041 .apk/ und %2eapk */
          /* 112 (6656): Video-Plattform-Bereich komplett
             entfernt - solche Links sind kein Profil-Link
             mehr (Anzeige/Vorschau/Speichern gleich). */
          labels.some(function (l) {
            return l === ['you', 'tube'].join('') ||
              l === ['you', 'tubekids'].join('');
          }) ||
          host === ['you', 'tu', '.be'].join('')) return null;
      /* Snapshot 70 (2463): normalisierte href (Punycode/%-Kodierung)
         darf die Eingabe-Grenze nicht sprengen - das Backend lehnt
         >300 Zeichen ab, die Vorschau zeigte sonst ✓ fuer eine
         Liste, die beim Speichern komplett scheitert. Anzeige
         (maxLen 1000) bleibt laenger erlaubt. */
      return u.href.length <= (maxLen || 300) ? u.href : null;
    } catch (e) { return null; }
  }
  /* Snapshot 65 (1963): 'tiktok.com/@name' oder 'www.example.de'
     wird zu https:// ergaenzt statt abgelehnt - gespeichert wird
     weiter nur die gepruefte https-Adresse (safeProfileLink). */
  function normalizeLinkInput(v) {
    var t = String(v == null ? '' : v).trim();
    /* Snapshot 68 (2263): 'example.de:8443/x' ist Host:Port, kein
       Schema - https ergaenzen statt faelschlich ablehnen. */
    /* Snapshot 69 (2363): IDN-Domain ohne https (münchen.de)
       geht auch - safeProfileLink prueft die Punycode-Form. */
    /* Snapshot 70 (2463): protokoll-relativ eingefuegt
       ('//tiktok.com/@name') wird https statt Ablehnung. */
    if (/^\/\/[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+/iu.test(t)) {
      return 'https:' + t;
    }
    if (/^[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+:\d+(\/|\?|#|$)/iu.test(t)) {
      return 'https://' + t;
    }
    if (/^[a-z][a-z0-9+.-]*:/i.test(t) || /\s/.test(t)) return t;
    if (/^(www\.)?[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+(\/|\?|#|$)/iu.test(t)) {
      return 'https://' + t;
    }
    return t;
  }
  function profileLinks(pv, me) {
    /* Snapshot 60 (1469): erste echte Liste gewinnt - ein kaputter
       Nicht-Array-Wert darf gueltige Links aus der anderen Quelle
       nicht verdecken. Leere Liste bleibt autoritativ (keine Links). */
    var raw = [pv && pv.profile_links, pv && pv.links,
      me && me.profile_links, me && me.links]
      .filter(Array.isArray)[0] || [];
    var seen = Object.create(null), out = []; /* 122/7648 */
    raw.forEach(function (l) {
      if (out.length >= 5) return;
      /* Snapshot 62 (1662): erste echte Zeichenkette gewinnt - ein
         Objekt in url/label darf href/title nicht verdecken. */
      /* 111/6556: url!=href ist Widerspruch, kein Link. */
      /* 126/8041: url/href gleich nach Normalisierung
         (example.de vs example.de/) ist derselbe Link,
         echt verschieden bleibt Widerspruch = kein Link. */
      var urlRaw = typeof l === 'string' ? l
        : l && typeof l === 'object'
          ? (typeof l.url === 'string' && l.url.trim() &&
             typeof l.href === 'string' && l.href.trim()
             ? (safeProfileLink(l.url, 1000) &&
                safeProfileLink(l.url, 1000) ===
                  safeProfileLink(l.href, 1000) ? l.url : null)
             : typeof l.url === 'string' && l.url.trim() ? l.url : l.href) : null;
      var url = safeProfileLink(urlRaw, 1000);
      if (!url || seen[url]) return;
      seen[url] = true;
      /* 126/8041: label!=title ist Widerspruch - dann
         ehrlich nur die Ziel-Domain, kein erster gewinnt. */
      var labelRaw = l && typeof l === 'object'
        ? (typeof l.label === 'string' && l.label.trim() &&
           typeof l.title === 'string' && l.title.trim() &&
           l.label.trim() !== l.title.trim() ? ''
           : typeof l.label === 'string' && l.label.trim() ? l.label : l.title) : '';
      var label = cleanLinkLabel(labelRaw, new URL(url).hostname);
      out.push({ label: label, url: url });
    });
    return out;
  }
  /* 112 (6656): Profil-Links oeffnen extern in neuem Tab;
     Video-Plattform-Links laesst safeProfileLink gar nicht
     erst zu (Bereich entfernt). */
  function profileLinkAttrs(url) {
    return ' target="_blank"';
  }
  /* Snapshot 54 (862): Bio nur als echter, getrimmter Text - Leerzeichen
     sind keine Bio, Zeilenumbrueche bleiben (CSS pre-wrap). */
  function bioText(me, pv) {
    var v = (me && typeof me.bio === 'string' && me.bio.trim()) ? me.bio
      : (pv && typeof pv.bio === 'string' ? pv.bio : '');
    return v.replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  }
  function bannerUrl(pv, me) {
    /* 141/9552: wie avatarUrl2 - Aus in pv schlaegt /me. */
    if (pv && typeof pv === 'object' && 'banner_url' in pv &&
        (pv.banner_url === null ||
         (typeof pv.banner_url === 'string' &&
          !pv.banner_url.trim()))) return null;
    return bannerUrlOf(pv) || bannerUrlOf(me) || null;
  }
  /* Profil-Stärke nur aus echten Feldern (Banner/Links liefert das
     Backend laut Vertrag). Stadt zählt nicht (privat ist ein Recht,
     kein Mangel). */
  function profileStrength(me, pv, interestList, links) {
    var items = [
      ['Anzeigename', !!(strVal(me.display_name).trim() ||
        strVal(pv && pv.display_name).trim())], /* 141/9551 */
      ['Profilbild', !!avatarUrl2(pv, me)], /* 141/9552 */
      ['Bio', !!bioText(me, pv)],
      ['Interessen', interestList.length > 0]
    ];
    items.push(['Banner', !!bannerUrl(pv, me)]);
    items.push(['Links', links.length > 0]);
    var done = items.filter(function (i) { return i[1]; }).length;
    return { pct: Math.round(done * 100 / items.length),
      missing: items.filter(function (i) { return !i[1]; })
        .map(function (i) { return i[0]; }) };
  }

  /* Snapshot 57 (1169): Spiele-Statistiken NUR fuer Mensch aergere
     Dich nicht / Vier gewinnt / Tic-Tac-Toe und nur aus echten
     Server-Zahlen (/me/stats: game_stats|games). Andere Spiele und
     kaputte/fehlende Werte werden nie gezeigt, nichts erfunden;
     ohne echte Daten bleibt die Karte weg.
     Snapshot 61 (KI10, 1594): alle genau 7 Spiele (Kniffel,
     Mau-Mau, Domino, Memory dazu), sonst fehlt ihre Statistik. */
  var GAME_STATS = [
    ['ludo', '🎲 Mensch ärgere Dich nicht'],
    ['vier-gewinnt', '🔴 Vier gewinnt'],
    ['tic-tac-toe', '❌ Tic-Tac-Toe'],
    ['kniffel', '🎲🎲🎲🎲🎲 Kniffel'],
    ['mau-mau', '🃏 Mau-Mau'],
    ['domino', '🀄 Domino'],
    ['memory', '🧠 Memory'],
    ['quiz', '❓ Quiz']
  ];
  function gameStatsHtml(st) {
    var raw = st && (st.game_stats || st.games);
    var byType = {};
    if (Array.isArray(raw)) raw.forEach(function (g) {
      if (g && typeof g === 'object') {
        var t = String(g.type || g.game || g.id || '').toLowerCase();
        if (t === 'tictactoe' || t === 'tic_tac_toe') t = 'tic-tac-toe';
        if (t === 'mensch' || t === 'mensch-aergere-dich-nicht') t = 'ludo';
        if (t === 'connect4' || t === 'connect-four') t = 'vier-gewinnt';
        if (t === 'maumau' || t === 'mau_mau') t = 'mau-mau';
        if (!byType[t]) byType[t] = g;
      }
    });
    else if (raw && typeof raw === 'object') byType = raw;
    var rows = [];
    GAME_STATS.forEach(function (def) {
      var g = byType[def[0]] ||
        (def[0] === 'tic-tac-toe' ? (byType.tictactoe || byType.tic_tac_toe) : null);
      if (!g || typeof g !== 'object') return;
      var parts = [], seenLabel = {};
      [['played', 'Spiele'], ['games', 'Spiele'], ['wins', 'Siege'],
       ['losses', 'Niederlagen'], ['draws', 'Unentschieden']]
        .forEach(function (f) {
          /* Snapshot 62 (1663): Statistiken nur ganze Zahlen -
             1.5/'1e3' ist keine echte Spielezahl. */
          var n = intVal(g[f[0]]);
          if (n != null && n >= 0 && !seenLabel[f[1]]) {
            seenLabel[f[1]] = true;
            parts.push(f[1] + ': ' + n.toLocaleString('de-DE'));
          }
        });
      if (parts.length) rows.push(kvRow(def[1], parts.join(' · ')));
    });
    return rows.length
      ? '<div class="flv-card" id="flv-game-stats-card"><h2>🎮 Spiele-Statistiken</h2>' +
        rows.join('') + '</div>' : '';
  }

  /* 124/7841: Beitraege/Highlights/eigene Videos komplett
     entfernt (kein Kern) - kein Code, keine UI, kein Deep-Link.
     Kern bleibt Dating/Chat/Live/Spiele/Profil/Wallet/
     Geschenke/Support/Admin/News. */
  /* 105/5951+5954: Beiträge/Sprach-Kommentare sind reine
     Lese-Antworten - gesunde Form ohne ok/ok:1 und in jedem
     Wrapper (data/result/response/payload, Liste auch als
     items/posts) ist kein 'Interner Fehler'. Fremdkonto/
     Widerspruch bleibt Fehler (readOk), Mutationen streng. */
  function readList(r, fields) {
    if (!r || typeof r !== 'object' || Array.isArray(r)) return null;
    /* 107/6152: Liste darf nackt im Wrapper stehen
       ({data:[...]}/{result:[...]}) und fremde Namen IN der
       Liste (Admin-Support) sind
       kein Fremdkonto-Echo - geprueft wird die Antwort ohne
       die Listenfelder, Widerspruch/ok:false bleibt Fehler. */
    var stripLists = function (o, depth) { /* 108/6252 */
      if (!o || typeof o !== 'object' || Array.isArray(o) ||
          depth > 4) return o;
      var out = {};
      Object.keys(o).forEach(function (k) {
        if (fields.indexOf(k) >= 0) return;
        var v = o[k];
        if (Array.isArray(v)) return;
        out[k] = (v && typeof v === 'object' &&
          ['data', 'result', 'response', 'payload'].indexOf(k) >= 0)
          ? stripLists(v, depth + 1) : v;
      });
      return out;
    };
    var clean = stripLists(r, 0);
    if (!readOk(clean)) return null;
    /* 111/6551: zwei verschiedene Listenfelder im selben
       Objekt (videos!=items) sind Widerspruch, nicht erste. */
    var conflict = [r, r.data, r.result, r.response, r.payload]
      .some(function (o) {
        if (!o || typeof o !== 'object' || Array.isArray(o)) {
          return false;
        }
        var sigs = fields.filter(function (f) {
          return Array.isArray(o[f]);
        }).map(function (f) { return JSON.stringify(o[f]); });
        return sigs.some(function (x) { return x !== sigs[0]; });
      });
    if (conflict) return null;
    /* 108/6252: auch doppelt verschachtelt
       ({data:{result:[...]}}/{data:{videos:[...]}}) ist dieselbe
       Liste; Widerspruch/Fremdkonto oben bleibt Fehler. */
    var findList = function (o, depth) {
      if (!o || typeof o !== 'object' || depth > 4) return null;
      if (Array.isArray(o)) return o;
      for (var i = 0; i < fields.length; i++) {
        if (Array.isArray(o[fields[i]])) return o[fields[i]];
      }
      var wraps = [o.data, o.result, o.response, o.payload];
      for (var j = 0; j < wraps.length; j++) {
        var found = findList(wraps[j], depth + 1);
        if (found) return found;
      }
      return null;
    };
    return findList(r, 0);
  }
  /* Bild-Auswahl, Vorschau + Zuschnitt lokal (Canvas), Kompression
     auf max. outW x outH als WebP (Fallback JPEG), Upload als
     data_url. Erst die Server-Antwort entscheidet ueber Erfolg;
     ohne sie bleibt die alte Anzeige stehen (kein Fake-Erfolg,
     keine lokale Ablage als "Profilbild"). */
  var IMG_MAX_BYTES = 15 * 1024 * 1024; /* Handyfotos; komprimiert wird lokal */
  /* Snapshot 64 (1814): HEIC/HEIF darf ausgewaehlt werden - kann der
     Browser es dekodieren (Safari), geht es; sonst ehrlicher Fehler
     statt unsichtbarer Datei im Auswahl-Dialog. */
  var IMG_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif',
    'image/avif', 'image/heic', 'image/heif']; /* 140/9451 AVIF */
  function imagePickerHtml(kind, label, hint, currentUrl, altUrl) {
    var cur = safeImgUrl(currentUrl);
    /* Snapshot 70 (2461/2462): zweite Quelle als Fallback, falls
       die erste gespeicherte URL gerade nicht laedt. */
    var alt = safeImgUrl(altUrl);
    return '<div class="flv-imgpick" id="flv-img-' + kind +
      '" tabindex="-1">' +
      '<label class="flv-label" for="flv-img-file-' + kind + '">' + label +
      '</label><p class="flv-note">' + hint + '</p>' +
      (cur ? '<div class="flv-img-current"><img alt="Aktuelles Bild" decoding="async" fetchpriority="high" referrerpolicy="no-referrer" src="' +
        esc(bustUrl(cur)) + '"' +
        (alt && alt !== cur ? ' data-alt-src="' + esc(bustUrl(alt)) + '"' : '') +
        '><span>Aktuell gespeichert</span></div>' : '') +
      '<input class="flv-input" type="file" id="flv-img-file-' + kind +
      '" accept="image/jpeg,image/png,image/webp,image/gif,' +
      'image/avif,image/heic,image/heif,image/jpg,.heic,.heif,.avif,.jfif,.jpe">' + /* 141/9552 */
      /* 1813: direkt fotografieren (Profilbild: Frontkamera,
         Banner: Rueckkamera); Auswahl aus Galerie bleibt daneben. */
      '<div class="flv-row"><label class="flv-btn alt flv-cam-btn" ' +
      'for="flv-img-cam-' + kind + '">📷 Foto aufnehmen</label></div>' +
      '<input type="file" id="flv-img-cam-' + kind + '" hidden ' +
      'accept="image/*" capture="' +
      (kind === 'avatar' ? 'user' : 'environment') + '">' +
      '<div class="flv-crop" hidden>' +
      '<p class="flv-note"><b>Vorschau</b></p>' +
      '<canvas role="img" aria-label="Vorschau des Zuschnitts"></canvas>' +
      '<label class="flv-label">Zoom <input type="range" data-crop="zoom" ' +
      'min="100" max="300" value="100"></label>' +
      '<label class="flv-label">Links ↔ Rechts <input type="range" ' +
      'data-crop="x" min="-100" max="100" value="0"></label>' +
      '<label class="flv-label">Oben ↕ Unten <input type="range" ' +
      'data-crop="y" min="-100" max="100" value="0"></label>' +
      '<p class="flv-note" data-crop-info></p>' +
      '<p class="flv-note">Bild ziehen zum Verschieben.</p>' +
      '<div class="flv-row"><button type="button" class="flv-btn alt" ' +
      'data-crop-rotate>↻ 90° drehen</button></div>' +
      '<div class="flv-row"><button type="button" class="flv-btn" ' +
      'data-crop-save>Hochladen &amp; speichern</button>' +
      '<button type="button" class="flv-btn alt" data-crop-cancel>' +
      'Verwerfen</button></div></div>' +
      '<p class="flv-note" data-img-status role="status" aria-live="polite"></p></div>';
  }
  /* Canvas -> data_url, WebP bevorzugt, Qualitaet/Groesse so lange
     senken, bis die Datei klein bleibt (Avatar <= ~450 KB,
     Banner <= ~900 KB als data_url-Laenge). */
  function canvasDataUrl(canvas, maxChars, minW155) { /*155/12995*/
    var qualities = [0.85, 0.75, 0.65, 0.55, 0.45];
    var src = canvas;
    for (var round = 0; round < 7; round++) {
      for (var i = 0; i < qualities.length; i++) {
        var url = src.toDataURL('image/webp', qualities[i]);
        if (url.indexOf('data:image/webp') !== 0) {
          url = src.toDataURL('image/jpeg', qualities[i]);
        }
        if (url.length <= maxChars) return url;
        /* 104/5847: zu gross bleibt zu gross - nie oversize senden. */
        if (i === qualities.length - 1 && round === 6) return null;
      }
      var smaller = document.createElement('canvas');
      /* 137/9133: Seitenverhaeltnis halten (Banner wurde am
         64px-Boden sonst gestaucht), nie unter 32px kuerzere Seite. */
      var shrink = Math.max(0.75, 32 / Math.min(src.width, src.height));
      /*155/12995 Mindestbreite halten (Banner-Thumb >=320px,
        sonst verwirft der Server ihn und Listen laden das
        grosse Hauptbild): lieber ehrlich kein Thumb als ein
        zu kleines, das nie benutzt wird. */
      if (minW155 && src.width * shrink < minW155) return null;
      if (shrink >= 1) return null; /* kleiner geht nicht, nie oversize */
      smaller.width = Math.max(1, Math.round(src.width * shrink));
      smaller.height = Math.max(1, Math.round(src.height * shrink));
      var sctx = smaller.getContext('2d');
      if (!sctx) return null;
      sctx.fillStyle = '#07071a';
      sctx.fillRect(0, 0, smaller.width, smaller.height);
      sctx.drawImage(src, 0, 0, smaller.width, smaller.height);
      src = smaller;
    }
    var lastUrl = src.toDataURL('image/jpeg', 0.45);
    return lastUrl.length <= maxChars ? lastUrl : null; /* 104/5847 */
  }
  function bindImagePicker(kind, outW, outH, onUpload) {
    var wrap = $('#flv-img-' + kind);
    if (!wrap) return;
    var file = wrap.querySelector('input[type=file]');
    var cropBox = wrap.querySelector('.flv-crop');
    var canvas = wrap.querySelector('canvas');
    var status = wrap.querySelector('[data-img-status]');
    var saveBtn = wrap.querySelector('[data-crop-save]');
    var cancelBtn = wrap.querySelector('[data-crop-cancel]');
    var img = null, imgW = 0, imgH = 0, objectUrl = null, busy = false, pickSeq = 0;
    var rot = 0; /* 1813: 0/90/180/270 Grad, fuer Fotos ohne EXIF-Drehung */
    var camFile = wrap.querySelector('#flv-img-cam-' + kind);
    canvas.width = outW; canvas.height = outH;
    function draw() {
      if (!img) return;
      var zoom = Number(wrap.querySelector('[data-crop=zoom]').value) / 100;
      var ox = Number(wrap.querySelector('[data-crop=x]').value) / 100;
      var oy = Number(wrap.querySelector('[data-crop=y]').value) / 100;
      var sideways = rot === 90 || rot === 270;
      var effW = sideways ? imgH : imgW, effH = sideways ? imgW : imgH;
      var scale = Math.max(outW / effW, outH / effH) * zoom;
      var w = imgW * scale, h = imgH * scale;
      /* Verschieben in Bildschirm-Richtung, Drehen um die Mitte. */
      var panX = ox * Math.max(0, (effW * scale - outW) / 2);
      var panY = oy * Math.max(0, (effH * scale - outH) / 2);
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = '#07071a'; /* Transparenz wird dunkel, nie schwarz kaputt */
      ctx.fillRect(0, 0, outW, outH);
      ctx.save();
      ctx.translate(outW / 2 + panX, outH / 2 + panY);
      ctx.rotate(rot * Math.PI / 180);
      ctx.drawImage(img, -w / 2, -h / 2, w, h);
      ctx.restore();
    }
    var rotateBtn = wrap.querySelector('[data-crop-rotate]');
    var cropInputs = wrap.querySelectorAll('[data-crop]'); /* 104/5847 */
    if (rotateBtn) rotateBtn.addEventListener('click', function () {
      if (!img || busy) return;
      rot = (rot + 90) % 360; draw();
    });
    /* 1813: Zuschnitt direkt ziehen (Touch/Maus) statt nur Regler. */
    var drag = null;
    canvas.addEventListener('pointerdown', function (ev) {
      if (!img || busy || ev.button > 0 || ev.isPrimary === false) return; /* 142/9623 Rechts-/Mittelklick zieht nicht */
      drag = { x: ev.clientX, y: ev.clientY,
        sx: Number(wrap.querySelector('[data-crop=x]').value),
        sy: Number(wrap.querySelector('[data-crop=y]').value) };
      try { canvas.setPointerCapture(ev.pointerId); } catch (e) {}
      ev.preventDefault();
    });
    canvas.addEventListener('pointermove', function (ev) {
      if (!drag) return;
      var r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var clamp = function (v) { return Math.max(-100, Math.min(100, v)); };
      wrap.querySelector('[data-crop=x]').value = String(Math.round(
        clamp(drag.sx + (ev.clientX - drag.x) / r.width * 200)));
      wrap.querySelector('[data-crop=y]').value = String(Math.round(
        clamp(drag.sy + (ev.clientY - drag.y) / r.height * 200)));
      draw();
    });
    ['pointerup', 'pointercancel'].forEach(function (t) {
      canvas.addEventListener(t, function () { drag = null; });
    });
    wrap.querySelectorAll('[data-crop]').forEach(function (r) {
      r.addEventListener('input', draw);
    });
    function resetSliders() {
      wrap.querySelector('[data-crop=zoom]').value = '100';
      wrap.querySelector('[data-crop=x]').value = '0';
      wrap.querySelector('[data-crop=y]').value = '0';
    }
    function clearPick(msg) {
      pickSeq++; /* 137/9131: Abbrechen schlaegt spaetes Dekodieren */
      navRemove('crop:' + kind);
      if (img && img.close) { try { img.close(); } catch (e) {} } /* 104/5847 */
      img = null; rot = 0; cropBox.hidden = true; file.value = '';
      if (camFile) camFile.value = '';
      if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; }
      if (msg) status.textContent = msg;
    }
    /* 137/9131: ungueltige neue Datei loescht keine gueltige
       Vorschau - nur diese Auswahl wird verworfen. */
    function rejectPick(msg) {
      file.value = ''; if (camFile) camFile.value = '';
      status.textContent = msg + (img ? ' Vorschau bleibt.' : '');
    }
    var curImg = wrap.querySelector('.flv-img-current img');
    if (curImg) curImg.addEventListener('error', function () {
      if (retryImg(curImg)) return; /* 5752: Kurzfehler != weg */
      curImg.removeAttribute('data-img-retry');
      /* Snapshot 70 (2461/2462): erst die andere Quelle versuchen,
         bevor 'laedt nicht' behauptet wird. */
      var altSrc = curImg.getAttribute('data-alt-src');
      if (altSrc && curImg.getAttribute('src') !== altSrc &&
          !curImg.getAttribute('data-fallback-tried')) {
        curImg.setAttribute('data-fallback-tried', '1');
        curImg.src = altSrc;
        return;
      }
      flvLogError('Bild', 'Gespeichertes Bild lädt nicht');
      var note = wrap.querySelector('.flv-img-current span');
      if (note) {
        note.innerHTML = '⚠️ Bild lädt gerade nicht. ' +
          '<button type="button" class="flv-btn sm alt" ' +
          'data-img-retry-btn>Erneut versuchen</button>';
        var rbb = note.querySelector('[data-img-retry-btn]');
        if (rbb) rbb.addEventListener('click', function () {
          rbb.disabled = true; imgBust = Date.now(); refresh('profile');
        });
      }
      curImg.remove();
    });
    /* 140/9452 + 142/9622: Cache-404 ohne error-Event -
       auch externe https-URL (safeImgUrl laesst sie zu),
       sonst bleibt kaputtes Icon statt Fallback/Retry. */
    if (curImg && curImg.complete && curImg.naturalWidth === 0 &&
        curImg.getAttribute('src')) {
      curImg.dispatchEvent(new Event('error'));
    }
    function onPick(input) {
      var myPick = ++pickSeq; /* spaetere Auswahl gewinnt, nie die aeltere */
      var f = input.files && input.files[0];
      status.textContent = '';
      if (!f) return;
      /* Snapshot 58 (1261): Manche Android-Galerien liefern keinen
         MIME-Typ - dann entscheidet die Endung + echtes Dekodieren
         unten (Canvas sendet ohnehin nur WebP/JPEG ans Backend). */
      var extOk = /\.(jpe?g|jfif|jpe|png|webp|gif|avif|heic|heif)$/i.test(f.name || '');
      /* 141/9552: manche Android-Galerien melden JPEG/PNG
         als image/jpg, image/pjpeg oder image/x-png -
         dasselbe Bild, Dekodieren prueft echt. */
      var fType = String(f.type || '').toLowerCase()
        .split(';')[0].trim()
        .replace('image/jpg', 'image/jpeg')
        .replace('image/pjpeg', 'image/jpeg')
        .replace('image/x-png', 'image/png')
        .replace('image/heic-sequence', 'image/heic')
        .replace('image/heif-sequence', 'image/heif');
      if (IMG_TYPES.indexOf(fType) < 0 && !(fType === '' && extOk)) {
        rejectPick('⚠️ Nur JPEG, PNG, WebP, GIF, AVIF oder HEIC.');
        return;
      }
      if (!f.size || f.size > IMG_MAX_BYTES) {
        rejectPick(f.size ? '⚠️ Bild zu groß (max. 15 MB).'
          : '⚠️ Bild ist leer.');
        return;
      }
      status.textContent = 'Bild wird geladen …';
      var accept = function (source, w, h) {
        if (myPick !== pickSeq) { /* veraltete Auswahl verwerfen */
          if (source && source.close) { try { source.close(); } catch (e) {} }
          return;
        }
        /* Snapshot 68 (2261/2262): Editor wurde waehrend des
           Dekodierens neu gezeichnet (Refresh) - Auswahl ehrlich
           als verworfen melden statt still auf abgetrenntem DOM. */
        if (!document.contains(wrap)) {
          if (source && source.close) { try { source.close(); } catch (e) {} }
          return toast('Bildauswahl verworfen – bitte erneut wählen.');
        }
        if (w < 100 || h < 100 || w > 12000 || h > 12000) {
          if (source && source.close) { try { source.close(); } catch (e) {} }
          rejectPick('⚠️ Bildmaße unpassend (100–12000 px).');
          return;
        }
        if (img && img !== source && img.close) {
          try { img.close(); } catch (e) {} /* 104/5847 */
        }
        img = source; imgW = w; imgH = h; rot = 0;
        resetSliders();
        wrap.querySelector('[data-crop-info]').textContent =
          w + '×' + h + ' px → max. ' + outW + '×' + outH + ' px.' +
          (f.type === 'image/gif' ? ' GIF als Standbild.' : '');
        cropBox.hidden = false;
        status.textContent = '';
        navPush('crop:' + kind, 'profile', function () {
          if (busy) {
            toast('Bitte kurz warten – Bild speichert.');
            return false;
          }
          clearPick('Verworfen.');
        }, function () {
          return document.contains(cropBox) && !cropBox.hidden;
        });
        draw();
      };
      var failLoad = function () {
        if (myPick !== pickSeq) return;
        if (!document.contains(wrap)) {
          return toast('Bildauswahl verworfen – bitte erneut wählen.');
        }
        rejectPick(/heic|heif/i.test(f.type + ' ' + (f.name || ''))
          ? '⚠️ HEIC hier nicht lesbar – bitte JPEG.'
          : '⚠️ Kein lesbares Bild.');
      };
      /* EXIF-Drehung von Handyfotos beachten, wo der Browser es kann. */
      if (window.createImageBitmap) {
        /* 140/9451: manche Browser werfen bei der Option
           synchron statt Promise-Reject - dann ehrlich
           ohne EXIF-Option erneut, nie 'laedt' haengen. */
        var bmpP;
        try {
          bmpP = createImageBitmap(f,
            { imageOrientation: 'from-image' });
        } catch (e) { bmpP = Promise.reject(e); }
        bmpP.then(function (bmp) {
            accept(bmp, bmp.width, bmp.height);
          }).catch(function () {
            var bmpP2;
            try { bmpP2 = createImageBitmap(f); }
            catch (e) { bmpP2 = Promise.reject(e); }
            bmpP2.then(function (bmp) {
              accept(bmp, bmp.width, bmp.height);
            }).catch(failLoad);
          });
      } else {
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        objectUrl = URL.createObjectURL(f);
        var probe = new Image();
        probe.onload = function () {
          accept(probe, probe.naturalWidth, probe.naturalHeight);
        };
        probe.onerror = failLoad;
        probe.src = objectUrl;
      }
    }
    file.addEventListener('change', function () { onPick(file); });
    if (camFile) camFile.addEventListener('change', function () {
      onPick(camFile);
    });
    cancelBtn.addEventListener('click', function () {
      if (busy) return;
      clearPick('Verworfen.');
    });
    saveBtn.addEventListener('click', function () {
      if (!img || busy) return;
      /* Snapshot 67 (2161): kein stilles Verwerfen, wenn parallel
         ein Bild entfernt/gespeichert wird. */
      if (imgOpBusy) return toast('Bitte kurz warten – Bild speichert.');
      busy = true; imgOpBusy = true;
      saveBtn.disabled = true; cancelBtn.disabled = true; file.disabled = true;
      /* 104/5847: Vorschau darf sich waehrend Upload nicht vom
         Gesendeten entfernen (Zoom/Position-Regler sperren). */
      cropInputs.forEach(function (x) { x.disabled = true; });
      if (camFile) camFile.disabled = true;
      if (rotateBtn) rotateBtn.disabled = true;
      /* 1818: waehrend des Uploads kein Entfernen/Speichern/Abbrechen
         daneben - sonst verwirft der Refresh Eingaben oder zwei
         Bild-Aktionen laufen gegeneinander. */
      var locked = Array.prototype.slice.call(root.querySelectorAll(
        '#flv-avatar-remove,#flv-banner-remove,#flv-f-save,#flv-f-cancel,' +
        '#flv-links-save,#flv-img-' + (kind === 'avatar' ? 'banner' : 'avatar') +
        ' input,#flv-img-' + (kind === 'avatar' ? 'banner' : 'avatar') +
        ' button')).filter(function (x) { return !x.disabled; });
      locked.forEach(function (x) { x.disabled = true; });
      status.textContent = 'Lädt hoch …';
      var dataUrl;
      try {
        dataUrl = canvasDataUrl(canvas,
          kind === 'avatar' ? 390000 : 780000);
        if (!dataUrl || dataUrl.length >
            (kind === 'avatar' ? 390000 : 780000))
          throw new Error('zu gross'); /* 104/5847 */
      } catch (e) {
        busy = false; imgOpBusy = false;
        saveBtn.disabled = false; cancelBtn.disabled = false;
        file.disabled = false;
        if (camFile) camFile.disabled = false;
        if (rotateBtn) rotateBtn.disabled = false;
        cropInputs.forEach(function (x) { x.disabled = false; }); /* 104/5847 */
        locked.forEach(function (x) { x.disabled = false; });
        status.textContent = '⚠️ Bild zu groß zum Speichern.'; /* 104/5847 */
        return;
      }
      var kb = Math.max(1, Math.round(dataUrl.length * 3 / 4 / 1024));
      /* 146: kleines WebP-Thumbnail aus demselben Zuschnitt,
         damit Listen nicht das grosse Bild laden.
         153/12334: Banner-Thumb 480px statt 96px - 96px war
         fuer die ~400px breite Banner-Zeile unbrauchbar und
         wurde nirgends geladen (toter Upload). Server-Kappe
         Thumb <=512px/64KB bleibt eingehalten. */
      var thumbDataUrl = null;
      try {
        var tc = document.createElement('canvas');
        tc.width = kind === 'banner' ? 480 : 96;
        tc.height = Math.max(1, Math.round(tc.width * canvas.height / canvas.width));
        tc.getContext('2d').drawImage(canvas, 0, 0, tc.width, tc.height);
        /*155/12995 Server-Kappe Thumb 64 KB roh = ~87381
          Base64-Zeichen; 86000 nutzt sie aus, statt frueh zu
          schrumpfen. Banner-Thumb nie unter 320px breit,
          Avatar-Thumb nie unter 64px. */
        thumbDataUrl = canvasDataUrl(tc, 86000,
          kind === 'banner' ? 320 : 64);
      } catch (e) { thumbDataUrl = null; }
      onUpload(dataUrl, thumbDataUrl).then(function (msg) {
        status.textContent = msg + ' (' + kb + ' KB hochgeladen)';
      }).catch(function (e) {
        /* 1816: "laut Server gespeichert, laedt nicht" nicht als
           "nicht gespeichert" verfaelschen. */
        status.textContent = '⚠️ ' + e.message +
          (e.savedButBroken ? '' : ' Dein Bild wurde NICHT gespeichert.');
        if (e.savedButBroken) toast('⚠️ ' + e.message);
      }).then(function () {
        busy = false; imgOpBusy = false;
        saveBtn.disabled = false; cancelBtn.disabled = false;
        file.disabled = false;
        if (camFile) camFile.disabled = false;
        if (rotateBtn) rotateBtn.disabled = false;
        cropInputs.forEach(function (x) { x.disabled = false; }); /* 104/5847 */
        locked.forEach(function (x) { x.disabled = false; });
      });
    });
  }
  /* Snapshot 64 (1815): Die Shell (Kopfleiste/Menue) hoert auf
     'flivanto:avatar-updated', bekam aber nie eine Nachricht -
     Kopfleiste zeigte bis zum Neuladen das alte Bild. Nur nach
     geprueftem Server-Echo senden, nie optimistisch. */
  function notifyShellAvatar(url) {
    /* 142/9623: ueberall frisch - Shell (iframe), gleiche
       Seite (Event) und gecachte Freunde/Post/Dating-
       Ansichten neu laden statt altes Bild zeigen. Nur
       nach geprueftem Server-Echo (Aufrufer). */
    state.loaded.friends = false;
    state.loaded.inbox = false;
    state.loaded.dating = false;
    try {
      window.dispatchEvent(new CustomEvent(
        'flivanto:avatar-updated',
        { detail: { avatar_url: url || null } }));
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(
          { type: 'flivanto:avatar-updated', avatar_url: url || null },
          location.origin);
      }
    } catch (e) {}
  }
  /* 1816: Echo-URL muss auch wirklich laden (GET kann 403/404 sein,
     obwohl POST ok meldete) - sonst kein "gespeichert"-Toast. */
  function verifyImageLoads(url, tries) {
    /* 135: bis 2× mit frischem Cache-Buster erneut laden -
       ein Kurzfehler/gecachtes 404 ist kein 'kaputt'. Erst
       dann ehrlich savedButBroken + Retry-Hinweis. */
    tries = tries || 0;
    return new Promise(function (resolve, reject) {
      var im = new Image(), done = false;
      var timer = setTimeout(function () { finish(false); }, 10000);
      function finish(ok) {
        if (done) return; done = true; clearTimeout(timer);
        if (ok) { resolve(url); return; }
        if (tries < 2) {
          setTimeout(function () {
            imgBust = Date.now();
            verifyImageLoads(url, tries + 1).then(resolve, reject);
          }, 700 * (tries + 1));
          return;
        }
        flvLogError('Bild', 'Gespeichertes Bild lädt nicht: ' +
          String(url).split('?')[0]);
        var e = new Error('Gespeichert, lädt aber nicht.');
        e.savedButBroken = true; reject(e);
      }
      im.onload = function () { finish(im.naturalWidth > 0); };
      im.onerror = function () { finish(false); };
      imgBust = Date.now();
      im.src = bustUrl(url);
    });
  }
  /* Vertrag: POST /profile/avatar|banner {data_url}; die Antwort muss
     die neue avatar_url/banner_url liefern, sonst kein Erfolg. */
  function uploadProfileImage(kind, dataUrl, thumbDataUrl) {
    var key = kind === 'avatar' ? 'avatar_url' : 'banner_url';
    /* Snapshot 80 (3463): Gesendet wird nur das lokal per Canvas
       neu kodierte WebP/JPEG - nie die Originaldatei und nie ein
       anderes Format. So koennen EXIF/GPS-Metadaten des Fotos
       gar nicht erst mitgehen; alles andere wird ehrlich
       abgelehnt statt hochgeladen. */
    if (typeof dataUrl !== 'string' ||
        !/^data:image\/(webp|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/
          .test(dataUrl)) {
      return Promise.reject(new Error(
        'Bild konnte nicht sicher vorbereitet werden.'));
    }
    var uploadBody146 = { data_url: dataUrl };
    if (typeof thumbDataUrl === 'string' &&
        /^data:image\/(webp|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/
          .test(thumbDataUrl))
      uploadBody146.thumb_data_url = thumbDataUrl;
    return api('/profile/' + kind, { method: 'POST', timeoutMs: 20000,
      body: uploadBody146 }).catch(function (e) {
        /*155/12996 Netz/Timeout/5xx: der Server kann das Bild
          schon gespeichert haben - ehrlich 'unklar, bitte
          pruefen' statt falsch 'NICHT gespeichert'. Echte
          4xx-Ablehnung (Validierung/Rate/Auth) bleibt klar. */
        if (!e.status || e.status >= 500) {
          var u155 = new Error('Unklar, ob gespeichert – ' +
            'bitte Profil neu laden und prüfen.');
          u155.savedButBroken = true; throw u155;
        }
        throw e;
      }).then(function (data) {
        /* Snapshot 61 (1561): alle Echo-Quellen pruefen - eine
           fremde/kaputte Erstquelle darf das eigene gueltige Echo
           aus profile/user nicht verdecken. */
        /* Snapshot 68 (2261/2262): ALLE vorhandenen Echo-Felder
           muessen dieselbe eigene URL sein - ein widersprechendes
           Zweit-Echo (alt/null/fremd) ist kein Erfolgsbeweis. */
        var echoRaw = [];
        /* Snapshot 74 (2861) + 75 (2962): fremdes/kaputtes
           Konto-Echo ist kein Beweis, auch mit eigener URL. */
        var echoForeign = echoForeignAccount(data);
        echoSources(data).forEach(
          function (o) {
            if (o && typeof o === 'object' && key in o) {
              echoRaw.push(o[key]);
            }
          });
        var echoUrls = echoRaw.map(safeImgUrl).filter(Boolean);
        /* 2861: /api/profile/...?v=etag und /profile/... sind
           dasselbe gespeicherte Bild - kanonisch vergleichen
           statt echten Upload wegen Schreibvariante verwerfen.
           Fremde/abweichende Ziele bleiben Widerspruch. */
        var canonImg = function (u) {
          return u.replace(/^\/api(?=\/profile\/(avatar|banner)\/)/, '')
            .split('#')[0];
        };
        /* Snapshot 86 (4043): success:false/error/status-failed
           widerspricht auch einem passenden URL-Echo. */
        if (echoForeign || !echoNoContradiction(data, ['ok']) ||
            !echoRaw.length ||
            echoUrls.length !== echoRaw.length ||
            echoUrls.some(function (u) {
              return canonImg(u) !== canonImg(echoUrls[0]);
            })) {
          /*155/12996 HTTP 200 ohne eindeutiges Echo: evtl.
            gespeichert - unklar statt 'nicht gespeichert'. */
          var e155 = new Error('Server hat das Bild nicht ' +
            'eindeutig bestätigt – bitte Profil neu laden und prüfen.');
          e155.savedButBroken = true; throw e155;
        }
        /* Snapshot 57 (1161): Echo muss der eigene Server-Pfad zum
           Bildtyp sein (/api/profile/avatar|banner/<name>) - eine
           fremde https-URL mit /profile/avatar/ darin oder ein
           data:-Echo ist kein gespeichertes Bild.
           Snapshot 58 (1261): Der Pfad enthaelt den Benutzernamen
           exakt wie registriert - Grossbuchstaben (MrFlammenfurz)
           duerfen den Erfolg nicht verwerfen; dafuer muss es der
           EIGENE Name sein (fremdes Bild = kein Erfolg), kein '..'. */
        var ownName = strVal(state.me && state.me.username);
        /* Snapshot 62 (1661): Benutzernamen duerfen mit ._- beginnen
           und Buchstaben ausserhalb A-Z enthalten (Registrierungs-
           Regel) - entscheidend ist der exakte eigene Name im Pfad
           (roh oder %-kodiert), nicht ein enges Zeichenraster, das
           einen echten Upload als 'nicht gespeichert' verwirft. */
        var ownPath = new RegExp('^/(api/)?profile/' + kind +
          '/([^/?#]+)\\?v=([0-9a-f]{32})$');
        var url = null, echoEtag = null;
        echoUrls.forEach(function (cand) {
          var m = ownPath.exec(cand);
          if (url || !m || !ownName) return;
          var segName = m[2];
          try { segName = decodeURIComponent(segName); } catch (e) { return; }
          if (segName === ownName) { url = cand; echoEtag = m[3]; }
        });
        /* Ohne bekannten eigenen Namen ist kein Echo beweisbar. */
        if (!url) {
          var e155b = new Error('Server hat keine neue Bild-URL ' +
            'zurückgegeben – bitte Profil neu laden und prüfen.');
          e155b.savedButBroken = true; throw e155b; /*155/12996*/
        }
        /* 76: Etag muss zum hochgeladenen Bild gehoeren (Alt-Echo
           des alten Bilds ist kein Erfolg). */
        if (!window.crypto || !crypto.subtle || !crypto.subtle.digest) {
          /* 137/9134: Echo da, Pruefung hier unmoeglich - nie
             falsch 'nicht gespeichert' behaupten. */
          var noCrypto = new Error(
            'Gespeichert, Prüfung hier nicht möglich.');
          noCrypto.savedButBroken = true; throw noCrypto;
        }
        var b64 = String(dataUrl).split(',')[1] || '';
        return crypto.subtle.digest('SHA-256',
          new TextEncoder().encode(b64)).then(function (buf) {
            var hex = Array.prototype.map.call(new Uint8Array(buf),
              function (x) { return x.toString(16).padStart(2, '0'); }).join('');
            if (hex.slice(0, 32) !== echoEtag) {
              var e155c = new Error('Server hat das neue Bild nicht ' +
                'bestätigt – bitte Profil neu laden und prüfen.');
              e155c.savedButBroken = true; throw e155c; /*155/12996*/
            }
            imgBust = Date.now();
            return verifyImageLoads(url);
          }).then(function () {
            /*155/12999 Auch die Listen-URL (?thumb=1) muss echt
              laden - sonst Erfolg im Profil, Initialen in
              Chat/Listen. Server liefert ohne Thumb ehrlich
              das Hauptbild, also muss diese URL laden. */
            return verifyImageLoads(url +
              (url.indexOf('?') >= 0 ? '&' : '?') + 'thumb=1');
          }).then(function () {
            if (kind === 'avatar') notifyShellAvatar(url);
            return url;
          });
      });
  }
  function removeProfileImage(kind, btn) {
    var label = kind === 'avatar' ? 'Profilbild' : 'Banner';
    if (imgOpBusy) return toast('Bitte kurz warten – Bild speichert.');
    if (!confirm(label + ' wirklich entfernen?')) return;
    imgOpBusy = true;
    btn.disabled = true;
    /* Snapshot 66 (2062): Speichern/Links parallel zum Entfernen
       sperren, sonst laufen Refresh und PATCH gegeneinander. */
    /* Snapshot 67 (2162): auch Bild-Auswahl/Zuschnitt sperren -
       sonst geht eine parallel gewaehlte Datei beim Refresh nach
       dem Entfernen still verloren. */
    var rmLocked = Array.prototype.slice.call(root.querySelectorAll(
      '#flv-f-save,#flv-f-cancel,#flv-links-save,#flv-link-add,' +
      '#flv-img-avatar input,#flv-img-avatar button,' +
      '#flv-img-banner input,#flv-img-banner button,' +
      (kind === 'avatar' ? '#flv-banner-remove' : '#flv-avatar-remove')))
      .filter(function (x) { return !x.disabled; });
    rmLocked.forEach(function (x) { x.disabled = true; });
    api('/profile/' + kind, { method: 'DELETE', timeoutMs: 8000 })
      .then(function (data) {
        var imgKey = kind === 'avatar' ? 'avatar_url' : 'banner_url';
        /* Snapshot 56 (1071/1072): ohne Echo-Feld kein Erfolgs-Toast. */
        /* Snapshot 64 (1817): ALLE vorhandenen Echo-Felder pruefen -
           data.avatar_url=null bei gleichzeitig altem
           profile.avatar_url ist kein Entfernt-Beweis. */
        var echoes = [];
        /* Snapshot 74 (2862) + 75 (2962): fremdes/kaputtes
           Konto-Echo beweist kein Entfernen des eigenen Bilds. */
        var rmForeign = echoForeignAccount(data);
        echoSources(data).forEach(
          function (o) {
            if (o && typeof o === 'object' && imgKey in o) {
              echoes.push(o[imgKey]);
            }
          });
        if (rmForeign || !echoNoContradiction(data, ['ok']) ||
            !echoes.length) {
          throw new Error('Server hat das Entfernen nicht bestätigt.');
        }
        if (echoes.some(function (v) { return v !== null &&
            !(typeof v === 'string' && !v.trim()); })) { /* 141/9552 leer=entfernt */
          throw new Error('Server meldet das Bild noch als gespeichert.');
        }
        imgBust = Date.now();
        if (kind === 'avatar') notifyShellAvatar(null);
        toast(label + ' entfernt.');
        stashEditDraft();
        refresh('profile');
      })
      .catch(function (e) {
        btn.disabled = false;
        /*155/12996 404 = schon weg (z. B. anderes Geraet):
          ehrlich neu laden statt 'NICHT entfernt'. Netz/
          Timeout/5xx: unklar, ob entfernt - pruefen statt
          falscher Sicherheit. Nur echte 4xx = nicht entfernt. */
        if (e.status === 404 || e.code === 'image_not_found') {
          toast(label + ' war schon entfernt.');
          imgBust = Date.now();
          if (kind === 'avatar') notifyShellAvatar(null);
          stashEditDraft(); refresh('profile');
          return;
        }
        if (!e.status || e.status >= 500) {
          toast('⚠️ Unklar, ob ' + label + ' entfernt wurde – ' +
            'bitte Profil neu laden und prüfen.');
          return;
        }
        toast('⚠️ ' + e.message + ' ' + label + ' wurde NICHT entfernt.');
      }).then(function () {
        imgOpBusy = false;
        rmLocked.forEach(function (x) { x.disabled = false; });
      });
  }

  /* ---------- Profil ---------- */
  /* Snapshot 100 (5451/5452): gesunde Lese-Formen tolerant
     erkennen, Widersprueche/Fremdkonto weiter ablehnen. */
  function meFrom(r) {
    if (!r || typeof r !== 'object' || Array.isArray(r) ||
        r.ok === false || !echoNoContradiction(r, ['ok'])) {
      return null;
    }
    var cands = [r.user, r.me, r.account,
      r.data && r.data.user, r.result && r.result.user,
      r.response && r.response.user,
      r.payload && r.payload.user,
      r.data, r.result, r.response, r.payload, r]
      .filter(function (o) { /* 5851 */
        return o && typeof o === 'object' && !Array.isArray(o) &&
          strVal(o.username).trim();
      });
    if (!cands.length) return null;
    var name = strVal(cands[0].username).trim().toLowerCase();
    var clash = cands.some(function (o) {
      return strVal(o.username).trim().toLowerCase() !== name;
    });
    if (clash) return null;
    /* Snapshot 101 (5556): fehlende Felder (Rang/Admin-Modus/
       Premium) aus gleichnamigen Quellen ergaenzen - sonst
       bleibt der Schalter bei gesunder Teil-Form versteckt.
       Vorhandene Werte werden nie ueberschrieben. */
    var mergedMe = {};
    cands.slice().reverse().forEach(function (o) {
      Object.keys(o).forEach(function (k) {
        if (mergedMe[k] === undefined) mergedMe[k] = o[k];
      });
    });
    Object.keys(cands[0]).forEach(function (k) {
      mergedMe[k] = cands[0][k];
    });
    return mergedMe;
  }
  function profileFrom(r) {
    if (!r || typeof r !== 'object' || Array.isArray(r) ||
        r.ok === false || !echoNoContradiction(r, ['ok'])) {
      return null;
    }
    var cands = [r.profile, r.data && r.data.profile,
      r.result && r.result.profile,
      r.response && r.response.profile,
      r.payload && r.payload.profile,
      /* 109/6351: alle Wrapper x Konto-Container gleich -
         result/response/payload.me|profile|account fehlten. */
      r.result && r.result.me && r.result.me.stats,
      r.result && r.result.me && r.result.me.counts,
      r.result && r.result.profile && r.result.profile.stats,
      r.result && r.result.profile && r.result.profile.counts,
      r.result && r.result.account && r.result.account.stats,
      r.response && r.response.me && r.response.me.stats,
      r.response && r.response.me && r.response.me.counts,
      r.response && r.response.profile && r.response.profile.stats,
      r.response && r.response.profile && r.response.profile.counts,
      r.response && r.response.account && r.response.account.stats,
      r.payload && r.payload.me && r.payload.me.stats,
      r.payload && r.payload.me && r.payload.me.counts,
      r.payload && r.payload.profile && r.payload.profile.stats,
      r.payload && r.payload.profile && r.payload.profile.counts,
      r.payload && r.payload.account && r.payload.account.stats,
      r.data && r.data.account && r.data.account.stats,
      r.data && r.data.account && r.data.account.counts,
      r.me && r.me.stats, r.me && r.me.counts,
      r.account && r.account.stats, r.account && r.account.counts,
      r.data, r.result, r.response, r.payload, r]; /* 5851 */
    var found = null, mergedP = {};
    for (var i = cands.length - 1; i >= 0; i--) {
      var o = cands[i];
      /* Leeres Profil-Objekt ist kein Lade-Beweis. */
      if (o && typeof o === 'object' && !Array.isArray(o) &&
          Object.keys(o).length &&
          (strVal(o.username).trim() ||
           'dating_profile_created' in o || 'interests' in o ||
           'bio' in o || 'avatar_url' in o || 'links' in o ||
           'show_city' in o)) {
        found = o; /* 5556: spaetere = hoehere Prioritaet */
        Object.keys(o).forEach(function (k) { mergedP[k] = o[k]; });
      }
    }
    return found ? mergedP : null;
  }
  function statsFrom(r, me) {
    if (!readOk(r, me)) return null;
    /* 107/6151: camelCase-/Total-Aliase sind dieselben Zaehler,
       sonst stand '-' trotz gesunder Zahlen. */
    var alias = { following: ['following', 'following_count',
        'follows', 'following_total', 'followingCount',
        'followed_count', 'followedCount', 'subscriptions_count',
        'followingUsers', 'abonniert_count'],
      followers: ['followers', 'followers_count',
        'follower_count', 'followers_total', 'followersCount',
        'followerCount', 'fans_count', 'fansCount', 'follower_total',
        'abonnenten_count'],
      videos_count: ['videos_count', 'videos', 'video_count',
        'posts_count', 'posts', 'videosCount', 'videoCount',
        'postsCount', 'post_count', 'postCount', 'beitraege_count',
        'beitraege', 'uploads_count', 'upload_count'],
      likes_received: ['likes_received', 'likes',
        'likes_count', 'received_likes', 'likesReceived',
        'likesCount', 'receivedLikes', 'hearts_count',
        'total_likes', 'likes_total'],
      comments_received: ['comments_received', 'comments',
        'comments_count', 'received_comments',
        'commentsReceived', 'commentsCount', 'receivedComments',
        'total_comments', 'comments_total'] };
    var boxes = [r.stats, r.counts,
      r.profile && r.profile.stats, r.profile && r.profile.counts,
      r.user && r.user.stats, r.user && r.user.counts,
      r.data && r.data.stats,
      r.data && r.data.counts, r.result && r.result.stats,
      r.result && r.result.counts,
      r.response && r.response.stats,
      r.response && r.response.counts,
      r.payload && r.payload.stats,
      r.payload && r.payload.counts,
      /* 107/6151: stats.counts / counts.stats verschachtelt. */
      r.stats && r.stats.counts, r.counts && r.counts.stats,
      r.data && r.data.stats && r.data.stats.counts,
      r.data && r.data.counts && r.data.counts.stats,
      /* 108/6251: Zahlen auch in data.user/me/profile.stats */
      r.data && r.data.user && r.data.user.stats,
      r.data && r.data.user && r.data.user.counts,
      r.data && r.data.me && r.data.me.stats,
      r.data && r.data.me && r.data.me.counts,
      r.data && r.data.profile && r.data.profile.stats,
      r.data && r.data.profile && r.data.profile.counts,
      r.result && r.result.user && r.result.user.stats,
      r.result && r.result.user && r.result.user.counts,
      r.response && r.response.user && r.response.user.stats,
      r.payload && r.payload.user && r.payload.user.stats,
      /* 111/6551: auch me/account-Container oben+Wrapper. */
      r.me && r.me.stats, r.me && r.me.counts,
      r.account && r.account.stats, r.account && r.account.counts,
      r.data && r.data.account && r.data.account.stats,
      r.data && r.data.account && r.data.account.counts,
      r.result && r.result.me && r.result.me.stats,
      r.payload && r.payload.account && r.payload.account.stats,
      r.data, r.result, r.response, r.payload, r]; /* 5851 */
    /* Snapshot 101 (5556): Zahlen aus allen gesunden Quellen
       feldweise zusammenfuehren - eine Teil-Quelle (nur
       following) darf die vollstaendige zweite Quelle nicht
       mit '-' verdecken. Widerspruch = Feld unbekannt. */
    var out = {}, any = false, bad = {};
    boxes.forEach(function (b) {
      if (!b || typeof b !== 'object' || Array.isArray(b)) return;
      Object.keys(alias).forEach(function (k) {
        /* 106/6051: Alias als Liste/Objekt (following:[...],
           videos:[...] aus /me/profile) ist kein Zaehler und
           darf den echten Zaehler daneben nicht als Wider-
           spruch vergiften - nur Skalare zaehlen als Zahl. */
        var vals = alias[k].filter(function (f) {
          return f in b && b[f] !== undefined && b[f] !== null &&
            typeof b[f] !== 'boolean' && !Array.isArray(b[f]);
        }).map(function (f) {
          var v = b[f];
          /* 108/6251: {total:5}/{count:5} ist derselbe Zaehler,
             Liste bleibt kein Zaehler (106/6051). */
          if (v && typeof v === 'object') {
            var inner = ['total', 'count', 'value', 'amount'].filter(
              function (g) { return v[g] !== undefined &&
                v[g] !== null && typeof v[g] !== 'object' &&
                typeof v[g] !== 'boolean'; });
            /* 110/6451: {total:5,count:6} ist Widerspruch,
               kein Zaehler (Sentinel vergiftet das Feld). */
            if (!inner.length) return undefined;
            var iv = inner.map(function (g) { return countVal(v[g]); });
            return iv.some(function (x) { return x == null || x !== iv[0]; })
              ? '__bad__' : v[inner[0]];
          }
          return v;
        }).filter(function (v) { return v !== undefined; });
        if (!vals.length) return;
        any = true;
        var first = countVal(vals[0]); /* 107/6151 */
        if (first == null || first < 0 ||
            vals.some(function (v) { return countVal(v) !== first; }) ||
            (out[k] !== undefined && countVal(out[k]) !== first)) {
          bad[k] = true; delete out[k]; return;
        }
        if (!bad[k]) out[k] = vals[0];
      });
      /* 110/6451: widersprechende Spiel-Zahlen sind unbekannt,
         nicht die erste Quelle. */
      ['game_stats', 'games'].forEach(function (gk) {
        if (b[gk] === undefined || bad[gk]) return;
        if (out[gk] === undefined) out[gk] = b[gk];
        else if (JSON.stringify(out[gk]) !== JSON.stringify(b[gk])) {
          bad[gk] = true; delete out[gk];
        }
      });
    });
    return any && Object.keys(out).length ? out : null;
  }
  var profileSeq = 0;
  /* 113/6755-6758: Profil-Zahlen quasi live, aber sanft.
     Kein manuelles Neuladen noetig: alle 45 s EIN stiller
     /me/stats-Call, nur wenn die Profilansicht sichtbar ist,
     das Dokument nicht versteckt/offline ist und niemand
     gerade tippt. Nur geaenderte Zahlen werden in place
     ersetzt (kein Neuaufbau, kein Scrollsprung, kein Toast,
     kein aria-live-Spam). Fehler: alte ehrliche Zahlen
     bleiben, Backoff 90/180/300 s, 429-Wartezeit wird
     respektiert, 401 stoppt. Sichtbar/Fokus/Online stoesst
     fruehestens nach 20 s einen Lauf an (kein Sturm).
     Fremdkonto-/Widerspruchs-Antwort (statsFrom=null) wird
     verworfen, nie geraten; fehlendes Feld = ehrlich '–'. */
  var STAT_KEYS = ['following', 'followers']; /* 124: Beitrags-Zahlen weg */
  /* 153/11963 Zahlen kurz: ab 10.000 als Tsd./Mio./Mrd.
     (keine Ellipsis, die Ziffern versteckt); volle Zahl
     bleibt in title + aria-label (11964, Touch/Screenreader). */
  function fmtShort153(n) {
    if (n == null || n < 0) return '…';
    if (n < 10000) return n.toLocaleString('de-DE');
    var units = [[1e9, ' Mrd.'], [1e6, ' Mio.'], [1e3, ' Tsd.']];
    for (var i = 0; i < units.length; i++) {
      if (n >= units[i][0]) {
        var v = Math.round(n / units[i][0] * 10) / 10;
        if (v >= 1000 && i > 0) return '1' + units[i - 1][1]; /* 999.950 -> 1 Mio. */
        return v.toLocaleString('de-DE',
          { maximumFractionDigits: 1 }) + units[i][1];
      }
    }
    return n.toLocaleString('de-DE');
  }
  function statLabel153(k, n) {
    var name = k === 'followers' ? 'Follower' : 'Gefolgt';
    return n == null || n < 0 ? name + ' laden'
      : n.toLocaleString('de-DE') + ' ' + name + ' anzeigen';
  }
  var statsAuto = { timer: null, busy: false, fails: 0,
    last: 0, stopped: false };
  function statsAutoSchedule(ms) {
    if (statsAuto.stopped) return;
    clearTimeout(statsAuto.timer);
    statsAuto.timer = setTimeout(statsAutoTick, ms);
  }
  function statsAutoVisible() {
    var view = $('#flv-view-profile');
    return navCurrentView === 'profile' && view && !view.hidden &&
      !document.hidden && state.me &&
      strVal(state.me.username).trim() &&
      (typeof navigator === 'undefined' ||
        navigator.onLine !== false) &&
      !!view.querySelector('.flv-stats [data-stat]');
  }
  function statsAutoTyping() {
    var a = document.activeElement;
    return !!(a && root.contains(a) &&
      (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' ||
       a.tagName === 'SELECT' || a.isContentEditable));
  }
  function statsAutoApply(st) {
    var view = $('#flv-view-profile');
    if (!view) return;
    /* 116/7058: Teilantwort (Feld fehlt) loescht keine
       bekannte Zahl zu '–' und schiebt keine Notiz ein -
       sonst flackert die Zahl alle 45 s hin und her.
       Nur echt gelieferte Zahlen werden in place ersetzt;
       die Lade-Notiz vom Erstladen bleibt, bis ALLE
       Zahlen echt da sind. */
    var missing = false;
    STAT_KEYS.forEach(function (k) {
      var nodes = view.querySelectorAll('[data-stat="' + k + '"]');
      if (!nodes.length) return;
      var n = st ? countVal(st[k]) : null;
      if (n == null || n < 0) { missing = true; return; }
      var txt = fmtShort153(n); /* 153/11963 kurz */
      var full = n.toLocaleString('de-DE');
      nodes.forEach(function (b) {
        if (b.textContent !== txt) b.textContent = txt;
        if (b.getAttribute('title') !== full) {
          b.setAttribute('title', full);
        }
        var btn = b.closest && b.closest('[data-goto-friends]');
        if (btn) btn.setAttribute('aria-label',
          statLabel153(k, n)); /* 153/11964 volle Zahl */
      });
    });
    var note = view.querySelector('#flv-stats-note');
    if (!missing && note) note.remove();
    if (!missing) { var sb = view.querySelector('.flv-stats');
      if (sb) sb.removeAttribute('aria-busy'); } /*144/9856*/
  }
  function statsAutoTick() {
    if (statsAuto.stopped || statsAuto.busy) return;
    if (!statsAutoVisible()) { statsAutoSchedule(45000); return; }
    if (statsAutoTyping()) { statsAutoSchedule(15000); return; }
    statsAuto.busy = true; statsAuto.last = Date.now();
    var owner = strVal(state.me.username).toLowerCase();
    api('/me/stats', { timeoutMs: 12000 }).then(function (r) {
      statsAuto.busy = false;
      if (!state.me ||
          strVal(state.me.username).toLowerCase() !== owner) {
        statsAutoSchedule(45000); return; /* Konto gewechselt */
      }
      var st = statsFrom(r, state.me);
      if (!st) throw new Error('stats-unhealthy');
      statsAuto.fails = 0;
      if (statsAutoVisible()) statsAutoApply(st);
      statsAutoSchedule(45000);
    }).catch(function (e) {
      statsAuto.busy = false;
      if (e && e.status === 401) { statsAuto.stopped = true; return; }
      statsAuto.fails++;
      var wait = Math.min(300000,
        45000 * Math.pow(2, statsAuto.fails));
      if (e && e.status === 429 && e.retryAfterSec) {
        wait = Math.max(wait, e.retryAfterSec * 1000 + 100);
      }
      statsAutoSchedule(wait);
    });
  }
  function statsAutoKick() {
    if (statsAuto.stopped || statsAuto.busy) return;
    if (Date.now() - statsAuto.last < 20000) return;
    if (statsAutoVisible()) statsAutoSchedule(800);
  }
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) { statsAutoKick(); walletAutoKick(); }
  });
  window.addEventListener('focus', function () {
    statsAutoKick(); walletAutoKick();
  });
  window.addEventListener('online', function () {
    statsAutoKick(); walletAutoKick();
  }); /* 114/6858 */
  function loadProfile() {
    var el = $('#flv-view-profile');
    /* 120/7447: Zahlen ohne Flackern - steht das Profil schon
       (Zahlen/Wallet sichtbar), beim Neuladen NICHT zu
       'Laedt …' wischen; alte Zahlen bleiben, bis die neue
       Antwort sie ersetzt. Erstladen wie bisher. */
    if (!(state.me && el.querySelector('.flv-stats [data-stat]'))) {
      loading(el);
    } else el.setAttribute('aria-busy', 'true');
    /* Snapshot 66 (2065): aeltere parallele Profil-Antwort darf
       neueren Stand (z. B. nach Bild-/Links-Refresh) nicht
       ueberschreiben. */
    var mySeq = ++profileSeq;
    Promise.all([
      apiRetry('/me', 3).catch(function (e) { return { __meError: e }; }), /* 101 Zusatz */
      apiRetry('/me/profile', 2).catch(function () { return null; }),
      apiRetry('/me/stats', 3).catch(function () { return null; }), /* 105/5952 */
      /* Premium-Stand echt laden; Fehler = unbekannt. */
      apiRetry('/me/subscriptions', 2) /* 5559 */.catch(function () { return null; })
    ]).then(function (r) {
      if (mySeq !== profileSeq) return;
      el.removeAttribute('aria-busy'); /* 120/7447 */
      /* Snapshot 100 (5451): Profilkopf aus gesunder Antwort
         (api() aufgeloest, kein Widerspruch) - fehlendes ok/
         ok:1 ist kein Fehler. Nutzer darf in user/me/data
         oder flach oben stehen; widersprechende Benutzer-
         namen in den Quellen sind dagegen kein Beweis. */
      var me = meFrom(r[0]);
      /* Snapshot 101 Zusatz (Ursache bewiesen): /me war der
         einzige nicht abgefangene Call - sein 500 'Interner
         Fehler' ersetzte das ganze Profil, obwohl
         /me/profile + /me/stats gesund antworteten. Jetzt:
         gesundes Profil traegt den Kopf (Rang/Admin/Premium
         bleiben unbekannt, nie geraten), Fehler nur wenn
         wirklich keine gesunde Quelle da ist. 401 bleibt 401. */
      if (!me) {
        var meErr = r[0] && r[0].__meError;
        var pFallback = profileFrom(r[1]);
        if (meErr && meErr.status === 401) throw meErr;
        if (pFallback && strVal(pFallback.username).trim() &&
            !echoForeignAccount(r[1], pFallback)) {
          me = { username: pFallback.username,
            display_name: pFallback.display_name,
            avatar_url: avatarUrlOf(pFallback),
            banner_url: bannerUrlOf(pFallback),
            bio: pFallback.bio, _meUnavailable: true };
        } else if (meErr) throw meErr;
        else throw new Error('Profil konnte nicht geladen werden. Bitte erneut versuchen.');
      }
      if (!strVal(me.username).trim()) throw new Error('Profil konnte nicht geladen werden. Bitte erneut versuchen.');
      /* Snapshot 66 (2065): Konto-Wechsel in derselben Ansicht -
         Wallet/Shop/Admin-Caches des vorigen Kontos duerfen nie
         als Stand des neuen Kontos stehen bleiben (Fake-Guthaben
         bei kaputtem Echo). */
      var prevMe = state.me;
      if (prevMe && (strVal(prevMe.username).toLowerCase() !==
            strVal(me.username).toLowerCase() ||
          (validId(prevMe.id) && validId(me.id) &&
           intVal(prevMe.id) !== intVal(me.id)))) {
        walletState.wallet = null; walletState.exchangeKey = null;
        walletState.exchangeSig = ''; walletState.exchanging = false;
        walletState.seq++; walletState.loadError = '';
        shopState.catalog = null; shopState.buyKeys = {};
        shopState.buying = false; shopState.q = '';
        shopState.category = 'all'; shopState.affordable = false;
        shopState.sort = 'default'; walletState.clearExchange = false;
        walletState.reloadAfterBusy = false; imgBust = 0;
        adminState.adjustKeys = {}; adminState.mainIds = {};
        adminState.busyIds = {}; adminState.overviewSeq++;
        txKind = ''; editDraftRestore = null; editInitial = null;
        /* 133/8785: Dating-Stand/Tab des vorigen Kontos nie
           fuer das neue Konto zeigen (sonst Dating sichtbar
           ohne eigenes Dating-Profil). */
        state.dating = null; state.chat = null; stopChatPoll();
        state.loaded.dating = false; state.loaded.inbox = false;
        var dt133 = $('#flv-dating-tab'); if (dt133) dt133.hidden = true;
      }
      /* Gesund = api() hat aufgeloest (HTTP ok, kein ok:false/
         Widerspruch) und ein Profil-Objekt ist da - ein
         fehlendes/1-ok ist kein Fehler. Profil darf auch
         flach oben stehen. */
      var p = profileFrom(r[1]);
      var pv = p || {};
      /* Snapshot 55 (KI7): erst nach pv-Zuweisung merken, sonst bleibt
         state.profileView undefined und die Stadt/Dating-Warnung in den
         Einstellungen (dating_visible) feuert nie. */
      state.me = me;
      if (p && (echoForeignAccount(r[1], me) ||
          !echoNoContradiction(r[1], ['ok']))) p = null;
      pv = p || {};
      state.profileView = pv;
      state.lastProfile = p; /* 1811: null = Details fehlgeschlagen */
      /* 105/5952: Zahlen-Fallback - faellt /me/stats aus oder
         ist nur teilweise da, fuellen gesunde Zahlen aus
         /me bzw. /me/profile (stats/counts dort) nur die
         Luecken. /me/stats gewinnt immer, nichts erfunden,
         Widerspruch in einer Quelle bleibt unbekannt. */
      var st = statsFrom(r[2], me);
      [statsFrom(r[0], me), statsFrom(r[1], me)].forEach(
        function (fb) {
          if (!fb) return;
          if (!st) { st = fb; return; }
          Object.keys(fb).forEach(function (k) {
            if (st[k] === undefined) st[k] = fb[k];
          });
        });
      var num = function (v) { var n = st ? countVal(v) : null; return fmtShort153(n != null && n >= 0 ? n : null); }; /*153/11963 kurz, laden='…'*/
      var numFull = function (v) { var n = st ? countVal(v) : null; return n != null && n >= 0 ? n.toLocaleString('de-DE') : '…'; };
      var numLabel = function (k, v) { var n = st ? countVal(v) : null; return statLabel153(k, n != null && n >= 0 ? n : null); };
      /* Snapshot 95 (4951): Standort nie im Profil (auch nicht
         Opt-in-Stadt im Kopf) - Stadt nur im Dating-Bereich. */
      /* Snapshot 49 (361): Leerzeichen-Name ist kein Name; Interessen
         ohne Dubletten (Gross-/Kleinschreibung egal) anzeigen. */
      /* 141/9551: Anzeigename nur in /me/profile ist
         derselbe Name (nicht Benutzername/fehlend). */
      var heroName = safeDisplayName({ display_name:
        strVal(me.display_name).trim() ? me.display_name
          : pv.display_name, username: me.username });
      var seenInterest = Object.create(null), interestList /* 122/7641 constructor-Interesse */ = strVal(pv.interests).split(',')
        .map(function (i) { return i.trim(); })
        .filter(function (i) {
          var k = i.toLowerCase();
          if (!i || seenInterest[k]) return false;
          seenInterest[k] = true; return true;
        });
      /* 5051/5151: Premium-Flag-Fallback nur ohne ausdrueckliches
         Aus in irgendeiner Quelle (Widerspruch = unbekannt). */
      /* 106/6054: leere, gesunde Abo-Liste darf ein echtes
         Premium-Flag (z. B. Admin-Grant ohne Abo-Zeile) nicht
         als 'Basis' verdecken - aktive Abo-Zeile gewinnt,
         sonst das Flag, sonst ehrlich Basis/unbekannt. */
      var subsPlan = planStateFromSubs(r[3]);
      var flagPlan = premiumFlagPlan(me, pv);
      var plan = (subsPlan && subsPlan.premium) ? subsPlan
        : (flagPlan && flagPlan.unknown) ? null
        : (flagPlan || subsPlan); /* 123/7744 */
      var links = profileLinks(pv, me);
      var bio = bioText(me, pv);
      var banner = bannerUrl(pv, me);
      var strength = p ? profileStrength(me, pv, interestList, links) : null;
      /* 121/7547: Neuaufbau (Retry/Aktualisieren) klappt
         offene Bereiche nicht zu und wirft Fokus/Scroll
         nicht weg - sonst Flackern + Support/Wallet/Shop
         mussten jedes Mal neu geoeffnet werden. Nur bei
         gleichem Konto (Wechsel leert oben die Caches). */
      var keepOpen = [], keepFocusId = '', keepSel = null;
      var keepFocusSel = ''; /* 122/7648 Knopf ohne id */
      var keepScroll = window.scrollY || 0;
      if (!prevMe || mainNameKey(prevMe.username) ===
          mainNameKey(me.username)) {
        el.querySelectorAll('details.flv-acc[open]')
          .forEach(function (d) { if (d.id) keepOpen.push(d.id); });
        var ae = document.activeElement;
        if (ae && el.contains(ae)) {
          if (ae.id) keepFocusId = ae.id;
          else if (ae.getAttribute &&
              (ae.getAttribute('data-goto-friends') ||
               ae.getAttribute('data-strength-goto'))) {
            var fk = ae.getAttribute('data-goto-friends')
              ? 'data-goto-friends' : 'data-strength-goto';
            keepFocusSel = '[' + fk + '="' +
              ae.getAttribute(fk).replace(/"/g, '') + '"]';
          } else if (ae.tagName === 'SUMMARY' &&
              ae.parentNode && ae.parentNode.id) {
            keepFocusSel = '#' + ae.parentNode.id + ' > summary';
          }
          if (typeof ae.selectionStart === 'number') {
            keepSel = [ae.selectionStart, ae.selectionEnd];
          }
        }
      }
      /*148/KI2 Lupe nur fuer zoombares eigenes Bild (eigener
        Pfad oder data:image), nie toter Knopf bei Fremd-URL.*/
      var lupeSrc148 = function (u) {
        return u && (/^\/(api|media|profile)\//.test(u) ||
          /^data:image\/(jpeg|png|webp|gif|avif);base64,/i.test(u))
          ? u : null;
      };
      var lupeAva148 = lupeSrc148(bustUrl(avatarUrl2(pv, me)));
      var lupeBan148 = lupeSrc148(bustUrl(banner));
      /*153/12334: Hero-Banner (88-150px hoch) als 480px-Thumb,
         Lupe oben behaelt das volle Banner. Alt-96px-Thumb
         liefert der Server nicht als Thumb (Hauptbild).*/
      var heroBanner153 = bustUrl(banner);
      if (heroBanner153 && /\/profile\/banner\//.test(heroBanner153))
        heroBanner153 = withThumb155(heroBanner153); /*155/13008*/
      el.innerHTML =
        '<div class="flv-card flv-hero' +
          (plan && plan.premium ? ' flv-hero-premium' : '') + '">' +
          '<button type="button" id="flv-hero-banner-btn" class="flv-banner' +
          (banner ? '' : ' flv-banner-empty') +
          '" aria-label="Banner ' + (banner ? 'ändern' : 'einrichten') + '">' +
          (banner ? '<img alt="" decoding="async" fetchpriority="low" referrerpolicy="no-referrer" data-hero-img="banner" src="' +
            esc(heroBanner153) + '">' : '') +
          '<span class="flv-banner-cta">🌄 ' +
          (banner ? 'Banner ändern' : '+ Banner') +
          '</span></button>' + /* 153/11961 kurz + 12334 Thumb */
          '<button type="button" id="flv-hero-avatar-btn" ' +
          'aria-label="Profilbild ' +
          ((avatarUrl2(pv, me))
            ? 'ändern' : 'einrichten') + '">' +
          avatar({ display_name: heroName, username: me.username, /* 141/9551 */
            avatar_url: bustUrl(avatarUrl2(pv, me)) }) +
          '<span class="flv-ava-badge" aria-hidden="true">📷</span></button>' +
          /*148/KI2 Lupe: eigenes Profilbild/Banner gross mit
            Zoom (ui147-Lightbox), Aendern bleibt der Bild-Tipp.
            Bot-Konto: keine Lupe.*/
          (!isTestBotUser(me) && (lupeAva148 || lupeBan148)
            ? '<div class="flv-lupe-row148">' +
              (lupeAva148
                ? '<button type="button" data-lupe-kind="avatar" data-flv-zoom155="' +
                  esc(lupeAva148) +
                  '" data-flv-zoom-alt155="Mein Profilbild">' +
                  '🔍 Profilbild groß</button>' : '') +
              (lupeBan148
                ? '<button type="button" data-lupe-kind="banner" data-flv-zoom155="' +
                  esc(lupeBan148) +
                  '" data-flv-zoom-alt155="Mein Banner">' +
                  '🔍 Banner groß</button>' : '') +
              '</div>' : '') +
          ((avatarUrl2(pv, me)) && !lupeAva148 &&
            !isTestBotUser(me)
            ? '<div class="flv-row flv-lupe-row148">' +
              '<button type="button" class="flv-btn sm alt" ' +
              'data-lupe-kind="avatar" ' +
              'id="flv-hero-lupe148">🔍 Profilbild groß</button></div>'
            : '') + /* 153/11962 keine Doppel-Lupe */
          '<p class="flv-note" id="flv-hero-img-note" ' +
          'role="status" hidden></p>' +
          '<div class="flv-name">' + esc(heroName) + '</div>' +
          '<p class="flv-user">@' + esc(me.username || '') +
          testBotBadge(me) + '</p>' +
          (isTestBotUser(me)
            ? '<p class="flv-note">🤖 Test-Bot-Konto – kein echter Nutzer.</p>'
            : '') +
          '<div id="flv-plan-slot">' + planHeroHtml(plan) + '</div>' +
          (me._meUnavailable
            ? '<p class="flv-note">Profil aus gesunden Daten geladen – ' +
              'Konto-Details laden gerade nicht. ' +
              '<button type="button" class="flv-btn sm alt" ' +
              'data-profile-retry>Erneut versuchen</button></p>' : '') + /* 101 Zusatz */
          (bio ? '<p class="flv-bio">' + esc(bio) + '</p>' : '') +
          (interestList.length ? '<div class="flv-chips" style="justify-content:center">' +
            interestList.map(function (i) {
              return '<span>' + esc(i) + '</span>'; }).join('') + '</div>' : '') +
          (links.length ? '<div class="flv-links">' + links.map(function (l) {
              return '<a href="' + esc(l.url) + '"' +
                profileLinkAttrs(l.url) +
                ' rel="noopener noreferrer nofollow" title="' + esc(l.url) +
                '">🔗 ' + esc(l.label) + ' <small>' +
                esc(new URL(l.url).hostname.replace(/^www\./, '')) +
                '</small></a>';
            }).join('') + '</div>' : '') +
          /* 113/6755: data-stat = Auto-Aktualisierung tauscht
             nur die Zahl in place (kein Neuaufbau/Scrollsprung). */
          '<div class="flv-stats" data-auto-stats="1"' +
          ((!st || st.following === undefined ||
            st.followers === undefined) ? ' aria-busy="true"' : '') + '>' +
            '<div><button type="button" class="flv-stat-btn" data-goto-friends="following" aria-label="' + numLabel('following', st && st.following) + '"><b data-stat="following" title="' + numFull(st && st.following) + '">' + num(st && st.following) + '</b><span>Gefolgt</span></button></div>' +
            '<div><button type="button" class="flv-stat-btn" data-goto-friends="followers" aria-label="' + numLabel('followers', st && st.followers) + '"><b data-stat="followers" title="' + numFull(st && st.followers) + '">' + num(st && st.followers) + '</b><span>Follower</span></button></div>' +
          '</div>' +
          ((!st || ['following', 'followers'].some( /* 132/8681: geloeschte Beitrags-Zahlen loesen keine Warnung aus */
              function (k) { return !st || st[k] === undefined; }))
            ? '<p class="flv-note" id="flv-stats-note">⚠️ Zahlen laden … ' + /*144/9856 kurz*/
              '<button type="button" class="flv-btn sm alt" ' +
              'data-profile-retry>Erneut versuchen</button></p>' : '') +
          '<div class="flv-row"><button class="flv-btn" id="flv-edit-btn">Profil bearbeiten</button>' +
          '<button class="flv-btn alt" id="flv-share-btn">Profil teilen</button></div>' +
          /* 142/9624: keine doppelte Profilbild-Zeile -
             Hero-Bild (📷) + Profil bearbeiten reichen. */
          '<div class="flv-row"><button class="flv-btn blue" id="flv-dating-btn">💘 ' +
          /* 142/9625: Status unbekannt (p fehlt) nie
             'erstellen' behaupten - neutral oeffnen. */
          ((state.dating && flagTrue(state.dating.profile_created)) || flagTrue(pv.dating_profile_created) ? 'Dating öffnen'
            : !p && !(state.dating && 'profile_created' in state.dating)
              ? 'Dating' : 'Dating-Profil erstellen') +
          '</button></div>' +
          '' +
          (!p ? '<p class="flv-note">⚠️ Profil-Details konnten nicht geladen werden – Dating-Status unbekannt. <button type="button" class="flv-btn sm alt" data-profile-retry>Erneut versuchen</button></p>' : '') +
          (strength ? '<div class="flv-strength"><div class="flv-strength-head">' +
            '<span>Profil-Stärke</span><b>' + strength.pct + ' %</b></div>' +
            '<div class="flv-strength-bar" role="progressbar" aria-valuemin="0" ' +
            'aria-valuemax="100" aria-valuenow="' + strength.pct + '">' +
            '<i style="width:' + strength.pct + '%"></i></div>' +
            (strength.missing.length
              ? '<p class="flv-note">Noch offen – antippen zum Einrichten:</p>' +
                '<div class="flv-chips flv-strength-chips">' +
                strength.missing.map(function (m) {
                  var goto = { Profilbild: 'avatar', Banner: 'banner',
                    Bio: 'bio', Links: 'links' }[m] || 'edit';
                  return '<button type="button" class="flv-chip-btn" ' +
                    'data-strength-goto="' + goto + '">+ ' + esc(m) +
                    '</button>';
                }).join('') + '</div>'
              : '<p class="flv-note">✅ Profil komplett.</p>') + '</div>' : '') +
          '<div id="flv-edit-slot"></div>' +
        '</div>' +
        gameStatsHtml(st) +
        accountSectionsHtml(me, pv, !!p);
      $('#flv-share-btn').addEventListener('click', function () {
        /* Keine oeffentliche /@-Profilseite: App-Link + Benutzername teilen,
           sonst waere der geteilte Link tot (404). */
        /* 114/6859: immer die echte Adresse teilen, nie
           location.origin (fremde/gespiegelte Domain wuerde
           sonst weiterverbreitet; eigene Domain gibt es nicht). */
        /* 146 Zusatz: echte Share-Card (Canvas-PNG, Glass-Neon,
           Wuerfel-Pips, nur echte Zahlen) statt nur Text;
           Fallback Download, dann Text/Kopieren wie bisher. */
        shareProfileCard146(me, st);
      });
      el.querySelectorAll('[data-profile-retry]').forEach(function (b) {
        b.addEventListener('click', function () {
          b.disabled = true; loadProfile();
        });
      });
      $('#flv-edit-btn').addEventListener('click', function () {
        openProfileSetup('edit');
      });
      var planBtn = $('#flv-plan-premium-btn');
      if (planBtn) planBtn.addEventListener('click', openPremiumShop);
      $('#flv-dating-btn').addEventListener('click', function () { show('dating'); });
      var heroBan = $('#flv-hero-banner-btn');
      if (heroBan) heroBan.addEventListener('click', function () {
        openProfileSetup('banner');
      });
      el.querySelectorAll('[data-strength-goto]').forEach(function (b) {
        b.addEventListener('click', function () {
          openProfileSetup(b.getAttribute('data-strength-goto'));
        });
      });
      var heroAva = $('#flv-hero-avatar-btn');
      if (heroAva) heroAva.addEventListener('click', function () {
        openProfileSetup('avatar');
      });
      var heroLupe148 = $('#flv-hero-lupe148');
      if (heroLupe148) heroLupe148.addEventListener('click', function () {
        openAvatarLupe148(bustUrl(avatarUrl2(pv, me)), heroName, heroLupe148);
      });
      el.querySelectorAll('[data-goto-friends]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.friendsTab = b.getAttribute('data-goto-friends');
          state.loaded.friends = false;
          show('friends');
        });
      });
      statsAuto.stopped = false; statsAuto.fails = 0;
      statsAuto.last = Date.now(); statsAutoSchedule(45000); /* 113/6755 */
      walletAuto.stopped = false; walletAuto.fails = 0;
      walletAuto.last = Date.now(); walletAutoSchedule(45000); /* 114/6858 */
      /* Kaputte Bild-URL ehrlich als leer zeigen statt kaputtem Icon.
         Snapshot 69 (2361/2362): erst die andere Quelle (pv/me)
         versuchen - ein kaputter Erstwert darf das gueltige Bild
         nicht verstecken; ohne Fallback ehrlich 'laedt nicht'
         statt 'einrichten' (gespeichert ist es ja). */
      /* 141/9552: kein Alt-Fallback auf entferntes Bild. */
      var altAvatar = avatarUrl2(pv, me) ? avatarUrlOf(me) : null;
      var altBanner = bannerUrl(pv, me) ? bannerUrlOf(me) : null;
      el.querySelectorAll('.flv-hero img').forEach(function (im) {
        im.addEventListener('error', function () {
          if (retryImg(im)) return; /* 5752 */
          im.removeAttribute('data-img-retry');
          var isBanner = im.getAttribute('data-hero-img') === 'banner';
          var alt = bustUrl(isBanner ? altBanner : altAvatar);
          if (alt && im.getAttribute('src') !== alt &&
              !im.getAttribute('data-fallback-tried')) {
            im.setAttribute('data-fallback-tried', '1');
            im.src = alt;
            return;
          }
          /* 135: nicht stumm nur 'F'/leer - ehrlich sagen +
             Retry mit frischem Cache-Buster anbieten. */
          flvLogError('Bild', (isBanner ? 'Banner' : 'Profilbild') +
            ' lädt nicht');
          var note135 = el.querySelector('#flv-hero-img-note');
          if (note135) {
            /* 139/9352: fallen Profilbild UND Banner aus,
               nennt die Notiz beide statt nur das letzte. */
            var failed139 = (note135.getAttribute(
              'data-failed') || '').split(',').filter(Boolean);
            var kind139 = isBanner ? 'Banner' : 'Profilbild';
            if (failed139.indexOf(kind139) < 0) {
              failed139.push(kind139);
            }
            note135.setAttribute('data-failed',
              failed139.join(','));
            note135.hidden = false;
            note135.innerHTML = '⚠️ ' +
              failed139.join(' und ') +
              ' lädt gerade nicht. ' +
              '<button type="button" class="flv-btn sm alt" ' +
              'id="flv-hero-img-retry">Erneut versuchen</button>';
            var rb135 = note135.querySelector('#flv-hero-img-retry');
            if (rb135) rb135.addEventListener('click', function () {
              rb135.disabled = true; imgBust = Date.now();
              loadProfile();
            });
          }
          /* 153/11968: Lupe aufs kaputte Bild ist eine
             Sackgasse - Knopf weg, Retry-Notiz bleibt. */
          el.querySelectorAll('[data-lupe-kind="' +
            (isBanner ? 'banner' : 'avatar') + '"]')
            .forEach(function (lb) { lb.remove(); });
          if (isBanner) {
            im.parentNode.classList.add('flv-banner-empty');
            var cta = im.parentNode.querySelector('.flv-banner-cta');
            if (cta) cta.textContent = '🌄 Banner lädt nicht';
            im.parentNode.setAttribute('aria-label',
              'Banner ändern, lädt gerade nicht');
            im.remove();
          } else {
            var ava = im.parentNode;
            ava.textContent = (Array.from(heroName.trim())[0] || '?').toUpperCase(); /* 122/7641 */
            var hb = el.querySelector('#flv-hero-avatar-btn');
            if (hb) hb.setAttribute('aria-label',
              'Profilbild ändern, lädt gerade nicht');
          }
        });
      });
      /* 140/9452: schon vor dem Listener kaputt geladenes
         eigenes Bild (Cache-404) meldet kein error mehr -
         ehrlich Retry/Notiz statt kaputtem Icon. */
      el.querySelectorAll('.flv-hero img').forEach(function (im) {
        /* 142/9622: auch externe https-Cache-404 ehrlich
           in Retry/Fallback/Notiz, kein kaputtes Icon. */
        if (im.complete && im.naturalWidth === 0 &&
            im.getAttribute('src')) {
          im.dispatchEvent(new Event('error'));
        }
      });
      bindAccountSections(me);
      /* 121/7547: offene Bereiche wieder oeffnen (Lazy-
         Loader laufen ueber toggle), Fokus/Scroll halten.
         Deep-Link/Editor unten darf danach bewusst
         scrollen/fokussieren. */
      keepOpen.forEach(function (id) {
        var d = document.getElementById(id);
        if (d && !d.open) d.open = true;
      });
      if (keepOpen.length) navSyncAccordions();
      if (keepFocusId || keepFocusSel) {
        var kf = keepFocusId
          ? document.getElementById(keepFocusId)
          : el.querySelector(keepFocusSel); /* 122/7648 */
        if (kf && !kf.disabled) {
          kf.focus({ preventScroll: true });
          if (keepSel && kf.setSelectionRange) {
            try { kf.setSelectionRange(keepSel[0], keepSel[1]); }
            catch (e) {}
          }
        }
      }
      if (keepScroll && window.scrollY !== keepScroll &&
          !pendingSetup && !pendingSection && !editDraftRestore) {
        window.scrollTo(0, keepScroll);
      }
      navPrune();
      /* Snapshot 64 (1811/1818): erst Entwurf/Deep-Link, dann der
         alte section-Scroll - sonst scrollen zwei Ziele gegeneinander. */
      if (editDraftRestore && p) {
        var draft = editDraftRestore; editDraftRestore = null;
        editForm(me, p, { focus: pendingSetup || 'edit', draft: draft });
        if (pendingSetup) { pendingSetup = null; cleanSetupUrl(); }
        toast('Ungespeicherte Profil-Änderungen übernommen – bitte noch speichern.');
        return;
      }
      if (pendingSetup && consumePendingSetup()) return;
      /* Snapshot 65 (1968): Deep-Link Wallet/Shop/Admin & Co. */
      var sec = pendingSection ||
        sectionTarget(new URLSearchParams(location.search).get('section'));
      if (sec && openSection(sec)) {
        pendingSection = null; cleanSetupUrl();
      }
    }).catch(function (e) {
      if (mySeq !== profileSeq) return;
      el.removeAttribute('aria-busy');
      /* 120/7447: Aktualisieren fehlgeschlagen wischt Zahlen
         nicht weg (ausser 401 = abgemeldet); ehrlich veraltet. */
      if (e && e.status !== 401 &&
          el.querySelector('.flv-stats [data-stat]')) {
        toast('Profil konnte nicht aktualisiert werden – ' +
          'Anzeige kann veraltet sein.');
        return;
      }
      fail(el, e, 'profile');
    });
  }
  /* Snapshot 64 (1818): Ungespeicherte Editor-Eingaben (Name/Bio/
     Interessen/Schalter/Links) gehen beim Refresh nach Bild-Upload,
     Entfernen oder Links-Speichern nicht mehr still verloren. */
  var editInitial = null;
  function readEditDraft() {
    var slot = $('#flv-edit-slot');
    if (!slot || !slot.querySelector('#flv-f-name')) return null;
    var links = [];
    slot.querySelectorAll('.flv-link-row').forEach(function (row) {
      links.push({ label: row.querySelector('[data-link-label]').value,
        url: row.querySelector('[data-link-url]').value });
    });
    return { name: $('#flv-f-name').value, bio: $('#flv-f-bio').value,
      interests: $('#flv-f-interests').value,
      city: $('#flv-f-city').checked,
      distance: $('#flv-f-distance').checked, links: links };
  }
  function stashEditDraft(ignoreLinks) {
    var d = readEditDraft();
    if (!d || !editInitial) return;
    var a = JSON.parse(JSON.stringify(d));
    var b = JSON.parse(JSON.stringify(editInitial));
    if (ignoreLinks) { a.links = b.links = []; }
    if (JSON.stringify(a) !== JSON.stringify(b)) editDraftRestore = d;
  }
  function focusSetupTarget(kind) {
    var sel = { avatar: '#flv-img-avatar', banner: '#flv-img-banner',
      bio: '#flv-f-bio', links: '#flv-link-rows',
      edit: '#flv-f-name' }[kind] || '#flv-img-avatar';
    var t = $(sel) || $('#flv-edit-slot');
    if (!t) return;
    t.classList.add('flv-setup-focus');
    setTimeout(function () { t.classList.remove('flv-setup-focus'); }, 2600);
    var reduced = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth',
      block: 'center' });
    var focusEl = kind === 'links'
      ? t.querySelector('input') : t;
    if (focusEl && focusEl.focus) {
      try { focusEl.focus({ preventScroll: true }); } catch (e) {}
    }
  }
  /* 1811/1812/1819: Editor an der richtigen Stelle oeffnen.
     Schon offen = nur hinscrollen (Entwurf/Zuschnitt bleibt).
     Profil-Details fehlgeschlagen (p=null) = nur Bilder, damit
     Onboarding nicht blockiert und nichts anderes ueberschrieben
     werden kann. */
  function openProfileSetup(kind) {
    var me = state.me;
    if (!me) return false;
    var slot = $('#flv-edit-slot');
    if (!slot) return false;
    if (!slot.querySelector('#flv-img-avatar')) {
      editForm(me, state.lastProfile || {},
        { focus: kind, imagesOnly: !state.lastProfile });
    } else {
      focusSetupTarget(kind);
    }
    return true;
  }
  function consumePendingSetup() {
    if (!pendingSetup || !state.me) return false;
    var kind = pendingSetup;
    if (!openProfileSetup(kind)) return false;
    pendingSetup = null;
    cleanSetupUrl();
    return true;
  }
  function closeProfileEditor() {
    var slot = $('#flv-edit-slot');
    if (!slot || !slot.querySelector('#flv-img-avatar')) {
      navRemove('editor');
      return true;
    }
    var saveBtn = $('#flv-f-save');
    if (imgOpBusy || (saveBtn && saveBtn.disabled)) {
      toast('Bitte kurz warten – es speichert gerade.');
      return false;
    }
    editInitial = null;
    slot.innerHTML = '';
    navRemove('editor');
    /* Snapshot 81 (3570): Editor per Knopf schliessen, waehrend
       der Zuschnitt offen ist, liess die tote Crop-Ebene im
       Verlauf - ein Zurueck-Druck schloss dann unsichtbar nur
       sie. Tote Ebenen gleich mitraeumen (genau eins zurueck). */
    navPrune();
    var eb = $('#flv-edit-btn'); if (eb) eb.focus();
    return true;
  }
  function editForm(me, p, opts) {
    opts = opts || {};
    var slot = $('#flv-edit-slot');
    navPush('editor', 'profile', closeProfileEditor, function () {
      var sl = $('#flv-edit-slot');
      return !!(sl && sl.querySelector('#flv-img-avatar'));
    });
    var curAvatar = avatarUrl2(p, me); /* 141/9552 */
    var altAvatar = curAvatar && curAvatar === avatarUrlOf(p)
      ? avatarUrlOf(me) : curAvatar ? avatarUrlOf(p) : null;
    var curBanner = bannerUrl(p, me);
    var altBanner = curBanner && curBanner === bannerUrlOf(p)
      ? bannerUrlOf(me) : curBanner ? bannerUrlOf(p) : null;
    var curLinks = profileLinks(p, me);
    function linkRowHtml(l) {
      return '<div class="flv-link-row">' +
        '<input class="flv-input" data-link-label maxlength="40" ' +
        'aria-label="Link-Name" placeholder="Name (z. B. TikTok)" value="' +
        esc(l ? l.label : '') + '">' +
        '<input class="flv-input" data-link-url maxlength="300" ' +
        'aria-label="Link-Adresse (https)" inputmode="url" ' +
        'placeholder="https://…" value="' + esc(l ? l.url : '') + '">' +
        '<span class="flv-link-preview" data-link-preview ' +
        'role="status" aria-live="polite"></span>' +
        '<span class="flv-link-tools">' +
        '<button type="button" class="flv-btn sm alt" data-link-up ' +
        'aria-label="Link nach oben" title="Nach oben">↑</button>' +
        '<button type="button" class="flv-btn sm alt" data-link-down ' +
        'aria-label="Link nach unten" title="Nach unten">↓</button>' +
        '<button type="button" class="flv-btn sm danger" data-link-del ' +
        'aria-label="Link entfernen" title="Entfernen">✕</button></span></div>';
    }
    slot.innerHTML =
      (opts.imagesOnly
        ? '<p class="flv-note">⚠️ Details laden nicht – Bilder gehen trotzdem.</p>' : '') +
      imagePickerHtml('avatar', '🖼️ Profilbild',
        'Quadratisch · max. 15 MB.',
        curAvatar, altAvatar) +
      (curAvatar
        ? '<div class="flv-row"><button type="button" class="flv-btn danger" ' +
          'id="flv-avatar-remove">Profilbild entfernen</button></div>' : '') +
      imagePickerHtml('banner', '🌄 Banner',
        'Max. 15 MB, breit.',
        curBanner, altBanner) +
      (curBanner
        ? '<div class="flv-row"><button type="button" class="flv-btn danger" ' +
          'id="flv-banner-remove">Banner entfernen</button></div>' : '') +
      (opts.imagesOnly
        ? '<div class="flv-row"><button type="button" ' +
          'class="flv-btn alt" id="flv-f-cancel">Schließen</button></div>'
        : ('<label class="flv-label" for="flv-f-name">Anzeigename <span class="flv-count" data-count-for="flv-f-name"></span></label>' +
      '<input class="flv-input" id="flv-f-name" maxlength="50" value="' + esc(strVal(me.display_name).trim() ? me.display_name : strVal(p.display_name)) + '">' + /* 141/9551 */
      '<label class="flv-label" for="flv-f-bio">Bio <span class="flv-count" data-count-for="flv-f-bio"></span></label>' +
      '<textarea class="flv-textarea" id="flv-f-bio" maxlength="200">' + esc(bioText(me, p)) + '</textarea>' +
      '<label class="flv-label" for="flv-f-interests">Interessen (mit Komma trennen) <span class="flv-count" data-count-for="flv-f-interests"></span></label>' +
      '<input class="flv-input" id="flv-f-interests" maxlength="200" value="' + esc(strVal(p.interests)) + '">' +
      '<label class="flv-label">🔗 Links <span class="flv-count" ' +
      'id="flv-links-count"></span></label>' +
      '<p class="flv-note">Max. 5 · nur https.</p>' +
      '<div id="flv-link-rows">' +
      (curLinks.length ? curLinks.map(linkRowHtml).join('') : linkRowHtml(null)) +
      '</div>' +
      '<div class="flv-row"><button type="button" class="flv-btn alt" ' +
      'id="flv-link-add">+ Link hinzufügen</button>' +
      '<button type="button" class="flv-btn" ' +
      'id="flv-links-save">Links speichern</button></div>' +
      '<p class="flv-note" id="flv-links-status" role="status" aria-live="polite"></p>' +
      '<label class="flv-check"><input type="checkbox" id="flv-f-city"' +
      (optInFlag([p, me], 'show_city') ? ' checked' : '') +
      '> Meine Stadt nur im Dating zeigen (nie im Profil, sonst versteckt)</label>' +
      '<label class="flv-check"><input type="checkbox" id="flv-f-distance"' +
      (optInFlag([p, me], 'show_distance') ? ' checked' : '') +
      '> Grobe Entfernung anderen zeigen (sonst versteckt)</label>' +
      '<div class="flv-row"><button class="flv-btn" id="flv-f-save">Speichern</button>' +
      '<button class="flv-btn alt" id="flv-f-cancel">Abbrechen</button></div>'));
    /* Snapshot 83 (3770): Editor neu geoeffnet ersetzt den
       Zuschnitt - tote Crop-Ebene gleich abraeumen, sonst
       schliesst ein Zurueck-Druck unsichtbar nur sie statt
       sichtbar genau den Editor (genau eins zurueck). */
    navPrune();
    bindCounters(slot);
    bindImagePicker('avatar', 512, 512, function (dataUrl, thumbDataUrl) {
      return uploadProfileImage('avatar', dataUrl, thumbDataUrl).then(function () {
        toast('✅ Profilbild gespeichert.');
        stashEditDraft();
        refresh('profile');
        return '✅ Profilbild gespeichert.';
      });
    });
    bindImagePicker('banner', 1280, 427, function (dataUrl, thumbDataUrl) {
      return uploadProfileImage('banner', dataUrl, thumbDataUrl).then(function () {
        toast('✅ Banner gespeichert.');
        stashEditDraft();
        refresh('profile');
        return '✅ Banner gespeichert.';
      });
    });
    var rmAva = $('#flv-avatar-remove');
    if (rmAva) rmAva.addEventListener('click', function () {
      removeProfileImage('avatar', rmAva);
    });
    var rmBan = $('#flv-banner-remove');
    if (rmBan) rmBan.addEventListener('click', function () {
      removeProfileImage('banner', rmBan);
    });
    if (opts.imagesOnly) {
      editInitial = null;
      var closeBtn = $('#flv-f-cancel');
      if (closeBtn) closeBtn.addEventListener('click', function () {
        closeProfileEditor();
      });
      focusSetupTarget(opts.focus || 'avatar');
      return;
    }
    /* Links-Editor: Zeilen hinzufuegen/entfernen/sortieren, max. 5. */
    var rowsBox = $('#flv-link-rows');
    var addBtn = $('#flv-link-add');
    var linksStatus = $('#flv-links-status');
    function syncLinkTools() {
      var rows = rowsBox.querySelectorAll('.flv-link-row');
      var filled = 0;
      rows.forEach(function (row) {
        if (row.querySelector('[data-link-url]').value.trim() ||
            row.querySelector('[data-link-label]').value.trim()) filled++;
      });
      $('#flv-links-count').textContent = filled + '/5';
      addBtn.disabled = rows.length >= 5;
      rows.forEach(function (row, i) {
        /* 1963: Live-Vorschau je Zeile - echte Zieladresse + Testen. */
        var pvEl = row.querySelector('[data-link-preview]');
        var rawUrl = row.querySelector('[data-link-url]').value.trim();
        var safeUrl = rawUrl ? safeProfileLink(normalizeLinkInput(rawUrl)) : null;
        if (pvEl) {
          pvEl.innerHTML = !rawUrl ? ''
            : safeUrl ? '✓ <a href="' + esc(safeUrl) + '"' +
              profileLinkAttrs(safeUrl) +
              ' rel="noopener noreferrer nofollow">' +
              'Testen: ' +
              esc(new URL(safeUrl).hostname.replace(/^www\./, '')) + '</a>'
            : '⚠️ Keine gültige https-Adresse.';
          pvEl.classList.toggle('bad', !!rawUrl && !safeUrl);
        }
        row.querySelector('[data-link-up]').disabled = i === 0;
        row.querySelector('[data-link-down]').disabled =
          i === rows.length - 1;
        row.querySelector('[data-link-del]').disabled = rows.length <= 1 &&
          !row.querySelector('[data-link-url]').value.trim() &&
          !row.querySelector('[data-link-label]').value.trim();
      });
    }
    rowsBox.addEventListener('click', function (ev) {
      var row = ev.target.closest ? ev.target.closest('.flv-link-row') : null;
      if (!row) return;
      if (ev.target.closest('[data-link-del]')) {
        row.remove();
        if (!rowsBox.querySelector('.flv-link-row')) {
          rowsBox.innerHTML = linkRowHtml(null);
        }
        linksStatus.textContent = 'Zeile entfernt – zum Übernehmen ' +
          '„Links speichern“ antippen.';
      } else if (ev.target.closest('[data-link-up]') &&
          row.previousElementSibling) {
        rowsBox.insertBefore(row, row.previousElementSibling);
      } else if (ev.target.closest('[data-link-down]') &&
          row.nextElementSibling) {
        rowsBox.insertBefore(row.nextElementSibling, row);
      } else return;
      syncLinkTools();
    });
    rowsBox.addEventListener('input', syncLinkTools);
    addBtn.addEventListener('click', function () {
      if (rowsBox.querySelectorAll('.flv-link-row').length >= 5) return;
      var tmp = document.createElement('div');
      tmp.innerHTML = linkRowHtml(null);
      rowsBox.appendChild(tmp.firstChild);
      syncLinkTools();
      var inputs = rowsBox.querySelectorAll('[data-link-label]');
      inputs[inputs.length - 1].focus();
    });
    syncLinkTools();
    $('#flv-links-save').addEventListener('click', function (ev) {
      var out = [], seen = {}, badRow = null, dup = false;
      rowsBox.querySelectorAll('.flv-link-row').forEach(function (row) {
        var urlInput = row.querySelector('[data-link-url]');
        var labelInput = row.querySelector('[data-link-label]');
        urlInput.removeAttribute('aria-invalid');
        var v = urlInput.value.trim();
        if (!v && !labelInput.value.trim()) return;
        var safe = v ? safeProfileLink(normalizeLinkInput(v)) : null;
        if (!safe) { if (!badRow) badRow = urlInput; return; }
        if (seen[safe]) { dup = true; if (!badRow) badRow = urlInput; return; }
        seen[safe] = true;
        out.push({ label: cleanLinkLabel(labelInput.value,
          new URL(safe).hostname), url: safe });
      });
      if (badRow) {
        badRow.setAttribute('aria-invalid', 'true');
        badRow.focus();
        linksStatus.textContent = '⚠️ ' + (dup
          ? 'Derselbe Link steht doppelt drin.'
          : 'Nur gültige https://-Links ohne Zugangsdaten, Name nur ' +
            'zusammen mit einer Adresse.') +
          ' Nichts wurde gespeichert.';
        return;
      }
      ev.target.disabled = true;
      addBtn.disabled = true;
      /* Snapshot 61 (1562): waehrend des Speicherns nicht weiter
         editieren - sonst wuerde der Erfolg neue Eingaben still
         verwerfen (Refresh zeigt den gespeicherten Stand). */
      var linkFields = rowsBox.querySelectorAll('input, button');
      linkFields.forEach(function (x) { x.disabled = true; });
      /* Snapshot 66 (2063): Profil-Speichern/Abbrechen/Bild-
         Entfernen parallel zum Links-Speichern sperren (Race/
         Refresh wuerde Eingaben verwerfen). */
      /* Snapshot 67 (2163): Bild-Auswahl parallel zum Links-
         Speichern sperren (Refresh wuerde Zuschnitt verwerfen). */
      var linkLocked = Array.prototype.slice.call(root.querySelectorAll(
        '#flv-f-save,#flv-f-cancel,#flv-avatar-remove,#flv-banner-remove,' +
        '#flv-img-avatar input,#flv-img-avatar button,' +
        '#flv-img-banner input,#flv-img-banner button'))
        .filter(function (x) { return !x.disabled; });
      linkLocked.forEach(function (x) { x.disabled = true; });
      linksStatus.textContent = 'Speichert …';
      api('/profile/links', { method: 'PUT', body: { links: out } })
        .then(function (data) {
          /* Snapshot 68 (2263): alle Echo-Quellen (auch user.*)
             pruefen - widersprechende Liste ist kein Erfolg. */
          /* Snapshot 75 (2961): Links-Echo eines fremden/kaputten
             Kontos ist kein Speicher-Beweis fuer eigene Links. */
          if (echoForeignAccount(data) ||
              !echoNoContradiction(data, ['ok'])) {
            throw new Error('Server hat die Links nicht bestätigt.');
          }
          /* 3463: Links-Echo auch aus Wrappern, Widerspruch
             in irgendeiner Quelle ist kein Erfolg. */
          var savedLists = [];
          echoSources(data).forEach(function (o) {
            if (o.profile_links !== undefined) {
              savedLists.push(o.profile_links);
            }
            if (o.links !== undefined) savedLists.push(o.links);
          });
          var saved = savedLists.filter(Array.isArray)[0];
          if (savedLists.some(function (x) { return !Array.isArray(x); })) {
            saved = null;
          }
          /* Snapshot 56 (1073): Echo ist Pflicht (URL + Label),
             fehlendes Echo = kein Fake-Erfolg. */
          if (!Array.isArray(saved)) {
            throw new Error('Server hat die Links nicht bestätigt.');
          }
          /* Snapshot 58 (1264): Roh-Echo exakt vergleichen - das
             gefilterte profileLinks() haette zusaetzliche/kaputte
             Eintraege oder fehlende Labels weggeschoent. */
          var same = savedLists.every(function (list) {
            return list.length === out.length && out.every(
              function (l, i) {
                var s = list[i];
                return s && typeof s === 'object' &&
                  s.url === l.url && s.label === l.label &&
                  /* 3363: href/title-Widerspruch ist kein Echo */
                  (s.href === undefined || s.href === l.url) &&
                  (s.title === undefined || s.title === l.label) &&
                  /* Snapshot 82 (3664): name-Alias-Widerspruch
                     ist ebenso kein Links-Echo. */
                  (s.name === undefined || s.name === l.label);
              });
          });
          if (!same) {
            throw new Error('Server meldet andere Links als gesendet.');
          }
          toast(out.length ? '✅ Links gespeichert.'
            : '✅ Links entfernt.');
          stashEditDraft(true);
          refresh('profile');
        }).catch(function (e) {
          linksStatus.textContent = '⚠️ ' + e.message +
            ' Links wurden NICHT gespeichert.';
        }).then(function () {
          ev.target.disabled = false;
          linkFields.forEach(function (x) { x.disabled = false; });
          linkLocked.forEach(function (x) { x.disabled = false; });
          syncLinkTools();
        });
    });
    editInitial = readEditDraft();
    if (opts.draft) {
      $('#flv-f-name').value = opts.draft.name;
      $('#flv-f-bio').value = opts.draft.bio;
      $('#flv-f-interests').value = opts.draft.interests;
      $('#flv-f-city').checked = !!opts.draft.city;
      $('#flv-f-distance').checked = !!opts.draft.distance;
      rowsBox.innerHTML = opts.draft.links && opts.draft.links.length
        ? opts.draft.links.slice(0, 5).map(linkRowHtml).join('') : linkRowHtml(null); /* 133/8781 max 5 */
      syncLinkTools();
      ['flv-f-name', 'flv-f-bio', 'flv-f-interests'].forEach(function (id) {
        var f = document.getElementById(id);
        if (f) f.dispatchEvent(new Event('input', { bubbles: true }));
      });
    }
    focusSetupTarget(opts.focus || 'edit');
    $('#flv-f-cancel').addEventListener('click', function () {
      closeProfileEditor();
    });
    $('#flv-f-save').addEventListener('click', function (ev) {
      if (!$('#flv-f-name').value.trim()) return toast('Anzeigename darf nicht leer sein.');
      if (flagTrue(p.dating_visible) && !$('#flv-f-city').checked &&
          !confirm('Stadt ausblenden schaltet Dating aus und beendet deine Matches und Chats. Trotzdem speichern?')) return;
      ev.target.disabled = true;
      var cancelBtn = $('#flv-f-cancel'); if (cancelBtn) cancelBtn.disabled = true;
      /* Snapshot 66 (2063): waehrend des Speicherns keine weiteren
         Editor-Eingaben/Aktionen - sonst verwirft der Refresh
         neue Eingaben still oder Bild/Links laufen dagegen. */
      var saveLocked = Array.prototype.slice.call(
        slot.querySelectorAll('input, textarea, button'))
        .filter(function (x) { return !x.disabled; });
      saveLocked.forEach(function (x) { x.disabled = true; });
      var sentProfile = {
        display_name: $('#flv-f-name').value.trim(),
        bio: $('#flv-f-bio').value.replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n').trim() || null,
        interests: $('#flv-f-interests').value.trim() || null,
        show_city: $('#flv-f-city').checked,
        show_distance: $('#flv-f-distance').checked
      };
      api('/me/profile', { method: 'PATCH', body: sentProfile
      }).then(function (r) {
        /* Snapshot 56 (1074): Erfolg nur mit Server-Echo der
           gespeicherten Werte (Bio leer = null/''), kein Fake-Toast. */
        /* Snapshot 69 (2363): alle Echo-Quellen pruefen - ein
           widersprechendes user.-Echo darf kein Erfolg sein,
           auch wenn profile. passt (und umgekehrt). */
        /* Snapshot 79 (3363): Widerspruch auch oben/me/account
           zaehlt - eine passende profile-Quelle allein reicht
           nicht, wenn eine andere Quelle andere Werte meldet. */
        var echoFieldNames = ['display_name', 'bio', 'interests',
          'show_city', 'show_distance'];
        /* 3463: Profil-Echo auch aus Wrappern; massgeblich ist
           die erste Quelle mit allen Feldern, jede andere
           Quelle darf ihr nicht widersprechen. */
        var echoSrcs = echoSources(r).filter(function (x) {
          return echoFieldNames.some(function (f) { return f in x; });
        });
        var got = echoSrcs.filter(function (x) {
          return echoFieldNames.every(function (f) { return f in x; });
        })[0] || null;
        var normBio = function (v) {
          return v == null ? '' : String(v).replace(/\r\n?/g, '\n')
            .replace(/\n{3,}/g, '\n\n').trim();
        };
        var normList = function (v) {
          var seen = {}, out = [];
          String(v || '').split(',').forEach(function (x) {
            var k = x.trim().replace(/\s+/g, ' ').toLowerCase();
            if (k && !seen[k]) { seen[k] = true; out.push(k); }
          });
          return out.join(',');
        };
        var normName = function (v) {
          return String(v || '').trim().replace(/\s+/g, ' ');
        };
        var echoFieldOk = function (g, field) {
          if (!(field in g)) return true; /* Quelle ohne Feld: kein Widerspruch */
          if (field === 'display_name') return typeof g[field] === 'string' &&
            normName(g[field]) === normName(sentProfile.display_name);
          if (field === 'bio') return (g[field] == null ||
            typeof g[field] === 'string') &&
            normBio(g[field]) === normBio(sentProfile.bio);
          if (field === 'interests') return (g[field] == null ||
            typeof g[field] === 'string') &&
            normList(g[field]) === normList(sentProfile.interests);
          /* Snapshot 59 (1375): Schalter nur true/1 bzw. false/0. */
          return (g[field] === true || g[field] === 1 ||
              g[field] === false || g[field] === 0) &&
            (g[field] === true || g[field] === 1) === sentProfile[field];
        };
        var echoFields = ['display_name', 'bio', 'interests',
          'show_city', 'show_distance'];
        if (echoForeignAccount(r) ||
            !echoNoContradiction(r, ['ok']) || !got ||
            !echoFields.every(function (f) {
              return f in got && echoFieldOk(got, f); }) ||
            !echoSrcs.every(function (g) {
              return echoFields.every(function (f) {
                return echoFieldOk(g, f); }); })) {
          throw new Error('Server hat die Profilwerte nicht bestätigt. ' +
            'Bitte neu laden und prüfen.');
        }
        toast('Profil gespeichert.'); refresh('profile');
      })
        .catch(function (e) {
          ev.target.disabled = false;
          if (cancelBtn) cancelBtn.disabled = false;
          saveLocked.forEach(function (x) { x.disabled = false; });
          toast(e.message);
        });
    });
  }

  /* ---------- Snapshot 36: Wallet / Shop / Einstellungen / Admin ----------
     Nur echte Server-Endpunkte, keine erfundenen Zahlen: Fehler zeigen
     „–“/Hinweis statt 0. Guthaben wird NIE optimistisch gesenkt oder
     lokal gerechnet – angezeigt wird nur, was der Server zurückgibt
     Admin-Bereich
     wird nur gerendert, wenn /me für das EIGENE Konto can_admin meldet;
     öffentlich ist kein Rang erkennbar. */
  /* Snapshot 52 (651): Nur echte Zahlen/Zahlen-Strings zaehlen.
     null/''/true/Objekte sind unbekannt ('–'), nie erfundene 0/1 -
     sonst wuerde z. B. coins:null per Number(null)=0 auf den
     als echtes Guthaben gezeigt. */
  function numVal(v) {
    if (typeof v === 'number') return isFinite(v) ? v : null;
    /* Snapshot 79 (3365): '1e3'/'0x10'/'0b101' ist kein Betrag/
       keine Entfernung - nur echte Dezimal-Schreibweise. */
    if (typeof v === 'string' &&
        /^[+-]?\d+(\.\d+)?$/.test(v.trim())) {
      return Number(v.trim());
    }
    return null;
  }
  function fmtNum(v) {
    var n = numVal(v);
    /* 132/8682: negativ ist kein Stand/Preis/Zaehler. */
    if (n != null && n < 0) return '…'; /*146/10061 Zahlen kein '-'*/
    /* 129/8341 Overflow: >MAX_SAFE ehrlich unbekannt statt gerundeter Riesen-Zahl */
    if (n != null && Math.abs(n) > Number.MAX_SAFE_INTEGER) return '…';
    if (n === 0) n = 0; /* 125/7942: -0 ist 0, nie negativ zeigen */
    if (n == null) return '…';
    var s = n.toLocaleString('de-DE',
      { maximumFractionDigits: 15 }); /* 5754: Kleinststand != 0 */
    /* 122/7642: 4e-16 rundete auf '0', obwohl Stand >0 und
       bis exakt 0 benutzbar - ehrlich als Kleinstbetrag. */
    return n !== 0 && (s === '0' || s === '-0')
      ? plainAmountString(n).replace('.', ',') : s;
  }
  function fmtEur(v) {
    var n = numVal(v);
    /* 132/8682: unbekannt (null/NaN/Text) war 0,00 EUR,
       weil Math.round(null*100)===0 - nie Fake-0. */
    if (n == null || n < 0) return '…';
    if (Math.abs(n) > Number.MAX_SAFE_INTEGER) return '…'; /* 129/8341 */
    if (n === 0 || Math.round(n * 100) === 0) n = 0; /* 125/7942 + 126/8042 kein -0,00 */
    return n.toLocaleString('de-DE',
      { style: 'currency', currency: 'EUR' });
  }
  function fmtDate(ts) {
    if (!ts) return '';
    /* 5859: Zahlen-Zeitstempel (Sekunden/Millisekunden) ist
       ein echtes Datum, kein leeres Feld. */
    if (typeof ts === 'number' && isFinite(ts) && ts > 0) {
      var nd = new Date(ts < 1e12 ? ts * 1000 : ts);
      return isNaN(nd) ? '' : nd.toLocaleString('de-DE',
        { day: '2-digit', month: '2-digit', year: 'numeric',
          hour: '2-digit', minute: '2-digit' });
    }
    if (typeof ts !== 'string') return '';
    var d = new Date(String(ts).replace(' ', 'T') +
      (/Z|[+-]\d\d:?\d\d$/.test(ts) ? '' : 'Z'));
    return isNaN(d) ? '' : d.toLocaleString('de-DE',
      { day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit' });
  }
  function signed(v) {
    var n = numVal(v);
    if (n == null || n === 0) return null;
    return (n > 0 ? '+' : '−') + fmtNum(Math.abs(n));
  }
  /* Snapshot 101 (5551): Diamanten sind serverseitig REAL -
     Bruchteile (z. B. 10,5 aus Geschenk-Anteilen) sind echtes
     Guthaben, kein '-'. Coins bleiben ganze Zahlen. Negativ/
     Exponent/Hex ist nie ein Stand. */
  function decVal(v) {
    /* 124/7842: Kleinst-String darf nicht echtes 0 werden. */
    var strNonZero = typeof v === 'string' && /[1-9]/.test(v);
    if (typeof v === 'string') {
      var dt = v.trim();
      /* 126/8042: '5.'/'5,' ist derselbe volle Stand 5. */
      if (/^[+-]?\d+[.,]$/.test(dt)) dt = dt.slice(0, -1);
      /* 111/6552: eindeutige dt. Schreibweise ist derselbe
         volle Stand/Preis (6.711.409.396, 1.000,5, 1 000,
         10,5, ,5) - sonst Wallet unbenutzbar/'-'. Ein
         einzelner Punkt bleibt Dezimalpunkt (10.500=10,5). */
      if (/^[+-]?(\d{1,3}([.\u00a0\u202f ]\d{3}){2,}|\d{1,3}([.\u00a0\u202f ]\d{3})+,\d+|\d{1,3}([\u00a0\u202f ]\d{3})+|\d+,\d+|[,\.]\d+)$/
          .test(dt)) {
        v = parseAmountInput(dt, true);
        if (!isFinite(v)) return null;
      } else if (/^[+-]?(\d+(\.\d*)?|\.\d+)[eE][+-]?\d+$/.test(dt)) {
        /* 129/8341 Legacy-Exponent-Text ('6.711409396e9') = derselbe
           volle Stand wenn exakt sicher; Overflow unbekannt. */
        v = Number(dt);
        if (!isFinite(v) || Math.abs(v) > Number.MAX_SAFE_INTEGER) return null;
      } else {
        if (!/^[+-]?\d+(\.\d+)?$/.test(dt)) return null;
        /* 129/8341 Bruchteil an Safe-Grenze rundete still -> unbekannt */
        var intPart = dt.replace(/^[+-]/, '').split('.')[0];
        if (intPart.length >= 15 && /\.\d*[1-9]/.test(dt)) return null;
        v = Number(dt);
      }
    }
    if (strNonZero && v === 0) return null; /* 124/7842 */
    if (v === 0) v = 0; /* 125/7942: -0 -> echtes 0 */
    return typeof v === 'number' && isFinite(v) &&
      Math.abs(v) <= Number.MAX_SAFE_INTEGER ? v : null;
  }
  /* 5653: deutscher Betrag: Tausender-Punkte/Leerzeichen und
     Komma-Dezimal (1.000 = 1000, 1.000,5 = 1000,5, 10,5 = 10,5);
     Punkt-Dezimal nur wenn keine Tausender-Gruppe (10.5).
     Exponent/Hex bleibt ungueltig. Vorzeichen optional. */
  function parseAmountInput(raw, signedOk) {
    var rawT = String(raw == null ? '' : raw).trim();
    /* 5755: Leerzeichen nur als Tausender-Gruppen (1 000 000),
       '10 5' wird nicht still zu 105. ,5/.5/5,/5. gehen auch. */
    var signPart = /^[+-]/.test(rawT) ? rawT[0] : '';
    var bodyPart = signPart ? rawT.slice(1) : rawT;
    if (/[\s\u00a0\u202f]/.test(bodyPart) &&
        !/^\d{1,3}([ \u00a0\u202f]\d{3})+([,.]\d*)?$/.test(bodyPart)) {
      return NaN;
    }
    var t = rawT.replace(/[\s\u00a0\u202f]/g, '');
    if (/^[+-]?[,.]\d+$/.test(t)) {
      t = t.replace(/([+-]?)[,.]/, '$10.');
    } else if (/^[+-]?\d+[,.]$/.test(t)) t = t.slice(0, -1);
    var sign = '';
    if (t[0] === '+' || t[0] === '-') {
      if (!signedOk && t[0] === '-') return NaN;
      sign = t[0]; t = t.slice(1);
    }
    if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) {
      t = t.replace(/\./g, '').replace(',', '.');
    } else if (/^\d+(,\d+)?$/.test(t)) {
      t = t.replace(',', '.');
    } else if (!/^\d+\.\d+$/.test(t)) return NaN;
    var n = Number(sign + t);
    if (n === 0 && /[1-9]/.test(rawT)) return NaN; /* 124/7842 */
    return isFinite(n) ? n : NaN;
  }
  /* 5653: Max-Betrag ohne Exponent (String(0.0000001)='1e-7'
     war im Feld ungueltig, Rest nie tauschbar). */
  function plainAmountString(v) {
    var t = String(v);
    var m = /^(-?\d+)(?:\.(\d+))?[eE]([+-]?\d+)$/.exec(t);
    if (!m) return t;
    var digits = m[1].replace('-', '') + (m[2] || '');
    var point = m[1].replace('-', '').length + Number(m[3]);
    var out;
    if (point <= 0) out = '0.' + '0'.repeat(-point) + digits;
    else if (point >= digits.length) {
      out = digits + '0'.repeat(point - digits.length);
    } else out = digits.slice(0, point) + '.' + digits.slice(point);
    return (m[1][0] === '-' ? '-' : '') + out;
  }
  /* Snapshot 60 (1463-1466): Flags nur als echtes true/1 - ein
     String 'false' ist nie aktiv/offen/aktuell/gekuerzt. */
  function flagTrue(v) { return v === true || v === 1; }
  /* 129/8342+8343 Legacy-DB-Flags wie Backend: '1'/'true'/'yes'/
     'ja'/'on'/'aktiv' gesetzt, '0'/'false'/'off' nie. Nur Admin/
     Bot-Erkennung, Premium/Dating bleiben strikt true/1. */
  function legacyAdminFlag(v) {
    return v === true || v === 1 || (typeof v === 'string' &&
      ['1','1.0','true','yes','ja','on','an','y','enabled','aktiv']
        .indexOf(v.trim().toLowerCase()) !== -1);
  }
  function legacyBotFlag(v) {
    if (v === true || (typeof v === 'number' && isFinite(v) && v > 0)) return true;
    if (typeof v !== 'string') return false;
    var t = v.trim().toLowerCase();
    return ['true','yes','ja','on','an','enabled','aktiv','y','active','wahr','t']
        .indexOf(t) !== -1 ||
      (/^[+]?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(t) && Number(t) > 0);
  }
  /* 129/8343 Bot nie verstecken: Legacy-Flag, Alias-Felder,
     verschachtelte Person, reservierte Seed-Namen TestBot1..50/
     FlivantoTestBot (Trenner/Vollbreite/Zero-Width egal). */
  function isTestBotUser(u, depth) {
    if (!u || typeof u !== 'object' || (depth || 0) > 3) return false;
    if (['is_test_bot','test_bot','is_bot','host_is_test_bot',
         'sender_is_test_bot','owner_is_test_bot','creator_is_test_bot']
        .some(function (f) { return legacyBotFlag(u[f]); })) return true;
    var nameKey = strVal(u.username).normalize('NFKC')
      .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '')
      .toLowerCase().replace(/[._\-\s]+/g, '');
    if (/^(testbot|flivantotestbot)\d*$/.test(nameKey)) return true;
    return ['user','profile','sender','author','host','owner','creator',
      'from','partner','other_user'].some(function (k) {
        return isTestBotUser(u[k], (depth || 0) + 1); });
  }
  /* Snapshot 95 (4953): Ablauf nur als echtes Zukunftsdatum oder
     ausdruecklich null/fehlend (unbefristet). 0/false/''/Zahl ist
     kein Lifetime-Beweis - sonst waere Premium/Inventar ewig aktiv. */
  function expiryTime(v) {
    /* 111/6553: echter Epoch-Zeitstempel (s/ms) ist ein
       Ablauf; kleine Zahlen/0 bleiben kein Beweis. */
    if (typeof v === 'number' && isFinite(v) && v > 1e9) {
      return v < 1e12 ? v * 1000 : v;
    }
    /* 5052: nur echtes ISO/SQLite-Datum mit gueltigem Kalender-
       tag - '2999', 'Jan 1 2999', '2028-02-30' (wird sonst
       01.03.), '2999-01-01junk' ist kein Ablauf-Beweis. */
    if (typeof v !== 'string') return NaN;
    var m = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?\s*(Z|[+-]\d{2}:?\d{2})?)?$/
      .exec(v.trim());
    if (!m) return NaN;
    var base = Date.UTC(+m[1], +m[2] - 1, +m[3],
      +(m[4] || 0), +(m[5] || 0), +(m[6] || 0),
      m[7] ? +((m[7] + '00').slice(0, 3)) : 0);
    var chk = new Date(base);
    if (chk.getUTCFullYear() !== +m[1] ||
        chk.getUTCMonth() !== +m[2] - 1 ||
        chk.getUTCDate() !== +m[3] ||
        chk.getUTCHours() !== +(m[4] || 0) ||
        chk.getUTCMinutes() !== +(m[5] || 0) ||
        chk.getUTCSeconds() !== +(m[6] || 0)) return NaN;
    if (!m[8] || m[8] === 'Z') return base;
    var off = /^([+-])(\d{2}):?(\d{2})$/.exec(m[8]);
    if (!off || +off[2] > 14 || +off[3] > 59) return NaN;
    return base - (off[1] === '+' ? 1 : -1) *
      (+off[2] * 60 + +off[3]) * 60000;
  }
  function expiryOk(v) {
    return v === null || v === undefined ||
      expiryTime(v) > Date.now();
  }
  /* 5851-5856: gesunde Wrapper-Formen (data/result/response/
     payload) gelten ueberall gleich - vorher kannten nur Abos
     response/payload, Profil/Wallet/Shop/Admin/Support zeigten
     bei gesunder Antwort einen Ladefehler. Oberes Feld gewinnt,
     Wrapper fuellt nur Fehlendes. */
  function wrapField(r, field) {
    if (!r || typeof r !== 'object') return undefined;
    if (r[field] !== undefined) return r[field];
    var wraps = [r.data, r.result, r.response, r.payload];
    for (var i = 0; i < wraps.length; i++) {
      var w = wraps[i];
      if (w && typeof w === 'object' && !Array.isArray(w) &&
          w[field] !== undefined) return w[field];
    }
    return undefined;
  }
  function wrapList(r, field) {
    var v = wrapField(r, field);
    return Array.isArray(v) ? v : null;
  }
  function isTrunc(r) { return flagTrue(wrapField(r, 'truncated')); }
  /* Snapshot 88 (4251/4252): Premium hebt das Profil hervor,
     die Basis bleibt gratis. Plan nur aus echten Serverdaten
     (/me/subscriptions bzw. premium-Flag) - Ladefehler oder
     fremdes Echo heisst unbekannt (null), nie 'Basis' geraten.
     Aktiv nur true/1, nicht abgelaufen, bekanntes Premium-Item. */
  function subsPremiumList(r) {
    /* 108/6255: Abo-Liste auch subscriptions/items/nackter
       Wrapper - sonst galt Premium als Basis/unbekannt.
       110/6455: zwei Listen mit Widerspruch (premium:[] +
       subscriptions:[aktiv]) = unbekannt, nie Basis raten. */
    var fields = ['premium', 'subscriptions', 'items',
      'entitlements', 'memberships_premium'];
    var list = readList(r, fields);
    if (!list) return null;
    var sigs = [];
    [r, r && r.data, r && r.result, r && r.response, r && r.payload]
      .forEach(function (o) {
        if (!o || typeof o !== 'object' || Array.isArray(o)) return;
        fields.forEach(function (f) {
          if (Array.isArray(o[f])) {
            var s = JSON.stringify(o[f]);
            if (sigs.indexOf(s) < 0) sigs.push(s);
          }
        });
      });
    return sigs.length > 1 ? null : list;
  }
  function planStateFromSubs(r) {
    var premList = subsPremiumList(r); /* 5557 */
    if (!readOk(r) || !premList) return null;
    var until = null, active = false, uncertain = false; /* 123/7744 */
    arrOf(premList).forEach(function (x) {
      var known = isPremiumItem(x); /* 5051 + 107/6155 */
      /* 110/6455: aktiv/Ablauf/Menge auch unter Alias
         (is_active/status, ends_at/until, count) - Basis
         bleibt gratis, Premium nur Extra. */
      /* 111/6553: Alias-Widerspruch (active:false +
         is_active:true, Status expired, Ablauf-Aliase
         verschieden) ist kein Premium-Beweis. Basis gratis. */
      var actVals = [x.active, x.is_active].filter(
        function (a) { return a !== undefined && a !== null; });
      var actOff = actVals.some(function (a) {
        return a === false || a === 0 ||
          (typeof a === 'string' &&
           /^(false|0|off|aus|no|nein|inactive|expired)$/i
             .test(a.trim()));
      }) || /^(expired|inactive|cancelled|canceled|closed|aus|off)$/
        .test(normField(x.status));
      var act = !actOff && (actVals.some(flagTrue) ||
        /^(active|aktiv|premium)$/.test(normField(x.status)));
      var expVals = [x.expires_at, x.ends_at, x.until,
        x.valid_until, x.expiry, x.end_at, x.expiry_date,
        x.expire_at, x.valid_to].filter(function (a) {
          return a !== undefined && a !== null; });
      var expTimes = expVals.map(expiryTime);
      if (expTimes.some(function (t) {
            return !isFinite(t) || t !== expTimes[0]; })) {
        if (known) uncertain = true; return;
      }
      var exp = expVals.length ? expVals[0] : undefined;
      var qtyVals = [x.quantity, x.count, x.amount].filter(
        function (a) { return a !== undefined && a !== null; });
      if (qtyVals.some(function (a) {
            return intVal(a) !== intVal(qtyVals[0]); })) {
        if (known) uncertain = true; return;
      }
      var qty = qtyVals.length ? qtyVals[0] : undefined;
      /* 123/7744: Premium-Zeile ohne klares An/Aus
         (fehlend/'maybe'/An+Aus zugleich) ist
         unbekannt, nicht Basis geraten. Klar
         abgelaufen/aus bleibt Basis. */
      if (known && actOff && actVals.some(flagTrue)) {
        uncertain = true; return;
      }
      if (!known || !act) {
        if (known && !actOff) uncertain = true;
        return;
      }
      if (qty != null && !(intVal(qty) > 0)) {
        if (intVal(qty) == null) uncertain = true;
        return;
      }
      /* 135 wie Backend 134: Premium ohne Ablaufdatum ist
         kein 'für immer' - unbekannt, Basis bleibt gratis. */
      if (exp === undefined) { uncertain = true; return; }
      if (!expiryOk(exp)) return;
      var t = expiryTime(exp);
      active = true;
      if (isFinite(t) && (until == null || t > until)) until = t;
    });
    if (!active && (uncertain || isTrunc(r))) return null; /* 124/7844 gekuerzt=unbekannt */
    return { premium: active, until: until };
  }
  /* 5151: 'false'/'0'/'off'/-1 in me ODER Profil ist ein
     ausdrueckliches Aus und schlaegt ein true in der anderen
     Quelle; ein mitgeliefertes Premium-Ablaufdatum muss echt
     und zukuenftig sein, sonst kein Goldring (Basis gratis). */
  function premiumFlagPlan(me, pv) {
    var vals = [me && me.premium, me && me.is_premium,
      pv && pv.premium, pv && pv.is_premium,
      /* 108/6255: dieselben Premium-Extras-Flags wie Shop */
      me && me.premium_active, pv && pv.premium_active,
      me && me.extras_premium, pv && pv.extras_premium,
      me && me.has_premium, pv && pv.has_premium];
    [me, pv].forEach(function (o) {
      if (!o) return;
      ['plan', 'tier', 'premium_plan', 'subscription_plan']
        .forEach(function (f) {
          var v = normField(o[f]);
          if (/^premium[\s_-]+(off|expired|inactive|cancelled|canceled|disabled|aus)$/.test(v)) vals.push(false);
          else if (/^premium([_\-+\s]|\d|$)/.test(v)) vals.push(true);
          else if (/^(basis|basic|free|gratis)$/.test(v)) {
            vals.push(false);
          }
        });
    });
    var off = vals.some(function (v) {
      return v === false || v === 0 || v === -1 ||
        (typeof v === 'string' &&
         /^(false|0|0\.0|-1|no|nein|off|aus|disabled|inactive|expired|none|basis|basic|free|gratis)$/i.test(v.trim()));
    }); /* 110/6455 */
    /* 123/7744: An + Aus zugleich ist Widerspruch =
       unbekannt, nie still Basis (planHeroHtml zeigt
       ehrlich 'unbekannt' statt leer/Basis geraten). */
    if (off && vals.some(flagTrue)) return { unknown: true };
    if (off || !vals.some(flagTrue)) return null;
    var until = null, bad = false;
    [me, pv].forEach(function (o) {
      if (!o) return;
      ['premium_until', 'premium_expires_at', 'premium_expiry',
       'premium_ends_at', 'premium_valid_until',
       'premium_end_at', 'premium_expire_at',
       /* 126/8044: Ablauf auch expiry_date/end_date/valid_to */
       'premium_expiry_date', 'premium_end_date',
       'premium_valid_to', 'premium_expire_date'].forEach(function (f) {
        if (o[f] === undefined || o[f] === null) return;
        var t = expiryTime(o[f]);
        if (!isFinite(t) || t <= Date.now()) bad = true;
        else if (until == null || t < until) until = t;
      });
    });
    return bad ? null : { premium: true, until: until };
  }
  function planHeroHtml(plan) {
    /* 115/6956: Premium-Stand unbekannt (Abo-Ladefehler/
       Widerspruch) ehrlich zeigen statt leer - nie 'Basis'
       oder 'Premium' raten. Basis bleibt gratis, Premium
       nur Extra, Echtgeld aus; Retry laedt das Profil neu. */
    if (!plan || plan.unknown) return '<div class="flv-plan flv-plan-basis">' +
      '<span class="flv-plan-pill">⭐ Premium ?</span>' +
      '<span>Status unbekannt · Basis gratis.</span>' +
      '<button type="button" class="flv-btn sm alt" ' +
      'data-profile-retry>Erneut</button></div>'; /*153/11965 kurz*/
    if (plan.premium) {
      return '<div class="flv-plan flv-plan-premium">' +
        '<span class="flv-plan-pill">⭐ Premium</span>' +
        '<span>Extras aktiv' + /* 142/9627 */
        (plan.until ? ' · bis ' +
          esc(fmtDate(new Date(plan.until).toISOString()).split(',')[0])
          : '') + '.</span>' +
        /* 139/9354: auch mit aktivem Premium sind die
           Extras/Verlaengerung erreichbar (kein Sackgassen-
           Kopf), Basis bleibt gratis, Echtgeld aus. */
        '<button type="button" class="flv-btn sm alt" ' +
        'id="flv-plan-premium-btn">⭐ Extras</button></div>'; /*153/11965*/
    }
    return '<div class="flv-plan flv-plan-basis">' +
      '<span class="flv-plan-pill">Basis · gratis</span>' +
      '<span>Premium nur Extra.</span>' + /* 142/9627 */
      '<button type="button" class="flv-btn sm" ' +
      'id="flv-plan-premium-btn">⭐ Premium</button></div>'; /*153/11965*/
  }
  function openPremiumShop() {
    /* 4252: direkt in die Premium-Kategorie, Katalog laedt lazy.
       140/9454: alte Suche/'nur bezahlbare' darf die Extras
       nicht verstecken (leere Sackgasse trotz Katalog). */
    shopState.category = 'premium';
    shopState.q = '';
    shopState.affordable = false;
    var body = document.querySelector('#flv-shop-acc .flv-acc-body');
    if (body && shopState.catalog &&
        shopState.catalog._owner === ownKey()) renderShop(body);
    openSection('shop');
  }
  function applyPlanHero(plan) {
    var hero = document.querySelector('.flv-hero');
    var slot = document.getElementById('flv-plan-slot');
    if (!hero || !slot) return;
    /* 115/6956: plan=null ist unbekannt - alter Basis-/
       Premium-Stand im Kopf darf nicht stehen bleiben. */
    hero.classList.toggle('flv-hero-premium',
      !!(plan && plan.premium));
    slot.innerHTML = planHeroHtml(plan);
    var b = document.getElementById('flv-plan-premium-btn');
    if (b) b.addEventListener('click', openPremiumShop);
    slot.querySelectorAll('[data-profile-retry]')
      .forEach(function (rb) {
        rb.addEventListener('click', function () {
          rb.disabled = true; loadProfile();
        });
      });
  }
  /* Snapshot 88 (4254): Gratis-Basis-Artikel (Preis ausdruecklich
     0, kein positiver Zweitpreis) sind enthalten, kein Kauf -
     ein 0-Kauf wuerde serverseitig abgelehnt. Geschenke bleiben
     Live-only, purchasable:false bleibt unkaufbar. */
  /* Snapshot 93 (4753): Premium auch per premium_*-ID erkennen
     (Badge/Kauf-Hervorhebung wie planStateFromSubs), nicht nur
     Kategorie - und Premium ist nie 'Gratis Basis enthalten'. */
  function isPremiumItem(i) {
    /* 5051/5152: eine Quelle fuer Plan/Abo/Shop - auch
       premium-plus/premium+/premium30d sind dasselbe Premium,
       'not_premium'/'premiumx' (ohne Zahl/Trenner) ist es nicht.
       107/6155: auch extras_premium/goldring-premium, tier/plan
       'premium' und echtes premium-Flag am Artikel/Abo. */
    if (!i || typeof i !== 'object') return false;
    /* 110/6455: ausdrueckliches Premium-Aus + Premium-ID/
       Kategorie ist Widerspruch, nie Premium raten; Basis-
       Tier + Premium-ID ebenso. category_id/sku/slug zaehlen. */
    /* 121/7543: dieselben Premium-Felder wie
       premiumFlagPlan (extras_premium/has_premium/
       premium_plan/subscription_plan) - sonst war ein
       Premium-Extra mit nur diesem Flag kein Premium
       und konnte als Gratis-Basis etikettiert werden. */
    /* 124/7843: premium_off/expired ist AUS, nie Premium. */
    var premOffField = [i.tier, i.plan, i.type, i.premium_plan,
      i.subscription_plan, i.category, i.category_id, i.id,
      i.item_id, i.sku, i.slug, i.name, i.title, i.subtitle,
      i.label].some(function (v) { /* 126/8043 */
        return /premium[\s_-]+(off|expired|inactive|cancelled|canceled|disabled|aus)([\s_-]|$)/.test(normField(v) || strVal(v).toLowerCase());
      });
    if (premOffField) return false;
    var tiers = [i.tier, i.plan, i.type, i.premium_plan,
      i.subscription_plan].map(normField).filter(Boolean);
    var tierPrem = tiers.some(function (x) {
      return /^premium([_\-+\s]|\d|$)/.test(x); /* 122/7643 premium30d wie premiumFlagPlan */
    });
    var tierBasis = tiers.some(function (x) {
      return /^(basis|basic|free|gratis)$/.test(x);
    });
    if (tierPrem && tierBasis) return false;
    /* 119/7344: category_id/sku/slug zaehlen auch NEBEN
       category/id (nicht nur als Fallback) - sonst war ein
       Premium-Extra als Basis/Gratis etikettiert. */
    var cats = [i.category, i.category_id].map(normField)
      .filter(Boolean);
    var ids = [i.id, i.item_id, i.itemId, i.sku, i.slug]
      .map(function (v) { return strVal(v).trim().toLowerCase(); })
      .filter(Boolean);
    var tok0 = function (v) {
      /* 126/8043: PremiumExtra/PremiumAbo ist Premium,
         'ohne/kein Premium' ist es ausdruecklich nicht. */
      return !/(^|[_\-+])(not|no|non)[_-]premium/.test(v) &&
        !/(ohne|kein|keine|not|no|non)[\s_-]*premium/.test(v) &&
        /(^|[_\-+\s])premium([_\-+\s]|\d|$|extra|plus|abo|paket|bundle|goldring)/.test(v);
    };
    /* 125/7944: Premium auch nur im Namen/Titel ist
       Premium-Extra, nie Gratis-Basis (Basis bleibt frei). */
    var namePrem = [i.name, i.title, i.subtitle, i.label].map(function (v) { /* 126/8043 */
      return strVal(v).trim().toLowerCase();
    }).some(tok0);
    var named = tierPrem || cats.some(tok0) || ids.some(tok0) ||
      namePrem;
    var flagStr = function (x) { return typeof x === 'string' &&
      /^(true|1|yes|ja|on)$/i.test(x.trim()); }; /* 126/8043 */
    var flagOn = flagTrue(i.premium) || flagTrue(i.is_premium) ||
      flagTrue(i.premium_active) || flagTrue(i.extras_premium) ||
      flagTrue(i.has_premium) || flagStr(i.premium) ||
      flagStr(i.is_premium) || flagStr(i.premium_active) ||
      flagStr(i.extras_premium) || flagStr(i.has_premium);
    /* 118/7252: Basis-Tier + Premium-ID/Kategorie ist
       Widerspruch (110/6455) - nie Premium raten. */
    /* 119/7344: Basis-Tier + Premium-Flag ist ebenso
       Widerspruch, Premium-Aus neben Premium-An auch -
       nie Premium raten, Basis bleibt gratis. */
    if (tierBasis && (named || flagOn)) return false;
    var flagOff = [i.premium, i.is_premium, i.premium_active,
      i.extras_premium, i.has_premium] /* 121/7543 */
      .some(function (x) {
        return x === false || x === 0 ||
          (typeof x === 'string' &&
           /^(false|0|off|aus|no|nein|inactive|expired)$/i.test(x.trim()));
      });
    if (flagOff && (named || flagOn)) return false;
    if (flagOn) return true;
    if (tierPrem) return true;
    return cats.some(tok0) || ids.some(tok0) || namePrem;
  }
  /* 123/7743: Filter-Extras sind raus - ein Katalog-
     Artikel als (Gesichts-/Beauty-/Face-)Filter ist
     nie kaufbar/Inventar/Premium-Extra, Basis bleibt
     gratis. Shop-Suche/Sortierung ist kein Artikel. */
  function isFilterItem(i) {
    if (!i || typeof i !== 'object') return false;
    var fields = [i.category, i.category_id, i.id, i.item_id,
      i.sku, i.slug, i.type, i.tier, i.name, i.title,
      i.subtitle, i.label, i.description] /* 125/7943 */
      .map(function (v) { return strVal(v).toLowerCase(); })
      .join(' ');
    return /(^|[^a-zäöüß])(gesichts|beauty|face)?[\s_-]*filters?(paket|set|pack|bundle|box)?([^a-zäöüß]|$)/
      .test(fields) ||
      /* 126/8043: Filtereffekte/Beauty-Effekte sind Filter. */
      /(filter(effekt|effekte|extra|extras)|(gesichts|beauty|face)[\s_-]*effekte?)([^a-zäöüß]|$)/
        .test(fields) ||
      /(^|[\s_-])(gesichtsfilter|beautyfilter|facefilter|filterpaket|filterset|filterpack)(paket|set|pack)?([\s_-]|$)/
        .test(fields); /* 124/7843 */
  }
  /* 110/6454: purchasable auch 'true'/'1'/1.0, Widerspruch
     mit buyable/is_purchasable = nicht kaufbar. */
  function purchasableOk(i) {
    var vals = [i && i.purchasable, i && i.buyable,
      i && i.is_purchasable].filter(function (x) {
        return x !== undefined && x !== null;
      });
    if (!vals.length) return true;
    var on = vals.some(function (x) {
      return x === true || x === 1 ||
        (typeof x === 'string' && /^(true|1|yes|ja)$/i.test(x.trim()));
    });
    var off = vals.some(function (x) {
      return !(x === true || x === 1 ||
        (typeof x === 'string' && /^(true|1|yes|ja)$/i.test(x.trim())));
    });
    return on && !off;
  }
  /* 110/6459: kaputter/negativer Preis ist nie Gratis-Basis. */
  function priceBad(item, cur) {
    return priceSources(item, cur).some(function (raw) {
      if (raw === undefined || raw === null) return false;
      var r = (typeof raw === 'string' && /^\d+,\d+$/.test(raw.trim()))
        ? raw.trim().replace(',', '.') : raw;
      var n = decVal(r);
      return n == null || n < 0;
    });
  }
  function isFreeBasisItem(i) {
    if (!i || typeof i !== 'object' || isPremiumItem(i) ||
        isFilterItem(i)) return false; /* 126/8043 Filter nie Basis */
    if (isLiveGiftItem(i)) return false;
    /* 108/6259: Basis gratis heisst kein Echtgeld-Preis -
       price_eur/fiat/stripe-Feld macht nie 'gratis enthalten'
       (Echtgeld aus, Premium nur Extras). */
    if (Object.keys(i).some(function (k) {
      var v = i[k];
      return v !== undefined && v !== null && v !== 0 &&
        v !== '0' && v !== false && v !== '' &&
        /(eur|usd|gbp|chf|fiat|cash|stripe|paypal|klarna|sepa|billing|checkout|payment)/i
          .test(k);
    })) return false;
    /* 107/6159: Basis-Kategorie ohne positiven Preis ist in der
       Basis gratis enthalten (auch purchasable:false = kein
       Kauf noetig, nicht unsichtbar). Premium/Geschenk nie. */
    var cat = normField(i.category) ||
      normField(i.category_id); /* 118/7253 */
    var basisCat = /^(basis|basic|free|gratis|grundfunktionen|included|standard)$/.test(cat) ||
      flagTrue(i.included_in_basis) || flagTrue(i.free_basis);
    if (!purchasableOk(i) && !basisCat) return false; /* 110/6454 */
    /* 110/6459: verschachteltes Fiat ({price:{eur:5}}) und
       kaputter Preis machen nie 'gratis enthalten'. */
    var nestedFiat = ['price', 'prices', 'cost', 'costs'].some(
      function (k) {
        var o = i[k];
        return o && typeof o === 'object' && !Array.isArray(o) &&
          Object.keys(o).some(function (g) {
            return o[g] !== undefined && o[g] !== null &&
              o[g] !== 0 && o[g] !== '0' && o[g] !== false &&
              /(eur|usd|gbp|chf|fiat|cash|stripe|paypal|klarna|sepa|billing|checkout|payment|cents?)/i.test(g);
          });
      });
    if (nestedFiat || priceBad(i, 'coins') ||
        priceBad(i, 'diamonds')) return false;
    return priceOf(i, 'coins') == null &&
      priceOf(i, 'diamonds') == null &&
      (priceZero(i, 'coins') || priceZero(i, 'diamonds') ||
       basisCat); /* 5656 + 107/6154/6159 */
  }
  /* 141/9554: Premium-Extra mit ausdruecklich Preis 0
     ist kein Gratis-Basis-Artikel, darf aber nicht
     unsichtbar sein (leere Premium-Sackgasse trotz
     Katalog) - sichtbar ohne Kauf-Knopf. */
  function premiumZeroItem(i) {
    return !!i && typeof i === 'object' && isPremiumItem(i) &&
      priceOf(i, 'coins') == null &&
      priceOf(i, 'diamonds') == null &&
      (priceZero(i, 'coins') || priceZero(i, 'diamonds'));
  }
  /* Snapshot 61 (1565): ganze Betraege nur als Zahl oder reine
     Ziffernfolge - '1e3'/'0x10' ist kein Guthaben/Preis/Zaehler. */
  function intVal(v) {
    if (typeof v === 'string') {
      if (!/^[+-]?\d+$/.test(v.trim())) return null;
      v = Number(v.trim());
    }
    return typeof v === 'number' && Number.isSafeInteger(v) ? v : null;
  }
  /* 107/6151: Zaehler auch als deutsche Tausender-Schreibweise
     ('1.000'/'1 000') oder '12.0' - sonst '-' statt echter Zahl.
     Exponent/Hex/negativ bleibt ungueltig. */
  function countVal(v) {
    var n = intVal(v);
    if (n != null) return n;
    if (typeof v === 'string') {
      var t = v.trim();
      if (/^\+?\d{1,3}([. \u00a0\u202f]\d{3})+$/.test(t)) {
        /* 108/6251 + 111/6551: auch '+1.000'. */
        return intVal(t.replace(/^\+/, '')
          .replace(/[. \u00a0\u202f]/g, ''));
      }
      if (/^\+\d+$/.test(t)) return intVal(t.slice(1)); /* 108/6251 */
      /* 110/6451: '+12,0'/'1.000,0'/'12.' sind dieselbe ganze
         Zahl, sonst '-' trotz gesunder Zahl. */
      if (/^\+?\d+[.,]0+$/.test(t)) {
        return intVal(t.replace(/^\+/, '').split(/[.,]/)[0]);
      }
      if (/^\+?\d{1,3}([. \u00a0\u202f]\d{3})+[.,]0+$/.test(t)) {
        return intVal(t.replace(/^\+/, '').split(/[.,]0+$/)[0]
          .replace(/[. \u00a0\u202f]/g, ''));
      }
      if (/^\+?\d+\.$/.test(t)) return intVal(t.replace(/^\+|\.$/g, ''));
    }
    return null;
  }
  function fmtCount(v) {
    var n = countVal(v); /* 122/7641 dt. Tausender wie statsFrom */
    return n != null && n >= 0 ? fmtNum(n) : '…'; /*146/10061*/
  }
  /* Snapshot 101 (5551): Coins ganz, Diamanten auch Bruchteil,
     nie negativ - sonst unbekannt ('–'), nie Guthaben. */
  function balVal(v, cur) {
    /* 5651: Coins wie Diamanten auch Bruchteil, nie negativ -
       sonst stuende ein echter Stand als '-' und waere
       unbenutzbar (kein Schutz, alles benutzbar bis 0).
       109/6354: Komma-Stand ('10,5') und Container
       ({total|count|value|amount:..}) sind derselbe volle
       Stand; negativ/Exponent/Hex bleibt unbekannt. */
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      var inner = ['total', 'count', 'value', 'amount', 'balance',
        'total_balance', 'current_balance'].filter( /* 126/8042 */
        function (g) { return v[g] !== undefined && v[g] !== null; });
      /* 110/6453: {total:5,count:5} ist derselbe volle Stand;
         Widerspruch bleibt unbekannt, nie Fake-0. */
      if (!inner.length) return null;
      var ivals = inner.map(function (g) { return balVal(v[g], cur); });
      if (ivals.some(function (x) { return x == null || x !== ivals[0]; })) {
        return null;
      }
      return ivals[0];
    }
    if (typeof v === 'string' && /^[+-]?\d+,\d+$/.test(v.trim())) {
      v = v.trim().replace(',', '.');
    }
    var n = (cur === 'diamonds' || cur === 'coins')
      ? decVal(v) : null;
    return n != null && n >= 0 ? n : null;
  }
  function walletObj(v) {
    return v && typeof v === 'object' && !Array.isArray(v) ? v : null;
  }
  /* 107/6153: Stand nur unter Alias (coins_balance & Co.) ist
     derselbe volle Stand - sonst war die Wallet unbenutzbar
     ('konnte nicht geladen'), obwohl alles bis 0 gehen muss.
     Widerspruch zwischen Aliasen = unbekannt (null). */
  /* 118/7251: available_* ist ein Split-Feld (wie spendable),
     kein Gesamtstand - es steht nur im Alt-Fallback unten,
     sonst loeschte ein niedrigeres Split-Feld neben dem
     vollen Stand die ganze Wallet als 'Widerspruch'
     (alles benutzbar bis 0, kein Schutz/Floor). Dazu die
     Aliase, die walletEchoConsistent schon kannte
     (balanceCoins/walletCoins/coin/coins_total), sonst war
     ein gesunder Stand nur unter Alias unbenutzbar. */
  var BAL_ALIAS = { coins: ['coins', 'coins_balance', 'coin_balance',
      'balance_coins', 'coinsBalance', 'coinBalance', 'balanceCoins',
      'total_coins', 'totalCoins', 'coins_total', 'coin',
      'wallet_coins', 'walletCoins', 'current_coins',
      'remaining_coins',
      /* 126/8042: Gesamtstand-Aliase coin_total & Co. */
      'coin_total', 'current_balance_coins', 'coins_current_balance',
      'wallet_balance_coins', 'total_balance_coins',
      'coins_wallet_balance'],
    diamonds: ['diamonds', 'diamonds_balance', 'diamond_balance',
      'balance_diamonds', 'diamondsBalance', 'diamondBalance',
      'balanceDiamonds', 'total_diamonds', 'totalDiamonds',
      'diamonds_total', 'diamond', 'wallet_diamonds',
      'walletDiamonds', 'current_diamonds',
      'remaining_diamonds',
      'diamond_total', 'current_balance_diamonds',
      'diamonds_current_balance', 'wallet_balance_diamonds',
      'total_balance_diamonds', 'diamonds_wallet_balance'] };
  function balAlias(w, cur) {
    if (!walletObj(w) || !BAL_ALIAS[cur]) return null;
    var seen = null, bad = false;
    BAL_ALIAS[cur].forEach(function (f) {
      if (!(f in w) || w[f] === undefined || w[f] === null) return;
      var n = balVal(w[f], cur);
      if (n == null || (seen != null && n !== seen)) bad = true;
      else seen = n;
    });
    if (bad || seen != null) return bad ? null : seen;
    /* 108/6253: nur spendable_/exchangeable_ da = voller Stand
       (kein Schutz/Floor, alles bis 0). Steht der echte Stand
       daneben, gewinnt er oben - ein niedrigeres Split-Feld
       senkt nie.
       119/7341: auch Suffix-Formen (coins_available,
       coins_spendable, free_coins) sind derselbe Stand, sonst
       war die Wallet trotz Guthaben unbenutzbar. Mehrere
       Split-Felder mit verschiedenen Werten vergiften nichts:
       der groesste ist der benutzbare Stand (alles bis 0),
       ein kaputtes Split-Feld neben einem gesunden ebenso
       wenig (wie 118/7251 beim Gesamtstand). */
    var alt = null;
    var sing = cur === 'coins' ? 'coin' : 'diamond';
    var cap = cur === 'coins' ? 'Coins' : 'Diamonds';
    ['spendable_' + cur, 'exchangeable_' + cur,
     'spendable' + cap, 'exchangeable' + cap,
     'usable_' + cur, 'available_' + cur,
     'usable' + cap, 'available' + cap,
     cur + '_available', cur + '_spendable',
     cur + '_usable', cur + '_exchangeable',
     sing + '_available', 'free_' + cur, 'unlocked_' + cur,
     'available_balance_' + cur, 'spendable_balance_' + cur,
     /* 123/7742: camelCase-/Free-Split (coinsAvailable,
        freeDiamonds, coins_free) ist derselbe volle
        Stand, sonst Wallet trotz Guthaben unbenutzbar;
        Gesamtstand oben gewinnt weiter, alles bis 0. */
     cur + 'Available', cur + 'Spendable', cur + 'Usable',
     cur + 'Exchangeable', 'free' + cap, 'unlocked' + cap,
     cur + '_free', sing + '_free', 'free_' + sing,
     cur + '_available_balance', 'balance_available_' + cur,
     'available' + cap + 'Balance', cur + 'AvailableBalance',
     cur + '_spendable_balance', 'spendable' + cap + 'Balance',
     cur + '_balance_available', cur + '_balance_spendable',
     cur + '_balance_free', 'free_balance_' + cur, /* 126/8042 */
     cur + '_free_balance', 'free' + cap + 'Balance']
      .forEach(
      function (f) {
        if (!(f in w) || w[f] === undefined || w[f] === null) return;
        var n = balVal(w[f], cur);
        if (n != null && (alt == null || n > alt)) alt = n;
      });
    return alt;
  }
  function normWallet(w) {
    if (!walletObj(w)) return w;
    var out = Object.assign({}, w);
    ['coins', 'diamonds'].forEach(function (cur) {
      var n = balAlias(w, cur);
      if (n != null) out[cur] = n;
    });
    return out;
  }
  /* Snapshot 66 (2066/2067/2070): Tausch/Kauf/Admin-Anpassung sind
     erst mit vollstaendigem Wallet-Echo (beide Staende echt) Erfolg -
     ein blosses ok ohne Echo loescht keinen Idempotency-Key und
     wird nie als gebucht behauptet. */
  function walletEchoOk(v) {
    var w = walletObj(v);
    return !!w && balAlias(w, 'coins') != null &&
      balAlias(w, 'diamonds') != null; /* 5551 + 107/6153 */
  }
  /* Snapshot 79 (3368): Alle Wallet-Quellen einer Antwort
     (wallet/user.wallet/me.wallet/account.wallet + Coins/
     Diamanten oben) muessen denselben Stand melden - ein
     Widerspruch ist kein Buchungs-/Lade-Beweis. */
  function walletEchoConsistent(r) {
    if (!r || typeof r !== 'object') return false;
    /* Snapshot 80 (3465): auch profile/owner/konto-Wallet und
       Wrapper (data/result/response/payload samt Unterobjekten
       und deren Coins/Diamanten oben) muessen denselben Stand
       melden - ein niedrigeres Zweit-Echo ist kein Beweis. */
    /* Snapshot 81 (3565): auch Coins/Diamanten direkt in
       user/me/account/profile/owner/konto und deren Wallet in
       Wrappern muessen denselben Stand melden - ein niedrigeres
       Zweit-Echo (user.coins=0) ist kein Buchungsbeweis und
       ist kein Beweis. */
    /* Snapshot 82 (3665): auch verschachtelte Container
       (user.profile.wallet) und Alias-Staende
       (coins_balance/diamonds_balance u. a.) muessen
       denselben Stand melden - ein niedrigeres Zweit-Echo
       ist kein Buchungsbeweis. */
    var srcs = [], seenObj = [];
    var addSrc = function (o, depth) {
      if (!o || typeof o !== 'object' || depth > 6 ||
          seenObj.indexOf(o) >= 0) return;
      if (Array.isArray(o)) {
        o.forEach(function (x) { addSrc(x, depth + 1); });
        return;
      }
      seenObj.push(o);
      /* Snapshot 83 (3765): auch balances/balance/funds-
         Container, camelCase-/Total-Aliase und Array-
         Wrapper melden denselben Stand oder kein Beweis. */
      /* Snapshot 84 (3865): auch guthaben/saldo/credits-
         und wallet_balance-Container melden denselben
         Stand oder es ist kein Beweis. */
      ['wallet', 'balances', 'balance', 'funds', 'guthaben',
       'saldo', 'credits', 'wallet_balance', 'account_balance',
       'walletBalance', 'accountBalance',
       /* Snapshot 85 (3965): purse/vault/holdings/assets-
          Container melden denselben Stand oder kein Beweis. */
       'purse', 'vault', 'holdings', 'assets'].forEach(
        function (k) {
          if (o[k] !== undefined && o[k] !== null) {
            srcs.push(o[k]);
            addSrc(o[k], depth + 1);
          }
        });
      var alias = { coins: ['coins', 'coins_balance',
          'coin_balance', 'balance_coins', 'coinsBalance',
          'coinBalance', 'balanceCoins', 'total_coins',
          'totalCoins', 'wallet_coins', 'walletCoins',
          /* 3865: Singular/Total-/Verfuegbar-Aliase ebenso. */
          'coin', 'coins_total', /* 118/7251 Split ignorieren */
          'current_coins', 'remaining_coins', 'coins_amount',
          'coin_amount', 'new_coins', 'coins_after',
          /* 3965: Stand-Aliase (now/current/final/updated). */
          'coins_now', 'coins_current', 'final_coins',
          'ending_coins', 'closing_coins', 'updated_coins',
          'coins_updated', 'resulting_coins'],
        diamonds: ['diamonds', 'diamonds_balance',
          'diamond_balance', 'balance_diamonds',
          'diamondsBalance', 'diamondBalance',
          'balanceDiamonds', 'total_diamonds', 'totalDiamonds',
          'wallet_diamonds', 'walletDiamonds',
          'diamond', 'diamonds_total', /* 118/7251 */
          'current_diamonds', 'remaining_diamonds',
          'diamonds_amount', 'diamond_amount', 'new_diamonds',
          'diamonds_after', 'diamonds_now', 'diamonds_current',
          'final_diamonds', 'ending_diamonds', 'closing_diamonds',
          'updated_diamonds', 'diamonds_updated',
          'resulting_diamonds'] };
      ['coins', 'diamonds'].forEach(function (cur) {
        alias[cur].forEach(function (f) {
          if (f in o) { var one = {}; one[cur] = o[f]; srcs.push(one); }
        });
      });
      ['data', 'result', 'response', 'payload', 'user', 'me',
       'account', 'profile', 'owner', 'konto',
       /* 3965: body/content/member/envelope & Co. wie beim
          Echo (3862/3963) - niedrigeres Zweit-Echo darin
          ist kein Buchungsbeweis. */
       'body', 'content', 'member', 'envelope', 'message',
       'record', 'details', 'info', 'output', 'value',
       'user_data', 'profile_data', 'account_data'].forEach(
        function (k) { addSrc(o[k], depth + 1); });
    };
    addSrc(r, 0);
    var seen = {};
    return srcs.every(function (w) {
      if (!walletObj(w)) return false;
      return ['coins', 'diamonds'].every(function (cur) {
        /* 121/7541: Gesamtstand-Aliase IM Container
           (wallet:{coins_balance:0} neben wallet:{coins:100})
           melden denselben Stand - vorher wurde nur das
           Feld 'coins' selbst verglichen und der niedrigere
           Alias-Echo galt als Buchungsbeweis. Split-Felder
           (spendable/available) bleiben ignoriert (118/7251),
           darum nur BAL_ALIAS (Gesamtstand), nicht balAlias. */
        return BAL_ALIAS[cur].every(function (f) {
          if (!(f in w) || w[f] === undefined || w[f] === null) {
            return true;
          }
          var n = balVal(w[f], cur); /* 5551 */
          if (n == null) return false;
          if (seen[cur] === undefined) { seen[cur] = n; return true; }
          return seen[cur] === n;
        });
      });
    });
  }
  /* Snapshot 99 Wallet (5351-5360): Alles benutzbar.
     Alle Coins und Diamanten sind benutzbar (tauschen, Shop,
     Premium, Geschenke), Max = voller Stand, Stand darf 0
     werden, nie negativ, kein Auto-Auffuellen. Server-Split-
     Felder werden ignoriert. */
  /* 110/6456: Name wie Backend (app.js isMainAdmin): NFKC
     (Vollbreite) + Zero-Width/Bidi raus, sonst sperrte das
     Profil Panel/Schalter aus, obwohl die API Admin ist.
     Trenner/Lookalikes bleiben fremd. Name allein = kein Recht. */
  function mainNameKey(v) {
    return strVal(v).normalize('NFKC')
      .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '')
      .trim().toLowerCase();
  }
  function isMainAdminName() {
    return mainNameKey(state.me && state.me.username) ===
      'mrflammenfurz';
  }
  function walletTotalUnits(v) {
    var w = walletObj(v);
    if (!w) return null;
    var c = balAlias(w, 'coins'), d = balAlias(w, 'diamonds'); /* 107/6153 */
    return c == null || d == null ? null
      : { coins: c, diamonds: d }; /* 5551: Bruchteil-Diamanten */
  }
  function normField(v) {
    return typeof v === 'string' ? v.trim().toLowerCase() : '';
  }
  function normRole(v) {
    if (typeof v !== 'string') return '';
    /* Snapshot 83 (3769): auch (admin)/admin!/role:admin/
       is_admin/admin_user und Administratorin-Formen sind
       derselbe Rang (Namens-Gate bleibt unveraendert). */
    var r = v.trim().toLowerCase()
      .replace(/^(role|is)[\s_:-]+/, '')
      .replace(/[\s_-]+/g, '')
      .replace(/^[^a-z]+|[^a-z]+$/g, '');
    if (r.length > 5 && r.slice(-4) === 'user' &&
        /^(admin|superadmin|moderator)/.test(r)) r = r.slice(0, -4);
    if (r.length > 5 && r.slice(0, 4) === 'user') r = r.slice(4);
    if (r.indexOf('is') === 0 && r.length > 4) r = r.slice(2);
    /* Snapshot 78 (3270): super_admin/super-admin/administrator
       sind derselbe Rang - kein Aussperren des Haupt-Admins,
       aber auch kein neuer Rang fuer andere (Namens-Gate).
       Snapshot 79 (3370): role_admin/hauptadmin/
       superadministrator ebenso, Ziel-Raenge bleiben gesperrt. */
    if (r.indexOf('role') === 0) r = r.slice(4);
    /* Snapshot 80 (3469): auch admin_role, Haupt-Administrator,
       Chief-/System-Admin und Pluralformen sind derselbe Rang -
       das Namens-Gate (nur MrFlammenfurz) bleibt unveraendert,
       oeffentlich wird kein Rang gezeigt. */
    if (r.length > 4 && r.slice(-4) === 'role') r = r.slice(0, -4);
    /* Snapshot 84 (3869): admin_account/admin_level/
       level_admin sind derselbe Rang (Namens-Gate bleibt,
       oeffentlich kein Rang erkennbar). */
    if (r.length > 7 && r.slice(-7) === 'account') r = r.slice(0, -7);
    if (r.length > 5 && r.slice(-5) === 'level') r = r.slice(0, -5);
    if (r.length > 5 && r.slice(0, 5) === 'level') r = r.slice(5);
    /* Snapshot 82 (3669): Plural-/Chief-Administrator-Formen
       sind derselbe Rang (Namens-Gate bleibt: nur
       MrFlammenfurz, oeffentlich kein Rang erkennbar). */
    if (r === 'administrator' || r === 'administrators' ||
        r === 'administratorin' || r === 'administratorinnen' ||
        /* Snapshot 85 (3969): Administratoren/Moderatoren-
           Plural und Haupt-/Plattform-Admin-Formen sind
           derselbe Rang (Namens-Gate bleibt unveraendert). */
        r === 'administratoren' || r === 'admins') return 'admin';
    if (r === 'superadministrator' || r === 'superadministrators' ||
        r === 'superadministratorin' || r === 'superadmins' ||
        r === 'hauptadmin' || r === 'hauptadmins' ||
        r === 'hauptadministrator' ||
        r === 'hauptadministratorin' ||
        r === 'chiefadmin' || r === 'chiefadministrator' ||
        r === 'chiefadministratorin' ||
        r === 'hauptadministratoren' ||
        r === 'mainadmin' || r === 'headadmin' ||
        r === 'platformadmin' || r === 'globaladmin' ||
        r === 'leadadmin' || r === 'senioradmin' ||
        r === 'owneradmin' || r === 'adminowner' ||
        r === 'rootadmin' || r === 'adminroot' ||
        r === 'systemadmin' || r === 'systemadmins' ||
        r === 'sysadmin' || r === 'sysadmins' ||
        r === 'owner' || r === 'founder' || r === 'root') {
      return 'superadmin';
    }
    if (r === 'mod' || r === 'moderators' ||
        r === 'moderatoren' ||
        r === 'moderatorin' || r === 'moderatorinnen') {
      return 'moderator';
    }
    if (r === 'users') return 'user';
    return r;
  }
  function idemKey(prefix) {
    return prefix + '-' + Date.now().toString(36) + '-' +
      Math.random().toString(36).slice(2, 12);
  }
  function kvRow(label, value, attr) {
    return '<div class="flv-kv"><span>' + esc(label) + '</span><b' +
      (attr ? ' ' + attr : '') + '>' + esc(value) + '</b></div>';
  } /* 114/6858 attr = Auto-Live in place */
  var accLoaders = {};
  function lazyDetails(id, title, loader) {
    var d = document.getElementById(id);
    if (!d) return;
    accLoaders[id] = loader;
    /* 155/12934: offen gerendertes Akkordeon (Admin-Meldungen
       oben) loest kein toggle aus - sonst ewig 'Laedt …'.
       data-loaded verhindert Doppel-Laden bei erneutem Binden. */
    var load155 = function () {
      if (!d.open || d.getAttribute('data-loaded')) return;
      var body = d.querySelector('.flv-acc-body');
      if (!body) return;
      d.setAttribute('data-loaded', '1');
      loader(body);
    };
    d.addEventListener('toggle', load155);
    load155();
  }
  /* Nach Tausch/Kauf/Admin-Anpassung: offene Liste sofort neu laden,
     geschlossene beim naechsten Oeffnen (sonst veraltete Buchungen). */
  function refreshAcc(id) {
    var d = document.getElementById(id);
    if (!d) return;
    var body155 = d.querySelector('.flv-acc-body');
    if (d.open && accLoaders[id] && body155) {
      d.setAttribute('data-loaded', '1');
      accLoaders[id](body155);
    } else d.removeAttribute('data-loaded');
  }
  function accFail(body, e) {
    var d = body.closest('details');
    if (d) d.removeAttribute('data-loaded');
    body.innerHTML = '<p class="flv-note">⚠️ ' +
      esc((e && e.message) || 'Konnte nicht geladen werden.') + '</p>' +
      '<div class="flv-row"><button class="flv-btn alt" data-acc-retry>' +
      'Erneut versuchen</button></div>';
    var b = body.querySelector('[data-acc-retry]');
    /* 111/6552: Retry respektiert 429-Backoff. */
    if (b && d && accLoaders[d.id]) bindRetryBackoff(b, e, function () {
      d.setAttribute('data-loaded', '1');
      body.innerHTML = '<p class="flv-note">Lädt …</p>';
      accLoaders[d.id](body);
    });
    else if (b) b.disabled = true;
  }
  /* Snapshot 48: aeltere parallele Antworten duerfen neuere Listen
     (Buchungen/Shop/Einstellungen/Admin) nicht ueberschreiben. */
  function accSeq(body) {
    body._flvSeq = (body._flvSeq || 0) + 1; return body._flvSeq;
  }
  function accStale(body, seq) { return seq !== body._flvSeq; }
  /* Snapshot 49 (364/366): Listen nur als echtes Array mit Objekten
     weiterverarbeiten - sonst bliebe bei kaputter Antwort "Laedt ...". */
  function arrOf(v) {
    return Array.isArray(v) ? v.filter(function (x) {
      return x && typeof x === 'object';
    }) : [];
  }
  function validId(v) {
    /* Snapshot 61 (1569): true/1.5/'1e3' ist keine Nutzer-ID. */
    var n = intVal(v);
    return n != null && n > 0;
  }
  function reloadTop() {
    try {
      if (window.top && window.top !== window) { window.top.location.reload(); return; }
    } catch (e) { /* dann unten normal neu laden */ }
    location.reload();
  }

  /* Snapshot 57 (1164): Admin-Bereich nur per Rang (admin/superadmin)
     bzw. dem daraus abgeleiteten can_admin-Flag des eigenen Kontos.
     Moderator/User sehen ihn nie; oeffentlich bleibt kein Rang sichtbar. */
  /* Snapshot 89 (4351-4353): Admin-Modus AUS gilt als false UND
     als DB-0/'0' - Panel/Menue dann komplett weg, kein Badge,
     andere sehen nie einen Rang. Schalter nur MrFlammenfurz. */
  /* 109/6356: Admin-Feld-Aliase (adminMode/role/rank/canAdmin)
     nur fuer exakt MrFlammenfurz - Fremde sehen nie Schalter/
     Panel/Badge, Namens-Gate in canAdmin/isMain bleibt. */
  function adminField(me, names) {
    if (!me) return undefined;
    /* 110/6456: Alias-Widerspruch (admin_mode:false +
       adminMode:true, role:user + rank:admin) ist kein
       Beweis - Sentinel, den alle Gates fail-closed lesen
       (Modus aus, kein Panel, kein Schalter). */
    var seen = [], vals = [];
    names.forEach(function (n) {
      if (me[n] === undefined) return;
      /* 122/7645: true/1/'true'/'on' ist derselbe Stand,
         kein Alias-Widerspruch (DB-1 neben JSON-true). */
      var rawV = me[n], k, canon = rawV;
      /* 123/7745: dieselbe Aussage in anderer Form ist
         kein Widerspruch: admin=superadmin (gleiche
         Stufe), Modus 2/'1.0'/'aktiv'=true, -1/'0.0'=
         false. Echter Widerspruch (admin vs user,
         an vs aus) bleibt fail-closed Sentinel. */
      var roleNorm = typeof rawV === 'string'
        ? normRole(rawV) : '';
      if (roleNorm === 'admin' || roleNorm === 'superadmin') {
        k = 'role:admin'; canon = 'admin';
      } else if (rawV === true ||
          (typeof rawV === 'number' && rawV > 0) ||
          (typeof rawV === 'string' &&
           (/^(true|on|an|yes|ja|enabled|aktiv|y)$/i
             .test(rawV.trim()) ||
            (/^-?\d+(\.\d+)?$/.test(rawV.trim()) &&
             Number(rawV.trim()) > 0)))) {
        k = 'bool:1'; canon = true;
      } else if (rawV === false ||
          (typeof rawV === 'number' && rawV <= 0) ||
          (typeof rawV === 'string' &&
           (/^(false|off|aus|no|nein|disabled|inactive)$/i
             .test(rawV.trim()) ||
            (/^-?\d+(\.\d+)?$/.test(rawV.trim()) &&
             Number(rawV.trim()) <= 0)))) {
        k = 'bool:0'; canon = false;
      } else k = typeof rawV + ':' +
        String(rawV).trim().toLowerCase();
      if (seen.indexOf(k) < 0) { seen.push(k); vals.push(canon); }
    });
    if (vals.length > 1) return '__flv_conflict__';
    return vals.length ? vals[0] : undefined;
  }
  function adminModeOff(me) {
    /* Snapshot 95 (4952): wie Backend adminModeOn (app.js) -
       'off'/'aus'/'no'/'disabled'/-1/'0.0'/unbekannter Text ist
       AUS (fail-closed), sonst zeigte das Profil Panel+AN,
       obwohl der Server Admin sperrt. Fehlend/null/'' = AN
       (Altbestand), positive Zahl/'on'/'ja'/'aktiv' = AN. */
    if (!me) return false;
    var v = adminField(me, ['admin_mode', 'adminMode',
      'admin_enabled', 'adminEnabled']); /* 109/6356 */
    if (v === null || v === undefined || v === '') return false;
    if (typeof v === 'number') return !(v > 0);
    if (typeof v === 'boolean') return !v;
    if (typeof v !== 'string') return true;
    var t = v.trim().toLowerCase();
    if (!t) return false;
    if (/^-?\d+(\.\d+)?$/.test(t)) return !(Number(t) > 0);
    return ['true', 'on', 'an', 'yes', 'ja', 'enabled', 'aktiv', 'y']
      .indexOf(t) < 0;
  }
  /* 125/7945: roles auch als String/CSV ('admin',
     'admin,user') - Widerspruch bleibt fail-closed. */
  function roleList(me) {
    if (!me) return [];
    /* 126/8045: 'admin user' (String oder Array-Eintrag)
       ist Admin+User = Widerspruch, kein Admin-Beweis.
       'super admin' bleibt Admin (super + admin). */
    var splitRoles = function (v) {
      return typeof v === 'string'
        ? v.split(/[,;|\s]+/).filter(Boolean) : [v];
    };
    if (Array.isArray(me.roles)) {
      var out = [];
      me.roles.forEach(function (x) {
        out = out.concat(splitRoles(x)); });
      return out;
    }
    if (typeof me.roles === 'string') return splitRoles(me.roles);
    return [];
  }
  function adminFlag(me) {
    /* 125/7945: Legacy nur is_admin/is_main_admin (wie
       isMainAdminMe) ist derselbe Admin-Beweis; An+Aus
       zugleich ist Widerspruch = kein Panel. */
    var isOff = function (v) {
      return v === false || v === 0 || v === -1 ||
        (typeof v === 'string' &&
         /^(false|0|0\.0|-1|off|aus|no|nein|disabled|inactive)$/i.test(v.trim()));
    };
    /* 129/8342 Legacy-Text-Flags = Admin-Beweis wie Backend;
       Namens-Gate + Widerspruch fail-closed bleiben. */
    var admOn = legacyAdminFlag(me && me.is_admin) ||
      legacyAdminFlag(me && me.isAdmin);
    var mainOn = legacyAdminFlag(me && me.is_main_admin) ||
      legacyAdminFlag(me && me.isMainAdmin) ||
      legacyAdminFlag(me && me.is_super_admin) ||
      legacyAdminFlag(me && me.isSuperAdmin);
    var admOff = isOff(me && me.is_admin) || isOff(me && me.isAdmin) ||
      isOff(me && me.is_super_admin) || isOff(me && me.isSuperAdmin);
    /* is_main_admin=0 allein ist kein Aus (Admin ohne
       Haupt-Status); Haupt-An + Admin-Aus widerspricht. */
    if (mainOn && admOff && !admOn) return 'conflict';
    if (admOn || mainOn) return true;
    return admOff ? false : null;
  }
  function canAdmin(me) {
    if (!me) return false;
    /* Snapshot 66 (2069): Nur der Haupt-Admin ist Admin. Panel nur
       fuer MrFlammenfurz selbst UND nur mit Admin-Rang - ein
       fremdes Konto mit admin/superadmin/can_admin-Flag sieht
       hier nichts (Server prueft jeden Aufruf zusaetzlich).
       Oeffentlich bleibt kein Rang erkennbar. */
    /* Snapshot 88: Alles ueber die Datenbank - Admin-Bereich fuer
       Admin-Rang aus der DB; Admin-Modus AUS sperrt ihn. Eintragen
       eines Admins darf nur Haupt-Admin MrFlammenfurz (s. Rangwahl). */
    if (adminModeOff(me)) return false;
    /* Snapshot 91 (4551): Admin ist NUR MrFlammenfurz (Backend
       requireAdmin/effectiveRole deckelt Fremde auf hoechstens
       Moderator). Ein fremdes Konto mit DB-'admin'/can_admin/
       capabilities sieht hier kein Panel, das der Server dann
       mit 404 sperrt - oeffentlich kein Rang, kein Badge. */
    if (mainNameKey(me.username) !== 'mrflammenfurz') return false;
    /* Snapshot 59 (1371): Admin nur mit Rang. Ist der eigene Rang
       bekannt, entscheidet er allein - ein widersprechendes
       can_admin-Flag (z. B. bei moderator/user) oeffnet nichts.
       Nur ohne Rang-Angabe zaehlt das abgeleitete Flag als Fallback. */
    /* Snapshot 60 (1461): Rang normalisiert vergleichen -
       ' Admin ' ist derselbe Rang, kein Aussperren des Admins. */
    var roleRaw = adminField(me, ['role', 'user_role', 'rank']); /* 109/6356 */
    if (typeof roleRaw === 'string' && roleRaw.trim()) {
      var r = normRole(roleRaw);
      /* 126/8045: Rang admin + roles user/moderator oder
         is_admin/can_admin/capabilities ausdruecklich aus
         ist Widerspruch = kein Panel (fail-closed). */
      if (r === 'admin' || r === 'superadmin') {
        if (roleList(me).some(function (x) {
              var rr = normRole(x);
              return rr === 'user' || rr === 'moderator'; })) {
          return false;
        }
        if (adminFlag(me) === false ||
            adminFlag(me) === 'conflict') return false;
        var canF = adminField(me, ['can_admin', 'canAdmin']);
        var capF = me.capabilities &&
          typeof me.capabilities === 'object'
          ? adminField(me.capabilities,
              ['admin_panel', 'adminPanel']) : undefined;
        if (canF === false || canF === 0 ||
            capF === false || capF === 0) return false;
        return true;
      }
      return false;
    }
    /* Snapshot 74 (2867): kaputter Rang (Zahl/Objekt) ist ein
       Widerspruch, kein fehlender Rang - can_admin oeffnet dann
       nichts. Nur ganz ohne Rang zaehlt das Flag als Fallback. */
    if (roleRaw !== undefined && roleRaw !== null &&
        !(typeof roleRaw === 'string' && !roleRaw.trim())) {
      return false;
    }
    /* 3469: Rang-Liste (roles) nur als Fallback ohne role -
       ein ausdruecklicher Nicht-Admin-Rang oben gewinnt immer. */
    /* 124/7845: roles admin+user = Widerspruch, kein Panel. */
    if (roleList(me).some(function (x) { var r0 = normRole(x); return r0 === 'admin' || r0 === 'superadmin'; }) &&
        roleList(me).some(function (x) { var r1 = normRole(x); return r1 === 'user' || r1 === 'moderator'; })) return false;
    if (roleList(me).some(function (x) {
      var rr = normRole(x);
      return rr === 'admin' || rr === 'superadmin';
    })) {
      /* 133/8786: roles-Admin + ausdrueckliches Aus
         (is_admin/can_admin/capabilities) = Widerspruch,
         Panel zu wie beim Rang-Weg (fail-closed). */
      if (adminFlag(me) === false ||
          adminFlag(me) === 'conflict') return false;
      var canF133 = adminField(me, ['can_admin', 'canAdmin']);
      var capF133 = me.capabilities &&
        typeof me.capabilities === 'object'
        ? adminField(me.capabilities,
            ['admin_panel', 'adminPanel']) : undefined;
      if (canF133 === false || canF133 === 0 ||
          capF133 === false || capF133 === 0) return false;
      return true;
    }
    /* Snapshot 86 (4047): ausdrueckliche Nicht-Admin-Rangliste
       (user/moderator) schlaegt ein widersprechendes
       can_admin-Flag - wie ein bekannter Rang oben. Nur
       MrFlammenfurz mit Admin-Rang sieht das Panel. */
    if (roleList(me).length &&
        roleList(me).every(function (x) {
          var rr2 = normRole(x);
          return rr2 === 'user' || rr2 === 'moderator';
        })) return false;
    /* Snapshot 90 (4453): Legacy-/me liefert statt Rolle/can_admin
       nur capabilities.admin_panel (eigenes Konto, kein Badge) -
       ohne dieses Fallback bliebe das Panel fuer MrFlammenfurz
       trotz Admin-Modus AN unsichtbar. Ausdruecklicher Nicht-
       Admin-Rang oben und Admin-Modus AUS gewinnen weiter. */
    /* 5159: ausdrueckliches Aus in der anderen abgeleiteten
       Quelle schlaegt ein An (Widerspruch = Panel zu, Schalter
       bleibt ueber isMainAdminAccount erreichbar). */
    var cap = me.capabilities && typeof me.capabilities === 'object'
      ? adminField(me.capabilities, ['admin_panel', 'adminPanel'])
      : undefined;
    var canFlag = adminField(me, ['can_admin', 'canAdmin']);
    if ((cap === false || cap === 0) &&
        (canFlag === true || canFlag === 1)) return false;
    if ((canFlag === false || canFlag === 0) &&
        (cap === true || cap === 1)) return false;
    if (adminFlag(me) === 'conflict') return false; /* 125/7945 */
    if (adminFlag(me) === false &&
        (cap === true || cap === 1 ||
         canFlag === true || canFlag === 1)) return false;
    if (cap === true || cap === 1) return true;
    if (canFlag === true || canFlag === 1) return true;
    return adminFlag(me) === true; /* 125/7945 Legacy-Flag */
  }
  /* Snapshot 88: Schalter nur fuer MrFlammenfurz selbst (Haupt-Admin-
     Konto: Rang admin/superadmin oder admin_mode-Stand vom Server).
     Fremde Konten sehen nie einen Admin-Schalter. */
  function isMainAdminAccount(me) {
    if (!me || mainNameKey(me.username) !== 'mrflammenfurz') return false;
    var roleRaw2 = adminField(me, ['role', 'user_role', 'rank']);
    var r = typeof roleRaw2 === 'string' ? normRole(roleRaw2) : ''; /* 109/6356 */
    /* 4352: ausdruecklicher Nicht-Admin-Rang versteckt auch den
       Schalter - Name allein zeigt nichts. */
    if (r === 'user' || r === 'moderator') return false;
    /* 4454: ausdrueckliche Nicht-Admin-Rangliste versteckt den
       Schalter auch bei widersprechendem can_admin/capabilities. */
    if (roleList(me).length &&
        roleList(me).every(function (x) {
          var rr = normRole(x);
          return rr === 'user' || rr === 'moderator';
        })) return false;
    if (adminFlag(me) === 'conflict') return false; /* 125/7945 */
    /* 126/8045: Admin+User-Widerspruch zeigt auch
       keinen Schalter; is_admin aus + Rang admin ebenso. */
    if (roleList(me).some(function (x) {
          var a = normRole(x);
          return a === 'admin' || a === 'superadmin'; }) &&
        roleList(me).some(function (x) {
          var b = normRole(x);
          return b === 'user' || b === 'moderator'; })) {
      return false;
    }
    if ((r === 'admin' || r === 'superadmin') &&
        adminFlag(me) === false) return false;
    /* 133/8786: roles-Admin + is_admin aus = Widerspruch,
       auch kein Schalter (wie Rang-Weg). */
    if (roleList(me).some(function (x) {
          var c133 = normRole(x);
          return c133 === 'admin' || c133 === 'superadmin'; }) &&
        (adminFlag(me) === false ||
         adminFlag(me) === 'conflict')) return false;
    return r === 'admin' || r === 'superadmin' ||
      adminFlag(me) === true || /* 125/7945 Schalter erreichbar */
      /* 5060: roles-Admin (canAdmin-Weg) braucht den Schalter
         auch, sonst Panel ohne Weg, ihn auszuschalten. */
      roleList(me).some(function (x) {
        var rr3 = normRole(x);
        return rr3 === 'admin' || rr3 === 'superadmin';
      }) ||
      (me.capabilities && typeof me.capabilities === 'object' &&
        (adminField(me.capabilities, ['admin_panel', 'adminPanel']) === true ||
         adminField(me.capabilities, ['admin_panel', 'adminPanel']) === 1)) ||
      /* 4952: jeder Server-admin_mode-Stand (auch 'off'/-1)
         zeigt den Schalter, sonst kaeme er aus AUS nie wieder
         an. Name allein ohne Stand/Rang zeigt weiter nichts. */
      typeof adminField(me, ['admin_mode', 'adminMode',
        'admin_enabled', 'adminEnabled']) === 'boolean' ||
      typeof adminField(me, ['admin_mode', 'adminMode',
        'admin_enabled', 'adminEnabled']) === 'number' ||
      (typeof adminField(me, ['admin_mode', 'adminMode',
        'admin_enabled', 'adminEnabled']) === 'string' &&
       !!adminField(me, ['admin_mode', 'adminMode',
        'admin_enabled', 'adminEnabled']).trim() &&
       adminField(me, ['admin_mode', 'adminMode',
        'admin_enabled', 'adminEnabled']) !== '__flv_conflict__') ||
      adminField(me, ['can_admin', 'canAdmin']) === true ||
      adminField(me, ['can_admin', 'canAdmin']) === 1; /* 109/6356 */
  }
  function adminModeSwitchHtml(me) {
    if (!isMainAdminAccount(me)) return '';
    var on = !adminModeOff(me);
    return '<div class="flv-card" id="flv-admin-mode-card"><h2>🛡️ Admin-Modus</h2>' +
      '<label class="flv-check"><input type="checkbox" id="flv-admin-mode-toggle" role="switch" ' +
      'aria-checked="' + on + '"' + (on ? ' checked' : '') + '> Admin-Modus ' +
      '<strong id="flv-admin-mode-state">' + (on ? 'AN' : 'AUS') + '</strong></label>' +
      '<p class="flv-note">Nur für dich. AUS = normaler Nutzer, ' +
      'Guthaben bleibt. Jederzeit wieder an.</p></div>';
  }
  /* 107/6156: eine Support-Karte fuer Profil + Fehleransicht. */
  function supportCardHtml() {
    return '<div class="flv-card" id="flv-support-card">' +
      '<h2>🛟 Support &amp; Bug-Reports</h2>' +
      '<p class="flv-note">Meldung schreiben, Status hier sehen. ' +
      'Dort auch die 🧾 Fehlerliste (Download/Teilen/Kopieren). ' +
      '🤖 = Test-Bot.</p>' +
      '<details class="flv-acc" id="flv-support-acc">' +
      '<summary>🐞 Fehler melden / Fehlerliste / Support</summary>' +
      '<div class="flv-acc-body"><p class="flv-note">Lädt …</p>' +
      '</div></details></div>';
  }
  function accountSectionsHtml(me, pv, profileLoaded) {
    pv = pv || {};
    var info = '';
    if (me.username) info += kvRow('Benutzername', '@' + me.username);
    /* 114/6851: fehlendes/kaputtes email_verified ist
       unbekannt, nicht geraten '(nicht bestätigt)'. */
    if (strVal(me.email)) info += kvRow('E-Mail', me.email +
      /* 132/8687: Legacy-'true'/'1' bzw. 'false'/'0' ehrlich,
         alles andere unbekannt (kein geratenes Bestaetigt). */
      (me.email_verified === true || me.email_verified === 1 ||
          me.email_verified === 'true' || me.email_verified === '1'
        ? ' ✓ bestätigt'
        : (me.email_verified === false || me.email_verified === 0 ||
            me.email_verified === 'false' || me.email_verified === '0'
          ? ' (nicht bestätigt)' : '')));
    /* 153/KI38 12271-12272: Verifizierung kostenlos + ehrlich
       direkt am Konto, nicht nur im Datenschutz-Text. */
    if (strVal(me.email)) info += '<p class="flv-note">📧 ' +
      'E-Mail-Bestätigung: kostenlos für alle (kein Abo, keine ' +
      'Coins). Sie beweist nur den Zugriff auf dein Postfach – ' +
      'keine Ausweis-/Selfie-Prüfung und kein Verifiziert-Haken.' +
      '</p>';
    if (me.birthdate) {
      /* Snapshot 52 (658): Nur echte Kalenderdaten zeigen,
         kein 45.13.2026 aus kaputten Serverdaten. */
      /* Snapshot 62 (1663): nur echtes JJJJ-MM-TT, nicht in Zukunft. */
      var bdRaw = strVal(me.birthdate).slice(0, 10);
      var bd = /^\d{4}-\d{2}-\d{2}$/.test(bdRaw) ? bdRaw.split('-') : [];
      var bdDate = bd.length === 3
        ? new Date(Date.UTC(+bd[0], +bd[1] - 1, +bd[2])) : null;
      /* 132/8686: Alter nach Berlin-Datum (Registrierung
         18-120), 29.2. in Nicht-Schaltjahren auf 28.2.
         geklemmt wie Server. Zukunft/>120 = unbekannt,
         <18 ehrlich markiert statt normal gezeigt. */
      var berlin = new Intl.DateTimeFormat('en-CA',
        { timeZone: 'Europe/Berlin', year: 'numeric',
          month: '2-digit', day: '2-digit' })
        .formatToParts(new Date()).reduce(function (o, x) {
          o[x.type] = +x.value; return o; }, {});
      var bdDay = Math.min(+bd[2], +bd[1] === 2 &&
        !((berlin.year % 4 === 0 && berlin.year % 100 !== 0) ||
          berlin.year % 400 === 0) ? 28 : +bd[2]);
      var bdAge = bd.length === 3 ? berlin.year - +bd[0] -
        ((berlin.month < +bd[1] ||
          (berlin.month === +bd[1] && berlin.day < bdDay)) ? 1 : 0)
        : -1;
      var bdOk = bdDate && bdDate.getUTCFullYear() === +bd[0] &&
        bdDate.getUTCMonth() === +bd[1] - 1 &&
        bdDate.getUTCDate() === +bd[2] && bdAge >= 0 && bdAge <= 120;
      info += kvRow('Geburtstag', bdOk
        ? bd[2] + '.' + bd[1] + '.' + bd[0] +
          (bdAge < 18 ? ' (unter 18 – bitte Support melden)' : '')
        : '–');
    }
    var cityShown = optInFlag([pv, me], 'show_city'); /* 3261 */
    /* 4951: kein Stadtname/Standort in den Profil-Einstellungen. */
    var cityToggle = '<label class="flv-check"><input type="checkbox" ' +
      'id="flv-city-toggle"' + (cityShown ? ' checked' : '') +
      (profileLoaded ? '' : ' disabled') +
      '> 📍 Meine Stadt nur im Dating zeigen (nie im Profil)</label>' +
      '<p class="flv-note" id="flv-city-status" role="status" aria-live="polite">' +
      (profileLoaded
        ? (cityShown ? 'Andere sehen deine Stadt nur im Dating, nie im Profil.'
                     : 'Deine Stadt ist versteckt. Für Dating muss sie an sein.')
        : '⚠️ Stadt-Einstellung konnte nicht geladen werden – Schalter gesperrt.') +
      '</p>';
    if (me.created_at) info += kvRow('Dabei seit',
      fmtDate(me.created_at).split(',')[0] || '–');
    return '<div class="flv-card" id="flv-wallet-card"><h2>🪙 Wallet</h2>' +
      '<div id="flv-wallet-body"><p class="flv-note">Lädt …</p></div>' +
      '<details class="flv-acc" id="flv-shop-acc"><summary>🛒 Shop ' +
      '(mit Coins/Diamanten kaufen)</summary><div class="flv-acc-body">' +
      '<p class="flv-note">Lädt …</p></div></details>' +
      '<details class="flv-acc" id="flv-tx-acc"><summary>🧾 Wallet-Buchungen</summary>' +
      '<div class="flv-acc-body"><p class="flv-note">Lädt …</p></div></details>' +
      '<details class="flv-acc" id="flv-gifts-acc"><summary>🎁 Erhaltene Geschenke</summary>' +
      '<div class="flv-acc-body"><p class="flv-note">Lädt …</p></div></details></div>' +

      '<div class="flv-card" id="flv-settings-card"><h2>⚙️ Einstellungen</h2>' +
      (info || '<p class="flv-note">Keine Kontodaten geladen.</p>') + cityToggle +
      '<details class="flv-acc" id="flv-vis-acc"><summary>👁️ Sichtbarkeit meines Kontos</summary>' +
      '<div class="flv-acc-body"><p class="flv-note">Lädt …</p></div></details>' +
      '<details class="flv-acc" id="flv-mod-acc"><summary>⚠️ Konto-Status / Verwarnungen</summary>' +
      '<div class="flv-acc-body"><p class="flv-note">Lädt …</p></div></details>' +
      '<details class="flv-acc" id="flv-blocks-acc"><summary>🚫 Blockierte Personen</summary>' +
      '<div class="flv-acc-body"><p class="flv-note">Lädt …</p></div></details>' +
      '<details class="flv-acc" id="flv-subs-acc"><summary>⭐ Abos &amp; Mitgliedschaften</summary>' +
      '<div class="flv-acc-body"><p class="flv-note">Lädt …</p></div></details>' +
      '<details class="flv-acc" id="flv-sessions-acc"><summary>📱 Angemeldete Geräte</summary>' +
      '<div class="flv-acc-body"><p class="flv-note">Lädt …</p></div></details>' +
      '<details class="flv-acc" id="flv-password-acc"><summary>🔑 Passwort ändern</summary>' +
      '<div class="flv-acc-body">' +
      '<label class="flv-label" for="flv-pw-cur">Aktuelles Passwort</label>' +
      '<input class="flv-input" type="password" id="flv-pw-cur" autocomplete="current-password">' +
      '<label class="flv-label" for="flv-pw-new">Neues Passwort (mind. 8 Zeichen)</label>' +
      '<input class="flv-input" type="password" id="flv-pw-new" autocomplete="new-password">' +
      '<label class="flv-label" for="flv-pw-new2">Neues Passwort wiederholen</label>' +
      '<input class="flv-input" type="password" id="flv-pw-new2" autocomplete="new-password">' +
      '<p class="flv-note">Andere Geräte werden dabei abgemeldet.</p>' +
      '<div class="flv-row"><button class="flv-btn" id="flv-pw-save">Passwort ändern</button></div>' +
      '</div></details>' +
      '<details class="flv-acc" id="flv-zusatz146-acc"><summary>🎁 Freunde einladen · Tipps · Dezent · Datenschutz</summary>' +
      '<div class="flv-acc-body"><p class="flv-note">Lädt …</p></div></details>' +
      '<div class="flv-row"><button class="flv-btn alt" id="flv-export-btn">⬇️ Meine Daten exportieren</button></div>' +
      '<div class="flv-row"><button class="flv-btn alt" id="flv-logout-btn">🚪 Abmelden</button>' +
      '<button class="flv-btn alt" id="flv-logout-all-btn">🚪 Überall abmelden</button></div>' +
      '<details class="flv-acc danger" id="flv-danger-acc"><summary>⚠️ Konto deaktivieren / löschen</summary>' +
      '<div class="flv-acc-body">' +
      '<p class="flv-note">Beides braucht dein Passwort. ' +
      'Löschen ist endgültig.</p>' +
      '<label class="flv-label" for="flv-danger-pw">Passwort</label>' +
      '<input class="flv-input" type="password" id="flv-danger-pw" autocomplete="current-password">' +
      '<label class="flv-label" for="flv-danger-confirm">Zum Deaktivieren DEAKTIVIEREN, zum Löschen LÖSCHEN eingeben</label>' +
      '<input class="flv-input" id="flv-danger-confirm" autocomplete="off">' +
      '<div class="flv-row"><button class="flv-btn alt" id="flv-deactivate-btn" disabled>Deaktivieren</button>' +
      '<button class="flv-btn danger" id="flv-delete-btn" disabled>Endgültig löschen</button></div>' +
      '<p class="flv-note" id="flv-danger-hint">Knopf wird erst aktiv, wenn Passwort und das passende Bestätigungswort eingetragen sind.</p>' +
      /* Snapshot 93 (4756): Hinweis nur im DOM des Haupt-Admins,
         nie versteckt bei anderen Konten. */
      (mainNameKey(me.username) === 'mrflammenfurz'
        ? '<p class="flv-note" id="flv-danger-main" hidden>🛡️ Haupt-Admin-Konto: Deaktivieren/Löschen ist gesperrt.</p>'
        : '') +
      '</div></details></div>' +

      /* 114/6859: Download/Domain/Spam ehrlich im Profil -
         APK nur auf flivanto.pages.dev, iOS Safari Home,
         keine eigene Domain, Mail kann im Spam landen. */
      '<div class="flv-card" id="flv-app-card"><h2>📲 App &amp; Adresse</h2>' +
      '<p class="flv-note">Echt nur <b>flivanto.pages.dev</b> ' +
      '(keine eigene Domain). Dort nie Passwort auf ' +
      'ähnlichen Adressen eingeben.</p>' +
      '<p class="flv-note">Android: APK nur hier. iOS: Safari ' +
      '→ Teilen → „Zum Home-Bildschirm“. Kein Store.</p>' +
      '<p class="flv-note">📧 Mail kann im Spam landen.</p>' +
      /* 117/7158: APK-Knopf wie Feed/Create auf iPhone/iPad
         (auch iPadOS Desktop-Kennung + Touch) weg, iOS-
         Safari-Hinweis oben bleibt. */
      (/iPhone|iPad|iPod/i.test(navigator.userAgent || '') ||
        (navigator.platform === 'MacIntel' &&
         navigator.maxTouchPoints > 1) ||
        /* 119/7346: iOS auch per userAgentData erkennen,
           APK-Knopf bleibt auf iPhone/iPad weg. */
        /iOS|iPhone|iPad/i.test(
          (navigator.userAgentData &&
           navigator.userAgentData.platform) || '') ? '' :
      '<div class="flv-row"><a class="flv-btn alt" ' +
      'href="https://flivanto.pages.dev/flivanto.apk" ' +
      'download="flivanto.apk" ' +
      'type="application/vnd.android.package-archive" ' +
      'rel="noopener noreferrer">⬇️ Android-App (APK) ' +
      'herunterladen</a></div>') + '</div>' +
      supportCardHtml() +
      adminModeSwitchHtml(me) +
      (canAdmin(me)
        ? '<div class="flv-card" id="flv-admin-card"><h2>🛡️ Admin</h2>' +
          '<p class="flv-note">Nur für dich – öffentlich kein Rang. ' +
          'Meldungen &amp; Sperren stehen oben. ' +
          'Admin hinzufügen geht nicht (nur du), Moderator geht ' +
          'über Nutzer verwalten.</p>' +
          /* 155/12933: Schnellaktionen Prioritaet Meldungen,
             Sperren (fehlte bisher) zuerst, Rest danach. */
          '<div class="flv-admin-quick" role="group" ' +
          'aria-label="Admin Schnellaktionen">' +
          [['flv-admin-reports-acc','🚩 Meldungen'],
           ['flv-admin-mod-acc','🚫 Sperren'],
           ['flv-admin-group-kpi','📊 Kennzahlen'],
           ['flv-admin-security154-acc','🧩 BugCluster'],
           ['flv-admin-users-acc','👥 Nutzer'],
           ['flv-admin-live146-acc','🔴 Live'],
           ['flv-admin-group-security','🔐 Sicherheit'],
           ['flv-admin-audit-acc','📜 Audit'],
           ['refresh','↻ Aktualisieren']].map(function (q, qi) {
            return '<button type="button" class="flv-btn sm ' +
              (qi < 2 ? 'flv-admin-quick-prio155' : 'alt') + '" ' +
              'data-admin-quick="' + q[0] + '">' + q[1] + '</button>';
          }).join('') + '</div>' +
          /* 155/12931+12932: Moderation erste Gruppe und offen,
             darin Meldungen offen zuerst, Sperren direkt danach.
             Kennzahlen erst darunter und geschlossen (Uebersicht
             laedt weiter echt im Hintergrund, keine Fake-Zahl). */
          '<details class="flv-acc flv-admin-group flv-admin-prio155" id="flv-admin-group-mod" open>' +
          '<summary>🛡️ Moderation – Meldungen &amp; Sperren zuerst</summary><div class="flv-acc-body">' +
          '<details class="flv-acc flv-admin-prio155" id="flv-admin-reports-acc" open><summary>🚩 Offene Meldungen</summary>' +
          '<div class="flv-acc-body"><p class="flv-note">Lädt …</p></div></details>' +
          '<details class="flv-acc flv-admin-prio155" id="flv-admin-mod-acc"><summary>🚫 Sperren, Verwarnungen &amp; Einsprüche</summary>' +
          '<div class="flv-acc-body"><p class="flv-note">Lädt …</p></div></details>' +
          '<details class="flv-acc" id="flv-admin-users-acc"><summary>👥 Nutzer verwalten (Moderator hinzufügen/entfernen)</summary>' +
          '<div class="flv-acc-body"><p class="flv-note">Lädt …</p></div></details>' +
          '<details class="flv-acc" id="flv-admin-live146-acc"><summary>🔴 Live verwalten</summary>' +
          '<div class="flv-acc-body"><p class="flv-note">Lädt …</p></div></details>' +
          '<details class="flv-acc" id="flv-admin-support-acc"><summary>🛟 Support &amp; Bug-Reports</summary>' +
          '<div class="flv-acc-body"><p class="flv-note">Lädt …</p></div></details>' +
          '</div></details>' +
          '<details class="flv-acc flv-admin-group" id="flv-admin-group-kpi">' +
          '<summary>📊 Kennzahlen</summary><div class="flv-acc-body">' +
          '<div id="flv-admin-overview"><p class="flv-note">Lädt …</p></div>' +
          '<details class="flv-acc" id="flv-admin-kpi146-acc"><summary>📊 KPI (echte DB-Zahlen)</summary>' +
          '<div class="flv-acc-body"><p class="flv-note">Lädt …</p></div></details>' +
          '</div></details>' +
          '<details class="flv-acc flv-admin-group" id="flv-admin-group-security">' +
          '<summary>🔐 Sicherheit · Meta · Echtgeld · BugCluster</summary>' +
          '<div class="flv-acc-body">' +
          '<details class="flv-acc" id="flv-admin-security154-acc"><summary>🔐 Sicherheit, Meta, Echtgeld &amp; BugCluster</summary>' +
          '<div class="flv-acc-body"><p class="flv-note">Lädt …</p></div></details>' +
          '<details class="flv-acc" id="flv-admin-flags146-acc"><summary>🚩 Feature-Flags / A-B</summary>' +
          '<div class="flv-acc-body"><p class="flv-note">Lädt …</p></div></details>' +
          '<details class="flv-acc" id="flv-admin-retention146-acc"><summary>🧹 Löschfristen / Fehler-Monitoring</summary>' +
          '<div class="flv-acc-body"><p class="flv-note">Lädt …</p></div></details>' +
          '</div></details>' +
          '<details class="flv-acc flv-admin-group" id="flv-admin-group-audit">' +
          '<summary>📜 Audit</summary><div class="flv-acc-body">' +
          '<details class="flv-acc" id="flv-admin-audit-acc"><summary>📜 Admin-Protokoll</summary>' +
          '<div class="flv-acc-body"><p class="flv-note">Lädt …</p></div></details>' +
          '</div></details></div>'
        : '');
  }

  /* --- Wallet --- */
  var walletState = { wallet: null, exchangeKey: null, exchangeSig: '', seq: 0, exchanging: false };
  /* Snapshot 99 Wallet: Anzeige einfach Coins gesamt,
     Diamanten gesamt, Wert, alles benutzbar, keine
     Trennung in Teile, kein Auffuellen. */
  function ownKey() {
    return mainNameKey(state.me && state.me.username); /* 110/6456 */
  }
  function isMainAdminMe() {
    var me = state.me || {};
    return mainNameKey(me.username) === 'mrflammenfurz' &&
      (adminFlag(me) === true || canAdmin(me)); /* 129/8342 */
  }
  /* Gesamtwert centgenau ohne Float-Drift (Einheiten/10000=EUR). */
  function walletTotalEur(w) {
    var u = walletTotalUnits(w);
    if (u == null) return null;
    /* Wie Server: 100 Coins = 1,49 EUR, 100 Diamanten = 1 EUR,
       centgenau gerundet, Bruchteil-Diamanten zaehlen mit. */
    /* 123/7742: ganze Staende centgenau per BigInt -
       Float rundete bei grossem Stand um Cent falsch
       (Overflow-Anzeige), Bruchteil bleibt Float. */
    if (Number.isInteger(u.coins) &&
        Number.isInteger(u.diamonds)) {
      var centsBig = (BigInt(u.coins) * 149n +
        BigInt(u.diamonds) * 100n + 50n) / 100n;
      /* 124/7842: ueber ~7e15 Cent verliert /100 den Cent. */
      return centsBig <= 7000000000000000n
        ? Number(centsBig) / 100 : null;
    }
    var cents = Math.round(u.coins * 1.49 + u.diamonds);
    /* 122/7642: jenseits MAX_SAFE waere der EUR-Wert
       gerundet falsch - ehrlich unbekannt statt Fake. */
    return isFinite(cents) &&
      Math.abs(cents) <= 7000000000000000 /* 124/7842 */
      ? cents / 100 : null;
  }
  /* Wirksame Wallet: bestaetigter Stand, kaputte/fehlende Felder
     aus dem eigenen Katalog-Stand ergaenzt (nie Fremdkatalog).
     Split-Felder des Servers werden bewusst nicht uebernommen. */
  function effectiveWallet() {
    var out = {};
    var cat = (typeof shopState !== 'undefined' && shopState.catalog &&
        shopState.catalog.wallet &&
        shopState.catalog._owner === ownKey())
      ? shopState.catalog.wallet : null;
    /* Snapshot 100 (5456): nur EINE Quelle - der bestaetigte
       Wallet-Stand, sonst der eigene Katalog-Stand. Fehlende
       Felder werden nie aus einer zweiten (aelteren) Quelle
       aufgefuellt; unbekannt bleibt unbekannt, 0 bleibt 0. */
    [walletState.wallet || cat].forEach(function (w) {
      if (!w || typeof w !== 'object') return;
      ['coins', 'diamonds'].forEach(function (fld) {
        if (balAlias(w, fld) != null) out[fld] = balAlias(w, fld);
      }); /* 5551/5552 + 107/6153 Alias=voller Stand, kein Floor */
      ['exchange_spread_percent', 'total_eur'].forEach(function (fld) {
        if (numVal(w[fld]) != null) out[fld] = numVal(w[fld]);
      });
      if (w.real_money_topup_enabled !== undefined) {
        out.real_money_topup_enabled = w.real_money_topup_enabled;
      }
    });
    return out;
  }
  /* Benutzbar = voller Stand. Ein niedrigeres Server-Split-Feld
     senkt das nie; fehlt der Stand, ist er unbekannt (null),
     nie geraten und nie aufgefuellt. 0 ist echt benutzbar-0. */
  function usableOf(w, cur) {
    if (cur !== 'coins' && cur !== 'diamonds') return null;
    w = walletObj(w) || {};
    /* 5552: nur der volle Stand zaehlt - ein niedrigeres
       Split-Feld darf nie senken. */
    return balAlias(w, cur); /* 107/6153 */
  }
  function usable(cur) {
    if (cur !== 'coins' && cur !== 'diamonds') return null;
    return usableOf(effectiveWallet(), cur);
  }
  /* Tauschbar = derselbe volle Stand, Max = alles. */
  function exchangeable(cur) { return usable(cur); }
  function exchangeSpreadPercent() {
    /* 5658: Haupt-Admin tauscht serverseitig fair (0). Die
       Shop-Katalog-Wallet meldet dagegen 10 fuer alle und
       ueberschrieb per renderWallet die Vorschau - der Tausch
       buchte fair, das Echo galt als falsch. Name entscheidet
       fuer den Haupt-Admin, sonst der Server-Wert. */
    /* 110/6453: fair (0) nur Haupt-Admin mit DB-Flag/Rang
       (isMainAdminMe), nie Name allein; Katalog meldet jetzt
       denselben Spread wie die Tausch-API. */
    if (isMainAdminMe()) return 0;
    var v = numVal(effectiveWallet().exchange_spread_percent);
    if (v != null && Number.isInteger(v) && v >= 0 && v < 100) {
      return v;
    }
    return 10;
  }
  function exchangeGot(dir, n, isFull147) { /*147/10151*/
    var p = exchangeSpreadPercent();
    var got;
    if (!Number.isSafeInteger(n)) {
      /* 5552/5652: Bruchteil exakt wie Server (Haupt-Admin
         gerundet, sonst Spread abgerundet), beide Richtungen. */
      if (!(n > 0)) return 0;
      /* 148/10261 nie aufrunden (Split-Mint), wie Server. */
      got = dir === 'coins_to_diamonds'
        ? Math.floor(n * 149 * (100 - p) / 10000)
        : Math.floor(n * (100 - p) / 149);
    } else {
      var bn = BigInt(n);
      got = Number(dir === 'coins_to_diamonds'
        ? bn * 149n * BigInt(100 - p) / 10000n
        : bn * BigInt(100 - p) / 149n); /*148/10261 Floor*/
    }
    /* 5652: Kleinstbetrag rundete auf 0 und war gar nicht
       tauschbar (Rest blieb stehen). Server schreibt dann
       exakt bruchteilig gut - Vorschau/Echo ebenso, damit
       Max wirklich alles bis 0 tauscht. */
    if (got <= 0 && n > 0) {
      /* 147/10151: mind. 1 Coin nur fuer den vollen Rest
         (Max/all_in, Quelle exakt 0) - Teilbetraege unter
         1 Coin sind zu klein (sonst Splitting = Mint). */
      got = dir === 'coins_to_diamonds'
        ? n * (p === 0 ? 149 / 100 : 149 * (100 - p) / 10000)
        /* 149/10351: <1 Diamant nie 1 Coin (Geschenk-Kreislauf
           1 Coin -> 0,75 Diamanten -> 1 Coin), wie Server. */
        : (isFull147 && n >= 1 ? 1 : 0);
    }
    return got;
  }
  function parseExchangeAmount(raw, dir) {
    /* 5653: beide Richtungen Bruchteil + deutsche Tausender. */
    return parseAmountInput(raw, false);
  }
  function renderWallet(w, opts) {
    var walletOwner133 = ownKey(); /* 133/8783 Konto-Bindung */
    if (!w || typeof w !== 'object') w = {};
    /* 132/8682: Alias-Widerspruch (coins:100 neben
       coins_balance:0) ist unbekannt - normWallet liess
       sonst den einen Wert als Stand stehen. */
    var wCoins132 = balAlias(w, 'coins');
    var wDia132 = balAlias(w, 'diamonds');
    w = normWallet(Object.assign({}, w)); /* 107/6153 */
    w.coins = wCoins132; w.diamonds = wDia132;
    /* Snapshot 99: Serverstand exakt zeigen - auch 0 und auch
       niedriger als vorher. Nichts wird angehoben, aufgefuellt
       oder aus einem alten Stand geheilt; fehlend/kaputt ist
       ehrlich unbekannt ('-'), nie ein alter Stand. */
    w.coins = balVal(w.coins, 'coins');
    w.diamonds = balVal(w.diamonds, 'diamonds'); /* 5551 */
    /* 116/7052: Echo ohne Spread/Echtgeld-Flag darf den
       bestaetigten Wert nicht auf Default 10 zuruecksetzen
       (Vorschau waere falsch, Max-Tausch bis 0 bliebe
       moeglich, aber Gutschrift-Vorschau luege). Konto-
       Wechsel leert walletState.wallet vorher. */
    var prevW = walletState.wallet;
    if (prevW) {
      if (numVal(w.exchange_spread_percent) == null &&
          numVal(prevW.exchange_spread_percent) != null) {
        w.exchange_spread_percent =
          prevW.exchange_spread_percent;
      }
      if (w.real_money_topup_enabled === undefined &&
          prevW.real_money_topup_enabled !== undefined) {
        w.real_money_topup_enabled =
          prevW.real_money_topup_enabled;
      }
    }
    w.total_eur = walletTotalEur(w);
    walletState.wallet = w;
    var staleNote = walletState.loadError; walletState.loadError = '';
    if (typeof shopState !== 'undefined' && shopState.catalog &&
        shopState.catalog._owner === ownKey()) {
      shopState.catalog.wallet = w;
      var shopAcc = document.getElementById('flv-shop-acc');
      var shopBody = shopAcc && shopAcc.querySelector('.flv-acc-body');
      if (shopBody && shopAcc.open && !shopState.buying &&
          shopBody.querySelector('[data-buy],[data-shop-cat]')) {
        renderShop(shopBody);
      }
    }
    var body = $('#flv-wallet-body'); if (!body) return;
    /* Snapshot 52 (652): Neuzeichnen (z. B. Shop-Katalog/Kauf-Fehler)
       darf getippten Tausch-Betrag/Richtung nicht wegwerfen. */
    var oldDir = $('#flv-ex-dir'), oldAmt = $('#flv-ex-amount');
    var keepDir = oldDir ? oldDir.value : null;
    var keepAmt = oldAmt && !walletState.clearExchange ? oldAmt.value : '';
    /* 121/7547: Fokus/Cursor im Tausch-Formular halten. */
    var keepExFocus = document.activeElement === oldAmt
      ? 'amt' : document.activeElement === oldDir ? 'dir' : '';
    /* 122/7648: Fokus auf Max/Schnellbetrag/Tausch-Knopf
       ueberlebt Neuaufbau statt ins Leere zu fallen. */
    var keepExSel2 = '';
    var exAe = document.activeElement;
    if (!keepExFocus && exAe && body.contains(exAe)) {
      if (exAe.id) keepExSel2 = '#' + exAe.id;
      else if (exAe.getAttribute &&
          exAe.getAttribute('data-ex-quick')) {
        keepExSel2 = '[data-ex-quick="' +
          exAe.getAttribute('data-ex-quick')
            .replace(/"/g, '') + '"]';
      }
    }
    var keepExSel = oldAmt &&
      typeof oldAmt.selectionStart === 'number'
      ? [oldAmt.selectionStart, oldAmt.selectionEnd] : null;
    walletState.clearExchange = false;
    body.innerHTML =
      kvRow('🪙 Coins', fmtNum(w.coins), /* 142/9626 */
        'data-wallet-val="coins"') +
      kvRow('💎 Diamanten', fmtNum(w.diamonds),
        'data-wallet-val="diamonds"') +
      kvRow('Rechenwert (kein Echtgeld)', fmtEur(w.total_eur), /*147/10154 nicht auszahlbar*/
        'data-wallet-val="total"') +
      '<p class="flv-note">Alles bis 0 nutzbar · Echtgeld aus · Rechenwert ist nicht auszahlbar.</p>' + /*147/10154*/
      /* 114/6858: kein manuelles Neuladen noetig, Zahlen
         kommen quasi live in place; Retry nur bei Fehler. */
      '' +
      (staleNote
        ? '<div class="flv-row"><button type="button" ' +
          'class="flv-btn alt" id="flv-wallet-refresh">' +
          '🔄 Guthaben erneut laden</button></div>' : '') +
      '' +
      (staleNote
        ? '<p class="flv-note">⚠️ ' + esc(staleNote) +
          ' Letzter bestätigter Stand bleibt stehen.</p>' : '') +
      '' +
      '<h3>👑 Abo-Stufen</h3>' +
      '<table class="flv-paywall150" aria-label="Geplante Abo-Stufen, noch nicht kaufbar, Echtgeld aus"><thead><tr><th scope="col">Stufe</th><th scope="col">Preis/Monat (geplant)</th><th scope="col">Coins/Monat (geplant)</th><th scope="col">Boost (geplant)</th><th scope="col">SuperLike/Tag (geplant)</th></tr></thead><tbody>' +
      '<tr><th scope="row">Free (aktiv)</th><td>0 €</td><td>–</td><td>–</td><td>1</td></tr>' +
      '<tr><th scope="row">Plus (geplant)</th><td>9,99 €</td><td>500</td><td>✓</td><td>5</td></tr>' +
      '<tr><th scope="row">Premium (geplant)</th><td>19,99–24,99 €</td><td>1.500</td><td>✓</td><td>10</td></tr>' +
      '<tr><th scope="row">VIP (geplant)</th><td>39,99–49,99 €</td><td>4.000</td><td>✓</td><td>25</td></tr>' +
      '</tbody></table>' +
      '<p class="flv-note">Geplante Stufen, noch nicht aktiv: Echtgeld ist aus, Abo noch nicht kaufbar, es wird nichts abgebucht und keine Coins gutgeschrieben. E-Mail-Bestätigung ist kostenlos für alle; eine Selfie-/Ausweis-Verifizierung gibt es noch nicht. Basis bleibt gratis. Aktuell kaufbar ist nur das Premium-Extra im Shop mit Coins/Diamanten: Wer mag mich, 5 Super-Herzen/Tag statt 1 und 50 Dating-Profile pro Laden statt 20; Boost ist ein eigenes Shop-Extra und nicht in Premium enthalten. Die 10/25 SuperLikes und Coins der geplanten Premium-/VIP-Stufen werden aktuell nicht gewährt.</p>' + /*153/12153*/
      '<div class="flv-row"><button type="button" class="flv-btn" id="flv-abo-upgrade153" disabled aria-disabled="true">Upgrade – Echtgeld aus, noch nicht kaufbar</button></div>' +
      '<h3>🔁 Coins ⇄ Diamanten tauschen</h3>' +
      '<label class="flv-label" for="flv-ex-dir">Richtung</label>' +
      '<select class="flv-select" id="flv-ex-dir">' +
      '<option value="coins_to_diamonds">Coins → Diamanten</option>' +
      '<option value="diamonds_to_coins">Diamanten → Coins</option></select>' +
      '<label class="flv-label" for="flv-ex-amount">Betrag</label>' +
      '<input class="flv-input" id="flv-ex-amount" type="text" inputmode="decimal" autocomplete="off" placeholder="z. B. 1.000 oder 10,5">' + /* 5552 + 142/9626 */
      /* Schnellbetraege; 'Max (alles)' = voller Stand. */
      '<div class="flv-chips flv-ex-quick">' +
      [10, 100, 1000].map(function (q) {
        return '<button type="button" class="flv-chip-btn" ' +
          'data-ex-quick="' + q + '">' + fmtNum(q) + '</button>';
      }).join('') +
      '<button type="button" class="flv-chip-btn" data-ex-quick="max">' +
      'Max (alles)</button>' +
      '<button type="button" class="flv-chip-btn" id="flv-ex-swap">' +
      '⇄ Richtung tauschen</button></div>' +
      '<p class="flv-note" id="flv-ex-preview">Betrag eingeben.</p>' +
      '<div class="flv-row"><button class="flv-btn" id="flv-ex-btn" disabled>Tauschen</button></div>';
    var wr = $('#flv-wallet-refresh');
    if (wr) wr.addEventListener('click', function () {
      /* Snapshot 67 (2165): waehrend eines Tauschs kein Neuzeichnen
         der Wallet - sonst bleibt der neue Tausch-Knopf nach einem
         Fehler gesperrt stehen. */
      if (walletState.exchanging) return;
      wr.disabled = true; loadWallet(); refreshAcc('flv-tx-acc');
    });
    var dir = $('#flv-ex-dir'), amt = $('#flv-ex-amount');
    if (keepDir) dir.value = keepDir;
    if (keepAmt) amt.value = keepAmt;
    var preview = function (keepKey) {
      /* Snapshot 68 (2266): Key NICHT bei Eingabe loeschen - sonst
         bekaeme derselbe Tausch nach verlorener Antwort + Betrag
         weg/zurueck einen neuen Key und koennte doppelt buchen.
         Neuer Key nur bei anderer Signatur (Klick) / Erfolg / totem Key. */
      var n = parseExchangeAmount(amt.value, dir.value); /* 5552 */
      var out = $('#flv-ex-preview');
      var exBtn = $('#flv-ex-btn');
      /* Snapshot 100 (5454): kein kuenstlicher Deckel - der
         volle Stand ist tauschbar (Max = alles), auch ueber
         einer Billion. Nur sichere ganze Zahlen. */
      if (!isFinite(n) || n <= 0 || n > Number.MAX_SAFE_INTEGER) {
        out.textContent = amt.value.trim() !== ''
          ? 'Betrag über 0, z. B. 1.000 oder 10,5.'
          : 'Betrag eingeben.'; /*144/9860*/
        if (exBtn) exBtn.disabled = true;
        return null;
      }
      /* Snapshot 49 (363): ueber dem bekannten Guthaben gleich ehrlich
         warnen und sperren, statt erst den Server ablehnen zu lassen.
         Unbekanntes Guthaben entscheidet weiter der Server. */
      /* Snapshot 99: Sperre nur ueber dem vollen Stand. */
      /* 145/9988: Coins sind ganzzahlig (Server 139/9367) -
         10,5 Coins zeigte eine Gutschrift und aktivierte den
         Knopf, der Tausch scheiterte dann erst am Server.
         Diamanten duerfen Bruch sein (bis exakt 0). */
      if (dir.value === 'coins_to_diamonds' &&
          !Number.isSafeInteger(n)) {
        out.textContent = 'Coins bitte als ganze Zahl tauschen, ' +
          'z. B. 10 oder 1.000. Diamanten dürfen Bruch sein.';
        if (exBtn) exBtn.disabled = true;
        return null;
      }
      var cur = dir.value === 'coins_to_diamonds' ? 'coins' : 'diamonds';
      var have = exchangeable(cur);
      if (have != null && n > have) {
        out.textContent = 'Max. ' + fmtNum(have) + ' ' +
          (dir.value === 'coins_to_diamonds' ? 'Coins' : 'Diamanten') +
          ' (alles bis 0).'; /*144/9860*/
        if (exBtn) exBtn.disabled = true;
        return null;
      }
      /* Vorschau exakt wie Server per exchange_spread_percent
         (Haupt-Admin 0 = fair gerundet, sonst Spread, BigInt),
         verbindlich ist nur die Server-Antwort nach dem Tausch. */
      var got = exchangeGot(dir.value, n, have != null && n === have); /*147/10151*/
      if (!isFinite(got) || got > Number.MAX_SAFE_INTEGER) {
        out.textContent = 'Betrag zu groß für einen Tausch in einem Schritt – ' +
          'bitte kleiner tauschen. Es wurde nichts getauscht, dein Stand bleibt unverändert.';
        if (exBtn) exBtn.disabled = true;
        return null;
      }
      /* 129/8341 Ziel-Overflow vorher sperren (Server: wallet_limit).
         Keine Schutzgrenze: Quelle geht komplett bis 0. */
      var dstHave = exchangeable(dir.value === 'coins_to_diamonds'
        ? 'diamonds' : 'coins');
      if (dstHave != null && dstHave + got > Number.MAX_SAFE_INTEGER) {
        out.textContent = 'Guthaben-Limit in der Zielwährung: so viel passt ' +
          'nicht mehr dazu – bitte kleiner tauschen. Es wurde nichts ' +
          'getauscht, dein Stand bleibt unverändert (keine Schutzgrenze, ' +
          'deine Quelle darf komplett bis 0 gehen).';
        if (exBtn) exBtn.disabled = true;
        return null;
      }
      /* 5652: got darf Bruchteil sein (Kleinstbetrag), nie 0. */
      if (!(got > 0)) {
        out.textContent = dir.value === 'diamonds_to_coins'
          ? 'Zu klein für 1 Coin – mehr Diamanten oder Max (voller Rest, danach 0) tauschen.'
          : 'Betrag zu klein für einen Tausch.'; /*147/10151*/
        if (exBtn) exBtn.disabled = true;
        return got;
      }
      if (exBtn) exBtn.disabled = walletState.exchanging;
      var spread = exchangeSpreadPercent();
      out.textContent = (have == null
        ? 'Guthaben gerade unbekannt – der Server entscheidet beim Tauschen. ' : '') +
        'Du gibst ' + fmtNum(n) + ' ' +
        (dir.value === 'coins_to_diamonds' ? 'Coins' : 'Diamanten') +
        (have != null && n === have
          ? ' (voller Stand – danach hast du 0 ' +
            (dir.value === 'coins_to_diamonds'
              ? 'Coins' : 'Diamanten') + ')' : '') + /* 114/6853 */
        ' und bekommst ' + fmtNum(got) + ' ' +
        (dir.value === 'coins_to_diamonds' ? 'Diamanten' : 'Coins') +
        (spread === 0
          ? ' (fairer Kurs, ohne Tausch-Abstand).'
          : ' (' + spread + ' % Tausch-Abstand).');
      return got;
    };
    dir.addEventListener('change', preview);
    amt.addEventListener('input', preview);
    body.querySelectorAll('[data-ex-quick]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (walletState.exchanging) return;
        var q = b.getAttribute('data-ex-quick');
        if (q === 'max') {
          var cur2 = dir.value === 'coins_to_diamonds' ? 'coins' : 'diamonds';
          var have2 = exchangeable(cur2); /* Max (alles): voller Stand */
          if (have2 == null) return toast('Guthaben gerade unbekannt – bitte neu laden.');
          if (have2 <= 0) return toast('Kein Guthaben zum Tauschen.');
          amt.value = plainAmountString(have2); /* 5653 Max ohne Exponent */
        } else amt.value = q;
        preview();
        amt.focus();
      });
    });
    var swapBtn = $('#flv-ex-swap');
    if (swapBtn) swapBtn.addEventListener('click', function () {
      if (walletState.exchanging) return;
      dir.value = dir.value === 'coins_to_diamonds'
        ? 'diamonds_to_coins' : 'coins_to_diamonds';
      preview();
    });
    if (keepAmt) preview(true); /* Vorschau zum erhaltenen Betrag zeigen */
    if (keepExSel2 && !walletState.exchanging) { /* 122/7648 */
      var exF = body.querySelector(keepExSel2);
      if (exF && !exF.disabled) {
        exF.focus({ preventScroll: true });
      }
    }
    if (keepExFocus && !walletState.exchanging) { /* 121/7547 */
      (keepExFocus === 'dir' ? dir : amt)
        .focus({ preventScroll: true });
      if (keepExSel && amt.setSelectionRange &&
          keepExFocus === 'amt') {
        try { amt.setSelectionRange(keepExSel[0], keepExSel[1]); }
        catch (e) {}
      }
    }
    /* Snapshot 67 (2165): wurde die Wallet waehrend eines Tauschs
       neu gezeichnet (z. B. Shop-Kauf/Admin), bleibt das neue
       Formular gesperrt, bis der Tausch fertig ist. */
    if (walletState.exchanging) {
      dir.disabled = true; amt.disabled = true;
      if (wr) wr.disabled = true;
      body.querySelectorAll('[data-ex-quick],#flv-ex-swap')
        .forEach(function (x) { x.disabled = true; });
    }
    $('#flv-ex-btn').addEventListener('click', function (ev) {
      /* Snapshot 70 (2465/2466): kein Tausch parallel zum Shop-Kauf -
         das aeltere Wallet-Echo koennte den neueren Stand danach
         wieder senken/ueberschreiben. */
      if (typeof shopState !== 'undefined' && shopState.buying) {
        return toast('Bitte kurz warten – ein Kauf läuft gerade.');
      }
      if (walletState.exchanging) { /* 106/6053: kein Doppel-Tausch */
        return toast('Bitte kurz warten – ein Tausch läuft gerade.');
      }
      /* 133/8783: Konto-Wechsel seit Anzeige - nie fuer das
         neue Konto mit altem Stand tauschen (bis 0 ehrlich
         nur fuer das angezeigte Konto). */
      if (!walletOwner133 || ownKey() !== walletOwner133) {
        return toast('Konto gewechselt – bitte Wallet neu laden. Es wurde nichts getauscht.');
      }
      var n = parseExchangeAmount(amt.value, dir.value), got = preview(true); /* 5552 */
      if (got == null) return toast('Bitte einen gültigen Betrag eingeben.');
      if (got <= 0) return toast('Betrag zu klein für einen Tausch.');
      var from = dir.value === 'coins_to_diamonds' ? 'Coins' : 'Diamanten';
      var to = dir.value === 'coins_to_diamonds' ? 'Diamanten' : 'Coins';
      /* 106/6053: voller Stand = ehrlich Rest 0, kein Schutz. */
      var fullNow = exchangeable(dir.value === 'coins_to_diamonds'
        ? 'coins' : 'diamonds');
      if (!confirm(fmtNum(n) + ' ' + from + ' gegen ' + fmtNum(got) + ' ' +
          to + ' tauschen?' + (fullNow != null && n === fullNow
            ? ' Das ist dein voller Stand – danach hast du 0 ' +
              from + '.' : ''))) return;
      var sig = dir.value + ':' + n;
      /* Snapshot 73 (2766): gesendete Richtung/Betrag/Gutschrift
         festhalten - Erfolg nur, wenn das Server-Echo exakt dazu
         passt (fremdes/altes Wallet-Echo ist kein Tausch-Beweis). */
      var sentDir = dir.value, sentAmt = n, sentGot = got;
      if (walletState.exchangeSig !== sig || !walletState.exchangeKey) {
        walletState.exchangeKey = idemKey('exchange');
        walletState.exchangeSig = sig;
      }
      ev.target.disabled = true;
      walletState.exchanging = true;
      dir.disabled = true; amt.disabled = true;
      body.querySelectorAll('[data-ex-quick],#flv-ex-swap')
        .forEach(function (x) { x.disabled = true; });
      var fullHave = exchangeable(dir.value === 'coins_to_diamonds'
        ? 'coins' : 'diamonds');
      var exBody = { direction: dir.value, amount: n,
        idempotency_key: walletState.exchangeKey };
      /* 5552: Max = all_in, Server tauscht exakt den vollen
         Stand bis 0 (auch Bruchteil), nie negativ. */
      if (fullHave != null && n === fullHave) exBody.all_in = true;
      api('/wallet/exchange', { method: 'POST', body: exBody })
        .then(function (r) {
          walletState.exchanging = false;
          walletState.seq++; /* aeltere parallele Antworten verwerfen */
          /* Snapshot 66 (2066): ohne vollstaendiges Wallet-Echo kein
             Erfolgs-Toast und Key bleibt (Retry = duplicate-sicher). */
          /* Snapshot 73 (2766): Richtung/Betrag/beide Deltas muessen
             exakt dem gesendeten Tausch entsprechen. */
          /* 105/5955: Echo darf im Wrapper stehen, oberes
             Feld gewinnt; exWrapOk lehnt Widerspruch ab. */
          var exEchoOk = r && wrapField(r, 'direction') === sentDir &&
            decVal(wrapField(r, 'amount')) === sentAmt &&
            decVal(wrapField(r, 'coins_delta')) ===
              (sentDir === 'coins_to_diamonds' ? -sentAmt : sentGot) &&
            decVal(wrapField(r, 'diamonds_delta')) ===
              (sentDir === 'coins_to_diamonds' ? sentGot : -sentAmt);
          /* Snapshot 82 (3666): widersprechendes Tausch-Echo
             in data/result/response/payload ist kein Erfolg. */
          var exWrapOk = [r && r.data, r && r.result,
            r && r.response, r && r.payload].every(function (w) {
              return !w || typeof w !== 'object' ||
                ((w.direction === undefined ||
                  w.direction === sentDir) &&
                 (w.amount === undefined ||
                  decVal(w.amount) === sentAmt) &&
                 (w.coins_delta === undefined ||
                  decVal(w.coins_delta) ===
                    (sentDir === 'coins_to_diamonds'
                      ? -sentAmt : sentGot)) &&
                 (w.diamonds_delta === undefined ||
                  decVal(w.diamonds_delta) ===
                    (sentDir === 'coins_to_diamonds'
                      ? sentGot : -sentAmt))) /* 5552 */;
            });
          if (r.ok !== true || echoForeignAccount(r) ||
              !echoNoContradiction(r, ['ok']) ||
              !exEchoOk || !exWrapOk ||
              !walletEchoOk(wrapField(r, 'wallet')) ||
              !walletEchoConsistent(r)) { /* 105/5955 */
            dir.disabled = false; amt.disabled = false;
            body.querySelectorAll('[data-ex-quick],#flv-ex-swap')
              .forEach(function (x) { x.disabled = false; });
            preview(true);
            toast('⚠️ Server hat den Tausch nicht bestätigt – bitte Guthaben neu laden und prüfen.');
            walletState.reloadAfterBusy = false;
            loadWallet(); refreshAcc('flv-tx-acc');
            return;
          }
          if (walletState.reloadAfterBusy) {
            walletState.reloadAfterBusy = false;
            setTimeout(loadWallet, 0);
          }
          walletState.clearExchange = true; /* Erfolg: Betrag nicht stehen lassen */
          walletState.exchangeKey = null; walletState.exchangeSig = '';
          toast(flagTrue(wrapField(r, 'duplicate'))
            ? 'Tausch war schon gebucht – nicht doppelt.'
            : 'Tausch erledigt.');
          renderWallet(wrapField(r, 'wallet'), { booked: true });
          refreshAcc('flv-tx-acc');
        })
        .catch(function (e) {
          walletState.exchanging = false;
          /* Snapshot 67 (2166): Konflikt/ungueltiger Key ist tot -
             mit demselben Key wuerde jeder Retry wieder scheitern,
             naechster Versuch bekommt einen neuen Key. Bei Netz-/
             Guthaben-Fehlern bleibt der Key (duplicate-sicher). */
          if (e.code === 'idempotency_conflict' ||
              e.code === 'idempotency_key_invalid') {
            walletState.exchangeKey = null; walletState.exchangeSig = '';
          }
          dir.disabled = false; amt.disabled = false;
          body.querySelectorAll('[data-ex-quick],#flv-ex-swap')
            .forEach(function (x) { x.disabled = false; });
          preview(true);
          /* 2165: Formular wurde parallel neu gezeichnet -> das
             aktuelle Formular entsperren statt des abgetrennten. */
          if (!document.contains(amt) && walletState.wallet) {
            renderWallet(walletState.wallet);
          }
          if (walletState.reloadAfterBusy) {
            walletState.reloadAfterBusy = false; loadWallet();
          }
          toast(e.message); /* Guthaben-Anzeige bleibt unverändert */
        });
    });
  }
  function loadWallet() {
    /* Snapshot 69 (2365): waehrend Tausch/Kauf kein paralleles
       Laden - die Antwort koennte den Stand VOR der Buchung nach
       dem Erfolgs-Echo zeigen (Anzeige gesenkt). Danach neu laden. */
    if (walletState.exchanging ||
        (typeof shopState !== 'undefined' && shopState.buying)) {
      walletState.reloadAfterBusy = true; return;
    }
    var seq = ++walletState.seq; /* neuester Ladevorgang gewinnt */
    apiRetry('/wallet', 3).then(function (r) { /* 101 Zusatz */
      if (seq !== walletState.seq) return; /* neuerer Stand gewinnt */
      if (walletState.exchanging ||
        (typeof shopState !== 'undefined' && shopState.buying)) {
        walletState.reloadAfterBusy = true; return;
      }
      /* Snapshot 75 (2963): Wallet eines fremden Kontos nie als
         eigenen Stand zeigen. */
      if (echoForeignAccount(r)) {
        throw new Error('Wallet konnte nicht geladen werden.');
      }
      /* 5558: Wallet darf in data/result oder flach stehen. */
      var wCand = walletObj(wrapField(r, 'wallet')) || /* 5853 */
        /* 108/6253: Stand auch im balance/balances-Container */
        [wrapField(r, 'balances'), wrapField(r, 'balance'),
         wrapField(r, 'funds'), wrapField(r, 'guthaben'),
         r, r.data, r.result, r.response, r.payload]
          .filter(function (o) {
            return o && typeof o === 'object' &&
              (balAlias(o, 'coins') != null ||
               balAlias(o, 'diamonds') != null); /* 107/6153 */
          })[0] || null;
      if (readOk(r) && wCand && walletEchoConsistent(r) &&
          walletEchoOk(wCand)) {
        renderWallet(wCand, { booked: true }); /* frischer Serverstand exakt, darf 0 sein */
      }
      else throw new Error('Wallet konnte nicht geladen werden.');
    }).catch(function (e) {
      if (seq !== walletState.seq) return;
      /* Snapshot 101 Zusatz (Ursache bewiesen): /wallet ist
         nicht compat-exempt und meldete 'Gerade nicht
         moeglich' (503), waehrend /shop/catalog gesund mit
         Wallet antwortet. Gesunder Katalog-Stand traegt die
         Wallet, statt falscher Fehlermeldung. 401 bleibt 401. */
      if (!e || e.status !== 401) {
        return apiRetry('/shop/catalog', 2).then(function (cat) {
          if (seq !== walletState.seq) return;
          if (readOk(cat) && walletObj(wrapField(cat, 'wallet')) &&
              walletEchoConsistent(cat) && !echoForeignAccount(cat) &&
              walletEchoOk(wrapField(cat, 'wallet'))) {
            renderWallet(wrapField(cat, 'wallet'),
              { booked: true }); /* 5853 */
            return;
          }
          throw e;
        }).catch(function () {
          if (seq === walletState.seq) walletLoadFailed(e);
        });
      }
      walletLoadFailed(e);
    });
    function walletLoadFailed(e) {
      /* 1961: Ladefehler senkt/loescht keinen bestaetigten Stand. */
      if (walletState.wallet &&
          (balVal(walletState.wallet.coins, 'coins') != null ||
           balVal(walletState.wallet.diamonds, 'diamonds') != null)) {
        walletState.loadError = 'Guthaben konnte nicht neu geladen werden.';
        renderWallet(walletState.wallet);
        toast('Guthaben nicht neu geladen – letzter Stand bleibt.');
        return;
      }
      var body = $('#flv-wallet-body');
      if (body) body.innerHTML = '<p class="flv-note">⚠️ ' + esc(e.message) +
        '</p><div class="flv-row"><button class="flv-btn alt" id="flv-wallet-retry">' +
        'Erneut versuchen</button></div>';
      var b = $('#flv-wallet-retry');
      if (b) bindRetryBackoff(b, e, loadWallet); /* 111/6552 */
    }
  }
  /* 114/6852+6854+6858: Wallet/Shop-Zahlen quasi live
     ohne Flackern. Alle 45 s EIN stiller /wallet-Call, nur
     Profil sichtbar, Dokument sichtbar/online, niemand
     tippt, kein Tausch/Kauf laeuft. Geaenderte Werte werden
     NUR in place als Text ersetzt (Coins/Diamanten/Wert,
     Shop-Guthaben, Kauf-Knoepfe bezahlbar ja/nein,
     Nicht-genug-Hinweis) - kein Neuaufbau, kein Scroll-
     sprung, kein Toast, Eingaben bleiben stehen. Voller
     Stand bleibt benutzbar bis 0 (kein Schutz/Floor),
     Preis = Stand ist bezahlbar (Rest 0). Fehler: alter
     bestaetigter Stand bleibt, Backoff 90/180/300 s,
     429-Wartezeit respektiert, 401 stoppt. Fremdkonto-/
     Widerspruchs-Antwort wird verworfen, nie geraten. */
  var walletAuto = { timer: null, busy: false, fails: 0,
    last: 0, stopped: false };
  function walletAutoSchedule(ms) {
    if (walletAuto.stopped) return;
    clearTimeout(walletAuto.timer);
    walletAuto.timer = setTimeout(walletAutoTick, ms);
  }
  function walletAutoVisible() {
    var view = $('#flv-view-profile');
    return navCurrentView === 'profile' && view && !view.hidden &&
      !document.hidden && state.me &&
      strVal(state.me.username).trim() &&
      (typeof navigator === 'undefined' ||
        navigator.onLine !== false) &&
      !!view.querySelector('[data-wallet-val="coins"]');
  }
  function walletAutoApply(w) {
    var wCoins132 = balAlias(w, 'coins'); /* 132/8682 */
    var wDia132 = balAlias(w, 'diamonds');
    w = normWallet(Object.assign({}, w));
    w.coins = wCoins132; w.diamonds = wDia132;
    w.coins = balVal(w.coins, 'coins');
    w.diamonds = balVal(w.diamonds, 'diamonds');
    /* 116/7052: wie renderWallet - Spread/Flag erhalten. */
    var prevAW = walletState.wallet;
    if (prevAW) {
      if (numVal(w.exchange_spread_percent) == null &&
          numVal(prevAW.exchange_spread_percent) != null) {
        w.exchange_spread_percent =
          prevAW.exchange_spread_percent;
      }
      if (w.real_money_topup_enabled === undefined &&
          prevAW.real_money_topup_enabled !== undefined) {
        w.real_money_topup_enabled =
          prevAW.real_money_topup_enabled;
      }
    }
    w.total_eur = walletTotalEur(w);
    walletState.wallet = w;
    if (typeof shopState !== 'undefined' && shopState.catalog &&
        shopState.catalog._owner === ownKey()) {
      shopState.catalog.wallet = w;
    }
    var setTxt = function (sel, txt) {
      /* 120/7448: ALLE Anzeige-Knoten in place (nicht nur der
         erste), nur bei echter Aenderung - kein Flackern,
         kein veralteter Zweitstand. */
      document.querySelectorAll(sel).forEach(function (el) {
        if (el.textContent !== txt) el.textContent = txt;
      });
    };
    setTxt('[data-wallet-val="coins"]', fmtNum(w.coins));
    setTxt('[data-wallet-val="diamonds"]', fmtNum(w.diamonds));
    setTxt('[data-wallet-val="total"]', fmtEur(w.total_eur));
    var balTxt = function (cur, icon) {
      var total = usable(cur);
      return total === null ? icon + ' …' /*148/10225 Zahlen kein '-'*/
        : icon + ' ' + fmtNum(total) + ' gesamt · alles benutzbar';
    };
    setTxt('[data-shop-balance]',
      balTxt('coins', '🪙') + ' · ' + balTxt('diamonds', '💎'));
    document.querySelectorAll('[data-buy][data-price]')
      .forEach(function (b) {
        var price = parseFloat(b.getAttribute('data-price'));
        var can = shopUsable(b.getAttribute('data-cur'));
        if (!isFinite(price) || can == null) return;
        var off = price > can; /* Preis = Stand geht, Rest 0 */
        /* 119/7348: nur bei echter Aenderung anfassen, sonst
           mutiert jeder 45-s-Tick alle Kauf-Knoepfe. */
        var wantDis = off || shopState.buying;
        if (b.disabled !== wantDis) b.disabled = wantDis;
        if (off && b.getAttribute('title') !==
            'Nicht genug Guthaben') {
          b.setAttribute('title', 'Nicht genug Guthaben');
        } else if (!off && b.hasAttribute('title')) {
          b.removeAttribute('title');
        }
      });
    document.querySelectorAll('.flv-shop-item')
      .forEach(function (item) {
        var note = item.querySelector('[data-too-dear]');
        if (!note) return;
        /* 124/7848: unbekannt aendert Hinweis nicht. */
        var btns2 = item.querySelectorAll('[data-buy][data-price]');
        if (Array.prototype.some.call(btns2, function (b) {
          return shopUsable(b.getAttribute('data-cur')) == null;
        })) return;
        var anyOff = Array.prototype.some.call(btns2,
          function (b) {
            var price = parseFloat(b.getAttribute('data-price'));
            var can = shopUsable(b.getAttribute('data-cur'));
            return isFinite(price) && can != null && price > can;
          });
        if (note.hidden === anyOff) note.hidden = !anyOff;
      });
    var amt = $('#flv-ex-amount');
    /* 116/7058: Vorschau nur bei echter Stand-Aenderung
       neu rechnen, nicht bei jedem 45-s-Tick. */
    var balChanged = !prevAW ||
      balVal(prevAW.coins, 'coins') !== w.coins ||
      balVal(prevAW.diamonds, 'diamonds') !== w.diamonds;
    if (balChanged && amt && amt.value.trim() &&
        !walletState.exchanging) {
      amt.dispatchEvent(new Event('input'));
    }
  }
  function walletAutoTick() {
    if (walletAuto.stopped || walletAuto.busy) return;
    if (!walletAutoVisible() || walletState.exchanging ||
        (typeof shopState !== 'undefined' && shopState.buying)) {
      walletAutoSchedule(45000); return;
    }
    if (statsAutoTyping()) { walletAutoSchedule(15000); return; }
    walletAuto.busy = true; walletAuto.last = Date.now();
    var owner = ownKey();
    api('/wallet', { timeoutMs: 12000 }).then(function (r) {
      walletAuto.busy = false;
      if (ownKey() !== owner) { walletAutoSchedule(45000); return; }
      var wCand = walletObj(wrapField(r, 'wallet')) ||
        [wrapField(r, 'balances'), wrapField(r, 'balance'),
         wrapField(r, 'funds'), wrapField(r, 'guthaben'),
         r, r.data, r.result, r.response, r.payload]
          .filter(function (o) {
            return o && typeof o === 'object' &&
              (balAlias(o, 'coins') != null ||
               balAlias(o, 'diamonds') != null);
          })[0] || null;
      if (!readOk(r) || !wCand || echoForeignAccount(r) ||
          !walletEchoConsistent(r) || !walletEchoOk(wCand)) {
        throw new Error('wallet-unhealthy');
      }
      walletAuto.fails = 0;
      if (walletAutoVisible() && !walletState.exchanging &&
          !(typeof shopState !== 'undefined' && shopState.buying)) {
        walletAutoApply(wCand);
      }
      walletAutoSchedule(45000);
    }).catch(function (e) {
      walletAuto.busy = false;
      if (e && e.status === 401) { walletAuto.stopped = true; return; }
      walletAuto.fails++;
      var wait = Math.min(300000,
        45000 * Math.pow(2, walletAuto.fails));
      if (e && e.status === 429 && e.retryAfterSec) {
        wait = Math.max(wait, e.retryAfterSec * 1000 + 100);
      }
      walletAutoSchedule(wait);
    });
  }
  function walletAutoKick() {
    if (walletAuto.stopped || walletAuto.busy) return;
    if (Date.now() - walletAuto.last < 20000) return;
    if (walletAutoVisible()) walletAutoSchedule(800);
  }
  /* Snapshot 75 (2966): Server-Text darf keinen Echtgeld-Kauf
     versprechen (auch SEPA/Klarna/Dollar/Schreibvarianten) -
     Echtgeld ist ehrlich aus, Kauf nur Coins/Diamanten. */
  function realMoneyText(v) {
    /* Snapshot 78 (3268): auch Pfund/Franken/Kartenmarken/
       Rechnung/Raten/In-App/Checkout versprechen Echtgeld. */
    /* Snapshot 79 (3366): auch EUR/Waehrungscodes/-symbole,
       Prepaid/Guthabenkarte, EC-/Girokarte, Sofortueberweisung,
       Wero/Skrill/Trustly u. a. versprechen Echtgeld. */
    /* Snapshot 80 (3466): auch Bankkarte/Abbuchung/Ueberweisung
       allein, Ratenkauf/Finanzierung, Bargeld/Nachnahme, weitere
       Waehrungen/-symbole und getrennte Schreibweisen
       (P a y P a l, p.a.y.p.a.l) versprechen Echtgeld. */
    var t = strVal(v);
    /* Snapshot 83 (3768): Homoglyphen (PayPаl) und englische
       Echtgeld-Formen versprechen Echtgeld wie deutsche. */
    var compact = t.toLowerCase()
      .replace(/[аАαΑ]/g, 'a').replace(/[еЕεΕ]/g, 'e')
      .replace(/[оОοΟ]/g, 'o').replace(/[рРρΡ]/g, 'p')
      .replace(/[сС]/g, 'c').replace(/[хХχΧ]/g, 'x')
      .replace(/[уУυΥ]/g, 'y').replace(/[іІιΙ]/g, 'i')
      .replace(/[^a-zäöüß]/g, '');
    /* Snapshot 86 (4048): getrennte Schreibweisen (Master Card,
       Bank/Giro Karte) und weitere Anbieter (Revolut, Amazon/
       Shop/Meta Pay, JCB, Discover Card, Payoneer) versprechen
       Echtgeld wie PayPal - Echtgeld bleibt ehrlich aus. */
    if (/paypal|stripe|klarna|echtgeld|paysafecard|skrill|neteller|trustly|lastschrift|kreditkarte|creditcard|debitcard|banktransfer|geldtransfer|cashpayment|wiretransfer|mastercard|bankkarte|girokarte|revolut|amazonpay|shoppay|metapay|payoneer|discovercard/.test(compact)) {
      return true;
    }
    /* Snapshot 81 (3568): auch 'mit Geld kaufen' verspricht
       Echtgeld - 'bezahlt mit Diamanten' bleibt erlaubt. */
    /* Snapshot 82 (3668): auch Kartenzahlung, Kauf auf
       Rechnung/Kredit, Bankkonto, Geldkarte,
       Einzugsermaechtigung, bar zahlen versprechen
       Echtgeld - 'bezahlt mit Diamanten' bleibt erlaubt. */
    /* Snapshot 84 (3868): Teil-/Sofort-/Vor-/Anzahlung,
       Monatsrate, card payment/bank account/direct debit/
       invoice/BNPL versprechen Echtgeld wie PayPal. */
    /* Snapshot 85 (3968): Money/Payment/Pay now/Buy now,
       Zahlungsmethode, jetzt zahlen, Kauf auf Ziel,
       Finanzkauf/Leasing/Mietkauf/Bankeinzug versprechen
       Echtgeld - 'bezahlt mit Diamanten' bleibt erlaubt. */
    return /\bmoney\b|\bpayment\b|pay\s*now|buy\s*now|zahlungs(methode|art|weise)|jetzt\s+zahlen|monatlich\s+zahlen|kauf\s+auf\s+ziel|finanzkauf|\bleasing\b|mietkauf|bankeinzug|teilzahlung|monatsrate|sofortzahlung|vorauszahlung|anzahlung|card\s*payment|bank\s*account|direct\s*debit|\binvoice\b|buy\s*now\s*pay\s*later|\bbnpl\b|pay\s*by\s*card|\bg\s*pay\b|pay\s*-?\s*pal|stripe|echtgeld|\bgeld\b|kartenzahlung|(auf|per|mit)\s+rechnung|auf\s+kredit|bankkonto|geldkarte|einzugserm(ä|ae)chtigung|bar\s+zahlen|\bbezahlen\b|bankkarte|abbuchung|(ueber|über)weisung|ratenkauf|finanzierung|barzahlung|bargeld|nachnahme|geld\s*(senden|ueberweisen|überweisen)|kredit\s*-?\s*karte|debit\s*-?\s*karte|ec\s*-?\s*karte|girokarte|maestro|unionpay|diners|apple\s*pay|google\s*pay|samsung\s*pay|wechat\s*pay|kakao\s*pay|sepa|lastschrift|klarna|giropay|paydirekt|twint|wero|skrill|neteller|trustly|bancontact|paysafecard|mobilepay|swish|vipps|bizum|tikkie|sofort\s*(ueber|über)weisung|bank\s*(ueber|über)weisung|bankverbindung|\biban\b|vorkasse|rechnungskauf|ratenzahlung|handyrechnung|telefonrechnung|sms\s*-?\s*zahlung|prepaid|guthabenkarte|geschenkkarte|in\s*-?\s*app\s*-?\s*kauf|app\s*store|play\s*store|checkout|jetzt\s*bezahlen|bezahlung|zahlungspflichtig|kostenpflichtig|kredit\s+kaufen|in\s+raten|(mit|per)\s+karte|\beinzug\b|\bcash\b|credit\s*card|debit\s*card|bank\s*transfer|wire\s*transfer|pay\s+with|visa|mastercard|master\s+card|amex|\bjcb\b|discover\s+card|revolut|payoneer|(amazon|shop|meta)\s+pay|american\s*express|alipay|venmo|bitcoin|krypto|crypto|\$|€|£|¥|₹|₽|₩|₺|฿|₴|₸|₦|₱|₫|₡|₲|₨|\b(euro|eur|usd|dollar|gbp|chf|pfund|franken|jpy|cny|inr|rub|try|pln|czk|huf|dkk|sek|nok|ron|bgn|aud|cad|nzd|hkd|sgd|krw|brl|mxn|zar|aed|cent|yen|yuan|rubel|lira|zloty|forint|uah|kzt|ngn|php|vnd)\b/i
      .test(t);
  }
  /* Snapshot 78 (3268): Icon ist ein Zeichen, kein Server-Text -
     langer/Echtgeld-Text im Icon-Feld wird nie angezeigt. */
  function safeIcon(v, fallback) {
    var t = strVal(v).trim();
    if (!t || realMoneyText(t) || Array.from(t).length > 8 ||
        /[\u0000-\u001f\u007f]/.test(t)) return fallback;
    return t;
  }
  var TX_LABEL = { exchange: '🔁 Tausch', admin_adjust: '🛡️ Admin-Anpassung',
    live_gift: '🎁 Geschenk im Live', live_gift_sent: '🎁 Geschenk im Live gesendet',
    live_gift_received: '🎁 Geschenk im Live erhalten', live_extra: '🔴 Live-Extra',
    gift: '🎁 Geschenk im Live', shop: '🛒 Shop', shop_purchase: '🛒 Shop-Kauf',
    purchase: '🛒 Kauf', topup: '💳 Aufladung', top_up: '💳 Aufladung',
    refund: '↩️ Rückbuchung', payout: '💸 Auszahlung',
    subscription: '⭐ Abo', subscription_received: '⭐ Abo erhalten',
    membership: '⭐ Mitgliedschaft', membership_received: '⭐ Mitgliedschaft erhalten',
    premium: '⭐ Premium', bonus: '🎉 Bonus', reward: '🎉 Belohnung',
    live_reward: '🎁 Geschenk im Live erhalten',
    live_treasure: '🧰 Schatztruhe im Live',
    live_treasure_create: '🧰 Schatztruhe erstellt',
    live_treasure_refund: '🧰 Schatztruhe-Rest zurück',
    live_subscription: '⭐ Live-Abo',
    live_subscription_received: '⭐ Live-Abo erhalten',
    gift_sent: '🎁 Geschenk im Live gesendet', gift_received: '🎁 Geschenk im Live erhalten' };
  function txLabel(kind) {
    if (Object.prototype.hasOwnProperty.call(TX_LABEL, kind)) return TX_LABEL[kind]; /* 106/6055 */
    var s = strVal(kind).replace(/_/g, ' ').trim();
    /* Snapshot 79 (3366): unbekannte Art mit Echtgeld-Text
       (z. B. paypal_topup) wird nie als Kaufweg gezeigt. */
    if (!s || realMoneyText(s)) return '🧾 Buchung';
    s = s.slice(0, 40);
    return '🧾 ' + s.charAt(0).toUpperCase() + s.slice(1);
  }
  var txKind = '';
  /* Stand danach exakt wie gebucht (0 ist echt). */
  function afterVal(cur, v) {
    return balVal(v, cur); /* 5554 */
  }
  function loadTransactions(body) {
    /* 4554: alte, vom Backend unbekannte Filterart nie senden. */
    if (['', 'exchange', 'admin_adjust', 'shop', 'live_gift_sent',
         'live_gift_received', 'live_extra', 'live_treasure',
         'live_treasure_create', 'live_treasure_refund', 'gift_sent',
         'gift_received', 'live_subscription_received']
        .indexOf(txKind) < 0) txKind = '';
    var seq = accSeq(body);
    apiRetry('/wallet/transactions' + (txKind ? '?kind=' + encodeURIComponent(txKind) : ''), 2) /* 5559 */
      .then(function (r) {
      if (accStale(body, seq)) return;
      if (!readOk(r) || !wrapList(r, 'transactions')) { /* 105/5955 */
        throw new Error('Buchungen konnten nicht geladen werden.');
      }
      /* Snapshot 61 (1563): dieselbe Buchung (Quelle+Nr.) nur
         einmal zeigen/zaehlen/exportieren, keine Doppel-Summe. */
      var seenTx = {};
      var txIdOf = function (t) {
        /* Snapshot 62 (1665): Nr. 0/-5 ist keine Buchungsnummer. */
        return validId(t.id) ? String(intVal(t.id))
          : (typeof t.id === 'string' && t.id.trim() &&
             !/^-?\d+$/.test(t.id.trim()) ? t.id.trim() : '');
      };
      var txs = arrOf(wrapList(r, 'transactions')).filter(function (t) {
        var tid = txIdOf(t);
        if (!tid) return true;
        var k = strVal(t.source) + '|' + tid;
        if (seenTx[k]) return false;
        seenTx[k] = true; return true;
      });
      var filterHtml = '<label class="flv-label" for="flv-tx-kind">Art filtern</label>' +
        '<select class="flv-select" id="flv-tx-kind">' +
        /* Snapshot 91 (4554): nur Arten, die das Backend kennt
           (TX_KINDS) - live_reward/gift/purchase/subscription/
           bonus/reward/topup/refund/payout lehnte es mit 400 ab,
           der Filter zeigte dann einen Fehler statt Buchungen. */
        [['', 'Alle Buchungen'], ['exchange', '🔁 Tausch'], ['shop', '🛒 Shop'],
         ['live_gift_sent', '🎁 Geschenk im Live gesendet'],
         ['live_gift_received', '🎁 Geschenk im Live erhalten'],
         ['live_extra', '🔴 Live-Extra'], ['live_treasure', '🧰 Schatztruhe'],
         ['live_treasure_create', '🧰 Schatztruhe erstellt'],
         ['live_treasure_refund', '🧰 Schatztruhe-Rest zurück'],
         ['gift_sent', '🎁 Geschenk gesendet'],
         ['gift_received', '🎁 Geschenk erhalten'],
         ['live_subscription_received', '⭐ Live-Abo erhalten'],
         ['admin_adjust', '🛡️ Admin-Anpassung']].map(function (o) {
          return '<option value="' + o[0] + '"' + (txKind === o[0] ? ' selected' : '') +
            '>' + o[1] + '</option>';
        }).join('') + '</select>';
      var sumC = 0, sumD = 0, sumKnown = txs.length > 0;
      txs.forEach(function (t) {
        var cn = decVal(t.coins_delta), dn = decVal(t.diamonds_delta); /* 5655 */
        if (cn == null || dn == null) sumKnown = false;
        else { sumC += cn; sumD += dn; }
      });
      var txTools = (txs.length > 3
        ? '<input class="flv-search" id="flv-tx-q" type="search" ' +
          'placeholder="🔎 Buchungen durchsuchen (Text, Art, Datum) …" ' +
          'autocomplete="off" aria-label="Buchungen durchsuchen">' +
          '<p class="flv-note" id="flv-tx-q-count" role="status" ' +
          'aria-live="polite"></p>' : '') +
        '<div class="flv-row"><button type="button" class="flv-btn alt" ' +
        'id="flv-tx-csv">⬇️ Buchungen als CSV</button></div>' +
        (txs.length && sumKnown
          ? kvRow('Summe der gezeigten Buchungen',
              (signed(sumC) || '0') + ' 🪙 · ' + (signed(sumD) || '0') + ' 💎')
          : '');
      body.innerHTML = filterHtml + txTools + (txs.length ? txs.map(function (t) {
        var parts = [], seenLabel = {};
        var c = signed(decVal(t.coins_delta)), d = signed(decVal(t.diamonds_delta)); /* 5655 */
        if (c) parts.push(c + ' 🪙');
        else if (decVal(t.coins_delta) != null) parts.push('0 🪙');
        if (d) parts.push(d + ' 💎');
        else if (decVal(t.diamonds_delta) != null) parts.push('0 💎');
        var meta = [];
        if (strVal(t.created_at) && fmtDate(t.created_at)) meta.push(fmtDate(t.created_at));
        var tid2 = txIdOf(t);
        /* 5158: Quelle/Nr. mit Echtgeld-Text (paypal-…) nie
           sichtbar, suchbar oder im CSV - Echtgeld ist aus. */
        var visTid = tid2 && !realMoneyText(tid2) ? tid2 : '';
        var visSource = strVal(t.source) && !realMoneyText(t.source)
          ? t.source : '';
        if (visTid) meta.push('Nr. ' + (visSource ? visSource + '-' : '') + visTid);
        /* Stand danach exakt zeigen (0 bleibt 0). */
        if (balVal(t.coins_after, 'coins') != null) meta.push('Coins danach: ' + fmtNum(afterVal('coins', t.coins_after)));
        if (balVal(t.diamonds_after, 'diamonds') != null) meta.push('Diamanten danach: ' + fmtNum(afterVal('diamonds', t.diamonds_after)));
        return '<div class="flv-kv" data-tx-row data-search="' +
          /* 4956: Suche nur ueber sichtbaren Text - versteckter
             Echtgeld-Titel/-Detail darf per Suche nicht auffindbar
             sein (wie Shop-Suche 4759). */
          esc((((strVal(t.title) && !realMoneyText(t.title))
              ? t.title : txLabel(t.kind)) + ' ' +
            txLabel(t.kind) + ' ' + /* 5054: rohe Art (paypal_topup) nicht suchbar */
            ((strVal(t.detail) && !realMoneyText(t.detail))
              ? t.detail.replace(/_/g, ' ') : '') + ' ' +
            /* 5158: nur sichtbares (formatiertes) Datum + Meta,
               kein Rohdatum/versteckte Quelle in der Suche. */
            meta.join(' ')).toLowerCase()) +
          '"><span>' +
          esc((strVal(t.title) && !realMoneyText(t.title)
              ? t.title : txLabel(t.kind)) +
            (strVal(t.detail) && !realMoneyText(t.detail) &&
            t.detail !== strVal(t.title)
            ? ' · ' + t.detail.replace(/_/g, ' ') : '')) +
          (meta.length ? '<br><small>' + esc(meta.join(' · ')) + '</small>' : '') +
          '</span><b>' + esc(parts.join(' · ') || (decVal(t.coins_delta) != null && decVal(t.diamonds_delta) != null ? '0' : '…')) + '</b></div>';
      }).join('') + (isTrunc(r)
        ? '<p class="flv-note">Es werden nur die neuesten 200 Buchungen gezeigt.</p>' : '')
        : '<p class="flv-note">' + (txKind
          ? 'Keine Buchungen dieser Art.' : 'Noch keine Wallet-Buchungen.') + '</p>') +
        (isTrunc(r) && !txs.length
          ? '<p class="flv-note">Es werden nur die neuesten 200 Buchungen gezeigt.</p>' : '');
      var csvBtn = body.querySelector('#flv-tx-csv');
      if (csvBtn) csvBtn.addEventListener('click', function () {
        /* Snapshot 56 (1076): CSV aus den echt geladenen Buchungen
           bauen - der Server kennt kein format=csv (JSON = kein CSV).
           106/6057: exportiert wird, was die Suche zeigt (wie
           beschriftet), nicht heimlich alle Buchungen. */
        var shownTxs = txs;
        var txRows = body.querySelectorAll('[data-tx-row]');
        if (txRows.length === txs.length) {
          shownTxs = txs.filter(function (t, i) {
            return txRows[i].style.display !== 'none';
          });
        }
        if (!shownTxs.length) {
          return toast('Keine Buchungen zum Herunterladen.');
        }
        csvBtn.disabled = true; /* 106/6059: kein Doppel-Download */
        setTimeout(function () { csvBtn.disabled = false; }, 1500);
        var q = function (v) {
          var s = strVal(v);
          /* Snapshot 58 (1269): CSV-Formel-Injection - Titel/Details
             aus Serverdaten duerfen in Excel/Sheets keine Formel
             werden. Snapshot 61 (1564): auch nach Leerzeichen;
             echte Zahlen laufen ueber qn und bleiben Zahlen
             (-50 wurde vorher als Text "'-50" exportiert). */
          if (/^\s*[=+\-@|\t\r]/.test(s)) s = "'" + s; /* 106/6057: auch DDE '|' */
          return '"' + s.replace(/"/g, '""') + '"';
        };
        var qn = function (v) {
          var n = intVal(v);
          return n == null ? '""' : '"' + n + '"';
        };
        var qd = function (v) { /* 5858: kein 1e-7 im CSV */
          var n = decVal(v);
          return n == null ? '""'
            : '"' + plainAmountString(n) + '"';
        };
        var lines = [['Beleg', 'Datum', 'Art', 'Titel', 'Details',
          'Coins', 'Diamanten', 'Coins danach', 'Diamanten danach']
          .join(';')];
        shownTxs.forEach(function (t) { /* 106/6057 */
          var tid3 = txIdOf(t);
          /* 5054: CSV nur sichtbarer Text - versteckter
             Echtgeld-Titel/-Detail/-Art nicht exportieren. */
          lines.push([q(((strVal(t.source) && !realMoneyText(t.source))
              ? t.source + '-' : '') +
              (tid3 && !realMoneyText(tid3) ? tid3 : '')), /* 5158 */
            q(strVal(t.created_at)), q(txLabel(t.kind)),
            q(strVal(t.title) && !realMoneyText(t.title)
              ? t.title : txLabel(t.kind)),
            q(strVal(t.detail) && !realMoneyText(t.detail)
              ? t.detail : ''),
            qd(t.coins_delta), qd(t.diamonds_delta), /* 5655 */
            qd(afterVal('coins', t.coins_after)),
            qd(afterVal('diamonds', t.diamonds_after))] /* 5554 */
            .join(';'));
        });
        var blob = new Blob(['\ufeff' + lines.join('\n')],
          { type: 'text/csv; charset=utf-8' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'flivanto-buchungen.csv';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        toast(shownTxs.length + ' Buchungen als CSV ' +
          'heruntergeladen' +
          (isTrunc(r) ? ' (neueste 200).' : '.')); /* 106/6057 */
      });
      var txQ = body.querySelector('#flv-tx-q');
      if (txQ) txQ.addEventListener('input', function () {
        var q = txQ.value.trim().toLowerCase(), shown = 0;
        body.querySelectorAll('[data-tx-row]').forEach(function (row) {
          var hit = !q || row.getAttribute('data-search').indexOf(q) >= 0;
          row.style.display = hit ? '' : 'none';
          if (hit) shown++;
        });
        var cnt = body.querySelector('#flv-tx-q-count');
        if (cnt) cnt.textContent = q
          ? shown + ' von ' + txs.length + ' Buchungen (CSV enthält alle gezeigten).'
          : '';
      });
      var sel = body.querySelector('#flv-tx-kind');
      if (sel) sel.addEventListener('change', function () {
        txKind = sel.value;
        body.innerHTML = '<p class="flv-note">Lädt …</p>';
        loadTransactions(body);
      });
    }).catch(function (e) { if (!accStale(body, seq)) accFail(body, e); });
  }
  function loadGifts(body) {
    var seq = accSeq(body);
    apiRetry('/gifts/received', 2).then(function (r) { /* 5559 */
      if (accStale(body, seq)) return;
      if (!readOk(r) || !wrapList(r, 'gifts')) { /* 105/5955 */
        throw new Error('Geschenke konnten nicht geladen werden.');
      }
      var seenGift = {};
      var gifts = arrOf(wrapList(r, 'gifts')).filter(function (g) {
        /* Snapshot 62 (1665): dasselbe Geschenk (Nr.) nur einmal. */
        if (!validId(g.id)) return true;
        var k = String(intVal(g.id));
        if (seenGift[k]) return false;
        seenGift[k] = true; return true;
      });
      /* Snapshot 88 (4255): mehr Geschenk-Ueberblick aus den
         echten Zeilen - Anzahl, Absender, bekannte Diamanten;
         Suche ab 6 Zeilen. Nichts wird erfunden/hochgerechnet. */
      var giftSenders = {}, giftDiamonds = 0, giftDiaKnown = false;
      gifts.forEach(function (g) {
        var u = strVal((g.from && typeof g.from === 'object'
          ? g.from : {}).username).trim().toLowerCase();
        if (u) giftSenders[u] = true;
        if (balVal(g.diamonds, 'diamonds') > 0) { /* 5554 */
          giftDiamonds += balVal(g.diamonds, 'diamonds');
          giftDiaKnown = true;
        }
      });
      var giftSummary = gifts.length
        ? '<div class="flv-gift-summary">' +
          kvRow('🎁 Geschenke (gezeigt)', fmtNum(gifts.length) +
            (isTrunc(r) ? ' · nur die neuesten 50' : '')) +
          kvRow('Von Personen', fmtNum(Object.keys(giftSenders).length)) +
          (giftDiaKnown ? kvRow('Diamanten daraus (bekannt)',
            '+' + fmtNum(giftDiamonds) + ' 💎') : '') + '</div>' +
          (gifts.length > 5
            ? '<input class="flv-search" id="flv-gifts-q" type="search" ' +
              'placeholder="🔎 Geschenke durchsuchen …" autocomplete="off" ' +
              'aria-label="Geschenke durchsuchen">' : '')
        : '';
      body.innerHTML = giftSummary + (gifts.length ? gifts.map(function (g) {
        var from = strVal((g.from && typeof g.from === 'object'
          ? g.from : {}).username);
        var val = (balVal(g.coins, 'coins') > 0 /* 5858 Bruchteil */
            ? ' · ' + fmtNum(balVal(g.coins, 'coins')) + ' 🪙' : '') +
          (balVal(g.diamonds, 'diamonds') > 0
            ? ' · +' + fmtNum(balVal(g.diamonds, 'diamonds')) + ' 💎' : ''); /* 5554 */
        var gName = strVal(g.name) && !realMoneyText(g.name)
          ? g.name : 'Geschenk';
        return '<div class="flv-kv" data-gift-row data-search="' +
          esc((gName + ' ' + from).toLowerCase()) + '"><span>' +
          esc(safeIcon(g.icon, '🎁')) + ' ' + esc(gName) +
          ' (im Live erhalten)' +
          (from ? ' von @' + esc(from) : '') + esc(val) +
          '</span><b>' + esc(fmtDate(g.created_at).split(',')[0] || '–') +
          '</b></div>';
      }).join('') +
        '<p class="flv-note">🎁 Geschenke nur im Live.</p>'
        : '<p class="flv-note">Noch keine Geschenke. 🎁 Nur im Live.</p>');
      var giftQ = body.querySelector('#flv-gifts-q');
      if (giftQ) giftQ.addEventListener('input', function () {
        var q = giftQ.value.trim().toLowerCase();
        body.querySelectorAll('[data-gift-row]').forEach(function (row) {
          row.style.display = !q ||
            row.getAttribute('data-search').indexOf(q) >= 0 ? '' : 'none';
        });
      });
    }).catch(function (e) { if (!accStale(body, seq)) accFail(body, e); });
  }

  /* --- Shop (Kauf nur mit Coins/Diamanten, kein Echtgeld) --- */
  var shopState = { catalog: null, category: 'all', buyKeys: {}, buying: false,
    q: '', sort: 'default', affordable: false }; /* 65 (1966) */
  /* Snapshot 99: Im Shop ist der volle Stand benutzbar. */
  function shopUsable(cur) { return usable(cur); }
  /* Snapshot 70 (2467): Geschenke nur Live - auch Kategorie-/
     Effect-Schreibvarianten (live-gifts, live only) und gift_-IDs
     sind nie Shop-Kauf, selbst wenn purchasable fehlt. */
  function isLiveGiftItem(i) {
    /* Snapshot 74 (2865): Geschenk auch ueber type/kind/
       grant_type/effect und ID-Schreibvarianten (gift-1,
       gifts_1, live_gift_1) erkennen - nie Shop-Kauf. */
    var norm = function (v) {
      return normField(v).replace(/[^a-z0-9]+/g, '_');
    };
    var fields = [i && i.category, i && i.effect_status,
      i && i.effect, i && i.type, i && i.kind,
      i && i.grant_type, i && i.context, i && i.placement,
      i && i.surface, i && i.availability,
      /* Snapshot 78 (3267): auch Produkt-/SKU-/Slug-/Tag-Felder
         und der Artikelname selbst koennen ein Live-Geschenk
         ausweisen - dann nie Shop-Kauf/Inventar. */
      i && i.product_type, i && i.item_type, i && i.sku,
      i && i.slug, i && i.tag, i && i.name,
      /* Snapshot 79 (3367): auch Titel/Beschreibung, die ein
         Live-Geschenk ausweisen, sind nie Shop-Kauf. */
      i && i.title, i && i.subtitle, i && i.label,
      i && i.description,
      /* Snapshot 80 (3467): auch Bereich/Sammlung/Kanal/Modus/
         Auslieferung koennen ein Live-Geschenk ausweisen. */
      i && i.section, i && i.collection, i && i.group,
      i && i.channel, i && i.mode, i && i.usage,
      i && i.delivery, i && i.fulfillment,
      i && i.redeem_type, i && i.grant].map(norm);
    var flagOn = function (v) {
      /* Snapshot 81 (3567): Geschenk-Flag auch als 'yes'/'ja'/
         'on'/Zahl > 0 - sonst waere ein Live-Geschenk mit
         is_gift:'yes' doch im Shop kaufbar. */
      return flagTrue(v) || (typeof v === 'number' && v > 0) ||
        (typeof v === 'string' &&
         /^(true|1|yes|ja|on)$/i.test(v.trim()));
    };
    if (i && (flagOn(i.is_gift) || flagOn(i.gift) ||
        flagOn(i.live_only) || flagOn(i.send_in_live) ||
        flagOn(i.live_gift) || flagOn(i.only_in_live) ||
        flagOn(i.gift_only) || flagOn(i.is_live_gift) ||
        flagOn(i.live_gift_only) || flagOn(i.in_live_only) ||
        flagOn(i.send_only_in_live) ||
        /* Snapshot 82 (3667): giftable/can_gift/present-Flags
           sind live-only Geschenke, nie Shop-Kauf. */
        flagOn(i.giftable) || flagOn(i.can_gift) ||
        flagOn(i.is_present) || flagOn(i.present) ||
        /* Snapshot 83 (3767): is_giftable/can_send_gift/
           donatable-Flags sind live-only Geschenke. */
        flagOn(i.is_giftable) || flagOn(i.can_send_gift) ||
        flagOn(i.send_gift) || flagOn(i.gift_item) ||
        flagOn(i.donatable) || flagOn(i.sendable_in_live) ||
        /* Snapshot 84 (3867): giftable_in_live/can_be_gifted/
           is_tip-Flags sind live-only Geschenke. */
        flagOn(i.giftable_in_live) || flagOn(i.can_be_gifted) ||
        flagOn(i.is_tip) || flagOn(i.tippable) ||
        /* Snapshot 85 (3967): Stream-/Livestream-Flags sind
           live-only Geschenke, nie Shop-Kauf. */
        flagOn(i.stream_only) || flagOn(i.only_in_stream) ||
        flagOn(i.is_stream_gift) || flagOn(i.can_send_in_live) ||
        flagOn(i.live_sendable) || flagOn(i.sendable_in_stream) ||
        flagOn(i.stream_gift))) return true;
    var tagList = [];
    [i && i.tags, i && i.keywords].forEach(function (t) {
      if (Array.isArray(t)) tagList = tagList.concat(t);
      else if (typeof t === 'string') {
        tagList = tagList.concat(t.split(/[,;|]+/));
      }
    });
    if (tagList.some(function (t) {
      return /(^|_)(gift|gifts|geschenk|geschenke|live_only)(_|$)/
        .test(norm(t)) || /geschenk|live_?gift/.test(norm(t));
    })) return true;
    var giftField = fields.some(function (f) {
      return f === 'live_only' || f === 'gift_only' ||
        /(^|_)(gift|gifts|geschenk|geschenke)(_|$)/.test(f) ||
        /* 3467: deutsche Komposita (Livegeschenk, Geschenkbox,
           Herzgeschenk) und livegift/giftbox sind Geschenke,
           nie Shop-Kauf - 'giftig' bleibt aussen vor. */
        /geschenk/.test(f) || /live_?gift/.test(f) ||
        /(^|_)gift(box|pack|set|item)/.test(f) ||
        /* Snapshot 81 (3567): 'nur im Live schenkbar'/
           giftable/sendable in Typ/Beschreibung ist live-only. */
        /(^|_)(live_only|only_in_live|nur_im_live|live_exklusiv|exklusiv_im_live|giftable|sendable|schenkbar|verschenkbar|present|presents)(_|$)/.test(f) ||
        /* 3667: 'im Live senden'/'send in live' ist ein
           Live-Geschenk - Live-Effekte ('Effekt in deinem
           echten Live') bleiben kaufbar. */
        /(im|in)_live_(senden|schicken)|send_(this|it|in)_|send_in_live/.test(f) ||
        /* 3767: 'Schenke sie im Live', Donations/Tips-
           Kategorien und Giftshop sind live-only. */
        /(schenke|schenken|gift|donate|spende).*(_im_|_in_)?live|live.*(schenke|schenken|donate)/.test(f) ||
        /* 3867: 'im Stream sendbar/senden/schenken' ist
           dasselbe Live-Geschenk (Live-Effekt bleibt). */
        /(im|in)_stream_(senden|schicken|sendbar|schenkbar|schenken)|sendbar.*stream|stream.*sendbar|sende.*(_im_|_in_)?stream/.test(f) ||
        /* 3967: 'im Livestream senden/schenken' (ein Wort)
           ist dasselbe Live-Geschenk (Live-Effekt bleibt). */
        /(im|in)_livestream_(senden|schicken|sendbar|schenkbar|schenken)|send.*livestream|livestream.*(senden|sende|schenken|sendbar)/.test(f) ||
        /(^|_)(donation|donations|donate|tip|tips|tipping|giftshop)(_|$)/.test(f) ||
        /schenkbar|verschenk/.test(f);
    });
    return giftField ||
      /^(gift|gifts|geschenk|live_gift|live_gifts|present|presents|donation|donations|tip|tips)([-_]|\d|$)/i
        .test(strVal(i && i.id).trim()) ||
      /* 3867: stream_gift/streamgift-ID ebenso live-only. */
      /^stream[-_]?gift/i.test(strVal(i && i.id).trim()) ||
      /^livegift/i.test(strVal(i && i.id).trim());
  }
  function shopItemHtml(item) {
    var btns = '', tooDear = false;
    /* Snapshot 88 (4253/4254): Premium/Profil-Effekte/Boosts
       sichtbar hervorheben, Gratis-Basis ohne Kauf-Knopf. */
    var tier = normField(item.category);
    var freeBasis = isFreeBasisItem(item);
    var tierBadge = freeBasis
      ? '<span class="flv-tier-badge flv-tier-free">Gratis · Basis</span>'
      : isPremiumItem(item)
      ? '<span class="flv-tier-badge flv-tier-premium">⭐ Premium</span>'
      : tier === 'profile_effects'
      ? '<span class="flv-tier-badge">✨ Profil hervorheben</span>'
      : tier === 'boosts'
      ? '<span class="flv-tier-badge">🚀 Boost</span>' : '';
    if (freeBasis) {
      btns = '<button type="button" class="flv-btn sm alt" disabled>' +
        'Gratis · in der Basis enthalten</button>';
    } else if (premiumZeroItem(item)) { /* 141/9554 */
      btns = '<button type="button" class="flv-btn sm alt" disabled>' +
        '⭐ Premium-Extra · kein Kauf nötig</button>';
    }
    [['coins', '🪙', ''], ['diamonds', '💎', ' alt']]
      .forEach(function (o) {
        var pr = priceOf(item, o[0]); /* 107/6154 */
        if (pr == null) return;
        var can = shopUsable(o[0]);
        var off = can != null && pr > can;
        if (off) tooDear = true;
        btns += '<button class="flv-btn sm' + o[2] + '" data-buy="' + esc(item.id) +
          '" data-cur="' + o[0] + '" data-price="' +
          esc(plainAmountString(pr)) + '"' + /* 114/6858 */
          (off || shopState.buying ? ' disabled' +
            (off ? ' title="Nicht genug Guthaben"' : '') : '') +
          '>' + o[1] + ' ' + fmtNum(pr) + '</button>';
      });
    btns += '<p class="flv-note" data-too-dear' +
      (tooDear ? '' : ' hidden') + '>Nicht genug ' +
      'Guthaben für diesen Artikel.</p>'; /* 114/6858 in place */
    return '<div class="flv-shop-item' +
      (isPremiumItem(item) ? ' flv-shop-premium' : '') +
      (freeBasis ? ' flv-shop-free' : '') +
      '"><div class="flv-shop-head"><span>' +
      esc(safeIcon(item.icon, '🛒')) + ' <b>' +
      /* Snapshot 75 (2966): Artikelname mit Echtgeld-Versprechen
         wird nicht gezeigt (Kauf nur Coins/Diamanten). */
      esc(strVal(item.name) && !realMoneyText(item.name)
        ? item.name
        : (typeof item.id === 'string' && !realMoneyText(item.id)
          ? item.id : 'Artikel')) + '</b> ' + tierBadge + '</span>' +
      /* Snapshot 58 (1268): Dauer/Gutschrift nur als echte positive
         ganze Zahl - 'false'/negativ/kaputt ist keine Angabe. */
      /* 125/7943: Dauer-Alias-Widerspruch (30 vs 7 Tage)
         zeigt keine der beiden als echt. */
      (function () {
        var ds = [item.duration_days, item.durationDays,
          item.days].filter(function (v) {
            return v !== undefined && v !== null && v !== '';
          });
        var dn = ds.map(intVal);
        return ds.length && dn.every(function (n) {
            return n != null && n > 0 && n === dn[0];
          }) ? '<span class="flv-note">' + fmtNum(dn[0]) +
            ' Tage</span>' : '';
      })() + '</div>' +
      /* Snapshot 74 (2866): Server-Beschreibung darf keinen
         Echtgeld-Kauf versprechen (PayPal/Stripe/Euro) - hier
         wird nur mit Coins/Diamanten gekauft, Text faellt weg. */
      (strVal(item.description) && !realMoneyText(item.description)
        ? '<p class="flv-note">' + esc(item.description) + '</p>' : '') +
      ((item.grant_type === 'coins' || item.grant_type === 'diamonds') &&
        balVal(item.grant_amount, item.grant_type) > 0 /* 5553 */
        ? '<p class="flv-note">Du erhältst: ' +
          fmtNum(balVal(item.grant_amount, item.grant_type)) + ' ' +
          (item.grant_type === 'coins' ? '🪙 Coins' : '💎 Diamanten') + '</p>' : '') +
      '<div class="flv-row">' + btns + '</div></div>';
  }
  function validPrice(v) {
    var n = intVal(v); /* true/''/'1e3' sind kein Preis */
    return n != null && n > 0;
  }
  /* 5656: Shop-Preis darf Bruchteil sein (beide Waehrungen);
     bezahlt wird mit dem vollen Stand, Rest darf 0 werden.
     Dauer/Menge bleiben ganz (validPrice). */
  function priceVal(v) {
    var n = decVal(v);
    return n != null && n > 0 ? n : null;
  }
  /* 107/6154: Preis nur unter Alias (coins_price/priceCoins/
     cost_coins) ist derselbe Preis - sonst war der Artikel
     (auch Premium) unkaufbar, obwohl Stand bis 0 reicht.
     Widerspruch zwischen Aliasen = kein Preis. */
  var PRICE_ALIAS = { coins: ['price_coins', 'coins_price',
      'priceCoins', 'coinsPrice', 'cost_coins', 'coins_cost',
      'costCoins', 'coin_price', 'coinPrice', 'price_coin',
      'coins_amount', 'amount_coins'],
    diamonds: ['price_diamonds', 'diamonds_price', 'priceDiamonds',
      'diamondsPrice', 'cost_diamonds', 'diamonds_cost',
      'costDiamonds', 'diamond_price', 'diamondPrice',
      'price_diamond', 'diamonds_amount', 'amount_diamonds'] };
  /* 123/7743: coinsPrice & Co. sind derselbe Preis. */
  /* 108/6254: Preis auch verschachtelt {price:{coins:5}} /
     {prices:{diamonds:5}} - Widerspruch = kein Preis. */
  function priceSources(item, cur) {
    var out = PRICE_ALIAS[cur].map(function (f) { return item[f]; });
    ['price', 'prices', 'cost', 'costs'].forEach(function (k) {
      var o = item[k];
      if (o && typeof o === 'object' && !Array.isArray(o)) {
        out.push(o[cur]);
        out.push(o[cur === 'coins' ? 'coin' : 'diamond']);
        /* 123/7743: {price:{coins_price:5}} ebenso. */
        PRICE_ALIAS[cur].forEach(function (f) { out.push(o[f]); });
      }
    });
    return out;
  }
  function priceOf(item, cur) {
    if (!item || typeof item !== 'object' || !PRICE_ALIAS[cur]) {
      return null;
    }
    var seen = null, bad = false;
    priceSources(item, cur).forEach(function (raw) {
      if (raw === undefined || raw === null) return;
      if (typeof raw === 'string' && /^\d+,\d+$/.test(raw.trim())) {
        raw = raw.trim().replace(',', '.'); /* 109/6355 Komma-Preis */
      }
      var n = decVal(raw);
      if (n == null || n < 0 || (seen != null && n !== seen)) {
        bad = true;
      } else seen = n;
    });
    return bad || seen == null || seen <= 0 ? null : seen;
  }
  function priceZero(item, cur) {
    if (!item || typeof item !== 'object' || !PRICE_ALIAS[cur]) {
      return false;
    }
    return priceSources(item, cur).some(function (raw) {
      return decVal(raw) === 0;
    }) && priceOf(item, cur) == null; /* 108/6254 */
  }
  /* Snapshot 61 (1567): Euro-Paketpreis nur echte Cent-Betraege
     ab 0,01 - 0,001 wuerde als 0,00 EUR-Paket gezeigt. */
  function eurVal(v) {
    if (typeof v === 'string' &&
        !/^\d+([.,]\d{1,2})?$/.test(v.trim())) return null;
    var n = typeof v === 'string'
      ? numVal(v.trim().replace(',', '.')) : numVal(v); /* 111 */
    return n != null && n >= 0.01 && n <= 100000 &&
      Math.abs(n * 100 - Math.round(n * 100)) < 1e-9 ? n : null;
  }
  function renderShop(body) {
    var data = shopState.catalog || {};
    /* Snapshot 74 (2869): fremder/alter Katalog wird nie gezeigt. */
    if (data._owner !== undefined && data._owner !== ownKey()) {
      data = {}; shopState.catalog = null;
    }
    /* Snapshot 52 (653): Dubletten im Katalog nur einmal zeigen,
       IDs/Kategorien typ-unabhaengig vergleichen (7 vs. '7'). */
    var seenItem = Object.create(null), seenCat = Object.create(null); /* 122/7643 constructor-ID */
    /* Snapshot 62 (1666): ID nur Text/ganze Zahl - ein Objekt wurde
       als '[object Object]' Kategorie/Artikel gezeigt. */
    var idKey = function (v) {
      return typeof v === 'string' && v.trim() ? v
        : intVal(v) != null ? String(intVal(v)) : null;
    };
    var allItems = arrOf(data.items).map(function (i) {
      /* 108/6254: item_id/category_id sind dieselbe ID.
         110/6454: Widerspruch (id!=item_id) = Artikel weg,
         nie den falschen kaufen. */
      if (!i || typeof i !== 'object') return i;
      var o = Object.assign({}, i);
      if (o.id !== undefined && o.item_id !== undefined &&
          String(o.id) !== String(o.item_id)) o._idConflict = true;
      if (o.category !== undefined && o.category_id !== undefined &&
          String(o.category) !== String(o.category_id)) {
        o._idConflict = true;
      }
      if (o.id === undefined && o.item_id !== undefined) {
        o.id = o.item_id;
      }
      if (o.category === undefined &&
          o.category_id !== undefined) o.category = o.category_id;
      return o;
    }).filter(function (i) {
      var k = i && !i._idConflict && idKey(i.id);
      if (!k) return false;
      /* 110/6454: Dublette mit anderem Preis/Namen/Kategorie
         ist Widerspruch - beide weg statt erster gewinnt. */
      /* 123/7743: Dublette mit anderer Beschreibung/
         Dauer/Gutschrift/Premium-/Filter-Art ist
         Widerspruch - beide weg statt erster gewinnt. */
      var sig = JSON.stringify([i.category, i.category_id,
        i.name, i.title, i.subtitle, i.label, i.description,
        i.icon, i.tier, i.plan, i.type, i.tags, i.effect,
        i.duration_days, i.durationDays, i.days,
        i.grant_type, i.grant_amount, i.premium, i.is_premium,
        i.purchasable, i.buyable, i.is_purchasable,
        i.effect_status, isFilterItem(i), isLiveGiftItem(i),
        isPremiumItem(i),
        priceOf(i, 'coins'), priceOf(i, 'diamonds')]); /* 124/7843 */
      if (seenItem[k]) {
        if (seenItem[k] !== sig) seenItem[k] = '__conflict__';
        return false;
      }
      seenItem[k] = sig; return true;
    }).filter(function (i) {
      return seenItem[idKey(i.id)] !== '__conflict__';
    });
    var allCats = arrOf(data.categories).map(function (c) {
      if (!c || typeof c !== 'object') return c;
      var o = Object.assign({}, c); /* 109/6355 category_id */
      if (o.id === undefined && o.category_id !== undefined) {
        o.id = o.category_id;
      }
      if (!strVal(o.label)) o.label = strVal(o.name) || strVal(o.title);
      return o;
    }).filter(function (c) {
      var k = idKey(c.id);
      if (!k || seenCat[k]) return false;
      seenCat[k] = true; return true;
    });
    /* Snapshot 93 (4754): Artikel mit Echtgeld-Preisfeld sind hier
       nie kaufbar (Echtgeld ehrlich aus), auch mit Coin-Preis. */
    var realMoneyPriced = function (i) {
      /* Snapshot 95 (4955): jedes Fiat-/Echtgeld-Preisfeld
         (price_gbp, fiat_price, amount_eur, cash_price ...) macht
         den Artikel hier unkaufbar, nicht nur EUR/USD-Liste. */
      return Object.keys(i).some(function (k) {
        var v = i[k];
        if (v === undefined || v === null || v === 0 ||
            v === '0' || v === false || v === '') return false;
        /* 5053: alle Waehrungen/Cent-/Checkout-Felder und
           currency != Coins/Diamanten sind Echtgeld, auch
           price_jpy/dollar_price/price_cents/currency:EUR. */
        if (/^(currency|currency_code|price_currency)$/i.test(k)) {
          return !/^(coins?|diamonds?)$/i.test(strVal(v).trim());
        }
        if (/^(price|cost)$/i.test(k)) {
          /* 5154: auch '4,99'/'4.99 EUR'/'€4.99' ist ein
             Echtgeld-Preis, nicht nur eine reine Zahl. */
          if (typeof v === 'string' &&
              /\d/.test(v) && /(€|\$|£|¥|eur|usd|gbp|chf|euro|dollar|cent)/i.test(v)) return true;
          var nv = typeof v === 'string'
            ? numVal(v.trim().replace(',', '.')) : numVal(v);
          return nv != null && nv > 0;
        }
        /* 5154: Anbieter-/Billing-/Invoice-Felder (stripe_price_id,
           paypal_plan_id, billing_url, sepa_mandate ...) und
           weitere Waehrungen (pence/lira/zloty/won ...) sind
           Echtgeld - Artikel hier nie kaufbar, kein Fake-Kauf. */
        return /(eur|usd|gbp|chf|jpy|cny|inr|rub|try|pln|czk|huf|dkk|sek|nok|ron|bgn|aud|cad|nzd|hkd|sgd|krw|brl|mxn|zar|aed|uah|kzt|ngn|php|vnd|dollar|euro|pound|yen|yuan|franc|fiat|cash|money|real[_-]?money|cents?|pence|penny|lira|zloty|forint|krona|kroner|krone|won|rupee|dinar|dirham|riyal|shekel|baht|ringgit|rupiah|dong|peso|reais|rand|naira|shilling|hryvnia|tenge|manat|lari|dram|kuna|denar|taka|rappen|groschen|kopek|centime|stripe|paypal|klarna|sepa|iban|billing|invoice|checkout|payment|pay[_-]?url|buy[_-]?url|purchase[_-]?url|order[_-]?url|apple[_-]?pay|google[_-]?pay|credit[_-]?card|debit[_-]?card|bank[_-]?(account|transfer)|lastschrift|kreditkarte)/i
          .test(k);
      });
    };
    var buyable = function (i) {
      /* Snapshot 58 (1268): purchasable nur true/1 oder gar nicht
         angegeben - 'false'/0 ist kein kaufbarer Artikel (Geschenke
         bleiben Live-only und tauchen nicht als Kauf auf). */
      /* Snapshot 68 (2267): Geschenke/Live-only nie als Shop-Kauf,
         auch wenn purchasable fehlt (effect_status/Kategorie). */
      return purchasableOk(i) && !realMoneyPriced(i) &&
        !isFilterItem(i) && /* 123/7743 Filter raus */
        normField(i.effect_status) !== 'live_only' &&
        normField(i.category) !== 'gifts' && !isLiveGiftItem(i) &&
        (strVal(i.id).trim() !== '' || intVal(i.id) != null) &&
        (priceOf(i, 'coins') != null ||
         priceOf(i, 'diamonds') != null ||
         isFreeBasisItem(i) || premiumZeroItem(i)); /* 141/9554 */
    };
    var cats = [{ id: 'all', label: 'Alle', icon: '🛒' }]
      .concat(allCats.filter(function (c) {
        return allItems.some(function (i) {
          return normField(i.category) === normField(c.id) && buyable(i); }); /* 141/9554 */
      }));
    /* 106/6054: Premium-Artikel ohne eigene Katalog-Kategorie
       (Kategorie z. B. premium_extras oder gar keine) muessen
       ueber 'Premium ansehen' trotzdem findbar sein - sonst
       landete der Knopf stumm bei 'Alle'. */
    /* 107/6159: Premium-Kategorie immer sichtbar (Extras),
       auch wenn gerade kein Premium-Artikel im Katalog ist -
       'Premium ansehen' darf nicht stumm bei 'Alle' landen.
       Basis bleibt gratis (Banner oben). */
    if (!cats.some(function (c) { /* 141/9554 'Premium' ist dieselbe Kategorie, kein zweiter Chip */
          return normField(c.id) === 'premium'; })) {
      cats.push({ id: 'premium', label: 'Premium', icon: '⭐' });
    }
    /* Snapshot 49 (365): verschwundene Kategorie nicht als leere
       Sackgasse stehen lassen, Artikel ohne gueltigen Preis gar nicht
       erst mit totem Kaufbereich zeigen. */
    if (!cats.some(function (c) { return normField(c.id) === normField(shopState.category); })) { /* 141/9554 */
      shopState.category = 'all';
    }
    var itemsInCat = allItems.filter(function (i) {
      return buyable(i) &&
        (shopState.category === 'all' ||
         normField(i.category) ===
           normField(shopState.category) || /* 141/9554 */
         /* 106/6054: Premium-Ansicht = alle Premium-Artikel,
            egal welche Kategorie der Katalog ihnen gibt. */
         (shopState.category === 'premium' && isPremiumItem(i)));
    });
    /* Snapshot 65 (1966): Suche/Sortierung/'nur bezahlbare'.
       Bezahlbar = Preis <= voller Stand;
       unbekanntes Guthaben beweist nichts und wird ausgeblendet. */
    var minPrice = function (i) {
      /* 5155: Preisvergleich in EUR-Wert (Coin=1,49 Cent,
         Diamant=1 Cent), nicht Rohzahl Coins vs. Diamanten. */
      if (isFreeBasisItem(i) || premiumZeroItem(i)) return 0; /* 141/9554 */
      var ps = [];
      if (priceOf(i, 'coins') != null) ps.push(priceOf(i, 'coins') * 149);
      if (priceOf(i, 'diamonds') != null) ps.push(priceOf(i, 'diamonds') * 100); /* 5656 + 107/6154 */
      return ps.length ? Math.min.apply(null, ps) : Infinity;
    };
    var items = itemsInCat.filter(function (i) {
      var q = shopState.q.trim().toLowerCase();
      /* Snapshot 93 (4759): Suche nur ueber sichtbaren Text -
         versteckter Echtgeld-Name findet keinen Artikel. */
      /* 5155: Suche nur sichtbarer Text - Kategorie-Label statt
         versteckter Kategorie-ID, Artikel-ID nur wenn sie als
         Namens-Fallback wirklich sichtbar ist. */
      var catRow = allCats.filter(function (c) {
        return normField(c.id) === normField(i.category); })[0]; /* 141/9554 */
      var catLabel = catRow && strVal(catRow.label) &&
        !realMoneyText(catRow.label) ? catRow.label : '';
      var visId = (!strVal(i.name) || realMoneyText(i.name)) &&
        typeof i.id === 'string' && !realMoneyText(i.id) ? i.id : '';
      if (q && ((realMoneyText(i.name) ? '' : strVal(i.name)) + ' ' +
          (realMoneyText(i.description) ? '' : strVal(i.description)) +
          ' ' + catLabel + ' ' + visId).toLowerCase()
          .indexOf(q) < 0) return false;
      if (shopState.affordable) {
        var okAff = isFreeBasisItem(i) || premiumZeroItem(i) || /* 141/9554 */
          ['coins', 'diamonds'].some(function (cur) {
            var can = shopUsable(cur), pr = priceOf(i, cur);
            return pr != null && can != null && pr <= can; /* 5656 + 107/6154 voller Stand bis 0 */
          });
        if (!okAff) return false;
      }
      return true;
    });
    if (shopState.sort === 'price-asc') {
      items = items.slice().sort(function (a, b) { return minPrice(a) - minPrice(b); });
    } else if (shopState.sort === 'price-desc') {
      items = items.slice().sort(function (a, b) { return minPrice(b) - minPrice(a); });
    } else if (shopState.sort === 'name') {
      items = items.slice().sort(function (a, b) {
        var visName = function (x) { return realMoneyText(x.name)
          ? '' : strVal(x.name); }; /* 5055: Sortierung nur sichtbarer Name */
        return visName(a).localeCompare(visName(b), 'de'); });
    }
    /* Snapshot 57 (1168): active nur als echtes true/1 - ein String
       'false' ist kein aktiver Artikel. */
    /* Snapshot 59 (1379): aktiv nur mit echtem true/1 UND nicht
       abgelaufenem Datum - sonst stuende ein gestern abgelaufener
       Artikel als 'aktiv bis gestern' da. Kaputtes Datum = kein
       Beweis fuer aktiv, wenn ein Datum angegeben ist. */
    var isActive = function (i) {
      if (!(i.active === true || i.active === 1)) return false;
      /* Snapshot 60 (1467): Menge 0/krumm ist kein Besitz. */
      if (i.quantity != null && !(intVal(i.quantity) != null &&
          intVal(i.quantity) > 0)) return false; /* 1666: '1e3' keine Menge */
      return expiryOk(i.expires_at); /* 4954: 0/false != ewig */
    };
    /* Snapshot 62 (1666): ein Artikel nur einmal im Besitz -
       aktive Zeile gewinnt, sonst die erste; nicht aktiv UND
       abgelaufen zugleich zeigen. */
    var seenInv = Object.create(null); /* 122/7643 */
    var invAll = arrOf(data.inventory).map(function (i) {
      /* 111/6557: id/itemId ist dieselbe Inventar-Zeile,
         Widerspruch id!=item_id = Zeile weg. */
      var o = Object.assign({}, i);
      var iid = o.item_id !== undefined ? o.item_id
        : o.itemId !== undefined ? o.itemId : o.id;
      if ((o.id !== undefined && o.item_id !== undefined &&
           String(o.id) !== String(o.item_id)) ||
          (o.itemId !== undefined && o.item_id !== undefined &&
           String(o.itemId) !== String(o.item_id))) {
        o.item_id = null;
      } else o.item_id = iid;
      if (o.expires_at === undefined) {
        o.expires_at = o.ends_at !== undefined ? o.ends_at
          : o.until !== undefined ? o.until
          : o.valid_until !== undefined ? o.valid_until
          : o.expiry !== undefined ? o.expiry
          : o.end_at !== undefined ? o.end_at : o.valid_to;
      }
      if (o.quantity === undefined) o.quantity = o.count !== undefined ? o.count : o.amount;
      if (o.active === undefined && o.is_active !== undefined) o.active = o.is_active;
      if (o.active === undefined && o.status !== undefined) {
        o.active = /^(active|aktiv)$/.test(normField(o.status));
      } /* 124/7843 Inventar-Aliase */
      return o;
    }).filter(function (i) {
      /* Snapshot 75 (2965): Live-Geschenke sind kein Inventar. */
      var it0 = allItems.filter(function (x) {
        return String(x.id) === String(i.item_id); })[0];
      /* Snapshot 79 (3367): Inventar-Zeile selbst (gift-ID/
         Felder) ist auch ohne Katalog-Treffer kein Inventar. */
      return idKey(i.item_id) != null && !(it0 && isLiveGiftItem(it0)) &&
        !(it0 && isFilterItem(it0)) && /* 123/7743 */
        !isFilterItem(Object.assign({}, i, { id: i.item_id })) &&
        !isLiveGiftItem(Object.assign({}, i, { id: i.item_id }));
    }).sort(function (a, b) {
      return (isActive(b) ? 1 : 0) - (isActive(a) ? 1 : 0);
    }).filter(function (i) {
      var k = idKey(i.item_id);
      if (seenInv[k]) return false;
      seenInv[k] = true; return true;
    });
    var inv = invAll.filter(isActive);
    var invExpired = invAll.filter(function (i) { return !isActive(i); });
    var nameOf = function (id) {
      var it = allItems.filter(function (i) { return String(i.id) === String(id); })[0];
      return it ? ((safeIcon(it.icon, '') + ' ' +
        (strVal(it.name) && !realMoneyText(it.name) ? it.name
          : (typeof it.id === 'string' && !realMoneyText(it.id)
            ? it.id : 'Artikel'))).trim())
        : ((strVal(id) && !realMoneyText(id) ? strVal(id) : '') ||
           (intVal(id) != null ? String(intVal(id)) : 'Artikel'));
    };
    var topup = (data.topup && typeof data.topup === 'object') ? data.topup : {};
    var seenPack = Object.create(null); /* 122/7643 */
    var packs = arrOf(topup.packs).filter(function (pk) {
      var pkKey = [strVal(pk.name), eurVal(pk.price_eur),
        intVal(pk.coins), intVal(pk.diamonds)].join('|');
      if (seenPack[pkKey]) return false; /* 1666: Paket nur einmal */
      seenPack[pkKey] = true;
      /* Snapshot 56 (1077): keine 0-EUR-/Negativ-Fake-Pakete.
         Snapshot 60 (1470): Waehrung nur ganze positive Betraege. */
      return eurVal(pk.price_eur) != null &&
        (validPrice(pk.coins) || validPrice(pk.diamonds));
    });
    /* Snapshot 70 (2468): Anbieter nur als feste Allowlist-Labels -
       Server-Label-Text koennte einen Echtgeld-Kauf versprechen,
       den es hier nicht gibt. Unbekannte Anbieter fallen weg. */
    var provLabels = { paypal: 'PayPal',
      stripe: 'Karte / Apple Pay / Google Pay' };
    var seenProv = Object.create(null); /* 122/7643 */
    var providers = arrOf(topup.providers).filter(function (pr) {
      var pid = normField(pr.id);
      if (!Object.prototype.hasOwnProperty.call(provLabels, pid) || seenProv[pid]) return false; /* 106/6055 */
      seenProv[pid] = true; return true;
    });
    /* Snapshot 54 (866): Echtgeld bleibt deaktiviert, bis Zahlung echt
       steht - Pakete nur als deaktivierte Vorschau, kein Kauf-Knopf. */
    /* Snapshot 61 (1567): enabled=1 ehrlich als 'laut Server
       aktiv, Kauf hier nicht verfuegbar' - nie als Kaufweg. */
    var topupEnabled = flagTrue(topup.enabled) ||
      flagTrue(topup.real_money_topup_enabled) ||
      (walletState.wallet &&
       flagTrue(walletState.wallet.real_money_topup_enabled));
    var topupHtml = '<h3>💳 Echtgeld</h3>' + /*144/9860 kurz*/
      '<p class="flv-note">🚫 ' + (topupEnabled
        ? 'Hier noch nicht verfügbar. Nichts wird abgebucht.'
        : 'Aus. Nichts wird abgebucht.') +
      /* Snapshot 68 (2268): Server-Text nicht ungeprueft daneben -
         er koennte einen Kauf versprechen, den es hier nicht gibt. */
      ' Nur Coins/Diamanten.</p>' +
      (providers.length ? '<p class="flv-note">Geplante Zahlung: ' +
        esc(providers.map(function (pr) {
          /* Auch ein 'enabled'-Anbieter ist hier kein Kaufweg. */
          return provLabels[normField(pr.id)] +
            (flagTrue(pr.enabled)
            ? ' (Kauf hier noch nicht verfügbar)' : ' (noch nicht aktiv)');
        }).join(' · ')) + '</p>' : '') +
      (packs.length ? packs.map(function (pk) {
        /* Snapshot 58 (1268): positive Waehrung nennen, nicht 0 Coins
           bei einem Diamanten-Paket. */
        var pkParts = [];
        if (validPrice(pk.coins)) pkParts.push(fmtNum(pk.coins) + ' Coins');
        if (validPrice(pk.diamonds)) {
          pkParts.push(fmtNum(pk.diamonds) + ' Diamanten');
        }
        /* Snapshot 69 (2368): Paketname ist ungepruefter Server-
           Text und koennte einen Kauf versprechen - nur Betraege. */
        return '<div class="flv-kv"><span>' +
          esc(pkParts.join(' + ')) +
          '</span><b>' + esc(fmtEur(eurVal(pk.price_eur))) + ' · deaktiviert</b></div>';
      }).join('') : '');
    /* Snapshot 88 (4252/4253): Basis gratis, Premium optional -
       klar vor Echtgeld/Kauf, kein Zwang, keine Abbuchung. */
    var planBanner = '<div class="flv-plan-banner">' +
      '<b>🆓 Basis gratis</b><span><b>⭐ Premium/VIP</b> nur Extras ' +
      '(„Wer mag mich“, Super-Herzen, Boost, Highlight). Coins/Diamanten, kein Echtgeld.</span></div>'; /*147/10153*/
    /* Shop im Konto MIT Guthaben: gesamt, alles benutzbar,
       nur aus bestaetigtem Stand, sonst ehrlich '-'. */
    var shopBal = function (cur, icon) {
      var total = usable(cur);
      if (total === null) return icon + ' …'; /*148/10225*/
      return icon + ' ' + fmtNum(total) + ' · bis 0 nutzbar'; /* 142/9626 */
    };
    var shopBalanceHtml = '<div class="flv-kv" id="flv-shop-balance">' +
      '<span>Dein Guthaben</span><b data-shop-balance>' +
      esc(shopBal('coins', '🪙')) + /* 114/6858 */
      ' · ' + esc(shopBal('diamonds', '💎')) + '</b></div>';
    /* 121/7547: Fokus (Suche/Sortierung/Filter) ueber
       Neuaufbau halten statt ins Leere zu fallen. */
    var shopAe = document.activeElement;
    var shopFocusId = shopAe && body.contains(shopAe) && shopAe.id
      ? shopAe.id : '';
    /* 122/7648: Kategorie-/Kauf-Knopf ohne id behaelt Fokus. */
    var shopFocusSel = '';
    if (!shopFocusId && shopAe && body.contains(shopAe) &&
        shopAe.getAttribute) {
      if (shopAe.getAttribute('data-shop-cat')) {
        shopFocusSel = '[data-shop-cat="' +
          shopAe.getAttribute('data-shop-cat')
            .replace(/"/g, '') + '"]';
      } else if (shopAe.getAttribute('data-buy')) {
        shopFocusSel = '[data-buy="' +
          shopAe.getAttribute('data-buy').replace(/"/g, '') +
          '"][data-cur="' +
          (shopAe.getAttribute('data-cur') || '')
            .replace(/"/g, '') + '"]';
      }
    }
    var shopSel = shopAe &&
      typeof shopAe.selectionStart === 'number'
      ? [shopAe.selectionStart, shopAe.selectionEnd] : null;
    body.innerHTML = shopBalanceHtml + planBanner + topupHtml +
      '<input class="flv-search" id="flv-shop-q" type="search" ' +
      'placeholder="🔎 Shop durchsuchen …" autocomplete="off" ' +
      'aria-label="Shop durchsuchen" value="' + esc(shopState.q) + '">' +
      '<div class="flv-row flv-shop-tools">' +
      '<select class="flv-select" id="flv-shop-sort" aria-label="Sortieren">' +
      [['default', 'Sortierung: Standard'], ['price-asc', 'Preis: günstig zuerst'],
       ['price-desc', 'Preis: teuer zuerst'], ['name', 'Name A–Z']]
        .map(function (o) {
          return '<option value="' + o[0] + '"' +
            (shopState.sort === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
        }).join('') + '</select>' +
      '<label class="flv-check flv-shop-aff"><input type="checkbox" ' +
      'id="flv-shop-affordable"' + (shopState.affordable ? ' checked' : '') +
      '> Nur bezahlbare</label></div>' +
      '<p class="flv-note" role="status" aria-live="polite">' +
      items.length + ' von ' + itemsInCat.length + ' Artikeln' +
      (shopState.affordable
        ? ' (bezahlbar mit deinem Guthaben)' : '') +
      '.</p>' +
      '<div class="flv-chips">' + cats.map(function (c) {
        return '<button type="button" class="flv-chip-btn' +
          (normField(c.id) === 'premium' ? ' flv-chip-premium' : '') +
          (normField(shopState.category) === normField(c.id) ? ' on' : '') + /* 141/9554 */
          '" data-shop-cat="' + esc(c.id) + '"' +
          (shopState.buying ? ' disabled' : '') + '>' +
          esc(safeIcon(c.icon, '')) + ' ' +
          esc(strVal(c.label) && !realMoneyText(c.label) ? c.label
            : (typeof c.id === 'string' && !realMoneyText(c.id) ? c.id
            : 'Kategorie')) +
          '</button>';
      }).join('') + '</div>' +
      (inv.length ? '<h3>Deine aktiven Artikel</h3>' + inv.map(function (i) {
        var qtyN = intVal(i.quantity);
        var qty = qtyN != null && qtyN > 1 ? ' × ' + fmtNum(qtyN) : '';
        var until = i.expires_at && fmtDate(i.expires_at)
          ? 'bis ' + fmtDate(i.expires_at).split(',')[0] : 'aktiv';
        return kvRow(nameOf(i.item_id) + qty, until);
      }).join('') : '') +
      /* Snapshot 60 (1467): nicht aktiv ist nicht automatisch
         abgelaufen (verbraucht/deaktiviert) - ehrlich benennen. */
      (invExpired.length ? '<h3>Nicht mehr aktive Artikel</h3>' + invExpired.map(function (i) {
        var expT = expiryTime(i.expires_at); /* 5052 */
        return kvRow(nameOf(i.item_id),
          isFinite(expT) && expT <= Date.now() && fmtDate(i.expires_at)
            ? 'abgelaufen am ' + fmtDate(i.expires_at).split(',')[0]
            : 'nicht aktiv');
      }).join('') + '<p class="flv-note">Nicht mehr aktive Artikel wirken nicht mehr – ' +
        'erneut kaufen verlängert sie ab Kaufdatum.</p>' : '') +
      (items.length ? items.map(shopItemHtml).join('')
        : '<p class="flv-note">' + (itemsInCat.length
            ? 'Nichts gefunden – Suche/Filter anpassen.'
            : shopState.category === 'premium'
            ? 'Gerade keine Premium-Extras im Katalog – die Basis bleibt gratis, du musst nichts kaufen.'
            : 'In dieser Kategorie gibt es gerade nichts Kaufbares.') +
          '</p>' + (itemsInCat.length
            ? '<div class="flv-row"><button type="button" ' +
              'class="flv-btn alt" id="flv-shop-reset">' +
              'Suche &amp; Filter zurücksetzen</button></div>' : '')) +
      '<p class="flv-note">🎁 Geschenke nur im Live.</p>';
    var shopQ = body.querySelector('#flv-shop-q');
    if (shopFocusId || shopFocusSel) {
      var sf = body.querySelector(
        shopFocusId ? '#' + shopFocusId : shopFocusSel);
      if (sf && !sf.disabled) {
        sf.focus({ preventScroll: true });
        if (shopSel && sf.setSelectionRange) {
          try { sf.setSelectionRange(shopSel[0], shopSel[1]); }
          catch (e) {}
        }
      }
    }
    if (shopQ) {
      /* 121/7547: IME-Komposition (Umlaute/Tastatur) nicht
         durch Neuaufbau abbrechen. */
      shopQ.addEventListener('compositionstart', function () {
        shopQ._flvComposing = true;
      });
      shopQ.addEventListener('compositionend', function () {
        shopQ._flvComposing = false;
        shopQ.dispatchEvent(new Event('input'));
      });
    }
    if (shopQ) shopQ.addEventListener('input', function (ev) {
      if (shopQ._flvComposing || (ev && ev.isComposing)) {
        shopState.q = shopQ.value; return;
      }
      shopState.q = shopQ.value;
      var pos = shopQ.selectionStart;
      renderShop(body);
      var nq = body.querySelector('#flv-shop-q');
      if (nq) { nq.focus();
        try { nq.setSelectionRange(pos, pos); } catch (e) {} }
    });
    var shopSort = body.querySelector('#flv-shop-sort');
    if (shopSort) shopSort.addEventListener('change', function () {
      shopState.sort = shopSort.value; renderShop(body);
    });
    var shopAff = body.querySelector('#flv-shop-affordable');
    if (shopAff) shopAff.addEventListener('change', function () {
      shopState.affordable = shopAff.checked; renderShop(body);
    });
    var shopReset = body.querySelector('#flv-shop-reset');
    if (shopReset) shopReset.addEventListener('click', function () {
      shopState.q = ''; shopState.sort = 'default';
      shopState.affordable = false; shopState.category = 'all';
      renderShop(body);
    });
    body.querySelectorAll('[data-shop-cat]').forEach(function (b) {
      b.addEventListener('click', function () {
        shopState.category = b.getAttribute('data-shop-cat');
        renderShop(body);
      });
    });
    body.querySelectorAll('[data-buy]').forEach(function (b) {
      b.addEventListener('click', function () {
        /* Snapshot 70 (2465/2467): kein Kauf parallel zum Tausch
           (aelteres Echo darf neueren Wallet-Stand nicht senken). */
        if (walletState.exchanging) {
          return toast('Bitte kurz warten – ein Tausch läuft gerade.');
        }
        /* Snapshot 75 (2963): kein Parallel-Kauf und kein Kauf aus
           einem Katalog des vorigen Kontos (Konto-Wechsel). */
        if (shopState.buying) {
          return toast('Bitte kurz warten – ein Kauf läuft gerade.');
        }
        if (!shopState.catalog || shopState.catalog._owner !== ownKey()) {
          return toast('Shop bitte neu laden.');
        }
        /* 109/6355: Kauf sucht in der normalisierten Liste -
           item_id-Artikel waren sichtbar, Klick tat aber nichts. */
        var item = allItems.filter(function (i) {
          return String(i.id) === b.getAttribute('data-buy'); })[0];
        if (!item) return toast('Artikel bitte neu laden.');
        var cur = b.getAttribute('data-cur');
        var price = priceOf(item, cur); /* 107/6154 */
        /* Snapshot 55 (KI7): beim Klick erneut pruefen - Guthaben kann
           sich seit dem Rendern geaendert haben. */
        /* Snapshot 62 (1667): beim Klick erneut pruefen, ob der
           Artikel noch kaufbar ist (Katalog kann sich geaendert
           haben) - Geschenke bleiben Live-only. */
        if (!purchasableOk(item) || isLiveGiftItem(item) ||
            isFilterItem(item) || /* 123/7743 */
            realMoneyPriced(item)) { /* 4754 */
          return toast('Dieser Artikel ist gerade nicht kaufbar.');
        }
        if (price == null) return toast('Preis gerade nicht verfügbar.');
        /* 5656 Bruchteil-Preis exakt, voller Stand = Rest 0 */
        var canNow = shopUsable(cur);
        if (canNow != null && price > canNow) {
          return toast('Nicht genug Guthaben.');
        }
        /* 106/6053: Preis = voller Stand geht, Rest ehrlich 0. */
        if (!confirm((strVal(item.name) && !realMoneyText(item.name) ? item.name : 'Artikel') + ' für ' + fmtNum(price) + ' ' +
            (cur === 'coins' ? 'Coins' : 'Diamanten') + ' kaufen?' +
            (canNow != null && price === canNow
              ? ' Das ist dein voller Stand – danach hast du 0 ' +
                (cur === 'coins' ? 'Coins' : 'Diamanten') + '.' : ''))) return;
        var sig = item.id + ':' + cur + ':' + price; /* 5656 Preiswechsel = neuer Key */
        if (!shopState.buyKeys[sig]) shopState.buyKeys[sig] = idemKey('shop');
        /* Snapshot 49 (365): waehrend eines Kaufs alle Kauf-Knoepfe
           sperren, sonst waere ein zweiter Kauf in anderer Waehrung
           parallel moeglich. */
        shopState.buying = true; /* Kategorie-Wechsel darf Kauf nicht entsperren */
        var buyWalletSeq = walletState.seq; /* Snapshot 57 (1167) */
        var buyBtns = body.querySelectorAll('[data-buy]');
        var wasEnabled = [];
        buyBtns.forEach(function (x) {
          if (!x.disabled) wasEnabled.push(x);
          x.disabled = true;
        });
        api('/shop/purchase', { method: 'POST', body: {
          item_id: item.id, pay_currency: cur,
          idempotency_key: shopState.buyKeys[sig] } })
          .then(function (r) {
            shopState.buying = false;
            walletState.seq++;
            /* Snapshot 66 (2067): ohne vollstaendiges Wallet-Echo
               kein 'Gekauft' und Key bleibt (Retry duplicate-sicher);
               Katalog/Guthaben ehrlich neu laden. */
            /* Snapshot 68 (2267): Kauf-Echo muss Artikel (+ bezahlte
               Waehrung/Betrag, falls angegeben; Besitz bei Nicht-
               Waehrungs-Gutschrift) bestaetigen. */
            /* 105/5956: Kauf-Echo darf im Wrapper stehen,
               shopWrapOk lehnt Widerspruch ab. */
            var buyItem = wrapField(r, 'item');
            var buyPaid = wrapField(r, 'paid');
            var buyInv = wrapList(r, 'inventory');
            var itemEchoOk = buyItem && typeof buyItem === 'object' &&
              String(buyItem.id !== undefined ? buyItem.id : buyItem.item_id) === String(item.id) &&
              !(buyItem.id !== undefined &&
                buyItem.item_id !== undefined &&
                String(buyItem.id) !== String(buyItem.item_id)); /* 111 */
            var paidOk = !!(buyPaid &&
              (buyPaid.currency || buyPaid.pay_currency ||
               buyPaid.currency_code) === cur &&
              Math.abs(decVal(buyPaid.amount) - price) < 1e-9); /* 111 */
            /* Snapshot 69 (2367): Besitz-Echo muss aktiv sein -
               eine alte abgelaufene Zeile beweist keinen Kauf;
               Grant-Echo darf dem Artikel nicht widersprechen. */
            var grantOk = !buyItem ||
              ((buyItem.grant_type === undefined ||
                buyItem.grant_type === item.grant_type) &&
               (buyItem.grant_amount === undefined ||
                decVal(buyItem.grant_amount) ===
                  decVal(item.grant_amount)));
            var invListOk = function (list) {
              return Array.isArray(list) &&
                ((item.grant_type === 'coins' ||
                  item.grant_type === 'diamonds') ||
                list.some(function (x) {
                if (!x || String(x.item_id) !== String(item.id)) {
                  return false;
                }
                if (x.quantity != null &&
                    !(intVal(x.quantity) > 0)) return false;
                /* Snapshot 69 (2367, Nachpruefung): active UND
                   Ablauf muessen stimmen - active:true mit
                   gestrigem Ablauf ist kein Kaufbeweis. */
                if (x.active !== undefined && !flagTrue(x.active)) {
                  return false;
                }
                return expiryOk(x.expires_at); /* 4954 */
                }));
            };
            var invOk = invListOk(buyInv); /* 105/5956 */
            /* Snapshot 82 (3666): widersprechendes Kauf-Echo
               (Artikel/Paid/Besitz) in einem Wrapper ist
               kein Kaufbeweis, Key bleibt bestehen. */
            var shopWrapOk = [r.data, r.result, r.response,
              r.payload].every(function (w) {
                return !w || typeof w !== 'object' ||
                  ((w.item === undefined ||
                    (w.item && typeof w.item === 'object' &&
                     String(w.item.id !== undefined ? w.item.id
                       : w.item.item_id) === String(item.id) &&
                     !(w.item.id !== undefined &&
                       w.item.item_id !== undefined &&
                       String(w.item.id) !==
                         String(w.item.item_id)))) && /* 111 */
                   (w.paid === undefined ||
                    (w.paid && w.paid.currency === cur &&
                     decVal(w.paid.amount) === price)) && /* 5656 */
                   (w.inventory === undefined ||
                    invListOk(w.inventory)));
              });
            if (r.ok !== true || echoForeignAccount(r) ||
                !echoNoContradiction(r, ['ok']) ||
                !walletEchoOk(wrapField(r, 'wallet')) ||
                !walletEchoConsistent(r) ||
                !itemEchoOk || !paidOk || !shopWrapOk ||
                !grantOk || !invOk) {
              toast('⚠️ Server hat den Kauf nicht bestätigt – bitte Shop/Guthaben neu laden und prüfen.');
              var curBody1 = document.querySelector(
                '#flv-shop-acc .flv-acc-body');
              walletState.reloadAfterBusy = false;
              loadWallet(); loadShop(curBody1 || body);
              refreshAcc('flv-tx-acc');
              return;
            }
            delete shopState.buyKeys[sig];
            /* Snapshot 88 (4257): Premium-Kauf hebt das Profil
               sofort hervor (Ablauf aus dem Besitz-Echo), Abos
               werden neu geladen statt veraltet zu stehen. */
            if (isPremiumItem(item)) { /* 4753 */
              /* 5157: Goldring nur mit aktiver Besitz-Zeile -
                 Grant-Waehrung/abgelaufene erste Zeile/Menge 0
                 ist kein Premium-Beweis (kein Fake-Erfolg). */
              var invRow = arrOf(buyInv).filter(function (x) {
                return String(x.item_id) === String(item.id) &&
                  (x.active === undefined || flagTrue(x.active)) &&
                  !(x.quantity != null && !(intVal(x.quantity) > 0)) &&
                  expiryOk(x.expires_at);
              })[0];
              if (invRow) {
                var expT2 = expiryTime(invRow.expires_at);
                applyPlanHero({ premium: true,
                  until: isFinite(expT2) ? expT2 : null });
              }
              refreshAcc('flv-subs-acc');
            }
            toast(flagTrue(wrapField(r, 'already_purchased'))
              ? 'Kauf war schon gebucht – nicht doppelt.'
              : 'Gekauft: ' + (strVal(item.name) &&
                  !realMoneyText(item.name) ? item.name : 'Artikel'));
            renderWallet(wrapField(r, 'wallet'), { booked: true });
            if (walletState.reloadAfterBusy) {
              walletState.reloadAfterBusy = false;
              setTimeout(loadWallet, 0);
            }
            refreshAcc('flv-tx-acc');
            /* Ohne Inventar in der Antwort Katalog neu laden statt
               veralteten Besitz zu zeigen (Buchung bleibt Serverstand). */
            /* Snapshot 61 (1566): kaputtes Inventar-Echo loescht
               keinen Besitz - Katalog ehrlich neu laden. */
            var curBody2 = document.querySelector(
              '#flv-shop-acc .flv-acc-body');
            if (Array.isArray(buyInv)) {
              shopState.catalog.inventory = buyInv; /* 105/5956 */
              renderShop(curBody2 || body);
            } else loadShop(curBody2 || body);
          })
          .catch(function (e) {
            shopState.buying = false;
            /* Snapshot 67 (2167): purchase_incomplete/Konflikt -
               der Key ist serverseitig verbraucht/blockiert, mit
               ihm ginge dieser Kauf nie wieder. Neuer Versuch =
               neuer Key (Server bucht den alten nicht erneut).
               Bei Netz-/Guthaben-Fehlern bleibt der Key. */
            if (e.code === 'purchase_incomplete' ||
                e.code === 'idempotency_conflict' ||
                e.code === 'idempotency_key_invalid') {
              delete shopState.buyKeys[sig];
            }
            /* Fehler-Wallet nur zeigen, wenn kein neuerer Stand kam.
               Snapshot 81 (3566): fremdes/widersprechendes Echo
               in der Fehlerantwort ist kein eigener Stand. */
            if (e.data && walletObj(e.data.wallet) &&
                !echoForeignAccount(e.data) &&
                walletEchoConsistent(e.data) &&
                buyWalletSeq === walletState.seq) {
              renderWallet(e.data.wallet);
            }
            /* Snapshot 61 (1568): Kategorie-Wechsel waehrend des
               Kaufs zeichnet neue (gesperrte) Knoepfe - nach Fehler
               Shop neu zeichnen statt alte, abgetrennte Knoepfe
               freizugeben und die neuen gesperrt zu lassen. */
            /* Snapshot 67 (2167): Profil-Refresh waehrend des Kaufs
               ersetzt den Shop-Koerper - aktuellen zeichnen, sonst
               bleiben die neuen Kauf-Knoepfe gesperrt. */
            if (walletState.reloadAfterBusy) {
              walletState.reloadAfterBusy = false;
              setTimeout(loadWallet, 0);
            }
            var curShopBody = document.querySelector(
              '#flv-shop-acc .flv-acc-body');
            if (shopState.catalog) renderShop(curShopBody || body);
            else wasEnabled.forEach(function (x) { x.disabled = false; });
            toast(e.message);
          });
      });
    });
  }
  function loadShop(body) {
    var seq = walletState.seq, aseq = accSeq(body);
    var owner = ownKey(); /* 87 (4155) */
    apiRetry('/shop/catalog', 3).then(function (r) { /* 5558 */
      if (accStale(body, aseq)) return;
      /* 5854: gesunde Wrapper-Form (data/result/response/
         payload) ist kein Fehler; Wrapper fuellt Fehlendes
         (Inventar/Kategorien/Wallet), oberes Feld gewinnt. */
      if (r && typeof r === 'object') {
        var wrapCat = [r.data, r.result, r.response, r.payload]
          .filter(function (o) {
            return o && typeof o === 'object' &&
              (Array.isArray(o.items) ||
               Array.isArray(o.inventory) ||
               Array.isArray(o.categories) || o.wallet);
          })[0];
        if (wrapCat) {
          r = Object.assign({}, wrapCat, r,
            { ok: r.ok !== undefined ? r.ok : wrapCat.ok });
        }
      }
      if (!readOk(r) || !Array.isArray(r.items)) { /* 5453 */
        throw new Error('Shop konnte nicht geladen werden.');
      }
      /* 2869: Konto-Wechsel waehrend des Ladens - alter Katalog
         (Inventar/Guthaben) darf nicht ins neue Konto leaken.
         Snapshot 91 (4556): ehrlicher Fehler mit Wiederholen
         statt ewig 'Lädt …' (data-loaded sperrte das Neuladen). */
      if (owner !== ownKey()) {
        throw new Error('Shop konnte nicht geladen werden.');
      }
      r._owner = owner;
      /* Katalog-Wallet nur bestaetigt weitergeben -
         widersprechend/veraltet ist kein Guthaben-Beweis. */
      if (!(walletObj(r.wallet) && walletEchoConsistent(r) &&
            seq === walletState.seq)) r.wallet = null;
      shopState.catalog = r;
      /* Snapshot 81 (3566): Katalog-Wallet nur bei widerspruchs-
         freiem Echo als Stand zeigen (wie loadWallet). */
      if (walletObj(r.wallet) && walletEchoConsistent(r) &&
          seq === walletState.seq) renderWallet(r.wallet, { booked: true }); /* 4755 */
      renderShop(body);
    }).catch(function (e) { if (!accStale(body, aseq)) accFail(body, e); });
  }

  /* --- Einstellungen --- */
  function loadVisibility(body) {
    var seq = accSeq(body);
    apiRetry('/me/visibility', 2).then(function (r) { /* 105/5957 */
      if (accStale(body, seq)) return;
      if (['public', 'followers', 'private']
            .indexOf(wrapField(r, 'account_visibility')) < 0 ||
          echoForeignAccount(r) ||
          /* 3766: Widerspruch im Wrapper = kein Lade-Beweis. */
          echoSources(r).some(function (o) {
            return 'account_visibility' in o &&
              o.account_visibility !==
                wrapField(r, 'account_visibility');
          })) { /* 5855 */
        throw new Error('Sichtbarkeit konnte nicht geladen werden.');
      }
      var cur = wrapField(r, 'account_visibility'); /* 5855 */
      body.innerHTML =
        '<label class="flv-label" for="flv-vis-sel">Wer darf mein Konto sehen?</label>' +
        '<select class="flv-select" id="flv-vis-sel">' +
        [['public', '🌍 Öffentlich'], ['followers', '👥 Nur Follower'],
         ['private', '🔒 Privat']].map(function (o) {
          return '<option value="' + o[0] + '"' +
            (cur === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
        }).join('') + '</select>' +
        '<p class="flv-note">Öffentlich: alle Angemeldeten. Nur Follower: ' +
        'Follow-Anfragen entscheidest du selbst. Privat: nur du.</p>' +
        '<div class="flv-row"><button class="flv-btn" id="flv-vis-save" disabled>Speichern</button></div>';
      var visSel = body.querySelector('#flv-vis-sel');
      var visSave = body.querySelector('#flv-vis-save');
      var visSaved = cur;
      /* Snapshot 49 (366): Speichern nur bei echter Aenderung; danach
         den vom Server bestaetigten Wert zeigen, nicht nur den Wunsch. */
      visSel.addEventListener('change', function () {
        visSave.disabled = visSel.value === visSaved;
      });
      visSave.addEventListener('click', function (ev) {
        ev.target.disabled = true;
        visSel.disabled = true; /* Antwort darf neue Auswahl nicht ueberschreiben */
        var wantVis = visSel.value;
        api('/me/visibility', { method: 'PATCH', body: {
          account_visibility: wantVis } })
          .then(function (r2) {
            /* Snapshot 59 (1374): Erfolg nur mit Server-Echo.
               Snapshot 69: Echo muss der gewaehlte Wert sein -
               ein anderer gueltiger Wert ist kein Erfolg. */
            if (!r2 || echoForeignAccount(r2) ||
                !echoNoContradiction(r2, ['ok']) ||
                wrapField(r2, 'account_visibility') !== wantVis ||
                /* 3363: verschachtelter Widerspruch = kein Erfolg */
                /* Snapshot 82 (3662): Widerspruch auch in
                   owner/konto/Wrappern = kein Erfolg. */
                echoSources(r2).some(
                  function (o) {
                    return 'account_visibility' in o &&
                      o.account_visibility !== wantVis;
                  })) {
              visSel.value = visSaved;
              throw new Error('Server hat die Sichtbarkeit nicht bestätigt.');
            }
            visSaved = wrapField(r2, 'account_visibility');
            visSel.value = visSaved;
            visSel.disabled = false;
            visSave.disabled = visSel.value === visSaved;
            toast('Sichtbarkeit gespeichert.');
          })
          .catch(function (e) {
            /*148/10227: Auswahl ehrlich zurueck auf den
              gespeicherten Stand (z. B. Dezent-Sperre),
              sonst sah die ungespeicherte Wahl echt aus. */
            visSel.value = visSaved;
            visSel.disabled = false;
            visSave.disabled = true;
            toast(e.message);
          });
      });
    }).catch(function (e) { if (!accStale(body, seq)) accFail(body, e); });
  }
  function loadModStatus(body) {
    var seq = accSeq(body);
    apiRetry('/me/moderation', 2).then(function (r) { /* 105/5957 */
      if (accStale(body, seq)) return;
      if (!readOk(r) || !wrapList(r, 'warnings')) {
        throw new Error('Konto-Status konnte nicht geladen werden.');
      }
      var warnings = arrOf(wrapList(r, 'warnings'))
        .filter(function (w) {
        /* Wie Server-Zaehlung: abgelaufene aktive Zeilen nicht zeigen. */
        /* Snapshot 60 (1464): kaputtes Ablaufdatum versteckt keine
           aktive Verwarnung; nur ein echtes vergangenes Datum. */
        var expT = w.expires_at ? Date.parse(String(w.expires_at)
          .replace(' ', 'T') + (/Z|[+-]\d\d:?\d\d$/.test(w.expires_at) ? '' : 'Z')) : NaN;
        return w.status === 'active' && !(isFinite(expT) && expT <= Date.now());
      });
      var susp = wrapField(r, 'suspension') &&
        typeof wrapField(r, 'suspension') === 'object'
        ? wrapField(r, 'suspension') : null; /* 5855 */
      var nextStrike = wrapField(r, 'next_strike') &&
        typeof wrapField(r, 'next_strike') === 'object'
        ? wrapField(r, 'next_strike') : null;
      body.innerHTML =
        kvRow('Aktive Verwarnungen', fmtCount(wrapField(r, 'active_warnings')) + ' / 3') +
        kvRow('Sperre', susp
          ? (flagTrue(susp.permanent) ? 'dauerhaft'
            : fmtDate(susp.until) ? 'bis ' + fmtDate(susp.until)
            : 'aktiv (Enddatum unbekannt)')
          : 'keine') +
        (nextStrike ? kvRow('Nächste mögliche Sperre',
          flagTrue(nextStrike.permanent) ? 'dauerhaft'
            : fmtCount(nextStrike.days) !== '…' && numVal(nextStrike.days) > 0
              ? fmtCount(nextStrike.days) + ' Tage' : '…') : '') +
        (warnings.length ? warnings.map(function (w) {
          return '<div class="flv-kv"><span>⚠️ ' + esc(strVal(w.category) || 'Verwarnung') +
            (w.expires_at && fmtDate(w.expires_at)
              ? '<br><small>läuft ab: ' + esc(fmtDate(w.expires_at).split(',')[0]) + '</small>' : '') +
            '</span><b>' + esc(fmtDate(w.created_at).split(',')[0] || '–') + '</b></div>';
        }).join('') : '<p class="flv-note">Keine aktiven Verwarnungen. 👍</p>') +
        (wrapField(r, 'appeal_status') === 'rejected'
          ? '<p class="flv-note">✉️ Dein letzter Einspruch wurde abgelehnt. ' +
            'Du kannst unten einen neuen senden.</p>' : '') +
        (wrapField(r, 'appeal_status') === 'overturned'
          ? '<p class="flv-note">✉️ Dein Einspruch hatte Erfolg – ' +
            'Verwarnungen/Sperre wurden aufgehoben.</p>' : '') +
        (flagTrue(wrapField(r, 'appeal_open'))
          ? '<p class="flv-note">✉️ Dein Einspruch ist gesendet und wird geprüft.</p>'
          : '<label class="flv-label" for="flv-appeal-text">Einspruch (kurz begründen) ' +
            '<span class="flv-count" data-count-for="flv-appeal-text"></span></label>' +
            '<textarea class="flv-textarea" id="flv-appeal-text" maxlength="1000" ' +
            'placeholder="Warum sollte das geprüft werden?"></textarea>' +
            '<div class="flv-row"><button class="flv-btn alt" id="flv-appeal-btn">Einspruch senden</button></div>');
      bindCounters(body);
      api('/me/moderation/ack', { method: 'POST', body: {} }).catch(function () {});
      var appealBtn = body.querySelector('#flv-appeal-btn');
      if (appealBtn) appealBtn.addEventListener('click', function (ev) {
        var text = body.querySelector('#flv-appeal-text').value.trim();
        if (text.length < 5) return toast('Bitte kurz begründen (mind. 5 Zeichen).');
        ev.target.disabled = true;
        api('/me/moderation/appeal', { method: 'POST', body: { text: text } })
          .then(function (r2) {
            if (!r2 || r2.ok !== true ||
                echoForeignAccount(r2) ||
                !echoNoContradiction(r2, ['ok']) ||
                wrapField(r2, 'appeal_status') !== 'open') {
              throw new Error('Server hat den Einspruch nicht bestätigt.');
            }
            toast('Einspruch gesendet.');
            loadModStatus(body); /* zeigt jetzt den offenen Einspruch */
          })
          .catch(function (e) { ev.target.disabled = false; toast(e.message); });
      });
    }).catch(function (e) { if (!accStale(body, seq)) accFail(body, e); });
  }
  function loadBlocks(body) {
    var seq = accSeq(body);
    apiRetry('/me/blocks', 2).then(function (r) { /* 105/5957 */
      if (accStale(body, seq)) return;
      if (!readOk(r) || !wrapList(r, 'blocks')) throw new Error('Blockierte konnten nicht geladen werden.');
      var blocks = arrOf(wrapList(r, 'blocks'));
      body.innerHTML = (blocks.length
        ? '<p class="flv-note">' + blocks.length + ' blockierte Person(en). ' +
          'Blockierte sehen dich nicht und können dir nicht schreiben.</p>' +
          (blocks.length > 5 ? '<input class="flv-search" id="flv-blocks-q" ' +
            'type="search" placeholder="🔎 Blockierte durchsuchen …" autocomplete="off">' : '')
        : '') + (blocks.length ? blocks.map(function (u) {
        return '<div class="flv-person" data-block-row data-search="' +
          esc((strVal(u.display_name) + ' ' + strVal(u.username)).toLowerCase()) + '">' +
          avatar(u, true) +
          '<div class="who"><b>' + esc(safeDisplayName(u)) + /* 118/7256 */
          '</b>' + testBotBadge(u) + '<span>@' + esc(strVal(u.username)) +
          (u.created_at ? ' · blockiert seit ' + esc(fmtDate(u.created_at).split(',')[0]) : '') +
          '</span></div>' +
          '<button class="flv-btn sm alt" data-unblock="' + (validId(u.user_id) ? intVal(u.user_id) : '') + '"' +
          (validId(u.user_id) ? '' : ' disabled') +
          '>Entblocken</button></div>';
      }).join('') + (isTrunc(r)
        ? '<p class="flv-note">Es werden nur die neuesten 200 Blockierungen gezeigt.</p>' : '')
        : '<p class="flv-note">Du hast niemanden blockiert.</p>');
      var bq = body.querySelector('#flv-blocks-q');
      if (bq) bq.addEventListener('input', function () {
        var q = bq.value.trim().toLowerCase();
        body.querySelectorAll('[data-block-row]').forEach(function (row) {
          row.style.display = !q ||
            row.getAttribute('data-search').indexOf(q) >= 0 ? '' : 'none';
        });
      });
      body.querySelectorAll('[data-unblock]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (!confirm('Diese Person entblocken? Folgen/Matches kommen nicht automatisch zurück.')) return;
          b.disabled = true;
          api('/me/blocks/unblock', { method: 'POST', body: {
            target_user_id: Number(b.getAttribute('data-unblock')) } })
            .then(function (r2) {
              if (!r2 || r2.ok !== true || r2.unblocked !== true ||
                  echoForeignAccount(r2) ||
                  !echoNoContradiction(r2, ['unblocked', 'ok'])) {
                throw new Error('Server hat das Entblocken nicht bestätigt.');
              }
              toast('Entblockt.'); loadBlocks(body);
            })
            .catch(function (e) { b.disabled = false; toast(e.message); });
        });
      });
    }).catch(function (e) { if (!accStale(body, seq)) accFail(body, e); });
  }
  function loadSubs(body) {
    var seq = accSeq(body);
    apiRetry('/me/subscriptions', 2).then(function (r) {
      if (accStale(body, seq)) return;
      /* 4457: Abo-Liste nur mit ok-Echo ohne Fremdkonto/
         Widerspruch - sonst kein Premium-Stand aus fremden Daten. */
      /* 5557: fehlende memberships-Liste verdeckt kein
         gesundes Premium; Wrapper-Form ebenso gesund. */
      var premList2 = subsPremiumList(r);
      var memList = wrapList(r, 'memberships') || []; /* 5852 */
      if (!readOk(r) || !premList2) {
        throw new Error('Abos konnten nicht geladen werden.');
      }
      var premium = arrOf(premList2), mems = arrOf(memList);
      /* Snapshot 60 (1463): aktiv nur true/1 und nicht abgelaufen -
         'false'/gestern abgelaufen ist kein aktives Abo. */
      var subActive = function (x) {
        /* 111/6553: dieselben Aliase wie planStateFromSubs,
           Widerspruch = nicht aktiv. Basis bleibt gratis. */
        var av = [x.active, x.is_active].filter(function (a) {
          return a !== undefined && a !== null; });
        var off = av.some(function (a) {
          return a === false || a === 0 ||
            (typeof a === 'string' &&
             /^(false|0|off|aus|inactive|expired)$/i.test(a.trim()));
        }) || /^(expired|inactive|cancelled|canceled)$/
          .test(normField(x.status));
        var exp = x.expires_at !== undefined ? x.expires_at
          : x.ends_at !== undefined ? x.ends_at
          : x.until !== undefined ? x.until
          : x.valid_until !== undefined ? x.valid_until
          : x.end_at !== undefined ? x.end_at : x.expiry;
        var qty = x.quantity !== undefined ? x.quantity
          : x.count !== undefined ? x.count : x.amount;
        return !off && (av.some(flagTrue) ||
            /^(active|aktiv|premium)$/.test(normField(x.status))) &&
          !(qty != null && !(intVal(qty) > 0)) && expiryOk(exp);
      };
      var subExpiry = function (x) {
        return x.expires_at !== undefined ? x.expires_at
          : x.ends_at !== undefined ? x.ends_at
          : x.until !== undefined ? x.until
          : x.valid_until !== undefined ? x.valid_until
          : x.end_at !== undefined ? x.end_at : x.expiry;
      };
      var subCancelled = function (x) {
        /* 5057: nur echtes Kuendigungsdatum, nicht '0'/'null'. */
        return isFinite(expiryTime(x.cancelled_at));
      };
      var anyAutoRenew = premium.concat(mems).some(function (x) {
        /* 5057/5157: nur aktive Zeilen - eine abgelaufene/
           inaktive auto_renew-Zeile verlaengert nichts. */
        return flagTrue(x.auto_renew) && subActive(x);
      });
      var html = '';
      premium.forEach(function (p) {
        /* Snapshot 93 (4757): nur bekanntes Premium-Item heisst
           Premium (wie planStateFromSubs), sonst ehrlich 'Abo'. */
        var knownPrem = isPremiumItem(p); /* 5051 + 107/6155 */
        html += '<div class="flv-kv"><span>' +
          (knownPrem ? '⭐ Premium' : '⭐ Abo') +
          (((strVal(p.item_id) && !realMoneyText(p.item_id)) ||
            intVal(p.item_id) != null)
            ? ' (' + esc(strVal(p.item_id) && !realMoneyText(p.item_id)
                ? p.item_id : String(intVal(p.item_id))) + ')' : '') + '' +
          (subActive(p) ? '' : ' – nicht aktiv') + '</span><b>' +
          esc(subActive(p) && subExpiry(p) && fmtDate(subExpiry(p))
            ? 'bis ' + fmtDate(subExpiry(p)).split(',')[0]
            : subActive(p) ? 'aktiv' : 'nicht aktiv') +
          '</b></div>';
      });
      var planNow = planStateFromSubs(r); /* 4557 */
      if (planNow && planNow.premium) {
        /* Kein Kündigungs-Button: Premium verlängert sich nie automatisch,
           ein Button ohne Wirkung wäre unehrlich. */
        /* 4958: Server-auto_renew:true nicht mit 'nie automatisch'
           ueberschreiben - Widerspruch ehrlich zeigen. */
        html += anyAutoRenew /* 5057: auch Mitgliedschaften */
          ? '<p class="flv-note">⚠️ Der Server meldet für ein Abo ' +
            'eine automatische Verlängerung – bitte prüfe das. ' +
            'Echtgeld wird hier nicht abgebucht.</p>'
          : '<p class="flv-note">Premium verlängert sich nicht automatisch – ' +
            'es läuft einfach zum Ablaufdatum aus, ohne Abbuchung.</p>';
      }
      mems.forEach(function (m) {
        /* Snapshot 62 (1670): Art nur fanclub/subscription (Server-
           Vertrag), Namen nur Text - kein '[object Object]'-Kündigen. */
        var kindOk = m.kind === 'fanclub' || m.kind === 'subscription';
        html += '<div class="flv-person"><div class="who"><b>' +
          esc(safeDisplayName({ display_name: m.host_display_name,
            username: m.host_username })) + '</b><span>@' + /* 118/7256 */
          esc(strVal(m.host_username)) + ' · ' + esc(kindOk ? m.kind : '') +
          (subCancelled(m) ? ' · gekündigt'
            : subActive(m) ? ' · aktiv' : ' · nicht aktiv') +
          (subActive(m) && subExpiry(m) && fmtDate(subExpiry(m))
            ? ' · bis ' + fmtDate(subExpiry(m)).split(',')[0] : '') +
          '</span></div>' +
          (subActive(m) && !subCancelled(m)
            ? '<button class="flv-btn sm alt" data-sub-cancel="' + esc(kindOk ? m.kind : '') +
              '" data-host="' + (validId(m.host_id) ? intVal(m.host_id) : '') + '"' +
              (validId(m.host_id) && kindOk ? '' : ' disabled') +
              '>Kündigen</button>' : '') +
          '</div>';
      });
      /* Snapshot 88 (4258): Abo-Stand und Profil-Hervorhebung
         immer gleich; ohne Premium bleibt die Basis gratis. */
      /* 107/6155: leere Abo-Liste darf Flag-Premium (Admin-
         Grant) im Kopf nicht auf Basis zuruecksetzen. */
      var flagPlanNow = premiumFlagPlan(state.me,
        state.profileView);
      applyPlanHero(planNow && planNow.premium ? planNow
        : (flagPlanNow || planNow));
      /* 4557: Basis-Hinweis wie Profilkopf/Plan - eine aktive
         Zeile mit unbekanntem Artikel ist kein Premium-Beweis,
         sonst widerspraechen sich Abo-Liste und Profilkopf. */
      if (!(planNow && planNow.premium) && !flagPlanNow) {
        html += '<p class="flv-note">🆓 Basis gratis. Premium nur Extra, Echtgeld aus' +
          (anyAutoRenew
            ? '. ⚠️ Der Server meldet eine automatische ' +
              'Verlängerung – bitte prüfe das.</p>'
            : ' – und verlängert sich nie automatisch.</p>'); /* 5057 */
      }
      body.innerHTML = html ||
        '<p class="flv-note">Keine Abos oder Mitgliedschaften. Es verlängert sich nichts automatisch.</p>';
      body.querySelectorAll('[data-sub-cancel]').forEach(function (b) {
        b.addEventListener('click', function () {
          /* Fanclub endet sofort (Server loescht), Abo laeuft bezahlte
             Zeit weiter - Bestaetigung muss das ehrlich unterscheiden. */
          if (!confirm(b.getAttribute('data-sub-cancel') === 'fanclub'
              ? 'Fanclub-Mitgliedschaft wirklich beenden? Sie endet sofort.'
              : 'Wirklich kündigen? Es verlängert sich nicht; bezahlte Zeit läuft weiter.')) return;
          b.disabled = true;
          api('/me/subscriptions/cancel', { method: 'POST', body: {
            kind: b.getAttribute('data-sub-cancel'),
            host_id: Number(b.getAttribute('data-host')) } })
            .then(function (r2) {
              /* 111/6553: Kuendigung nur mit echtem
                 cancelled-Echo + passender Art/Host. */
              var cancelOk = flagTrue(wrapField(r2, 'cancelled')) ||
                flagTrue(wrapField(r2, 'canceled')) ||
                /^(cancelled|canceled|gekuendigt|gekündigt)$/i
                  .test(strVal(wrapField(r2, 'status')));
              var kindEcho = wrapField(r2, 'kind');
              var hostEcho = wrapField(r2, 'host_id');
              if (!r2 || r2.ok !== true || !cancelOk ||
                  (kindEcho !== undefined &&
                   kindEcho !== b.getAttribute('data-sub-cancel')) ||
                  (hostEcho !== undefined &&
                   intVal(hostEcho) !==
                     Number(b.getAttribute('data-host'))) ||
                  echoForeignAccount(r2) ||
                  !echoNoContradiction(r2,
                    ['cancelled', 'canceled', 'ok'])) {
                throw new Error('Server hat die Kündigung nicht bestätigt.');
              }
              toast(strVal(wrapField(r2, 'message')) &&
                !realMoneyText(wrapField(r2, 'message'))
                ? wrapField(r2, 'message')
                : 'Gekündigt.'); loadSubs(body); /* 5852 */
            })
            .catch(function (e) { b.disabled = false; toast(e.message); });
        });
      });
    }).catch(function (e) { if (!accStale(body, seq)) accFail(body, e); });
  }

  /* --- Support & Bug-Reports (Snapshot 103 Zusatz, KI6) ---
     Echter Backend-Vertrag (src/app.js, KI2): POST
     /support/bug-reports {category,title,description,
     app_version?,platform?} -> 201 {ok:true,bug_report:{id,
     username,is_test_bot,category,title,description,status,
     created_at}}; GET /support/bug-reports -> {ok:true,
     truncated,bug_reports:[...]} (nur eigene); Admin: GET
     /admin/support/bug-reports[?status=], POST
     /admin/support/bug-reports/:id/status {status} ->
     {ok:true,status}, POST /admin/test-bots/seed {count} ->
     {ok:true,test_bots:[{username,display_name,email,
     password,is_test_bot,bug_report_id}]}. Kategorien/Status
     exakt wie Backend. Test-Bots schreiben ihre Meldung in
     diese Liste und sind ueberall als 🤖 Test-Bot erkennbar
     (Anzeigename + is_test_bot-Badge), nie als Mensch/Support.
     Kein Bot antwortet in einer Meldung - das wird auch nicht
     behauptet. Erfolg nur mit Server-Echo, nie Fake: fehlt
     der Endpunkt (404/405/501), bleibt der Entwurf stehen. */
  var SUPPORT_CATS = { bug: '🐞 Bug / Fehler',
    login: '🔑 Anmeldung / Konto', wallet: '🪙 Wallet / Shop',
    live: '🔴 Live', chat: '💬 Chat', spiele: '🎮 Spiele',
    profil: '👤 Profil', fehlerdatei: '🗂️ Fehlerdatei',
    sonstiges: '💬 Sonstiges' }; /* 143 */
  var SUPPORT_STATUS = { open: 'offen',
    reviewing: 'wird geprüft', fixed: 'behoben',
    closed: 'geschlossen' };
  /* 108/6256: Alt-Schreibweisen sind derselbe Status/dieselbe
     Art; wirklich Unbekanntes bleibt ehrlich unbekannt. */
  function supportStatusKey(v) {
    var k = strVal(v).trim().toLowerCase()
      .replace(/[\s-]+/g, '_');
    var alias = { open: 'open', offen: 'open', new: 'open',
      pending: 'reviewing', in_progress: 'reviewing',
      reviewing: 'reviewing', in_review: 'reviewing',
      wird_geprüft: 'reviewing', wird_geprueft: 'reviewing',
      fixed: 'fixed', done: 'fixed', resolved: 'fixed',
      behoben: 'fixed', erledigt: 'fixed', closed: 'closed',
      open_: 'open', neu: 'open', in_bearbeitung: 'reviewing',
      geschlossen: 'closed',
      /* 110/6457: wie Backend (app.js) - dieselben Aliase. */
      pending_review: 'reviewing', awaiting_review: 'reviewing',
      in_pruefung: 'reviewing', in_prüfung: 'reviewing',
      abgeschlossen: 'closed', fertig: 'fixed',
      /* 126/8047 */ gelöst: 'fixed', geloest: 'fixed',
      wartend: 'reviewing', bearbeitung: 'reviewing' };
    return Object.prototype.hasOwnProperty.call(alias, k)
      ? alias[k] : null;
  }
  function supportStatus(v) {
    var k = supportStatusKey(v);
    return k ? SUPPORT_STATUS[k] : 'Status unbekannt';
  }
  function supportCatKey(v) {
    var k = strVal(v).trim().toLowerCase()
      .replace(/[\s\/-]+/g, '_'); /* 124/7847 wallet/shop */
    var alias = { bug: 'bug', fehler: 'bug', login: 'login',
      anmeldung: 'login', konto: 'login', account: 'login',
      wallet: 'wallet', shop: 'wallet', guthaben: 'wallet',
      live: 'live', chat: 'chat', spiele: 'spiele',
      games: 'spiele', game: 'spiele', profil: 'profil',
      profile: 'profil', sonstiges: 'sonstiges',
      other: 'sonstiges', sonstige: 'sonstiges',
      wallet_shop: 'wallet', anmeldung_konto: 'login',
      /* 110/6457: wie Backend. */
      premium: 'wallet', abo: 'wallet', zahlung: 'wallet',
      payment: 'wallet', dating: 'chat', fehlerbericht: 'bug',
      spiel: 'spiele', lives: 'live', chats: 'chat',
      /* 118/7254: Server-/Alt-Schreibweisen derselben Art. */
      bug_report: 'bug', bug_reports: 'bug',
      fehler_meldung: 'bug', problem: 'bug',
      /* 125/7947: Geschenke gibt es im Live, Fehler-melden
         ist Bug - sonst 'Art unbekannt' trotz klarer Art. */
      geschenke: 'live', geschenk: 'live', gifts: 'live',
      gift: 'live', fehler_melden: 'bug',
      support: 'sonstiges', hilfe: 'sonstiges',
      /* 126/8047: klare Arten statt 'Art unbekannt' */
      coins: 'wallet', diamanten: 'wallet', diamonds: 'wallet',
      passwort: 'login', registrierung: 'login',
      banner: 'profil', profilbild: 'profil',
      freunde: 'chat', download: 'sonstiges',
      admin: 'sonstiges', news: 'sonstiges',
      einstellungen: 'profil', fehlerdatei: 'fehlerdatei',
      fehlerliste: 'fehlerdatei', fehler_datei: 'fehlerdatei',
      fehler_liste: 'fehlerdatei', errorlog: 'fehlerdatei',
      error_log: 'fehlerdatei', fehlerlog: 'fehlerdatei',
      fehler_log: 'fehlerdatei' }; /* 143/145 wie Backend */
    return Object.prototype.hasOwnProperty.call(alias, k)
      ? alias[k] : null;
  }
  function supportCatLabel(v) {
    var k = supportCatKey(v);
    return k ? SUPPORT_CATS[k]
      : '💬 Meldung (Art unbekannt)';
  }
  /* Test-Bots erkennbar: Badge nur bei echtem true/1, ein
     String 'false'/'true' aus Altbestand macht niemanden
     zum Bot (und versteckt keinen echten Bot: Backend
     liefert is_test_bot als echtes bool). */
  /* 107/6157: Anzeigename darf kein Admin-/Support-/Offiziell-
     Badge vortaeuschen (Admin versteckt, kein Badge) - dann
     steht ehrlich der Benutzername. Objekt-Name nie zeigen. */
  function safeDisplayName(u, fallback) {
    var name = strVal(u && u.display_name).trim();
    var user = strVal(u && u.username).trim();
    /* 121/7544: bereinigten Namen zeigen (Steuer-/Bidi-/
       Zero-Width raus, Whitespace kollabiert, max. 50
       Zeichen wie Backend), nicht den Rohwert - sonst
       stand ein verstecktes Zeichen im sichtbaren Namen,
       obwohl die Pruefung es schon entfernt hatte. */
    if (name && cleanLinkLabel(name, '')) {
      return Array.from(name
        .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2064\ufeff]/g, '')
        .replace(/\s+/g, ' ').trim()).slice(0, 50).join('').trim() ||
        user || fallback || '';
    }
    if (user && !cleanLinkLabel(user, '')) return fallback || ''; /* 124/7845 */
    return user || fallback || '';
  }
  function testBotBadge(u) {
    if (!isTestBotUser(u)) return ''; /* 129/8343 */
    /* 144/9866: Name traegt schon 🤖 - Badge ohne zweites. */
    var nm = u && typeof u.display_name === 'string'
      ? u.display_name : '';
    return ' <span class="flv-bot-badge">' +
      (nm.indexOf('🤖') >= 0 ? 'Test-Bot' : '🤖 Test-Bot') +
      '</span>';
  }
  /* 109/6357: Feld-Aliase sind dieselbe Meldung (eigene +
     Admin-Liste/Status-Knoepfe), sonst fehlten Titel/Text/
     Status-Aktionen trotz gesunder Liste. */
  function supportNorm(t) {
    if (!t || typeof t !== 'object') return t;
    var o = Object.assign({}, t);
    /* 110/6457: Alias-Widerspruch = unbekannt, nie Admin-
       Aktion auf falscher Meldung / falschem Status. */
    var ids = [o.id, o.report_id, o.ticket_id, o.bug_report_id]
      .filter(validId).map(intVal);
    o.id = ids.length &&
      !ids.some(function (x) { return x !== ids[0]; }) ? ids[0] : null;
    /* 111/6554: Titel-/Text-Alias-Widerspruch = unbekannt
       statt erster gewinnt. */
    var titles = [o.title, o.subject, o.name].map(strVal)
      .map(function (x) { return x.trim(); }) /* 126/8047 */
      .filter(Boolean);
    o.title = titles.length &&
      !titles.some(function (x) { return x !== titles[0]; })
      ? titles[0] : '';
    var descs = [o.description, o.message, o.body, o.text,
      o.details].map(strVal).map(function (x) {
        return x.trim(); }).filter(Boolean); /* 126/8047 */
    o.description = descs.length &&
      !descs.some(function (x) { return x !== descs[0]; })
      ? descs[0] : '';
    var cats = [o.category, o.type, o.kind].map(supportCatKey)
      .filter(Boolean);
    o.category = cats.length &&
      !cats.some(function (x) { return x !== cats[0]; })
      ? cats[0] : (strVal(o.category) || strVal(o.type) ||
        strVal(o.kind) ? 'unknown' : o.category);
    var stats = [o.status, o.state].map(supportStatusKey)
      .filter(Boolean);
    o.status = stats.length &&
      !stats.some(function (x) { return x !== stats[0]; })
      ? stats[0] : (strVal(o.status) || strVal(o.state)
        ? 'unknown' : o.status);
    /* 124/7847: Alias-Widerspruch = unbekannt. */
    /* 126/8047: Autor auch als Objekt/String in
       author/user/reporter - Widerspruch = unbekannt. */
    var authorOf = function (v) {
      return strVal(v && typeof v === 'object' ? v.username : v)
        .trim();
    };
    var authors = [o.username, o.author, o.user, o.reporter]
      .map(authorOf).filter(Boolean);
    o.username = authors.length && !authors.some(function (x) { return x !== authors[0]; }) ? authors[0] : '';
    /* 153/12180: Anzeigename (Bot erkennbar) wurde nie
       gezeigt; Alias-Widerspruch = unbekannt wie Autor. */
    var dispOf = function (v) {
      return strVal(v && typeof v === 'object'
        ? v.display_name : v).trim();
    };
    var disps = [o.display_name, o.author, o.user, o.reporter]
      .map(dispOf).filter(Boolean);
    o.display_name = disps.length && !disps.some(
      function (x) { return x !== disps[0]; }) ? disps[0] : '';
    /* 126/8047: gleicher Zeitpunkt in anderer Form
       (ISO vs Epoch-ms) ist kein Widerspruch. */
    var dateMs = function (x) {
      if (typeof x === 'number' && isFinite(x) && x > 1e9) {
        return x < 1e12 ? x * 1000 : x;
      }
      var t = expiryTime(x);
      return isFinite(t) ? t : null;
    };
    var dates = [o.created_at, o.createdAt, o.date, o.time]
      .filter(function (x) { return x !== undefined && x !== null && x !== ''; });
    var dateVals = dates.map(dateMs);
    o.created_at = dates.length &&
      (dateVals.every(function (x) { return x != null && x === dateVals[0]; }) ||
       dates.every(function (x) { return String(x) === String(dates[0]); }))
      ? dates[0] : null;
    /* 126/8047: 'v121' und '121' dieselbe Version. */
    var vers = [o.app_version, o.version, o.appVersion].map(strVal)
      .map(function (x) { return x.trim().replace(/^v(?=\d)/i, ''); })
      .filter(Boolean);
    o.app_version = vers.length && !vers.some(function (x) { return x !== vers[0]; }) ? vers[0] : '';
    var plats = [o.platform, o.device_platform, o.os].map(strVal).filter(function (x) { return x.trim(); });
    o.platform = plats.length && !plats.some(function (x) { return x !== plats[0]; }) ? plats[0] : '';
    if (isTestBotUser(o)) o.is_test_bot = true; /* 129/8343 */
    return o;
  }
  function supportReportHtml(t, admin) {
    t = supportNorm(t); /* 109/6357 */
    var meta = [];
    if (fmtDate(t.created_at)) {
      meta.push(esc(fmtDate(t.created_at))); /* 5859 */
    }
    if (strVal(t.app_version)) meta.push('Version ' +
      esc(strVal(t.app_version).slice(0, 40)));
    if (strVal(t.platform)) meta.push(esc(
      strVal(t.platform).slice(0, 40)));
    var btns = '';
    if (admin && validId(t.id)) {
      var labels = { open: 'Wieder öffnen',
        reviewing: 'Wird geprüft', fixed: 'Behoben',
        closed: 'Schließen' };
      btns = '<div class="flv-row flv-support-actions">' +
        Object.keys(SUPPORT_STATUS).filter(function (s) {
          return s !== supportStatusKey(t.status); /* 108/6256 */
        }).map(function (s) {
          return '<button type="button" class="flv-btn sm' +
            (s === 'fixed' ? '' : ' alt') +
            '" data-support-status-btn="' + intVal(t.id) +
            '" data-status="' + s + '">' + labels[s] +
            '</button>';
        }).join('') + '</div>';
    }
    return '<div class="flv-support-ticket' +
      (isTestBotUser(t) ? ' bot' : '') /* 129/8343 */ +
      '"><div class="flv-kv"><span>' +
      esc(supportCatLabel(t.category)) + /* 106/6055 */
      ' · <b>' + esc(Array.from(strVal(t.title) || 'Meldung')
        .slice(0, 120).join('')) + '</b>' + /* 104/5849 */
      (validId(t.id) ? ' <small>#' + intVal(t.id) + '</small>'
        : '') +
      (admin && (strVal(t.display_name) || strVal(t.username))
        ? ' · ' + esc(Array.from(strVal(t.display_name)
            .replace(/🤖️?\s*/g, '').trim()).slice(0, 60)
            .join('') || ('@' + strVal(t.username))) +
          (strVal(t.display_name) && strVal(t.username)
            ? ' @' + esc(strVal(t.username)) : '')
        : '') + /* 106/6055 + 153/12180 Name, 🤖 nur Badge */
      testBotBadge(t) +
      '</span><b>' + esc(supportStatus(t.status)) +
      '</b></div>' +
      (strVal(t.description)
        ? '<p class="flv-support-desc">' +
          esc(Array.from(t.description).slice(0, 2000)
            .join('')) + '</p>' : '') + /* 104/5849 */
      (meta.length ? '<p class="flv-note"><small>' +
        meta.join(' · ') + '</small></p>' : '') +
      btns + '</div>';
  }
  function supportList(r) {
    /* 107/6158: reports/tickets/items oder nackter Wrapper
       sind dieselbe eigene Meldungsliste. */
    var list = readList(r, ['bug_reports', 'reports', 'tickets',
      'support_reports', 'items']); /* 5856 */
    if (!list) return null;
    var seen = Object.create(null); /* 122/7647 */
    /* 110/6458: Dublette mit anderem Status/Art = Status
       unbekannt statt erster gewinnt (Admin-Aktion sicher). */
    return arrOf(list).map(supportNorm).filter(function (t) {
      if (!validId(t.id)) return true;
      var k = String(intVal(t.id));
      if (seen[k]) {
        if (supportStatusKey(seen[k].status) !==
            supportStatusKey(t.status)) seen[k].status = 'unknown';
        if (supportCatKey(seen[k].category) !==
            supportCatKey(t.category)) seen[k].category = 'unknown';
        /* 118/7255: Dublette mit anderem Titel/Text zeigt
           keinen der beiden als echt (wie Status/Art). */
        if (strVal(seen[k].title) !== strVal(t.title)) {
          seen[k].title = '';
        }
        if (strVal(seen[k].description) !==
            strVal(t.description)) seen[k].description = '';
        /* 123/7747: Dublette mit anderem Autor/Bot/
           Datum/Version zeigt keinen davon als echt
           (Admin-Aktion nie auf falscher Person). */
        if (strVal(seen[k].username) !== strVal(t.username)) {
          seen[k].username = '';
        }
        if (isTestBotUser(t)) seen[k].is_test_bot = true; /* 124/7847 Bot nie verstecken */
        if (String(seen[k].created_at || '') !==
            String(t.created_at || '')) seen[k].created_at = null;
        if (strVal(seen[k].app_version) !==
            strVal(t.app_version)) seen[k].app_version = '';
        if (strVal(seen[k].platform) !==
            strVal(t.platform)) seen[k].platform = '';
        return false;
      }
      seen[k] = t; return true;
    });
  }
  /* Nur grobe Plattform (Android/iOS/Web), nie User-Agent,
     Geraet oder Standort in der Meldung. */
  function supportPlatform() {
    var ua = '';
    try { ua = String(navigator.userAgent || ''); } catch (e) {}
    if (/android/i.test(ua)) return 'Android';
    if (/iphone|ipad|ipod/i.test(ua) ||
        /* 118/7254: iPadOS mit Desktop-Kennung wie beim
           Download-Knopf (117/7158) - sonst 'Web'.
           121/7546: auch userAgentData wie dort (119/7346),
           sonst meldete dieselbe iOS-Ansicht 'Web'. */
        (typeof navigator !== 'undefined' &&
         ((navigator.platform === 'MacIntel' &&
           navigator.maxTouchPoints > 1) ||
          /iOS|iPhone|iPad/i.test(
            (navigator.userAgentData &&
             navigator.userAgentData.platform) || '')))) {
      return 'iOS';
    }
    return 'Web';
  }
  function supportAppVersion() {
    try {
      var s = document.querySelector(
        'script[src*="profile.js"]');
      var m = s && /[?&]v=(\d+)/.exec(
        s.getAttribute('src') || '');
      return m ? 'profil-v' + m[1] : null;
    } catch (e) { return null; }
  }
  /* 153/12173: Server scrubbt Geheimnisse (Router+app.js),
     Echo-Vergleich roh lehnte die gespeicherte Meldung als
     'nicht bestaetigt' ab, Entwurf blieb, Retry ewig gleich.
     Spiegel der Scrub-Formen nur fuer den Echo-Vergleich. */
  function supportScrubMirror153(v) {
    return String(v == null ? '' : v)
      .replace(/\b(passwort|password|passwd|pwd|kennwort|zugangsdaten|sicherheitsantwort|passphrase)\b\s*(?:ist|lautet|heißt|heisst|is|[:=])\s*("[^"]*"|'[^']*'|\S+)/gi, '$1: [entfernt]')
      .replace(/\b(kennwort|sicherheitsantwort)\b\s+(?!(?:vergessen|falsch|geht|kaputt)\b)\S+/gi, '$1: [entfernt]')
      .replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g, '[entfernt]')
      .replace(/\b[A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){2,6}(?:\s?[A-Z0-9]{1,4})?\b/gi, '[IBAN entfernt]')
      .replace(/\b(?:\d{4}[ -]){3}\d{4}\b/g, '[Karte entfernt]')
      .replace(/\b\d{4}[ -]\d{6}[ -]\d{5}\b/g, '[Karte entfernt]')
      .replace(/(?<!\d)(?:\+|00|0)\d[\d\s\/()-]{6,}\d(?!\d)(?!\s*(?:Coins|Diamanten)\b)/g,
        function (m) { return m.replace(/\D/g, '').length >= 7 ? '[Telefon entfernt]' : m; })
      .replace(/\b(passwort|password|passwd|pwd|token|secret|api[-_ ]?key|authorization|cookie|session|pin|code)\b\s*[:=]\s*\S+/gi, '$1: [entfernt]')
      .replace(/\bBearer\s+[A-Za-z0-9._~+\/-]+/g, 'Bearer [entfernt]')
      .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g,
        function (m) { return /\.invalid$/i.test(m) ? m : '[E-Mail entfernt]'; })
      /* app.js zweite Linie auf der Router-Form */
      .replace(/\b(passwort|password|passwd|pwd|kennwort|zugangsdaten|geheimnis|geheim|passphrase|wiederherstellungscode|recovery[\s_-]?code|private[\s_-]?key|api[\s_-]?key|sicherheitsantwort)\b\s*(?:ist|lautet|heißt|heisst|is|[:=])\s*("[^"]*"|'[^']*'|\S+)/gi, '$1=[entfernt]')
      .replace(/\b(Bearer|Basic)\s+\S+/gi, '$1 [entfernt]')
      .replace(/\b(token|secret|authorization|cookie|session[_-]?id|sessionid|session|jwt|otp|csrf|xsrf|totp)\b\s*[:=]?\s*("[^"]*"|'[^']*'|(?!\]\[)\S+)/gi, '$1=[entfernt]');
  }
  function supportEchoTextOk153(repText, sentText) {
    var norm = function (x) {
      return strVal(x).replace(/\s+/g, ' ').trim();
    };
    return norm(repText) === norm(sentText) ||
      norm(repText) === norm(supportScrubMirror153(sentText));
  }
  function loadSupport(body) {
    var seq = accSeq(body);
    /* 5857: Entwurf nur fuer das eigene Konto - ein gemeinsamer
       Schluessel zeigte den Text dem naechsten Konto auf
       demselben Geraet. Alter Gemeinschafts-Entwurf wird
       geloescht, nicht uebernommen (koennte fremd sein). */
    /* 121/7545: ohne bekanntes Konto KEIN gemeinsamer
       '?'-Entwurf - der Text des vorigen Kontos auf dem
       Geraet stand sonst im Formular des naechsten (wie
       Freunde-einladen 119/7343: ohne Konto nichts). */
    var draftKey = ownKey()
      ? 'flv-support-draft:' + ownKey() : '';
    var draft = {};
    try {
      sessionStorage.removeItem('flv-support-draft');
      sessionStorage.removeItem('flv-support-draft:?');
      if (draftKey) draft = JSON.parse(sessionStorage.getItem(
        draftKey) || '{}') || {};
    } catch (e) {}
    /* Alt-Entwurf (subject/message) uebernehmen statt loeschen. */
    /* 122/7647: Alt-Entwurf ueber maxlength ehrlich
       kuerzen, sonst Zaehler >2000 + Server-Ablehnung. */
    /* 123/7747: maxlength zaehlt UTF-16-Einheiten -
       120/2000 Emoji (Codepoints) sprengten das Feld
       und den Zaehler; am Codepoint kuerzen, bis die
       Feldlaenge ehrlich passt. */
    /* 153/12174: Server zaehlt Codepoints (120/2000),
       maxlength/Zaehler UTF-16 halbierte Emoji-Limits. */
    var cutDraft = function (txt, max) {
      return Array.from(txt).slice(0, max).join('');
    };
    var dTitle = cutDraft(strVal(draft.title) ||
      strVal(draft.subject), 120);
    var dDesc = cutDraft(strVal(draft.description) ||
      strVal(draft.message), 2000);
    /* 153/12175: Fehlerdatei nur ueber den Fehlerliste-Knopf,
       nicht als Hand-Kategorie (Admin-Filter sonst Fake). */
    var dCat = draft.category !== 'fehlerdatei' &&
      Object.prototype.hasOwnProperty.call(
        SUPPORT_CATS, draft.category) ? draft.category : 'bug';
    body.innerHTML =
      '<label class="flv-label" for="flv-support-cat">Art</label>' +
      '<select class="flv-select" id="flv-support-cat">' +
      Object.keys(SUPPORT_CATS).filter(function (k) {
        return k !== 'fehlerdatei'; /* 153/12175 */
      }).map(function (k) {
        return '<option value="' + k + '"' +
          (dCat === k ? ' selected' : '') + '>' +
          SUPPORT_CATS[k] + '</option>';
      }).join('') + '</select>' +
      '<label class="flv-label" for="flv-support-title">' +
      'Kurzer Titel (max. 120 Zeichen)</label>' +
      '<input class="flv-input" id="flv-support-title" ' +
      'placeholder="z. B. Profilbild lädt ' +
      'nicht" value="' + esc(dTitle) + '">' +
      '<label class="flv-label" for="flv-support-desc">' +
      'Was ist passiert? (max. 2000 Zeichen)</label>' +
      '<textarea class="flv-input flv-support-text" ' +
      'id="flv-support-desc" rows="4" ' +
      'placeholder="Beschreibe den Fehler: wo, was du getan ' +
      'hast, was stattdessen passiert ist.">' +
      esc(dDesc) + '</textarea>' +
      '<p class="flv-note" id="flv-support-count" ' +
      'role="status"></p>' +
      '<div class="flv-row"><button type="button" ' +
      'class="flv-btn" id="flv-support-send">' +
      '🐞 Meldung senden</button></div>' +
      '<p class="flv-note">Status unten. Keine Passwörter/Adresse. ' +
      '🤖 = Test-Bot.</p>' +
      /* 135 Fehler-Datei: Liste sehen, Download/Teilen, an
         Admin senden (Support-Meldung). Nur bereinigte
         Fehler dieser Sitzung, keine privaten Inhalte. */
      '<h3 id="flv-err-head" tabindex="-1">🧾 Fehlerliste</h3>' +
      '<p class="flv-note">Alle Bereiche auf diesem Gerät, ' +
      'auch nach Neuladen – ohne private Inhalte. Nichts ' +
      'wird automatisch gesendet.</p><div id="flv-err-list"></div>' +
      '<div class="flv-row">' +
      '<button type="button" class="flv-btn alt" ' +
      'id="flv-err-download">⬇️ Download</button>' +
      '<button type="button" class="flv-btn alt" ' +
      'id="flv-err-copy">📋 Kopieren</button>' +
      '<button type="button" class="flv-btn alt" ' +
      'id="flv-err-share">↗️ Teilen</button>' +
      '<button type="button" class="flv-btn" ' +
      'id="flv-err-admin">An Admin senden</button>' +
      '<button type="button" class="flv-btn alt" ' +
      'id="flv-err-clear">Leeren</button></div>' +
      '<p class="flv-note" id="flv-err-status" ' +
      'role="status" aria-live="polite"></p>' +
      '<h3>Deine Meldungen</h3><div id="flv-support-list">' +
      '<p class="flv-note">Lädt …</p></div>';
    var cat = body.querySelector('#flv-support-cat');
    var title = body.querySelector('#flv-support-title');
    var desc = body.querySelector('#flv-support-desc');
    var send = body.querySelector('#flv-support-send');
    var count = body.querySelector('#flv-support-count');
    var saveDraft = function () {
      count.textContent = Array.from(desc.value).length +
        '/2000 Zeichen'; /* 153/12174 Codepoints wie Server */
      if (!draftKey) return; /* 121/7545 */
      try { sessionStorage.setItem(draftKey,
        JSON.stringify({ category: cat.value,
          title: title.value, description: desc.value })); }
      catch (e) {}
    };
    [cat, title, desc].forEach(function (el) {
      el.addEventListener('input', saveDraft);
      el.addEventListener('change', saveDraft);
    });
    saveDraft();
    /* 135 + 138/9216-9219 Fehler-Datei-UI: Liste = Sitzung +
       globale Fehlerdatei, neueste zuerst, live aktualisiert
       solange offen; Download/Teilen/Kopieren ehrlich mit
       Abbruch-/Fehler-Rueckmeldung statt stillem Schlucken. */
    var errListEl = body.querySelector('#flv-err-list');
    var errStatus = body.querySelector('#flv-err-status');
    var errSig = '';
    var errSending = false; /* 138/9219 */
    var renderErrList = function () {
      if (!errListEl || !errListEl.isConnected) return;
      var all = flvErrAll();
      var sig = all.map(function (e) {
        return e.at + ':' + e.count + ':' + e.msg;
      }).join('|'); /* 139/9356 */
      if (sig === errSig) return;
      errSig = sig;
      errListEl.innerHTML = all.length
        ? '<p class="flv-note"><b>' + all.length +
          ' gespeicherte Fehler</b> (neueste zuerst' +
          (all.length > 50 ? ', Anzeige: neueste 50' : '') +
          ')</p>' + all.slice(0, 50).map(function (e) {
            return '<p class="flv-note">' +
              esc(new Date(e.at).toLocaleString('de-DE')) +
              ' · <b>' + esc(e.area) + ' · ' + esc(e.kind) +
              '</b>: ' + esc(e.msg) +
              (e.count > 1 ? ' (' + e.count + '×)' : '') + '</p>';
          }).join('')
        : '<p class="flv-note">Keine Fehler gespeichert.</p>';
      ['#flv-err-download', '#flv-err-share', '#flv-err-copy',
       '#flv-err-admin', '#flv-err-clear'].forEach(function (sel) {
        var b = body.querySelector(sel);
        if (b) b.disabled = !all.length ||
          (errSending && sel === '#flv-err-admin');
      });
    };
    renderErrList();
    var errTimer = setInterval(function () {
      if (!errListEl || !errListEl.isConnected) {
        clearInterval(errTimer); return;
      }
      renderErrList();
    }, 5000);
    var errDone = function (m) {
      if (errStatus) errStatus.textContent = m;
    };
    var errCopy = function () {
      var text = flvErrText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).then(
          function () {
            errDone('✅ Fehlerliste kopiert – jetzt einfügen/teilen.');
            return true;
          }, function () { return false; });
      }
      return Promise.resolve(false);
    };
    var errDownload = function () {
      try {
        var blob = new Blob([flvErrText()],
          { type: 'text/plain;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'flivanto-fehlerliste-' +
          new Date().toISOString().slice(0, 10) + '.txt';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        errDone('✅ Fehlerliste heruntergeladen.');
      } catch (e) {
        errCopy().then(function (ok) {
          errDone(ok
            ? '⚠️ Download ging nicht – Fehlerliste stattdessen kopiert.'
            : '⚠️ Download und Kopieren gingen nicht – bitte Teilen versuchen.');
        });
      }
    };
    var errDlBtn = body.querySelector('#flv-err-download');
    if (errDlBtn) errDlBtn.addEventListener('click', errDownload);
    var errCopyBtn = body.querySelector('#flv-err-copy');
    if (errCopyBtn) errCopyBtn.addEventListener('click', function () {
      errCopy().then(function (ok) {
        if (!ok) errDownload();
      });
    });
    var errShareBtn = body.querySelector('#flv-err-share');
    if (errShareBtn) errShareBtn.addEventListener('click', function () {
      var text = flvErrText();
      var shareFail = function (e) {
        if (e && e.name === 'AbortError') {
          errDone('Teilen abgebrochen – nichts wurde geteilt.');
          return;
        }
        errCopy().then(function (ok) {
          if (ok) return;
          errDone('⚠️ Teilen ging nicht – Download wird versucht.');
          errDownload();
        });
      };
      try {
        var file = null;
        try { file = new File([text],
          'flivanto-fehlerliste.txt',
          { type: 'text/plain' }); } catch (e) {}
        if (file && navigator.canShare &&
            navigator.canShare({ files: [file] })) {
          navigator.share({ title: 'Flivanto Fehlerliste',
            files: [file] }).then(function () {
            errDone('✅ Fehlerliste geteilt.');
          }, shareFail);
          return;
        }
        if (navigator.share) {
          navigator.share({ title: 'Flivanto Fehlerliste',
            text: text }).then(function () {
            errDone('✅ Fehlerliste geteilt.');
          }, shareFail);
          return;
        }
      } catch (e) { shareFail(e); return; }
      errCopy().then(function (ok) { if (!ok) errDownload(); });
    });
    var errClearBtn = body.querySelector('#flv-err-clear');
    if (errClearBtn) errClearBtn.addEventListener('click', function () {
      flvErrClear(); /* Sitzung + globale Datei, sonst kommen
                        die Eintraege sofort wieder (138/9219) */
      errSig = ''; renderErrList();
      errDone('Fehlerliste geleert (dieses Gerät).');
    });
    var errAdminBtn = body.querySelector('#flv-err-admin');
    if (errAdminBtn) errAdminBtn.addEventListener('click', function () {
      if (!flvErrAll().length)
        return toast('Keine Fehler in der Liste.');
      if (!ownKey() || ownKey() !== supportOwner)
        return toast('Konto gewechselt – bitte Support neu laden. ' +
          'Es wurde nichts gesendet.');
      errSending = true; errAdminBtn.disabled = true;
      /* 153/12178: Pending-Key je Text+Konto, Retry nach
         verlorener Antwort dupliziert nicht. */
      var errDesc153 = flvErrText(1900);
      var errHash153 = 5381;
      for (var ei153 = 0; ei153 < errDesc153.length; ei153++) {
        errHash153 = ((errHash153 * 33) ^
          errDesc153.charCodeAt(ei153)) | 0;
      }
      var errPend153 = 'flv-errlog-pending:' + supportOwner +
        ':' + (errHash153 >>> 0).toString(16);
      var errIdem153 = '';
      try { errIdem153 = sessionStorage.getItem(errPend153) || ''; }
      catch (e) {}
      if (!errIdem153) {
        errIdem153 = idemKey('errlog138');
        try { sessionStorage.setItem(errPend153, errIdem153); }
        catch (e) {}
      }
      var payload = { category: 'fehlerdatei', /* 143 Admin-Filter */
        title: 'Fehlerliste (App)',
        description: errDesc153,
        platform: supportPlatform(),
        idempotency_key: errIdem153 };
      var ver2 = supportAppVersion();
      if (ver2) payload.app_version = ver2;
      api('/support/bug-reports', { method: 'POST', body: payload })
        .then(function (r) {
          var rep2 = supportNorm(wrapField(r, 'bug_report') ||
            wrapField(r, 'report') || wrapField(r, 'ticket'));
          if (!echoOk(r) || !rep2 || !validId(rep2.id) ||
              strVal(rep2.title).trim() !== payload.title)
            throw new Error('Server hat die Fehlerliste nicht ' +
              'bestätigt – bitte erneut versuchen.');
          try { sessionStorage.removeItem(errPend153); }
          catch (e) {} /* 153/12178 */
          errDone('✅ Fehlerliste an Admin gesendet (Meldung #' +
            intVal(rep2.id) + '). Die Liste bleibt auf deinem ' +
            'Gerät, bis du sie leerst.');
          toast('✅ Fehlerliste gesendet.');
          renderList();
        }).catch(function (e) {
          errDone('⚠️ ' + e.message +
            ' Nichts wurde gesendet – Download/Teilen geht weiter.');
        }).then(function () {
          errSending = false; errSig = ''; renderErrList();
        });
    });
    var listSeq = 0; /* 104/5848: alte Liste ueberschreibt neue nie */
    var supportOwner = ownKey(); /* 114/6856 */
    var supportFails = 0, supportNextAt = 0; /* 116/7056 */
    /* 153/12171: eigene Liste hatte Cursor im Backend, aber
       keinen 'Aeltere laden'-Knopf (>100 unerreichbar) und
       Auto-Live haette geladene aeltere Seiten verworfen.
       Jetzt mergen (Status frisch, aeltere bleiben). */
    var ownReports153 = [], ownCursor153 = null;
    var ownLoaded153 = false;
    var renderList = function (quiet, append153) {
      var list = body.querySelector('#flv-support-list');
      if (!list) return;
      var mySeq = ++listSeq;
      var url153 = '/support/bug-reports' + (append153 &&
        ownCursor153 ? '?before_id=' + ownCursor153 : '');
      apiRetry(url153, 2).then(function (r) {
        if (accStale(body, seq) || mySeq !== listSeq) return;
        var reports = supportList(r);
        if (!reports) {
          throw new Error(
            'Meldungen konnten nicht geladen werden.');
        }
        var byId153 = Object.create(null);
        ownReports153.forEach(function (t) {
          if (validId(t.id)) byId153[intVal(t.id)] = t;
        });
        reports.forEach(function (t) {
          if (validId(t.id) && byId153[intVal(t.id)]) {
            ownReports153[ownReports153.indexOf(
              byId153[intVal(t.id)])] = t;
          } else if (validId(t.id)) {
            byId153[intVal(t.id)] = t; ownReports153.push(t);
          } else if (!append153 && !ownLoaded153) {
            ownReports153.push(t);
          }
        });
        ownReports153.sort(function (a, b) {
          return (validId(b.id) ? intVal(b.id) : 0) -
            (validId(a.id) ? intVal(a.id) : 0);
        });
        if (append153 || !ownLoaded153) {
          var next153 = intVal(wrapField(r, 'next_before_id'));
          ownCursor153 = isTrunc(r) && next153 > 0
            ? next153 : null;
        }
        ownLoaded153 = true;
        var html = (ownReports153.length
          ? ownReports153.map(function (t) {
              return supportReportHtml(t, false);
            }).join('')
          : '<p class="flv-note">Noch keine Meldungen.</p>') +
          (ownCursor153
            ? '<div class="flv-row"><button type="button" ' +
              'class="flv-btn alt" data-support-older-own>' +
              'Ältere Meldungen laden</button></div>'
            : '');
        supportFails = 0; supportNextAt = 0;
        if (quiet && list.contains(document.activeElement)) return;
        if (list._flvHtml !== html) {
          list._flvHtml = html; list.innerHTML = html;
          var ob153 = list.querySelector(
            '[data-support-older-own]');
          if (ob153) ob153.addEventListener('click',
            function () {
              ob153.disabled = true;
              renderList(false, true);
            });
        }
      }).catch(function (e) {
        if (accStale(body, seq) || mySeq !== listSeq) return;
        supportFails++;
        var swait = Math.min(300000,
          45000 * Math.pow(2, supportFails));
        if (e && e.status === 429 && e.retryAfterSec) {
          swait = Math.max(swait, e.retryAfterSec * 1000 + 100);
        }
        supportNextAt = Date.now() + swait;
        if (quiet || append153) {
          if (append153) toast('Ältere Meldungen konnten ' +
            'nicht geladen werden – Liste bleibt stehen.');
          var ob2 = list.querySelector(
            '[data-support-older-own]');
          if (ob2) ob2.disabled = false;
          return;
        } /* 114/6858 + 153/12171 alter Stand bleibt */
        list.innerHTML = '<p class="flv-note">⚠️ ' +
          (e.status === 404 || e.status === 405 ||
           e.status === 501
            ? 'Support-Server noch nicht aktiv – deine ' +
              'Meldungen können gerade nicht geladen werden.'
            : esc(e.message)) + '</p>' +
          '<div class="flv-row"><button type="button" ' +
          'class="flv-btn alt" data-support-retry>' +
          'Erneut versuchen</button></div>'; /* 111/6554 */
        list._flvHtml = null; /* 116/7056 Fehler-HTML != Liste */
        var srb = list.querySelector('[data-support-retry]');
        if (srb) bindRetryBackoff(srb, e, renderList);
      });
    };
    renderList();
    /* 114/6856+6858: Status quasi live, sanft - alle 45 s
       still neu laden, nur wenn Support offen+sichbar ist,
       niemand tippt/sendet; ersetzt wird nur bei Aenderung. */
    var supportTimer = setInterval(function () {
      var acc = body.closest('details');
      if (!document.contains(body) || ownKey() !== supportOwner ||
          accStale(body, seq)) {
        clearInterval(supportTimer); return;
      }
      if (!acc || !acc.open || document.hidden ||
          (typeof navigator !== 'undefined' &&
           navigator.onLine === false) || /* 118/7255 */
          Date.now() < supportNextAt ||
          navCurrentView !== 'profile' || send.disabled ||
          document.activeElement === title ||
          document.activeElement === desc ||
          document.activeElement === cat) return;
      renderList(true);
    }, 45000);
    var supportSending = false; /* 114/6856 kein Doppel-Send */
    send.addEventListener('click', function () {
      if (supportSending) return;
      /* 133/8784: Entwurf des vorigen Kontos nie unter dem
         neuen Konto senden. */
      if (!supportOwner || ownKey() !== supportOwner) {
        return toast('Konto gewechselt – bitte Support neu laden. Es wurde nichts gesendet.');
      }
      var t = title.value.trim(), d = desc.value.trim();
      if (Array.from(t).length > 120 ||
          Array.from(d).length > 2000) {
        return toast('Titel max. 120, Beschreibung max. ' +
          '2000 Zeichen. Es wurde nichts gesendet.');
      } /* 153/12174 */
      if (Array.from(t).length < 3) {
        return toast(
          'Bitte kurzen Titel eingeben (mind. 3 Zeichen).');
      }
      if (Array.from(d).length < 5) {
        return toast('Bitte Fehler kurz beschreiben ' +
          '(mind. 5 Zeichen).');
      }
      /* 106/6059 Spam-Schutz: dieselbe Meldung nicht doppelt
         hintereinander (Doppel-Tipp/Spam) - erst nach 60 s
         oder mit geaendertem Text wieder. Nur eigener Hash
         im eigenen Konto-Schluessel, kein Text gespeichert. */
      var spamKey = ownKey() /* 121/7545 kein '?'-Konto */
        ? 'flv-support-last:' + ownKey() : '';
      var spamSig = cat.value + '|' +
        t.toLowerCase().replace(/\s+/g, ' ') + '|' +
        d.toLowerCase().replace(/\s+/g, ' '); /* 111/6556 */
      var spamHash = 0, spamHash2 = 5381;
      for (var si = 0; si < spamSig.length; si++) {
        spamHash = ((spamHash << 5) - spamHash +
          spamSig.charCodeAt(si)) | 0;
        spamHash2 = ((spamHash2 * 33) ^
          spamSig.charCodeAt(si)) | 0;
      }
      try {
        var lastSpam = spamKey ? JSON.parse(
          sessionStorage.getItem(spamKey) || 'null') : null;
        if (lastSpam && lastSpam.h === spamHash &&
            lastSpam.h2 === spamHash2 &&
            Date.now() - lastSpam.at < 60000) {
          return toast('Diese Meldung hast du gerade schon ' +
            'gesendet – sie steht unten in deiner Liste. ' +
            'Bitte nicht doppelt senden.');
        }
      } catch (e) {}
      send.disabled = true; supportSending = true;
      /* 133/8784: Idempotenz-Key nur fuer DIESEN Versuch:
         Retry nach verlorener Antwort nutzt denselben
         Pending-Key (kein Doppel), nach Erfolg wird er
         geloescht - dieselbe Meldung spaeter (nach 60 s)
         ist dann eine neue Meldung statt ewig duplicate
         mit falschem 'gesendet'. */
      var pendKey133 = 'flv-support-pending:' + supportOwner +
        ':' + (spamHash >>> 0).toString(16) + '-' +
        (spamHash2 >>> 0).toString(16);
      var idem133 = '';
      try { idem133 = sessionStorage.getItem(pendKey133) || ''; }
      catch (e) {}
      if (!idem133) {
        idem133 = idemKey('support133');
        try { sessionStorage.setItem(pendKey133, idem133); }
        catch (e) {}
      }
      var payload = { category: cat.value, title: t,
        description: d, platform: supportPlatform(),
        idempotency_key: idem133 };
      var ver = supportAppVersion();
      if (ver) payload.app_version = ver;
      api('/support/bug-reports', { method: 'POST',
        body: payload }).then(function (r) {
        var rep = supportNorm(wrapField(r, 'bug_report') ||
          wrapField(r, 'report') || wrapField(r, 'ticket')); /* 5856 + 109/6357 */
        /* 106/6055: Echo muss MEINE Meldung sein - Art, Titel,
           Text und (falls angegeben) eigenes Konto muessen
           stimmen, eine fremde/alte Meldung ist kein Erfolg
           und loescht den Entwurf nicht. */
        /* 145/KI7: Server normalisiert Fehlerdatei (Titel/
           Kopf) auf fehlerdatei und scrubbt Titel/Text -
           Echo darf das nicht als fremd/fehlgeschlagen
           werten (Meldung stand sonst in DB, UI sagte nein
           und Retry duplizierte die Verwirrung). Konto-ID
           prueft weiter unten. */
        var fehlerEcho145 =
          supportCatKey(rep && rep.category) === 'fehlerdatei' &&
          (payload.category === 'fehlerdatei' ||
           /^(?:flivanto\s+)?fehler(?:datei|liste)\b/i.test(t) ||
           /^flivanto\s+fehlerdatei\b/i.test(d));
        if (!echoOk(r) || !rep || !validId(rep.id) ||
            (!fehlerEcho145 &&
             supportCatKey(rep.category) !== payload.category) ||
            (!fehlerEcho145 &&
             !supportEchoTextOk153(rep.title, t)) ||
            (!fehlerEcho145 &&
             !supportEchoTextOk153(rep.description, d)) || /*153/12173*/
            (strVal(rep.username).trim() &&
             strVal(rep.username).trim().toLowerCase() !==
               ownKey())) { /* 111/6554: fehlend != fremd */
          throw new Error('Server hat die Meldung nicht ' +
            'bestätigt – dein Text bleibt stehen.');
        }
        try {
          sessionStorage.removeItem(pendKey133); /* 133/8784 */
          if (draftKey) sessionStorage.removeItem(draftKey);
          if (spamKey) sessionStorage.setItem(spamKey,
            JSON.stringify(
              { h: spamHash, h2: spamHash2, at: Date.now() }));
        } catch (e) {}
        /* 5857: saveDraft() wuerde den geloeschten Entwurf
           leer wieder anlegen - nur Zaehler aktualisieren. */
        title.value = ''; desc.value = '';
        count.textContent = '0/2000 Zeichen';
        supportSending = false;
        if (accStale(body, seq) || ownKey() !== supportOwner) {
          return; /* 114/6856: Konto gewechselt, kein Fake-Toast */
        }
        toast('✅ Meldung #' + intVal(rep.id) +
          ' gesendet – Status: ' +
          supportStatus(rep.status) + '.');
        send.disabled = false;
        renderList();
      }).catch(function (e) {
        supportSending = false;
        if (accStale(body, seq) || ownKey() !== supportOwner) return;
        send.disabled = false; saveDraft();
        toast(e.status === 404 || e.status === 405 ||
          e.status === 501
          ? '⚠️ Support-Server noch nicht aktiv – nichts ' +
            'wurde gesendet, dein Text bleibt stehen.'
          : e.message);
      });
    });
  }
  function loadAdminSupport(body) {
    if (!canAdmin(state.me)) return;
    var seq = accSeq(body);
    body.innerHTML =
      /* 133 Zusatz: 50 Test-Dating-Profile nur Hauptadmin/
         Beta, normale nie, klar TEST, keine echten Fotos,
         loeschbar/Support. Backend-Seed/Loeschen dafuer
         existiert noch nicht (nur /admin/test-bots/seed) -
         ehrlich offen statt totem Knopf, siehe Audit. */
      '<h3>🧪 Test-Dating (nur Haupt-Admin)</h3>' +
      '<p class="flv-note">🤖 50 TEST-Profile, keine echten ' +
      'Fotos. Normale Nutzer sehen sie nie.</p>' +
      '<div class="flv-row">' +
      '<button type="button" class="flv-btn" ' +
      'id="flv-datingtest-seed">50 TEST-Profile anlegen</button>' +
      '<button type="button" class="flv-btn" ' +
      'id="flv-datingtest-delete">TEST-Profile löschen</button>' +
      '</div><div id="flv-datingtest-result"></div>' +
      '<h3>🤖 Test-Bots</h3>' +
      '<p class="flv-note">🤖 Test-Konten, klar erkennbar. ' +
      'Jeder schreibt eine Support-Meldung.</p>' +
      '<label class="flv-label" for="flv-testbot-count">' +
      'Anzahl Test-Bots (1–50)</label>' + /* 5856: Backend 104 max 50 */
      '<div class="flv-row">' +
      '<select class="flv-select" id="flv-testbot-count">' +
      [1, 2, 3, 5, 10, 15, 20, 25, 30, 40, 50].map(function (n) {
        return '<option value="' + n + '"' +
          (n === 50 ? ' selected' : '') + '>' + n + '</option>';
      }).join('') + '</select>' +
      '<button type="button" class="flv-btn" ' +
      'id="flv-testbot-seed">🤖 Test-Bots anlegen + ' +
      'Meldung schreiben</button></div>' +
      '<div id="flv-testbot-result"></div>' +
      '<h3>🛟 Support &amp; Bug-Reports</h3>' +
      '<label class="flv-label" ' +
      'for="flv-admin-support-filter">Status-Filter</label>' +
      '<select class="flv-select" ' +
      'id="flv-admin-support-filter">' +
      '<option value="">Alle</option>' +
      Object.keys(SUPPORT_STATUS).map(function (s) {
        return '<option value="' + s + '">' +
          SUPPORT_STATUS[s] + '</option>';
      }).join('') + '</select>' +
      /* 153/12172: Kategorie-Filter + ehrliche Zaehler
         (Backend konnte es, UI zeigte es nie). */
      '<label class="flv-label" ' +
      'for="flv-admin-support-catfilter">Art-Filter</label>' +
      '<select class="flv-select" ' +
      'id="flv-admin-support-catfilter">' +
      '<option value="">Alle Arten</option>' +
      Object.keys(SUPPORT_CATS).map(function (k) {
        return '<option value="' + k + '">' +
          SUPPORT_CATS[k] + '</option>';
      }).join('') + '</select>' +
      '<p class="flv-note" id="flv-admin-support-counts" ' +
      'role="status"></p>' +
      '<div id="flv-admin-support-list">' +
      '<p class="flv-note">Lädt …</p></div>';
    /* 133 Integrator: TEST-Dating Swipe/Match/Chat/Call */
    var dtBox = body.querySelector('#flv-datingtest-result');
    var dtLoad = function () {
      if (!canAdmin(state.me) || !dtBox) return;
      apiRetry('/admin/dating-test/profiles?only_unswiped=1', 1)
      .then(function (r) {
        if (accStale(body, seq) || !canAdmin(state.me)) return;
        var list = (r && r.profiles) || [];
        if (!list.length) {
          dtBox.innerHTML = '<p class="flv-note">Keine ' +
            'TEST-Profile offen. Anlegen oder Undo.</p>' +
            '<button type="button" class="flv-btn" ' +
            'id="flv-dt-undo">↩️ Undo</button>';
        } else {
          var pr = list[0];
          dtBox.innerHTML =
            '<p><strong>' + esc(pr.display_name || '🤖 TEST') +
            '</strong>, ' + esc(pr.age) + ' · ' +
            esc(pr.city || 'Test-Stadt') +
            (datingCardDistance(pr) ? ' · ' +
              esc(datingCardDistance(pr)) : '') + '</p>' + /*144 nur grob*/
            '<p class="flv-note">' + esc(pr.bio || '') + '</p>' +
            '<div class="flv-row">' +
            '<button type="button" class="flv-btn" data-dt="left">✕ Nein</button>' +
            '<button type="button" class="flv-btn" data-dt="up">⭐ Super</button>' +
            '<button type="button" class="flv-btn" data-dt="right">❤️ Ja</button>' +
            '<button type="button" class="flv-btn" id="flv-dt-undo">↩️</button></div>' +
            '<div id="flv-dt-match"></div>';
          dtBox.querySelectorAll('[data-dt]').forEach(
            function (b) {
              b.addEventListener('click', function () {
                api('/admin/dating-test/swipe', { method: 'POST',
                  body: { profile_id: pr.id,
                    direction: b.getAttribute('data-dt') } })
                .then(function (res) {
                  if (res && res.matched && res.match_id) {
                    dtMatch(res.match_id);
                  } else dtLoad();
                }).catch(function (e) {
                  toast(e.message || '⚠️ Geht gerade nicht.');
                });
              });
            });
        }
        var ub = dtBox.querySelector('#flv-dt-undo');
        if (ub) ub.addEventListener('click', function () {
          api('/admin/dating-test/undo', { method: 'POST',
            body: {} }).then(dtLoad).catch(function (e) {
            toast(e.message || 'Nichts rückgängig.');
          });
        });
      }).catch(function () { /* noch nicht geseedet */ });
    };
    var dtMatch = function (matchId) {
      var box = dtBox.querySelector('#flv-dt-match') || dtBox;
      box.innerHTML = '<p>🤖 TEST Match!</p>' +
        '<div class="flv-row">' +
        '<input class="flv-input" id="flv-dt-text" ' +
        'placeholder="Nachricht schreiben">' +
        '<button type="button" class="flv-btn" ' +
        'id="flv-dt-send">Senden</button>' +
        '<button type="button" class="flv-btn" ' +
        'id="flv-dt-call">📞 Test-Call</button>' +
        '<button type="button" class="flv-btn" ' +
        'id="flv-dt-next">Weiter</button></div>' +
        '<div id="flv-dt-chat"></div>';
      box.querySelector('#flv-dt-next')
        .addEventListener('click', dtLoad);
      box.querySelector('#flv-dt-send')
        .addEventListener('click', function () {
          var t = box.querySelector('#flv-dt-text').value.trim();
          if (!t) return;
          api('/admin/dating-test/matches/' + matchId + '/chat',
            { method: 'POST', body: { text: t } })
          .then(function () {
            box.querySelector('#flv-dt-chat').textContent =
              'Du: ' + t + ' · 🤖 TEST Antwort erhalten.';
          }).catch(function (e) { toast(e.message); });
        });
      box.querySelector('#flv-dt-call')
        .addEventListener('click', function () {
          api('/admin/dating-test/matches/' + matchId +
            '/call/signal', { method: 'POST', body: {
              kind: 'ring', call_id: 'test' + Date.now(),
              media: 'audio' } })
          .then(function () {
            toast('📞 🤖 TEST nimmt an (simuliert).');
          }).catch(function (e) { toast(e.message); });
        });
    };
    dtLoad();
    /* 133 Integrator: Test-Dating Seed/Loeschen verdrahtet */
    ['seed','delete'].forEach(function (act) {
      var btn = body.querySelector('#flv-datingtest-' + act);
      if (!btn) return;
      btn.addEventListener('click', function () {
        if (!canAdmin(state.me)) return;
        if (act === 'delete' && !confirm(
          'Alle TEST-Dating-Profile löschen?')) return;
        btn.disabled = true;
        api('/admin/dating-test/' + act, { method: 'POST',
          body: {} }).then(function (r) {
          if (accStale(body, seq) || !canAdmin(state.me)) return;
          var n = r && (r.count != null ? r.count :
            (r.profiles && r.profiles.length));
          body.querySelector('#flv-datingtest-result')
            .textContent = act === 'seed'
              ? '✅ ' + (n != null ? n : 50) +
                ' TEST-Profile bereit.'
              : '✅ TEST-Profile gelöscht.';
          btn.disabled = false;
          if (act === 'seed') dtLoad();
        }).catch(function (e) {
          if (accStale(body, seq)) return;
          btn.disabled = false;
          toast(e && e.message ? e.message :
            '⚠️ Geht gerade nicht.');
        });
      });
    });
    var filter = body.querySelector(
      '#flv-admin-support-filter');
    var catFilter153 = body.querySelector(
      '#flv-admin-support-catfilter'); /* 153/12172 */
    var listSeq = 0; /* 104/5848: Filter-Race */
    /* 120/7464: Cursor-Pagination - Admin erreicht auch
       Meldungen jenseits der neuesten 200 (50 Bot-Meldungen
       + Spam verdraengten sonst echte Meldungen). */
    var adminReports = [], adminCursor = null;
    var adminFocusSel = ''; /* 122/7647 Fokus nach Aktion */
    /* 153/12176: Zeichnen getrennt vom Laden - Statuswechsel
       aktualisiert die Meldung an Ort und Stelle, geladene
       aeltere Seiten/Cursor bleiben (vorher renderList()
       warf alles auf Seite 1 zurueck). */
    var paintAdmin153 = function () {
      var list = body.querySelector(
        '#flv-admin-support-list');
      if (!list) return;
      list.innerHTML = (adminReports.length
        ? adminReports.map(function (t) {
            return supportReportHtml(t, true);
          }).join('')
        : '<p class="flv-note">Keine Support-/Bug-' +
          'Meldungen. 👍</p>') +
        (adminCursor
          ? '<div class="flv-row"><button type="button" ' +
            'class="flv-btn alt" data-support-older>' +
            'Ältere Meldungen laden</button></div>'
          : '');
      if (adminFocusSel) {
        var af = list.querySelector(adminFocusSel) || filter;
        adminFocusSel = '';
        if (af && !af.disabled) {
          af.focus({ preventScroll: true });
        }
      }
      var olderBtn = list.querySelector(
        '[data-support-older]');
      if (olderBtn) olderBtn.addEventListener('click',
        function () {
          olderBtn.disabled = true;
          adminFocusSel = '[data-support-older]';
          renderList(true);
        });
      list.querySelectorAll('[data-support-status-btn]')
      .forEach(function (b) {
        b.addEventListener('click', function () {
          if (!canAdmin(state.me)) return;
          b.disabled = true;
          var id = Number(b.getAttribute(
            'data-support-status-btn'));
          var want = b.getAttribute('data-status');
          api('/admin/support/bug-reports/' + id +
            '/status', { method: 'POST',
            body: { status: want } })
          .then(function (r2) {
            var stEcho = wrapField(r2, 'status') !== undefined
              ? wrapField(r2, 'status') : wrapField(r2, 'state');
            var repEcho = supportNorm(wrapField(r2, 'bug_report') ||
              wrapField(r2, 'report') || wrapField(r2, 'ticket'));
            var idEcho = wrapField(r2, 'id') !== undefined
              ? wrapField(r2, 'id')
              : repEcho && repEcho.id;
            if (!echoOk(r2) ||
                supportStatusKey(stEcho) !== want ||
                (idEcho !== undefined && idEcho !== null &&
                 intVal(idEcho) !== id) ||
                (repEcho && repEcho.status &&
                 supportStatusKey(repEcho.status) !== want)) {
              throw new Error(
                'Server hat das nicht bestätigt.');
            }
            toast('Meldung #' + id + ': ' +
              supportStatus(want) + '.');
            adminReports.forEach(function (t) {
              if (validId(t.id) && intVal(t.id) === id) {
                t.status = want;
              }
            });
            if (filter.value && filter.value !== want) {
              adminReports = adminReports.filter(
                function (t) {
                  return !(validId(t.id) &&
                    intVal(t.id) === id);
                });
            }
            adminFocusSel = '[data-support-status-btn="' +
              id + '"]';
            paintAdmin153(); /* 153/12176 Seiten bleiben */
          }).catch(function (e) {
            b.disabled = false; toast(e.message);
          });
        });
      });
    };
    var renderList = function (appendArg) {
      var append = appendArg === true; /* 120: Event != append */
      var list = body.querySelector(
        '#flv-admin-support-list');
      if (!list || !canAdmin(state.me)) return;
      if (!append) { adminReports = []; adminCursor = null; }
      var mySeq = ++listSeq;
      var st = filter.value;
      var qs = [];
      if (st) qs.push('status=' + encodeURIComponent(st));
      if (catFilter153 && catFilter153.value) {
        qs.push('category=' +
          encodeURIComponent(catFilter153.value));
      } /* 153/12172 */
      if (append && adminCursor)
        qs.push('before_id=' + adminCursor);
      apiRetry('/admin/support/bug-reports' +
        (qs.length ? '?' + qs.join('&') : ''), 2)
      .then(function (r) {
        if (accStale(body, seq) || mySeq !== listSeq ||
            !canAdmin(state.me)) return;
        var reports = supportList(r);
        if (!reports) { /* 105/5958 + 107/6158 */
          throw new Error('Support-Meldungen konnten ' +
            'nicht geladen werden.');
        }
        /* 153/12179: Meldungen ohne gueltige ID kollidierten
           auf seen[null] und verschwanden still. */
        var seen = Object.create(null); /* 122/7647 */
        adminReports.forEach(function (t) {
          if (validId(t.id)) seen[intVal(t.id)] = 1;
        });
        reports.forEach(function (t) {
          if (!validId(t.id) || !seen[intVal(t.id)]) {
            if (validId(t.id)) seen[intVal(t.id)] = 1;
            adminReports.push(t);
          }
        });
        var nextCur = intVal(wrapField(r, 'next_before_id'));
        adminCursor = isTrunc(r) && nextCur > 0 ? nextCur : null;
        /* 153/12172: Zaehler gesamt + davon 🤖 Test-Bots,
           nur echte Zahlen vom Server, sonst nichts zeigen. */
        var countsEl153 = body.querySelector(
          '#flv-admin-support-counts');
        var sc153 = wrapField(r, 'status_counts');
        var sb153 = wrapField(r, 'status_counts_test_bots');
        if (countsEl153 && sc153 &&
            typeof sc153 === 'object') {
          var num153 = function (o, k) {
            var n = o && o[k];
            return Number.isSafeInteger(n) && n >= 0 ? n : null;
          };
          var parts153 = Object.keys(SUPPORT_STATUS)
            .map(function (k) {
              var n = num153(sc153, k);
              if (n === null) return '';
              var bn = num153(sb153, k);
              return SUPPORT_STATUS[k] + ': ' + n +
                (bn ? ' (davon 🤖 ' + bn + ')' : '');
            }).filter(Boolean);
          countsEl153.textContent = parts153.length
            ? 'Meldungen gesamt: ' + parts153.join(' · ')
            : '';
        }
        paintAdmin153();
      }).catch(function (e) {
        if (!accStale(body, seq) && mySeq === listSeq) {
          /* 121/7545: 'Aeltere laden' fehlgeschlagen wischt
             die schon geladene Liste nicht weg (Flackern/
             Verlust) - Bestand bleibt, Knopf wieder frei. */
          if (append && adminReports.length) {
            var ob = list.querySelector('[data-support-older]');
            if (ob) ob.disabled = false;
            toast('Ältere Meldungen konnten nicht geladen ' +
              'werden – Liste bleibt stehen.');
            return;
          }
          list.innerHTML = '<p class="flv-note">⚠️ ' +
            esc(e.message) + '</p><div class="flv-row">' +
            '<button type="button" class="flv-btn alt" ' +
            'data-support-retry>Erneut versuchen</button></div>';
          var srb2 = list.querySelector('[data-support-retry]');
          if (srb2) bindRetryBackoff(srb2, e, renderList);
        } /* 111/6554 */
      });
    };
    filter.addEventListener('change', renderList);
    if (catFilter153) {
      catFilter153.addEventListener('change', renderList);
    } /* 153/12172 */
    var seedBtn = body.querySelector('#flv-testbot-seed');
    seedBtn.addEventListener('click', function () {
      if (!canAdmin(state.me)) return;
      var count = Number(body.querySelector(
        '#flv-testbot-count').value);
      if (!Number.isSafeInteger(count) || count < 1 ||
          count > 50) {
        return toast('Bitte 1 bis 50 Test-Bots wählen.');
      }
      if (!confirm(count + ' Test-Bot(s) anlegen/' +
          'aktualisieren? Jeder schreibt seine Meldung in ' +
          'die Support-Liste. Bestehende Bots bekommen neue ' +
          'Zufallspasswörter (nur einmal gezeigt) und werden ' +
          'überall abgemeldet.')) return; /* 120/7467 */
      seedBtn.disabled = true;
      body.querySelector('#flv-testbot-result').innerHTML = ''; /* 106/6056 */
      api('/admin/test-bots/seed', { method: 'POST',
        body: { count: count } }).then(function (r) {
        if (accStale(body, seq) || !canAdmin(state.me)) return;
        var bots = arrOf(wrapList(r, 'test_bots')); /* 5856 */
        if (!echoOk(r) || bots.length !== count ||
            bots.some(function (b) {
              return !isTestBotUser(b) || /* 129/8343 Legacy-Seed-Echo */
                !strVal(b.username) || !strVal(b.email) ||
                !strVal(b.password) || /* 104/5846 kein leerer Erfolg */
                !validId(b.bug_report_id);
            }) ||
            new Set(bots.map(function (b) {
              return strVal(b.username).toLowerCase();
            })).size !== bots.length ||
            new Set(bots.map(function (b) {
              return String(intVal(b.bug_report_id));
            })).size !== bots.length) {
          throw new Error('Server hat die Test-Bots nicht ' +
            'vollständig bestätigt.');
        }
        /* Zugangsdaten nur hier im Admin-Bereich zeigen,
           nirgends speichern/loggen. 106/6056: sofort wieder
           ausblendbar, damit Passwoerter nicht im DOM stehen
           bleiben, wenn das Handy weitergegeben wird. */
        var resultEl = body.querySelector('#flv-testbot-result');
        resultEl.innerHTML =
          '<p class="flv-note">✅ Test-Bots bereit – ihre ' +
          'Meldungen stehen unten in der Liste. ' +
          'Zugangsdaten nur für dich, nicht weitergeben:</p>' +
          '<div class="flv-row"><button type="button" ' +
          'class="flv-btn sm alt" id="flv-testbot-hide">' +
          '🙈 Zugangsdaten ausblenden</button></div>' +
          bots.map(function (b) {
            return '<div class="flv-support-ticket bot">' +
              '<div class="flv-kv"><span><b>' +
              esc(strVal(b.display_name) ||
                ('🤖 Test-Bot @' + b.username)) + '</b>' +
              testBotBadge(b) + ' · @' + esc(b.username) +
              '</span><b>Meldung #' +
              intVal(b.bug_report_id) + '</b></div>' +
              '<p class="flv-support-desc">E-Mail: <code>' +
              esc(strVal(b.email)) + '</code> (ausgedacht, ' +
              'bestätigt)<br>Passwort: <code>' +
              esc(strVal(b.password)) + '</code></p></div>';
          }).join('');
        var hideBtn = resultEl.querySelector('#flv-testbot-hide');
        if (hideBtn) hideBtn.addEventListener('click', function () {
          resultEl.innerHTML = '<p class="flv-note">🙈 ' +
            'Zugangsdaten ausgeblendet.</p>'; /* 106/6056 */
        });
        toast('🤖 ' + count + ' Test-Bot(s) bereit, ' +
          'Meldungen stehen in der Support-Liste.');
        seedBtn.disabled = false;
        filter.value = '';
        renderList();
      }).catch(function (e) {
        seedBtn.disabled = false; toast(e.message);
      });
    });
    renderList();
  }
  function loadSessions(body) {
    var seq = accSeq(body);
    apiRetry('/me/sessions', 2).then(function (r) { /* 105/5957 */
      if (accStale(body, seq)) return;
      if (!readOk(r) || !wrapList(r, 'sessions')) throw new Error('Geräte konnten nicht geladen werden.'); /* 105/5957 */
      var seenSess = {}, seenCurrent132 = false;
      /* 132/8687: ohne gueltige ID keine zaehl-/abmeld-
         bare Sitzung (vorher Dubletten ohne ID mitgezaehlt);
         genau ein 'Dieses Geraet', Legacy-'true'/'1' zaehlt. */
      var sessions = arrOf(wrapList(r, 'sessions')).filter(function (x) {
        if (!validId(x.id)) return false;
        var k = String(intVal(x.id));
        if (seenSess[k]) return false;
        seenSess[k] = true; return true;
      }).map(function (x) {
        var cur132 = (x.current === true || x.current === 1 ||
          x.current === 'true' || x.current === '1') &&
          !seenCurrent132;
        if (cur132) seenCurrent132 = true;
        return Object.assign({}, x, { current: cur132 });
      });
      var others = sessions.filter(function (s) { return !flagTrue(s.current) && validId(s.id); });
      body.innerHTML = '<p class="flv-note">' + sessions.length +
        ' aktive Sitzung(en)' + (isTrunc(r) ? ' (nur 100 gezeigt)' : '') + '.</p>' +
        (others.length ? '<div class="flv-row"><button type="button" ' +
          'class="flv-btn alt" id="flv-sessions-revoke-others">' +
          'Alle anderen Geräte abmelden (' + others.length + ')</button></div>' : '') +
        (sessions.length ? sessions.map(function (s) {
        return '<div class="flv-person"><div class="who"><b>' +
          (flagTrue(s.current) ? '📱 Dieses Gerät (du)' : '📱 Gerät') + '</b><span>' +
          esc((strVal(s.user_agent) || strVal(s.device) || 'Gerät ohne Kennung').slice(0, 80)) +
          (s.created_at ? '<br>Angemeldet: ' + esc(fmtDate(s.created_at)) : '') +
          (s.last_seen_at ? '<br>Zuletzt aktiv: ' + esc(fmtDate(s.last_seen_at)) : '') +
          (s.expires_at ? '<br>Läuft ab: ' + esc(fmtDate(s.expires_at)) : '') +
          '</span></div>' +
          '<button class="flv-btn sm alt" data-revoke-session="' + (validId(s.id) ? intVal(s.id) : '') + '"' +
          (validId(s.id) ? '' : ' disabled') +
          ' data-current="' + (flagTrue(s.current) ? '1' : '') + '">Abmelden</button></div>';
      }).join('') : '<p class="flv-note">Keine Sitzungen gefunden.</p>') +
        (isTrunc(r)
          ? '<p class="flv-note">Es werden nur 100 Sitzungen gezeigt (dieses Gerät steht oben).</p>' : '') +
        '<p class="flv-note">Anmeldung auf mehreren Geräten ist erlaubt.</p>';
      var roBtn = body.querySelector('#flv-sessions-revoke-others');
      if (roBtn) roBtn.addEventListener('click', function () {
        if (!confirm('Alle anderen Geräte abmelden? Dieses Gerät bleibt angemeldet.')) return;
        roBtn.disabled = true;
        var done = 0, failed = 0;
        var step = function (i) {
          if (i >= others.length) {
            toast(failed ? done + ' abgemeldet, ' + failed + ' fehlgeschlagen.'
                         : 'Alle anderen Geräte abgemeldet.');
            loadSessions(body); return;
          }
          api('/me/sessions/revoke', { method: 'POST', body: { id: Number(others[i].id) } })
            .then(function (r2) {
              if (r2 && r2.ok === true && !echoForeignAccount(r2) &&
                  echoNoContradiction(r2, ['revoked', 'ok'])) done++;
              else failed++;
            }, function () { failed++; })
            .then(function () { step(i + 1); });
        };
        step(0);
      });
      body.querySelectorAll('[data-revoke-session]').forEach(function (b) {
        b.addEventListener('click', function () {
          var current = b.getAttribute('data-current') === '1';
          if (!confirm(current ? 'Dieses Gerät (du selbst) abmelden?' : 'Das andere Gerät abmelden?')) return;
          b.disabled = true;
          api('/me/sessions/revoke', { method: 'POST', body: {
            id: Number(b.getAttribute('data-revoke-session')) } })
            .then(function (r2) {
              if (!r2 || r2.ok !== true || echoForeignAccount(r2) ||
                  !echoNoContradiction(r2, ['revoked', 'ok'])) {
                throw new Error('Server hat das Abmelden nicht bestätigt.');
              }
              if (current) { toast('Abgemeldet.'); reloadTop(); }
              else { toast('Gerät abgemeldet.'); loadSessions(body); }
            })
            .catch(function (e) { b.disabled = false; toast(e.message); });
        });
      });
    }).catch(function (e) { if (!accStale(body, seq)) accFail(body, e); });
  }
  function bindSettings(me) {
    /* Snapshot 54 (863): Stadt-Anzeige auch direkt in den Einstellungen,
       Erfolg nur nach Server-Bestaetigung, Dating-Folge ehrlich warnen. */
    var cityT = $('#flv-city-toggle');
    if (cityT) cityT.addEventListener('change', function () {
      var want = cityT.checked, pv2 = state.profileView || {};
      if (!want && flagTrue(pv2.dating_visible) &&
          !confirm('Stadt ausblenden schaltet Dating aus und beendet deine Matches und Chats. Trotzdem ausblenden?')) {
        cityT.checked = true; return;
      }
      cityT.disabled = true;
      var st = $('#flv-city-status');
      if (st) st.textContent = 'Speichert …';
      api('/me/profile', { method: 'PATCH', body: { show_city: want } })
        .then(function (r) {
          /* Snapshot 59 (1373): Echo Pflicht und typstreng
             (true/1 bzw. false/0) - fehlend/null/'false' ist
             kein Erfolg, Schalter springt ehrlich zurueck. */
          /* Snapshot 69: alle Echo-Quellen muessen passen. */
          /* Snapshot 82 (3662): Stadt-Echo aus allen Quellen
             inkl. owner/konto/Wrapper/verschachtelt. */
          var cityEchoes = echoSources(r)
            .filter(function (x) { return 'show_city' in x; })
            .map(function (x) { return x.show_city; });
          var savedBool = cityEchoes.length && cityEchoes.every(
              function (v) { return v === true || v === 1; }) ? true
            : cityEchoes.length && cityEchoes.every(
              function (v) { return v === false || v === 0; }) ? false
            : null;
          if (echoForeignAccount(r) ||
              !echoNoContradiction(r, ['ok']) ||
              savedBool === null || savedBool !== want) {
            throw new Error('Server hat die Stadt-Einstellung nicht übernommen.');
          }
          toast(want ? '📍 Stadt wird nur im Dating gezeigt, nie im Profil.' : '📍 Stadt ist jetzt versteckt.');
          refresh('profile');
        })
        .catch(function (e) {
          cityT.checked = !want; cityT.disabled = false;
          if (st) st.textContent = '⚠️ ' + e.message + ' Nichts wurde geändert.';
        });
    });
    lazyDetails('flv-shop-acc', 'Shop', loadShop);
    lazyDetails('flv-tx-acc', 'Buchungen', loadTransactions);
    lazyDetails('flv-gifts-acc', 'Geschenke', loadGifts);
    lazyDetails('flv-vis-acc', 'Sichtbarkeit', loadVisibility);
    lazyDetails('flv-mod-acc', 'Konto-Status', loadModStatus);
    lazyDetails('flv-blocks-acc', 'Blockierte', loadBlocks);
    lazyDetails('flv-subs-acc', 'Abos', loadSubs);
    lazyDetails('flv-sessions-acc', 'Geräte', loadSessions);
    lazyDetails('flv-support-acc', 'Support', loadSupport);
    lazyDetails('flv-zusatz146-acc', 'Einladen', loadZusatz146);
    var pw = $('#flv-pw-save');
    if (pw) pw.addEventListener('click', function () {
      var cur = $('#flv-pw-cur').value, n1 = $('#flv-pw-new').value,
          n2 = $('#flv-pw-new2').value;
      if (!cur) return toast('Bitte aktuelles Passwort eingeben.');
      if (n1.length < 8) return toast('Neues Passwort: mindestens 8 Zeichen.');
      if (n1.length > 200) return toast('Neues Passwort: höchstens 200 Zeichen.');
      if (n1 !== n2) return toast('Die neuen Passwörter stimmen nicht überein.');
      if (n1 === cur) return toast('Neues Passwort muss anders sein als das aktuelle.');
      pw.disabled = true;
      var pwFields = ['#flv-pw-cur', '#flv-pw-new', '#flv-pw-new2']
        .map(function (sel) { return $(sel); }).filter(Boolean);
      pwFields.forEach(function (f) { f.disabled = true; });
      api('/me/password', { method: 'POST', body: {
        current_password: cur, new_password: n1 } })
        .then(function (r) {
          /* Snapshot 69 (2369, Nachpruefung): Erfolg nur mit
             ok:true-Echo (Backend sendet es), kein Server-Text
             als Erfolgsbeweis. */
          if (!r || r.ok !== true || echoForeignAccount(r) ||
              !echoNoContradiction(r, ['ok'])) {
            throw new Error('Server hat die Passwort-Änderung nicht bestätigt.');
          }
          toast('Passwort geändert. Andere Geräte wurden abgemeldet.');
          $('#flv-pw-cur').value = ''; $('#flv-pw-new').value = '';
          $('#flv-pw-new2').value = ''; pw.disabled = false;
          pwFields.forEach(function (f) { f.disabled = false; });
        })
        .catch(function (e) {
          /* Snapshot 49 (367): Passwoerter nach Fehler nicht stehen lassen. */
          $('#flv-pw-cur').value = ''; $('#flv-pw-new').value = '';
          $('#flv-pw-new2').value = ''; pw.disabled = false;
          pwFields.forEach(function (f) { f.disabled = false; });
          toast(e.message);
        });
    });
    var ex = $('#flv-export-btn');
    if (ex) ex.addEventListener('click', function () {
      ex.disabled = true;
      api('/me/export').then(function (r) {
        /* 106/6057: Export auch in gesunder Wrapper-Form
           (data/result/response/payload) finden, Konto-Echo
           unten bleibt Pflicht. */
        var expData = wrapField(r, 'export') || r;
        /* Snapshot 86 (4050): Export nur als Erfolg zeigen,
           wenn er nachweislich das eigene Konto ist (konto-
           Echo) und kein Widerspruch (success:false) vorliegt -
           ein fremder Export ist nicht 'meine Daten'. */
        if (!expData || typeof expData !== 'object' || Array.isArray(expData) ||
            !echoNoContradiction(r, ['ok']) ||
            echoForeignAccount(expData) ||
            !(expData.konto && typeof expData.konto === 'object' &&
              strVal(expData.konto.username).trim().toLowerCase() ===
                strVal(state.me && state.me.username).trim().toLowerCase() &&
              (!validId(state.me && state.me.id) ||
               intVal(expData.konto.id) === intVal(state.me.id)))) {
          throw new Error('Export konnte nicht erstellt werden. Bitte erneut versuchen.');
        }
        var blob = new Blob([JSON.stringify(expData, null, 2)],
          { type: 'application/json' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'flivanto-meine-daten.json';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        var exp = expData;
        /*148/10228: fehlende Bereiche nicht verschweigen -
          vorher hiess es trotz fehlender Bereiche nur
          'heruntergeladen' wie vollstaendig. */
        toast(exp && ((Array.isArray(exp.gekuerzt) && exp.gekuerzt.length) ||
            (Array.isArray(exp.fehlende_bereiche) &&
              exp.fehlende_bereiche.length) ||
            flagTrue(exp.transactions_truncated))
          ? 'Export heruntergeladen – Achtung: nicht vollständig, Teile gekürzt/fehlen (steht in der Datei).'
          : 'Daten-Export heruntergeladen.');
        ex.disabled = false;
      }).catch(function (e) { ex.disabled = false; toast(e.message); });
    });
    var lo = $('#flv-logout-btn');
    if (lo) lo.addEventListener('click', function () {
      if (!confirm('Abmelden?')) return;
      lo.disabled = true; if (loa) loa.disabled = true;
      api('/logout', { method: 'POST', body: {} })
        .then(function (r) {
          if (!r || r.ok !== true || echoForeignAccount(r) ||
              !echoNoContradiction(r, ['ok'])) {
            throw new Error('Server hat das Abmelden nicht bestätigt.');
          }
          clearLocal153(); /*153/12269*/
          reloadTop();
        })
        .catch(function (e) {
          lo.disabled = false; if (loa) loa.disabled = false;
          toast(e.message);
        });
    });
    var loa = $('#flv-logout-all-btn');
    if (loa) loa.addEventListener('click', function () {
      if (!confirm('Auf allen Geräten abmelden?')) return;
      loa.disabled = true; if (lo) lo.disabled = true;
      api('/logout-all', { method: 'POST', body: {} })
        .then(function (r) {
          if (!r || r.ok !== true || echoForeignAccount(r) ||
              !echoNoContradiction(r, ['ok'])) {
            throw new Error('Server hat das Abmelden nicht bestätigt.');
          }
          clearLocal153(); /*153/12269*/
          reloadTop();
        })
        .catch(function (e) {
          loa.disabled = false; if (lo) lo.disabled = false;
          toast(e.message);
        });
    });
    /* 153/12269: Nach Loeschen/Deaktivieren/Abmelden blieben
       Entwuerfe, Fehlerdatei, Support-Entwurf und Prefs lokal
       auf dem Geraet (naechster Nutzer am selben Handy sah
       Reste). Nur eigene flv/flivanto-Schluessel entfernen. */
    var clearLocal153 = function () {
      [window.localStorage, window.sessionStorage].forEach(function (st) {
        try {
          var keys = [];
          for (var i = 0; i < st.length; i++) {
            var k = st.key(i);
            if (k && (k.indexOf('flv') === 0 ||
                k.indexOf('flivanto') === 0)) keys.push(k);
          }
          keys.forEach(function (k) { st.removeItem(k); });
        } catch (e) {}
      });
      try { if (window.flvErrorClear) window.flvErrorClear(); } catch (e) {}
    };
    var danger = function (mode, word, path, btn) {
      if (isMainAdminMe() || isMainAdminName()) {
        return toast('🛡️ Haupt-Admin-Konto: Deaktivieren/Löschen ist gesperrt.');
      }
      var pwv = $('#flv-danger-pw').value;
      var conf = $('#flv-danger-confirm').value.trim().toUpperCase();
      if (!pwv) return toast('Bitte Passwort eingeben.');
      if (conf !== word) return toast('Bitte zur Bestätigung ' + word + ' eingeben.');
      if (!confirm(mode === 'delete'
          ? 'Konto endgültig löschen? Das geht nicht rückgängig zu machen.'
          : 'Konto deaktivieren? Profil wird versteckt, Matches/Chats enden. ' +
            'Durch erneute Anmeldung wird es wieder aktiviert.')) {
        /* Snapshot 52 (657): Abbruch laesst kein Passwort stehen. */
        $('#flv-danger-pw').value = '';
        $('#flv-danger-confirm').value = '';
        if (typeof syncDanger === 'function') syncDanger();
        return;
      }
      /* Snapshot 49 (367): Deaktivieren UND Loeschen waehrend des
         Vorgangs sperren - kein zweiter Gefahren-Vorgang parallel. */
      var deBtn = $('#flv-deactivate-btn'), delBtn = $('#flv-delete-btn');
      if (deBtn) deBtn.disabled = true;
      if (delBtn) delBtn.disabled = true;
      api(path, { method: 'POST', body: { password: pwv, confirm: word } })
        .then(function (r) {
          /* Snapshot 69 (2370, Nachpruefung): Deaktivieren/
             Loeschen nur mit ok:true-Echo als Erfolg zeigen. */
          if (!r || r.ok !== true || echoForeignAccount(r) ||
              !echoNoContradiction(r, ['ok'])) {
            throw new Error('Server hat den Vorgang nicht bestätigt.');
          }
          toast(mode === 'delete' ? 'Konto gelöscht.' : 'Konto deaktiviert.');
          clearLocal153(); /*153/12269 lokale Reste weg*/
          reloadTop();
        })
        .catch(function (e) {
          if (deBtn) deBtn.disabled = false;
          if (delBtn) delBtn.disabled = false;
          $('#flv-danger-pw').value = '';
          $('#flv-danger-confirm').value = '';
          if (typeof syncDanger === 'function') syncDanger();
          toast(e.message);
        });
    };
    var de = $('#flv-deactivate-btn'), del = $('#flv-delete-btn');
    /* Snapshot 68 (2270): Gefahren-Zone auch ohne Rang-Flag fuer
       den exakten Haupt-Admin-Namen gesperrt (keine Fake-Anzeige). */
    if (isMainAdminMe() || isMainAdminName()) {
      [de, del, $('#flv-danger-pw'), $('#flv-danger-confirm')]
        .forEach(function (x) { if (x) x.disabled = true; });
      var dm = $('#flv-danger-main'); if (dm) dm.hidden = false;
    }
    var syncDanger = function () {
      if (isMainAdminMe() || isMainAdminName()) return;
      var pwOk = !!($('#flv-danger-pw') && $('#flv-danger-pw').value);
      var word = ($('#flv-danger-confirm') || {}).value || '';
      word = word.trim().toUpperCase();
      if (de) de.disabled = !(pwOk && word === 'DEAKTIVIEREN');
      if (del) del.disabled = !(pwOk && word === 'LÖSCHEN');
      var hint = $('#flv-danger-hint');
      if (hint) hint.textContent = !pwOk
        ? 'Bitte Passwort eingeben, dann das Bestätigungswort.'
        : word === 'DEAKTIVIEREN' ? 'Deaktivieren ist bereit – Profil wird versteckt, Matches/Chats enden.'
        : word === 'LÖSCHEN' ? '⚠️ Löschen ist bereit – endgültig, nicht rückgängig zu machen.'
        : 'Zum Deaktivieren DEAKTIVIEREN, zum Löschen LÖSCHEN eingeben.';
    };
    ['#flv-danger-pw', '#flv-danger-confirm'].forEach(function (sel) {
      var f = $(sel); if (f) f.addEventListener('input', syncDanger);
    });
    syncDanger();
    if (de) de.addEventListener('click', function () {
      danger('deactivate', 'DEAKTIVIEREN', '/me/deactivate', de); });
    if (del) del.addEventListener('click', function () {
      danger('delete', 'LÖSCHEN', '/me/delete', del); });
  }

  /* --- Admin (nur can_admin, Server prüft jeden Aufruf erneut) --- */
  /* mainIds nur im Speicher, nie im DOM: einfacher Admin soll den
     Haupt-Admin nicht erkennen, Senkung/Sperre wird trotzdem
     schon hier generisch gestoppt (Server sperrt das zusaetzlich). */
  var adminState = { adjustKeys: {}, overviewSeq: 0, mainIds: {},
    busyIds: {} }; /* Snapshot 70 (2469): keine Parallel-Aktion je Nutzer */
  /* Snapshot 98 (5258): Firewall-Status/Blockaden NUR hier im
     Admin-Panel (loadAdminOverview ist canAdmin-gegatet, also nur
     MrFlammenfurz, kein Badge). Vertrag mit dem Backend defensiv:
     firewall, security.firewall, stats.firewall als Objekt,
     bool oder Status-String, flache firewall-/blocked-Felder,
     Blockaden als Zaehler oder Liste. Fehlende/kaputte
     Felder zeigen '–' oder fallen weg - sie brechen die UI nie,
     geraten wird nichts. IPs nur maskiert, keine Adresse, keine
     Koordinaten, kein roher Server-Text. */
  function firewallSource(r) {
    if (!r || typeof r !== 'object') return null;
    var cands = [r.firewall, r.security && r.security.firewall,
      r.stats && r.stats.firewall, r.firewall_status,
      r.stats && r.stats.firewall_status,
      wrapField(r, 'firewall'),
      wrapField(r, 'firewall_status')]; /* 5855 */
    for (var i = 0; i < cands.length; i++) {
      if (cands[i] !== undefined && cands[i] !== null) return cands[i];
    }
    var flat = {};
    [r, r.stats, r.data, r.result, r.response, r.payload,
     wrapField(r, 'stats')].forEach(function (o) { /* 5855 */
      if (!o || typeof o !== 'object') return;
      ['firewall_enabled', 'firewall_active', 'blocked_ips_count',
       'blocked_count', 'blocks_count', 'blockaden_count',
       'active_blocks', 'blocked_ips', 'blocked', 'blockaden']
        .forEach(function (f) {
          if (o[f] !== undefined && flat[f] === undefined) flat[f] = o[f];
        });
    });
    return Object.keys(flat).length ? flat : null;
  }
  function firewallStatusText(fw) {
    var v = fw && typeof fw === 'object'
      ? (fw.enabled !== undefined ? fw.enabled
        : fw.active !== undefined ? fw.active
        : fw.firewall_enabled !== undefined ? fw.firewall_enabled
        : fw.firewall_active !== undefined ? fw.firewall_active
        : fw.status !== undefined ? fw.status : fw.state)
      : fw;
    if (v === true || v === 1) return 'aktiv 🛡️';
    if (v === false || v === 0) return 'aus';
    if (typeof v === 'string') {
      var s = v.trim().toLowerCase();
      if (/^(active|enabled|on|ok|healthy|aktiv|an)$/.test(s)) {
        return 'aktiv 🛡️';
      }
      if (/^(disabled|inactive|off|aus|inaktiv)$/.test(s)) return 'aus';
      if (/^(degraded|warning|warn|eingeschraenkt|eingeschränkt)$/
        .test(s)) return 'eingeschränkt ⚠️';
    }
    return '–';
  }
  function maskIp(v) {
    var s = strVal(v).trim();
    var m4 = /^(\d{1,3})\.(\d{1,3})\.\d{1,3}\.\d{1,3}$/.exec(s);
    if (m4) return m4[1] + '.' + m4[2] + '.•.•';
    if (/^[0-9a-f]{1,4}(:[0-9a-f]{0,4}){2,}$/i.test(s)) {
      return s.split(':')[0] + ':•';
    }
    return '';
  }
  function firewallBlockText(x) {
    if (!x || typeof x !== 'object') return '';
    var parts = [];
    var ip = maskIp(x.ip || x.ip_address || x.address_ip);
    if (ip) parts.push(ip);
    var user = strVal(x.username).trim();
    if (/^[A-Za-z0-9_.-]{1,30}$/.test(user)) parts.push('@' + user);
    var reason = strVal(x.reason || x.code || x.category).trim();
    /* Nur harmlose Kurz-Gruende, nie Adresse/Koordinaten/Rohtext. */
    if (/^[A-Za-z0-9][A-Za-z0-9 _\-./]{0,59}$/.test(reason) &&
        !/\d{1,3}[.,]\d{3,}/.test(reason) &&
        !/(strasse|straße|str\.|platz|weg|allee|ring)\b/i
          .test(reason)) parts.push(reason);
    var hits = intVal(x.hits != null ? x.hits : x.count);
    if (hits != null && hits > 0) parts.push(hits + '×');
    var until = fmtDate(x.until || x.expires_at || x.blocked_until);
    if (until) parts.push('bis ' + until);
    else {
      var since = fmtDate(x.created_at || x.blocked_at || x.at);
      if (since) parts.push('seit ' + since);
    }
    return parts.join(' · ');
  }
  function firewallHtml(r) {
    var fw = firewallSource(r);
    if (fw === null) return '';
    var o = fw && typeof fw === 'object' ? fw : {};
    var list = null;
    ['blocked', 'blocked_ips', 'blocks', 'blockaden', 'entries',
     'recent_blocks', 'recent'].forEach(function (f) {
      if (!list && Array.isArray(o[f])) list = o[f];
    });
    var count = null;
    ['blocked_count', 'blocked_ips_count', 'blocks_count',
     'blockaden_count', 'active_blocks', 'blocked_total', 'total',
     'count'].forEach(function (f) {
      var n = intVal(o[f]);
      if (count === null && n != null && n >= 0) count = n;
    });
    if (count === null && list) count = list.length;
    var html = '<div class="flv-firewall" id="flv-admin-firewall">' +
      kvRow('🧱 Firewall', firewallStatusText(fw)) +
      (count !== null
        ? kvRow('Blockaden aktiv', fmtCount(count)) : '');
    if (list && list.length) {
      var rows = list.slice(0, 5).map(firewallBlockText)
        .filter(function (t) { return !!t; });
      if (rows.length) {
        html += '<ul class="flv-firewall-list">' + rows.map(
          function (t) { return '<li>' + esc(t) + '</li>'; }
        ).join('') + '</ul>';
      }
      if (list.length > 5) {
        html += '<p class="flv-note">… und ' +
          fmtCount(list.length - 5) + ' weitere in der Liste.</p>';
      }
    }
    return html + '</div>';
  }
  function loadAdminOverview() {
    /* Snapshot 75 (2967): Admin nur MrFlammenfurz mit Rang -
       auch beim Laden/Aktion erneut pruefen (Konto-Wechsel). */
    if (!canAdmin(state.me)) return;
    var el = $('#flv-admin-overview'); if (!el) return;
    var seq = ++adminState.overviewSeq;
    apiRetry('/admin/overview', 3) /* 5751 */.then(function (r) {
      if (seq !== adminState.overviewSeq) return;
      /* 5258: Konto-Wechsel waehrend des Ladens - Firewall/Admin-
         Zahlen nie in ein fremdes Konto zeichnen. */
      if (!canAdmin(state.me)) { el.innerHTML = ''; return; }
      /* 4456: Zahlen nur mit ok-Echo ohne Widerspruch/Fremdkonto,
         sonst ehrlicher Fehler statt geratener Admin-Statistik.
         5258: fehlende stats brechen nichts, wenn Firewall da ist
         (fehlende Zahlen ehrlich '–'), und umgekehrt. */
      var hasStats = wrapField(r, 'stats') &&
        typeof wrapField(r, 'stats') === 'object' &&
        !Array.isArray(wrapField(r, 'stats')); /* 5855 */
      if (!readOk(r) || (!hasStats && firewallSource(r) === null)) { /* 105/5957 */
        throw new Error('Admin-Übersicht konnte nicht geladen werden.');
      }
      var s = hasStats ? wrapField(r, 'stats') : {};
      /* 153/12215: KPI echt ohne Bots - s.users/verified/banned
         zaehlen die 50 Test-Bots mit, Anzeige nimmt die
         *_without_test_bots-Werte, Bots nur eigene Zeile. */
      el.innerHTML =
        kvRow('Nutzer gesamt (echt, ohne Test-Bots)',
          fmtCount(s.users_without_test_bots)) +
        (intVal(s.test_bots) != null && intVal(s.test_bots) >= 0
          ? kvRow('🤖 Test-Bots (getrennt)', fmtCount(s.test_bots)) : '') +
        kvRow('E-Mail bestätigt (echt)',
          fmtCount(s.verified_without_test_bots)) +
        kvRow('Gesperrt (echt)', fmtCount(s.banned_without_test_bots)) +
        kvRow('Offene Meldungen', fmtCount(s.open_reports)) +
        kvRow('Aktive Sitzungen', fmtCount(s.active_sessions)) +
        /* Snapshot 88 (4260): Premium/Geschenke nur zeigen, wenn
           der Server sie echt meldet - sonst weglassen statt raten.
           Admin bleibt nur MrFlammenfurz, oeffentlich unsichtbar. */
        (intVal(s.premium_users) != null && intVal(s.premium_users) >= 0
          ? kvRow('⭐ Premium aktiv', fmtCount(s.premium_users)) : '') +
        (intVal(s.gifts_total) != null && intVal(s.gifts_total) >= 0
          ? kvRow('🎁 Geschenke gesamt', fmtCount(s.gifts_total)) : '') +
        kvRow('Basis', 'gratis · Premium optional') +
        /* Snapshot 58 (1270): fehlendes Feld = unbekannt ('–'),
           nicht ehrlich als 'nicht aktiviert' behauptet. */
        kvRow('Echtgeld-Aufladung',
          flagTrue(wrapField(r, 'real_money_topup_enabled'))
          ? 'laut Server aktiv – Kauf hier nicht verfügbar'
          : (wrapField(r, 'real_money_topup_enabled') === false ||
             wrapField(r, 'real_money_topup_enabled') === 0)
          ? 'nicht aktiviert' : '–') +
        /* 5258: Firewall nur hier im Admin-Panel, wenn vorhanden. */
        firewallHtml(r);
    }).catch(function (e) {
      if (seq !== adminState.overviewSeq) return;
      el.innerHTML = '<p class="flv-note">⚠️ ' + esc(e.message) + '</p>' +
        '<div class="flv-row"><button class="flv-btn alt" ' +
        'id="flv-admin-overview-retry">Erneut versuchen</button></div>';
      var b = $('#flv-admin-overview-retry');
      if (b) bindRetryBackoff(b, e, loadAdminOverview);
    });
  }
  var RANK = { user: 0, moderator: 1, admin: 2, superadmin: 3 };
  function adminUserHtml(u, me) {
    var isSelf = validId(u.id) && validId(me.id) && intVal(u.id) === intVal(me.id); /* Snapshot 62 (1668): id true ist nicht 'du' */
    /* Snapshot 58 (1266): Haupt-Admin NICHT per Benutzername
       markieren - das Backend gibt is_main_admin nur an Superadmins,
       ein einfacher Admin soll ihn nicht heraussuchen koennen.
       Sperre bleibt serverseitig (Sperre/Rang -> 403). */
    /* Snapshot 68 (2270): exakter Name sperrt auch ohne Flag -
       Panel sieht nur der Haupt-Admin selbst, nichts wird oeffentlich. */
    var isMain = legacyAdminFlag(u.is_main_admin) ||
      legacyAdminFlag(u.is_super_admin) || /* 129/8342 */
      mainNameKey(u.username) === 'mrflammenfurz' ||
      (isSelf && isMainAdminMe()); /* nur im Admin-Bereich sichtbar */
    /* Snapshot 42: eigener Rang aus /me (nur eigenes Konto). Gleich-/
       Höherrang-Ziele sperrt der Server - Buttons gleich ehrlich sperren.
       Eigenes Guthaben darf man ändern, auch senken bis 0. */
    var myRank = RANK[normRole(me.role)] != null
      ? RANK[normRole(me.role)] : (canAdmin(me) ? 2 : 0);
    var uRole = normRole(u.role);
    var knownRole = RANK[uRole] != null;
    var targetRank = knownRole ? RANK[uRole] : 99;
    /* Snapshot 60 (1462): Haupt-Admin nur sich selbst/Superadmin
       kenntlich machen - einfacher Admin sieht weder Marke noch
       Attribut (Sperren bleiben trotzdem zu, Server sperrt das). */
    var showMain = isMain && (isSelf || myRank >= 3);
    if (isMain && validId(u.id)) adminState.mainIds[intVal(u.id)] = true;
    /* Snapshot 52 (654): Unbekannter Rang ist kein 'user' - nicht
       versehentlich per Vorauswahl herabstufen/entsperren. */
    var locked = !validId(u.id) || isSelf || isMain || !knownRole ||
      (!isSelf && targetRank >= myRank);
    /* Snapshot 57 (1166): Haupt-Admin darf entsperrt werden (Sperre
       gilt gegen Sperre/Rang, nicht gegen Wiederherstellung). */
    var unbanLocked = !validId(u.id) || !knownRole ||
      (!isMain && !isSelf && targetRank >= myRank);
    var walletLocked = !validId(u.id) ||
      /* Snapshot 100 (5455): eigene Haupt-Admin-Zeile bleibt
         auch ohne Rang-Angabe in der Liste aenderbar (Identitaet
         ueber /me + Panel-Gate bewiesen), fremde Zeilen nicht. */
      (!knownRole && !(isSelf && isMainAdminName())) ||
      /* 3370: fremde Haupt-Admin-Zeile nie per Guthaben aendern;
         eigene Zeile bleibt nur Erhoehen (Bind-Pruefung). */
      (isMain && !isSelf) ||
      (!isSelf && targetRank >= myRank);
    return '<div class="flv-admin-user" data-admin-user="' +
      (intVal(u.id) != null ? intVal(u.id) : '') + '"' +
      (showMain ? ' data-main-admin="1"' : '') + ' data-role="' + esc(uRole) +
      '" data-banned="' + ((u.is_banned === true || u.is_banned === 1) ? '1' : '0') +
      '" data-search="' + esc((strVal(u.display_name) + ' ' +
        strVal(u.username) + ' ' + uRole).toLowerCase()) + '">' +
      '<div class="flv-person"><div class="who"><b>' +
      esc(strVal(u.display_name) || strVal(u.username) || 'Nutzer') +
      '</b>' + testBotBadge(u) + '<span>@' + esc(strVal(u.username)) +
      /* Snapshot 59 (1380): fehlender Rang ist unbekannt, kein 'user'. */
      ' · ' + esc(knownRole ? uRole : 'Rang unbekannt') +
      /* Snapshot 58 (1270): Flags nur als echtes true/1 - ein
         String 'false' ist weder gesperrt noch bestaetigt. */
      ((u.is_banned === true || u.is_banned === 1) ? ' · 🚫 gesperrt' : '') +
      /* Snapshot 62 (1668): fehlendes Feld ist unbekannt, nicht
         ehrlich als 'E-Mail offen' behauptet. */
      ((u.email_verified === false || u.email_verified === 0)
        ? ' · E-Mail offen' : '') +
      (isSelf ? ' · du' : '') +
      (showMain ? ' · Haupt-Admin' : '') +
      '</span></div></div>' +
      '<div class="flv-row">' +
      ((u.is_banned === true || u.is_banned === 1)
        ? '<button class="flv-btn sm alt" data-admin-act="unban"' +
          (unbanLocked ? ' disabled' : '') + '>Entsperren</button>'
        : '<button class="flv-btn sm danger" data-admin-act="ban"' +
          (locked ? ' disabled' : '') + '>Sperren</button>') +
      '<select class="flv-select flv-admin-role" aria-label="Rang"' +
      (locked ? ' disabled' : '') + '>' +
      /* Snapshot 66 (2069): Kein zweiter Admin per Rangwahl - nur
         user/moderator sind setzbar. Ein fremder admin/superadmin
         steht als gesperrte Ist-Option da (ehrlich, nicht als
         vorausgewaehltes 'user') und kann nur herabgestuft werden. */
      (locked ? [{ role: knownRole ? uRole : 'Rang unbekannt', off: false }]
        : (RANK[uRole] >= 2 && !isMainAdminAccount(me)
            ? [{ role: uRole, off: true }] : [])
          /* Snapshot 91 (4553): 'admin' ist nie vergebbar - Admin
             ist nur MrFlammenfurz, der Server lehnt jede Vergabe
             an andere mit 403 ab. Setzbar nur user/moderator;
             ein Alt-'admin' steht oben als gesperrte Ist-Option
             und wird per user/moderator bereinigt. */
          .concat(['user', 'moderator']
            .filter(function (role) { return RANK[role] < myRank; })
            .map(function (role) { return { role: role, off: false }; }))
      ).map(function (o) {
        /* Snapshot 57 (1165): Rang aus Serverdaten immer escapen. */
        return '<option value="' + esc(o.role) + '"' +
          (uRole === o.role ? ' selected' : '') +
          (o.off ? ' disabled' : '') + '>' + esc(o.role) + '</option>';
      }).join('') + '</select>' +
      '<button class="flv-btn sm alt" data-admin-act="role"' +
      (locked ? ' disabled' : '') + '>Rang setzen</button></div>' +
      '<div class="flv-row">' +
      '<input class="flv-input" type="text" inputmode="decimal" placeholder="Coins ± (Komma geht)" ' + /* 5657 */
      'aria-label="Coins-Änderung" data-adjust="coins"' + (walletLocked ? ' disabled' : '') + '>' +
      '<input class="flv-input" type="text" inputmode="decimal" placeholder="Diamanten ± (Komma geht)" ' + /* 5555 */
      'aria-label="Diamanten-Änderung" data-adjust="diamonds"' + (walletLocked ? ' disabled' : '') + '>' +
      '<button class="flv-btn sm alt" data-admin-act="wallet-adjust"' +
      (walletLocked ? ' disabled' : '') + '>Guthaben ändern</button></div>' +
      (showMain ? '<p class="flv-note">Haupt-Admin: keine Sperre und ' +
        'kein Rangwechsel durch andere.</p>' : '') +
      '</div>';
  }
  function loadAdminUsers(body, me) {
    if (!canAdmin(state.me) || !canAdmin(me)) return; /* 2967 */
    body.innerHTML =
      '<input class="flv-search" id="flv-admin-q" type="search" ' +
      'placeholder="🔎 Nutzer suchen …" autocomplete="off">' +
      /* Snapshot 65 (1967): Schnellfilter auf die geladene Liste
         (max. 100, Suche bleibt der Weg fuer alle anderen). */
      '<div class="flv-chips flv-admin-filter">' +
      [['all', 'Alle'], ['banned', '🚫 Gesperrt'],
       ['team', '🛡️ Team (Mod/Admin)'], ['open-mail', '✉️ E-Mail offen']]
        .map(function (o) {
          return '<button type="button" class="flv-chip-btn' +
            (o[0] === 'all' ? ' on' : '') + '" data-admin-filter="' +
            o[0] + '">' + o[1] + '</button>';
        }).join('') + '</div>' +
      '<p class="flv-note" id="flv-admin-count" role="status" ' +
      'aria-live="polite"></p>' +
      '<div id="flv-admin-user-list"><p class="flv-note">Lädt …</p></div>';
    var list = body.querySelector('#flv-admin-user-list');
    var timer = null, seq = 0, adminFilter = 'all';
    var applyAdminFilter = function () {
      var rows = list.querySelectorAll('[data-admin-user]'), shown = 0;
      rows.forEach(function (row) {
        var role = row.getAttribute('data-role');
        var hit = adminFilter === 'all' ||
          (adminFilter === 'banned' &&
            row.getAttribute('data-banned') === '1') ||
          (adminFilter === 'team' &&
            ['moderator', 'admin', 'superadmin'].indexOf(role) >= 0) ||
          (adminFilter === 'open-mail' &&
            row.textContent.indexOf('E-Mail offen') >= 0);
        row.style.display = hit ? '' : 'none';
        if (hit) shown++;
      });
      var cnt = body.querySelector('#flv-admin-count');
      if (cnt) cnt.textContent = rows.length
        ? shown + ' von ' + rows.length + ' geladenen Nutzern' +
          (adminFilter !== 'all' ? ' (Filter aktiv)' : '') + '.'
        : '';
      var empty = list.querySelector('#flv-admin-filter-empty');
      if (rows.length && !shown && !empty) {
        var d = document.createElement('p');
        d.className = 'flv-note'; d.id = 'flv-admin-filter-empty';
        d.textContent = 'Niemand in dieser Auswahl – Filter oder Suche anpassen.';
        list.appendChild(d);
      } else if (empty) empty.hidden = shown > 0;
    };
    body.querySelectorAll('[data-admin-filter]').forEach(function (b) {
      b.addEventListener('click', function () {
        adminFilter = b.getAttribute('data-admin-filter');
        body.querySelectorAll('[data-admin-filter]').forEach(function (x) {
          x.classList.toggle('on', x === b);
        });
        applyAdminFilter();
      });
    });
    var fetchUsers = function (q) {
      var mySeq = ++seq;
      apiRetry('/admin/users' + (q ? '?q=' + encodeURIComponent(q) : ''), 2) /* 5751 */
        .then(function (r) {
          if (mySeq !== seq) return;
          if (!readOk(r) || !wrapList(r, 'users')) throw new Error('Nutzer konnten nicht geladen werden.'); /* 105/5957 */
          var seenUser = {};
          var users = arrOf(wrapList(r, 'users')).filter(function (u) {
            if (!validId(u.id)) return true;
            var k = String(intVal(u.id));
            if (seenUser[k]) return false;
            seenUser[k] = true; return true;
          });
          list.innerHTML = users.length
            ? users.map(function (u) { return adminUserHtml(u, me); }).join('') +
              (isTrunc(r)
                ? '<p class="flv-note">Es werden nur 100 Nutzer gezeigt – bitte Suche eingrenzen.</p>' : '')
            : '<p class="flv-note">Keine Nutzer gefunden.</p>';
          bindAdminUsers(list, me, function () {
            fetchUsers(body.querySelector('#flv-admin-q').value.trim());
          });
          applyAdminFilter();
        })
        .catch(function (e) { if (mySeq === seq) accFail(body, e); });
    };
    body.querySelector('#flv-admin-q').addEventListener('input', function (ev) {
      clearTimeout(timer);
      var q = ev.target.value.trim();
      timer = setTimeout(function () { fetchUsers(q); }, 350);
    });
    fetchUsers('');
  }
  function bindAdminUsers(list, me, reload) {
    list.querySelectorAll('[data-admin-act]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!canAdmin(state.me)) return; /* 2967 */
        var wrap = b.closest('[data-admin-user]');
        var id = Number(wrap.getAttribute('data-admin-user'));
        var act = b.getAttribute('data-admin-act');
        /* Snapshot 70 (2469): Suche zeichnet die Liste neu - eine
           laufende Aktion auf denselben Nutzer darf ueber die neue
           Zeile nicht parallel ein zweites Mal starten. */
        if (adminState.busyIds[id]) {
          return toast('Bitte kurz warten – für diesen Nutzer läuft schon eine Aktion.');
        }
        /* Snapshot 70 (2465): eigene Guthaben-Anpassung nicht
           parallel zu Tausch/Kauf (Echo-Reihenfolge/Wallet-Stand). */
        if (act === 'wallet-adjust' && validId(me.id) &&
            intVal(me.id) === id &&
            (walletState.exchanging || shopState.buying)) {
          return toast('Bitte kurz warten – Tausch/Kauf läuft gerade.');
        }
        var targetMain = wrap.getAttribute('data-main-admin') === '1' ||
          !!adminState.mainIds[id] ||
          /* Snapshot 74 (2868): eigene Zeile des Haupt-Admins ist
             auch ohne Flag/Name in der Zeile gesperrt. */
          (validId(me.id) && intVal(me.id) === id && isMainAdminName());
        if (targetMain && (act === 'ban' || act === 'role')) {
          return toast(wrap.getAttribute('data-main-admin') === '1'
            ? 'Sperre und Rangwechsel sind für den Haupt-Admin gesperrt.'
            : 'Diese Änderung ist für dieses Konto gesperrt.');
        }
        var payload = {}, confirmText = '';
        if (act === 'ban') {
          var reason = prompt('Sperrgrund (optional):');
          if (reason === null) return;
          payload = { reason: reason.slice(0, 200) };
          confirmText = 'Nutzer wirklich sperren? Alle Sitzungen enden.';
        } else if (act === 'unban') {
          confirmText = 'Sperre aufheben?';
        } else if (act === 'role') {
          payload = { role: wrap.querySelector('.flv-admin-role').value };
          /* 4553: Admin nie per UI vergeben (nur MrFlammenfurz
             ist Admin, Server-403 sonst) - nur user/moderator. */
          if (payload.role === 'admin' ||
              payload.role === 'superadmin') {
            return toast('Admin ist nur Haupt-Admin MrFlammenfurz – andere bekommen keinen Admin-Rang.');
          }
          if (['user', 'moderator'].indexOf(payload.role) < 0) {
            return toast('Ungültiger Rang.');
          }
          /* Snapshot 60 (1468): gleicher Rang ist kein Vorgang. */
          if (payload.role === wrap.getAttribute('data-role')) {
            return toast('Rang ist schon „' + payload.role + '“.');
          }
          confirmText = 'Rang auf „' + payload.role + '“ setzen?';
        } else if (act === 'wallet-adjust') {
          var cRaw = wrap.querySelector('[data-adjust="coins"]').value.trim();
          var dRaw = wrap.querySelector('[data-adjust="diamonds"]').value.trim();
          /* 5657: beide Waehrungen Bruchteil + deutsche
             Tausender (1.000 / -10,5), Exponent/Hex nie.
             Voller Stand in einem Schritt bis 0 senkbar. */
          var c = cRaw ? parseAmountInput(cRaw, true) : 0,
            d = dRaw ? parseAmountInput(dRaw, true) : 0;
          if (!isFinite(c) || !isFinite(d)) {
            return toast('Beträge mit Komma/Tausender-Punkten eingeben (z. B. 1.000 oder -10,5).');
          }
          /* Snapshot 99: Senken ist erlaubt, auch eigenes
             Guthaben bis 0; negativ entscheidet/verbietet
             der Server. */
          /* Snapshot 100 (5455): kein Deckel - auch der volle
             Stand darf in einem Schritt auf 0 gesenkt werden,
             nie negativ (Server prueft). */
          if (Math.abs(c) > Number.MAX_SAFE_INTEGER ||
              Math.abs(d) > Number.MAX_SAFE_INTEGER || (!c && !d)) { /* 5657 */
            return toast('Bitte Beträge eingeben (mind. einer ≠ 0).');
          }
          var sig = id + ':' + c + ':' + d;
          if (!adminState.adjustKeys[sig]) {
            adminState.adjustKeys[sig] = idemKey('admin-adjust');
          }
          payload = { coins_delta: c, diamonds_delta: d,
            idempotency_key: adminState.adjustKeys[sig] };
          confirmText = 'Guthaben ändern: ' + (signed(c) || '0') + ' Coins, ' +
            (signed(d) || '0') + ' Diamanten? Der Stand darf 0 werden, ' +
            'aber nie negativ.';
          b._adjustSig = sig;
        }
        if (!confirm(confirmText)) return;
        /* Snapshot 52 (655): Alle Aktionen dieser Zeile sperren,
           kein Sperren+Rang+Guthaben parallel auf denselben Nutzer. */
        var rowBtns = wrap.querySelectorAll('button, select, input');
        var rowWas = [];
        rowBtns.forEach(function (x) {
          if (!x.disabled) rowWas.push(x);
          x.disabled = true;
        });
        adminState.busyIds[id] = true; /* 2469: auch neue Zeile gesperrt */
        api('/admin/users/' + id + '/' + act, { method: 'POST', body: payload })
          .then(function (r) {
            delete adminState.busyIds[id];
            /* Snapshot 66 (2070): Erfolg nur mit passendem Echo -
               Wallet komplett bzw. Nutzer mit Ziel-Zustand. Sonst
               kein 'Erledigt', Adjust-Key bleibt, Liste neu laden. */
            /* Snapshot 73 (2769/2770): Wallet-Adjust-Erfolg nur mit
               Ziel-User- + Delta-Echo exakt wie gesendet - irgendein
               Wallet beweist keine Aenderung fuer dieses Ziel. */
            var echoOk = act === 'wallet-adjust'
              ? (walletEchoOk(r.wallet) && walletEchoConsistent(r) &&
                 r.user && typeof r.user === 'object' &&
                 validId(r.user.id) && intVal(r.user.id) === id &&
                 decVal(r.coins_delta) === payload.coins_delta && /* 5657 */
                 decVal(r.diamonds_delta) === payload.diamonds_delta /* 5555 */)
              : !!(r.user && typeof r.user === 'object' &&
                   validId(r.user.id) && intVal(r.user.id) === id &&
                   (act === 'ban'
                     ? (r.user.is_banned === true || r.user.is_banned === 1)
                     : act === 'unban'
                     ? (r.user.is_banned === false || r.user.is_banned === 0)
                     : normRole(r.user.role) === payload.role));
            /* Snapshot 82 (3666): widersprechendes Ziel-/
               Delta-Echo in einem Wrapper ist kein Erfolg
               (Haupt-Admin-Sperre unveraendert). */
            var adminWrapOk = [r && r.data, r && r.result,
              r && r.response, r && r.payload].every(function (w) {
                if (!w || typeof w !== 'object') return true;
                if (w.user !== undefined &&
                    !(w.user && typeof w.user === 'object' &&
                      validId(w.user.id) &&
                      intVal(w.user.id) === id &&
                      (act === 'ban'
                        ? (w.user.is_banned === true ||
                           w.user.is_banned === 1)
                        : act === 'unban'
                        ? (w.user.is_banned === false ||
                           w.user.is_banned === 0)
                        : act === 'role'
                        ? normRole(w.user.role) === payload.role
                        : true))) return false;
                return act !== 'wallet-adjust' ||
                  ((w.coins_delta === undefined ||
                    decVal(w.coins_delta) === payload.coins_delta) && /* 5657 */
                   (w.diamonds_delta === undefined ||
                    decVal(w.diamonds_delta) ===
                      payload.diamonds_delta /* 5555 */));
              });
            /* 4959: ok:true ist Pflicht wie bei allen anderen
               Aktionen - Ziel-Echo allein ohne ok ist kein Erfolg. */
            if (!r || r.ok !== true || !echoOk || !adminWrapOk ||
                !echoNoContradiction(r, ['ok'])) {
              toast('⚠️ Server hat die Änderung nicht bestätigt – Liste wird neu geladen.');
              if (act === 'wallet-adjust' && id === Number(me.id)) loadWallet();
              loadAdminOverview(); reload();
              return;
            }
            if (b._adjustSig) delete adminState.adjustKeys[b._adjustSig];
            toast(flagTrue(r.duplicate) ? 'War schon gebucht – nicht doppelt.' : 'Erledigt.');
            if (act === 'wallet-adjust' && id === Number(me.id)) {
              walletState.seq++;
              renderWallet(r.wallet, { booked: true }); /* 2864 */
              refreshAcc('flv-tx-acc');
            }
            loadAdminOverview();
            reload();
          })
          .catch(function (e) {
            delete adminState.busyIds[id]; /* 2469 */
            /* Snapshot 67 (2170): toter Adjust-Key (Konflikt/
               unvollstaendig) wird ersetzt, sonst scheitert jede
               Wiederholung derselben Aenderung fuer immer. */
            if (b._adjustSig && (e.code === 'idempotency_conflict' ||
                e.code === 'adjustment_incomplete' ||
                e.code === 'idempotency_key_invalid')) {
              delete adminState.adjustKeys[b._adjustSig];
            }
            rowWas.forEach(function (x) { x.disabled = false; });
            toast(e.message);
          });
      });
    });
  }
  function loadAdminReports(body) {
    if (!canAdmin(state.me)) return; /* 2967 */
    var seq = accSeq(body);
    apiRetry('/moderation/reports', 2) /* 5751 */.then(function (r) {
      if (accStale(body, seq)) return;
      if (!readOk(r) || !wrapList(r, 'reports')) throw new Error('Meldungen konnten nicht geladen werden.'); /* 105/5957 */
      var seenRep = {};
      var reports = arrOf(wrapList(r, 'reports')).filter(function (rep) {
        /* Snapshot 62 (1669): dieselbe Meldung nur einmal. */
        if (!validId(rep.id)) return true;
        var k = String(intVal(rep.id));
        if (seenRep[k]) return false;
        seenRep[k] = true; return true;
      });
      body.innerHTML = reports.length ? reports.map(function (rep) {
        return '<div class="flv-admin-user"><p class="flv-note" style="margin-top:0">🚩 <b>' +
          esc(strVal(rep.reason) || 'Meldung') + '</b>' +
          (strVal(rep.context) ? ' (' + esc({ dating: 'Dating', chat: 'Chat',
            profile: 'Profil' }[rep.context] || rep.context) + ')' : '') + ' · ' +
          esc(strVal(rep.target) ? '@' + rep.target
            : (strVal(rep.target_type) || 'Inhalt') +
              (validId(rep.target_id) ? ' #' + intVal(rep.target_id) : '')) +
          ' gemeldet von @' + esc(strVal(rep.reporter) || '?') + ' · ' +
          esc(fmtDate(strVal(rep.created_at))) + '</p>' +
          (strVal(rep.details) ? '<p class="flv-note">' + esc(rep.details) + '</p>' : '') +
          '<div class="flv-row">' +
          '<button class="flv-btn sm" data-report-resolve="' + (validId(rep.id) ? intVal(rep.id) : '') +
          '" data-status="actioned"' + (validId(rep.id) ? '' : ' disabled') +
          '>Erledigt</button>' +
          '<button class="flv-btn sm alt" data-report-resolve="' + (validId(rep.id) ? intVal(rep.id) : '') +
          '" data-status="dismissed"' + (validId(rep.id) ? '' : ' disabled') +
          '>Verwerfen</button></div></div>';
      }).join('') + (isTrunc(r)
        ? '<p class="flv-note">Es werden nur die neuesten 200 Meldungen gezeigt.</p>' : '')
        : '<p class="flv-note">Keine offenen Meldungen. 👍</p>';
      body.querySelectorAll('[data-report-resolve]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (!canAdmin(state.me)) return; /* 2967 */
          var pair = body.querySelectorAll(
            '[data-report-resolve="' + b.getAttribute('data-report-resolve') + '"]');
          pair.forEach(function (x) { x.disabled = true; });
          api('/moderation/reports/' + b.getAttribute('data-report-resolve') +
              '/resolve', { method: 'POST',
                body: { status: b.getAttribute('data-status') } })
            .then(function (r) {
              /* Snapshot 68 (2269): Erfolg nur mit ok-Echo. */
              /* Snapshot 73 (2769): echoet der Server report_id/
                 status, muessen sie exakt passen (Backend echoet
                 aktuell nur ok - Pflicht-Echo ist KI8-Aufgabe). */
              if (!r || r.ok !== true ||
                  !echoNoContradiction(r, ['ok']) ||
                  (r.report_id !== undefined &&
                   intVal(r.report_id) !==
                     Number(b.getAttribute('data-report-resolve'))) ||
                  (r.status !== undefined &&
                   r.status !== b.getAttribute('data-status'))) {
                throw new Error('Server hat das Schließen nicht bestätigt.');
              }
              toast('Meldung geschlossen.'); loadAdminOverview();
              loadAdminReports(body);
            })
            .catch(function (e) {
              pair.forEach(function (x) { x.disabled = false; });
              toast(e.message);
            });
        });
      });
    }).catch(function (e) { if (!accStale(body, seq)) accFail(body, e); });
  }
  function loadAdminMod(body) {
    if (!canAdmin(state.me)) return; /* 2967 */
    var seq = accSeq(body);
    apiRetry('/admin/moderation', 2) /* 5751 */.then(function (r) {
      if (accStale(body, seq)) return;
      if (!readOk(r) || !wrapList(r, 'warnings') || /* 105/5957 */
          !wrapList(r, 'strikes') ||
          !wrapList(r, 'appeals')) { /* 5855 */
        throw new Error('Moderation konnte nicht geladen werden.');
      }
      /* Snapshot 62 (1669): Dubletten (gleiche Nr.) nur einmal. */
      var dedupeById = function (arr) {
        var seenIds = {};
        return arrOf(arr).filter(function (x) {
          if (!validId(x.id)) return true;
          var k = String(intVal(x.id));
          if (seenIds[k]) return false;
          seenIds[k] = true; return true;
        });
      };
      var warnings = dedupeById(wrapList(r, 'warnings')),
          strikes = dedupeById(wrapList(r, 'strikes')),
          appeals = dedupeById(wrapList(r, 'appeals'));
      var isMainMod = function (uid, uname) {
        /* Snapshot 70 (2470): Sperre auch ueber die bekannte
           Haupt-Admin-ID, falls der Name in der Zeile fehlt.
           Snapshot 75 (2968): eigene Zeile ist der Haupt-Admin
           (Panel sieht nur er), auch ohne Name/mainIds. */
        return mainNameKey(uname) === 'mrflammenfurz' ||
          (validId(uid) && !!adminState.mainIds[intVal(uid)]) ||
          (validId(uid) && state.me && validId(state.me.id) &&
           intVal(uid) === intVal(state.me.id) && isMainAdminName());
      };
      var seen = {}, revokeBtn = function (uid, uname) {
        /* Snapshot 69 (2370): Haupt-Admin auch in der Mod-Liste
           gesperrt fuer andere (Panel sieht nur er selbst). */
        if (isMainMod(uid, uname)) {
          return '<span class="flv-note">🛡️ Haupt-Admin</span>';
        }
        if (seen[uid]) return '';
        seen[uid] = true;
        return '<button class="flv-btn sm alt" data-mod-revoke="' + Number(uid) +
          '"' + (validId(uid) ? '' : ' disabled') +
          '>Verwarnungen/Sperre aufheben</button>';
      };
      /* 155/12937 ehrlich: Server LIMIT 100/50, Zahl = gezeigt. */
      var strikesHtml155 = '<h3>Sperren (' +
        (strikes.length >= 100 ? '100+ gezeigt' : strikes.length) +
        ')</h3>' + (strikes.length ? strikes.map(function (s) {
        /* Snapshot 61 (1570): 'false' ist weder dauerhaft noch
           aufgehoben; Tage nur ganze positive Zahl. */
        var revoked = !!strVal(s.revoked_at).trim() &&
          s.revoked_at !== 'false' && !!fmtDate(s.revoked_at);
        return '<div class="flv-kv"><span>🚫 @' + esc(strVal(s.username)) + ' · ' +
          (flagTrue(s.permanent) ? 'dauerhaft'
            : validPrice(s.days) ? fmtNum(intVal(s.days)) + ' Tage' : '…') +
          (revoked ? ' · aufgehoben' : '') + '</span><b>' +
          esc(fmtDate(strVal(s.created_at)).split(',')[0]) + '</b></div>' +
          (!revoked
            ? '<div class="flv-row">' + revokeBtn(s.user_id, s.username) + '</div>' : '');
      }).join('') : '<p class="flv-note">Keine Sperren.</p>');
      /* 155/12937: Sperren auch innen zuerst, dann Einsprueche,
         Verwarnungen. revokeBtn-seen bleibt: 1 Knopf pro Nutzer. */
      var appealsHtml155 = '<h3>Einsprüche (' +
        (appeals.length >= 50 ? '50+ gezeigt' : appeals.length) +
        ')</h3>' +
        (appeals.length ? appeals.map(function (a) {
          return '<div class="flv-admin-user"><p class="flv-note" style="margin-top:0">✉️ @' +
            esc(strVal(a.username)) + ': ' + esc(strVal(a.text)) + '</p>' +
            '<div class="flv-row">' + revokeBtn(a.user_id, a.username) +
            (isMainMod(a.user_id, a.username)
              ? '' : '<button class="flv-btn sm danger" data-mod-reject="' +
            Number(a.user_id) + '"' + (validId(a.user_id) ? '' : ' disabled') +
            '>Einspruch ablehnen</button>') + '</div></div>';
        }).join('') : '<p class="flv-note">Keine offenen Einsprüche.</p>');
      var warningsHtml155 = '<h3>Verwarnungen</h3>' + (warnings.length ? warnings.map(function (w) {
        return '<div class="flv-kv"><span>@' + esc(strVal(w.username)) + ' · ' +
          esc(strVal(w.category)) + ' · ' + esc(strVal(w.status)) + '</span><b>' +
          esc(fmtDate(strVal(w.created_at)).split(',')[0]) + '</b></div>' +
          (w.status === 'active'
            ? '<div class="flv-row">' + revokeBtn(w.user_id, w.username) + '</div>' : '');
      }).join('') : '<p class="flv-note">Keine Verwarnungen.</p>');
      body.innerHTML = strikesHtml155 + appealsHtml155 +
        warningsHtml155;
      var lockModBtns = function () {
        /* Snapshot 69 (2369, Nachpruefung): nur vorher freie
           Knoepfe spaeter wieder freigeben - ein Knopf mit
           kaputter Nutzer-ID bleibt gesperrt. */
        var all = Array.prototype.slice.call(body.querySelectorAll(
          '[data-mod-reject],[data-mod-revoke]'))
          .filter(function (x) { return !x.disabled; });
        all.forEach(function (x) { x.disabled = true; });
        return all;
      };
      body.querySelectorAll('[data-mod-reject]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (!canAdmin(state.me)) return; /* 2967 */
          if (!confirm('Einspruch wirklich ablehnen? Verwarnungen/Sperre ' +
              'bleiben bestehen, der Nutzer kann neu Einspruch einlegen.')) return;
          /* Snapshot 69 (2369): Ablehnen+Aufheben nicht parallel. */
          var modBtns = lockModBtns();
          api('/admin/moderation/appeal-reject', { method: 'POST', body: {
            user_id: Number(b.getAttribute('data-mod-reject')) } })
            .then(function (r) {
              /* Snapshot 73 (2769): user_id-Echo, falls vorhanden,
                 muss das Ziel sein (Pflicht-Echo: KI8). */
              if (!r || r.ok !== true ||
                  !echoNoContradiction(r, ['ok']) ||
                  wrapField(r, 'appeal_status') !== 'rejected' ||
                  (r.user_id !== undefined &&
                   intVal(r.user_id) !==
                     Number(b.getAttribute('data-mod-reject')))) {
                throw new Error('Server hat die Ablehnung nicht bestätigt.');
              }
              toast('Einspruch abgelehnt.'); loadAdminMod(body);
            })
            .catch(function (e) {
              modBtns.forEach(function (x) { x.disabled = false; });
              toast(e.message);
            });
        });
      });
      body.querySelectorAll('[data-mod-revoke]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (!canAdmin(state.me)) return; /* 2967 */
          if (!confirm('Verwarnungen/Sperre für diesen Nutzer aufheben? ' +
              'Sperre/Rangwechsel sind für den Haupt-Admin gesperrt.')) return;
          var modBtns2 = lockModBtns();
          api('/admin/moderation/revoke', { method: 'POST', body: {
            user_id: Number(b.getAttribute('data-mod-revoke')) } })
            .then(function (r) {
              /* Snapshot 68 (2270): still_banned ehrlich zeigen -
                 manuelle Sperre bleibt bestehen. */
              if (!r || r.ok !== true ||
                  !echoNoContradiction(r, ['ok']) ||
                  typeof r.still_banned !== 'boolean' ||
                  (r.user_id !== undefined &&
                   intVal(r.user_id) !==
                     Number(b.getAttribute('data-mod-revoke')))) {
                throw new Error('Server hat das Aufheben nicht bestätigt.');
              }
              toast(r.still_banned
                ? 'Verwarnungen aufgehoben – manuelle Sperre bleibt bestehen.'
                : 'Aufgehoben.');
              loadAdminMod(body); loadAdminOverview(); /*155/12938*/
            })
            .catch(function (e) {
              modBtns2.forEach(function (x) { x.disabled = false; });
              toast(e.message);
            });
        });
      });
    }).catch(function (e) { if (!accStale(body, seq)) accFail(body, e); });
  }
  /* Snapshot 79 (3369): Admin-Protokoll ohne private Daten -
     sensible Schluessel UND Werte (Koordinaten/E-Mail/IBAN/IP/
     lange Tokens) redigieren, tiefe Verschachtelung wird nie
     roh gezeigt, Schluessel mit privaten Daten ebenso wenig. */
  function auditDetailsText(raw) {
    /* Snapshot 80 (3468): auch gps/geo/location/position,
       Geraete-Fingerabdruck und User-Agent sind privat. */
    /* Snapshot 83 (3769): auch dob/bic/swift/Kontonummer/
       Gehalt/Steuer-ID sind privat. */
    /* 5058: auch ort/wohn/street/postleitzahl/gemeinde u. a. */
    var sensKey = /(^|[^a-z])(lat|lon|lng|coords?|coordinates?|latitude|longitude|pin|otp|cvv|cvc|ip|auth|gps|geo|ua|dob|bic|swift|ssn|ort|wohn)([^a-z]|$)|standort|wohnort|zielort|arbeitsort|schulort|urlaubsort|heimatort|stadt|city|adresse|address|anschrift|strasse|straße|street|hausnummer|hausnr|plz|postleitzahl|postal|postcode|zip|location|position|heimat|gemeinde|landkreis|bundesland|district|village|residence|town|place|region|e-?mail|mailadresse|passwor|passwort|token|secret|geheim|api[-_]?key|session|cookie|authorization|telefon|phone|handy|mobil|whatsapp|geburt|birth|iban|bank|konto|account[-_]?(number|id|nr)|salary|gehalt|income|einkommen|kreditkarte|card[-_]?(number|id)|ausweis|passport|steuer|tax[-_]?id|fingerprint|user[-_ ]?agent|device[-_]?(id|name)/i; /* 5159 */
    var scrub = function (t) {
      return String(t)
        /* 3669: IBAN (auch klein) vor der Telefon-Regel,
           sonst frisst diese die Mitte und Anfang bleibt. */
        .replace(/\b[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]{4}){3,7}(?:[ ]?[A-Z0-9]{1,3})?\b/gi, '•••')
        /* 3468: Koordinaten auch mit 2 Nachkommastellen,
           Strasse+Hausnummer, PLZ+Ort, Telefon und IPv6 im
           Freitext (unverdaechtiger Schluessel) redigieren. */
        .replace(/-?\d{1,3}[.,]\d{2,}\s*[,;/ ]\s*-?\d{1,3}[.,]\d{2,}/g,
          '•••')
        /* 5058: grobe Koordinaten mit 1 Stelle (50,9 / 10,3)
           sind Standort wie die genauen. */
        .replace(/-?\d{1,3}[.,]\d\s*[,;/]\s*-?\d{1,3}[.,]\d\b/g,
          '•••')
        /* 5159: grobe Koordinaten auch mit Leerzeichen
           ('50,9 10,3') und 'Bahnhofstr 5' ohne Punkt. */
        .replace(/-?\d{1,3}[.,]\d{1,}\s+-?\d{1,3}[.,]\d{1,}\b/g,
          '•••')
        .replace(/\b\S*str\s+\d+[a-z]?\b/gi, '•••')
        /* Snapshot 82 (3669): Strasse auch ohne Hausnummer,
           Geburtsdatum und PLZ mit Label sind privat. */
        .replace(/\b\S*(straße|strasse|chaussee|allee|gasse|weg|platz|damm|ufer|steig)(\s+\d+[a-z]?)?\b/gi,
          '•••')
        .replace(/\b\d{2}\.\d{2}\.\d{4}\b/g, '•••')
        /* Snapshot 84 (3869): Geburtsdatum ohne fuehrende
           Null, 'Hauptstr. 5' und Token-Wert im Freitext
           sind privat wie die langen Formen. */
        .replace(/\b\d{1,2}\.\d{1,2}\.\d{4}\b/g, '•••')
        .replace(/\b\S*str\.\s*\d+[a-z]?\b/gi, '•••')
        .replace(/\b(token|passwort|password|secret|pin|otp)\s*:\s*\S+/gi, '•••')
        /* Snapshot 85 (3969): Sozialversicherungs-/Steuer-
           nummer, Ausweis-/Passnummer, Geburtsort und
           'Passwort ist ...' im Freitext sind privat. */
        .replace(/\b(sozialversicherungsnummer|sozialversicherung|steuernummer|steuer-id|personalausweis|reisepass|ausweisnummer|passnummer|geburtsort)\s*:?\s*\S+/gi, '•••')
        .replace(/\b(passwort|password|secret|token)\s+(ist|is|lautet)\s+\S+/gi, '•••')
        /* 3769: ISO-Geburtsdatum, Karten-Nr., BIC mit Label,
           Grad-Koordinaten und 'Am Markt 3' im Freitext. */
        .replace(/\b\d{4}-\d{2}-\d{2}\b/g, '•••')
        .replace(/\b(?:\d{4}[ -]){3}\d{4}\b/g, '•••')
        .replace(/\b(bic|swift)\s*:?\s*[A-Z0-9]{8,11}\b/gi, '•••')
        .replace(/-?\d{1,3}[.,]\d+\s*°\s*[NSOW]?\s*[,;/]\s*-?\d{1,3}[.,]\d+\s*°?\s*[NSOW]?/gi, '•••')
        .replace(/\b(am|im|an der|auf dem|in der)\s+[A-ZÄÖÜ]\S*\s+\d+[a-z]?\b/gi, '•••')
        .replace(/\b(plz|postleitzahl)\s*:?\s*\d{5}\b/gi, '•••')
        .replace(/\b\d{5}\s+[A-ZÄÖÜ][a-zäöüß]+/g, '•••')
        .replace(/(?:(?:\+\d{1,3}|00\d{1,3})[\s/-]?\d{2,4}|\(0\d+\)|0\d{2,4})[\s/-]?\d[\d\s/-]{4,}\d/g,
          '•••')
        .replace(/\b(?:[0-9a-f]{0,4}:){2,7}[0-9a-f]{0,4}\b/gi,
          function (m) {
            return /[a-f]|::/i.test(m) ? '•••' : m;
          })
        .replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g, '•••')
        .replace(/\b[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]{4}){3,7}(?:[ ]?[A-Z0-9]{1,3})?\b/gi, '•••')
        .replace(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g, '•••')
        .replace(/\b[A-Za-z0-9_-]{40,}\b/g, '•••');
    };
    var cleanVal = function (v, depth) {
      /* 5159: Zahlenpaar [50.123, 10.456] ist eine Koordinate,
         auch unter harmlosem Schluessel ('werte'). */
      if (Array.isArray(v) && v.length === 2 &&
          v.every(function (x) {
            return typeof x === 'number' && isFinite(x) &&
              Math.abs(x) <= 180 && x % 1 !== 0;
          })) return '•••';
      if (v && typeof v === 'object') {
        if (depth >= 3) return '•••';
        if (Array.isArray(v)) {
          return v.map(function (x) { return cleanVal(x, depth + 1); });
        }
        var o = {};
        Object.keys(v).forEach(function (kk) {
          o[sensKey.test(kk) || scrub(kk) !== kk ? '•••' : kk] =
            sensKey.test(kk) ? '•••' : cleanVal(v[kk], depth + 1);
        });
        return o;
      }
      return typeof v === 'string' ? scrub(v) : v;
    };
    try {
      var parsed = raw && typeof raw === 'object'
        ? raw : JSON.parse(strVal(raw) || '{}');
      if (!parsed || typeof parsed !== 'object' ||
          Array.isArray(parsed)) parsed = {};
      return Object.keys(parsed).map(function (k) {
        var v = sensKey.test(k) ? '•••' : cleanVal(parsed[k], 0);
        var key = scrub(k) !== k ? '•••' : k;
        return key + ': ' + (v && typeof v === 'object'
          ? JSON.stringify(v) : String(v));
      }).join(', ');
    } catch (e) {
      return scrub(strVal(raw));
    }
  }
  function loadAdminAudit(body) {
    if (!canAdmin(state.me)) return; /* 2967 */
    var seq = accSeq(body);
    apiRetry('/admin/audit', 2) /* 5751 */.then(function (r) {
      if (accStale(body, seq)) return;
      if (!readOk(r) || !wrapList(r, 'audit')) throw new Error('Protokoll konnte nicht geladen werden.'); /* 105/5957 */
      var seenAudit = {};
      var rows = arrOf(wrapList(r, 'audit')).filter(function (a) {
        if (!validId(a.id)) return true;
        var k = String(intVal(a.id));
        if (seenAudit[k]) return false;
        seenAudit[k] = true; return true;
      });
      body.innerHTML = (rows.length ? rows.map(function (a) {
        var details = auditDetailsText(a.details); /* 3369 */
        return '<div class="flv-kv"><span>' +
          esc(auditDetailsText(strVal(a.action))) + /* 5058 */
          (strVal(a.actor_username) ? ' von @' + esc(a.actor_username) : '') +
          (validId(a.target_user_id)
            ? ' → Nutzer #' + intVal(a.target_user_id) : '') +
          (details ? '<br><small>' + esc(details) + '</small>' : '') +
          '</span><b>' + esc(fmtDate(strVal(a.created_at))) + '</b></div>';
      }).join('') + (isTrunc(r)
        ? '<p class="flv-note">Es werden nur die neuesten 200 Einträge gezeigt.</p>' : '')
        : '<p class="flv-note">Noch keine Admin-Aktionen protokolliert.</p>');
    }).catch(function (e) { if (!accStale(body, seq)) accFail(body, e); });
  }
  function navSyncAccordions() {
    root.querySelectorAll('#flv-view-profile details.flv-acc')
      .forEach(function (d) {
        if (!d.id) return;
        if (d.open) navPush('acc:' + d.id, 'profile', function () {
          d.open = false;
          navRemove('acc:' + d.id);
          var sum = d.querySelector('summary');
          if (sum) sum.focus({ preventScroll: true });
        }, function () {
          return document.contains(d) && d.open;
        });
        else navRemove('acc:' + d.id);
      });
  }
  /* 146 Zusatz: Invite/Tipps/Dezent/DSGVO/Creator/Refund +
     Admin KPI/Flags/Live/Retention/Fehler-Monitoring.
     Nur Server-Zahlen, null/unbekannt nie als 0 zeigen. */
  function num146(v) {
    return (typeof v === 'number' && isFinite(v))
      ? v.toLocaleString('de-DE') : '…';
  }
  function count153(v) { /*153/12288 keine Fake-/Minus-/Bruch-Zahlen*/
    return Number.isSafeInteger(v) && v >= 0
      ? v.toLocaleString('de-DE') : '…';
  }
  function loadZusatz146(body) {
    var seq = accSeq(body);
    Promise.all([
      api('/me/referral').catch(function (e) { return { error: e }; }),
      api('/me/profile-tips').catch(function (e) { return { error: e }; }),
      api('/me/privacy').catch(function (e) { return { error: e }; }),
      api('/wallet/refunds').catch(function (e) { return { error: e }; })
    ]).then(function (r) {
      if (accStale(body, seq)) return;
      var ref = r[0], tips = r[1], priv = r[2], refunds = r[3];
      var html = '';
      if (ref && !ref.error && /^[A-Z0-9-]{4,32}$/.test(ref.code || '') &&
          ref.invite_link ===
            'https://flivanto.pages.dev/?ref=' + ref.code) { /*153 Code/Link echt*/
        html += '<h3>🎁 Freunde einladen</h3>' +
          '<p class="flv-note">' + esc(ref.rule || '') + '</p>' +
          kvRow('Dein Code', ref.code) +
          kvRow('Belohnung', count153(ref.reward_coins) + ' Coins' +
            (ref.reward_active === true ? '' : ' (gerade nicht aktiv)')) +
          kvRow('Offen / bestätigt', count153(ref.pending) + ' / ' +
            count153(ref.rewarded)) +
          kvRow('Verdient', count153(ref.coins_earned) + ' Coins') +
          '<div class="flv-row"><button class="flv-btn" ' +
          'id="flv-ref-share146">Invite-Link teilen</button></div>';
      } else {
        html += '<p class="flv-note">🎁 Einladen lädt gerade nicht.</p>';
      }
      if (tips && !tips.error && tips.enabled) {
        html += '<h3>✨ Profil-Tipps (' +
          num146(tips.completeness_percent) + ' % komplett)</h3>' +
          /*147 ehrlich regelbasiert, keine KI*/
          '<p class="flv-note">' +
          esc(tips.note || 'Regelbasiert aus echten Feldern, keine KI.') +
          '</p>' +
          (arrOf(tips.fields).map(function (f) {
            return kvRow((f.done ? '✅ ' : '⬜ ') + f.label,
              f.done ? 'da' : 'offen');
          }).join('')) +
          (Array.isArray(tips.tips) && tips.tips.length
            ? '<p class="flv-note">' + tips.tips.map(esc).join('<br>') + '</p>'
            : '<p class="flv-note">✅ Profil komplett.</p>');
      }
      if (priv && !priv.error) {
        html += '<h3>🕶️ Dezent-Modus &amp; Datenschutz</h3>' +
          '<label class="flv-check"><input type="checkbox" ' +
          'id="flv-discreet146"' + (priv.discreet_mode ? ' checked' : '') +
          (priv.discreet_available ? '' : ' disabled') +
          '> Dezent-Modus (Profil privat, Dating versteckt, Matches pausiert)</label>' + /*147*/
          '<p class="flv-note">Daten-Download: unten „Meine Daten ' +
          'exportieren“ (JSON; gekürzte/fehlende Bereiche stehen ' +
          'in der Datei, Standort nur grob als Raster-Stand ohne ' +
          'Koordinaten). Konto löschen: unten mit Passwort + ' +
          'LÖSCHEN, danach sind Konto, Sitzungen und lokale ' +
          'Entwürfe auf diesem Gerät weg. Standort gibt es nur ' +
          'grob im Dating-Swipe, nie exakt.</p>' +
          '<h3>🧹 Löschfristen</h3>' +
          arrOf(priv.retention).map(function (x) {
            return kvRow(x.data, x.rule);
          }).join('') +
          '<h3>🎬 Creator</h3><p class="flv-note">' +
          esc((priv.creator && priv.creator.message) ||
            'Creator-Auszahlung ist nicht aktiv.') + '</p>' +
          arrOf(priv.creator && priv.creator.prepared_steps).map(function (s) {
            return kvRow((s && s.done ? '✅ ' : '⬜ ') +
              esc(s && s.step || ''), s && s.done ? 'fertig' : 'offen');
          }).join(''); /*147/10155 vorbereitet, nichts aktiv*/
      }
      if (refunds && !refunds.error) {
        var list = arrOf(refunds.purchases);
        html += '<h3>↩️ Coin-Erstattung</h3>' +
          '<p class="flv-note">' + esc(refunds.note || '') + '</p>' +
          (list.length ? list.map(function (p) {
            return '<div class="flv-row"><span>' + esc(p.item_id) +
              ' · ' + num146(p.price_amount) + ' ' +
              esc(p.pay_currency) + '</span>' +
              (p.refundable
                ? '<button class="flv-btn sm alt" data-refund146="' +
                  p.id + '">Coins zurück</button>'
                : '<span class="flv-note">' +
                  esc(p.refund_status || 'nicht erstattbar') +
                  '</span>') + '</div>';
          }).join('') : '<p class="flv-note">Keine Käufe.</p>');
      }
      body.innerHTML = html || '<p class="flv-note">Gerade nicht verfügbar.</p>';
      var share = body.querySelector('#flv-ref-share146');
      if (share && ref && ref.invite_link) {
        share.addEventListener('click', function () {
          var text = 'Komm zu Flivanto: ' + ref.invite_link +
            ' (Code ' + ref.code + ')';
          if (navigator.share) {
            navigator.share({ title: 'Flivanto', text: text,
              url: ref.invite_link }).catch(function (e) {
              if (e && e.name === 'AbortError') return;
              if (navigator.clipboard) navigator.clipboard.writeText(text)
                .then(function () { toast('Invite-Link kopiert.'); })
                .catch(function () { toast(text); });
              else toast(text);
            }); /*147/10156 Teilen-Fehler ehrlich kopieren*/
          } else if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(function () {
              toast('Invite-Link kopiert.');
            }).catch(function () { toast(text); });
          } else toast(text);
        });
      }
      var disc = body.querySelector('#flv-discreet146');
      if (disc) disc.addEventListener('change', function () {
        var want = disc.checked; disc.disabled = true;
        api('/me/privacy', { method: 'POST',
          body: { discreet_mode: want } }).then(function (res) {
          if (!echoOk(res) || res.discreet_mode !== want)
            throw new Error('Server hat den Dezent-Modus nicht bestätigt.');
          toast(res.message || 'Gespeichert.');
          /*148/10227: Sichtbarkeits-Auswahl zeigt sonst den
            alten Stand neben dem neuen Dezent-Stand. */
          refreshAcc('flv-vis-acc');
        }).catch(function (e) {
          disc.checked = !want; toast(e.message);
        }).then(function () { disc.disabled = false; });
      });
      body.querySelectorAll('[data-refund146]').forEach(function (b) {
        b.addEventListener('click', function () {
          b.disabled = true;
          api('/wallet/refund', { method: 'POST',
            body: { purchase_id: Number(b.getAttribute('data-refund146')) } })
            .then(function (res) {
              if (!echoOk(res)) throw new Error('Erstattung nicht bestätigt.');
              toast('↩️ ' + num146(res.refunded_coins) +
                ' Coins zurückgebucht.');
              refreshAcc('flv-zusatz146-acc');
              refreshAcc('flv-tx-acc');
            }).catch(function (e) {
              b.disabled = false; toast(e.message);
            });
        });
      });
    }).catch(function (e) { accFail(body, e); });
  }
  function kpiRows146(obj, labels) {
    return labels.map(function (pair) {
      var v = obj ? obj[pair[0]] : null;
      /* 153/12217+155/12927: null = nicht verfuegbar ('–',
         keine Fake-0); Minus/Bruch-Zähler und Prozent
         ausserhalb 0–100 sind Widerspruch, nie anzeigen. */
      var pct = /%|percent/.test(pair[0]);
      var ok = pct
        ? (typeof v === 'number' && isFinite(v) && v >= 0 && v <= 100)
        : (Number.isSafeInteger(v) && v >= 0);
      return kvRow(pair[1], ok
        ? v.toLocaleString('de-DE') + (pct ? ' %' : '') : '–');
    }).join('');
  }
  function loadAdminKpi146(body) {
    if (!canAdmin(state.me)) return; /*155/12927 Admin versteckt*/
    var seq = accSeq(body);
    api('/admin/kpi').then(function (r) {
      /*155/12927 Konto-Wechsel: KPI nie ins fremde Konto malen*/
      if (accStale(body, seq) || !canAdmin(state.me)) return;
      if (!readOk(r)) throw new Error('KPI konnte nicht geladen werden.');
      body.innerHTML = '<p class="flv-note">' + esc(r.note || '') + '</p>' +
        '<h3>Onboarding</h3>' + kpiRows146(r.onboarding, [
          ['registered', 'Registriert (echt)'], ['verified', 'Bestätigt'],
          ['verified_percent', 'Bestätigt %'],
          ['dating_profiles', 'Dating-Profile'],
          ['dating_percent_of_verified', 'Dating % von bestätigt'],
          ['with_avatar', 'Mit Profilbild'],
          ['test_bots', '🤖 Test-Bots (getrennt, nicht in echt)']]) +
        '<h3>Match &amp; Chat</h3>' + kpiRows146(r.match, [
          ['matches_total', 'Matches gesamt'],
          ['matches_active', 'Matches aktiv'], ['likes', 'Likes'],
          ['super_likes', 'davon Super-Likes']]) +
        kpiRows146(r.chat, [
          ['match_messages', 'Match-Nachrichten'],
          ['room_messages', 'Raum-Nachrichten'],
          ['active_senders_7d', 'Aktive Sender 7 Tage'],
          ['active_senders_30d', 'Aktive Sender 30 Tage']]) +
        '<h3>Retention &amp; Conversion</h3>' +
        kpiRows146(r.retention, [
          ['cohort_registered_7d_ago', 'Kohorte ≥7 Tage'],
          ['active_last_7d', 'Aktiv letzte 7 Tage'],
          ['retention_7d_percent', 'Retention 7 Tage %']]) +
        '<p class="flv-note">' +
        esc((r.retention && r.retention.definition) || '') + '</p>' +
        kpiRows146(r.conversion, [
          ['purchasers', 'Käufer (Coins/Diamanten)'],
          ['purchaser_percent_of_verified', 'Käufer % von bestätigt'],
          ['premium_active', 'Premium aktiv'],
          ['premium_percent_of_verified', 'Premium % von bestätigt'],
          ['referrals_pending', 'Invite offen'],
          ['referrals_rewarded', 'Invite belohnt']]) +
        kpiRows146(r.live, [['live_now', 'Live jetzt (echt)'],
          ['live_now_test_bots', 'Live jetzt 🤖 Test-Bots']]) +
        kpiRows146(r.support, [['support_open', 'Support offen (echt)'],
          ['support_open_test_bots', 'Support offen 🤖 Test-Bots'],
          ['reports_open', 'Meldungen offen (echt)']]) +
        kvRow('Stand', fmtDate(strVal(r.generated_at)) || '–') +
        kvRow('Echtgeld', (r.real_money &&
          r.real_money.enabled === true) ? 'aktiv' : 'AUS') +
        '<p class="flv-note">' +
        esc((r.real_money && r.real_money.note) || '') + '</p>'; /*155/12928*/
    }).catch(function (e) {
      if (!accStale(body, seq) && canAdmin(state.me)) accFail(body, e);
    });
  }
  function loadAdminFlags146(body) {
    var seq = accSeq(body);
    api('/admin/feature-flags').then(function (r) {
      if (accStale(body, seq)) return;
      body.innerHTML = '<p class="flv-note">' + esc(r.note || '') + '</p>' +
        arrOf(r.flags).map(function (f) {
          return '<div class="flv-row"><span><b>' + esc(f.key) +
            '</b> ' + (f.enabled ? 'an' : 'aus') + ' · Rollout ' +
            num146(f.rollout_percent) + ' % · A ' + num146(f.assigned_a) +
            ' / B ' + num146(f.assigned_b) + '</span></div>' +
            '<div class="flv-row">' +
            '<button class="flv-btn sm alt" data-flag146="' + esc(f.key) +
            '" data-on="1">An 100 %</button>' +
            '<button class="flv-btn sm alt" data-flag146="' + esc(f.key) +
            '" data-on="0">Aus</button></div>';
        }).join('');
      body.querySelectorAll('[data-flag146]').forEach(function (b) {
        b.addEventListener('click', function () {
          var on = b.getAttribute('data-on') === '1';
          b.disabled = true;
          api('/admin/feature-flags', { method: 'POST', body: {
            key: b.getAttribute('data-flag146'), enabled: on,
            rollout_percent: on ? 100 : 0 } }).then(function (res) {
            if (!echoOk(res)) throw new Error('Flag nicht bestätigt.');
            toast('🚩 Flag gespeichert.');
            refreshAcc('flv-admin-flags146-acc');
          }).catch(function (e) {
            b.disabled = false; toast(e.message);
          });
        });
      });
    }).catch(function (e) { accFail(body, e); });
  }
  function loadAdminLive146(body) {
    var seq = accSeq(body);
    api('/admin/live').then(function (r) {
      if (accStale(body, seq)) return;
      var rooms = arrOf(r.rooms);
      body.innerHTML = r.live_unavailable
        ? '<p class="flv-note">Live gerade nicht verfügbar.</p>'
        : (rooms.length ? rooms.map(function (room) {
            return '<div class="flv-row"><span>' +
              (room.stale ? '⚪ Alt (kein Heartbeat) ' : '🔴 ') +
              esc(room.title) +
              ' · @' + esc(room.host) +
              (room.host_is_test_bot ? ' 🤖 Test-Bot' : '') + ' · ' +
              num146(room.participants) + ' dabei' +
              (room.participants_test_bots
                ? ' + ' + num146(room.participants_test_bots) +
                  ' 🤖' : '') + ' · ' +
              num146(room.gift_coins) + ' Gift-Coins</span>' + /* 147 */
              '<button class="flv-btn sm danger" data-live-end146="' +
              esc(room.id) + '">Beenden</button></div>';
          }).join('')
          : '<p class="flv-note">Kein Live läuft gerade.</p>');
      body.querySelectorAll('[data-live-end146]').forEach(function (b) {
        b.addEventListener('click', function () {
          b.disabled = true;
          api('/admin/live/' +
            encodeURIComponent(b.getAttribute('data-live-end146')) +
            '/end', { method: 'POST', body: {} }).then(function (res) {
            if (!echoOk(res) || !res.ended)
              throw new Error('Live-Beenden nicht bestätigt.');
            toast('Live beendet.');
            refreshAcc('flv-admin-live146-acc');
          }).catch(function (e) {
            b.disabled = false; toast(e.message);
          });
        });
      });
    }).catch(function (e) { accFail(body, e); });
  }
  function loadAdminRetention146(body) {
    var seq = accSeq(body);
    Promise.all([
      api('/admin/retention').catch(function (e) { return { error: e }; }),
      api('/admin/error-monitoring').catch(function (e) {
        return { error: e }; })
    ]).then(function (r) {
      if (accStale(body, seq)) return;
      var ret = r[0], mon = r[1];
      body.innerHTML =
        arrOf(ret.retention).map(function (x) {
          return kvRow(x.data, x.rule);
        }).join('') +
        '<div class="flv-row"><button class="flv-btn" ' +
        'id="flv-retention-run146">Fristen jetzt ausführen</button></div>' +
        '<p class="flv-note" id="flv-retention-out146"></p>' +
        '<h3>🧾 Fehler-Monitoring</h3>' +
        (mon && !mon.error
          ? kvRow('Fehlerdateien im Support',
              num146(mon.fehlerdatei_total)) +
            Object.keys(mon.by_status || {}).map(function (k) {
              return kvRow('Status ' + k, num146(mon.by_status[k]));
            }).join('') +
            '<p class="flv-note">' + esc(mon.note || '') + '</p>'
          : '<p class="flv-note">Monitoring lädt gerade nicht.</p>');
      var btn = body.querySelector('#flv-retention-run146');
      if (btn) btn.addEventListener('click', function () {
        btn.disabled = true;
        api('/admin/retention/run', { method: 'POST', body: {} })
          .then(function (res) {
            if (!echoOk(res)) throw new Error('Lauf nicht bestätigt.');
            var out = body.querySelector('#flv-retention-out146');
            if (out) out.textContent = 'Gelöscht: ' +
              Object.keys(res.deleted || {}).map(function (k) {
                return k + ' ' + num146(res.deleted[k]);
              }).join(' · ');
            toast('🧹 Löschfristen ausgeführt.');
          }).catch(function (e) { toast(e.message); })
          .then(function () { btn.disabled = false; });
      });
    }).catch(function (e) { accFail(body, e); });
  }

  /* 154: Sicherheit/Meta/Echtgeld/BugCluster echt vom Server.
     null = nicht verfuegbar ('–'), nie Fake-0. Echtgeld AUS. */
  function loadAdminSecurity154(body) {
    if (!canAdmin(state.me)) return;
    var seq = accSeq(body);
    api('/admin/security').then(function (r) {
      if (accStale(body, seq) || !canAdmin(state.me)) return;
      if (!readOk(r)) throw new Error('Sicherheit konnte nicht geladen werden.');
      var m = r.moderation || {}, s = r.security || {},
        a = r.audit || {}, k = r.kennzahlen || {},
        meta = r.meta || {}, money = meta.real_money || {};
      var clusters = Array.isArray(r.bug_clusters)
        ? r.bug_clusters : null;
      var clusterScan155 = (r.bug_cluster_scan
        && typeof r.bug_cluster_scan === 'object')
        ? r.bug_cluster_scan : null; /* 155/KI49 */
      body.innerHTML =
        '<p class="flv-note">' + esc(r.note || '') + '</p>' +
        '<h3>🛡️ Moderation</h3>' +
        kvRow('Meldungen offen (echt)', count153(m.reports_open)) +
        kvRow('Chatraum-Meldungen offen', count153(m.chat_room_reports_open)) +
        kvRow('Live-Meldungen 7 Tage', count153(m.live_reports_7d)) +
        kvRow('Verwarnungen aktiv / 30 Tage',
          count153(m.warnings_active) + ' / ' + count153(m.warnings_30d)) +
        kvRow('Strikes aktiv', count153(m.strikes_active)) +
        kvRow('Einsprüche offen', count153(m.appeals_open)) +
        kvRow('Gesperrt / pausiert (echt)',
          count153(m.banned_real) + ' / ' + count153(m.suspended_real)) +
        kvRow('Support offen (echt)', count153(m.support_open)) +
        '<h3>🔐 Sicherheit</h3>' +
        kvRow('E-Mail offen (echt)', count153(s.unverified_real)) +
        kvRow('Deaktiviert (echt)', count153(s.deactivated_real)) +
        kvRow('Moderatoren', count153(s.moderators)) +
        kvRow('Fremde Admin-Flags (muss 0 sein)',
          count153(s.foreign_admin_flags)) +
        kvRow('Fremder Admin-Modus AN (muss 0 sein)',
          count153(s.foreign_admin_mode_on)) +
        kvRow('Login-Versuche 24 Std.', count153(s.login_attempts_24h)) +
        kvRow('Aktive Sitzungen (echt)',
          count153(s.active_sessions_real)) +
        '<p class="flv-note">' + esc(s.admin_note || '') + '</p>' +
        firewallHtml(r.security ? { firewall: s.firewall } : r) +
        '<h3>📜 Audit</h3>' +
        kvRow('Einträge gesamt / 24 Std. / 7 Tage',
          count153(a.total) + ' / ' + count153(a.last_24h) +
          ' / ' + count153(a.last_7d)) +
        kvRow('Letzter Eintrag', fmtDate(strVal(a.last_at)) || '–') +
        (Array.isArray(a.by_action_7d) && a.by_action_7d.length
          ? a.by_action_7d.map(function (x) {
              return kvRow('· ' + strVal(x.action),
                count153(x.count_7d) + '× in 7 Tagen');
            }).join('') : '') +
        '<h3>📊 Kennzahlen</h3>' +
        kvRow('Nutzer echt / bestätigt',
          count153(k.users_real) + ' / ' + count153(k.verified_real)) +
        kvRow('🤖 Test-Bots (getrennt)', count153(k.test_bots)) +
        kvRow('Live jetzt / Matches aktiv',
          count153(k.live_now) + ' / ' + count153(k.matches_active)) +
        '<h3>🧩 BugCluster (offen, gleicher Fehler = ein Fingerprint)</h3>' +
        (clusterScan155 && clusterScan155.truncated === true
          ? '<p class="flv-note">⚠️ ' +
            esc(strVal(clusterScan155.note)) + '</p>' : '') +
        (clusters === null
          ? '<p class="flv-note">BugCluster gerade nicht verfügbar – keine erfundene 0.</p>'
          : clusters.length ? clusters.map(function (c) {
              /* 155/KI49: Fingerprint nur in Server-Form zeigen,
                 Occurrences/Reporter/First-/Last-Seen echt,
                 fehlende Zahlen als … statt Fake-0. */
              var fp155 = /^fp_[0-9a-f]{16}$/.test(strVal(c.fingerprint))
                ? c.fingerprint : 'fp_–';
              var vers155 = (Array.isArray(c.versions) ? c.versions : [])
                .filter(function (v) { return v && strVal(v.value); })
                .map(function (v) {
                  return strVal(v.value) + '×' + count153(v.count);
                }).join(', ');
              var plats155 = (Array.isArray(c.platforms)
                  ? c.platforms : [])
                .filter(function (v) { return v && strVal(v.value); })
                .map(function (v) {
                  return strVal(v.value) + '×' + count153(v.count);
                }).join(', ');
              var ids155 = (Array.isArray(c.sample_report_ids)
                  ? c.sample_report_ids : [])
                .filter(function (id) { return intVal(id) > 0; })
                .map(function (id) { return '#' + id; }).join(' ');
              /* Alte Server-Antwort (154) ehrlich weiter zeigen. */
              var occ155 = intVal(c.occurrences) !== null
                ? c.occurrences : c.open;
              return kvRow(strVal(c.category) + ' · ' + fp155,
                count153(occ155) + '× gemeldet' +
                (intVal(c.reporters_real) !== null
                  ? ' · ' + count153(c.reporters_real) +
                    ' Nutzer echt' : '') +
                (intVal(c.test_bots) > 0
                  ? ' · davon 🤖 ' + count153(c.test_bots) : '') +
                (intVal(c.orphan_occurrences) > 0
                  ? ' · ohne Konto ' +
                    count153(c.orphan_occurrences) : '') +
                (intVal(c.occurrences_24h) !== null
                  ? ' · 24 Std. ' + count153(c.occurrences_24h) : '') +
                (intVal(c.occurrences_7d) !== null
                  ? ' · 7 Tage ' + count153(c.occurrences_7d) : '') +
                (intVal(c.error_occurrences_reported) > 0
                  ? ' · Fehler lokal ' +
                    count153(c.error_occurrences_reported) + '×' : '') +
                (fmtDate(strVal(c.first_seen_at))
                  ? ' · zuerst ' + fmtDate(strVal(c.first_seen_at))
                  : '') +
                (fmtDate(strVal(c.last_seen_at))
                  ? ' · zuletzt ' + fmtDate(strVal(c.last_seen_at))
                  : '') +
                (vers155 ? ' · Versionen ' + vers155 +
                  (intVal(c.versions_total) > 5
                    ? ' (+' + (intVal(c.versions_total) - 5) +
                      ' weitere)' : '') : '') +
                (plats155 ? ' · ' + plats155 : '') +
                (ids155 ? ' · Meldung ' + ids155 : ''));
            }).join('')
          : '<p class="flv-note">Keine offenen Bug-Reports. ✅</p>') +
        '<h3>🧾 Meta &amp; Echtgeld</h3>' +
        kvRow('App-Version (Server)', strVal(meta.app_version) || '–') +
        kvRow('Bestätigungs-Mail bereit',
          meta.email_verification_ready === true ? 'ja' : '–') +
        kvRow('Echtgeld-Aufladung',
          money.topup_enabled === true ? 'aktiv' : 'AUS') +
        kvRow('Creator-Auszahlung',
          money.payout_enabled === true ? 'aktiv' : 'AUS') +
        kvRow('Zahlungsanbieter verbunden',
          money.provider_connected === true ? 'ja' : 'nein') +
        '<p class="flv-note">' + esc(money.note || '') + '</p>' +
        '<div class="flv-row"><button class="flv-btn alt" ' +
        'id="flv-admin-security-refresh">↻ Sicherheit aktualisieren</button></div>';
      var b = body.querySelector('#flv-admin-security-refresh');
      if (b) b.addEventListener('click', function () {
        refreshAcc('flv-admin-security154-acc'); loadAdminOverview();
      });
    }).catch(function (e) { if (!accStale(body, seq)) accFail(body, e); });
  }
  function bindAdminQuick154() {
    document.querySelectorAll('[data-admin-quick]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!canAdmin(state.me)) return;
        var id = b.getAttribute('data-admin-quick');
        if (id === 'refresh') {
          loadAdminOverview();
          /* 155/12935: Meldungen+Sperren zuerst aktualisieren,
             Sperren fehlte in der Refresh-Liste bisher ganz. */
          ['flv-admin-reports-acc','flv-admin-mod-acc',
           'flv-admin-security154-acc','flv-admin-kpi146-acc',
           'flv-admin-audit-acc']
            .forEach(refreshAcc);
          toast('↻ Admin-Zahlen werden aktualisiert.');
          return;
        }
        var d = document.getElementById(id);
        if (!d) return;
        /* Eltern-Gruppe mit oeffnen, sonst bleibt Ziel versteckt. */
        var p = d.parentElement;
        while (p) {
          if (p.tagName === 'DETAILS') p.open = true;
          p = p.parentElement;
        }
        d.open = true;
        /* 155/12936: schon offen, aber nie/fehlgeschlagen
           geladen (kein toggle) - Schnellaktion laedt dann echt
           nach statt auf Fehler/'Laedt …' stehen zu bleiben. */
        if (accLoaders[id] && !d.getAttribute('data-loaded'))
          refreshAcc(id);
        navSyncAccordions();
        d.scrollIntoView({ behavior: 'smooth', block: 'start' });
        var sum = d.querySelector('summary');
        if (sum) sum.focus({ preventScroll: true });
      });
    });
  }
  function bindAccountSections(me) {
    root.querySelectorAll('#flv-view-profile details.flv-acc')
      .forEach(function (d) {
        d.addEventListener('toggle', navSyncAccordions);
        var sum = d.querySelector('summary');
        if (sum) sum.addEventListener('click', function () {
          setTimeout(navSyncAccordions, 0);
        });
      });
    navSyncAccordions();
    loadWallet();
    bindSettings(me);
    /* Snapshot 88: Admin-Modus-Schalter (nur MrFlammenfurz, s. oben).
       Erfolg nur mit exaktem Server-Echo, sonst Schalter zurueck. */
    var amt = $('#flv-admin-mode-toggle');
    if (amt && isMainAdminAccount(me)) {
      amt.addEventListener('change', function () {
        /* 4658: Schalter nur MrFlammenfurz - auch beim Klick erneut
           pruefen (Konto-Wechsel), sonst Karte sofort weg. */
        if (!isMainAdminAccount(state.me)) {
          var mc = document.getElementById('flv-admin-mode-card');
          if (mc) mc.remove();
          var ac2 = document.getElementById('flv-admin-card');
          if (ac2) ac2.remove();
          navPrune(); return;
        }
        var want = amt.checked === true;
        amt.disabled = true;
        api('/me/admin-mode', { method: 'POST', body: { enabled: want } })
          .then(function (r) {
            /* 4458: Echo exakt admin_mode + (can_admin ODER
               capabilities.admin_panel) - beide Serverformen. */
            var capEcho = r.capabilities &&
              typeof r.capabilities === 'object'
              ? r.capabilities.admin_panel : undefined;
            if (!echoOk(r) || r.admin_mode !== want ||
                (r.can_admin !== want && capEcho !== want)) {
              throw new Error('Server hat den Admin-Modus nicht bestätigt.');
            }
            if (state.me) { state.me.admin_mode = want;
              state.me.can_admin = want;
              if (state.me.capabilities &&
                  typeof state.me.capabilities === 'object') {
                state.me.capabilities.admin_panel = want;
              } }
            if (!want) { /* 4353: AUS = Panel/Menue sofort weg */
              var ac = document.getElementById('flv-admin-card');
              if (ac) ac.remove();
              navPrune();
            }
            var st = $('#flv-admin-mode-state');
            if (st) st.textContent = want ? 'AN' : 'AUS';
            amt.setAttribute('aria-checked', String(want));
            toast(want ? '🛡️ Admin-Modus ist AN.' : '🛡️ Admin-Modus ist AUS.');
            setTimeout(reloadTop, 700);
          }).catch(function (e) {
            amt.checked = !want; amt.disabled = false;
            amt.setAttribute('aria-checked', String(!want));
            toast(e.message);
          });
      });
    }
    if (canAdmin(me)) {
      loadAdminOverview();
      lazyDetails('flv-admin-users-acc', 'Nutzer', function (body) {
        loadAdminUsers(body, me); });
      lazyDetails('flv-admin-reports-acc', 'Meldungen', loadAdminReports);
      lazyDetails('flv-admin-mod-acc', 'Verwarnungen', loadAdminMod);
      lazyDetails('flv-admin-support-acc', 'Support', loadAdminSupport);
      lazyDetails('flv-admin-audit-acc', 'Protokoll', loadAdminAudit);
      lazyDetails('flv-admin-kpi146-acc', 'KPI', loadAdminKpi146);
      lazyDetails('flv-admin-flags146-acc', 'Flags', loadAdminFlags146);
      lazyDetails('flv-admin-live146-acc', 'Live', loadAdminLive146);
      lazyDetails('flv-admin-retention146-acc', 'Loeschfristen', loadAdminRetention146);
      lazyDetails('flv-admin-security154-acc', 'Sicherheit', loadAdminSecurity154);
      bindAdminQuick154();
    }
  }

  /* ---------- Freunde ---------- */
  function personId(u) {
    /* 122/7646: true/'1e3'/[5] ist keine Nutzer-ID,
       id!=user_id ist Widerspruch (nie falsche Person). */
    if (!u || typeof u !== 'object') return null;
    var ids = [u.user_id, u.id].filter(validId).map(intVal);
    return ids.length &&
      !ids.some(function (x) { return x !== ids[0]; })
      ? ids[0] : null;
  }
  function personRow(u, following) {
    var st = following === 'requested' ? 'requested' : following ? 'following' : 'none';
    var pid = personId(u);
    var lupe148 = avatarUrlOf(u);
    return '<div class="flv-person">' +
      (lupe148
        ? '<button type="button" class="flv-ava-lupe148" ' +
          'data-lupe148="' + esc(lupe148) + '" data-lupe-name148="' +
          esc(safeDisplayName(u)) + '" aria-label="Profilbild von ' +
          esc(safeDisplayName(u)) + ' groß ansehen">' +
          avatar(u, true) + '</button>'
        : avatar(u, true)) +
      '<div class="who"><b>' + esc(safeDisplayName(u)) + '</b>' +
      testBotBadge(u) + /* 107/6157 */
      '<span>@' + esc(strVal(u.username)) +
      (flagTrue(u.mutual) ? ' · Freunde' : '') + /* 123/7746 'false' ist keine Freundschaft */
      '</span></div>' +
      '<button class="flv-btn sm ' + (st !== 'none' ? 'alt' : '') + '" data-follow="' +
      (pid || '') + '"' + (pid ? '' : ' disabled') + ' data-state="' + st + '">' +
      (st === 'requested' ? 'Angefragt' : st === 'following' ? 'Folge ich' : 'Folgen') +
      '</button></div>';
  }
  function bindFollow(el, after) {
    el.querySelectorAll('[data-lupe148]').forEach(function (b) {
      if (b._flvLupe148) return; b._flvLupe148 = true;
      b.addEventListener('click', function () {
        openAvatarLupe148(b.getAttribute('data-lupe148'),
          b.getAttribute('data-lupe-name148'), b);
      });
    });
    el.querySelectorAll('[data-follow]').forEach(function (b) {
      b.addEventListener('click', function () {
        var cur = b.getAttribute('data-state');
        var unfollow = cur !== 'none';
        b.disabled = true;
        api('/follow', { method: 'POST', body: {
          following_id: Number(b.getAttribute('data-follow')),
          action: unfollow ? 'unfollow' : 'follow' } })
          .then(function (r) {
            /* Snapshot 87 (4157): Erfolg nur mit echtem Echo -
               requested:'false' ist keine Anfrage, following
               muss exakt zum gesendeten Schritt passen. */
            var req = r && r.requested;
            if (!echoOk(r) || typeof r.following !== 'boolean' ||
                (req !== undefined && typeof req !== 'boolean') ||
                (r.following && req) ||
                (unfollow ? r.following || req
                          : !(r.following || req))) {
              throw new Error('Server hat das Folgen nicht bestätigt.');
            }
            toast(req ? 'Follow-Anfrage gesendet.'
              : cur === 'requested' ? 'Anfrage zurückgezogen.'
              : unfollow ? 'Entfolgt.' : 'Du folgst jetzt.');
            if (after === 'inplace') {
              /* Suchergebnisse stehen lassen, nur den Knopf umschalten. */
              var st = unfollow ? 'none' : req ? 'requested' : 'following';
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
  /* 119/7343: Freunde einladen ist wegmachbar und bleibt
     weg - pro Konto in localStorage gemerkt, nicht nur bis
     zum naechsten Reiterwechsel/Neuladen. Ohne bekanntes
     Konto wird die Karte gar nicht erst gezeigt, damit das
     Wegmachen nie ein fremdes Konto auf dem Geraet trifft.
     Einladung teilt nur die echte Adresse (keine eigene
     Domain), wie Profil teilen (114/6859). */
  var inviteDismissedMem = {}; /* 120/7446 Speicher-Blockade */
  var inviteShownMem = {}; /* 124/7846 */
  var inviteSeq132 = 0; /* 132/8684 letzte Aktion gewinnt */
  var inviteChain132 = Promise.resolve(); /* Reihenfolge */
  function inviteKey() {
    var k = ownKey();
    return k ? 'flv-invite-dismissed:' + k : '';
  }
  /* 122/7646: weg bleibt weg (Reload/Reiter), nur dieser
     ausdrueckliche Knopf zeigt die Karte wieder an. */
  function inviteReopenHtml() {
    return '<div class="flv-row" id="flv-invite-reopen-row">' +
      '<button type="button" class="flv-btn sm alt" ' +
      'id="flv-invite-reopen">👥 Freunde einladen ' +
      'wieder anzeigen</button></div>';
  }
  function inviteCardHtml() {
    var k = inviteKey();
    if (!k) return '';
    /* 132/8684: DB-Stand auch als 1/'true'/'1' (Legacy/
       Roh-Zeile) - sonst kam die weg- Karte wieder. */
    var dbDis132 = state.me && state.me.friend_invite_dismissed;
    if (dbDis132 === true || dbDis132 === 1 ||
        dbDis132 === 'true' || dbDis132 === '1')
      return inviteReopenHtml(); /* 130/8468 DB-Stand */
    if (inviteDismissedMem[k]) return inviteReopenHtml();
    if (inviteShownMem[k]) { /* 124/7846 diese Sitzung wieder da */ }
    else try {
      if (localStorage.getItem(k) === '1') {
        return inviteReopenHtml(); /* 122/7646 */
      }
    } catch (e) {}
    return '<div class="flv-card" id="flv-invite-card">' +
      '<b>👥 Freunde einladen</b>' +
      '<p class="flv-note">Nur flivanto.pages.dev ist echt.</p>' +
      '<div class="flv-row">' +
      '<button type="button" class="flv-btn sm" ' +
      'id="flv-invite-btn">Freunde einladen</button>' +
      '<button type="button" class="flv-btn sm alt" ' +
      'id="flv-invite-dismiss" aria-label="Einladung ' +
      'wegmachen" title="Wegmachen">✕ Wegmachen</button>' +
      '</div></div>';
  }
  /* 121/7542: Teilen-Fehler (ausser Abbrechen) darf nicht
     stumm enden - dann Link kopieren bzw. ehrlich zeigen.
     Abbrechen (AbortError) bleibt still. */
  /* 146 Zusatz Share-Card echt: 1080x1350 Canvas, kein CDN,
     keine Fake-Zahlen (Follower/Gefolgt nur wenn echt bekannt),
     Wuerfel mit echten Pips (6+1), Avatar-Buchstabe statt
     fremdem Bild. Teilen als Datei, sonst Download, sonst Text. */
  function shareProfileCard146(me, st) {
    var shareUrl = 'https://flivanto.pages.dev/';
    var uname = strVal(me && me.username).trim();
    if (!uname) { toast('Profil lädt noch – bitte gleich erneut teilen.'); return; } /*147/10157 kein @-Fake*/
    var text = 'Ich bin @' + uname + ' auf Flivanto \u{1F525} ' + shareUrl;
    var fallback = function () {
      if (typeof shareOrCopy === 'function')
        shareOrCopy('Flivanto', text, shareUrl, 'Profil-Link kopiert.');
      else toast(text);
    };
    try {
      var c = document.createElement('canvas');
      c.width = 1080; c.height = 1350;
      var x = c.getContext('2d');
      if (!x) return fallback();
      if (!x.roundRect) x.roundRect = function (a, b, w, h) {
        this.rect(a, b, w, h); }; /*146 alte Browser: Karte statt Text*/
      var g = x.createLinearGradient(0, 0, 1080, 1350);
      g.addColorStop(0, '#160a33'); g.addColorStop(0.55, '#0b0618');
      g.addColorStop(1, '#2a0a3d');
      x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
      x.strokeStyle = 'rgba(160,120,255,.55)'; x.lineWidth = 4;
      x.beginPath(); x.roundRect(60, 60, 960, 1230, 48);
      x.fillStyle = 'rgba(255,255,255,.07)'; x.fill(); x.stroke();
      var die = function (cx, cy, size, val, col) {
        x.save(); x.translate(cx, cy); x.rotate(-0.12);
        x.beginPath(); x.roundRect(-size / 2, -size / 2, size, size, size * 0.22);
        x.fillStyle = 'rgba(255,255,255,.12)'; x.fill();
        x.strokeStyle = col; x.lineWidth = 5; x.stroke();
        var pos = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]],
          3: [[-1, -1], [0, 0], [1, 1]],
          4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
          5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
          6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }[val];
        x.fillStyle = col;
        pos.forEach(function (q) {
          x.beginPath();
          x.arc(q[0] * size * 0.26, q[1] * size * 0.26, size * 0.085, 0, 7);
          x.fill();
        });
        x.restore();
      };
      die(880, 230, 170, 6, '#ff4fd8');
      die(720, 360, 120, 1, '#37e0ff');
      x.textAlign = 'center'; x.fillStyle = '#ffffff';
      x.font = '800 92px system-ui,sans-serif';
      x.fillText('Flivanto', 540, 300);
      x.font = '600 40px system-ui,sans-serif'; x.fillStyle = '#c9b8ff';
      x.fillText('Dating \u00B7 Chat \u00B7 Live \u00B7 Spiele', 540, 365);
      var letter = ([...strVal(me && (me.display_name || uname)).trim()][0] || 'F').toUpperCase();
      x.beginPath(); x.arc(540, 620, 150, 0, 7);
      x.fillStyle = 'rgba(124,58,237,.35)'; x.fill();
      x.strokeStyle = '#a78bfa'; x.lineWidth = 6; x.stroke();
      x.fillStyle = '#fff'; x.font = '800 150px system-ui,sans-serif';
      x.fillText(letter, 540, 675);
      x.font = '800 64px system-ui,sans-serif';
      x.fillText('@' + uname, 540, 880);
      var fol = st ? countVal(st.followers) : null;
      var ing = st ? countVal(st.following) : null;
      if (fol != null && fol >= 0 && ing != null && ing >= 0) {
        x.font = '600 42px system-ui,sans-serif'; x.fillStyle = '#e9e4ff';
        x.fillText(fol.toLocaleString('de-DE') + ' Follower \u00B7 ' +
          ing.toLocaleString('de-DE') + ' Gefolgt', 540, 960);
      }
      x.font = '600 44px system-ui,sans-serif'; x.fillStyle = '#37e0ff';
      x.fillText('flivanto.pages.dev', 540, 1130);
      x.font = '500 34px system-ui,sans-serif'; x.fillStyle = '#b8aee0';
      x.fillText('Beta \u00B7 18+ \u00B7 Basis gratis', 540, 1195);
      if (!c.toBlob) return fallback();
      c.toBlob(function (blob) {
        if (!blob) return fallback();
        var file = null;
        try { file = new File([blob], 'flivanto-profilkarte.png',
          { type: 'image/png' }); } catch (e) {}
        if (file && navigator.canShare &&
            navigator.canShare({ files: [file] }) && navigator.share) {
          navigator.share({ title: 'Flivanto', text: text,
            url: shareUrl, files: [file] }).catch(function (e) {
            if (!e || e.name !== 'AbortError') fallback();
          });
          return;
        }
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'flivanto-profilkarte.png';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        toast('Profilkarte als Bild heruntergeladen.');
      }, 'image/png');
    } catch (e) { fallback(); }
  }
  function shareOrCopy(title, text, url, okMsg) {
    var copy = function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
          .then(function () { toast(okMsg); })
          .catch(function () { toast(text); });
      } else toast(text);
    };
    if (navigator.share) {
      navigator.share({ title: title, text: text, url: url })
        .catch(function (e) {
          if (!e || e.name !== 'AbortError') copy();
        });
    } else copy();
  }
  /* 132/8684: DB-Stand (130/8468) ehrlich speichern -
     Erfolg nur mit exaktem Echo, letzte Aktion gewinnt
     (spaete Antwort einer aelteren Aktion ueberschreibt
     den neuen Stand nie), Fehler wird gesagt statt
     still 'bleibt weg/wieder da' zu versprechen. */
  function inviteSave132(want, localOk) {
    var seq = ++inviteSeq132;
    var owner = ownKey();
    /* 132/8684: nacheinander senden (Server-Reihenfolge =
       Klick-Reihenfolge) und nie fuer ein inzwischen
       gewechseltes Konto senden. */
    var run132 = function () {
      if (ownKey() !== owner) return;
      return api('/me/preferences', { method: 'PATCH', body:
      { friend_invite_dismissed: want } }).then(function (r) {
      if (seq !== inviteSeq132 || ownKey() !== owner) return;
      if (!echoOk(r) || !r.preferences ||
          r.preferences.friend_invite_dismissed !== want ||
          (r.friend_invite_dismissed !== undefined &&
           r.friend_invite_dismissed !== want)) {
        throw new Error('not-confirmed');
      }
      if (state.me) state.me.friend_invite_dismissed = want;
    }).catch(function () {
      if (seq !== inviteSeq132 || ownKey() !== owner) return;
      toast(want
        ? (localOk
          ? 'Einladung auf diesem Gerät weg – im Konto ' +
            'konnte es nicht gespeichert werden, auf ' +
            'anderen Geräten kann sie wieder da sein.'
          : 'Einladung nur für diese Sitzung weg – ' +
            'Speichern hat nicht geklappt.')
        : (localOk
          ? 'Karte wieder da – im Konto konnte es nicht ' +
            'gespeichert werden, nach Neuladen kann sie ' +
            'wieder weg sein.'
          : 'Karte nur für diese Sitzung wieder da – ' +
            'Speichern hat nicht geklappt.'));
    });
    };
    inviteChain132 = inviteChain132.then(run132, run132);
    return inviteChain132;
  }
  function bindInviteCard(el) {
    /* 126/8046: Konto-Schluessel beim Rendern festhalten -
       Konto-Wechsel vor dem Klick trifft nie das neue Konto.
       Sitzungs-Memory nur bei blockiertem Speicher, sonst
       gewinnt der gespeicherte Stand (anderer Tab). */
    var boundKey = inviteKey();
    /* 133/8782: gebundener Konto-Schluessel muss beim Klick
       noch das aktuelle Konto sein - sonst traf Wegmachen/
       Wieder-Anzeigen (DB + state.me) das neue Konto. */
    var inviteStale133 = function () {
      if (boundKey && inviteKey() === boundKey) return false;
      toast('Konto gewechselt – bitte Freunde neu laden.');
      refresh('friends'); return true;
    };
    var reopen = el.querySelector('#flv-invite-reopen');
    if (reopen) reopen.addEventListener('click', function () {
      var k = boundKey;
      if (!k || inviteStale133()) return;
      delete inviteDismissedMem[k];
      /* 123/7746: Wieder-Anzeigen ehrlich pruefen -
         blockiert der Speicher das Loeschen, kommt die
         Karte nach Neuladen wieder weg; das sagen
         statt still versprechen. */
      var reopenStored = false;
      try {
        localStorage.removeItem(k);
        reopenStored = localStorage.getItem(k) !== '1';
      } catch (e) {}
      /* 132/8684: DB-Stand sofort lokal umstellen, sonst
         lieferte inviteCardHtml() gleich wieder nur den
         Wieder-Anzeigen-Knopf (Klick tat sichtbar nichts,
         wenn friend_invite_dismissed in der DB true war). */
      if (state.me) state.me.friend_invite_dismissed = false;
      inviteSave132(false, reopenStored);
      if (reopenStored) delete inviteShownMem[k];
      else inviteShownMem[k] = true; /* 124/7846 + 126/8046 */
      var row = el.querySelector('#flv-invite-reopen-row');
      if (row) row.outerHTML = inviteCardHtml();
      bindInviteCard(el);
      var ib = el.querySelector('#flv-invite-btn');
      if (ib) ib.focus({ preventScroll: true });
    });
    var card = el.querySelector('#flv-invite-card');
    if (!card) return;
    var dis = card.querySelector('#flv-invite-dismiss');
    if (dis) dis.addEventListener('click', function () {
      /* 120/7446: Wegmachen muss bleiben - Speicher echt
         pruefen (setItem kann still/werfend scheitern, z. B.
         privater Modus). Scheitert er, bleibt die Karte
         wenigstens diese Sitzung weg + ehrlicher Hinweis,
         statt nach Neuladen kommentarlos wieder da zu sein. */
      var k = boundKey, stored = false;
      if (!k || inviteStale133()) return; /* 133/8782 */
      delete inviteShownMem[k]; /* 124/7846 weg bleibt weg */
      try {
        localStorage.setItem(k, '1');
        stored = localStorage.getItem(k) === '1';
      } catch (e) {}
      if (stored) delete inviteDismissedMem[k];
      else inviteDismissedMem[k] = true; /* 126/8046 */
      if (state.me) state.me.friend_invite_dismissed = true;
      inviteSave132(true, stored); /* 132/8684 */
      /* 122/7646: nur Wieder-Anzeigen-Knopf bleibt. */
      card.outerHTML = inviteReopenHtml();
      bindInviteCard(el);
      /* 121/7542: Fokus nicht ins Leere fallen lassen. */
      var fs = el.querySelector('#flv-f-search');
      if (fs) fs.focus({ preventScroll: true });
      /* 132/8684: Speicher-Blockade allein ist kein
         Fehler mehr, wenn die DB den Stand traegt -
         inviteSave132 meldet nur echtes Scheitern. */
    });
    var btn = card.querySelector('#flv-invite-btn');
    if (btn) btn.addEventListener('click', function () {
      if (inviteStale133()) return; /* 133/8782 */
      var shareUrl = 'https://flivanto.pages.dev/';
      var uname = strVal(state.me && state.me.username).trim();
      var text = 'Komm zu Flivanto 🔥 ' +
        (uname ? 'Ich bin @' + uname + ' dort. ' : '') + shareUrl;
      shareOrCopy('Flivanto', text, shareUrl,
        'Einladungs-Link kopiert.'); /* 121/7542 */
    });
  }
  function loadFriends() {
    var el = $('#flv-view-friends');
    /* 121/7542: Suche (Text+Fokus) ueberlebt Reiterwechsel/
       Folgen-Reload - vorher wischte der Neuaufbau die
       Eingabe weg (Flackern/Verlust). */
    var prevSearch = el.querySelector('#flv-f-search');
    var keepQuery = prevSearch ? prevSearch.value : '';
    var keepFocus = prevSearch &&
      document.activeElement === prevSearch;
    /* 123/7748: Fokus auf Reiter-Knopf ueberlebt
       Neuaufbau statt ins Leere zu fallen. */
    var prevFtab = document.activeElement &&
      el.contains(document.activeElement) &&
      document.activeElement.getAttribute &&
      document.activeElement.getAttribute('data-ftab')
      ? document.activeElement.getAttribute('data-ftab') : '';
    /* 120/7446/7447: Reiterwechsel/Neuladen wischt Liste +
       Einladungskarte nicht zu 'Laedt …' (Flackern, Karte
       sprang kurz wieder rein); Bestand bleibt bis Antwort. */
    if (!el.querySelector('.flv-seg')) loading(el);
    else el.setAttribute('aria-busy', 'true');
    api('/friends').then(function (r) {
      /* Snapshot 55 (KI7): fehlende Listen sind ein Ladefehler, keine
         echten 0 Follower/Gefolgt. Dubletten nur einmal zeigen. */
      if (!echoOk(r) || !Array.isArray(r.friends) || !Array.isArray(r.followers) ||
          !Array.isArray(r.following)) { /* 4652 */
        throw new Error('Follower/Gefolgt konnten nicht geladen werden.');
      }
      var dedupe = function (arr) {
        var seen = Object.create(null); /* 122/7646 constructor-Name */
        var seenName = Object.create(null);
        return arrOf(arr).filter(function (u) {
          /* Snapshot 56 (1075): Eintraege ohne echten Benutzernamen
             sind keine echten Follower - nicht als Leerzeile zeigen. */
          var uname = String(u.username || '').trim().toLowerCase();
          if (!uname) return false;
          /* 123/7746: gleiche ID oder gleicher Name ist
             dieselbe Person - nie doppelt mit zwei
             Folge-Knoepfen zeigen. */
          var k = personId(u) || ('@' + uname);
          if (seen[k] || seenName[uname]) return false;
          seen[k] = true; seenName[uname] = true; return true;
        });
      };
      var lists = { friends: dedupe(r.friends),
        followers: dedupe(r.followers), following: dedupe(r.following) };
      var tab = ['friends', 'followers', 'following']
        .indexOf(state.friendsTab) >= 0 ? state.friendsTab : 'friends';
      state.friendsTab = tab;
      var followingIds = {};
      lists.following.forEach(function (u) {
        var fid = personId(u); if (fid) followingIds[fid] = true;
      });
      var seg = [['friends', 'Freunde'], ['followers', 'Follower'], ['following', 'Gefolgt']]
        .map(function (t) {
          return '<button data-ftab="' + t[0] + '" class="' + (tab === t[0] ? 'on' : '') + '">' +
            t[1] + ' (' + lists[t[0]].length +
            (isTrunc(r) && lists[t[0]].length >= 200 ? '+' : '') +
            ')</button>'; /* 4652: + nur bei echtem truncated */
        }).join('');
      ['friends', 'followers', 'following'].forEach(function (k) {
        lists[k] = lists[k].slice().sort(function (a, b) {
          /* 123/7746: sortieren wie angezeigt (sicherer
             Name), Objekt-Name nie '[object Object]'. */
          return (safeDisplayName(a) || strVal(a.username))
            .localeCompare(safeDisplayName(b) ||
              strVal(b.username), 'de');
        });
      });
      el.removeAttribute('aria-busy'); /* 120/7446 */
      el.innerHTML =
        inviteCardHtml() + /* 119/7343 wegmachbar, bleibt weg */
        '<p class="flv-note" style="margin-top:14px">👥 Freunde seid ihr, wenn ihr euch gegenseitig folgt.</p>' +
        '<input class="flv-search" id="flv-f-search" type="search" placeholder="🔎 Leute suchen …" autocomplete="off">' +
        '<div id="flv-f-results"></div>' +
        '<div class="flv-seg">' + seg + '</div>' +
        '<div class="flv-card">' + (lists[tab].length
          ? lists[tab].map(function (u) {
              return personRow(u, !!followingIds[personId(u)]); }).join('')
          : '<div class="flv-empty"><span class="big">👥</span>' +
            (tab === 'friends' ? 'Noch keine Freunde. Freunde sind Leute, die sich gegenseitig folgen.'
             : tab === 'followers' ? 'Noch keine Follower.' : 'Du folgst noch niemandem.') + '</div>') +
        (isTrunc(r) && lists[tab].length >= 200
          ? '<p class="flv-note">Es werden nur die ersten 200 gezeigt.</p>' : '') +
        '</div>';
      el.querySelectorAll('[data-ftab]').forEach(function (b) {
        b.addEventListener('click', function () {
          var tab2 = b.getAttribute('data-ftab');
          if (tab2 !== state.friendsTab) {
            var prevFtab = state.friendsTab;
            navPush('ftab:' + (++navSubSeq), 'friends', function () {
              state.friendsTab = prevFtab; refresh('friends');
            }, null);
          }
          state.friendsTab = tab2; refresh('friends');
        });
      });
      navPrune();
      if (prevFtab && !keepFocus) { /* 123/7748 */
        var ftb = el.querySelector(
          '[data-ftab="' + prevFtab.replace(/"/g, '') + '"]');
        if (ftb) ftb.focus({ preventScroll: true });
      }
      bindInviteCard(el); /* 119/7343 */
      bindFollow(el);
      var input = $('#flv-f-search'), timer = null, searchSeq = 0;
      if (keepQuery) input.value = keepQuery; /* 121/7542 */
      input.addEventListener('input', function () {
        clearTimeout(timer);
        var q = input.value.trim();
        var seq = ++searchSeq;
        if (q.length >= 1) navPush('fsearch', 'friends', function () {
          input.value = '';
          var rb = $('#flv-f-results'); if (rb) rb.innerHTML = '';
          navRemove('fsearch');
        }, function () {
          return document.contains(input) && input.value.trim().length >= 1;
        });
        else navRemove('fsearch');
        if (q.length < 2) {
          $('#flv-f-results').innerHTML = q.length === 1
            ? '<p class="flv-note">Bitte mindestens 2 Zeichen eingeben.</p>' : '';
          return;
        }
        timer = setTimeout(function () {
          api('/search?q=' + encodeURIComponent(q)).then(function (r2) {
            if (seq !== searchSeq) return;
            if (!echoOk(r2) || !Array.isArray(r2.users)) { /* 4652 */
              throw new Error('Suche konnte nicht geladen werden.');
            }
            var seenSearch = Object.create(null); /* 122/7646 */
            var seenSearchId = Object.create(null);
            var users = arrOf(r2.users).filter(function (u) {
              var uname = strVal(u.username).trim().toLowerCase();
              var pid2 = personId(u);
              if (!uname || seenSearch[uname] ||
                  (pid2 && seenSearchId[pid2])) return false;
              seenSearch[uname] = true;
              if (pid2) seenSearchId[pid2] = true;
              return true; /* 123/7746 */
            });
            var box = $('#flv-f-results');
            box.innerHTML = '<div class="flv-card"><b>Suche</b>' + (users.length
              ? users.map(function (u) {
                  return personRow(u, flagTrue(u.following_by_me) ? true
                    : flagTrue(u.requested_by_me) ? 'requested' : false);
                }).join('')
              : '<div class="flv-empty">Niemand gefunden.</div>') + '</div>';
            bindFollow(box, 'inplace');
          }).catch(function (e) { if (seq === searchSeq) toast(e.message); });
        }, 350);
      });
      if (keepQuery) { /* 121/7542 Suche ehrlich neu laufen */
        input.dispatchEvent(new Event('input'));
        if (keepFocus) input.focus({ preventScroll: true });
      }
    }).catch(function (e) {
      el.removeAttribute('aria-busy');
      /* 120/7446: Fehler wischt Freunde/Einladungs-Stand
         nicht weg (ausser 401); ehrlich als veraltet melden. */
      if (e && e.status !== 401 && el.querySelector('.flv-seg')) {
        toast('Freunde konnten nicht aktualisiert werden – ' +
          'Liste kann veraltet sein.');
        return;
      }
      fail(el, e, 'friends');
    });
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
      .then(function (r) { /* 4653: Badge nur nach ok-Echo senken */
        if (echoOk(r)) setUnread(chatUnread || 0);
      }).catch(function () {});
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
      /* 4653: Listen/Badge nur mit ok-Echo ohne Fremdkonto/
         Widerspruch - sonst ehrlicher Fehler statt Fake-Liste. */
      if (!act.error && (!echoOk(act) || !Array.isArray(act.activity))) {
        act = { error: new Error('Aktivität konnte nicht geladen werden.') };
      }
      if (!inbox.error && (!echoOk(inbox) ||
          !Array.isArray(inbox.conversations))) {
        inbox = { error: new Error('Nachrichten konnten nicht geladen werden.'),
          conversations: [] };
      }
      if (act.error && inbox.error) return fail(el, act.error, 'inbox');
      var unreadN = function (v) {
        var n = intVal(v); return n != null && n >= 0 ? n : 0;
      };
      var tab = state.inboxTab;
      if (tab === 'activity' && !act.error) {
        setUnread(unreadN(inbox.unread_total));
        markActivityRead(unreadN(inbox.unread_total));
      } else {
        setUnread(unreadN(act.unread) + unreadN(inbox.unread_total));
      }
      var seg = '<div class="flv-seg">' +
        '<button data-itab="activity" class="' + (tab === 'activity' ? 'on' : '') + '">Aktivität</button>' +
        '<button data-itab="chats" class="' + (tab === 'chats' ? 'on' : '') + '">Nachrichten</button></div>';
      var body = '';
      if (tab === 'activity') {
        var items = arrOf(act.activity);
        if (act.error) body = empty('⚠️', act.error.message || 'Aktivität konnte nicht geladen werden.');
        else
        body = '<div class="flv-card">' + (items.length ? items.map(function (a) {
          var req = a.type === 'follow_request' && validId(a.user_id)
            ? '<div class="flv-row"><button class="flv-btn sm" data-req="accept" data-uid="' +
              intVal(a.user_id) + '">Annehmen</button><button class="flv-btn sm alt" data-req="decline" data-uid="' +
              intVal(a.user_id) + '">Ablehnen</button></div>' : '';
          return '<div class="flv-act">' + (a.avatar_url ? avatar(a, true)
            : '<span class="ic">' + (ACT_ICON[a.type] || '🔔') + '</span>') +
            '<div class="tx">' + esc(strVal(a.text)) + req + '</div><time>' + when(a.created_at) + '</time></div>';
        }).join('') : '<div class="flv-empty"><span class="big">📥</span>Noch keine Aktivität.</div>') + '</div>';
      } else {
        var seenConv = {};
        var convs = arrOf(inbox.conversations).filter(function (c) {
          if (!validId(c.match_id) || seenConv[intVal(c.match_id)] ||
              !c.user || typeof c.user !== 'object' ||
              !strVal(c.user.username).trim()) return false;
          seenConv[intVal(c.match_id)] = true; return true;
        }); /* 4653 */
        body = inbox.error
          ? (['dating_profile_required', 'dating_not_active', 'dating_location_required']
              .indexOf(inbox.error.code) >= 0
              ? empty('💘', 'Nachrichten gibt es nur mit aktivem Dating und nach einem Match.')
              : empty('⚠️', inbox.error.message || 'Nachrichten konnten nicht geladen werden.'))
          : '<div class="flv-card">' + (convs.length ? convs.map(function (c) {
              return '<div class="flv-person" data-chat="' + intVal(c.match_id) + '" style="cursor:pointer">' +
                avatar(c.user, true) + '<div class="who"><b>' +
                esc(safeDisplayName(c.user)) + '</b><span>' + /* 118/7256 */
                /* 4654: Dating nur Voice - alte Textvorschau nie zeigen */
                esc(c.last_kind === 'voice' || flagTrue(c.last_voice)
                  ? '🎙️ Sprachnachricht'
                  : c.last_kind === 'text'
                  ? '💬 ' + (strVal(c.preview_text) ||
                      strVal(c.last_body) || 'Textnachricht')
                  : '💘 Match! Schreib oder nimm eine Sprachnachricht auf.') + '</span></div>' + /* 133/8785 */
                (unreadN(c.unread) ? '<span class="flv-badge">' +
                  unreadN(c.unread) + '</span>' : '') +
                '<time style="color:var(--mut);font-size:12px">' + when(c.last_at || c.matched_at) + '</time></div>';
            }).join('') : '<div class="flv-empty"><span class="big">💬</span>Noch keine Matches.</div>') + '</div>';
      }
      el.innerHTML = seg + body;
      el.querySelectorAll('[data-itab]').forEach(function (b) {
        b.addEventListener('click', function () {
          var tab3 = b.getAttribute('data-itab');
          if (tab3 !== state.inboxTab) {
            var prevItab = state.inboxTab;
            navPush('itab:' + (++navSubSeq), 'inbox', function () {
              state.inboxTab = prevItab; refresh('inbox');
            }, null);
          }
          state.inboxTab = tab3; refresh('inbox');
        });
      });
      navPrune();
      el.querySelectorAll('[data-req]').forEach(function (b) {
        b.addEventListener('click', function () {
          el.querySelectorAll('[data-req][data-uid="' + b.getAttribute('data-uid') + '"]')
            .forEach(function (x) { x.disabled = true; });
          api('/follow-requests', { method: 'POST', body: {
            user_id: Number(b.getAttribute('data-uid')), action: b.getAttribute('data-req') } })
            .then(function (r) {
              if (!echoOk(r)) throw new Error('Server hat das nicht bestätigt.');
              toast('Erledigt.'); refresh('inbox'); refresh('friends');
            })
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
          state.chat = arrOf(inbox.conversations).filter(function (c) {
            return intVal(c.match_id) === id; })[0];
          if (!state.chat) return; /* 4653: kein Chat ohne Match-Zeile */
          loadChat(el, state.chat);
        });
      });
    });
  }
  function stopChatPoll() {
    if (state.chatPoll) { clearInterval(state.chatPoll); state.chatPoll = null; }
  }
  function closeChat() {
    stopChatPoll(); state.chat = null;
    navRemove('chat');
    refresh('inbox');
  }

  /* Snapshot 88 (4246): Match-Chat nur Sprachnachricht - auch hier
     im Profil. Kein Textfeld, kein Text-Senden. Alte Textnachrichten
     bleiben nur lesbar im Verlauf. */
  function voiceDur(ms) {
    var s = Math.max(0, Math.round((Number(ms) || 0) / 1000));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }
  function voiceMsgHtml(m) {
    /* Snapshot 93 (4752): echte ID statt bool (Audio + Loeschen). */
    var id = validId(m.id) ? intVal(m.id) : null;
    if (id == null) return '';
    return '<div class="flv-msg flv-voice' + (m.mine ? ' me' : '') + '">' +
      '<span>🎙️ Sprachnachricht · ' + voiceDur(m.duration_ms) + '</span>' +
      '<audio controls preload="none" src="' + esc(API) + '/chat-rooms/match-voice/' + id +
      '/audio" aria-label="Sprachnachricht abspielen"></audio>' +
      (m.mine ? '<button type="button" class="flv-btn sm alt" data-voice-del="' +
        id + '">Löschen</button>' : '') + '</div>';
  }
  function bindVoiceRecorder(el, conv, reload) {
    var recBtn = $('#flv-voice-rec', el), timer = $('#flv-voice-timer', el);
    /* 4654: erneutes Binden (aeltere Voice) bindet nur neue
       Loesch-Knoepfe, Recorder/Senden nie doppelt. */
    var alreadyBound = !!(recBtn && recBtn.getAttribute('data-voice-bound'));
    if (recBtn) recBtn.setAttribute('data-voice-bound', '1');
    var preview = $('#flv-voice-preview', el);
    var rec = null, stream = null, chunks = [], started = 0, tickInt = null;
    var previewData = null;
    function stopStream() {
      if (stream) stream.getTracks().forEach(function (tr) { tr.stop(); });
      stream = null; clearInterval(tickInt); tickInt = null;
      if (timer) timer.hidden = true;
    }
    function sync() {
      if (recBtn) recBtn.textContent = rec ? '⏹️ Aufnahme stoppen' : '🎙️ Aufnehmen';
      if (preview) preview.hidden = !previewData || !!rec;
    }
    if (recBtn && !alreadyBound) recBtn.addEventListener('click', function () {
      if (rec) { try { rec.stop(); } catch (e) {} return; }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia ||
          typeof MediaRecorder === 'undefined') {
        toast('Keine Aufnahme möglich – du kannst stattdessen schreiben.'); /* 133/8785 */
        return;
      }
      navigator.mediaDevices.getUserMedia({ audio: true, video: false })
        .then(function (s) {
          if (!state.chat || Number(state.chat.match_id) !== Number(conv.match_id)) {
            s.getTracks().forEach(function (tr) { tr.stop(); }); return;
          }
          var mime = ['audio/webm;codecs=opus', 'audio/webm',
            'audio/ogg;codecs=opus', 'audio/ogg', 'audio/mp4']
            .filter(function (m) {
              return !MediaRecorder.isTypeSupported ||
                MediaRecorder.isTypeSupported(m);
            })[0] || '';
          try {
            rec = mime ? new MediaRecorder(s, { mimeType: mime,
              audioBitsPerSecond: 32000 }) : new MediaRecorder(s);
          } catch (e) {
            s.getTracks().forEach(function (tr) { tr.stop(); });
            toast('Sprachnachricht konnte nicht gestartet werden.'); return;
          }
          stream = s; chunks = []; started = Date.now();
          previewData = null;
          rec.addEventListener('dataavailable', function (ev) {
            if (ev.data && ev.data.size) chunks.push(ev.data);
          });
          rec.addEventListener('stop', function () {
            var dur = Date.now() - started, type =
              (rec.mimeType || mime || 'audio/webm').split(';')[0]
                .trim().toLowerCase();
            rec = null; stopStream();
            if (dur < 500) { toast('Zu kurz – bitte mindestens eine halbe Sekunde sprechen.'); sync(); return; }
            if (['audio/webm', 'audio/ogg', 'audio/mp4'].indexOf(type) === -1) {
              toast('Dieses Audioformat wird nicht unterstützt. Es wurde nichts gesendet.'); sync(); return;
            }
            var blob = new Blob(chunks, { type: type }); chunks = [];
            if (!blob.size) { /* 110/6472 */
              toast('Aufnahme war leer – Mikrofon hat keine Daten geliefert. Es wurde nichts gesendet, bitte erneut aufnehmen.');
              sync(); return;
            }
            if (blob.size > 1000000) {
              toast('Sprachnachricht zu groß. Bitte kürzer aufnehmen (max. 2 Minuten).'); sync(); return;
            }
            previewData = { blob: blob, mime: type,
              durationMs: Math.min(120000, Math.round(dur)),
              clientMsgId: 'v' + Date.now() +
                Math.random().toString(36).slice(2, 9),
              url: URL.createObjectURL(blob) };
            var audio = $('#flv-voice-audio', el);
            if (audio) audio.src = previewData.url;
            var info = $('#flv-voice-info', el);
            if (info) info.textContent = voiceDur(previewData.durationMs);
            sync();
          });
          rec.start(250); sync();
          if (timer) timer.hidden = false;
          var tick = function () {
            var el2 = Date.now() - started;
            if (timer) timer.textContent = '🔴 ' + voiceDur(el2) + ' / 2:00';
            if (el2 >= 120000 && rec) { try { rec.stop(); } catch (e) {} }
          };
          tick(); tickInt = setInterval(tick, 250);
        }, function (err) { /* 110/6472 ehrlich je Fehlerart */
          var n110 = err && err.name;
          toast((n110 === 'NotAllowedError' || n110 === 'SecurityError'
            ? 'Mikrofon wurde nicht erlaubt. Bitte in der App erlauben und erneut tippen.'
            : n110 === 'NotFoundError' || n110 === 'DevicesNotFoundError'
            ? 'Kein Mikrofon gefunden.'
            : n110 === 'NotReadableError' || n110 === 'TrackStartError'
            ? 'Mikrofon ist gerade belegt. Andere App schließen und erneut tippen.'
            : 'Mikrofon ist nicht verfügbar.')
            + ' Es wurde nichts aufgenommen – Schreiben geht weiter.');
        });
    });
    var discard = $('#flv-voice-discard', el);
    if (discard && !alreadyBound) discard.addEventListener('click', function () {
      if (previewData) URL.revokeObjectURL(previewData.url);
      previewData = null; sync();
    });
    var send = $('#flv-voice-send', el);
    if (send && !alreadyBound) send.addEventListener('click', function () {
      if (!previewData || send.disabled) return;
      send.disabled = true; send.textContent = 'Senden …';
      var pd = previewData;
      pd.blob.arrayBuffer().then(function (buf) {
        var bytes = new Uint8Array(buf), bin = '';
        for (var i = 0; i < bytes.length; i += 0x8000)
          bin += String.fromCharCode.apply(null,
            Array.from(bytes.subarray(i, i + 0x8000)));
        return api('/chat-rooms/match-voice', { method: 'POST', body: {
          match_id: Number(conv.match_id), client_msg_id: pd.clientMsgId,
          audio: { mime: pd.mime, data_base64: btoa(bin),
                   duration_ms: pd.durationMs } } });
      }).then(function (r) {
        if (!echoOk(r) || !r.voice_message ||
            !validId(r.voice_message.id) || flagTrue(r.deleted))
          throw new Error('Server hat die Sprachnachricht nicht bestätigt.');
        toast('🎙️ Sprachnachricht gesendet.');
        reload();
      }).catch(function (e) {
        send.disabled = false; send.textContent = '🎙️ Senden';
        toast(e.message + ' Die Aufnahme bleibt als Vorschau erhalten.');
      });
    });
    el.querySelectorAll('[data-voice-del]').forEach(function (b) {
      if (b.getAttribute('data-voice-bound')) return;
      b.setAttribute('data-voice-bound', '1');
      b.addEventListener('click', function () {
        if (!confirm('Sprachnachricht löschen? Sie wird für beide entfernt.')) return;
        b.disabled = true;
          var delId = b.getAttribute('data-voice-del');
          api('/chat-rooms/match-voice/' + delId,
          { method: 'DELETE' }).then(function (r) {
            /* 4752: Erfolg nur mit deleted_voice_id-Echo exakt. */
            if (!echoOk(r) || intVal(r.deleted_voice_id) !== intVal(delId))
              throw new Error('Server hat das Löschen nicht bestätigt.');
            toast('Sprachnachricht gelöscht.'); reload();
          }).catch(function (e) { b.disabled = false; toast(e.message); });
      });
    });
  }
  /* 133/8785: Match-Chat Text UND Voice (Backend
     /chat-rooms/match-text echt), Erfolg nur mit Echo. */
  function textMsgHtml(m) {
    var id = validId(m.id) ? intVal(m.id) : null;
    if (id == null) return '';
    var body = typeof m.body === 'string' && m.body
      ? esc(m.body) : '⚠️ Nachricht moderiert';
    return '<div class="flv-msg' + (m.mine ? ' me' : '') +
      '" data-text-id="' + id + '">' + body +
      (m.mine ? ' <button type="button" class="flv-btn sm alt" ' +
        'data-text-del="' + id + '">Löschen</button>' : '') +
      '</div>';
  }
  function bindMatchText(el, conv, reload) {
    var input = $('#flv-match-text', el);
    var sendBtn = $('#flv-match-text-send', el);
    if (sendBtn && !sendBtn.getAttribute('data-text-bound')) {
      sendBtn.setAttribute('data-text-bound', '1');
      var pendingId = '', pendingBody = '';
      var doSend = function () {
        var text = input.value.trim();
        if (!text || sendBtn.disabled) return;
        if (text.length > 1000) {
          return toast('Max. 1000 Zeichen.');
        }
        if (pendingBody !== text || !pendingId) {
          pendingBody = text;
          pendingId = 't' + Date.now() +
            Math.random().toString(36).slice(2, 10);
        }
        sendBtn.disabled = true; input.disabled = true;
        api('/chat-rooms/match-text', { method: 'POST', body: {
          match_id: Number(conv.match_id), body: text,
          client_msg_id: pendingId } }).then(function (r) {
          var tm = r && (r.text_message || r.message);
          if (!echoOk(r) || !tm || !validId(tm.id) ||
              tm.body !== text ||
              (tm.match_id !== undefined &&
               intVal(tm.match_id) !== intVal(conv.match_id))) {
            throw new Error('Server hat die Nachricht nicht bestätigt.');
          }
          pendingId = ''; pendingBody = ''; input.value = '';
          reload();
        }).catch(function (e) {
          sendBtn.disabled = false; input.disabled = false;
          toast(e.message + ' Dein Text bleibt stehen.');
        });
      };
      sendBtn.addEventListener('click', doSend);
      input.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' && !ev.shiftKey) {
          ev.preventDefault(); doSend();
        }
      });
    }
    el.querySelectorAll('[data-text-del]').forEach(function (b) {
      if (b.getAttribute('data-text-bound')) return;
      b.setAttribute('data-text-bound', '1');
      b.addEventListener('click', function () {
        if (!confirm('Nachricht löschen? Sie wird für beide entfernt.')) return;
        b.disabled = true;
        var delId = b.getAttribute('data-text-del');
        api('/chat-rooms/match-text/' + delId,
          { method: 'DELETE' }).then(function (r) {
            if (!echoOk(r) ||
                intVal(r.deleted_text_id) !== intVal(delId)) {
              throw new Error('Server hat das Löschen nicht bestätigt.');
            }
            toast('Nachricht gelöscht.'); reload();
          }).catch(function (e) {
            b.disabled = false; toast(e.message);
          });
      });
    });
  }
  /* Snapshot 92 (4654): Dating-Chat Text+Voice (133).
     Kein Textverlauf, kein /messages, kein Blasen-Design hier.
     Liste nur mit ok-Echo, aeltere Voice per before_id/has_more,
     gelesen nur ueber match-voice/read mit Echo. */
  function loadChat(el, conv) {
    stopChatPoll();
    if (!validId(conv && conv.match_id)) {
      state.chat = null; refresh('inbox'); return;
    }
    var matchId = intVal(conv.match_id);
    navPush('chat', 'inbox', closeChat, function () {
      return !!state.chat;
    });
    loading(el);
    Promise.all([
      api('/chat-rooms/match-voice?match_id=' + matchId),
      api('/chat-rooms/match-text?match_id=' + matchId)
        .catch(function (e) { return { __textError: e }; })
    ]).then(function (both) {
        var r = both[0], rt = both[1]; /* 133/8785 */
        if (!state.chat || intVal(state.chat.match_id) !== matchId) return;
        if (!echoOk(r) || !Array.isArray(r.voice_messages)) {
          throw new Error('Sprachnachrichten konnten nicht geladen werden.');
        }
        var seenVoice = {};
        var voices = arrOf(r.voice_messages).filter(function (m) {
          if (!validId(m.id) || seenVoice[intVal(m.id)]) return false;
          seenVoice[intVal(m.id)] = true; return true;
        });
        var hasMore = flagTrue(r.has_more);
        var textErr133 = !rt || rt.__textError ||
          !echoOk(rt) || !Array.isArray(rt.text_messages);
        var seenText133 = {};
        var texts133 = textErr133 ? [] :
          arrOf(rt.text_messages).filter(function (m) {
            if (!validId(m.id) || seenText133[intVal(m.id)]) {
              return false;
            }
            seenText133[intVal(m.id)] = true; return true;
          });
        var merged133 = voices.map(function (m) {
            return { m: m, html: voiceMsgHtml(m) }; })
          .concat(texts133.map(function (m) {
            return { m: m, html: textMsgHtml(m) }; }))
          .sort(function (a, b) {
            var ta = Date.parse(String(a.m.created_at || '')
              .replace(' ', 'T')), tb = Date.parse(
              String(b.m.created_at || '').replace(' ', 'T'));
            if (isFinite(ta) && isFinite(tb) && ta !== tb) {
              return ta - tb;
            }
            return intVal(a.m.id) - intVal(b.m.id);
          });
        el.innerHTML =
          '<div class="flv-card flv-chat-card" id="flv-chat-card">' +
          '<div class="flv-person" style="border:0;padding:0">' +
          '<button class="flv-btn sm alt" id="flv-chat-back">←</button>' +
          avatar(conv.user || {}, true) +
          '<div class="who"><b>' +
          esc(safeDisplayName(conv.user, 'Chat')) + /* 118/7256 */
          '</b><span>Match-Chat · Text + Sprachnachricht</span></div>' +
          '<button class="flv-btn sm alt" id="flv-chat-report" title="Melden" aria-label="Melden">⚠️</button>' +
          '<button class="flv-btn sm alt" id="flv-chat-block" title="Blockieren" aria-label="Blockieren">🚫</button>' +
          '<button class="flv-btn sm alt" id="flv-chat-menu" title="Match aufheben" aria-label="Match aufheben">•••</button></div>' +
          (hasMore && voices.length
            ? '<div class="flv-row"><button class="flv-btn alt" id="flv-chat-older">Ältere Sprachnachrichten laden</button></div>'
            : '') +
          (textErr133
            ? '<p class="flv-note">⚠️ Textnachrichten laden gerade nicht – Sprachnachrichten gehen.</p>'
            : '') +
          '<div class="flv-chat" id="flv-chat-list">' +
          (merged133.length
            ? merged133.map(function (x) { return x.html; }).join('')
            : '<div class="flv-empty">💘 Match! Schreib oder nimm eine Sprachnachricht auf.</div>') +
          '</div>' +
          '<div class="flv-row"><input class="flv-input" ' +
          'id="flv-match-text" maxlength="1000" ' +
          'placeholder="Nachricht schreiben …" ' +
          'aria-label="Nachricht schreiben" autocomplete="off">' +
          '<button type="button" class="flv-btn" ' +
          'id="flv-match-text-send">Senden</button></div>' + /* 133/8785 */
          '<div class="flv-voice-box"><button type="button" class="flv-btn" id="flv-voice-rec">🎙️ Aufnehmen</button>' +
          '<span id="flv-voice-timer" hidden></span>' +
          '<div id="flv-voice-preview" hidden><audio id="flv-voice-audio" controls preload="none"></audio>' +
          '<span id="flv-voice-info"></span>' +
          '<button type="button" class="flv-btn" id="flv-voice-send">🎙️ Senden</button>' +
          '<button type="button" class="flv-btn alt" id="flv-voice-discard">Verwerfen</button></div></div></div>';
        window.scrollTo(0, document.body.scrollHeight);
        navPrune();
        var markRead = function () {
          api('/chat-rooms/match-voice/read',
            { method: 'POST', body: { match_id: matchId } })
            .then(function (rr) {
              if (!echoOk(rr) || intVal(rr.marked_read) == null ||
                  intVal(rr.marked_read) < 0) return;
              var b = $('#flv-unread');
              var cur = parseInt(b.textContent, 10) || 0;
              var was = intVal(conv.unread);
              setUnread(Math.max(0, cur -
                (was != null && was > 0 ? was : intVal(rr.marked_read))));
              conv.unread = 0;
            }).catch(function () {});
        };
        markRead();
        api('/chat-rooms/match-text/read', { method: 'POST',
          body: { match_id: matchId } }).catch(function () {});
        bindVoiceRecorder(el, conv, function () { loadChat(el, conv); });
        bindMatchText(el, conv, function () { loadChat(el, conv); });
        var knownVoice = {};
        voices.forEach(function (m) { knownVoice[intVal(m.id)] = true; });
        var knownText133 = {};
        texts133.forEach(function (m) {
          knownText133[intVal(m.id)] = true; });
        state.chatPoll = setInterval(function () {
          if (document.visibilityState !== 'visible' || !state.chat ||
              intVal(state.chat.match_id) !== matchId) return;
          api('/chat-rooms/match-voice?match_id=' + matchId)
            .then(function (rv) {
              if (!state.chat || intVal(state.chat.match_id) !== matchId) return;
              if (!echoOk(rv) || !Array.isArray(rv.voice_messages)) return;
              var freshV = arrOf(rv.voice_messages).filter(function (m) {
                return validId(m.id) && !knownVoice[intVal(m.id)]; });
              /* 119/7348: Auto-Live ohne Flackern - neue
                 Sprachnachrichten nur in place anhaengen statt
                 loadChat-Neuaufbau (der stoppte laufende
                 Wiedergabe, warf Scroll/Recorder-Stand weg und
                 sprang ans Ende). Aufnahme/Vorschau bleibt
                 unberuehrt, bekannte IDs werden gemerkt, damit
                 nichts doppelt erscheint. */
              api('/chat-rooms/match-text?match_id=' + matchId)
                .then(function (rt2) {
                  if (!state.chat ||
                      intVal(state.chat.match_id) !== matchId ||
                      !echoOk(rt2) ||
                      !Array.isArray(rt2.text_messages)) return;
                  var freshT = arrOf(rt2.text_messages)
                    .filter(function (m) {
                      return validId(m.id) &&
                        !knownText133[intVal(m.id)]; });
                  if (!freshT.length) return;
                  var listT = $('#flv-chat-list', el);
                  if (!listT) return;
                  var emptyT = listT.querySelector('.flv-empty');
                  if (emptyT) emptyT.remove();
                  listT.insertAdjacentHTML('beforeend',
                    freshT.map(textMsgHtml).join(''));
                  freshT.forEach(function (m) {
                    knownText133[intVal(m.id)] = true; });
                  bindMatchText(el, conv, function () {
                    loadChat(el, conv); });
                  markRead();
                }).catch(function () {});
              if (freshV.length) {
                var listEl = $('#flv-chat-list', el);
                if (listEl) {
                  var emptyEl = listEl.querySelector('.flv-empty');
                  if (emptyEl) emptyEl.remove();
                  var nearBottom = window.innerHeight +
                    window.scrollY >=
                    document.body.scrollHeight - 160;
                  listEl.insertAdjacentHTML('beforeend',
                    freshV.map(voiceMsgHtml).join(''));
                  freshV.forEach(function (m) {
                    knownVoice[intVal(m.id)] = true;
                  });
                  bindVoiceRecorder(el, conv, function () {
                    loadChat(el, conv);
                  });
                  if (nearBottom) {
                    window.scrollTo(0,
                      document.body.scrollHeight);
                  }
                  markRead();
                }
              }
            }).catch(function () {});
        }, 5000);
        var olderBtn = $('#flv-chat-older');
        if (olderBtn) olderBtn.addEventListener('click', function () {
          if (olderBtn.disabled || !voices.length) return;
          olderBtn.disabled = true; olderBtn.textContent = 'Lädt …';
          api('/chat-rooms/match-voice?match_id=' + matchId +
              '&before_id=' + intVal(voices[0].id))
            .then(function (r2) {
              if (!echoOk(r2) || !Array.isArray(r2.voice_messages)) {
                throw new Error('Ältere Sprachnachrichten konnten nicht geladen werden.');
              }
              var seen2 = {};
              voices.forEach(function (m) { seen2[intVal(m.id)] = true; });
              var older = arrOf(r2.voice_messages).filter(function (m) {
                return validId(m.id) && !seen2[intVal(m.id)]; });
              if (!older.length) { olderBtn.remove(); return; }
              voices = older.concat(voices);
              var list = $('#flv-chat-list');
              var y = window.scrollY, h = document.body.scrollHeight;
              list.insertAdjacentHTML('afterbegin',
                older.map(voiceMsgHtml).join(''));
              window.scrollTo(0, y + (document.body.scrollHeight - h));
              bindVoiceRecorder(el, conv, function () { loadChat(el, conv); });
              bindMatchText(el, conv, function () { loadChat(el, conv); });
              if (!flagTrue(r2.has_more)) olderBtn.remove();
              else { olderBtn.disabled = false;
                olderBtn.textContent = 'Ältere Sprachnachrichten laden'; }
            }).catch(function (e) {
              olderBtn.disabled = false;
              olderBtn.textContent = 'Ältere Sprachnachrichten laden';
              toast(e.message);
            });
        });
        $('#flv-chat-back').addEventListener('click', closeChat);
        $('#flv-chat-menu').addEventListener('click', function () {
          if (confirm('Match aufheben? Der Chat wird geschlossen.')) {
            api('/unmatch', { method: 'POST', body: { match_id: matchId } })
              .then(function (r2) {
                if (!echoOk(r2)) throw new Error('Server hat das Aufheben nicht bestätigt.');
                toast('Match aufgehoben.'); closeChat();
              })
              .catch(function (e) { toast(e.message); });
          }
        });
        $('#flv-chat-report').addEventListener('click', function () {
          var uid = validId((conv.user || {}).id)
            ? intVal((conv.user || {}).id) : null;
          if (!uid) return toast('Melden gerade nicht möglich.');
          var reason = prompt('Warum meldest du diese Person?');
          if (!reason) return;
          api('/report', { method: 'POST', timeoutMs: 8000, body: {
            target_user_id: uid, reason: 'other',
            details: reason.slice(0, 500), context: 'chat' } })
            .then(function (r2) {
              if (!echoOk(r2)) throw new Error('Server hat die Meldung nicht bestätigt.');
              toast('Meldung gesendet. Danke.');
            })
            .catch(function (e) { toast(e.message); });
        });
        $('#flv-chat-block').addEventListener('click', function () {
          var uid = validId((conv.user || {}).id)
            ? intVal((conv.user || {}).id) : null;
          if (!uid) return toast('Blockieren gerade nicht möglich.');
          if (!confirm('Diese Person blockieren? Match und Chat enden.')) return;
          api('/block', { method: 'POST', timeoutMs: 8000, body: { target_user_id: uid } })
            .then(function (r2) {
              if (!echoOk(r2)) throw new Error('Server hat das Blockieren nicht bestätigt.');
              toast('Blockiert.'); closeChat();
            })
            .catch(function (e) { toast(e.message); });
        });
      }).catch(function (e) {
        if (!state.chat || intVal(state.chat.match_id) !== matchId) return;
        stopChatPoll(); state.chat = null;
        navRemove('chat');
        fail(el, e, 'inbox');
      });
  }

  /* ---------- Dating ---------- */
  function datingActive(p) {
    /* Snapshot 78 (3262): 'false'-Strings sind kein Profil/
       keine Stadt/kein Standort - nur echtes true/1 zaehlt.
       144/9812 Stadt echt + nicht pausiert + kein Bot:
       sonst Discover->Gate->refresh Endlos-Schleife. */
    return !!(p && !isTestBotUser(p) &&
      flagTrue(p.profile_created) &&
      flagTrue(p.dating_visible) && flagTrue(p.show_city) &&
      flagTrue(p.has_location) && safeCityName(p.city) &&
      !legacyBotFlag(p.dating_suspended));
  }
  /* Snapshot 92 (4655): Dating-Karten nur echt (gueltige ID,
     Name, Alter 18-120 falls angegeben), Dubletten einmal. */
  function datingCards(list, allowNoCity143) { /*143/9712*/
    var seen = {};
    return arrOf(list).filter(function (c) {
      var id = validId(c.id) ? intVal(c.id)
        : validId(c.user_id) ? intVal(c.user_id) : null;
      var age = intVal(c.age);
      /* 129/8343 Bot/ohne Alter 18-120/ohne Stadt/pausiert/
         suspendiert/blockiert = keine Karte (Audit128-KI2 F11) */
      var explicitOff = ['dating_visible','profile_created',
        'show_city','has_location'].some(function (f) {
          return f in c && c[f] != null && !flagTrue(c[f]) &&
            !legacyBotFlag(c[f]); });
      var ineligible = isTestBotUser(c) || explicitOff ||
        legacyBotFlag(c.dating_suspended) || legacyBotFlag(c.suspended) ||
        legacyBotFlag(c.is_banned) || legacyBotFlag(c.blocked) ||
        legacyBotFlag(c.blocked_by_me) || legacyBotFlag(c.is_blocked);
      if (!id || seen[id] || !strVal(c.username).trim() || ineligible ||
          age == null || age < 18 || age > 120 ||
          (!allowNoCity143 && !datingCardCity(c))) return false; /*143/9712*/
      seen[id] = true; c.id = id; return true;
    });
  }
  /* Snapshot 78 (3263): Dating-Karte ohne genaue Daten -
     Stadt nur ohne ausdrueckliches Aus und nie als Adresse/
     Koordinate, Entfernung nur grob gerundet, Alter 18-120. */
  function datingCardCity(c) {
    if (!c || ('show_city' in c && c.show_city != null &&
        !flagTrue(c.show_city) && !legacyBotFlag(c.show_city))) return ''; /* 129/8343 Legacy-'1' */
    return safeCityName(c.city); /* 3361: nie Adresse/Koordinate */
  }
  function datingCardDistance(c) {
    /* Snapshot 80 (3470): Entfernung wie Stadt nur ohne
       ausdrueckliches Aus - show_distance=false/0/'false'
       versteckt sie, auch wenn ein Wert mitgeliefert wird. */
    if (!c || ('show_distance' in c && c.show_distance != null &&
        !flagTrue(c.show_distance) && !legacyBotFlag(c.show_distance))) { /* 129/8343 */
      return '';
    }
    /*144/9813 nur grobe Stufen wie Chat/Server - 'ca. 3 km'/
       'unter 5 km'/distance_km exakt verraten Naehe zu genau. */
    if (typeof c.distance_label === 'string') {
      var lab = c.distance_label.trim().replace(/\s+/g, ' ')
        .toLowerCase();
      var buckets = {
        'weniger als ca. 10 km': 'Weniger als ca. 10 km',
        'ca. 10 km': 'ca. 10 km', 'ca. 25 km': 'ca. 25 km',
        'ca. 50 km': 'ca. 50 km', 'über 50 km': 'über 50 km',
        'in deiner nähe': 'In deiner Nähe'
      };
      if (Object.prototype.hasOwnProperty.call(buckets, lab))
        return buckets[lab];
    }
    var n = numVal(c.distance_km);
    if (n == null || !isFinite(n) || n < 0) return '';
    if (n < 7) return 'Weniger als ca. 10 km';
    if (n < 17) return 'ca. 10 km';
    if (n < 37) return 'ca. 25 km';
    if (n < 75) return 'ca. 50 km';
    return 'über 50 km';
  }
  /*146/10024 Match-Modal auch in Profil-Dating (Glas-Neon,
    kein CDN): nur nach bestaetigtem Match, Chat erst im
    Posteingang (Server-Gate), Weiter/ESC schliesst. */
  function showMatchModal146(name, matchId) {
    if (!validId(matchId)) return;
    var old = document.querySelector('.flv-match-modal146');
    if (old) old.remove();
    var overlay = document.createElement('div');
    overlay.className = 'flv-match-modal146';
    overlay.innerHTML = '<div class="flv-match-modal-box146" ' +
      'role="dialog" aria-modal="true" aria-label="Match">' +
      '<div style="font-size:52px">💘</div><h2>Match mit ' +
      esc(name || '') + '</h2><p class="flv-note">Text + ' +
      'Sprachnachricht gehen jetzt. Anruf direkt, kein ' +
      'TURN-Server.</p><div class="flv-row">' +
      '<button type="button" class="flv-btn" ' +
      'id="flv-match-chat146">💬 Chat öffnen</button>' +
      '<button type="button" class="flv-btn alt" ' +
      'id="flv-match-more146">💘 Weiter swipen</button>' +
      '</div></div>';
    function close() {
      overlay.remove();
      document.removeEventListener('keydown', key, true);
    }
    function key(ev) {
      if (ev.key === 'Escape') { ev.preventDefault(); close(); }
    }
    overlay.addEventListener('click', function (ev) {
      if (ev.target === overlay) close();
    });
    document.addEventListener('keydown', key, true);
    document.body.appendChild(overlay);
    overlay.querySelector('#flv-match-more146')
      .addEventListener('click', close);
    var chatBtn = overlay.querySelector('#flv-match-chat146');
    chatBtn.addEventListener('click', function () {
      close(); state.loaded.inbox = false; show('inbox');
    });
    chatBtn.focus();
  }
  function loadDating() {
    var el = $('#flv-view-dating'); loading(el);
    api('/dating/profile', { timeoutMs: 8000 }).then(function (r) {
      if (!echoOk(r) || !r.profile || typeof r.profile !== 'object' ||
          Array.isArray(r.profile)) {
        throw new Error('Dating konnte nicht geladen werden.');
      } /* 4655 */
      state.dating = r.profile;
      $('#flv-dating-tab').hidden = !flagTrue(state.dating.profile_created) || isTestBotUser(state.dating); /*144 Dating unsichtbar ohne eigenes Profil, Bot nie*/
      if (!flagTrue(state.dating.profile_created)) return datingCreate(el, false);
      if (!datingActive(state.dating)) return datingCreate(el, true);
      datingDiscover(el);
    }).catch(function (e) { fail(el, e, 'dating'); });
  }
  function datingCreate(el, exists) {
    var p = state.dating || {};
    el.innerHTML =
      '<div class="flv-card"><h2 style="margin:0 0 6px">💘 ' +
      (exists ? 'Dating ist aus' : 'Dating-Profil erstellen') + '</h2>' +
      '<p class="flv-note">Nur mit eigenem Profil, Stadt + ' +
      'grober Standort nur im Dating. Genaue Daten: nie.</p>' +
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
      esc(strVal(p.bio)) + '</textarea>' + /* 133/8785 kein [object Object] */
      '<label class="flv-label">Interessen (Pflicht, mit Komma trennen) <span class="flv-count" data-count-for="flv-d-interests"></span></label>' +
      '<input class="flv-input" id="flv-d-interests" maxlength="200" placeholder="z. B. Musik, Spiele, Natur" value="' +
      esc(strVal(p.interests)) + '">' +
      '<label class="flv-label">Ich suche … (Pflicht, kurz) <span class="flv-count" data-count-for="flv-d-looking"></span></label>' +
      '<input class="flv-input" id="flv-d-looking" maxlength="60" placeholder="z. B. Ernsthaftes Kennenlernen" value="' +
      esc(strVal(p.looking_for)) + '">' +
      '<div class="flv-row"><div style="flex:1"><label class="flv-label">Alter von</label>' +
      '<input class="flv-input" id="flv-d-agemin" type="number" min="18" max="120" value="' +
      esc(intVal((p.preferences || {}).age_min) >= 18 &&
        intVal((p.preferences || {}).age_min) <= 120
        ? intVal((p.preferences || {}).age_min) : 18) + '"></div>' + /* 133/8785 */
      '<div style="flex:1"><label class="flv-label">bis</label>' +
      '<input class="flv-input" id="flv-d-agemax" type="number" min="18" max="120" value="' +
      esc(intVal((p.preferences || {}).age_max) >= 18 &&
        intVal((p.preferences || {}).age_max) <= 120
        ? intVal((p.preferences || {}).age_max) : 120) + '"></div>' +
      '<div style="flex:1"><label class="flv-label">Umkreis</label>' +
      '<select class="flv-select" id="flv-d-dist">' +
      [[5, '5 km'], [10, '10 km'], [25, '25 km'], [50, '50 km'], [100, '100 km'], [0, 'Überall']]
        .map(function (o) {
          var cur = (p.preferences || {}).max_distance_km;
          if (cur == null) cur = 50;
          return '<option value="' + o[0] + '"' + (Number(cur) === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
        }).join('') + '</select></div></div>' +
      '<label class="flv-check"><input type="checkbox" id="flv-d-city"' +
      (flagTrue(p.show_city) ? ' checked' : '') + '> Ich zeige meine Stadt im Dating</label>' +
      '<label class="flv-check"><input type="checkbox" id="flv-d-loc"' +
      (flagTrue(p.has_location) ? ' checked' : '') + '> Groben Standort aktivieren (Pflicht für Dating)</label>' +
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
      if (flagTrue(p.has_location)) {
        /* Grober Standort ist schon gespeichert: ein Schritt, kein GPS. */
        btn.disabled = true; btn.textContent = 'Wird gespeichert …';
        fields.dating_visible = true;
        api('/dating/profile', { method: 'POST', timeoutMs: 8000, body: fields })
          .then(function (r) {
            /* 87 (4156): an nur mit Echo profile_created+visible */
            if (!echoOk(r) || r.profile_created !== true ||
                r.dating_visible !== true) {
              throw new Error('Server hat Dating-an nicht bestätigt.');
            }
            toast('Dating ist an.'); refresh('dating');
          })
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
        api('/dating/profile', { method: 'POST', timeoutMs: 8000, body: fields })
          .then(function (r) {
            if (!echoOk(r) || r.profile_created !== true) {
              throw new Error('Server hat das Dating-Profil nicht bestätigt.');
            }
            stage = 1;
            // Snapshot 72 (KI6): genaue Koordinate verlaesst Geraet nie, 0,05-Raster wie Chat.
            var coarse = function (v) { return Number((Math.round(v / 0.05) * 0.05).toFixed(2)); };
            var lat110 = pos && pos.coords ? Number(pos.coords.latitude) : NaN; /* 110/6473 */
            var lon110 = pos && pos.coords ? Number(pos.coords.longitude) : NaN;
            if (!isFinite(lat110) || !isFinite(lon110) ||
                lat110 < -90 || lat110 > 90 || lon110 < -180 || lon110 > 180)
              throw new Error('Standort gerade nicht verfügbar. Es wurde kein Standort gespeichert.');
            return api('/dating/location', { method: 'POST', timeoutMs: 8000, body: {
              latitude: coarse(lat110), longitude: coarse(lon110) } });
          })
          .then(function (r) {
            if (!echoOk(r)) {
              throw new Error('Server hat den Standort nicht bestätigt.');
            }
            stage = 2;
            return api('/dating/profile', { method: 'POST', timeoutMs: 8000, body: { dating_visible: true } });
          })
          .then(function (r) {
            if (!echoOk(r) || r.profile_created !== true ||
                r.dating_visible !== true) {
              throw new Error('Server hat Dating-an nicht bestätigt.');
            }
            toast('Dating ist an.'); refresh('dating');
          })
          .catch(function (e) {
            toast(e.message);
            /* Profil schon erstellt, aber Standort/Aktivierung offen:
               Formular mit echtem Stand neu laden. Sonst Eingaben behalten. */
            if (stage > 0) refresh('dating');
            else { btn.disabled = false; btn.textContent = label; }
          });
      }, function (err) { /* 110/6473 ehrlich je Fehlerart */
        btn.disabled = false; btn.textContent = label;
        toast(err && err.code === 1
          ? 'Standort wurde abgelehnt. Ohne groben Standort kein Dating.'
          : err && err.code === 3
          ? 'Standort hat zu lange gedauert. Bitte erneut versuchen – ohne Standort kein Dating.'
          : 'Standort gerade nicht verfügbar. Bitte draußen oder später erneut versuchen – ohne Standort kein Dating.');
      }, { timeout: 12000, maximumAge: 60000, enableHighAccuracy: false }); /* 110/6473 max. 1 Min. alt statt 10 */ // Snapshot 87: Standort nur grob, nur fuer Dating, nur auf Klick - nie fuer alle Nutzer/beim Start
    });
    var del = $('#flv-d-delete');
    if (del) del.addEventListener('click', function () {
      if (!confirm('Dating-Profil wirklich löschen? Matches und Chats enden.')) return;
      api('/dating/profile', { method: 'DELETE', timeoutMs: 8000 })
        .then(function (r) {
          if (!echoOk(r) || r.profile_created !== false ||
              r.dating_visible !== false) {
            throw new Error('Server hat das Löschen nicht bestätigt.');
          }
          toast('Dating-Profil gelöscht.'); refresh('dating');
        })
        .catch(function (e) { toast(e.message); });
    });
  }

  /* Snapshot 88 (4242/4244): Premium "Wer mag mich" + Swipe-Geste.
     Ohne Premium nur Anzahl (Server gibt keine Namen). Like zurueck
     ist ein normaler Swipe und kann ein Match geben. */
  function likesBoxHtml() {
    return '<div class="flv-card" id="flv-likes-box">' +
      '<div class="flv-row"><button class="flv-btn alt" id="flv-likes-btn">' +
      '💘 Wer mag mich?</button></div><div id="flv-likes-list"></div></div>';
  }
  function bindLikes(el) {
    var btn = $('#flv-likes-btn', el);
    if (!btn) return;
    btn.addEventListener('click', function () {
      var list = $('#flv-likes-list', el);
      btn.disabled = true; btn.textContent = 'Lädt …';
      api('/dating/likes', { timeoutMs: 8000 }).then(function (r) {
        btn.disabled = false; btn.textContent = '💘 Wer mag mich?';
        if (!echoOk(r)) throw new Error('Server hat das nicht bestätigt.');
        var countN = intVal(r.count);
        if (countN == null || countN < 0) {
          throw new Error('Server hat das nicht bestätigt.');
        } /* 4656 */
        var count = countN;
        /* 145/9985: Server zaehlt exakt (144), auch ohne
           Premium - '50+' versteckte die echte Zahl (z. B. 73). */
        var countLabel = String(count);
        if (!flagTrue(r.premium)) {
          list.innerHTML = '<p class="flv-note">🔒 ' + (count
            ? countLabel + (count === 1 ? ' Person mag' : ' Personen mögen') +
              ' dich. Wer genau, siehst du mit ⭐ Premium (im Shop mit Coins/Diamanten).'
            : 'Noch mag dich niemand – oder alle sind schon entschieden. Mit ⭐ Premium würdest du hier sehen, wer dich mag.') +
            '</p>';
          return;
        }
        if (!Array.isArray(r.profiles)) {
          throw new Error('Server hat das nicht bestätigt.');
        }
        var profiles = datingCards(r.profiles, true); /*143/9712 Likes Stadt=null*/ /* 4656 */
        if (profiles.length > count && !isTrunc(r)) {
          count = profiles.length; countLabel = String(count);
        }
        if (!profiles.length) {
          /* 5156: count>0 aber keine zeigbaren Profile ist nicht
             'niemand' - ehrlich unbekannt statt Fake-0. */
          list.innerHTML = '<p class="flv-note">⭐ Premium aktiv. ' +
            (count > 0
              ? 'Der Server meldet ' + countLabel + ', aber keine ' +
                'zeigbaren Profile – bitte später erneut versuchen.'
              : 'Noch mag dich niemand, zu dem du dich nicht ' +
                'schon entschieden hast.') + '</p>';
          return;
        }
        /*153/11932 Echte Server-Zahl zeigen, nicht nur die
           gezeigte Teilmenge (30 von 73 war falsch exakt). */
        countLabel = String(count);
        list.innerHTML = '<p class="flv-note">⭐ Premium: ' + countLabel +
          ' mögen dich.' +
          (profiles.length < count
            ? ' Gezeigt: ' + profiles.length + ' von ' + count +
              ' (weitere in Dating unter „Wer mag mich?“).'
            : '') +
          ' ❤️ zurück = Match, dann Text und Sprachnachricht.</p>' +
          profiles.map(function (c) {
            var meta = [intVal(c.age) != null && intVal(c.age) >= 18 &&
              intVal(c.age) <= 120 ? intVal(c.age) + ' Jahre' : '',
              ].filter(Boolean) /*143/9712 Standort nur Swipe*/.join(' · ');
            return '<div class="flv-person">' + avatar(c, true) +
              '<div class="who"><b>' + esc(safeDisplayName(c)) +
              (flagTrue(c.super_like) ? ' 💘' : '') + '</b>' +
              testBotBadge(c) + '<span>' + /* 107/6157 */
              esc(meta || ('@' + (c.username || ''))) + '</span></div>' +
              '<button class="flv-btn sm" data-like-back="' + intVal(c.id) +
              '">❤️</button><button class="flv-btn sm alt" data-like-no="' +
              intVal(c.id) + '">✕</button>' +
              '<button class="flv-btn sm alt" data-like-report="' +
              intVal(c.id) + '" aria-label="Melden">🚩</button>' +
              '<button class="flv-btn sm alt" data-like-block="' +
              intVal(c.id) + '" aria-label="Blockieren">⛔</button></div>'; /*146 Melden/Blockieren*/
          }).join('');
        var decide = function (id, liked, b) {
          /* 5156: beide Knoepfe dieser Person sperren, kein
             paralleles Like+Nein auf dieselbe Person. */
          list.querySelectorAll('[data-like-back="' + id + '"],' +
            '[data-like-no="' + id + '"]')
            .forEach(function (x) { x.disabled = true; });
          api('/dating/swipe', { method: 'POST', timeoutMs: 8000, body: {
            to_user_id: id, liked: liked, super_like: false } })
            .then(function (r2) {
              /*144/9813 Echo muss Person+Entscheidung meinen,
                Match nur matched:true + echte match_id. */
              if (!echoOk(r2) || intVal(r2.to_user_id) !== id ||
                  flagTrue(r2.liked) !== !!liked ||
                  (liked && flagTrue(r2.matched) &&
                   !validId(r2.match_id)) ||
                  (!liked && flagTrue(r2.matched)))
                throw new Error('Server hat deine Entscheidung nicht bestätigt.');
              if (liked && flagTrue(r2.matched) &&
                  validId(r2.match_id)) {
                var pc146 = profiles.filter(function (x) {
                  return intVal(x.id) === id; })[0];
                showMatchModal146(pc146
                  ? safeDisplayName(pc146) : '', r2.match_id);
              } /*146*/
              toast(liked && flagTrue(r2.matched) && validId(r2.match_id)
                ? '💘 Match! Schreiben + Sprachnachricht im Posteingang.'
                : liked ? '❤️ Like gesendet.' : '✕ Weiter.');
              btn.click();
            }).catch(function (e) {
              list.querySelectorAll('[data-like-back="' + id + '"],' +
                '[data-like-no="' + id + '"]')
                .forEach(function (x) { x.disabled = false; });
              toast(e.message);
            });
        };
        list.querySelectorAll('[data-like-back]').forEach(function (b) {
          b.addEventListener('click', function () {
            decide(Number(b.getAttribute('data-like-back')), true, b); });
        });
        list.querySelectorAll('[data-like-no]').forEach(function (b) {
          b.addEventListener('click', function () {
            decide(Number(b.getAttribute('data-like-no')), false, b); });
        });
        /*146 Melden/Blockieren auch in Wer-mag-mich*/
        list.querySelectorAll('[data-like-report]').forEach(function (b) {
          b.addEventListener('click', function () {
            var id = Number(b.getAttribute('data-like-report'));
            var reason = prompt('Warum meldest du dieses Profil?');
            if (!reason) return;
            b.disabled = true;
            api('/report', { method: 'POST', timeoutMs: 8000, body: {
              target_user_id: id, reason: 'other',
              details: reason.slice(0, 500), context: 'dating' } })
              .then(function (r3) {
                if (!echoOk(r3)) throw new Error(
                  'Server hat die Meldung nicht bestätigt.');
                toast('Meldung gesendet. Danke.');
              }).catch(function (e) {
                b.disabled = false; toast(e.message);
              });
          });
        });
        list.querySelectorAll('[data-like-block]').forEach(function (b) {
          b.addEventListener('click', function () {
            var id = Number(b.getAttribute('data-like-block'));
            if (!confirm('Diese Person blockieren?')) return;
            b.disabled = true;
            api('/block', { method: 'POST', timeoutMs: 8000,
              body: { target_user_id: id } })
              .then(function (r3) {
                if (!echoOk(r3)) throw new Error(
                  'Server hat das Blockieren nicht bestätigt.');
                toast('Blockiert.'); btn.click();
              }).catch(function (e) {
                b.disabled = false; toast(e.message);
              });
          });
        });
      }).catch(function (e) {
        btn.disabled = false; btn.textContent = '💘 Wer mag mich?';
        toast(e.message);
      });
    });
  }
  /* Karte ziehen: rechts = Like, links = Nein, sonst zurueckfedern.
     Knoepfe bleiben. Start auf Knopf/Link zieht nicht. */
  function bindSwipeGesture(card, swipe) {
    if (!card) return;
    var startX = 0, startY = 0, dx = 0, dy = 0, dragging = false;
    var dragId = null; /* 129/8344 ein Finger, Cancel != Entscheidung */
    card.style.touchAction = 'pan-y'; /* 129/8344 Seite scrollt weiter */
    card.addEventListener('pointerdown', function (ev) {
      if (dragging || ev.button > 0 || ev.isPrimary === false) return; /* 142/9623 */
      if (ev.target.closest('button, a, input, select, textarea')) return;
      dragging = true; dragId = ev.pointerId;
      dx = 0; dy = 0; startX = ev.clientX; startY = ev.clientY;
      try { card.setPointerCapture(ev.pointerId); } catch (e) {}
    });
    card.addEventListener('pointermove', function (ev) {
      if (!dragging || ev.pointerId !== dragId) return;
      dx = ev.clientX - startX; dy = ev.clientY - startY;
      card.style.transform = 'translate(' + dx + 'px,' + Math.min(0, dy) + 'px) rotate(' +
        (dx / 18) + 'deg)';
      card.classList.toggle('swipe-like', dx > 40);
      card.classList.toggle('swipe-no', dx < -40);
      card.classList.toggle('swipe-super', dy < -40 && Math.abs(dx) < 60);
    });
    var end = function (ev, cancelled) {
      if (!dragging || (ev && ev.pointerId !== dragId)) return;
      if (!cancelled && ev) { dx = ev.clientX - startX; dy = ev.clientY - startY; }
      dragging = false; dragId = null;
      card.classList.remove('swipe-like', 'swipe-no', 'swipe-super');
      card.style.transform = '';
      /* 129/8344 Achsen-Dominanz, Cancel entscheidet nie */
      if (!cancelled && dy < -90 && Math.abs(dy) > Math.abs(dx)) swipe(true, true);
      else if (!cancelled && dx > 90 && Math.abs(dx) > Math.abs(dy)) swipe(true);
      else if (!cancelled && dx < -90 && Math.abs(dx) > Math.abs(dy)) swipe(false);
      dx = 0; dy = 0;
    };
    card.addEventListener('pointerup', function (ev) { end(ev, false); });
    card.addEventListener('pointercancel', function (ev) { end(ev, true); });
  }
  function datingDiscover(el) {
    loading(el);
    api('/dating/discover', { timeoutMs: 8000 }).then(function (r) {
      if (!echoOk(r) || !Array.isArray(r.profiles)) {
        throw new Error('Dating-Profile konnten nicht geladen werden.');
      } /* 4655 */
      state.cards = datingCards(r.profiles); state.cardIdx = 0;
      /*143/9714 Undo auch nach Reload (Server-Stand), nur
        wenn lokal keine frischere Entscheidung steht.*/
      if (!state.datingUndo143 && flagTrue(r.can_undo) &&
          r.last_swipe && validId(r.last_swipe.to_user_id)) {
        state.datingUndo143 = { id: intVal(r.last_swipe.to_user_id),
          idx: null };
      }
      renderCard(el);
    }).catch(function (e) {
      /*144/9812 Gate ehrlich als Setup zeigen statt refresh
        (Profil->Discover->Gate->Profil = Endlos-Laden). */
      if (e.code && e.code.indexOf('dating_') === 0) {
        toast(e.message || 'Dating ist gerade nicht aktiv.');
        if (state.dating) state.dating.dating_visible = false;
        datingCreate(el, !!(state.dating &&
          flagTrue(state.dating.profile_created)));
        return;
      }
      fail(el, e, 'dating');
    });
  }
  /*143/9714 Undo fehlte in der Profil-Dating-Ansicht komplett
    (Chat hatte es). Nur letzte Entscheidung, Server prueft
    Match-Start; Erfolg erst mit Echo undone:true.*/
  function bindDatingUndo143(el) {
    var b = $('#flv-sw-undo', el);
    if (!b) return;
    b.addEventListener('click', function () {
      var u = state.datingUndo143;
      if (!u || b.disabled) return;
      b.disabled = true;
      api('/dating/swipe/undo', { method: 'POST', timeoutMs: 8000,
        body: { to_user_id: u.id } }).then(function (r) {
        if (!echoOk(r) || r.undone !== true ||
            intVal(r.to_user_id) !== u.id) { /*146 Echo Person*/
          throw new Error('Server hat das Zurücknehmen nicht bestätigt.');
        }
        state.datingUndo143 = null;
        toast(r.match_kept_started === true
          ? '↩️ Entscheidung zurückgenommen. Match-Chat bleibt (Nachrichten vorhanden).'
          : '↩️ Entscheidung zurückgenommen.'); /*153/11933*/
        if (u.idx != null && state.cards[u.idx] &&
            intVal(state.cards[u.idx].id) === u.id) {
          state.cardIdx = u.idx; renderCard(el);
        } else refresh('dating');
      }).catch(function (e) {
        /*148 409/404: Entscheidung steht nicht mehr zum
          Zuruecknehmen - kein toter Undo-Knopf in Endlosschleife.*/
        if (e.status === 409 || e.status === 404) {
          state.datingUndo143 = null;
          b.disabled = true;
        } else b.disabled = false;
        toast(e.message);
      });
    });
  }
  function datingUndoHtml143() {
    return '<div class="flv-row"><button class="flv-btn alt" ' +
      'id="flv-sw-undo"' + (state.datingUndo143 ? '' : ' disabled') +
      '>↩️ Letzte Entscheidung zurück</button></div>';
  }
  function renderCard(el) {
    var c = state.cards[state.cardIdx];
    var off = '<div class="flv-row"><button class="flv-btn alt" id="flv-d-off">Dating ausschalten</button></div>';
    if (!c) {
      el.innerHTML = empty('💘', 'Gerade keine weiteren Profile in deiner Nähe.') +
        likesBoxHtml() +
        '<div class="flv-card"><div class="flv-row">' +
        '<button class="flv-btn" id="flv-d-reload">Neu laden</button></div>' +
        datingUndoHtml143() + off + '</div>'; /*143/9714*/
      $('#flv-d-reload', el).addEventListener('click', function () { refresh('dating'); });
      bindLikes(el); bindDatingUndo143(el);
      return bindDatingOff(el);
    }
    /* Snapshot 70 (2461): Dating-Foto nur als gepruefte Bild-URL
       (kein lokaler/fremder Probe-Abruf ueber photos[0]). */
    /* 142/9621: kaputtes photos[0] (Junk/Objekt) darf das
       echte Profilbild nicht verstecken - alle Fotos, dann
       Avatar-Aliase; erst dann ehrlich Initiale. */
    var photo142 = null;
    (Array.isArray(c.photos) ? c.photos : []).forEach(function (ph) {
      if (photo142) return;
      photo142 = safeImgUrl(ph) || (ph && typeof ph === 'object'
        ? safeImgUrl(ph.url) || safeImgUrl(ph.avatar_url) ||
          safeImgUrl(ph.photo_url) : null);
    });
    var ownDatingImg143=function(u){return u&&/^\/(api\/)?(media|profile\/(avatar|banner))\//.test(u)?u:null}; /*143/9718 nur eigener Pfad*/
    /* 144/9854: ohne avatar_url ehrlich per Username laden
       (profile_media), 404 -> Initiale unten, TEST nie. */
    /*148/10221: explizites avatar_url=null/leer (entfernt/
      privat) schlaegt den Namens-Fallback - sonst kam das
      entfernte Bild auf der Dating-Karte zurueck. */
    var avatarAus148 = c && 'avatar_url' in c &&
      (c.avatar_url === null || (typeof c.avatar_url === 'string' &&
        !c.avatar_url.trim()));
    var photo = ownDatingImg143(photo142) || ownDatingImg143(avatarUrlOf(c)) ||
      (!avatarAus148 && !isTestBotUser(c) && /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/
        .test(strVal(c.username).trim())
        ? '/api/profile/avatar/' + strVal(c.username).trim() : null);
    var ageN = intVal(c.age);
    var cardCity = datingCardCity(c);
    var meta = [ageN != null && ageN >= 18 && ageN <= 120
                  ? ageN + ' Jahre' : '',
                cardCity ? '📍 ' + cardCity : '',
                datingCardDistance(c)]
      .filter(Boolean).join(' · ');
    el.innerHTML =
      '<div class="flv-card flv-dcard"><div class="flv-dphoto">' +
      (photo
        ? '<img alt="" draggable="false" style="touch-action:none" decoding="async" fetchpriority="high" referrerpolicy="no-referrer" data-initial="' + /*144 Hoch-Super ab Foto, kein Bild-Drag*/
          initial(c.display_name || c.username) + '" src="' + esc(photo) + '">' +
          /*148/KI2 Lupe auf der Dating-Karte (Knopf, Swipe
            startet nie darauf; Bot-Karten gibt es hier nicht)*/
          '<button type="button" class="flv-lupe148" ' +
          'data-flv-zoom155="' + esc(photo) + '" ' +
          'data-lupe-name155="' + esc(safeDisplayName(c)) + '" ' +
          'data-flv-zoom-alt155="Foto von ' +
          esc(safeDisplayName(c)) + '" aria-label="Foto von ' +
          esc(safeDisplayName(c)) +
          ' groß ansehen" title="Foto groß ansehen">🔍</button>'
        : initial(c.display_name || c.username)) + '</div>' +
      '<div class="flv-dbody"><div class="flv-name">' + esc(safeDisplayName(c)) + testBotBadge(c) + '</div>' + /* 107/6157 */
      '<p class="flv-user">@' + esc(c.username) + (meta ? ' · ' + esc(meta) : '') + '</p>' +
      (c.dating_bio || c.bio ? '<p class="flv-bio">' + esc(c.dating_bio || c.bio) + '</p>' : '') +
      (c.looking_for ? '<p class="flv-note">Sucht: ' + esc(c.looking_for) + '</p>' : '') +
      (c.interests ? '<div class="flv-chips">' + String(c.interests).split(',').map(function (i) {
        return i.trim() ? '<span>' + esc(i.trim()) + '</span>' : ''; }).join('') + '</div>' : '') +
      '<div class="flv-swipe"><button id="flv-sw-no" aria-label="Nein">✕</button>' +
      '<button id="flv-sw-super" class="super" aria-label="Super-Herz">⭐</button>' +
      '<button id="flv-sw-yes" class="like" aria-label="Gefällt mir">❤️</button></div>' +
      datingUndoHtml143() + /*143/9714*/
      '<div class="flv-row"><button class="flv-btn alt" id="flv-sw-report">Melden</button>' +
      '<button class="flv-btn alt" id="flv-sw-block">Blockieren</button></div>' +
      '<p class="flv-note">Ziehen: → ❤️ · ← ✕ · ↑ ⭐</p>' + /* 142/9625 Text+Voice nach Match, kein 'Text nie' */
      off + '</div></div>' + likesBoxHtml();
    var swipe = function (liked, superLike) {
      ['#flv-sw-no', '#flv-sw-super', '#flv-sw-yes'].forEach(function (id) {
        var b = $(id, el); if (b) b.disabled = true;
      });
      api('/dating/swipe', { method: 'POST', timeoutMs: 8000, body: {
        to_user_id: Number(c.id || c.user_id), liked: liked, super_like: !!superLike } })
        .then(function (r) {
          /*144/9813 Echo Person/Entscheidung/Super pruefen,
            Match nur matched:true + echte match_id (match_id
            allein/'false' war Fake-Match). */
          if (!echoOk(r) || intVal(r.to_user_id) !== intVal(c.id) ||
              flagTrue(r.liked) !== !!liked ||
              flagTrue(r.super_like) !== !!superLike ||
              (liked && flagTrue(r.matched) && !validId(r.match_id)) ||
              (!liked && flagTrue(r.matched))) {
            throw new Error('Server hat deine Entscheidung nicht bestätigt.');
          }
          if (liked && flagTrue(r.matched) && validId(r.match_id)) {
            showMatchModal146(safeDisplayName(c), r.match_id); /*146*/
            toast('💘 Match! Schreiben + Sprachnachricht im Posteingang.');
            state.loaded.inbox = false;
          }
          state.datingUndo143 = { id: intVal(c.id), idx: state.cardIdx }; /*143/9714*/
          state.cardIdx++; renderCard(el);
        }).catch(function (e) {
          if (e.status === 409) { state.datingUndo143 = null; /*143/9714*/
            toast('Deine Entscheidung zu diesem Profil steht schon.');
            state.cardIdx++; renderCard(el); return;
          }
          if (e.status === 404) { state.datingUndo143 = null; /*143/9714 129/8344 veraltete Karte weg*/
            toast('Dieses Profil ist nicht mehr verfügbar.');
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
    bindSwipeGesture($('.flv-dcard', el), swipe);
    bindLikes(el); bindDatingUndo143(el); /*143/9714*/
    $('#flv-sw-no').addEventListener('click', function () { swipe(false); });
    $('#flv-sw-yes').addEventListener('click', function () { swipe(true); });
    $('#flv-sw-super').addEventListener('click', function () { swipe(true, true); });
    $('#flv-sw-block').addEventListener('click', function () {
      if (!confirm('Diese Person blockieren?')) return;
      api('/block', { method: 'POST', timeoutMs: 8000, body: { target_user_id: Number(c.id || c.user_id) } })
        .then(function (r) {
          if (!echoOk(r)) throw new Error('Server hat das Blockieren nicht bestätigt.');
          toast('Blockiert.'); state.cardIdx++; renderCard(el);
        })
        .catch(function (e) { toast(e.message); });
    });
    $('#flv-sw-report').addEventListener('click', function () {
      var reason = prompt('Warum meldest du dieses Profil?');
      if (!reason) return;
      api('/report', { method: 'POST', timeoutMs: 8000, body: {
        target_user_id: Number(c.id || c.user_id), reason: 'other',
        details: reason.slice(0, 500), context: 'dating' } })
        .then(function (r) {
          if (!echoOk(r)) throw new Error('Server hat die Meldung nicht bestätigt.');
          toast('Meldung gesendet. Danke.'); state.cardIdx++; renderCard(el);
        })
        .catch(function (e) { toast(e.message); });
    });
    bindDatingOff(el);
  }
  function bindDatingOff(el) {
    var b = $('#flv-d-off', el);
    if (!b) return;
    b.addEventListener('click', function () {
      if (!confirm('Dating ausschalten? Matches und Chats enden und dein grober Standort wird gelöscht.')) return;
      api('/dating/profile', { method: 'POST', timeoutMs: 8000, body: { dating_visible: false } })
        .then(function (r) {
          if (!echoOk(r) || r.dating_visible !== false) {
            throw new Error('Server hat Dating-aus nicht bestätigt.');
          }
          toast('Dating ist aus.'); refresh('dating');
        })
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
    navPush('flivo', 'inbox', function () { flivoClose(); },
      function () { return flivo.open; });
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
    navRemove('flivo');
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
    /* 123/7750: Fake-Domain auch 'flivanto . de',
       'flivanto[.]de', Unicode-Punkt erkennen. */
    var t = ' ' + String(text).toLowerCase()
      .replace(/[\u3002\uff0e\u2024]/g, '.')
      .replace(/\[\s*(\.|dot)\s*\]|\(\s*(\.|dot)\s*\)/g, '.')
      .replace(/\s+(dot|punkt)\s+/g, '.') /* 126/8050 */
      .replace(/\bflivanto\s+minus\s+/g, 'flivanto-') /* 127/8150 */
      .replace(/\bwww\s+(?=flivanto)/g, 'www.')
      .replace(/flivanto\s+(de|com|app|net|org|io|dev)\b/g, 'flivanto.$1')
      .replace(/flivanto\s*[.-]\s*/g, 'flivanto.') + ' ';
    var rules = [
      [/beitrag|highlight|feed|entdecken|create|video hochladen|eigenes video|videochat|social login|google anmeld|apple anmeld|facebook anmeld|tiktok anmeld|youtube|vorlage/, 'Das gibt es nicht mehr. Kern: Dating, Chat, Live, Spiele, Profil, Wallet, Geschenke, Support, Admin, News. Anmelden nur mit E-Mail/Benutzername.', null],
      [/news|neuigkeiten/, 'Die News stehen im News-Bereich der App.', null],
      /* 117/7152+7155+7156+7159: tausche/bis-0, Fehler-
         bericht, Admin-Badge vor Premium, Mail-Spam nur
         mit Mail-Kontext (Chat-Spam = Melden unten).
         116/7055+7059: Support/Bug und Download/Domain/
         Spam fehlten im Fallback (ohne assistant.js landete
         'Bug im Wallet' bei Wallet, APK-Frage nirgends). */
      [/support|bug|fehler melden|fehlerbericht|fehler report|meldung.*(status|schreiben|senden|kategorie)|kategorie.*meldung/, /* 126/8047 */ 'Im Profil unter „Support & Bug-Reports“ (oder #support am Profil-Link) schreibst du eine Meldung mit Art, Titel und Beschreibung und siehst dort ihren Status (offen / wird geprüft / behoben / geschlossen) – er aktualisiert sich automatisch und sanft, du musst nichts neu laden. Bitte keine Passwörter oder genaue Adresse in die Meldung schreiben. Test-Bots sind als 🤖 Test-Bot gekennzeichnet.',
        { label: '👤 Profil / Support öffnen', view: 'profile' }],
      [/download|herunterladen|apk|app installieren|app von anderer seite|iphone|ipad|ios|safari|home-bildschirm|play ?store|app ?store|(mail|e-mail|bestätigungsmail|bestaetigungsmail).*(nicht angekommen|fehlt|kommt nicht)|domain|flivanto[.-][a-z]{2,}|flivantoapp|flivanto\.pages\.dev\.[a-z]|pages\.dev|(spam|junk)[- ]?ordner|(mail|e-mail|bestätig|bestaetig|passwort).*(spam|junk)|(spam|junk).*(mail|bestätig|bestaetig|passwort)|bestätigungsmail|bestaetigungsmail|mail kommt nicht/, 'Ehrlich: Die echte Flivanto-Adresse ist flivanto.pages.dev – eine eigene Domain gibt es noch nicht – nur genau flivanto.pages.dev ist echt, flivanto.de/.com/.app, flivanto-de.com oder flivanto.pages.dev mit Anhang gehören nicht zu Flivanto (dort nie dein Passwort eingeben). Die Android-App (APK) gibt es nur direkt auf flivanto.pages.dev, nie aus Chats oder von anderen Seiten. iPhone/iOS: flivanto.pages.dev in Safari öffnen, Teilen → „Zum Home-Bildschirm“. Die Bestätigungs- und Passwort-E-Mail kann im Spam-/Junk-Ordner landen – bitte auch dort prüfen.',
        { label: '👤 Profil / App & Adresse öffnen', view: 'profile' }],
      [/registrier|anmeld|login|konto erstellen|geburtstag.*18|18.*geburtstag|roboter|captcha|turnstile|passwort vergessen/, '„Registrierung“ und „Anmeldung“ sind getrennt. Registrierung 18–120 mit Geburtstag + Haken „Ich bin kein Roboter“; der Link in der Bestätigungs-Mail (evtl. Spam) meldet dich direkt an. Anmelden mit E-Mail/Benutzername, auch auf mehreren Geräten.', null], /* 126/8049 + 132/8686 */
      [/zahlen.*(aktualisier|automatisch|live|flacker)|flacker|guthaben.*aktualisier/, 'Deine Profil-Zahlen, dein Wallet-Guthaben und der Status deiner Support-Meldungen aktualisieren sich automatisch und sanft im Hintergrund, solange du im Profil bist – nur geänderte Werte werden ersetzt, du musst nichts manuell neu laden. „…“ heißt unbekannt/lädt, nicht 0.',
        { label: '👤 Profil öffnen', view: 'profile' }],
      [/(admin|owner|chef|boss|inhaber).*(badge|abzeichen|erkennen|schalter|versteckt|rang|krone|sichtbar|symbol|zeichen|stern|schild)|(badge|abzeichen|krone|symbol).*(admin|owner|chef)/ /* 127/8145 */, /* 126/8045 */ 'Admins sind öffentlich nicht erkennbar: kein Abzeichen, kein Rang am Profil, und ob ein Konto Admin ist, sieht man ihm nicht an. Einen Admin-Bereich und den Schalter dafür gibt es nur im eigenen Profil des berechtigten Kontos, nie öffentlich und nie bei anderen.', null], /* 117/7156 */
      /* 118/7257: 'Betrueger/Spam im Chat melden' ist
         Melden, nicht Posteingang/Dating (Mail-Spam steht
         oben bei Download/Domain). */
      [/melden|blockier|betrug|betrüger|spam|scam|phishing/, 'Spam, Betrug oder störende Leute: Melde die Person bzw. den Inhalt und blockiere sie – dann kann sie dich nicht mehr anschreiben. Klicke keine verdächtigen Links an und lade nichts von Fremden herunter; die echte App gibt es nur auf flivanto.pages.dev. Flivanto fragt dich nie im Chat nach Passwort, Adresse oder Geld – wer das tut, ist ein Betrüger, auch wenn er sich „Admin“ oder „Support“ nennt (Admins sind öffentlich nicht erkennbar).', null],
      [/(gesichts|beauty|face)[- ]?filter|filter.*(kaufen|extra|premium|gibt es)|premium.*filter/, 'Filter gibt es nicht. Basis gratis, ⭐ Premium nur Extra, Echtgeld aus.', /* 123/7749 */
        { label: '👤 Profil / Shop öffnen', view: 'profile' }],
      [/premium|basis.*(gratis|kostenlos|frei)|(gratis|kostenlos).*basis/, 'Basis gratis. ⭐ Premium nur Extra: Goldring + „Wer mag mich“, im Shop mit Coins/Diamanten (Stand darf 0 werden). Echtgeld aus, keine automatische Verlängerung.', /* 118/7258 + 122/7649 */
        { label: '👤 Profil / Shop öffnen', view: 'profile' }],
      [/kommentar|textchat/, 'Im Chat und im Dating-Match kannst du schreiben UND Sprachnachrichten senden 🎙️; in Live und Spielen geht Text oder Voice.' /* 133/8785 */,
        { label: '👤 Profil öffnen', view: 'profile' }],
      [/dating|match|swipe|herz/, 'Dating nur mit eigenem Profil, Stadt + grober Standort (genaue Daten nie). Rechts ❤️, links ✕, hoch ⭐. Match = Chat im Posteingang.',
        { label: '💘 Dating öffnen', view: 'dating' }],
      [/freunde einladen|einladungskarte|invite.*karte|einladen.*karte|einladung|invite|einladen.*weg/, /* 126/8046 */ 'Unter „Freunde“ steht die Karte „Freunde einladen“ – sie teilt nur die echte Adresse flivanto.pages.dev (eine eigene Domain gibt es noch nicht). Mit „✕ Wegmachen“ machst du sie weg, und sie bleibt für dein Konto weg, auch nach Neuladen und auf anderen Geräten – nur der ausdrueckliche Knopf „Freunde einladen wieder anzeigen“ unter „Freunde“ zeigt sie wieder.', { label: '👥 Freunde öffnen', view: 'friends' }], /* 119/7343 + 121/7549 */
      [/freund|folgen|follower|leute suchen|suchen/, 'Unter „Freunde“ suchst du Leute und siehst, wer dir folgt und wem du folgst. Freunde seid ihr, wenn ihr euch gegenseitig folgt.',
        { label: '👥 Freunde öffnen', view: 'friends' }],
      [/posteingang|aktivit|nachricht|chat/, 'Posteingang: „Aktivität“ + Match-Chats unter „Nachrichten“.',
        { label: '📥 Posteingang öffnen', view: 'inbox' }],
      [/wallet|coins|diamant|shop|guthaben|tausch|bis 0|bis null|auf null|aufladen|paypal|stripe|echtgeld|kreditkarte|sepa|klarna|geschenk/, 'Im Profil unter „Wallet“: alles bis 0 nutzbar (tauschen, Shop, Premium, Live-Geschenke). Echtgeld aus.',
        { label: '👤 Profil / Wallet öffnen', view: 'profile' }],
      [/einstellung|passwort|sichtbarkeit|blockiert|abo|sitzung|gerät|daten export|konto löschen|deaktivieren/, 'Im Profil unter „Einstellungen“ stellst du Sichtbarkeit ein, siehst Konto-Status, Blockierte, Abos und angemeldete Geräte, änderst dein Passwort und kannst deine Daten exportieren.',
        { label: '⚙️ Einstellungen öffnen', view: 'profile' }],
      [/admin|moderator/, 'Admins sind öffentlich nicht erkennbar. Admin-Bereich nur im eigenen Konto.', null],
      [/profil|bio|stadt zeigen|profilbild|banner/, 'Über „Profil bearbeiten“: Profilbild, Banner, Bio, Links. Standort nie im Profil.',
        { label: '👤 Profil öffnen', view: 'profile' }],
      [/standort|koordinaten|adresse|entfernung/, 'Deine genaue Adresse und deine Koordinaten werden nie gezeigt. Im Dating sehen andere nur deine Stadt und eine ungefähre Entfernung – und nur, wenn dein Dating aktiv ist.', null],
      [/unmatch|match aufheben/, 'Ein Dating-Profil kannst du direkt auf der Karte melden oder blockieren. Einen Match hebst du im Chat über „•••“ auf, der Chat wird dann geschlossen.', null],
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
      if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); flivoClose(); return; }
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

  /* ---------- Start: Dating nur mit eigenem Dating-Profil sichtbar ---------- */
  $('#flv-dating-tab').hidden = true;
  api('/dating/profile', { timeoutMs: 8000 }).then(function (r) {
    if (!echoOk(r)) return; /* 4655: Tab nur mit ok-Echo */
    /* 133/8785: spaete Start-Antwort ueberschreibt keinen
       neueren Stand (Loeschen/Erstellen/Konto-Wechsel). */
    if (state.dating) return;
    state.dating = (r.profile && typeof r.profile === 'object' &&
      !Array.isArray(r.profile)) ? r.profile : {};
    /* Snapshot 66 (2061): nur echtes true/1 zeigt Dating - ein
       String 'false' ist kein selbst erstelltes Dating-Profil. */
    $('#flv-dating-tab').hidden = !flagTrue(state.dating.profile_created);
    var db = $('#flv-dating-btn');
    if (db && flagTrue(state.dating.profile_created)) db.textContent = '💘 Dating öffnen';
  }).catch(function () { /* Dating bleibt ohne Profil unsichtbar */ });
  window.FlivantoProfile = { show: show, refresh: refresh,
    back: navBack,
    backDepth: function () { return navStack.length; },
    /* 1811: Shell/Onboarding kann Einrichtung direkt oeffnen:
       FlivantoProfile.setup('avatar'|'banner'|'edit'|'bio'|'links') */
    setup: function (kind) {
      var sec = sectionTarget(kind);
      if (sec) {
        pendingSection = sec; pendingSetup = null;
        pendingErr = errTarget(kind); /* 140/9455 */
        show('profile');
        if (state.loaded.profile && state.me && openSection(sec)) {
          pendingSection = null; cleanSetupUrl();
        }
        return true;
      }
      var t = setupTarget(kind) || 'avatar';
      pendingSetup = t; show('profile');
      if (state.loaded.profile && state.me) consumePendingSetup();
      return true;
    },
    openSection: function (kind) {
      var sec = sectionTarget(kind);
      return sec ? this.setup(sec) : false;
    },
    flivo: window.FlivantoFlivo,
    setBubbleDesign: setBubbleDesign, getBubbleDesign: getBubbleDesign,
    BUBBLE_DESIGNS: BUBBLE_DESIGNS.slice() };
  window.setBubbleDesign = setBubbleDesign;
  var startView = (pendingSetup || pendingSection) ? 'profile'
    : new URLSearchParams(location.search).get('view') ||
      location.hash.replace('#', '') || 'profile';
  show(startView);
})();

/* 147/KI10: Flivo-Assistent hier zusammengefuehrt (vorher profile/assistant.js, gleiche defer-Reihenfolge, Deploy 42->39). */
/* Flivanto - Flivo Assistent (Snapshot 133, KI9 (8781-8790))
   Ehrliche lokale Logik, kein externes KI-Modell.
   Kern nur: Dating, Chat, Live, Spiele, Profil, Wallet,
   Geschenke, Support, Admin, News. Feed/Beitraege/
   Highlights/Create/extra Videochat/Social-Login/eigene
   Videos/YouTube/Vorlagen sind komplett entfernt.
   API: FlivoAssistant.answer(frage) -> {text,kind,suggestions}
        FlivoAssistant.mount(el), HELP_TOPICS, SUGGESTIONS. */
(function (global) {
  'use strict';


  /* ---------- kleine Helfer ---------- */
  function str(v) {
    /* 122/7649: Objekt nie als '[object Object]' zeigen;
       Kuerzen am Codepoint, kein halbes Emoji. */
    if (typeof v !== 'string' && typeof v !== 'number') return '';
    var s = String(v).replace(/\s+/g, ' ').trim();
    var cp = Array.from(s);
    return cp.length > 500
      ? cp.slice(0, 500).join('').trim() + '…' : s;
  }
  function num(v) {
    /* 122/7649: true/'1e3'/Objekt ist keine echte Zahl. */
    if (typeof v === 'string' &&
        !/^\d+(\.\d+)?$/.test(v.trim())) return null;
    if (typeof v !== 'number' && typeof v !== 'string') return null;
    var n = Number(v);
    return isFinite(n) && n >= 0 ? n : null;
  }
  function fmtNum(n) {
    try { return Number(n).toLocaleString('de-DE'); } catch (e) { return String(n); }
  }
  function normText(s) {
    return String(s || '').toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  }
  function has(text, words) {
    for (var i = 0; i < words.length; i++) if (text.indexOf(words[i]) !== -1) return true;
    return false;
  }

  /* ---------- Hilfe-Wissen: nur vorhandene Flivanto-Funktionen ---------- */
  var HELP = [
    { id: 'core', keys: ['beitrag', 'beitraege', 'beiträge', 'highlight', 'feed', 'entdecken', 'create', 'video hochladen', 'eigenes video', 'videochat', 'social login', 'google anmelden', 'apple anmelden', 'facebook anmelden', 'tiktok anmelden', 'youtube', 'vorlage', 'vorlagen', 'textchat'],
      title: 'Kern-Bereiche',
      text: 'Das gibt es in Flivanto nicht mehr – Beiträge/Highlights, Feed, Create-Menü, extra Videochat, Social-Login, eigene Videos, YouTube, Vorlagen und Textchat außerhalb von Live/Spielen sind entfernt. Kern bleibt: Dating, Chat, Live, Spiele, Profil, Wallet, Geschenke, Support, Admin und News. Anmelden geht nur mit E-Mail oder Benutzername; Im Chat und Dating-Match geht Schreiben und Sprachnachricht, in Live und Spielen Text oder Voice.' },
    { id: 'news', keys: ['news', 'neuigkeiten', 'was ist neu', 'updates'],
      title: 'News',
      text: 'Die News stehen im News-Bereich der App – dort steht, was sich in Flivanto geändert hat (was entfernt, hinzugefügt oder repariert wurde).' },
    { id: 'live', keys: ['live starten', 'live gehen', 'livestream', 'live'],
      title: 'Live gehen',
      text: 'Tippe unten auf „Live“, gib deinem Live einen Titel und starte es mit dem großen Live-Button. Im Live kannst du Gäste dazuholen (bis zu 20 Leute im Raster), chatten und Spiele spielen. Kamera/Mikrofon musst du im Browser bzw. in der App erlauben, sonst bleibt das Bild schwarz.' },
    { id: 'gifts', keys: ['geschenk', 'gift', 'coins', 'diamant', 'shop', 'aufladen', 'kaufen', 'guthaben', 'wallet', 'paypal', 'stripe', 'echtgeld', 'kreditkarte', 'sepa', 'klarna', 'tauschen', 'max', 'alles benutzen', 'alles ausgeben', 'ausgeben bis 0', 'bis 0 ausgeben', 'kein schutz', 'geschuetzt', 'geschützt', 'floor', 'mindestguthaben', 'restguthaben', 'max alles', 'guthaben leer', 'stand 0', 'coins leer', 'diamanten leer', 'wallet max', 'alles tauschen', 'rest 0', 'tausche', 'bis 0', 'bis null', 'auf null', 'stand null', 'komplett tauschen', 'alles weg', 'spread' /* 117/7152 */, 'tausch-abstand', 'tauschabstand', 'mindeststand', 'reststand', 'split guthaben', 'available coins', 'wallet overflow', 'overflow', 'guthaben-limit', 'guthaben limit', 'limit erreicht', 'zu gross tauschen', 'zu groß tauschen', 'wallet_limit', 'schutzgrenze'] /* 129/8341 */ /* 118/7259 */ /* 110/6460 */ /* 107/6160 + 108/6260 */,
      title: 'Geschenke, Coins & Diamanten',
      text: 'Geschenke nur im Live. Coins/Diamanten im Profil unter „Wallet“: tauschen (Max = voller Stand, bis 0, keine Schutzgrenze, kein Mindestguthaben), Buchungen, Shop. Echtgeld aus – nichts wird abgebucht. Basis gratis, ⭐ Premium nur Extra.' },
    { id: 'premium', keys: ['premium', 'abo premium', 'abo', 'abo-stufen', 'abo stufen', 'plus', 'vip', 'paywall', 'was kostet premium', 'was kostet vip', 'was kostet plus', 'wer mag mich', 'goldring', 'basis gratis', 'gratis basis', 'premium extra', 'premium kaufen', 'basis kostenlos', 'premium abgelaufen', 'premium nur extra', 'basis bleibt gratis', 'echtgeld aus', 'premium bis 0', 'premium volles guthaben', 'premium alles ausgeben'] /* 114/6855 */ /* 110/6460 */ /* 107/6160 + 108/6260 */,
      title: 'Premium',
      text: 'Basis (Free) gratis. Abo-Stufen Plus 9,99 €, Premium 19,99–24,99 € und VIP 39,99–49,99 € pro Monat sind nur geplant und noch nicht kaufbar: Echtgeld aus, nichts wird abgebucht, keine Coins gutgeschrieben. ⭐ Premium-Extras (Goldring + „Wer mag mich“) gibt es nur mit Coins/Diamanten (voller Stand bis 0), keine automatische Verlängerung.' }, /* 118/7258 + 122/7649 */
    { id: 'dating', keys: ['dating', 'match', 'flirt', 'kennenlernen', 'partner'],
      title: 'Dating',
      text: 'Dating ist nur für Erwachsene (18+) und funktioniert erst, wenn du selbst ein Dating-Profil erstellt und deine Stadt nur im Dating zeigst – im Profil steht nie ein Standort und genaue Koordinaten werden nie gezeigt. Nach einem Match geht Text und Sprachnachricht. Ohne eigenes Dating-Profil ist Dating unsichtbar – auch oben in der Navigation.' },
    { id: 'settings', keys: ['einstellung', 'passwort aendern', 'passwort ändern', 'sichtbarkeit', 'blockiert', 'abo', 'mitgliedschaft', 'sitzung', 'geraet', 'gerät', 'daten export', 'konto loeschen', 'konto löschen', 'deaktivieren', 'abmelden', 'verwarnung', 'einspruch'],
      title: 'Einstellungen & Konto',
      text: 'Im Profil unter „Einstellungen“ stellst du die Sichtbarkeit deines Kontos und die Stadt-Anzeige nur fürs Dating ein/aus (nie im Profil steht ein Standort), siehst Konto-Status und Verwarnungen (mit Einspruch), Blockierte (mit Suche und Entblocken), Abos/Mitgliedschaften und angemeldete Geräte (einzeln oder alle anderen auf einmal abmelden), änderst dein Passwort, exportierst deine Daten und meldest dich ab. Konto deaktivieren/löschen geht dort nur mit Passwort und Bestätigungswort (DEAKTIVIEREN bzw. LÖSCHEN).' },
    { id: 'firewall', keys: ['firewall', 'blockaden', '429', 'zu viele versuche', 'rate limit', 'rate-limit'],
      title: 'Firewall & Wartezeit',
      text: 'Den Firewall-Status und Blockaden sieht nur das berechtigte Admin-Konto in seinem eigenen Admin-Bereich im Profil – öffentlich und bei anderen Konten steht davon nichts, und Flivo kennt keine einzelnen Blockaden. Wenn „Zu viele Versuche“ kommt (429), nennt Flivanto ehrlich die Wartezeit und sperrt den Erneut-Knopf so lange – einfach warten und dann einmal erneut versuchen, nichts wurde in der Zeit als gespeichert bestätigt.' },
    { id: 'admin', keys: ['admin', 'moderator', 'rang', 'admin badge', 'admin-badge', 'abzeichen', 'admin erkennen', 'wer ist admin', 'admin modus', 'admin-modus', 'admin versteckt', 'admin schalter', 'admin-modus schalter', 'kein admin badge', 'sieht man admin', 'admin sehen', 'admin erkennbar'] /* 118/7259 */ /* 110/6460 */ /* 107/6160 + 108/6260 */,
      title: 'Admin-Bereich',
      text: 'Admin ist öffentlich nicht erkennbar: kein Abzeichen, kein Rang am Profil. Admin-Bereich nur im eigenen Profil des berechtigten Kontos.' },
    { id: 'support', keys: ['support', 'bug', 'bug melden', 'fehler melden', 'problem melden', 'fehler im profil', 'interner fehler', 'bug-report', 'bugreport', 'test-bot', 'testbot', 'meldung schreiben', 'hilfe fehler', 'support melden', 'meldung status', 'bug status', 'support status', 'profil laedt nicht', 'profil lädt nicht', 'zahlen strich', 'zahlen fehlen', 'meldung erledigt', 'fehlerbericht', 'fehler report', 'report schreiben', 'meldung senden', 'status unbekannt' /* 117/7155 */, 'bug behoben', 'profil zahlen', 'follower zahl falsch', 'support ticket', 'ticket status', 'meldung wo', 'bug report', 'fehlerliste', 'fehler-datei', 'fehlerdatei', 'fehler download', 'fehler teilen', 'fehler an admin', 'fehlerprotokoll', 'fehler-protokoll', 'protokoll', 'absturz', 'crash', 'fehler kopieren', 'fehler herunterladen', 'gespeicherte fehler', 'ladefehler', 'api-fehler', 'js-fehler'] /* 138/9220 */ /* 118/7259 */ /* 111/6560 */ /* 110/6460 */ /* 107/6160 + 108/6260 + 109/6360 */,
      title: 'Support & Bug-Reports',
      text: 'Profil → „Support & Bug-Reports“ (#support, Fehlerliste direkt: #fehlerliste): Meldung schreiben, Status sehen. Dort auch die Fehlerliste: JS-, API- und Ladefehler werden automatisch auf deinem Gerät gespeichert (alle Bereiche, auch nach Neuladen) – ansehen, Download, Teilen, Kopieren, an Admin senden oder leeren. Ohne private Inhalte und ohne Passwörter; nichts wird automatisch gesendet, erst dein Knopf-Druck teilt oder sendet. Keine Passwörter/Adresse in Meldungen. 🤖 = Test-Bot.' }, /* 117/7155 + 138/9220 */
    { id: 'profile', keys: ['profil', 'bio', 'profilbild', 'banner', 'links', 'konto', 'account', 'banner verdeckt', 'profilbild verdeckt', 'banner aendern', 'banner ändern', 'zahlen im profil', 'zahlen aktualisieren', 'zahlen automatisch', 'follower zahl aktualisiert', 'zahlen live', 'profil zahlen neu laden', 'zahlen neu laden', 'zahlen flackern', 'flackern', 'zahlen automatisch aktualisieren', 'guthaben automatisch', 'support status automatisch'] /* 116/7058 */ /* 113/6759 */, /* 109/6360 */
      title: 'Profil',
      text: 'Profil bearbeiten: Name, Bio, Interessen, Profilbild und Banner ändern oder entfernen, bis 5 Links (https). Lädt das Profilbild nicht, steht dort „Erneut versuchen“. Stadt nur im Dating, nie im Profil. Admin ist öffentlich nicht erkennbar.' /* 141/9556 */ },
    { id: 'friends', keys: ['freund', 'folgen', 'follower', 'posteingang', 'nachricht', 'inbox', 'freunde einladen', 'einladung wegmachen', 'einladen weg', 'einladung ausblenden', 'einladung wieder anzeigen', 'einladung kommt wieder', 'karte kommt wieder', 'einladungskarte', 'invite karte', 'einladen karte', 'karte wegmachen', 'einladung kommt wieder', 'einladung kommt immer wieder', 'karte kommt immer wieder', 'einladung dauerhaft weg', 'einladen dauerhaft weg', 'einladung bleibt weg' /* 127/8146 */] /* 119/7343 */,
      title: 'Freunde & Posteingang',
      text: 'Unter „Freunde“ findest du Leute, denen du folgst bzw. die dir folgen. Dort steht auch die Karte „Freunde einladen“: Sie teilt nur die echte Adresse flivanto.pages.dev (eine eigene Domain gibt es noch nicht). Mit „✕ Wegmachen“ machst du sie weg, und sie bleibt für dein Konto weg, auch nach Neuladen und auf anderen Geräten – nur der ausdrückliche Knopf „Freunde einladen wieder anzeigen“ unter „Freunde“ zeigt sie wieder. Klappt das Speichern im Konto nicht, sagt die App das ehrlich, statt es zu versprechen. Im „Posteingang“ landen Aktivitäten und Nachrichten; ein rotes Zeichen zeigt Ungelesenes. Folge jemandem über „Folgen“ an seinem Profil.' },
    { id: 'games', keys: ['spiel', 'games'],
      title: 'Spiele',
      text: 'Spiele gibt es im Spiele-Raum und im Live (Host und Gäste spielen, Zuschauer schauen zu). Einen extra Videochat gibt es nicht.' },
    { id: 'register', keys: ['registrier', 'anmeld', 'login', 'konto erstellen', 'bestaetig', 'bestätig', 'e-mail', 'email', 'passwort', '18', 'geburtstag', 'roboter', 'captcha', 'turnstile', 'passwort vergessen'] /* 132/8686 */,
      title: 'Registrierung & Anmeldung',
      text: 'Es gibt zwei getrennte Wege: „Registrierung“ und „Anmeldung“ – jeder Knopf öffnet nur sein Formular. Bei der Registrierung brauchst du u. a. deinen Geburtstag (nur 18 bis 120 Jahre) und musst nur „Ich bin kein Roboter“ anhaken (kein Captcha, kein Turnstile). Erst nach der Registrierung geht es weiter; danach bekommst du eine Bestätigungs-E-Mail, der Link darin meldet dich direkt in der App an. Die Bestätigungs- und Passwort-E-Mail kann im Spam-/Junk-Ordner landen – bitte auch dort prüfen. Anmelden geht nur mit E-Mail oder Benutzername (kein Social-Login), auch auf mehreren Geräten. Passwort vergessen? Nutze „Passwort vergessen“ bei der Anmeldung.' },
    { id: 'download', keys: ['download', 'herunterladen', 'apk', 'app installieren', 'app laden', 'ios app', 'iphone app', 'android app', 'csv', 'daten exportieren', 'export herunterladen', 'app herunterladen', 'lade ich die app', 'app downloaden', 'handy app', 'flivanto installieren', 'zum home-bildschirm', 'fake download', 'falsche apk', 'apk aus chat', 'app von anderer seite', 'von fremder seite', 'andere seite laden' /* 117/7158 */, 'app store flivanto', 'play store flivanto', 'app store', 'play store', 'google play', 'home bildschirm', 'safari home', 'ipad', 'playstore', 'appstore', 'app auf ipad', 'tablet app', 'mac app', 'windows app', 'linux app', 'pc app', 'app auf pc', 'app auf mac', 'desktop app', 'computer app'] /* 129/8349 */ /* 127/8149 */ /* 118/7259 */ /* 114/6859 */ /* 111/6560 */,
      title: 'App-Download & deine Downloads',
      text: 'Die Android-App gibt es als APK nur direkt auf der echten Flivanto-Adresse flivanto.pages.dev zum Herunterladen – die Installation musst du auf dem Handy eventuell erst erlauben. Lade die APK nie von anderen Seiten oder aus Chats herunter, das kann Schadsoftware sein. Für iPhone/iOS gibt es noch keine App im App Store: Öffne flivanto.pages.dev in Safari, tippe auf Teilen und dann auf „Zum Home-Bildschirm“ (iPad genauso). Für Windows/Mac/Linux/PC gibt es keine eigene App und keinen Download – dort einfach flivanto.pages.dev im Browser öffnen; eine angebliche PC-/Mac-App von anderer Seite ist nicht echt. Deine eigenen Downloads im Profil: Unter „Wallet“ → „Wallet-Buchungen“ lädst du die gezeigten Buchungen als CSV herunter, und unter „Einstellungen“ exportierst du mit „Meine Daten exportieren“ deine Daten als Datei. Beides entsteht nur aus deinen echten, geladenen Daten.' },
    { id: 'domain', keys: ['domain', 'adresse von flivanto', 'webseite', 'website', 'flivanto.de', 'flivanto.com', 'flivanto.app', 'pages.dev', 'echte adresse', 'bestaetigungsmail', 'bestätigungsmail', 'mail kommt nicht', 'e-mail kommt nicht', 'spam-ordner', 'junk', 'mail im spam', 'e-mail im spam', 'spam ordner', 'mail kommt nicht an', 'bestaetigung kommt nicht', 'mail spam', 'spam mail', 'bestaetigungsmail spam', 'bestätigungsmail spam', 'falsche domain', 'fake seite', 'echte webseite', 'fake domain', 'falsche adresse', 'echte domain', 'mail nicht angekommen', 'mail fehlt', 'e-mail nicht angekommen', 'e-mail fehlt', 'bestaetigungsmail fehlt', 'bestätigungsmail fehlt', 'mail kommt nicht an', 'junk-ordner', 'junk ordner', 'mail im junk', 'passwortmail spam', 'passwort-mail spam', 'bestaetigungslink fehlt', 'bestätigungslink fehlt'] /* 129/8350 */ /* 127/8150 */ /* 118/7259 */ /* 114/6859 */ /* 111/6560 */,
      title: 'Domain & Bestätigungsmail',
      text: 'Ehrlich: Flivanto hat noch keine eigene Domain. Die echte, aktuelle Adresse ist flivanto.pages.dev – nur dort meldest du dich an und lädst du die App herunter. Nur genau flivanto.pages.dev ist echt: Adressen wie flivanto.de, flivanto.com, flivanto.app, flivanto-de.com oder flivanto.pages.dev mit Anhang dahinter (z. B. flivanto.pages.dev.evil.com) gehören nicht zu Flivanto; gib dort nie dein Passwort ein, auch wenn eine Seite echt aussieht. Die Bestätigungs- und Passwort-E-Mail kann derzeit im Spam-/Junk-Ordner deines E-Mail-Postfachs landen – prüfe bitte auch dort, bevor du dich erneut registrierst.' },
    { id: 'verification153', keys: ['verifizierung', 'verifiziert', 'verifiziert haken', 'haken', 'ausweis', 'selfie verifizierung', 'identitaet pruefen', 'identität prüfen', 'e-mail bestaetigung kostenlos', 'email bestaetigung kostenlos', 'bestaetigung kosten', 'bestätigung kosten'] /* 153/KI38 12271-12272 */,
      title: 'Verifizierung: kostenlos & ehrlich',
      text: 'Die E-Mail-Bestätigung ist kostenlos für alle – kein Abo und keine Coins nötig, auch das erneute Senden bei der Anmeldung kostet nichts. Ehrlich: Sie beweist nur, dass du Zugriff auf dein Postfach hast. Eine Ausweis- oder Selfie-Prüfung gibt es nicht und es wird kein Verifiziert-Haken vorgetäuscht; das Alter (18–120) ist selbst angegeben. Melden und Blockieren geht überall: Dating-Karte und Wer-mag-mich, Chat (Person, Nachricht, Raum, Match), Live (Teilnehmer, Zuschauer, Gast-Anfragen und Chat-Nachrichten) und Spiele (Spieler, Zuschauer und Spiel-Chat, auch während des Spiels über „Melden / Blockieren“). Eine Meldung ist nicht anonym gegenüber dem Team und blockiert niemanden – Blockieren bitte getrennt antippen, aufheben geht im Profil unter Blockierte.' },
    { id: 'safety', keys: ['melden', 'blockieren', 'sicherheit', 'privat', 'stadt', 'standort', 'sichtbarkeit', 'spam', 'spammt', 'spammer', 'werbung', 'betrug', 'phishing', 'fake account', 'fake-account', 'verdaechtiger link', 'verdächtiger link', 'betrueger', 'betrüger', 'abzocke', 'scam', 'passwort verlangt', 'geld verlangt'] /* 111/6560 */,
      title: 'Melden, Blockieren & Privatsphäre',
      text: 'Spam, Betrug oder störende Leute: Melde die Person bzw. den Inhalt und blockiere sie – dann kann sie dich nicht mehr anschreiben. Klicke keine verdächtigen Links in Chats oder Profilen an und lade nichts von Fremden herunter; die echte App gibt es nur auf flivanto.pages.dev. Flivanto fragt dich nie im Chat nach Passwort, Adresse oder Geld – wer das tut, ist ein Betrüger, auch wenn er sich „Admin“ oder „Support“ nennt (Admins sind öffentlich nicht erkennbar). Deine Stadt wird automatisch erkannt, ist nicht änderbar und wird nur im Dating und nur mit deiner ausdrücklichen Erlaubnis gezeigt, nie im Profil; fürs Dating muss der grobe Standort aktiv sein, genaue Koordinaten sieht niemand. Gib in Chats keine privaten Daten wie Adresse oder Passwort weiter – auch nicht an Flivo.' }
  ];

  function findHelp(q) {
    /* 123/7750: Fake-Domain auch 'flivanto . de',
       'flivanto[.]de', Unicode-Punkt erkennen. */
    q = String(q || '')
      .replace(/[\u3002\uff0e\u2024]/g, '.')
      .replace(/\[\s*(\.|dot)\s*\]|\(\s*(\.|dot)\s*\)/g, '.')
      .replace(/\s+(dot|punkt)\s+/g, '.') /* 124/7850 + 126/8050 */
      .replace(/\bflivanto\s+minus\s+/g, 'flivanto-') /* 127/8150 */
      .replace(/\bwww\s+(?=flivanto)/g, 'www.')
      .replace(/flivanto\s+(de|com|app|net|org|io|dev)\b/g, 'flivanto.$1')
      .replace(/flivanto\s*[.-]\s*/g, 'flivanto.');
    /* 116/7055: klare Absicht schlaegt Schluessel-Summe -
       'Bug im Wallet melden' ist Support (nicht Wallet),
       'Premium mit Guthaben kaufen' ist Premium (nicht
       Geschenke). Basis gratis/Premium nur Extra und
       Wallet-alles-bis-0 stehen in beiden Texten. */
    var byId = function (id) {
      for (var i = 0; i < HELP.length; i++) {
        if (HELP[i].id === id) return HELP[i];
      }
      return null;
    };
    /* 129/8343: TestBot-Name = Bot-Frage, keine Support-Meldung */
    if (/testbot|test-bot|bot-name|bot name|echter mensch.*bot|bot.*echter mensch/.test(q)) {
      return byId('profile');
    }
    if (/\b(support|bug|fehler melden|bugreport|bug-report|fehlerbericht|fehler report|fehlerliste|fehlerdatei|fehlerprotokoll|absturz|crash|ladefehler)\b/.test(q) || /* 138/9220 */
        /meldung (schreiben|senden|status|kategorie)/.test(q) ||
        /kategorie.*meldung/.test(q)) { /* 126/8047 */
      return byId('support');
    }
    /* 117/7156+7159: Admin-Badge-/Fake-Domain-/Mail-Spam-
       Absicht schlaegt Premium/Download/Register-Summe. */
    if (/(admin|owner|chef|boss|inhaber)/.test(q) &&
        /(badge|abzeichen|erkennen|schalter|versteckt|rang|krone|sichtbar|symbol|zeichen|stern|schild|oeffentlich|öffentlich)/ /* 127/8145 */.test(q)) { /* 121/7549 + 126/8045 */
      return byId('admin');
    }
    /* 121/7546: echte Adresse erst rausrechnen, sonst
       frisst die Fake-Domain-Absicht jede APK-Frage mit
       flivanto.pages.dev; Anhang dahinter bleibt Fake. */
    var qNoReal = q.replace(/flivanto\.pages\.dev(?![.a-z0-9-])/g, '');
    if (/flivanto[.-][a-z]{2,}\b/.test(qNoReal) ||
        /flivantoapp/.test(qNoReal)) return byId('domain');
    if (/(spam|junk)/.test(q) &&
        /(mail|e-mail|bestaetig|bestätig|passwort|ordner)/.test(q)) {
      return byId('domain');
    }
    /* 127/8150: fehlende Mail ist Domain/Spam-Hinweis,
       nicht Registrierung/Register-Summe. */
    if (/(mail|e-mail|bestaetigungsmail|bestätigungsmail)/.test(q) &&
        /(nicht angekommen|fehlt|kommt nicht|nicht da|nie bekommen)/.test(q)) {
      return byId('domain');
    }
    /* 123/7749: Filter-Extras gibt es nicht (Filter
       sind raus) - nicht bei Wallet/Shop landen.
       Shop-Suche/Sortierung ist kein Filter-Extra. */
    if (/(gesichts|beauty|face)[- ]?filter|filter.*(kaufen|extra|premium|gibt es)|premium.*filter/.test(q)) {
      return byId('premium');
    }
    if (/\bpremium\b/.test(q) ||
        /basis.*(gratis|kostenlos|frei|funktionen)/.test(q)) {
      return byId('premium'); /* 126/8043 Basis frei */
    }
    var best = null, bestScore = 0;
    HELP.forEach(function (h) {
      var score = 0;
      h.keys.forEach(function (k) { if (q.indexOf(normText(k)) !== -1) score += k.length; });
      if (score > bestScore) { bestScore = score; best = h; }
    });
    return bestScore > 0 ? best : null;
  }

  /* ---------- Ideen / Planung: Vorschläge, keine erfundenen Fakten ---------- */
  function pickAfter(text, patterns) {
    for (var i = 0; i < patterns.length; i++) {
      var m = text.match(patterns[i]);
      if (m && m[1]) return str(m[1]).replace(/[.!?]+$/, '');
    }
    return '';
  }

  function vacationIdea(original, q) {
    var place = pickAfter(original, [
      /(?:urlaub|reise|trip|fahren|fliegen|verreisen)\s+(?:nach|in|an|auf)\s+([A-ZÄÖÜ][\wäöüÄÖÜß\- ]{1,40}?)(?:\s+(?:für|fuer|mit|im|am|und)\b|[.,!?]|$)/,
      /(?:nach|in)\s+([A-ZÄÖÜ][\wäöüÄÖÜß\-]{1,30})\b/
    ]);
    var days = pickAfter(q, [/(\d{1,3})\s*(?:tage|tag|nächte|naechte)/]);
    var budget = pickAfter(original, [/(?:budget|max\.?|bis)\s*(?:von\s*)?(\d[\d.\s]*\s*(?:€|euro))/i]);
    var withWhom = pickAfter(original, [/\bmit\s+(meiner?\s+\w+|freunden|familie|partner\w*|kindern)\b/i]);
    var lines = [];
    lines.push('Gerne – hier ist ein ehrlicher Planungs-Vorschlag' +
      (place ? ' für ' + place : '') + (days ? ' (' + days + ' Tage)' : '') +
      (withWhom ? ' mit ' + withWhom : '') + '. Das sind Ideen von mir, keine Buchung und keine echten Preise/Termine:');
    lines.push('1. Rahmen klären: ' + (place ? 'Ziel steht: ' + place + '. ' : 'Ziel noch offen – Stadt, Strand oder Berge? ') +
      (days ? days + ' Tage einplanen, An- und Abreise entspannt lassen.' : 'Wie viele Tage hast du? Für einen ersten Plan sind 3–5 Tage gut.') +
      (budget ? ' Dein Budget-Rahmen: ' + budget + ' – teile ihn grob in Fahrt, Unterkunft, Essen und Aktivitäten.' : ' Lege ein Gesamtbudget fest und teile es grob in Fahrt, Unterkunft, Essen und Aktivitäten.'));
    lines.push('2. Anreise & Unterkunft vergleichen (z. B. Zug vs. Auto/Flug, Lage vs. Preis) – echte Preise und Verfügbarkeit musst du auf den Buchungsseiten prüfen, die kann ich offline nicht sehen.');
    lines.push('3. Grober Ablauf: Tag 1 ankommen und Umgebung erkunden, mittlere Tage je ein Highlight + freie Zeit, letzter Tag Souvenirs und entspannte Abreise. Nicht alles vollpacken.');
    lines.push('4. Packliste: Ausweis, Zahlungsmittel, Ladegeräte, wetterfeste Kleidung, Medikamente, Sonnenschutz – je nach Ziel anpassen.');
    lines.push('5. Vorher prüfen: Wettervorhersage kurz vor Abreise, Öffnungszeiten deiner Ziele und ob du Tickets vorab brauchst.');
    var missing = [];
    if (!place) missing.push('Wohin soll es gehen?');
    if (!days) missing.push('Wie viele Tage?');
    if (!budget) missing.push('Ungefähres Budget?');
    if (!withWhom) missing.push('Alleine oder mit wem?');
    if (missing.length) lines.push('Wenn du mir das verrätst, mache ich den Plan genauer: ' + missing.join(' '));
    return lines.join('\n');
  }

  function ideaAnswer(original, q) {
    if (has(q, ['urlaub', 'reise', 'verreisen', 'trip planen', 'ausflug'])) return vacationIdea(original, q);
    if (has(q, ['live idee', 'idee fuer live', 'idee für live', 'live machen', 'was im live'])) {
      return 'Live-Ideen als Vorschläge:\n• Fragerunde mit deinen Zuschauern.\n• Gäste einladen und ein Live-Spiel zusammen spielen.\n• Musik-/Song-Wünsche aus dem Chat.\n• Gemeinsam ein Spiel spielen und darüber reden.';
    }
    /* 116/7055: 'Support Nachricht schreiben' ist keine
       Dating-Nachricht-Idee. */
    if (!/support|bug/.test(q) &&
        has(q, ['nachricht schreiben', 'was soll ich schreiben', 'anschreiben', 'dating nachricht'])) {
      return 'Ein ehrlicher, druckfreier Vorschlag (in deinen Worten anpassen):\n' +
        '„Hey, ich fand dein Profil sympathisch. Ich suche erstmal nette Gespräche ohne Druck – magst du dich ein bisschen austauschen?“\n' +
        'Tipp: Geh auf etwas Konkretes aus dem Profil ein und akzeptiere ein Nein oder keine Antwort respektvoll.';
    }
    /* 126/8049: Geburtstag allein (Registrierung 18+)
       ist keine Geschenk-Idee. */
    if (has(q, ['geschenk idee', 'geschenkidee']) ||
        (q.indexOf('geburtstag') !== -1 &&
         q.indexOf('geschenk') !== -1)) {
      return 'Geschenk-Ideen als Vorschläge: etwas Persönliches (Foto, handgeschriebene Karte), ein gemeinsames Erlebnis (Essen, Ausflug), oder – im Flivanto-Live – ein Geschenk an die Person, wenn sie gerade live ist. Sag mir, für wen und ungefähr welches Budget, dann wird es genauer. Echte Preise kann ich offline nicht prüfen.';
    }
    if (has(q, ['tagesplan', 'tag planen', 'was soll ich heute', 'langeweile', 'mir ist langweilig'])) {
      return 'Vorschlag für heute (anpassen, wie es passt):\n• Vormittag: Bewegung an der frischen Luft.\n• Mittag: etwas Leckeres kochen oder holen.\n• Nachmittag: ein Live anschauen oder ein Spiel spielen.\n• Abend: mit Freunden schreiben oder ein Live-Spiel spielen.\nWillst du eher Action, Ruhe oder Leute treffen?';
    }
    return null;
  }

  /* ---------- Hauptlogik ---------- */
  var SUGGESTIONS = [
    'Wie starte ich ein Live?',
    'Wie funktioniert Dating?',
    'Wo sind die News?',
    'Plane mir einen Urlaub'
  ];

  function answer(question, context) {
    context = context || {};
    var original = str(question);
    var q = normText(original);
    var result = { text: '', kind: 'unknown', suggestions: SUGGESTIONS.slice() };

    if (!original) {
      result.text = 'Schreib mir einfach deine Frage – z. B. zu einer Flivanto-Funktion (Dating, Chat, Live, Spiele, Profil, Wallet, Support, Admin, News) oder eine Ideen-Frage wie „Plane mir einen Urlaub“.';
      result.kind = 'empty';
      return result;
    }

    if (has(q, ['wer bist du', 'was bist du', 'bist du eine ki', 'bist du echt', 'dein name'])) {
      result.kind = 'about';
      result.text = 'Ich bin Flivo, der eingebaute Assistent von Flivanto. Ehrlich: Ich bin kein großes Online-KI-Modell, sondern eine lokale Logik auf deinem Gerät – ohne Internet, ohne Kosten. Ich helfe dir mit Erklärungen zu Flivanto-Funktionen (Dating, Chat, Live, Spiele, Profil, Wallet, Geschenke, Support, Admin, News) und mit Ideen/Plänen als Textvorschlägen. Was ich nicht weiß, sage ich ehrlich, statt es zu erfinden.';
      return result;
    }
    /* 116/7055: Begrussung/Dank nur pur - 'Hallo, wie
       tausche ich alles bis 0?' ist eine Wallet-Frage und
       darf nicht mit nur 'Hallo' beantwortet werden. */
    if (/^(hi|hallo|hey|moin|servus|guten (tag|morgen|abend))[!.\s]*$/.test(q)) {
      result.kind = 'greeting';
      result.text = 'Hallo! 👋 Ich bin Flivo. Frag mich zu Flivanto-Funktionen (z. B. Live, Dating, Geschenke, News) oder bitte mich um Ideen, z. B. einen Urlaubsplan.';
      return result;
    }
    if (/^(vielen )?dank(e|eschoen|eschön)?[!.\s]*$/.test(q)) {
      result.kind = 'thanks';
      result.text = 'Gerne! 😊 Wenn du noch etwas brauchst – einfach fragen.';
      return result;
    }

    /* Ehrliche Grenzen: keine Live-/Internet-Daten. */
    if (has(q, ['wetter', 'nachrichten', 'aktien', 'boerse', 'börse', 'flugpreis', 'hotelpreis', 'oeffnungszeiten', 'öffnungszeiten', 'stau', 'fahrplan'])) {
      result.kind = 'limits';
      result.text = 'Das kann ich ehrlich nicht: Ich arbeite nur lokal auf deinem Gerät, ohne Internet und ohne Live-Daten – Wetter, Nachrichten, Preise oder Fahrpläne sehe ich nicht und erfinde sie nicht. Ich kann dir aber helfen, z. B. einen Urlaub grob zu planen oder eine Flivanto-Funktion zu erklären.';
      return result;
    }
    if (has(q, ['wie spaet', 'wie spät', 'uhrzeit', 'welcher tag', 'datum heute', 'welches datum'])) {
      var now = new Date();
      result.kind = 'time';
      result.text = 'Auf deinem Gerät ist es gerade ' +
        now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) + ' Uhr, ' +
        now.toLocaleDateString('de-DE', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' }) + '.';
      return result;
    }
    var math = q.match(/(-?\d+(?:[.,]\d+)?)\s*([+\-*/x:])\s*(-?\d+(?:[.,]\d+)?)/);
    if (math && has(q, ['rechne', 'was ist', 'wie viel ist', 'plus', 'minus', 'mal', 'geteilt']) || (math && /^[-\d\s.,+\-*/x:=?]+$/.test(q))) {
      var a = parseFloat(math[1].replace(',', '.')), b = parseFloat(math[3].replace(',', '.'));
      var op = math[2], val = null;
      if (op === '+') val = a + b; else if (op === '-') val = a - b;
      else if (op === '*' || op === 'x') val = a * b;
      else if ((op === '/' || op === ':') && b !== 0) val = a / b;
      result.kind = 'math';
      result.text = val == null
        ? 'Durch null kann man nicht teilen – das geht ehrlich nicht. 😉'
        : fmtNum(Math.round(val * 10000) / 10000) + ' (gerechnet: ' + math[1] + ' ' + op + ' ' + math[3] + ')';
      return result;
    }

    /* Ideen/Planung vor Hilfe, damit „Urlaub planen“ nicht in Hilfe landet. */
    var idea = ideaAnswer(original, q);
    if (idea) { result.kind = 'idea'; result.text = idea; return result; }
    if (has(q, ['idee', 'ideen', 'plane', 'planen', 'plan fuer', 'plan für', 'vorschlag', 'vorschlaege', 'vorschläge'])) {
      result.kind = 'idea';
      result.text = 'Gerne! Wofür brauchst du Ideen – Urlaub/Reise, ein Live, eine Nachricht oder einen Tagesplan? Schreib mir kurz das Thema (und gern Ziel/Dauer/Budget), dann mache ich dir einen konkreten Vorschlag. Ehrlich vorab: Das sind Textvorschläge von mir, keine echten Preise oder Buchungen.';
      return result;
    }

    /* Hilfe zu Flivanto-Funktionen. */
    var help = findHelp(q);
    if (help || has(q, ['hilfe', 'wie geht', 'wie funktioniert', 'erklaer', 'erklär', 'was kann flivanto', 'funktionen'])) {
      result.kind = 'help';
      result.text = help
        ? help.title + ':\n' + help.text
        : 'Ich erkläre dir gern die Flivanto-Funktionen: Dating, Chat, Live, Spiele, Profil, Wallet, Geschenke, Support, Admin und News. Wonach genau suchst du?';
      return result;
    }

    result.text = 'Das weiß ich ehrlich nicht sicher – ich bin eine lokale Logik ohne Internet und erfinde keine Antworten. Am besten kann ich:\n' +
      
      '• Flivanto-Funktionen erklären (Live, Dating, Geschenke, Profil …)\n' +
      '• Ideen und Pläne als Vorschläge machen (z. B. Urlaub, Live-Idee)\n' +
      'Formuliere deine Frage gern in eine dieser Richtungen um.';
    return result;
  }

  /* ---------- optionale UI (nur wenn Container vorhanden) ---------- */
  var ui = null;

  function ensureStyle() {
    var doc = global.document;
    if (!doc || doc.getElementById('flivo-style')) return;
    var style = doc.createElement('style');
    style.id = 'flivo-style';
    style.textContent =
      '.flivo-box{display:flex;flex-direction:column;gap:10px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}' +
      '.flivo-hint{font-size:13px;opacity:.8}' +
      '#flivo-log{display:flex;flex-direction:column;gap:8px;max-height:55vh;overflow-y:auto}' +
      '.flivo-msg{max-width:88%;padding:10px 13px;border-radius:16px;line-height:1.45;white-space:pre-wrap;word-break:break-word}' +
      '.flivo-msg-bot{align-self:flex-start;background:#1b2145;color:#fff;border-bottom-left-radius:4px}' +
      '.flivo-msg-user{align-self:flex-end;background:linear-gradient(135deg,#ff2e88,#8b5cff);color:#fff;border-bottom-right-radius:4px}' +
      '#flivo-suggestions{display:flex;flex-wrap:wrap;gap:8px}' +
      '.flivo-chip{border:1px solid #ffffff33;background:#141a38;color:#fff;border-radius:99px;padding:8px 12px;cursor:pointer;font:inherit;font-size:13px}' +
      '#flivo-form{display:flex;gap:8px}' +
      '#flivo-input{flex:1;min-width:0;background:#141a38;border:1px solid #ffffff22;border-radius:99px;padding:12px 14px;color:#fff;font:inherit}' +
      '#flivo-send{background:linear-gradient(90deg,#ff2e88,#8b5cff,#22c7ff);border:0;border-radius:99px;padding:0 18px;color:#fff;font-weight:900;cursor:pointer;font:inherit}';
    (doc.head || doc.documentElement).appendChild(style);
  }

  function mount(target, opts) {
    opts = opts || {};
    var doc = global.document;
    if (!doc) return null;
    var root = typeof target === 'string' ? doc.querySelector(target) : target;
    if (!root) root = doc.getElementById('flivo-root');
    if (!root || root.getAttribute('data-flivo-mounted')) return root || null;
    root.setAttribute('data-flivo-mounted', '1');
    ensureStyle();

    var box = doc.createElement('div'); box.className = 'flivo-box';
    var log = doc.createElement('div'); log.id = 'flivo-log';
    log.setAttribute('aria-live', 'polite');
    var suggestions = doc.createElement('div'); suggestions.id = 'flivo-suggestions';
    var form = doc.createElement('form'); form.id = 'flivo-form';
    var input = doc.createElement('input'); input.id = 'flivo-input';
    input.type = 'text'; input.autocomplete = 'off';
    input.placeholder = 'Frag Flivo etwas …';
    input.setAttribute('aria-label', 'Frage an Flivo');
    var send = doc.createElement('button'); send.id = 'flivo-send';
    send.type = 'submit'; send.textContent = 'Senden';
    form.appendChild(input); form.appendChild(send);
    box.appendChild(log);
    box.appendChild(suggestions); box.appendChild(form);
    root.appendChild(box);
    ui = { root: root, log: log, input: input, suggestions: suggestions };

    function addMsg(text, who) {
      var el = doc.createElement('div');
      el.className = 'flivo-msg flivo-msg-' + who;
      el.textContent = text; /* textContent = kein HTML/XSS aus Eingaben */
      log.appendChild(el);
      log.scrollTop = log.scrollHeight;
      return el;
    }
    function renderSuggestions(list) {
      suggestions.innerHTML = '';
      (list || SUGGESTIONS).forEach(function (s) {
        var chip = doc.createElement('button');
        chip.type = 'button'; chip.className = 'flivo-chip';
        chip.setAttribute('data-flivo-q', s); chip.textContent = s;
        chip.addEventListener('click', function () { ask(s); });
        suggestions.appendChild(chip);
      });
    }
    function ask(text) {
      var question = str(text);
      if (!question) return;
      addMsg(question, 'user');
      input.value = '';
      var res = answer(question);
      addMsg(res.text, 'bot');
      renderSuggestions(res.suggestions);
    }
    form.addEventListener('submit', function (ev) { ev.preventDefault(); ask(input.value); });

    addMsg('Hallo! 👋 Ich bin Flivo, dein Flivanto-Assistent. Ich arbeite ehrlich und lokal: Flivanto-Funktionen (Dating, Chat, Live, Spiele, Profil, Wallet, Geschenke, Support, Admin, News) erkläre ich dir, und Ideen/Pläne mache ich als Vorschläge.', 'bot');
    renderSuggestions(SUGGESTIONS);
    return root;
  }

  function listen() {
    if (global.document && global.document.addEventListener) {
      global.document.addEventListener('DOMContentLoaded', function () {
        if (global.document.getElementById('flivo-root')) mount('#flivo-root');
      });
      if (global.document.readyState !== 'loading' &&
          global.document.getElementById('flivo-root')) mount('#flivo-root');
    }
  }
  listen();

  var api = {
    answer: answer,
    mount: mount,
    HELP_TOPICS: HELP.map(function (h) { return { id: h.id, title: h.title }; }),
    SUGGESTIONS: SUGGESTIONS.slice()
  };

  global.FlivoAssistant = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
