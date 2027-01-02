/* Snapshot149 KI9 (10381-10390): Start-Aria DE/EN, Preset-Chips,
   Suche-Lupe robust. Snapshot148 KI2 Lupe/Lightbox + 147/146: Sprache DE/EN,
/* Snapshot148 KI9 (10281-10290) auf 147: Aria-i18n Home, SW-Direktstart Live/Spiele. 147 KI2 + 146 Zusatz: Sprache DE/EN (Haupttexte, persistiert),
/* Snapshot147 KI9 (10181-10190) auf 146: Offline/Push/Quiet/Lazy
   ehrlich + SW bei Direktstart. Sprache DE/EN (Haupttexte, persistiert),
   Barrierefreiheit, Dezent, Ruhezeit, Share-Card, PWA
   Offline/Install ehrlich, Lazy-Bilder. Eigenes JS, kein CDN,
   keine Fake-Nutzer/Zahlen. Prefs nur lokal auf dem Geraet. */
(function () {
  'use strict';
  var KEY = 'flv:prefs146:v1';
  var DEF = { lang: 'de', contrast: false, font: 'normal',
    discreet: false, quietOn: false, quietFrom: '22:00',
    quietTo: '07:00', preset: 'neon' };
  var T = {
    de: { reg: 'Registrierung', login: 'Anmeldung', name: 'Name',
      username: 'Benutzername',
      usernameHint: '3–30 Zeichen · . _ - erlaubt', email: 'E-Mail',
      birthdate: 'Geburtstag · 18–120',
      pwNew: 'Passwort (mind. 8 Zeichen)', pw: 'Passwort',
      human: 'Ich bin kein Roboter', registerBtn: 'Registrieren',
      loginBtn: 'Anmelden', loginId: 'Benutzername oder E-Mail',
      forgot: 'Passwort vergessen?',
      resend: 'Bestätigung erneut senden',
      age18: '18+ · Nur für Erwachsene (18–120)',
      mailNote: 'Nach der Registrierung kommt eine Bestätigungs-E-Mail (Link meldet dich direkt an), danach eine Willkommens-Mail. Auch Passwort-Reset kommt per Mail. Alle Mails können im Spam landen.',
      interests: 'Interessen (optional, max. 10)',
      interestsHint: 'Wird in deinem Profil gespeichert, später änderbar.',
      imprint: 'Impressum', youth: 'Jugendschutz',
      terms: 'AGB / Datenschutz',
      termsCheck: 'Ich bin 18–120 Jahre alt und akzeptiere AGB und Datenschutz',
      daily: 'Daily Match', dailyDesc: 'Ein echtes Profil pro Tag – kein Fake-Prozent',
      stories: 'Stories', storiesEmpty: 'Noch keine Stories. Hier erscheinen nur echte Stories von echten Profilen – gerade ist es hier ehrlich leer.',
      discoverTitle: 'Dating entdecken & filtern', searchClear: 'Suche leeren',
      searchLabel: 'Person suchen (Name oder @nutzername)',
      homeTitle: 'Start', homeHubAria: 'Home: Hauptbereiche',
      homeQuickAria: 'Weitere Hauptbereiche', mainNavAria: 'Hauptnavigation',
      backAria: 'Einen Schritt zurück', menuAria: 'Menü öffnen',
      brandAria: 'Flivanto – zu Home', newsAria: 'News öffnen',
      premiumAria: 'Premium öffnen', myProfileAria: 'Mein Profil öffnen',
      newsNew: 'Neu in 148', openDating: 'Dating öffnen',
      openChat: 'Chat öffnen', openLive: 'Live öffnen',
      openGames: 'Spiele öffnen: 8 Spiele', openProfile: 'Profil öffnen',
      openWallet: 'Wallet öffnen',
      openGifts: 'Geschenke öffnen: 71 Geschenke nur im Live',
      openSupport: 'Support öffnen und Fehler melden',
      searchPeople: 'Personen suchen', discoverAria: 'Dating entdecken mit Filtern',
      nearbyAria: 'Dating in der Nähe mit Radius-Filter', matchesAria: 'Meine Dating-Matches öffnen',
      dailyAria: 'Daily Match: ein echtes Profil pro Tag',
      preset: 'Design-Preset', presetNeon: 'Neon Maximum', presetPink: 'Pink',
      presetPurple: 'Purple', presetCyan: 'Cyan',
      presetNote: 'Färbt nur die App-Oberfläche, nie Fotos oder Profilbilder.',
      home: 'Home', dating: 'Dating', chat: 'Chat', live: 'Live', premium: 'Premium',
      gateNoteIos: 'Beta · iOS: Safari → Teilen → Zum Home-Bildschirm · Keine eigene Domain: flivanto.pages.dev · Bestätigungsmail kann im Spam landen',
      gateNote: 'Beta · Android-APK nur für Android · iOS: Safari → Teilen → Zum Home-Bildschirm · Keine eigene Domain: flivanto.pages.dev · Bestätigungsmail kann im Spam landen',
      searchPh: 'Person suchen …', search: 'Suchen',
      discover: 'Entdecken', nearby: 'In der Nähe', matches: 'Matches',
      games: 'Spiele', profile: 'Profil', gifts: 'Geschenke',
      account: 'Konto', settings: 'Anzeige, Sprache & Ruhezeit',
      language: 'Sprache', contrast: 'Hoher Kontrast',
      font: 'Schriftgröße', fontNormal: 'Normal', fontLarge: 'Groß',
      fontXlarge: 'Sehr groß', discreet: 'Dezent-Modus (weniger Glow)',
      quiet: 'Ruhezeit', quietFrom: 'Von', quietTo: 'Bis',
      quietNote: 'Ruhezeit wirkt nur in der App: keine Hinweis-Punkte, keine Puls-Animationen, Match-Karte öffnet nicht automatisch. Push-Benachrichtigungen gibt es noch nicht – Nachrichten kommen weiter an und sind beim Öffnen da, es klingelt/vibriert durch Flivanto nichts.',
      install: 'App installieren',
      installReady: 'Installation ist auf diesem Gerät möglich.',
      installed: 'Flivanto läuft bereits als installierte App.',
      installNo: 'Kein Installations-Angebot vom Browser. Android: APK oben. iOS: Safari → Teilen → Zum Home-Bildschirm.',
      invite: 'Freunde einladen',
      offline: 'Offline: Gespeicherte Seiten (Start, Chat, Profil, Recht) öffnen sich. Textnachrichten werden ehrlich geparkt (noch nicht gesendet) und bei Verbindung gesendet; Profile, Live, Spiele und Sprachnachrichten brauchen Internet.',
      share: 'Teilen', copy: 'Text kopieren', close: 'Schließen',
      copied: 'Kopiert – jetzt einfach verschicken.',
      copyFail: 'Kopieren ging hier nicht – Text oben markieren.',
      shareDone: 'Teilen abgeschlossen. Ob es ankommt, entscheidet die gewählte App.',
      shareAbort: 'Teilen abgebrochen – nichts wurde gesendet.',
      pwShow: 'Passwort anzeigen', pwHide: 'Passwort verbergen',
      pwWeak: 'Passwortstärke: schwach', pwOk: 'Passwortstärke: okay',
      pwGood: 'Passwortstärke: gut', pwStrong: 'Passwortstärke: stark',
      pwShort: 'Mindestens 8 Zeichen.' },
    en: { reg: 'Register', login: 'Log in', name: 'Name',
      username: 'Username',
      usernameHint: '3–30 characters · . _ - allowed', email: 'Email',
      birthdate: 'Birthday · 18–120',
      pwNew: 'Password (at least 8 characters)', pw: 'Password',
      human: 'I am not a robot', registerBtn: 'Register',
      loginBtn: 'Log in', loginId: 'Username or email',
      forgot: 'Forgot password?', resend: 'Resend confirmation',
      age18: '18+ · Adults only (18–120)',
      mailNote: 'After registering you get a confirmation email (the link signs you straight in), then a welcome email. Password reset also comes by email. All of them may land in spam.',
      interests: 'Interests (optional, max. 10)',
      interestsHint: 'Saved to your profile, can be changed later.',
      imprint: 'Imprint', youth: 'Youth protection',
      terms: 'Terms / Privacy',
      termsCheck: 'I am 18–120 years old and accept the terms and privacy policy',
      daily: 'Daily match', dailyDesc: 'One real profile per day – no fake percentage',
      stories: 'Stories', storiesEmpty: 'No stories yet. Only real stories from real profiles will appear here – right now this is honestly empty.',
      discoverTitle: 'Discover & filter dating', searchClear: 'Clear search',
      searchLabel: 'Search people (name or @username)',
      homeTitle: 'Start', homeHubAria: 'Home: main areas',
      homeQuickAria: 'More main areas', mainNavAria: 'Main navigation',
      backAria: 'One step back', menuAria: 'Open menu',
      brandAria: 'Flivanto – go home', newsAria: 'Open news',
      premiumAria: 'Open premium', myProfileAria: 'Open my profile',
      newsNew: 'New in 148', openDating: 'Open dating',
      openChat: 'Open chat', openLive: 'Open live',
      openGames: 'Open games: 8 games', openProfile: 'Open profile',
      openWallet: 'Open wallet',
      openGifts: 'Open gifts: 71 gifts, live only',
      openSupport: 'Open support and report an error',
      searchPeople: 'Search people', discoverAria: 'Discover dating with filters',
      nearbyAria: 'Dating nearby with radius filter', matchesAria: 'Open my dating matches',
      dailyAria: 'Daily match: one real profile per day',
      preset: 'Design preset', presetNeon: 'Neon maximum', presetPink: 'Pink',
      presetPurple: 'Purple', presetCyan: 'Cyan',
      presetNote: 'Colours only the app interface, never photos or profile pictures.',
      home: 'Home', dating: 'Dating', chat: 'Chat', live: 'Live', premium: 'Premium',
      gateNoteIos: 'Beta · iOS: Safari → Share → Add to Home Screen · No own domain yet: flivanto.pages.dev · Confirmation email may land in spam',
      gateNote: 'Beta · Android APK for Android only · iOS: Safari → Share → Add to Home Screen · No own domain yet: flivanto.pages.dev · Confirmation mail may land in spam',
      searchPh: 'Search people …', search: 'Search',
      discover: 'Discover', nearby: 'Nearby', matches: 'Matches',
      games: 'Games', profile: 'Profile', gifts: 'Gifts',
      account: 'Account', settings: 'Display, language & quiet hours',
      language: 'Language', contrast: 'High contrast',
      font: 'Font size', fontNormal: 'Normal', fontLarge: 'Large',
      fontXlarge: 'Extra large', discreet: 'Discreet mode (less glow)',
      quiet: 'Quiet hours', quietFrom: 'From', quietTo: 'To',
      quietNote: 'Quiet hours only affect the app itself: no indicator dots, no pulse animations, the match card does not open automatically. Push notifications do not exist yet – messages still arrive and are there when you open the app; Flivanto makes no sound or vibration.',
      install: 'Install app',
      installReady: 'Installation is available on this device.',
      installed: 'Flivanto is already running as an installed app.',
      installNo: 'No install offer from the browser. Android: APK above. iOS: Safari → Share → Add to Home Screen.',
      invite: 'Invite friends',
      offline: 'Offline: saved pages (start, chat, profile, legal) open. Text messages are honestly parked (not sent yet) and sent when back online; profiles, live, games and voice messages need internet.',
      share: 'Share', copy: 'Copy text', close: 'Close',
      copied: 'Copied – just send it now.',
      copyFail: 'Copying did not work here – select the text above.',
      shareDone: 'Sharing finished. Whether it arrives is up to the chosen app.',
      shareAbort: 'Sharing cancelled – nothing was sent.',
      pwShow: 'Show password', pwHide: 'Hide password',
      pwWeak: 'Password strength: weak', pwOk: 'Password strength: okay',
      pwGood: 'Password strength: good',
      pwStrong: 'Password strength: strong',
      pwShort: 'At least 8 characters.' }
  };
  function load() {
    try {
      var p = JSON.parse(localStorage.getItem(KEY) || '{}');
      var o = {}; for (var k in DEF) o[k] = DEF[k];
      if (p && typeof p === 'object') {
        if (p.lang === 'en' || p.lang === 'de') o.lang = p.lang;
        o.contrast = p.contrast === true;
        o.discreet = p.discreet === true;
        o.quietOn = p.quietOn === true;
        if (['neon','pink','purple','cyan'].indexOf(p.preset) > -1)
          o.preset = p.preset;
        if (['normal', 'large', 'xlarge'].indexOf(p.font) > -1)
          o.font = p.font;
        if (/^([01]\d|2[0-3]):[0-5]\d$/.test(p.quietFrom || ''))
          o.quietFrom = p.quietFrom;
        if (/^([01]\d|2[0-3]):[0-5]\d$/.test(p.quietTo || ''))
          o.quietTo = p.quietTo;
      }
      return o;
    } catch (e) { return Object.assign({}, DEF); }
  }
  var prefs = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) {}
    apply();
    try { window.dispatchEvent(new CustomEvent('flv:prefs',
      { detail: Object.assign({}, prefs) })); } catch (e) {}
  }
  function t(k) { return (T[prefs.lang] && T[prefs.lang][k]) || T.de[k] || k; }
  function quietNow() {
    if (!prefs.quietOn) return false;
    var d = new Date();
    var cur = d.getHours() * 60 + d.getMinutes();
    var f = prefs.quietFrom.split(':'), to = prefs.quietTo.split(':');
    var a = (+f[0]) * 60 + (+f[1]), b = (+to[0]) * 60 + (+to[1]);
    if (a === b) return true; /* gleiche Zeit = ganztags ruhig */
    return a < b ? (cur >= a && cur < b) : (cur >= a || cur < b);
  }
  function apply() {
    var h = document.documentElement;
    /* lang nur dort, wo Haupttexte wirklich uebersetzt sind
       (Shell/Recht); Bereichs-Seiten bleiben ehrlich de. */
    var page146 = /\/(chat|live|games|profile)\//.test(location.pathname)
      ? location.pathname.split('/')[1] : 'shell';
    h.dataset.flvPage = page146;
    h.lang = page146 === 'shell' ? prefs.lang : 'de';
    h.dataset.flvLang = prefs.lang;
    h.dataset.flvContrast = prefs.contrast ? 'on' : 'off';
    h.dataset.flvFont = prefs.font;
    h.dataset.flvDiscreet = prefs.discreet ? 'on' : 'off';
    h.dataset.flvPreset = prefs.preset;
    h.dataset.flvQuiet = quietNow() ? 'on' : 'off';
    var ios146 = /iPhone|iPad|iPod/i.test(navigator.userAgent || '') ||
      (navigator.platform === 'MacIntel' &&
       navigator.maxTouchPoints > 1);
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k146 = el.getAttribute('data-i18n');
      el.textContent = t(ios146 && k146 === 'gateNote'
        ? 'gateNoteIos' : k146);
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.setAttribute('placeholder',
        t(el.getAttribute('data-i18n-ph')));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label',
        t(el.getAttribute('data-i18n-aria')));
    });
    renderSettings(); renderQuick(); syncOffline(); syncInstall();
    if (document.body) { bindGate(); bindHome147(); }
  }
  /* ---------- Einstellungen (Drawer) + Schnellleiste (Gate) --- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function langSwitch() {
    var box = el('span', 'flv-lang');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', t('language'));
    [['de', 'Deutsch'], ['en', 'English']].forEach(function (pair) {
      var b = el('button', null, pair[1]);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(prefs.lang === pair[0]));
      b.onclick = function () { prefs.lang = pair[0]; save(); };
      box.appendChild(b);
    });
    return box;
  }
  function checkRow(labelKey, key) {
    var lab = el('label');
    lab.appendChild(el('span', null, t(labelKey)));
    var c = document.createElement('input');
    c.type = 'checkbox'; c.checked = !!prefs[key];
    c.setAttribute('aria-label', t(labelKey));
    c.onchange = function () { prefs[key] = c.checked; save(); };
    lab.appendChild(c);
    return lab;
  }
  function keepFocus(box, build) {
    var ae = document.activeElement;
    var key = ae && box.contains(ae)
      ? (ae.getAttribute('aria-label') || ae.textContent || '') : '';
    build();
    if (key) {
      var els = box.querySelectorAll('button,input,select');
      for (var i = 0; i < els.length; i++) {
        if ((els[i].getAttribute('aria-label') || els[i].textContent)
            === key) { els[i].focus({ preventScroll: true }); break; }
      }
    }
  }
  function renderSettings() {
    document.querySelectorAll('[data-flv-settings]').forEach(function (box) {
     keepFocus(box, function () {
      box.replaceChildren();
      box.className = 'flv-set';
      box.appendChild(el('h3', null, t('settings')));
      var lr = el('label');
      lr.appendChild(el('span', null, t('language')));
      lr.appendChild(langSwitch()); box.appendChild(lr);
      box.appendChild(checkRow('contrast', 'contrast'));
      var fr = el('label');
      fr.appendChild(el('span', null, t('font')));
      var sel = document.createElement('select');
      sel.setAttribute('aria-label', t('font'));
      [['normal', 'fontNormal'], ['large', 'fontLarge'],
       ['xlarge', 'fontXlarge']].forEach(function (pair) {
        var o = el('option', null, t(pair[1])); o.value = pair[0];
        if (prefs.font === pair[0]) o.selected = true;
        sel.appendChild(o);
      });
      sel.onchange = function () { prefs.font = sel.value; save(); };
      fr.appendChild(sel); box.appendChild(fr);
      /*149/KI9 Presets als Chips mit Farbpunkt (Vorschau nur
        Oberflaeche, kein Foto), aria-pressed statt Select. */
      var pr = el('div', 'flv-preset-row');
      pr.appendChild(el('span', null, t('preset')));
      var pgrp = el('div', 'flv-preset-chips');
      pgrp.setAttribute('role', 'group');
      pgrp.setAttribute('aria-label', t('preset'));
      [['neon','presetNeon'],['pink','presetPink'],
       ['purple','presetPurple'],['cyan','presetCyan']]
        .forEach(function (pair) {
          var b = el('button', 'flv-preset-chip');
          b.type = 'button';
          b.dataset.preset = pair[0];
          b.setAttribute('aria-pressed',
            String(prefs.preset === pair[0]));
          var dot = el('i', 'flv-preset-dot');
          dot.setAttribute('aria-hidden', 'true');
          b.appendChild(dot);
          b.appendChild(el('span', null, t(pair[1])));
          b.onclick = function () {
            prefs.preset = pair[0]; save();
          };
          pgrp.appendChild(b);
        });
      pr.appendChild(pgrp); box.appendChild(pr);
      box.appendChild(el('p', 'flv-note', t('presetNote')));
      box.appendChild(checkRow('discreet', 'discreet'));
      box.appendChild(checkRow('quiet', 'quietOn'));
      [['quietFrom', 'quietFrom'], ['quietTo', 'quietTo']]
        .forEach(function (pair) {
          var r = el('label');
          r.appendChild(el('span', null, t(pair[1])));
          var inp = document.createElement('input');
          inp.type = 'time'; inp.value = prefs[pair[0]];
          inp.disabled = !prefs.quietOn;
          inp.setAttribute('aria-label', t('quiet') + ' ' + t(pair[1]));
          inp.onchange = function () {
            if (/^([01]\d|2[0-3]):[0-5]\d$/.test(inp.value)) {
              prefs[pair[0]] = inp.value; save();
            }
          };
          r.appendChild(inp); box.appendChild(r);
        });
      box.appendChild(el('p', 'flv-note', t('quietNote')));
      var ib = el('button', 'ghost', t('install'));
      ib.type = 'button'; ib.setAttribute('data-flv-install', '');
      ib.onclick = function () { install(); };
      box.appendChild(ib);
      var is = el('p', 'flv-note');
      is.setAttribute('data-flv-install-status', '');
      is.setAttribute('role', 'status');
      box.appendChild(is);
     });
    });
  }
  function renderQuick() {
    document.querySelectorAll('[data-flv-quick]').forEach(function (box) {
     keepFocus(box, function () {
      box.replaceChildren();
      box.className = 'flv-quick';
      box.appendChild(langSwitch());
      [['contrast', 'contrast'], ['discreet', 'discreet']]
        .forEach(function (pair) {
          var b = el('button', 'ghost', t(pair[1]));
          b.type = 'button';
          b.setAttribute('aria-pressed', String(!!prefs[pair[0]]));
          b.onclick = function () {
            prefs[pair[0]] = !prefs[pair[0]]; save();
          };
          box.appendChild(b);
        });
      var fb = el('button', 'ghost', t('font') + ': ' +
        t(prefs.font === 'large' ? 'fontLarge'
          : prefs.font === 'xlarge' ? 'fontXlarge' : 'fontNormal'));
      fb.type = 'button';
      fb.onclick = function () {
        prefs.font = prefs.font === 'normal' ? 'large'
          : prefs.font === 'large' ? 'xlarge' : 'normal';
        save();
      };
      box.appendChild(fb);
      var order = ['neon','pink','purple','cyan'];
      var names = { neon:'presetNeon', pink:'presetPink',
        purple:'presetPurple', cyan:'presetCyan' };
      var pb = el('button', 'ghost',
        t('preset') + ': ' + t(names[prefs.preset]));
      pb.type = 'button';
      pb.onclick = function () {
        prefs.preset = order[(order.indexOf(prefs.preset) + 1) % 4];
        save();
      };
      box.appendChild(pb);
     });
    });
  }
  /* ---------- PWA Install ehrlich ---------- */
  var installPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); installPrompt = e; syncInstall();
  });
  window.addEventListener('appinstalled', function () {
    installPrompt = null; syncInstall();
  });
  function standalone() {
    return (window.matchMedia &&
      window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
  }
  function syncInstall() {
    document.querySelectorAll('[data-flv-install]').forEach(function (b) {
      b.hidden = !installPrompt;
    });
    document.querySelectorAll('[data-flv-install-status]')
      .forEach(function (s) {
        s.textContent = standalone() ? t('installed')
          : installPrompt ? t('installReady') : t('installNo');
      });
  }
  function install() {
    if (!installPrompt) { syncInstall(); return Promise.resolve(false); }
    var p = installPrompt; installPrompt = null; syncInstall();
    return p.prompt().then(function () { return p.userChoice; })
      .then(function (c) { syncInstall();
        return !!(c && c.outcome === 'accepted'); })
      .catch(function () { syncInstall(); return false; });
  }
  /* ---------- Offline ehrlich ---------- */
  var offBox = null;
  function syncOffline() {
    if (!document.body) return;
    if (navigator.onLine) {
      if (offBox) { offBox.remove(); offBox = null; }
      return;
    }
    if (!offBox) {
      offBox = el('div', 'flv-offline');
      offBox.setAttribute('role', 'status');
      document.body.appendChild(offBox);
    }
    offBox.textContent = t('offline');
  }
  window.addEventListener('online', syncOffline);
  window.addEventListener('offline', syncOffline);
  /* ---------- Share-Card (nur echte Inhalte der Aufrufer) --- */
  var shareOpen = false;
  function shareCard(opts) {
    opts = opts || {};
    if (shareOpen) return Promise.resolve(false);
    shareOpen = true;
    return new Promise(function (resolve) {
      var back = el('div', 'flv-share-back');
      var card = el('div', 'flv-share-card');
      card.setAttribute('role', 'dialog');
      card.setAttribute('aria-modal', 'true');
      card.setAttribute('aria-label', opts.title || 'Flivanto');
      card.appendChild(el('div', 'flv-share-ico', opts.icon || '💘'));
      card.appendChild(el('h2', null, opts.title || 'Flivanto'));
      if (opts.text) card.appendChild(el('p', null, opts.text));
      if (opts.url) card.appendChild(el('p', 'flv-share-url', opts.url));
      var status = el('p', 'flv-share-status');
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      var actions = el('div', 'flv-share-actions');
      var prevFocus = document.activeElement;
      function done(v) {
        back.remove(); shareOpen = false;
        document.removeEventListener('keydown', onKey, true);
        if (prevFocus && prevFocus.focus)
          try { prevFocus.focus({ preventScroll: true }); } catch (e) {}
        resolve(v);
      }
      function onKey(e) {
        if (e.key === 'Escape') { e.preventDefault(); done(false); }
        if (e.key === 'Tab') {
          var btns = card.querySelectorAll('button:not([disabled])');
          if (!btns.length) return;
          var first = btns[0], last = btns[btns.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault(); last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault(); first.focus();
          }
        }
      }
      document.addEventListener('keydown', onKey, true);
      back.addEventListener('click', function (e) {
        if (e.target === back) done(false);
      });
      var full = [opts.text, opts.url].filter(Boolean).join('\n');
      var go = el('button', 'flv-share-go', t('share'));
      go.type = 'button';
      go.onclick = function () {
        go.disabled = true;
        if (navigator.share) {
          var payload = { title: opts.title || 'Flivanto',
            text: opts.text || '' };
          if (opts.url) payload.url = opts.url;
          navigator.share(payload).then(function () {
            status.textContent = t('shareDone'); go.disabled = false;
          }, function (e) {
            status.textContent = e && e.name === 'AbortError'
              ? t('shareAbort') : t('copyFail');
            go.disabled = false;
          });
        } else { copy(); }
      };
      function copy() {
        function fail() { status.textContent = t('copyFail');
          go.disabled = false; }
        if (navigator.clipboard && navigator.clipboard.writeText &&
            window.isSecureContext) {
          navigator.clipboard.writeText(full).then(function () {
            status.textContent = t('copied'); go.disabled = false;
          }, fail);
        } else fail();
      }
      var cp = el('button', 'flv-share-copy', t('copy'));
      cp.type = 'button'; cp.onclick = copy;
      var cl = el('button', 'flv-share-close', t('close'));
      cl.type = 'button'; cl.onclick = function () { done(false); };
      actions.append(go, cp, cl);
      card.append(actions, status);
      back.appendChild(card);
      document.body.appendChild(back);
      go.focus({ preventScroll: true });
    });
  }
  /* ---------- Lazy-Bilder (WebP macht der Profil-Upload) --- */
  function lazyImg(img) {
    if (!img || img.dataset.flvLazy) return;
    img.dataset.flvLazy = '1';
    /*147/KI9 Performance ehrlich: Logo/Hero (fetchpriority=high,
       data-eager, Logo-Klassen) nie lazy verzoegern - das war
       der groesste sichtbare Start-Bremser. Kleine Avatare/
       Listenbilder bleiben lazy, Uploads werden als WebP/
       Thumbnail komprimiert (Profil), hier wird nichts
       umkodiert oder als WebP behauptet. */
    var eager = img.hasAttribute('data-eager') ||
      img.getAttribute('fetchpriority') === 'high' ||
      /logo|brand|authLogo/i.test(img.className || '');
    if (!img.hasAttribute('loading') && !eager)
      img.loading = 'lazy';
    if (!img.hasAttribute('decoding')) img.decoding = 'async';
  }
  function scanImgs(root) {
    (root || document).querySelectorAll('img').forEach(lazyImg);
  }
  /* ---------- Gate: Staerke, Chips, Auge-Label ---------- */
  function pwScore(v) {
    if (!v) return 0;
    /*149/10302: nur Leerzeichen/unsichtbar ist schwach, nicht
      'okay' (Server lehnt es ab) - sichtbares Zeichen Pflicht.*/
    if (!v.replace(/[\s\u0000-\u001f\u007f-\u009f\u00ad\u034f\u061c\u115f\u1160\u17b4\u17b5\u180b-\u180f\u200b-\u200f\u202a-\u202e\u2060-\u206f\u2800\u3164\ufe00-\ufe0f\ufeff\uffa0\ufffc\p{M}\u{e0000}-\u{e007f}\u{e0100}-\u{e01ef}]/gu, ''))
      return v.length >= 8 ? 1 : 0;
    var s = 0;
    if (v.length >= 8) s++;
    if (v.length >= 12) s++;
    if (/[a-z]/.test(v) && /[A-Z]/.test(v)) s++;
    if (/\d/.test(v)) s++;
    if (/[^A-Za-z0-9]/.test(v)) s++;
    return Math.min(4, s);
  }
  function bindGate() {
    var meter = document.getElementById('pwMeter');
    var label = document.getElementById('pwMeterLabel');
    var pw = document.querySelector('#fReg input[name="password"]');
    if (meter && label && pw && !pw.dataset.flvMeter) {
      pw.dataset.flvMeter = '1';
      var upd = function () {
        var sc = pwScore(pw.value);
        meter.dataset.score = String(sc);
        meter.firstElementChild.style.width = (sc * 25) + '%';
        label.textContent = !pw.value ? ''
          : pw.value.length < 8 ? t('pwShort')
          : t(sc <= 1 ? 'pwWeak' : sc === 2 ? 'pwOk'
              : sc === 3 ? 'pwGood' : 'pwStrong');
      };
      pw.addEventListener('input', upd); upd();
    }
    var box = document.getElementById('interestChips');
    if (box && !box.dataset.flvBound) {
      box.dataset.flvBound = '1';
      var hidden = box.querySelector('input[name="interests"]');
      var sync = function () {
        var chosen = [];
        box.querySelectorAll('.flv-chip').forEach(function (c) {
          if (c.getAttribute('aria-pressed') === 'true')
            chosen.push(c.getAttribute('data-interest'));
        });
        box.querySelectorAll('.flv-chip').forEach(function (c) {
          c.disabled = chosen.length >= 10 &&
            c.getAttribute('aria-pressed') !== 'true';
        });
        if (hidden) {
          hidden.value = chosen.join(', ');
          hidden.dispatchEvent(new Event('input', { bubbles: true }));
        }
      };
      box.querySelectorAll('.flv-chip').forEach(function (c) {
        c.addEventListener('click', function () {
          c.setAttribute('aria-pressed',
            String(c.getAttribute('aria-pressed') !== 'true'));
          sync();
        });
      });
      var form = document.getElementById('fReg');
      if (form) form.addEventListener('reset', function () {
        setTimeout(function () {
          box.querySelectorAll('.flv-chip').forEach(function (c) {
            c.setAttribute('aria-pressed', 'false'); c.disabled = false;
          });
          if (hidden) hidden.value = '';
          if (meter) { meter.dataset.score = '0';
            meter.firstElementChild.style.width = '0'; }
          if (label) label.textContent = '';
        }, 0);
      });
    }
    document.querySelectorAll('.pwToggle').forEach(function (b) {
      var shown = b.getAttribute('aria-pressed') === 'true';
      b.setAttribute('aria-label', t(shown ? 'pwHide' : 'pwShow'));
      var span = b.querySelector('span');
      if (span) span.textContent = prefs.lang === 'en'
        ? (shown ? 'Hide' : 'Show') : (shown ? 'Verbergen' : 'Zeigen');
    });
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.pwToggle'))
      setTimeout(bindGate, 0);
  });
  /* ---------- Home-Suche: Leeren-Knopf nur mit Text ---------- */
  function bindHome147() {
    var inp = document.getElementById('homeSearchInput');
    var clr = document.getElementById('homeSearchClear');
    if (!inp || !clr) return;
    clr.setAttribute('aria-label', t('searchClear'));
    var sync = function () { clr.hidden = !inp.value; };
    if (!inp.dataset.flvClear) {
      inp.dataset.flvClear = '1';
      inp.addEventListener('input', sync);
      /*149/KI9: natives Leeren/Esc + bfcache-Restore synchen
        den eigenen X-Knopf (vorher blieb er falsch sichtbar). */
      inp.addEventListener('search', sync);
      window.addEventListener('pageshow', sync);
      clr.addEventListener('click', function () {
        inp.value = ''; sync();
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        inp.focus({ preventScroll: true });
      });
    }
    sync();
  }
  /* ---------- Start ---------- */
  window.flvPrefs146 = function () {
    return Object.assign({}, prefs, { quietNow: quietNow() });
  };
  window.flvQuietNow = quietNow;
  window.flvShareCard = shareCard;
  window.flvInstall146 = install;
  window.flvT146 = t;
  window.addEventListener('storage', function (e) {
    if (e.key === KEY) { prefs = load(); apply(); }
  });
  /*147/KI9: Ruhezeit-Grenze minutengenau schalten (vorher bis
     60 s zu spaet/frueh), ohne Dauer-Polling. */
  (function quietTick() {
    var q = quietNow() ? 'on' : 'off';
    if (document.documentElement.dataset.flvQuiet !== q)
      document.documentElement.dataset.flvQuiet = q;
    var now = new Date();
    setTimeout(quietTick,
      60000 - (now.getSeconds() * 1000 + now.getMilliseconds()) + 50);
  })();

  /*148/KI2 (10220) Profilbild-Lupe/Lightbox fuer Seiten ohne
    eigene Bildansicht (Profil-Hero, Profil-Dating-Karte).
    Nur eigene Flivanto-Pfade, Zoom +/-, Doppeltipp/-klick,
    Ziehen, Pinch, Rad, Tastatur, 12s-Lade-Timeout + Retry
    statt Endlos-Leer. Chat nutzt seine eigene Ansicht mit
    Zurueck-Historie (chat.js), hier kein Verlaufseintrag. */
  function zoomClampScale148(v) {
    return Math.min(4, Math.max(1, Number(v) || 1));
  }
  function zoomClampPan148(scale, x, y, w, h) {
    if (scale <= 1) return { x: 0, y: 0 };
    var mx = (scale - 1) * (w || 0) / 2;
    var my = (scale - 1) * (h || 0) / 2;
    return { x: Math.min(mx, Math.max(-mx, x || 0)),
      y: Math.min(my, Math.max(-my, y || 0)) };
  }
  window.__flvZoomMath148 = { clampScale: zoomClampScale148,
    clampPan: zoomClampPan148 };
  var zoom148 = null;
  function zoomOwnSrc148(src) {
    if (typeof src !== 'string') return null;
    var v = src.trim();
    if (!v || v.length > 3000000) return null;
    if (/^\/(api|media|profile)\//.test(v)) return v;
    /* Eigenes, schon angezeigtes Bild als data_url (Profil-
       Upload-Vorschau): nur echte Bild-Base64, kein SVG/HTML. */
    if (v.length <= 3000000 &&
        /^data:image\/(jpeg|png|webp|gif|avif);base64,[A-Za-z0-9+/=]+$/i
          .test(v)) return v;
    try {
      var u = new URL(v, location.href);
      if (u.origin === location.origin &&
          /^\/(api|media|profile)\//.test(u.pathname))
        return u.pathname + u.search;
    } catch (e) {}
    return null; /* extern/data:/javascript: nie in der Lupe */
  }
  function zoomBuild148() {
    if (zoom148) return zoom148;
    var ov = document.createElement('div');
    ov.className = 'flv-zoom148';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-label', 'Bildansicht mit Zoom');
    ov.hidden = true;
    ov.innerHTML =
      '<button type="button" class="flv-zoom-close148" ' +
      'aria-label="Bildansicht schließen">✕</button>' +
      '<img class="flv-zoom-img148" alt="" draggable="false">' +
      '<p class="flv-zoom-status148" role="status" ' +
      'aria-live="polite" hidden></p>' +
      '<button type="button" class="flv-zoom-retry148" hidden>' +
      'Erneut versuchen</button>' +
      '<div class="flv-zoom-bar148" role="group" ' +
      'aria-label="Bild zoomen">' +
      '<button type="button" data-z="out" ' +
      'aria-label="Bild verkleinern">−</button>' +
      '<span class="flv-zoom-pct148" aria-live="polite">100 %</span>' +
      '<button type="button" data-z="in" ' +
      'aria-label="Bild vergrößern">+</button>' +
      '<button type="button" data-z="reset" ' +
      'aria-label="Zoom zurücksetzen">⟲</button></div>' +
      '<p class="flv-zoom-hint148" aria-hidden="true">' +
      'Doppeltipp = Zoom · Ziehen = bewegen · ✕ = zu</p>';
    document.body.appendChild(ov);
    var z = { ov: ov, img: ov.querySelector('.flv-zoom-img148'),
      status: ov.querySelector('.flv-zoom-status148'),
      retry: ov.querySelector('.flv-zoom-retry148'),
      pct: ov.querySelector('.flv-zoom-pct148'),
      closeBtn: ov.querySelector('.flv-zoom-close148'),
      scale: 1, x: 0, y: 0, src: '', timer: null,
      pointers: {}, pinchDist: 0, pinchScale: 1, lastTap: 0,
      downAt: 0, downX: 0, downY: 0, returnFocus: null };
    function apply() {
      z.scale = zoomClampScale148(z.scale);
      var p = zoomClampPan148(z.scale, z.x, z.y,
        z.img.clientWidth, z.img.clientHeight);
      z.x = p.x; z.y = p.y;
      z.img.style.transform = 'translate(' + z.x + 'px,' + z.y +
        'px) scale(' + z.scale + ')';
      z.img.classList.toggle('zoomed148', z.scale > 1);
      z.pct.textContent = Math.round(z.scale * 100) + ' %';
      ov.querySelector('[data-z="out"]').disabled = z.scale <= 1;
      ov.querySelector('[data-z="in"]').disabled = z.scale >= 4;
    }
    function setScale(v) {
      z.scale = v;
      if (v <= 1) { z.x = 0; z.y = 0; }
      apply();
    }
    z.apply = apply; z.setScale = setScale;
    function status(text, retry) {
      z.status.textContent = text || '';
      z.status.hidden = !text;
      z.retry.hidden = !retry;
    }
    z.load = function (src) {
      clearTimeout(z.timer);
      z.src = src;
      z.img.classList.add('loading148');
      status('Bild lädt …', false);
      z.img.onload = function () {
        if (ov.hidden) return;
        clearTimeout(z.timer);
        z.img.classList.remove('loading148');
        status('', false); apply();
      };
      z.img.onerror = function () {
        if (ov.hidden) return;
        clearTimeout(z.timer);
        z.img.classList.remove('loading148');
        status('Bild konnte nicht geladen werden. ' +
          'Bitte Verbindung prüfen.', true);
      };
      z.timer = setTimeout(function () {
        if (ov.hidden || !z.img.classList.contains('loading148'))
          return;
        z.img.classList.remove('loading148');
        status('Bild lädt zu lange. Bitte erneut versuchen.', true);
      }, 12000);
      z.img.src = src;
      if (z.img.complete && z.img.naturalWidth > 0) z.img.onload();
    };
    z.close = function () {
      if (ov.hidden) return;
      clearTimeout(z.timer);
      ov.hidden = true;
      z.img.removeAttribute('src');
      z.img.style.transform = '';
      z.scale = 1; z.x = 0; z.y = 0; z.pointers = {};
      status('', false);
      if (z.returnFocus && z.returnFocus.isConnected)
        z.returnFocus.focus();
    };
    z.closeBtn.addEventListener('click', z.close);
    ov.addEventListener('click', function (ev) {
      if (ev.target === ov) z.close();
    });
    z.retry.addEventListener('click', function () {
      if (!z.src) return;
      var base = z.src.replace(/([?&])r=\d+(&|$)/, '$1')
        .replace(/[?&]$/, '');
      z.load(base + (base.indexOf('?') === -1 ? '?' : '&') +
        'r=' + Date.now());
    });
    ov.querySelector('[data-z="in"]').addEventListener('click',
      function () { setScale(z.scale + 0.5); });
    ov.querySelector('[data-z="out"]').addEventListener('click',
      function () { setScale(z.scale - 0.5); });
    ov.querySelector('[data-z="reset"]').addEventListener('click',
      function () { setScale(1); });
    z.img.addEventListener('dblclick', function (ev) {
      ev.preventDefault(); setScale(z.scale > 1 ? 1 : 2);
    });
    z.img.addEventListener('wheel', function (ev) {
      ev.preventDefault();
      setScale(z.scale + (ev.deltaY < 0 ? 0.25 : -0.25));
    }, { passive: false });
    z.img.addEventListener('pointerdown', function (ev) {
      z.pointers[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
      z.downAt = Date.now(); z.downX = ev.clientX;
      z.downY = ev.clientY;
      var ids = Object.keys(z.pointers);
      if (ids.length === 2) {
        var a = z.pointers[ids[0]], b = z.pointers[ids[1]];
        z.pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
        z.pinchScale = z.scale;
      }
      z.img.classList.add('dragging148');
      try { z.img.setPointerCapture(ev.pointerId); } catch (e) {}
    });
    z.img.addEventListener('pointermove', function (ev) {
      var prev = z.pointers[ev.pointerId];
      if (!prev) return;
      var dx = ev.clientX - prev.x, dy = ev.clientY - prev.y;
      z.pointers[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
      var ids = Object.keys(z.pointers);
      if (ids.length === 2 && z.pinchDist > 0) {
        var a = z.pointers[ids[0]], b = z.pointers[ids[1]];
        z.scale = z.pinchScale *
          (Math.hypot(a.x - b.x, a.y - b.y) / z.pinchDist);
        apply();
      } else if (ids.length === 1 && z.scale > 1) {
        z.x += dx; z.y += dy; apply();
      }
    });
    function pointerEnd(ev) {
      var wasSingle = Object.keys(z.pointers).length === 1 &&
        !!z.pointers[ev.pointerId];
      delete z.pointers[ev.pointerId];
      if (!Object.keys(z.pointers).length)
        z.img.classList.remove('dragging148');
      if (wasSingle && ev.type === 'pointerup' &&
          ev.pointerType === 'touch' &&
          Date.now() - z.downAt < 300 &&
          Math.hypot(ev.clientX - z.downX,
            ev.clientY - z.downY) < 12) {
        var now = Date.now();
        if (now - z.lastTap < 350) {
          z.lastTap = 0; setScale(z.scale > 1 ? 1 : 2);
        } else z.lastTap = now;
      }
    }
    z.img.addEventListener('pointerup', pointerEnd);
    z.img.addEventListener('pointercancel', pointerEnd);
    document.addEventListener('keydown', function (ev) {
      if (ov.hidden) return;
      if (ev.key === 'Escape') { ev.preventDefault(); z.close(); }
      else if (ev.key === '+' || ev.key === '=') {
        ev.preventDefault(); setScale(z.scale + 0.5);
      } else if (ev.key === '-') {
        ev.preventDefault(); setScale(z.scale - 0.5);
      } else if (ev.key === '0') {
        ev.preventDefault(); setScale(1);
      } else if (ev.key === 'Tab') {
        var btns = Array.prototype.filter.call(
          ov.querySelectorAll('button'),
          function (b) { return !b.disabled && !b.hidden; });
        if (!btns.length) return;
        var first = btns[0], last = btns[btns.length - 1];
        if (btns.indexOf(document.activeElement) === -1) {
          ev.preventDefault(); first.focus();
        } else if (ev.shiftKey &&
            document.activeElement === first) {
          ev.preventDefault(); last.focus();
        } else if (!ev.shiftKey &&
            document.activeElement === last) {
          ev.preventDefault(); first.focus();
        }
      }
    });
    zoom148 = z;
    return z;
  }
  window.flvZoom148 = function (src, alt) {
    var own = zoomOwnSrc148(src);
    if (!own || !document.body) return false;
    var z = zoomBuild148();
    z.returnFocus = document.activeElement;
    z.img.alt = alt || 'Bild';
    z.scale = 1; z.x = 0; z.y = 0; z.pointers = {};
    z.ov.hidden = false;
    z.apply();
    z.load(own);
    z.closeBtn.focus();
    return true;
  };
  document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest &&
      ev.target.closest('[data-flv-zoom148]');
    if (!b) return;
    ev.preventDefault(); ev.stopPropagation();
    window.flvZoom148(b.getAttribute('data-flv-zoom148'),
      b.getAttribute('data-flv-zoom-alt148') || 'Bild');
  }, true);

  function start() {
    apply(); scanImgs();
    if (window.MutationObserver && document.body) {
      new MutationObserver(function (muts) {
        muts.forEach(function (m) {
          m.addedNodes.forEach(function (n) {
            if (n.nodeType !== 1) return;
            if (n.tagName === 'IMG') lazyImg(n);
            else if (n.querySelectorAll) scanImgs(n);
          });
        });
      }).observe(document.body, { childList: true, subtree: true });
    }
  }
  /*148/KI9 PWA: Direktstart auf /chat/, /profile/, /live/, /games/ oder
     /recht.html (Shortcut/Home-Icon) registrierte bisher gar
     keinen Service Worker - Offline-Cache gab es nur nach
     Shell-Besuch. Nur top-level (= App-Start), nie im iframe
     waehrend Nutzung; kein Banner/Reload, neuer Worker
     wartet wie immer bis zum App-Neustart (sw.js). */
  try {
    if (window.parent === window && 'serviceWorker' in navigator &&
        /^\/(chat|profile|live|games|recht\.html)/.test(location.pathname))
      navigator.serviceWorker.register('/sw.js',
        { updateViaCache: 'none' }).catch(function () {});
  } catch (e) {}
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', start);
  else start();
})();
