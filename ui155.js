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
      mailNote: 'Nach der Registrierung kommt eine Bestätigungs-E-Mail (Link meldet dich direkt an), danach eine Willkommens-Mail. Auch Passwort-Reset kommt per Mail. Alle Mails können im Spam landen. E-Mail-Bestätigung ist kostenlos für alle (kein Abo, keine Coins) und beweist nur den Zugriff auf dein Postfach – keine Ausweis-/Selfie-Prüfung, kein Verifiziert-Haken.',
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
      newsNew: 'Neu in 153', openDating: 'Dating öffnen',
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
      folderDisplay: '🎨 Anzeige', folderNotify: '🔔 Benachrichtigungen',
      folderAccount: '👤 Konto', folderSecurity: '🛡️ Sicherheit',
      folderDev: '🛠️ Entwickler', folderAdmin: '👑 Admin',
      drawerLabel: 'Gesamtmenü', drawerClose: 'Menü schließen',
      mSupport: 'Support', mInviteCard: '💌 Einladungs-Karte teilen',
      mLogout: 'Abmelden', mMod: 'Konto-Status',
      mSecurity: '🔑 Passwort & Sitzungen', mErrors: 'Fehlerdatei',
      mDevUpdate: '🔄 Version & Update',
      mAdminMod: 'Verwarnungen (Admin)', devOnly: 'Fehlerdatei nur intern.',
      errAria: 'Fehlerdatei öffnen: gespeicherte Fehler ansehen, senden oder herunterladen',
      quietActive: 'Ruhezeit ist jetzt aktiv',
      quietInactive: 'Ruhezeit ist jetzt nicht aktiv',
      quietAllDay: 'gleiche Von-/Bis-Zeit = ganztags ruhig',
      language: 'Sprache', contrast: 'Hoher Kontrast',
      font: 'Schriftgröße', fontNormal: 'Normal', fontLarge: 'Groß',
      fontXlarge: 'Sehr groß', discreet: 'Dezent-Modus (weniger Glow)',
      quiet: 'Ruhezeit', quietFrom: 'Von', quietTo: 'Bis',
      quietNote: 'Ruhezeit wirkt nur in der App: keine Hinweis-Punkte, keine Puls-Animationen, Match-Karte öffnet nicht automatisch. Push-Benachrichtigungen gibt es noch nicht – Nachrichten kommen weiter an und sind beim Öffnen da, es klingelt/vibriert durch Flivanto nichts.',
      install: 'App installieren',
      installReady: 'Installation ist auf diesem Gerät möglich.',
      installed: 'Flivanto läuft bereits als installierte App.',
      installNo: 'Kein Installations-Angebot vom Browser. Android: APK oben. iOS: Safari → Teilen → Zum Home-Bildschirm.',
      installNoIos: 'Kein Installations-Angebot vom Browser. iOS: Safari → Teilen → Zum Home-Bildschirm.',
      interestsCount: '{n}/10 gewählt',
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
      mailNote: 'After registering you get a confirmation email (the link signs you straight in), then a welcome email. Password reset also comes by email. All of them may land in spam. Email confirmation is free for everyone (no subscription, no coins) and only proves access to your inbox – no ID/selfie check, no verified badge.',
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
      newsNew: 'New in 153', openDating: 'Open dating',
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
      folderDisplay: '🎨 Display', folderNotify: '🔔 Notifications',
      folderAccount: '👤 Account', folderSecurity: '🛡️ Security',
      folderDev: '🛠️ Developer', folderAdmin: '👑 Admin',
      drawerLabel: 'Main menu', drawerClose: 'Close menu',
      mSupport: 'Support', mInviteCard: '💌 Share invite card',
      mLogout: 'Log out', mMod: 'Account status',
      mSecurity: '🔑 Password & sessions', mErrors: 'Error file',
      mDevUpdate: '🔄 Version & update',
      mAdminMod: 'Warnings (admin)', devOnly: 'Error file is internal only.',
      errAria: 'Open error file: view, send or download saved errors',
      quietActive: 'Quiet hours are active now',
      quietInactive: 'Quiet hours are not active now',
      quietAllDay: 'same from/to time = quiet all day',
      language: 'Language', contrast: 'High contrast',
      font: 'Font size', fontNormal: 'Normal', fontLarge: 'Large',
      fontXlarge: 'Extra large', discreet: 'Discreet mode (less glow)',
      quiet: 'Quiet hours', quietFrom: 'From', quietTo: 'To',
      quietNote: 'Quiet hours only affect the app itself: no indicator dots, no pulse animations, the match card does not open automatically. Push notifications do not exist yet – messages still arrive and are there when you open the app; Flivanto makes no sound or vibration.',
      install: 'Install app',
      installReady: 'Installation is available on this device.',
      installed: 'Flivanto is already running as an installed app.',
      installNo: 'No install offer from the browser. Android: APK above. iOS: Safari → Share → Add to Home Screen.',
      installNoIos: 'No install offer from the browser. iOS: Safari → Share → Add to Home Screen.',
      interestsCount: '{n}/10 selected',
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
    var inside = ae && box.contains(ae);
    var key = inside
      ? (ae.getAttribute('aria-label') || ae.textContent || '') : '';
    /*153/KI33: Sprachwechsel aendert Beschriftungen (Kontrast/
      Preset) - gleicher Platz in der Reihenfolge als Rueckfall,
      sonst Fokus weg auf body. Summary zaehlt mit. */
    var idx = -1;
    if (inside) {
      var before = box.querySelectorAll(
        'summary,button,input,select');
      for (var j = 0; j < before.length; j++)
        if (before[j] === ae) { idx = j; break; }
    }
    build();
    if (key || idx > -1) {
      var els = box.querySelectorAll('summary,button,input,select');
      var done = false;
      for (var i = 0; i < els.length; i++) {
        if (key && (els[i].getAttribute('aria-label') ||
            els[i].textContent) === key) {
          els[i].focus({ preventScroll: true }); done = true; break;
        }
      }
      if (!done && idx > -1 && els[idx])
        els[idx].focus({ preventScroll: true });
    }
  }
  function renderSettings() {
    document.querySelectorAll('[data-flv-settings]').forEach(function (box) {
     /*153/KI33: Ordner-Zustand ueber Neuaufbau retten - vorher
       schloss sich Benachrichtigungen beim Ruhezeit-Umschalten
       sofort selbst (Zeitfelder unerreichbar) und Anzeige
       sprang immer wieder auf. Erststart: Anzeige offen. */
     var oldF153 = box.querySelectorAll('details.flv-folder');
     var anzOpen153 = oldF153.length ? !!oldF153[0].open : true;
     var benOpen153 = oldF153.length > 1 ? !!oldF153[1].open : false;
     keepFocus(box, function () {
      box.replaceChildren();
      box.className = 'flv-set';
      /*151 Drawer Unterordner: Anzeige (Design/Sprache/Preset/
        Kontrast/Dezent/Schrift) + Benachrichtigungen (Ruhezeit)*/
      var anz151=document.createElement('details');
      anz151.className='flv-folder';anz151.open=anzOpen153;
      var anzSum=document.createElement('summary');
      anzSum.textContent=t('folderDisplay');
      anz151.appendChild(anzSum);
      var ben151=document.createElement('details');
      ben151.className='flv-folder';ben151.open=benOpen153;
      var benSum=document.createElement('summary');
      benSum.textContent=t('folderNotify');
      ben151.appendChild(benSum);
      box.appendChild(anz151);box.appendChild(ben151);
      var lr = el('label');
      lr.appendChild(el('span', null, t('language')));
      lr.appendChild(langSwitch()); anz151.appendChild(lr);
      anz151.appendChild(checkRow('contrast', 'contrast'));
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
      fr.appendChild(sel); anz151.appendChild(fr);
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
      pr.appendChild(pgrp); anz151.appendChild(pr);
      anz151.appendChild(el('p', 'flv-note', t('presetNote')));
      anz151.appendChild(checkRow('discreet', 'discreet'));
      ben151.appendChild(checkRow('quiet', 'quietOn'));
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
            } else {
              /*153/KI33: leer/ungueltig ehrlich auf gespeicherten
                Wert zurueck statt leerer Anzeige bei alter Zeit. */
              inp.value = prefs[pair[0]];
            }
          };
          r.appendChild(inp); ben151.appendChild(r);
        });
      if (prefs.quietOn) {
        var qst153 = el('p', 'flv-note',
          (quietNow() ? t('quietActive') : t('quietInactive')) +
          ' (' + prefs.quietFrom + '–' + prefs.quietTo +
          (prefs.quietFrom === prefs.quietTo
            ? ', ' + t('quietAllDay') : '') + ').');
        qst153.setAttribute('role', 'status');
        ben151.appendChild(qst153);
      }
      ben151.appendChild(el('p', 'flv-note', t('quietNote')));
      var ib = el('button', 'ghost', t('install'));
      ib.type = 'button'; ib.setAttribute('data-flv-install', '');
      ib.onclick = function () { install(); };
      anz151.appendChild(ib);
      var is = el('p', 'flv-note');
      is.setAttribute('data-flv-install-status', '');
      is.setAttribute('role', 'status');
      anz151.appendChild(is);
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
    var ios153 = /iPhone|iPad|iPod/i.test(navigator.userAgent || '') ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    document.querySelectorAll('[data-flv-install-status]')
      .forEach(function (s) {
        s.textContent = standalone() ? t('installed')
          : installPrompt ? t('installReady')
          : t(ios153 ? 'installNoIos' : 'installNo'); /*153/KI36 APK auf iOS versteckt*/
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
    /*153/12284: Titel/Text/Icon begrenzen, URL nur http(s)
      (javascript:/data: nie anzeigen/teilen/kopieren).*/
    opts = { icon: [...String(opts.icon || '💘')].slice(0, 2).join(''),
      title: [...String(opts.title || 'Flivanto')].slice(0, 80).join(''),
      text: [...String(opts.text || '')].slice(0, 500).join(''),
      url: '' };
    try { var u153 = new URL(String(arguments[0] && arguments[0].url || ''),
        window.location.origin);
      if (u153.protocol === 'https:' || u153.protocol === 'http:')
        opts.url = u153.href; } catch (e) {}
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
    /*149/10302 + 153/KI36 12254: Leerzeichen/Unsichtbares zaehlt
      weder als Laenge noch als Symbol ('        aA1' war 'stark'),
      Wiederholungen/Folgen/gaengige Passwoerter deckeln ehrlich.
      153/11909: Steuerzeichen nie okay (Server lehnt sie ab).*/
    var vis = v.replace(/[\s\u0000-\u001f\u007f-\u009f\u00ad\u034f\u061c\u115f\u1160\u17b4\u17b5\u180b-\u180f\u200b-\u200f\u202a-\u202e\u2060-\u206f\u2800\u3164\ufe00-\ufe0f\ufeff\uffa0\ufffc\p{M}\u{e0000}-\u{e007f}\u{e0100}-\u{e01ef}]/gu, '');
    if (/[\u0000-\u001f\u007f-\u009f]/.test(v) || !vis)
      return v.length >= 8 ? 1 : 0;
    var s = 0;
    if (vis.length >= 8) s++;
    if (vis.length >= 12) s++;
    if (vis.length >= 20) s++;
    if (/[a-z]/.test(vis) && /[A-Z]/.test(vis)) s++;
    if (/\d/.test(vis)) s++;
    if (/[^A-Za-z0-9]/.test(vis)) s++;
    s = Math.min(4, s);
    if (vis.length < 8) s = Math.min(s, 1);
    var uniq = {};
    for (var i = 0; i < vis.length; i++) uniq[vis[i]] = 1;
    var uniqN = Object.keys(uniq).length;
    if (uniqN <= 2) s = Math.min(s, 1);
    else if (uniqN <= 4) s = Math.min(s, 2);
    var low = vis.toLowerCase();
    if (/(abcd|bcde|cdef|defg|efgh|fghi|ghij|hijk|ijkl|jklm|klmn|lmno|mnop|nopq|opqr|pqrs|qrst|rstu|stuv|tuvw|uvwx|vwxy|wxyz|zyxw|yxwv|xwvu|wvut|vuts|utsr|tsrq|srqp|rqpo|qpon|ponm|onml|nmlk|mlkj|lkji|kjih|jihg|ihgf|hgfe|gfed|fedc|edcb|dcba|0123|1234|2345|3456|4567|5678|6789|9876|8765|7654|6543|5432|4321|3210|qwert|wertz|asdf|zxcv|yxcv)/.test(low))
      s = Math.min(s, 2);
    var basePw = low.replace(/[^a-z]/g, '');
    if (['password','passwort','flivanto','qwerty','letmein',
      'welcome','admin','login','iloveyou','football','monkey',
      'dragon','sunshine','princess','superman','charlie',
      'thomas','jordan','michael','shadow','master','killer',
      'hunter','soccer','hockey','geheim','schatz','liebe',
      'sommer','winter'].indexOf(basePw) > -1)
      s = Math.min(s, 1);
    return s;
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
        var cnt153 = document.getElementById('interestCount');
        if (cnt153) cnt153.textContent =
          t('interestsCount').replace('{n}', chosen.length);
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
          var cntR153 = document.getElementById('interestCount');
          if (cntR153) cntR153.textContent =
            t('interestsCount').replace('{n}', 0);
          if (meter) { meter.dataset.score = '0';
            meter.firstElementChild.style.width = '0'; }
          if (label) label.textContent = '';
        }, 0);
      });
    }
    var cntB153 = document.getElementById('interestCount');
    if (cntB153 && box) cntB153.textContent = t('interestsCount')
      .replace('{n}', box.querySelectorAll(
        '.flv-chip[aria-pressed="true"]').length);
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
    if (e.key === KEY) { prefs = load(); apply();
      /*155/KI33: anderer Tab (Sprache/Ruhezeit) - News-Aria
        sonst alt, weil nur save() flv:prefs sendete. */
      try { window.dispatchEvent(new CustomEvent('flv:prefs',
        { detail: Object.assign({}, prefs) })); } catch (err) {} }
  });
  /*147/KI9: Ruhezeit-Grenze minutengenau schalten (vorher bis
     60 s zu spaet/frueh), ohne Dauer-Polling. */
  (function quietTick() {
    var q = quietNow() ? 'on' : 'off';
    if (document.documentElement.dataset.flvQuiet !== q) {
      document.documentElement.dataset.flvQuiet = q;
      /*153/KI33: Statuszeile im Drawer an der Grenze frisch
        (Ordner-Zustand/Fokus bleiben durch renderSettings). */
      renderSettings();
      /*155/KI33: an Ruhezeit-Grenze auch News-Punkt/Aria
        frisch (syncNewsDot hoert auf flv:prefs). */
      try { window.dispatchEvent(new CustomEvent('flv:prefs',
        { detail: Object.assign({}, prefs) })); } catch (e) {}
    }
    var now = new Date();
    setTimeout(quietTick,
      60000 - (now.getSeconds() * 1000 + now.getMilliseconds()) + 50);
  })();

  /*148/KI2 (10220) Profilbild-Lupe/Lightbox fuer Seiten ohne
    eigene Bildansicht (Profil-Hero, Profil-Dating-Karte).
    Nur eigene Flivanto-Pfade, Zoom +/-, Doppeltipp/-klick,
    Ziehen, Pinch, Rad, Tastatur, 12s-Lade-Timeout + Retry
    statt Endlos-Leer. Chat nutzt seine eigene Ansicht mit
    Zurueck-Historie (chat.js), hier kein Verlaufseintrag.
    155/KI11 (13001-13006,13010): Hauptbild statt Thumb,
    Focal-Zoom (Pinch/Rad/Doppeltipp), Tap-Guards wie Chat
    153/KI8, Retry ohne data:-Korruption, Lade-Race-Token,
    Pfeiltasten-Pan, Escape genau eine Ebene (managed =
    Profil-navPush schliesst), Fokus zum Ausloeser. */
  function zoomClampScale148(v) {
    return Math.min(4, Math.max(1, Number(v) || 1));
  }
  function zoomClampPan148(scale, x, y, w, h, vw, vh) {
    if (scale <= 1) return { x: 0, y: 0 };
    /*155: viewport-bewusst - Bild kleiner als Fenster darf
      nicht halb aus dem Bild geschoben werden. Ohne vw/vh
      altes Verhalten (Test-Hooks/Kompatibilitaet).*/
    var mx = vw ? Math.max(0, (scale * (w || 0) - vw) / 2)
      : (scale - 1) * (w || 0) / 2;
    var my = vh ? Math.max(0, (scale * (h || 0) - vh) / 2)
      : (scale - 1) * (h || 0) / 2;
    return { x: Math.min(mx, Math.max(-mx, x || 0)),
      y: Math.min(my, Math.max(-my, y || 0)) };
  }
  function zoomStripThumb155(v) {
    var hash = v.indexOf('#');
    var base = hash >= 0 ? v.slice(0, hash) : v;
    return base.replace(/([?&])thumb=1&?/g, '$1')
      .replace(/[?&]$/, '');
  }
  window.__flvZoomMath148 = { clampScale: zoomClampScale148,
    clampPan: zoomClampPan148, stripThumb: zoomStripThumb155 };
  var zoom148 = null;
  function zoomOwnSrc148(src) {
    if (typeof src !== 'string') return null;
    var v = src.trim();
    if (!v || v.length > 3000000) return null;
    /* Eigenes, schon angezeigtes Bild als data_url (Profil-
       Upload-Vorschau): nur echte Bild-Base64, kein SVG/HTML. */
    if (/^data:image\/(jpeg|png|webp|gif|avif);base64,[A-Za-z0-9+/=]+$/i
          .test(v)) return v;
    /*155/13010: wie safeImgUrl im Profil - Backslash,
      Steuerzeichen, .. (auch %2e/%2f/%5c) nie, sonst zeigt
      die Lupe ein anderes Bild als das angetippte.*/
    if (/[\s"'<>\\\u0000-\u001f\u007f]/.test(v)) return null;
    /*155: Rohpfad pruefen - URL normalisiert .. sonst weg
      und die Lupe zeigt einen anderen Pfad als angetippt.*/
    var rawBad155 = v.split(/[?#]/)[0].split('/').some(
      function (x) {
        var d = x.toLowerCase();
        return d === '.' || d === '..' ||
          d.indexOf('..;') === 0 || d.indexOf('%2e') >= 0 ||
          d.indexOf('%2f') >= 0 || d.indexOf('%5c') >= 0;
      });
    if (rawBad155) return null;
    try {
      var u = new URL(v, location.href);
      if (u.origin !== location.origin || u.username ||
          u.password) return null;
      if (!/^\/(api|media|profile)\//.test(u.pathname))
        return null;
      var bad = u.pathname.split('/').some(function (x) {
        var d = x.toLowerCase();
        return d === '.' || d === '..' ||
          d.indexOf('..;') === 0 || d.indexOf('%2e') >= 0 ||
          d.indexOf('%2f') >= 0 || d.indexOf('%5c') >= 0;
      });
      if (bad) return null;
      /*155/13001: Lupe = Hauptbild, nie 96px-Thumb (Matsch
        bei Zoom); v=/flvbust= (Version) bleibt erhalten.*/
      return zoomStripThumb155(u.pathname + u.search);
    } catch (e) {}
    return null; /* extern/data:/javascript: nie in der Lupe */
  }
  window.__flvZoomOwnSrc155 = zoomOwnSrc148;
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
      '<img class="flv-zoom-img148" alt="" draggable="false" decoding="async" fetchpriority="high">' + /*153/12335 Lupe = Nutzeraktion, sofort*/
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
      btnIn: ov.querySelector('[data-z="in"]'),
      btnOut: ov.querySelector('[data-z="out"]'),
      scale: 1, x: 0, y: 0, src: '', timer: null, loadSeq: 0,
      pointers: {}, pinchDist: 0, pinchScale: 1, lastTap: 0,
      downAt: 0, downX: 0, downY: 0, returnFocus: null,
      moved155: false, touchZoomAt155: 0, onClose: null,
      pinchCx: 0, pinchCy: 0, pinchX: 0, pinchY: 0 };
    function apply() {
      z.scale = zoomClampScale148(z.scale);
      var p = zoomClampPan148(z.scale, z.x, z.y,
        z.img.clientWidth, z.img.clientHeight,
        ov.clientWidth, ov.clientHeight);
      z.x = p.x; z.y = p.y;
      z.img.style.transform = 'translate(' + z.x + 'px,' + z.y +
        'px) scale(' + z.scale + ')';
      z.img.classList.toggle('zoomed148', z.scale > 1);
      z.pct.textContent = Math.round(z.scale * 100) + ' %';
      z.btnOut.disabled = z.scale <= 1;
      z.btnIn.disabled = z.scale >= 4;
    }
    function setScale(v) {
      z.scale = zoomClampScale148(v);
      if (z.scale <= 1) { z.x = 0; z.y = 0; }
      apply();
    }
    /*155/13003: Focal-Zoom - Punkt unter Finger/Cursor
      bleibt stehen statt Sprung zur Bildmitte. cx/cy =
      Abstand zur unverschobenen Bildmitte in px.*/
    function setScaleAt(v, cx, cy) {
      var old = z.scale;
      var next = zoomClampScale148(v);
      if (next <= 1) { z.scale = 1; z.x = 0; z.y = 0; }
      else {
        z.x = cx - (cx - z.x) * (next / old);
        z.y = cy - (cy - z.y) * (next / old);
        z.scale = next;
      }
      apply();
    }
    function focal155(clientX, clientY) {
      var r = z.img.getBoundingClientRect();
      return { cx: clientX - (r.left + r.width / 2 - z.x),
        cy: clientY - (r.top + r.height / 2 - z.y) };
    }
    z.apply = apply; z.setScale = setScale;
    function status(text, retry) {
      z.status.textContent = text || '';
      z.status.hidden = !text;
      z.retry.hidden = !retry;
    }
    z.load = function (src) {
      clearTimeout(z.timer);
      var seq = ++z.loadSeq; /*155/13004 Race-Token*/
      z.src = src;
      z.img.classList.add('loading148');
      status('Bild lädt …', false);
      z.img.onload = function () {
        if (ov.hidden || seq !== z.loadSeq) return;
        clearTimeout(z.timer);
        z.img.classList.remove('loading148');
        status('', false); apply();
      };
      z.img.onerror = function () {
        if (ov.hidden || seq !== z.loadSeq) return;
        clearTimeout(z.timer);
        z.img.classList.remove('loading148');
        status('Bild konnte nicht geladen werden. ' +
          'Bitte Verbindung prüfen.', true);
      };
      z.timer = setTimeout(function () {
        if (ov.hidden || seq !== z.loadSeq ||
            !z.img.classList.contains('loading148')) return;
        z.img.classList.remove('loading148');
        status('Bild lädt zu lange. Bitte erneut versuchen.', true);
      }, 12000);
      /*155: gleiches data:-Bild erneut = src erst leeren,
        sonst feuert kein load/error und es bleibt leer.*/
      if (z.img.getAttribute('src') === src)
        z.img.removeAttribute('src');
      z.img.src = src;
      if (z.img.complete && z.img.getAttribute('src')) {
        /*155: Cache-404 sofort ehrlich statt 12 s Warten.*/
        if (z.img.naturalWidth > 0) z.img.onload();
        else z.img.onerror();
      }
    };
    z.close = function (silent) {
      if (ov.hidden) return;
      clearTimeout(z.timer);
      z.loadSeq++;
      ov.hidden = true;
      z.img.removeAttribute('src');
      z.img.style.transform = '';
      z.scale = 1; z.x = 0; z.y = 0; z.pointers = {};
      z.moved155 = false; z.lastTap = 0;
      status('', false);
      var cb = z.onClose; z.onClose = null;
      if (z.returnFocus && z.returnFocus.isConnected &&
          z.returnFocus.focus)
        z.returnFocus.focus({ preventScroll: true });
      z.returnFocus = null;
      if (!silent && cb) cb();
    };
    z.closeBtn.addEventListener('click', function () {
      z.close();
    });
    ov.addEventListener('click', function (ev) {
      if (ev.target === ov) z.close();
    });
    z.retry.addEventListener('click', function () {
      if (!z.src) return;
      /*155/13004: data: nie mit ?r= korrumpieren; eigene
        Pfade mit flvretry= (Server kennt das, nie immutable
        wie beim alten r= mit v=-Version).*/
      if (z.src.indexOf('data:') === 0) { z.load(z.src); return; }
      var base = z.src.replace(/([?&])(flvretry|r)=\d+&?/g, '$1')
        .replace(/[?&]$/, '');
      z.load(base + (base.indexOf('?') === -1 ? '?' : '&') +
        'flvretry=' + Date.now());
    });
    z.btnIn.addEventListener('click',
      function () { setScale(z.scale + 0.5); });
    z.btnOut.addEventListener('click',
      function () { setScale(z.scale - 0.5); });
    ov.querySelector('[data-z="reset"]').addEventListener('click',
      function () { setScale(1); });
    z.img.addEventListener('dblclick', function (ev) {
      /*155/13002: Touch-Doppeltipp zoomte schon, dblclick
        danach toggelte zurueck auf 100 % (wie Chat 153).*/
      if (Date.now() - z.touchZoomAt155 < 600) return;
      ev.preventDefault();
      var f = focal155(ev.clientX, ev.clientY);
      setScaleAt(z.scale > 1 ? 1 : 2, f.cx, f.cy);
    });
    z.img.addEventListener('wheel', function (ev) {
      ev.preventDefault();
      var d = ev.deltaY * (ev.deltaMode === 1 ? 33
        : ev.deltaMode === 2 ? 400 : 1);
      var f = focal155(ev.clientX, ev.clientY);
      setScaleAt(z.scale * Math.exp(-d * 0.0015), f.cx, f.cy);
    }, { passive: false });
    z.img.addEventListener('pointerdown', function (ev) {
      if (Object.keys(z.pointers).length >= 2) return;
      z.pointers[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
      z.downAt = Date.now(); z.downX = ev.clientX;
      z.downY = ev.clientY;
      z.moved155 = Object.keys(z.pointers).length > 1;
      if (z.moved155) z.lastTap = 0;
      var ids = Object.keys(z.pointers);
      if (ids.length === 2) {
        var a = z.pointers[ids[0]], b = z.pointers[ids[1]];
        z.pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
        z.pinchScale = z.scale;
        var f = focal155((a.x + b.x) / 2, (a.y + b.y) / 2);
        z.pinchCx = f.cx; z.pinchCy = f.cy;
        z.pinchX = z.x; z.pinchY = z.y;
      }
      z.img.classList.add('dragging148');
      try { z.img.setPointerCapture(ev.pointerId); } catch (e) {}
    });
    z.img.addEventListener('pointermove', function (ev) {
      var prev = z.pointers[ev.pointerId];
      if (!prev) return;
      var dx = ev.clientX - prev.x, dy = ev.clientY - prev.y;
      z.pointers[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
      if (Math.hypot(ev.clientX - z.downX,
          ev.clientY - z.downY) >= 12) z.moved155 = true;
      var ids = Object.keys(z.pointers);
      if (ids.length === 2 && z.pinchDist > 0) {
        var a = z.pointers[ids[0]], b = z.pointers[ids[1]];
        var next = zoomClampScale148(z.pinchScale *
          (Math.hypot(a.x - b.x, a.y - b.y) / z.pinchDist));
        /*155: Pinch-Mitte folgt den Fingern (Pan+Zoom).*/
        var f = focal155((a.x + b.x) / 2, (a.y + b.y) / 2);
        if (next <= 1) { z.scale = 1; z.x = 0; z.y = 0; }
        else {
          z.x = f.cx - (z.pinchCx - z.pinchX) *
            (next / z.pinchScale);
          z.y = f.cy - (z.pinchCy - z.pinchY) *
            (next / z.pinchScale);
          z.scale = next;
        }
        apply();
      } else if (ids.length === 1 && z.scale > 1) {
        z.x += dx; z.y += dy; apply();
      }
    });
    function pointerEnd(ev) {
      if (!z.pointers[ev.pointerId]) return;
      var wasSingle = Object.keys(z.pointers).length === 1;
      delete z.pointers[ev.pointerId];
      if (!Object.keys(z.pointers).length)
        z.img.classList.remove('dragging148');
      else {
        /*155: Pinch->1 Finger ist nie ein Tipp.*/
        z.moved155 = true; z.lastTap = 0; z.pinchDist = 0;
        var rest = z.pointers[Object.keys(z.pointers)[0]];
        z.downX = rest.x; z.downY = rest.y;
        z.downAt = Date.now();
      }
      if (wasSingle && !z.moved155 &&
          ev.type === 'pointerup' &&
          ev.pointerType === 'touch' &&
          Date.now() - z.downAt < 300 &&
          Math.hypot(ev.clientX - z.downX,
            ev.clientY - z.downY) < 12) {
        var now = Date.now();
        if (now - z.lastTap < 350) {
          z.lastTap = 0; z.touchZoomAt155 = now;
          var f = focal155(ev.clientX, ev.clientY);
          setScaleAt(z.scale > 1 ? 1 : 2, f.cx, f.cy);
        } else z.lastTap = now;
      }
    }
    z.img.addEventListener('pointerup', pointerEnd);
    z.img.addEventListener('pointercancel', pointerEnd);
    window.addEventListener('resize', function () {
      if (!ov.hidden) apply(); /*155: Drehen/Resize klemmt Pan*/
    });
    document.addEventListener('keydown', function (ev) {
      if (ov.hidden) return;
      /*155/13005: Browser-Shortcuts (Ctrl/Meta/Alt) nie
        kapern; Escape managed = Profil-Zurueck-Ebene
        schliesst genau die Lupe, hier nicht doppelt.*/
      if (ev.key === 'Escape') {
        if (z.onClose) return;
        ev.preventDefault(); ev.stopImmediatePropagation();
        z.close();
      } else if (ev.ctrlKey || ev.metaKey || ev.altKey) {
        return;
      } else if (ev.key === '+' || ev.key === '=') {
        ev.preventDefault(); setScale(z.scale + 0.5);
      } else if (ev.key === '-') {
        ev.preventDefault(); setScale(z.scale - 0.5);
      } else if (ev.key === '0') {
        ev.preventDefault(); setScale(1);
      } else if (ev.key.indexOf('Arrow') === 0 && z.scale > 1) {
        ev.preventDefault();
        var step = ev.shiftKey ? 120 : 48;
        if (ev.key === 'ArrowLeft') z.x += step;
        if (ev.key === 'ArrowRight') z.x -= step;
        if (ev.key === 'ArrowUp') z.y += step;
        if (ev.key === 'ArrowDown') z.y -= step;
        apply();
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
  /*155: trigger = Ausloeser (Touch fokussiert Knopf oft
    nicht, Fokus ging sonst an body verloren); onClose =
    Aufrufer verwaltet Zurueck-Ebene (Profil navPush).*/
  window.flvZoom148 = function (src, alt, trigger, onClose) {
    var own = zoomOwnSrc148(src);
    if (!own || !document.body) return false;
    var z = zoomBuild148();
    z.returnFocus = (trigger && trigger.isConnected) ? trigger
      : (document.activeElement &&
         document.activeElement !== document.body
         ? document.activeElement : null);
    z.onClose = typeof onClose === 'function' ? onClose : null;
    z.img.alt = alt || 'Bild';
    z.scale = 1; z.x = 0; z.y = 0; z.pointers = {};
    z.moved155 = false; z.lastTap = 0;
    z.ov.hidden = false;
    z.apply();
    z.load(own);
    z.closeBtn.focus();
    return true;
  };
  window.flvZoomClose148 = function (silent) {
    if (zoom148) zoom148.close(!!silent);
  };
  document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest &&
      ev.target.closest('[data-flv-zoom148]');
    if (!b) return;
    ev.preventDefault(); ev.stopPropagation();
    window.flvZoom148(b.getAttribute('data-flv-zoom148'),
      b.getAttribute('data-flv-zoom-alt148') || 'Bild', b);
  }, true);

  function start() {
    apply(); scanImgs();
    /*155/KI33: Start-apply ueberschrieb News-Aria (neu) und
      Fehlerzahl-Aria - Listener einmal frisch synchronisieren. */
    try { window.dispatchEvent(new CustomEvent('flv:prefs',
      { detail: Object.assign({}, prefs) })); } catch (e) {}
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

/*152 Ideen echt: VibeCheck, ThemenRaeume, ZweiteChance,
  Co-opWuerfel, AudioKette, MomentCapsule, Pause, CoinDrops,
  GiftBundles, OfflineEntwurf, BugSnapshot. Lokal ehrlich,
  keine Fake-Coins/Nutzer; Coin/Gift nur Wallet/Live echt. */
(function ideen152() {
  'use strict';
  var KEY = 'flv:ideen152';
  /*153/KI41: kaputter/nicht-Objekt-Speicher (String/Array/null)
    warf in strict mode oder verlor Daten still; save meldete
    nie Erfolg. Jetzt Guard + Readback, ehrlich true/false.
    153/KI43: patch() laedt frisch (kein Ueberschreiben). */
  function load() { try { var o = JSON.parse(localStorage.getItem(KEY) || '{}');
    return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } }
  function save(o) { try { var t = JSON.stringify(o);
    localStorage.setItem(KEY, t);
    return localStorage.getItem(KEY) === t; } catch (e) { return false; } }
  function patch(fn) { var o = load(); fn(o); return save(o) ? o : null; }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function mount() {
    var hub = document.getElementById('homeHub');
    if (!hub || document.getElementById('ideen152')) return;
    var box = el('section', 'ideen152'); box.id = 'ideen152';
    box.setAttribute('aria-label', 'Ideen');
    box.appendChild(el('h2', 'ideen152-h', '✨ Ideen'));
    var grid = el('div', 'ideen152-grid');
    var panel = el('div', 'ideen152-panel'); panel.hidden = true;
    function show(title, build) {
      panel.hidden = false; panel.replaceChildren(el('h3', null, title));
      build(panel);
    }
    function btn(label, fn) {
      var b = el('button', 'ideen152-btn', label); b.type = 'button';
      b.addEventListener('click', fn); grid.appendChild(b); return b;
    }
    function go(src) { if (typeof window.go === 'function') window.go(src); else location.href = src; }
    function note(p, t) { p.appendChild(el('p', 'ideen152-note', t)); }
    function act(p, label, fn) {
      var b = el('button', 'ideen152-act', label); b.type = 'button';
      b.addEventListener('click', fn); p.appendChild(b); return b;
    }
    btn('🌡️ VibeCheck', function () { show('VibeCheck', function (p) {
      /*153/KI41: nur auf diesem Geraet, nichts wird gesendet/
        veroeffentlicht. Erfolg nur nach Readback, eine Status-
        zeile statt Notiz-Spam, mit Datum, loeschbar. */
      var st = el('p', 'ideen152-note'); p.appendChild(st);
      function render() { var o = load();
        st.textContent = o.vibe ? 'Letzter Vibe: ' + o.vibe +
          (o.vibeAt ? ' · ' + new Date(o.vibeAt).toLocaleString('de-DE') : '') +
          ' (nur auf diesem Gerät)' : 'Noch kein Vibe gewählt (nur auf diesem Gerät).'; }
      ['😄 Gut', '😐 Okay', '😔 Schwer', '🔥 Energie'].forEach(function (m) {
        act(p, m, function () { var o = load(); o.vibe = m; o.vibeAt = Date.now();
          if (save(o)) render(); else st.textContent = '⚠️ Speichern auf diesem Gerät fehlgeschlagen – nichts gespeichert.'; });
      });
      act(p, 'Vibe löschen', function () { var o = load();
        delete o.vibe; delete o.vibeAt;
        if (save(o)) render(); else st.textContent = '⚠️ Löschen fehlgeschlagen.'; });
      render();
    }); });
    btn('💬 ThemenRäume', function () { show('ThemenRäume', function (p) {
      /*153/KI42 12311: Thema wird echt an Chat uebergeben
        (?topic=, Banner + Gruppenname vorbefuellt, s. unten),
        vorher wurde o.topic nie gelesen. */
      var o0 = load(); if (o0.topic) note(p, 'Zuletzt: ' + o0.topic);
      ['🎵 Musik', '🎮 Gaming', '❤️ Dating-Tipps', '🌙 Nachtchat'].forEach(function (t) {
        act(p, t, function () { var o = load(); o.topic = t; save(o);
          go('chat/index.html?topic=' + encodeURIComponent(t)); });
      });
      note(p, 'Thema wählen: im Chat ist der Gruppenname schon eingetragen, mit + erstellen oder einer Gruppe beitreten.');
    }); });
    btn('↩️ Zweite Chance', function () { show('Zweite Chance', function (p) {
      /*153/KI41 ehrlich wie Server (dating/swipe/undo): nur die
        letzte Entscheidung, nicht nach Nachricht/Voice/Anruf
        im Match, Super-Like wird nicht erstattet. Knopf im
        Dating ist aus, wenn nichts zurueckgeht. */
      note(p, 'Im Dating geht nur deine letzte Entscheidung mit ↩️ zurück – und nur, solange ihr im Match noch keine Nachricht/Voice/Anruf hattet. Ein Super-Like wird nicht erstattet.');
      note(p, 'Dating siehst du nur mit eigenem Dating-Profil.');
      act(p, 'Zum Dating', function () { go('chat/index.html?view=dating'); });
    }); });
    btn('🎲 Co-op Würfel', function () { show('Co-op Würfel', function (p) {
      /*153/KI42 12312: frisch laden je Wurf (kein Ueberschreiben
        anderer Ideen), kaputter Stand saniert, Zielstand + Siege
        sichtbar statt still auf 0, Reset echt. Nur lokal, kein
        Fake-Mitspieler, keine Coins. */
      function sane(o) { o.coop = Math.max(0, Math.min(29, Math.floor(+o.coop) || 0));
        o.coopWins = Math.max(0, Math.floor(+o.coopWins) || 0); return o; }
      var o = sane(load());
      var st = el('p', 'ideen152-note', 'Gemeinsam Ziel 30 · Stand: ' + o.coop + ' · geschafft: ' + o.coopWins + '×');
      st.setAttribute('aria-live', 'polite'); p.appendChild(st);
      act(p, 'Würfeln', function () {
        var a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 6);
        var cur = sane(load()); cur.coop += a + b;
        if (cur.coop >= 30) { cur.coopWins++; st.textContent = '🎉 Ziel erreicht: ' + cur.coop + '/30 · geschafft: ' + cur.coopWins + '× · neuer Lauf ab 0'; cur.coop = 0; }
        else st.textContent = '🎲 ' + a + ' + ' + b + ' · Stand: ' + cur.coop + '/30 · geschafft: ' + cur.coopWins + '×';
        save(cur);
      });
      act(p, 'Zurücksetzen', function () { var cur = load(); cur.coop = 0; save(cur);
        st.textContent = 'Gemeinsam Ziel 30 · Stand: 0 · geschafft: ' + sane(cur).coopWins + '×'; });
    }); });
    btn('🎙️ AudioKette', function () { show('AudioKette', function (p) {
      /*153/KI42 12313: Satzanfang lokal merken + Intent an Chat
        (Banner dort), Kette laeuft ueber echte Sprachnachrichten,
        kein Fake-Audio/-Mitspieler. */
      note(p, 'Einer startet eine Sprachnachricht, der nächste führt sie weiter.');
      var o = load(); var ta = el('textarea', 'ideen152-ta');
      ta.maxLength = 200; ta.placeholder = 'Satzanfang für die Kette …';
      ta.value = typeof o.audioChain === 'string' ? o.audioChain : ''; p.appendChild(ta);
      act(p, 'Im Chat starten', function () { var cur = load();
        cur.audioChain = ta.value.trim().slice(0, 200); save(cur);
        go('chat/index.html?intent=audiokette'); });
    }); });
    btn('🕰️ MomentCapsule', function () { show('MomentCapsule', function (p) {
      /*153/KI42 12314: kaputte Kapsel (open=NaN) zeigte Text
        sofort - jetzt validiert; verschlossene nie still
        ueberschreiben (2-Schritt), geoeffnete loeschbar,
        Datum+Uhrzeit, Leer-Feedback. Nur lokal. */
      var o = load(), cap = o.capsule;
      var valid = cap && typeof cap.text === 'string' && cap.text &&
        isFinite(+cap.open) && +cap.open > 0;
      var locked = valid && Date.now() < +cap.open;
      if (locked) note(p, '🔒 Kapsel öffnet am ' + new Date(+cap.open).toLocaleString('de-DE'));
      else if (valid) { note(p, '💌 ' + cap.text);
        act(p, 'Kapsel löschen', function () { var cur = load(); delete cur.capsule; save(cur);
          note(p, 'Gelöscht. Neue Kapsel unten möglich.'); }); }
      else if (cap) note(p, 'Alte Kapsel war beschädigt und wurde verworfen.');
      var ta = el('textarea', 'ideen152-ta'); ta.maxLength = 500;
      ta.placeholder = 'Moment für später …'; p.appendChild(ta);
      var arm = false;
      var b = act(p, locked ? 'Verschlossene Kapsel ersetzen' : 'In 7 Tagen öffnen', function () {
        if (!ta.value.trim()) { note(p, 'Bitte erst einen Moment schreiben.'); return; }
        if (locked && !arm) { arm = true; b.textContent = 'Wirklich ersetzen? Nochmal tippen'; return; }
        var cur = load();
        cur.capsule = { text: ta.value.trim().slice(0, 500), open: Date.now() + 7 * 864e5 };
        save(cur); ta.value = ''; arm = false;
        note(p, '🔒 Gespeichert, öffnet am ' + new Date(cur.capsule.open).toLocaleString('de-DE'));
      });
    }); });
    /*153 KI43 12321-12322 PauseModus: ehrlich nur lokal,
      Countdown/Abbruch/Verlaengern, Ablauf raeumt auf,
      blockiert nie Chat/Live/Spiel/Anruf, kein Server-Fake. */
    var pauseBtn = btn('⏸️ Pause', function () { show('PauseModus', function (p) {
      var st = el('p', 'ideen152-note ideen153-status');
      st.setAttribute('aria-live', 'polite'); p.appendChild(st);
      function left() { var u = +load().pauseUntil || 0; return u - Date.now(); }
      function render() {
        var ms = left();
        if (ms <= 0) {
          if (load().pauseUntil) patch(function (o) { delete o.pauseUntil; });
          st.textContent = 'Keine Pause aktiv.';
          pauseBtn.textContent = '⏸️ Pause'; return false;
        }
        var sec = Math.ceil(ms / 1000);
        st.textContent = '⏸️ Pause noch ' + Math.floor(sec / 60) + ':' +
          String(sec % 60).padStart(2, '0') + ' Min (bis ' +
          new Date(Date.now() + ms).toLocaleTimeString('de-DE') + ')';
        pauseBtn.textContent = '⏸️ Pause aktiv';
        return true;
      }
      [5, 15, 60].forEach(function (min) {
        act(p, min + ' Min', function () {
          patch(function (o) { o.pauseUntil = Date.now() + min * 6e4; });
          render();
        });
      });
      act(p, '+15 Min', function () {
        patch(function (o) {
          o.pauseUntil = Math.max(Date.now(), +o.pauseUntil || 0) + 15 * 6e4;
        }); render();
      });
      act(p, 'Pause beenden', function () {
        patch(function (o) { delete o.pauseUntil; }); render();
      });
      note(p, 'Nur auf diesem Gerät gespeichert. Nachrichten kommen weiter an – die Pause blockiert nichts auf dem Server und unterbricht kein Live, Spiel oder Gespräch.');
      render();
      var iv = setInterval(function () {
        if (!document.contains(st) || !render()) clearInterval(iv);
      }, 1000);
    }); });
    if ((+load().pauseUntil || 0) > Date.now())
      pauseBtn.textContent = '⏸️ Pause aktiv';
    /*153/KI27 12161-12163 ehrlich: Keine Gratis-CoinDrops,
      keine GiftBundles (Geschenke nur einzeln, Server lehnt
      count/quantity/amount != 1 ab), Schatztruhe nur als
      Host-finanziertes Backend ohne Knopf in der App. */
    btn('🪙 CoinDrops', function () { show('CoinDrops', function (p) {
      note(p, 'Gratis-CoinDrops vom System gibt es nicht – keine Fake-Coins. Eine Schatztruhe kann nur der Host aus eigenen Coins füllen (Backend vorhanden, in der App noch kein Knopf dafür). Echtgeld aus.');
      act(p, 'Zu Live', function () { go('live/index.html#live'); });
    }); });
    btn('🎁 GiftBundles', function () { show('GiftBundles', function (p) {
      note(p, 'Gift-Bundles gibt es nicht: Geschenke im Live gehen nur einzeln an den Host, jedes einzeln bestätigt und abgebucht. Echtgeld aus, nur Coins, Wallet bis 0.');
      act(p, 'Zu Live', function () { go('live/index.html#live'); });
    }); });
    /*153 KI43 12323-12324 OfflineEntwurf: frisch laden vor
      jedem Speichern (kein Ueberschreiben anderer Daten),
      Zeitstempel/Zaehler/Online-Status/Kopieren/Loeschen. */
    btn('📝 OfflineEntwurf', function () { show('OfflineEntwurf', function (p) {
      var ta = el('textarea', 'ideen152-ta');
      ta.maxLength = 2000; ta.value = load().draft || '';
      ta.placeholder = 'Entwurf wird automatisch gespeichert …';
      ta.setAttribute('aria-label', 'Offline-Entwurf');
      p.appendChild(ta);
      var st = el('p', 'ideen152-note ideen153-status');
      st.setAttribute('aria-live', 'polite'); p.appendChild(st);
      function status(msg) {
        var o = load();
        st.textContent = (navigator.onLine ? '🟢 Online' : '🔴 Offline') +
          ' · ' + ta.value.length + '/2000 Zeichen' +
          (o.draftAt ? ' · gespeichert ' +
            new Date(o.draftAt).toLocaleTimeString('de-DE') : '') +
          (msg ? ' · ' + msg : '');
      }
      ta.addEventListener('input', function () {
        var ok = patch(function (o) {
          if (ta.value) { o.draft = ta.value.slice(0, 2000); o.draftAt = Date.now(); }
          else { delete o.draft; delete o.draftAt; }
        });
        status(ok ? 'automatisch gespeichert' : '⚠️ Speichern fehlgeschlagen (Speicher voll?)');
      });
      function onNet() {
        if (!document.contains(st)) {
          removeEventListener('online', onNet);
          removeEventListener('offline', onNet); return;
        } status();
      }
      addEventListener('online', onNet); addEventListener('offline', onNet);
      act(p, 'Kopieren', function () {
        if (!ta.value) { status('nichts zu kopieren'); return; }
        function fallback() {
          ta.focus(); ta.select();
          var ok = false;
          try { ok = document.execCommand('copy'); } catch (e) {}
          status(ok ? 'kopiert' : 'Kopieren nicht möglich – Text markiert');
        }
        if (navigator.clipboard && navigator.clipboard.writeText)
          navigator.clipboard.writeText(ta.value)
            .then(function () { status('kopiert'); }, fallback);
        else fallback();
      });
      var clearBtn = act(p, 'Entwurf löschen', function () {
        if (clearBtn.dataset.arm !== '1') {
          clearBtn.dataset.arm = '1';
          clearBtn.textContent = 'Wirklich löschen?';
          setTimeout(function () {
            clearBtn.dataset.arm = ''; clearBtn.textContent = 'Entwurf löschen';
          }, 4000); return;
        }
        ta.value = '';
        patch(function (o) { delete o.draft; delete o.draftAt; });
        clearBtn.dataset.arm = ''; clearBtn.textContent = 'Entwurf löschen';
        status('gelöscht');
      });
      note(p, 'Nur auf diesem Gerät, auch offline. Wird nicht gesendet und nicht mit anderen Geräten abgeglichen.');
      status();
    }); });
    /*153 KI43 12325-12326 BugSnapshot: Vorschau vor Download,
      Beschreibung durch fehler.js-Bereinigung, nur Zaehler aus
      der Fehlerdatei, kein Query/Token/localStorage/Passwort. */
    btn('🐞 BugSnapshot', function () { show('BugSnapshot', function (p) {
      note(p, 'Vorschau prüfen, dann herunterladen oder kopieren. Nichts wird automatisch gesendet.');
      var ta = el('textarea', 'ideen152-ta');
      ta.maxLength = 500;
      ta.placeholder = 'Was ist passiert? (freiwillig, keine Passwörter/Nachrichten)';
      ta.setAttribute('aria-label', 'Fehlerbeschreibung');
      p.appendChild(ta);
      var pre = el('pre', 'ideen153-pre'); p.appendChild(pre);
      var st = el('p', 'ideen152-note ideen153-status');
      st.setAttribute('aria-live', 'polite'); p.appendChild(st);
      function snapshot() {
        var desc = ta.value.trim().slice(0, 500);
        if (desc && typeof window.flvCleanError === 'function')
          desc = String(window.flvCleanError(desc) || '').slice(0, 500);
        var summary = null;
        try {
          if (typeof window.flvErrorSummary === 'function')
            summary = window.flvErrorSummary();
        } catch (e) {}
        return {
          app: 'Flivanto',
          version: (typeof VERSION !== 'undefined' && VERSION) ||
            '2027.01.02-151',
          time: new Date().toISOString(),
          online: !!navigator.onLine,
          /*153/KI29: kein roher User-Agent/Pfad (Geraetename/
            Namens-Segment), dafuer echte scrubbt Fehlerliste. */
          errors: (function () { try {
            return window.flvErrorExport ? window.flvErrorExport()
              : { entries: [],
                  note: 'Keine Passwörter, keine privaten Inhalte.' };
          } catch (e) { return { entries: [] }; } })(),
          viewport: innerWidth + 'x' + innerHeight,
          language: String(navigator.language || '').slice(0, 20),
          pauseActive: (+load().pauseUntil || 0) > Date.now(),
          hasOfflineDraft: !!load().draft,
          errorSummary: summary,
          description: desc || undefined
        };
      }
      function render() { pre.textContent = JSON.stringify(snapshot(), null, 2); }
      ta.addEventListener('input', render); render();
      act(p, 'Herunterladen', function () {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob(
          [JSON.stringify(snapshot(), null, 2)],
          { type: 'application/json' }));
        a.download = 'flivanto-bug-snapshot.json';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        st.textContent = 'Datei erstellt – bitte selbst an den Support schicken.';
      });
      act(p, 'Snapshot kopieren', function () {
        var text = JSON.stringify(snapshot(), null, 2);
        if (navigator.clipboard && navigator.clipboard.writeText)
          navigator.clipboard.writeText(text).then(
            function () { st.textContent = 'Snapshot kopiert.'; },
            function () { st.textContent = 'Kopieren nicht möglich – Vorschau markieren.'; });
        else st.textContent = 'Kopieren hier nicht möglich – Vorschau markieren.';
      });
      note(p, 'Enthält keine Passwörter, Nachrichten, Entwürfe, Adressen oder Anmeldedaten – nur die Angaben in der Vorschau.');
    }); });
    box.appendChild(grid); box.appendChild(panel); hub.appendChild(box);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
  /*155/KI46 13357: #homeHub gibt es nur auf der Shell - auf
    Chat/Live/Spiele/Profil/Recht pollte das Intervall sonst
    fuer immer alle 3 s. Nur Shell + max. 100 Versuche. */
  if (/^\/(index\.html)?$/.test(location.pathname)) {
    var tries152 = 0;
    var iv152 = setInterval(function () {
      mount();
      if (document.getElementById('ideen152') ||
          ++tries152 >= 100) clearInterval(iv152);
    }, 3000);
  }
})();

/*152 Ideen2 echt: TagesVibe, ProfilPrompts, MatchRadar,
  BlindCoHost, PublikumsRegie, HighlightClips, SprachReaktion,
  DateCheckliste, Kaltstart, Ehrlichkeit, GiftUndo, ReiseHeimat.
  Lokal ehrlich, keine Fake-Nutzer/Zahlen/Coins. */
(function ideen2_152() {
  'use strict';
  var KEY = 'flv:ideen152';
  /*153/12080 + KI41: kaputter/fremder Speicher (Array/String/
    Zahl) darf Panels nicht crashen; save meldet Erfolg ehrlich
    per Readback. 153/KI43: patch() laedt frisch. */
  function load() { try { var o = JSON.parse(localStorage.getItem(KEY) || '{}');
    return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } }
  function save(o) { try { var t = JSON.stringify(o);
    localStorage.setItem(KEY, t);
    return localStorage.getItem(KEY) === t; } catch (e) { return false; } }
  function patch(fn) { var o = load(); fn(o); return save(o) ? o : null; }
  function highlights153(o) { /*153/12077 Alt-Strings migrieren, deckeln*/
    var raw = Array.isArray(o.highlights) ? o.highlights : [];
    return raw.slice(-50).map(function (h) {
      if (typeof h === 'string') return { label: h.slice(0, 80) };
      if (h && typeof h === 'object') return { at: String(h.at || '').slice(0, 40),
        label: String(h.label || h.at || '').slice(0, 80), room: String(h.room || '').slice(0, 80) };
      return null;
    }).filter(Boolean);
  }
  function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }
  function mount() {
    var box = document.getElementById('ideen152');
    if (!box || document.getElementById('ideen2-152')) return;
    var grid = box.querySelector('.ideen152-grid');
    var panel = box.querySelector('.ideen152-panel');
    if (!grid || !panel) return;
    var mark = el('span'); mark.id = 'ideen2-152'; mark.hidden = true; box.appendChild(mark);
    function show(title, build) { panel.hidden = false; panel.replaceChildren(el('h3', null, title)); build(panel); }
    function note(p, t) { p.appendChild(el('p', 'ideen152-note', t)); }
    function act(p, label, fn) { var b = el('button', 'ideen152-act', label); b.type = 'button'; b.addEventListener('click', fn); p.appendChild(b); return b; }
    function btn(label, fn) { var b = el('button', 'ideen152-btn', label); b.type = 'button'; b.addEventListener('click', fn); grid.appendChild(b); }
    function go(s) { if (typeof window.go === 'function') window.go(s); else location.href = s; }
    btn('☀️ TagesVibe', function () { show('TagesVibe', function (p) {
      /*153/KI41: vorher wurde der Vibe per Datum%4 zugeteilt und
        als 'Heute:' verkauft, 'Teilen' teilte nichts. Jetzt
        waehlt der Nutzer selbst fuer heute (lokal, Geraet),
        gestern zaehlt nicht mehr, Kopieren nur mit Erfolg. */
      var vibes = ['🌅 Ruhig starten', '🔥 Voll Energie', '🎵 Musik-Tag', '🌙 Nachtmensch'];
      var day = new Date().toDateString();
      var st = el('p', 'ideen152-note'); p.appendChild(st);
      function today() { var o = load();
        return o.tagesVibeDay === day && vibes.indexOf(o.tagesVibe) >= 0 ? o.tagesVibe : null; }
      function render() { var v = today();
        st.textContent = v ? 'Dein TagesVibe heute: ' + v + ' (nur auf diesem Gerät)'
          : 'Wähle deinen TagesVibe für heute (nur auf diesem Gerät, wird nicht veröffentlicht):'; }
      vibes.forEach(function (v) { act(p, v, function () {
        var o = load(); o.tagesVibe = v; o.tagesVibeDay = day;
        if (save(o)) render(); else st.textContent = '⚠️ Speichern fehlgeschlagen – nichts gespeichert.'; }); });
      act(p, 'Text kopieren', function () { var v = today();
        if (!v) { st.textContent = 'Erst einen TagesVibe wählen, dann kopieren.'; return; }
        var t = 'Mein TagesVibe heute: ' + v;
        if (navigator.clipboard && navigator.clipboard.writeText)
          navigator.clipboard.writeText(t).then(function () {
            st.textContent = '📋 Kopiert – im Chat selbst einfügen und senden.'; },
            function () { st.textContent = '⚠️ Kopieren fehlgeschlagen: ' + t; });
        else st.textContent = 'Kopieren hier nicht möglich: ' + t; });
      act(p, 'Zum Chat', function () { go('chat/index.html'); });
      render();
    }); });
    btn('✍️ ProfilPrompts', function () { show('ProfilPrompts', function (p) {
      /*153/KI41: vorher wurde der Prompt nur lokal abgelegt und
        ins Profil gesprungen, das ihn nie liest = Antwort weg.
        Jetzt Antwort hier schreiben (lokal), kopieren und im
        Profil selbst einfuegen - ehrlich kein Auto-Transfer. */
      var prompts = ['Mein perfekter Abend ist …', 'Zwei Wahrheiten, eine Lüge:', 'Frag mich nach …'];
      var st = el('p', 'ideen152-note'); p.appendChild(st);
      var ta = el('textarea', 'ideen152-ta'); ta.maxLength = 300;
      ta.placeholder = 'Deine Antwort …'; p.appendChild(ta);
      function current() { var o = load();
        return prompts.indexOf(o.prompt) >= 0 ? o.prompt : prompts[0]; }
      function render() { var o = load(), q = current();
        st.textContent = 'Prompt: ' + q + ' · Antwort bleibt auf diesem Gerät, bis du sie selbst ins Profil kopierst.';
        ta.value = (o.promptAnswers && o.promptAnswers[q]) || ''; }
      prompts.forEach(function (q) { act(p, q, function () {
        var o = load(); o.prompt = q;
        if (save(o)) render(); else st.textContent = '⚠️ Speichern fehlgeschlagen.'; }); });
      ta.addEventListener('input', function () { var o = load();
        o.promptAnswers = o.promptAnswers && typeof o.promptAnswers === 'object' &&
          !Array.isArray(o.promptAnswers) ? o.promptAnswers : {};
        o.promptAnswers[current()] = ta.value.slice(0, 300);
        if (!save(o)) st.textContent = '⚠️ Speichern fehlgeschlagen – Antwort nicht gesichert.'; });
      act(p, 'Prompt + Antwort kopieren', function () {
        var t = current() + ' ' + ta.value.trim();
        if (!ta.value.trim()) { st.textContent = 'Erst eine Antwort schreiben, dann kopieren.'; return; }
        if (navigator.clipboard && navigator.clipboard.writeText)
          navigator.clipboard.writeText(t).then(function () {
            st.textContent = '📋 Kopiert – im Profil selbst einfügen und speichern.'; },
            function () { st.textContent = '⚠️ Kopieren fehlgeschlagen: ' + t; });
        else st.textContent = 'Kopieren hier nicht möglich: ' + t; });
      act(p, 'Zum Profil', function () { go('profile/index.html?view=profile'); });
      render();
    }); });
    btn('📡 MatchRadar', function () { show('MatchRadar', function (p) {
      /*153/KI41 ehrlich: kein eigenes Radar, keine Live-Naehe,
        keine Zahlen. Nur der Weg ins echte Dating; Naehe nur
        grob (Stadt/Entfernung) wenn im Dating eingestellt,
        Bots/TEST nie im echten Dating, eigenes Profil noetig. */
      note(p, 'Kein Live-Radar und keine Fake-Zahlen: Das öffnet das echte Dating mit echten registrierten Profilen. Bots sind 🤖 markiert und nie im echten Dating.');
      note(p, 'Nähe siehst du nur grob als Stadt/Entfernung, wenn du sie im Dating eingestellt hast – nie genaue Koordinaten. Dating geht nur mit eigenem Dating-Profil.');
      act(p, 'Dating öffnen', function () { go('chat/index.html?view=dating'); });
    }); });
    btn('🎭 BlindCoHost', function () { show('BlindCoHost', function (p) {
      /*153/12071-12073 ehrlich: kein anonymer Modus, Host sieht
        Name/Avatar und entscheidet; Blind = Kamera bleibt nach
        Freigabe aus, Mikro an, Kamera nur per eigenem Tipp. */
      var o = load(), on = o.blindCohost === true;
      note(p, 'Erst Stimme, dann Kamera: Ist Blind an, bleibt deine Kamera nach der Gast-Freigabe aus (Mikro an). Du schaltest sie selbst per 📷 ein.');
      note(p, 'Nicht anonym: Der Host sieht deinen Namen/Avatar und entscheidet über die Anfrage. Kein Blind-Flag wird an den Server gesendet.');
      note(p, '📡 TURN fehlt: Video kann in manchen Netzen scheitern – Stimme/Chat gehen dann evtl. trotzdem, versprochen ist nichts.');
      var t = act(p, on ? '🎭 Blind: AN (Kamera bleibt aus)' : '🎭 Blind: AUS (Kamera startet als Gast)', function () {
        o = load(); o.blindCohost = !(o.blindCohost === true);
        if (!save(o)) { note(p, '⚠️ Speichern auf diesem Gerät ging nicht.'); return; }
        t.textContent = o.blindCohost ? '🎭 Blind: AN (Kamera bleibt aus)' : '🎭 Blind: AUS (Kamera startet als Gast)';
        t.setAttribute('aria-pressed', String(o.blindCohost));
      });
      t.setAttribute('aria-pressed', String(on));
      act(p, 'Zu Live (Gast werden)', function () { go('live/index.html#live'); });
    }); });
    btn('🎬 PublikumsRegie', function () { show('PublikumsRegie', function (p) {
      /*153/12074-12076: Entwurf lokal, echte Abstimmung nur als
        Host-Umfrage im Live (Server zählt), keine Fake-Stimmen. */
      var o = load(), d = (o.regie && typeof o.regie === 'object' && !Array.isArray(o.regie)) ? o.regie : {};
      var opts = Array.isArray(d.opts) ? d.opts : [];
      note(p, 'Entwurf hier vorbereiten – im Live füllt er als Host deine echte Umfrage vor (🗳️ Aktion). Zuschauer stimmen dort ab, der Server zählt. Hier wird nichts gezählt.');
      note(p, 'Als Zuschauer kannst du keine Umfrage erzwingen: Host startet sie, oder sie kommt als Geschenk-Aktion (Coins, Stand darf bis 0). Echtgeld aus. 📡 TURN fehlt kann Video stören, Umfrage läuft über den Server.');
      function inp(ph, val, max) { var i = el('input', 'ideen152-in'); i.placeholder = ph;
        i.maxLength = max; i.value = String(val || '').slice(0, max); i.setAttribute('aria-label', ph); p.appendChild(i); return i; }
      var q = inp('Regie-Frage, z. B. Was als Nächstes?', d.q, 120);
      var ins = [0, 1, 2, 3].map(function (i) { return inp('Antwort ' + (i + 1) + (i > 1 ? ' (optional)' : ''), opts[i], 40); });
      var status = el('p', 'ideen152-note', ''); p.appendChild(status);
      function collect() { return { q: q.value.trim().slice(0, 120),
        opts: ins.map(function (i) { return i.value.trim().slice(0, 40); }).filter(Boolean) }; }
      function valid(c) { if (c.q.length < 3) return 'Frage braucht mindestens 3 Zeichen.';
        if (c.opts.length < 2) return 'Mindestens 2 Antworten.';
        var low = c.opts.map(function (x) { return x.toLowerCase(); });
        if (new Set(low).size !== low.length) return 'Antworten müssen verschieden sein.'; return ''; }
      act(p, 'Entwurf speichern', function () { var c = collect(), err = valid(c);
        if (err) { status.textContent = '⚠️ ' + err; return; }
        o = load(); o.regie = c;
        status.textContent = save(o) ? '✅ Entwurf auf diesem Gerät gespeichert – im Live als Host unter 🗳️ Aktion vorbefüllt.'
          : '⚠️ Speichern ging nicht (Gerät voll/blockiert).'; });
      act(p, 'Entwurf kopieren', function () { var c = collect(), err = valid(c);
        if (err) { status.textContent = '⚠️ ' + err; return; }
        var txt = '🎬 PublikumsRegie: ' + c.q + '\n' + c.opts.map(function (x, i) { return (i + 1) + '. ' + x; }).join('\n');
        if (navigator.clipboard && navigator.clipboard.writeText)
          navigator.clipboard.writeText(txt).then(function () { status.textContent = '✅ Kopiert – in den Live-Chat einfügen.'; },
            function () { status.textContent = txt; });
        else status.textContent = txt; });
      act(p, 'Entwurf löschen', function () { o = load(); delete o.regie; save(o);
        q.value = ''; ins.forEach(function (i) { i.value = ''; }); status.textContent = 'Entwurf gelöscht.'; });
      act(p, 'Zu Live', function () { go('live/index.html#live'); });
    }); });
    btn('⭐ HighlightClips', function () { show('HighlightClips', function (p) {
      /*153/12077-12078 ehrlich: nur Zeit-Marker lokal, KEIN Video-
        Clip, keine Aufnahme, kein Upload. Im Live: ⋯ → ⭐ Moment. */
      note(p, 'Nur Zeit-Marker auf diesem Gerät – kein Video-Clip, keine Aufnahme, kein Upload. Im Live markierst du per ⋯ → ⭐ Moment. Max. 50, älteste fallen raus.');
      var list = el('div'); p.appendChild(list);
      var status = el('p', 'ideen152-note', ''); p.appendChild(status);
      function render() { var o = load(), hs = highlights153(o); list.replaceChildren();
        if (!hs.length) { list.appendChild(el('p', 'ideen152-note', 'Noch keine Highlights markiert.')); return; }
        hs.slice().reverse().forEach(function (h) {
          var row = el('p', 'ideen152-note', '⭐ ' + (h.label || h.at || '') + (h.room ? ' · ' + h.room : ''));
          var del = el('button', 'ideen152-act', 'Löschen'); del.type = 'button';
          del.setAttribute('aria-label', 'Highlight löschen: ' + (h.label || h.at || ''));
          del.addEventListener('click', function () { var oo = load(), cur = highlights153(oo);
            var ix = cur.findIndex(function (x) { return x.at === h.at && x.label === h.label && x.room === h.room; });
            if (ix >= 0) cur.splice(ix, 1); oo.highlights = cur;
            status.textContent = save(oo) ? 'Gelöscht.' : '⚠️ Löschen/Speichern ging nicht.'; render(); });
          row.appendChild(del); list.appendChild(row); }); }
      render();
      act(p, 'Moment jetzt markieren', function () { var o = load(), hs = highlights153(o);
        var now = new Date();
        if (hs.length && hs[hs.length - 1].at && Date.now() - Date.parse(hs[hs.length - 1].at) < 3000) {
          status.textContent = '⭐ Schon gerade markiert (kein Doppel).'; return; }
        hs.push({ at: now.toISOString(), label: now.toLocaleString('de-DE'), room: '' });
        o.highlights = hs.slice(-50);
        status.textContent = save(o) ? '⭐ Markiert: ' + now.toLocaleTimeString('de-DE') : '⚠️ Speichern ging nicht.';
        render(); });
      act(p, 'Alle löschen', function () { var o = load(); o.highlights = [];
        status.textContent = save(o) ? 'Alle Highlights gelöscht.' : '⚠️ Speichern ging nicht.'; render(); });
      act(p, 'Als Datei sichern', function () { var o = load();
        var a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify(
          { art: 'Nur Zeit-Marker, keine Video-Clips', highlights: highlights153(o) }, null, 2)],
          { type: 'application/json' }));
        a.download = 'flivanto-highlights.json'; a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); });
      act(p, 'Zu Live', function () { go('live/index.html#live'); });
    }); });
    btn('🎙️ SprachReaktion', function () { show('SprachReaktion', function (p) {
      /*153/KI42 12315: Intent an Chat (Banner dort erklaert
        Antwort+Voice ehrlich), keine behauptete Backend-
        Verknuepfung, die es nicht gibt. */
      note(p, 'Mit Sprachnachricht auf eine Nachricht reagieren: im Chat Nachricht antippen/antworten, dann 🎙️.');
      act(p, 'Im Chat', function () { var o = load(); o.voiceReactAt = Date.now(); save(o);
        go('chat/index.html?intent=sprachreaktion'); });
    }); });
    btn('✅ DateCheckliste', function () { show('DateCheckliste', function (p) {
      /*153/KI42 12316: Haken vom Vortag galten ewig weiter
        (Sicherheit!) - jetzt nur heute, Fortschritt, Reset,
        frisch laden je Tipp, aria-pressed. Nur lokal. */
      var items = ['Treffpunkt öffentlich', 'Uhrzeit klar', 'Handy geladen', 'Jemand weiß Bescheid'];
      var today = new Date().toDateString();
      var o = load();
      if (o.dateCheckDay !== today || !o.dateCheck || typeof o.dateCheck !== 'object') {
        o.dateCheck = {}; o.dateCheckDay = today; save(o); }
      var st = el('p', 'ideen152-note', ''); st.setAttribute('aria-live', 'polite'); p.appendChild(st);
      var btns = {};
      function render() { var cur = load(), n = 0;
        items.forEach(function (item) { var on = !!(cur.dateCheck && cur.dateCheck[item]);
          if (on) n++; btns[item].textContent = (on ? '✅ ' : '⬜ ') + item;
          btns[item].setAttribute('aria-pressed', on ? 'true' : 'false'); });
        st.textContent = n + '/' + items.length + ' erledigt' + (n === items.length ? ' · viel Spaß, bleib sicher!' : ''); }
      items.forEach(function (item) {
        btns[item] = act(p, item, function () { var cur = load();
          if (cur.dateCheckDay !== today || !cur.dateCheck) { cur.dateCheck = {}; cur.dateCheckDay = today; }
          cur.dateCheck[item] = !cur.dateCheck[item]; save(cur); render(); });
      });
      act(p, 'Zurücksetzen', function () { var cur = load();
        cur.dateCheck = {}; cur.dateCheckDay = today; save(cur); render(); });
      render();
    }); });
    btn('🚀 Kaltstart', function () { show('Kaltstart', function (p) {
      /*153/KI42 12317: echte Schritte mit Fortschritt statt
        nur 2 Links; Links auf Bestand (Profil/Dating/Chat),
        kein Fake-Fortschritt vom Server behauptet. */
      var steps = [['Profil ausfüllen', 'profile/index.html?view=profile'],
        ['Dating-Profil erstellen (nur dann Dating sichtbar)', 'chat/index.html?view=dating'],
        ['Ersten Chat starten', 'chat/index.html']];
      var st = el('p', 'ideen152-note', ''); st.setAttribute('aria-live', 'polite'); p.appendChild(st);
      var btns = [];
      function render() { var cur = load(), done = cur.kaltstart || {}, n = 0;
        steps.forEach(function (s2, i) { if (done[i]) n++;
          btns[i].textContent = (done[i] ? '✅ ' : '⬜ ') + s2[0];
          btns[i].setAttribute('aria-pressed', done[i] ? 'true' : 'false'); });
        st.textContent = 'Neu hier? ' + n + '/' + steps.length + ' Schritte erledigt.'; }
      steps.forEach(function (s2, i) {
        btns[i] = act(p, s2[0], function () { var cur = load();
          cur.kaltstart = cur.kaltstart || {}; cur.kaltstart[i] = !cur.kaltstart[i];
          save(cur); render(); });
        act(p, '↗ ' + s2[0], function () { go(s2[1]); });
      });
      act(p, 'Zurücksetzen', function () { var cur = load(); delete cur.kaltstart; save(cur); render(); });
      render();
    }); });
    /*153 KI43 12327-12328 EhrlichkeitsBadge: sichtbare Badges
      statt nur Text, kein Fake-Verifiziert, Zustand ehrlich. */
    var badgeStrip = el('div', 'ideen153-badges');
    badgeStrip.id = 'ehrlichBadge153';
    badgeStrip.setAttribute('aria-label', 'Ehrlichkeits-Badges');
    ['🤖 Bots markiert', '🧪 TEST nur Haupt-Admin',
     '🚫 Echtgeld aus', '👤 Nur echt Registrierte'].forEach(function (t) {
      badgeStrip.appendChild(el('span', 'ideen153-badge', t));
    });
    box.insertBefore(badgeStrip, grid);
    btn('💎 Ehrlichkeit', function () { show('EhrlichkeitsBadge', function (p) {
      var row = el('div', 'ideen153-badges'); p.appendChild(row);
      var o = load();
      var badges = ['🤖 Test-Bots erkennbar markiert',
        '🧪 TEST-Dating nur Haupt-Admin',
        '🚫💶 Echtgeld aus – keine Käufe',
        '👤 Nur echt registrierte Nutzer',
        '📍 Keine genaue Adresse / keine Koordinaten',
        '🪙 Wallet bis 0 ausgebbar',
        (+o.pauseUntil || 0) > Date.now()
          ? '⏸️ Pause aktiv (nur lokal)' : '▶️ Keine Pause aktiv',
        o.draft ? '📝 Offline-Entwurf nur auf diesem Gerät'
          : '📝 Kein Offline-Entwurf'];
      badges.forEach(function (t) {
        row.appendChild(el('span', 'ideen153-badge', t));
      });
      note(p, 'Kein „verifiziert“-Badge ohne echte Prüfung. Was nur lokal ist, steht als lokal dran; was aus ist, bleibt aus.');
    }); });
    /*153/12053 + KI27 12162 ehrlich: Kein Fake-GiftUndo/
      Refund nach dem Senden (Server: Rueckbuchung/Abbrechen
      gibt es nicht). Schutz nur vorher: ab 100 Coins 2x tippen.*/
    btn('🎁 Geschenke nur Live', function () { show('Geschenke nur Live', function (p) {
      note(p, 'Geschenke gibt es nur im Live (71 Stück). GiftUndo gibt es nicht: Eine Buchung ist endgültig, ein gesendetes Geschenk kann nicht rückgängig gemacht oder erstattet werden. Vorher schützt die Bestätigung – ab 100 Coins musst du 2× tippen.');
      act(p, 'Zu Live', function () { go('live/index.html#live'); });
    }); });
    /*153 KI43 12329-12330 ReiseHeimat: Heimat+Reiseziel als
      grobe Stadt ohne prompt(), Adressen/Zahlen abgelehnt,
      Reise-Ablauf, Tauschen/Loeschen, nur lokal ehrlich. */
    btn('🏠 ReiseHeimat', function () { show('ReiseHeimat', function (p) {
      function cityOk(v) {
        v = String(v || '').trim().replace(/\s+/g, ' ');
        if (v.length < 2 || v.length > 60) return '';
        if (/[0-9@\\/._]/.test(v)) return '';
        if (!/^[\p{L}][\p{L} '\-]*$/u.test(v)) return '';
        if (/\b(strasse|straße|weg|platz|allee|gasse)\b/i.test(v)) return '';
        return v;
      }
      var st = el('p', 'ideen152-note ideen153-status');
      st.setAttribute('aria-live', 'polite'); p.appendChild(st);
      function field(label, key) {
        var wrap = el('label', 'ideen153-field', label);
        var inp = el('input', 'ideen153-input');
        inp.type = 'text'; inp.maxLength = 60;
        inp.placeholder = 'Nur Stadt, keine Adresse';
        inp.autocomplete = 'off';
        inp.value = load()[key] || '';
        wrap.appendChild(inp); p.appendChild(wrap);
        return inp;
      }
      var homeInp = field('🏠 Heimatstadt', 'heimat');
      var tripInp = field('🧳 Reiseziel', 'reiseZiel');
      var dateWrap = el('label', 'ideen153-field', 'Reise bis (freiwillig)');
      var dateInp = el('input', 'ideen153-input');
      dateInp.type = 'date'; dateInp.value = load().reiseBis || '';
      dateWrap.appendChild(dateInp); p.appendChild(dateWrap);
      function render(msg) {
        var o = load();
        if (o.reiseBis && o.reiseBis < new Date().toISOString().slice(0, 10)) {
          o = patch(function (x) { delete x.reiseZiel; delete x.reiseBis; }) || o;
          tripInp.value = ''; dateInp.value = '';
          msg = 'Reise abgelaufen und entfernt';
        }
        st.textContent = '🏠 ' + (o.heimat || '–') + ' · 🧳 ' +
          (o.reiseZiel || '–') +
          (o.reiseBis ? ' bis ' + o.reiseBis : '') +
          (msg ? ' · ' + msg : '');
      }
      act(p, 'Speichern', function () {
        var home = homeInp.value.trim() ? cityOk(homeInp.value) : '';
        var trip = tripInp.value.trim() ? cityOk(tripInp.value) : '';
        if ((homeInp.value.trim() && !home) ||
            (tripInp.value.trim() && !trip)) {
          st.textContent = '⚠️ Nur grobe Stadt ohne Zahlen/Adresse eingeben.';
          return;
        }
        var ok = patch(function (o) {
          if (home) o.heimat = home; else delete o.heimat;
          if (trip) o.reiseZiel = trip; else delete o.reiseZiel;
          if (trip && dateInp.value) o.reiseBis = dateInp.value;
          else delete o.reiseBis;
        });
        render(ok ? 'gespeichert' : '⚠️ Speichern fehlgeschlagen');
      });
      act(p, 'Heimat ⇄ Reise tauschen', function () {
        var t = homeInp.value; homeInp.value = tripInp.value;
        tripInp.value = t; st.textContent = 'Getauscht – noch speichern.';
      });
      act(p, 'Beide löschen', function () {
        homeInp.value = ''; tripInp.value = ''; dateInp.value = '';
        patch(function (o) {
          delete o.heimat; delete o.reiseZiel; delete o.reiseBis;
        }); render('gelöscht');
      });
      note(p, 'Nur eine lokale Notiz auf diesem Gerät: ändert keinen Dating-Standort auf dem Server, zeigt niemandem eine Adresse und speichert keine Koordinaten.');
      render();
    }); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
  if (/^\/(index\.html)?$/.test(location.pathname)) {
    var tries152b = 0; /*155/KI46 13357 wie oben*/
    var iv152b = setInterval(function () {
      mount();
      if (document.getElementById('ideen2-152') ||
          ++tries152b >= 100) clearInterval(iv152b);
    }, 3000);
  }
})();

/*153/KI40 Aufgaben12291-12300: KI-Hilfe dezent in den
  Einstellungen (Drawer-Ordner, zu als Standard). Ehrlich:
  regelbasiert + lokal auf dem Geraet, KEINE Online-KI,
  kein CDN, keine Fake-Nutzer/Zahlen. Eisbrecher nur aus
  selbst eingetragenen Interessen, Profil-Optimierung nur
  als Entwurf (nie auto-gespeichert), Uebersetzung DE<->EN
  nur festes lokales Woerterbuch (Unbekanntes bleibt stehen
  und wird benannt). Kontrast/Schrift/Dezent schalten die
  vorhandenen ui152-Regler (eine Quelle, keine Doppel-
  Logik). Nichts wird gesendet. Version unveraendert. */
(function () {
  'use strict';
  var S = { open: false, interests: '', tone: 'freundlich',
    bio: '', tr: '', dir: 'de-en', out: '', status: '' };
  function lang() {
    return document.documentElement.dataset.flvLang === 'en'
      ? 'en' : 'de';
  }
  var T = {
    de: { title: '✨ KI-Hilfe & Barrierefreiheit',
      honest: 'Regelbasiert und lokal auf deinem Gerät – keine Online-KI, nichts wird gesendet oder automatisch gespeichert.',
      ice: '💬 Eisbrecher', icePh: 'Interessen der Person, z. B. Musik, Kochen',
      tone: 'Ton', friendly: 'Freundlich', funny: 'Locker', calm: 'Ruhig',
      make: 'Vorschläge erstellen', copy: 'Kopieren', copied: 'Kopiert – senden musst du selbst.',
      copyFail: 'Kopieren ging nicht – Text markieren und kopieren.',
      iceEmpty: 'Bitte mindestens ein echtes Interesse eintragen – es wird nichts erfunden.',
      bio: '🪞 Profil-Optimierung', bioPh: 'Deinen Profiltext hier einfügen …',
      check: 'Profiltext prüfen', score: 'Regel-Check',
      tr: '🌐 Übersetzung DE ⇄ EN', trPh: 'Kurzer Satz, z. B. Wie geht es dir?',
      translate: 'Übersetzen', unknown: 'Nicht im lokalen Wörterbuch (bleibt unverändert): ',
      trEmpty: 'Bitte einen kurzen Satz eintragen.',
      a11y: '♿ Barrierefreiheit', contrast: 'Hoher Kontrast',
      font: 'Schriftgröße', fN: 'Normal', fL: 'Groß', fX: 'Sehr groß',
      discreet: 'Dezent-Modus', on: 'an', off: 'aus' },
    en: { title: '✨ AI help & accessibility',
      honest: 'Rule-based and local on your device – no online AI, nothing is sent or saved automatically.',
      ice: '💬 Icebreaker', icePh: 'Their interests, e.g. music, cooking',
      tone: 'Tone', friendly: 'Friendly', funny: 'Playful', calm: 'Calm',
      make: 'Create suggestions', copy: 'Copy', copied: 'Copied – you send it yourself.',
      copyFail: 'Copying failed – select the text and copy it.',
      iceEmpty: 'Please enter at least one real interest – nothing is invented.',
      bio: '🪞 Profile optimisation', bioPh: 'Paste your profile text here …',
      check: 'Check profile text', score: 'Rule check',
      tr: '🌐 Translation DE ⇄ EN', trPh: 'Short sentence, e.g. How are you?',
      translate: 'Translate', unknown: 'Not in the local dictionary (kept unchanged): ',
      trEmpty: 'Please enter a short sentence.',
      a11y: '♿ Accessibility', contrast: 'High contrast',
      font: 'Font size', fN: 'Normal', fL: 'Large', fX: 'Extra large',
      discreet: 'Discreet mode', on: 'on', off: 'off' }
  };
  function t(k) { return T[lang()][k] || T.de[k] || k; }
  function clean(s, max) {
    return String(s || '').replace(/\s+/g, ' ').trim()
      .slice(0, max || 500);
  }
  /*12291 Eisbrecher: nur eingetragene Interessen, 3 Toene,
    DE/EN, nie erfundene Gemeinsamkeiten. */
  function icebreakers(interests, tone, lg) {
    var list = String(interests || '').split(/[,;]/)
      .map(function (x) { return clean(x, 40); })
      .filter(Boolean).slice(0, 3);
    if (!list.length) return [];
    var a = list[0], b = list[1] || list[0];
    if (lg === 'en') {
      if (tone === 'locker') return [
        'Hi! ' + a + ' – now I am curious: best moment so far, or still waiting for it?',
        'Hey! If ' + b + ' had a soundtrack, what would be playing?',
        'Hi! Quick question about ' + a + ': beginner-friendly or full pro mode?'];
      if (tone === 'ruhig') return [
        'Hello, I saw ' + a + ' in your profile. What do you enjoy most about it?',
        'Hi, how did you get into ' + b + '?',
        'Hello, what does a good day with ' + a + ' look like for you?'];
      return [
        'Hi! I saw ' + a + ' in your profile – what do you like most about it?',
        'Hey! How did you get into ' + b + '?',
        'Hi! What are you up to this week – anything with ' + a + '?'];
    }
    if (tone === 'locker') return [
      'Hi! ' + a + ' – jetzt bin ich neugierig: bester Moment bisher oder kommt der noch?',
      'Hey! Wenn ' + b + ' einen Soundtrack hätte, was würde laufen?',
      'Hi! Kurze Frage zu ' + a + ': eher Anfänger-Modus oder schon Profi?'];
    if (tone === 'ruhig') return [
      'Hallo, in deinem Profil steht ' + a + '. Was gefällt dir daran am meisten?',
      'Hi, wie bist du zu ' + b + ' gekommen?',
      'Hallo, wie sieht ein guter Tag mit ' + a + ' für dich aus?'];
    return [
      'Hi! In deinem Profil steht ' + a + ' – was gefällt dir daran am meisten?',
      'Hey! Wie bist du zu ' + b + ' gekommen?',
      'Hi! Was steht diese Woche an – auch etwas mit ' + a + '?'];
  }
  /*12292 Profil-Optimierung: Regel-Check + bereinigter
    Entwurf mit [Platzhaltern], Kontakt-/Adress-Warnung,
    keine Match-Versprechen, nie auto-gespeichert. */
  function optimizeBio(bio, lg) {
    var raw = String(bio || '').trim().slice(0, 1000);
    var tips = [], score = 100;
    function tip(de, en, minus) {
      tips.push(lg === 'en' ? en : de); score -= minus;
    }
    if (raw.length < 40) tip('Sehr kurz: 2–3 Sätze helfen (Hobby, Alltag, was du suchst).',
      'Very short: 2–3 sentences help (hobby, everyday life, what you are looking for).', 30);
    if (raw.length > 400) tip('Lang: kürzer wirkt leichter lesbar (unter ca. 400 Zeichen).',
      'Long: shorter is easier to read (under about 400 characters).', 15);
    if (!/[?]/.test(raw)) tip('Eine offene Frage am Ende lädt zum Antworten ein.',
      'An open question at the end invites replies.', 15);
    if (!/(musik|sport|kochen|film|reise|natur|spiel|gaming|buch|hund|katze|music|cooking|movie|travel|nature|game|book|dog|cat)/i.test(raw))
      tip('Kein Hobby erkennbar: ein konkretes Interesse nennen.',
        'No hobby recognisable: name one concrete interest.', 20);
    var letters = raw.replace(/[^A-Za-zÄÖÜäöüß]/g, '');
    if (letters.length > 20 &&
        letters.replace(/[^A-ZÄÖÜ]/g, '').length / letters.length > 0.6)
      tip('Viel Großschreibung wirkt wie Schreien – normal schreiben.',
        'Lots of capitals reads like shouting – use normal case.', 10);
    if ((raw.match(/!/g) || []).length > 3)
      tip('Viele Ausrufezeichen: weniger wirkt ruhiger.',
        'Many exclamation marks: fewer feels calmer.', 5);
    if (/[\w.+-]+@[\w-]+\.[\w.]+|https?:\/\/|www\.|(\+?\d[\d /-]{7,}\d)/.test(raw))
      tip('⚠️ Kontakt-/Link-Daten im Profil: zum Schutz entfernen, erst im Chat teilen.',
        '⚠️ Contact/link data in the profile: remove it for safety, share in chat later.', 20);
    var draft = raw.replace(/\s+/g, ' ')
      .replace(/\s+([,.!?])/g, '$1')
      .replace(/(^|[.!?]\s+)([a-zäöü])/g, function (m, p, c) {
        return p + c.toUpperCase(); });
    if (draft && !/[.!?]$/.test(draft)) draft += '.';
    if (!/[?]/.test(draft)) draft += (lg === 'en'
      ? ' What do you enjoy doing most?' : ' Was machst du am liebsten?');
    if (raw.length < 40) draft += (lg === 'en'
      ? ' I enjoy [your hobby] and [something from your everyday life].'
      : ' Ich mag [dein Hobby] und [etwas aus deinem Alltag].');
    return { score: Math.max(0, score), tips: tips, draft: draft };
  }
  /*12293 Uebersetzung DE<->EN: festes lokales Woerterbuch,
    laengste Wendung zuerst, Unbekanntes bleibt + benannt. */
  var DICT = {
    'wie geht es dir': 'how are you', 'mir geht es gut': 'I am fine',
    'guten morgen': 'good morning', 'guten abend': 'good evening',
    'gute nacht': 'good night', 'bis später': 'see you later',
    'bis bald': 'see you soon', 'ich freue mich': 'I am happy',
    'was machst du': 'what are you doing',
    'woher kommst du': 'where are you from',
    'schön dich kennenzulernen': 'nice to meet you',
    'vielen dank': 'thank you very much',
    'ich mag dich': 'I like you', 'ich vermisse dich': 'I miss you',
    'hast du zeit': 'do you have time',
    'wollen wir schreiben': 'shall we chat',
    'hallo': 'hello', 'danke': 'thank you', 'bitte': 'please',
    'ja': 'yes', 'nein': 'no', 'vielleicht': 'maybe',
    'heute': 'today', 'morgen': 'tomorrow', 'gestern': 'yesterday',
    'musik': 'music', 'sport': 'sport', 'filme': 'movies',
    'kochen': 'cooking', 'reisen': 'travelling', 'natur': 'nature',
    'spiele': 'games', 'freunde': 'friends', 'familie': 'family',
    'arbeit': 'work', 'wochenende': 'weekend', 'stadt': 'city',
    'kaffee': 'coffee', 'essen': 'food', 'hund': 'dog',
    'katze': 'cat', 'buch': 'book', 'sommer': 'summer',
    'winter': 'winter', 'schön': 'beautiful', 'gut': 'good',
    'gern': 'gladly', 'ich': 'I', 'du': 'you', 'und': 'and',
    'mit': 'with', 'ohne': 'without', 'für': 'for'
  };
  function translate(text, dir) {
    var raw = clean(text, 300);
    if (!raw) return { text: '', unknown: [] };
    var map = {}, k;
    if (dir === 'en-de') {
      for (k in DICT) if (!map[DICT[k].toLowerCase()])
        map[DICT[k].toLowerCase()] = k;
    } else map = DICT;
    var keys = Object.keys(map).sort(function (a, b) {
      return b.length - a.length; });
    var trail = (raw.match(/[.!?]+$/) || [''])[0];
    var core = raw.replace(/[.!?]+$/, '');
    var rest = ' ' + core.toLowerCase().replace(/,/g,' , ') + ' ', out = [], unknown = []; /*153 Wendung vor Komma*/
    /* Wendungen zuerst als Platzhalter sichern */
    var slots = [];
    keys.forEach(function (key) {
      var needle = ' ' + key + ' ';
      var idx;
      while ((idx = rest.indexOf(needle)) > -1) {
        slots.push(map[key]);
        rest = rest.slice(0, idx + 1) + '\u0001' +
          (slots.length - 1) + '\u0002' + rest.slice(idx + needle.length - 1);
      }
    });
    rest.trim().split(/\s+/).forEach(function (tok) {
      var m = tok.match(/^\u0001(\d+)\u0002([.!?,]*)$/);
      if (m) { out.push(slots[+m[1]] + m[2]); return; }
      var punct = (tok.match(/[.!?,]+$/) || [''])[0];
      var word = tok.replace(/[.!?,]+$/, '');
      if (!word) return;
      if (map[word]) out.push(map[word] + punct);
      else { out.push(word + punct); unknown.push(word); }
    });
    var res = out.join(' ').replace(/ ,/g,',') + trail;
    res = res.charAt(0).toUpperCase() + res.slice(1);
    return { text: res, unknown: unknown };
  }
  /* ---------- UI (dezent, nur Einstellungen) ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function copyText(txt, statusEl) {
    function done(ok) { statusEl.textContent = ok ? t('copied') : t('copyFail'); }
    if (navigator.clipboard && navigator.clipboard.writeText)
      navigator.clipboard.writeText(txt).then(
        function () { done(true); }, function () { done(false); });
    else done(false);
  }
  function resultBox(parent) {
    var box = el('div', 'ki40-out');
    box.setAttribute('aria-live', 'polite');
    parent.appendChild(box);
    return box;
  }
  function suggestionRow(parent, txt) {
    var row = el('div', 'ki40-row');
    row.appendChild(el('span', 'ki40-txt', txt));
    var b = el('button', 'ghost ki40-btn', t('copy'));
    b.type = 'button';
    var st = el('span', 'ki40-status');
    st.setAttribute('role', 'status');
    b.onclick = function () { copyText(txt, st); };
    row.appendChild(b); row.appendChild(st);
    parent.appendChild(row);
  }
  /*12294-12296: vorhandene Regler schalten statt eigener
    Prefs (Kontrast-/Dezent-Checkbox, Schrift-Select). */
  function findCheck(labels) {
    var boxes = document.querySelectorAll('[data-flv-settings] input[type="checkbox"]');
    for (var i = 0; i < boxes.length; i++) {
      var lab = boxes[i].getAttribute('aria-label') || '';
      if (labels.some(function (x) { return lab.indexOf(x) === 0; }))
        return boxes[i];
    }
    return null;
  }
  function build() {
    var host = document.querySelector('[data-flv-settings]');
    if (!host || host.querySelector('.ki40')) return;
    var d = el('details', 'flv-folder ki40');
    d.open = S.open;
    d.addEventListener('toggle', function () { S.open = d.open; });
    var sum = el('summary', null, t('title'));
    d.appendChild(sum);
    d.appendChild(el('p', 'flv-note', t('honest')));
    /* Eisbrecher */
    d.appendChild(el('h4', 'ki40-h', t('ice')));
    var iceIn = document.createElement('input');
    iceIn.type = 'text'; iceIn.value = S.interests;
    iceIn.placeholder = t('icePh'); iceIn.maxLength = 120;
    iceIn.setAttribute('aria-label', t('icePh'));
    iceIn.oninput = function () { S.interests = iceIn.value; };
    d.appendChild(iceIn);
    var toneSel = document.createElement('select');
    toneSel.setAttribute('aria-label', t('tone'));
    [['freundlich', 'friendly'], ['locker', 'funny'],
     ['ruhig', 'calm']].forEach(function (p) {
      var o = el('option', null, t(p[1])); o.value = p[0];
      if (S.tone === p[0]) o.selected = true;
      toneSel.appendChild(o);
    });
    toneSel.onchange = function () { S.tone = toneSel.value; };
    d.appendChild(toneSel);
    var iceBtn = el('button', 'ghost ki40-btn', t('make'));
    iceBtn.type = 'button';
    var iceOut = resultBox(d);
    iceBtn.onclick = function () {
      iceOut.replaceChildren();
      var sugg = icebreakers(S.interests, S.tone, lang());
      if (!sugg.length) {
        iceOut.appendChild(el('p', 'flv-note', t('iceEmpty')));
        return;
      }
      sugg.forEach(function (s) { suggestionRow(iceOut, s); });
    };
    d.insertBefore(iceBtn, iceOut);
    /* Profil-Optimierung */
    d.appendChild(el('h4', 'ki40-h', t('bio')));
    var bioIn = document.createElement('textarea');
    bioIn.value = S.bio; bioIn.placeholder = t('bioPh');
    bioIn.maxLength = 1000; bioIn.rows = 4;
    bioIn.setAttribute('aria-label', t('bioPh'));
    bioIn.oninput = function () { S.bio = bioIn.value; };
    d.appendChild(bioIn);
    var bioBtn = el('button', 'ghost ki40-btn', t('check'));
    bioBtn.type = 'button';
    var bioOut = resultBox(d);
    bioBtn.onclick = function () {
      bioOut.replaceChildren();
      var r = optimizeBio(S.bio, lang());
      bioOut.appendChild(el('p', 'flv-note',
        t('score') + ': ' + r.score + '/100'));
      r.tips.forEach(function (x) {
        bioOut.appendChild(el('p', 'flv-note', '• ' + x)); });
      if (r.draft) suggestionRow(bioOut, r.draft);
    };
    d.insertBefore(bioBtn, bioOut);
    /* Uebersetzung */
    d.appendChild(el('h4', 'ki40-h', t('tr')));
    var trIn = document.createElement('input');
    trIn.type = 'text'; trIn.value = S.tr;
    trIn.placeholder = t('trPh'); trIn.maxLength = 300;
    trIn.setAttribute('aria-label', t('trPh'));
    trIn.oninput = function () { S.tr = trIn.value; };
    d.appendChild(trIn);
    var dirSel = document.createElement('select');
    dirSel.setAttribute('aria-label', t('tr'));
    [['de-en', 'DE → EN'], ['en-de', 'EN → DE']].forEach(function (p) {
      var o = el('option', null, p[1]); o.value = p[0];
      if (S.dir === p[0]) o.selected = true;
      dirSel.appendChild(o);
    });
    dirSel.onchange = function () { S.dir = dirSel.value; };
    d.appendChild(dirSel);
    var trBtn = el('button', 'ghost ki40-btn', t('translate'));
    trBtn.type = 'button';
    var trOut = resultBox(d);
    trBtn.onclick = function () {
      trOut.replaceChildren();
      if (!clean(S.tr)) {
        trOut.appendChild(el('p', 'flv-note', t('trEmpty'))); return;
      }
      var r = translate(S.tr, S.dir);
      suggestionRow(trOut, r.text);
      if (r.unknown.length)
        trOut.appendChild(el('p', 'flv-note',
          t('unknown') + r.unknown.join(', ')));
    };
    d.insertBefore(trBtn, trOut);
    /* Barrierefreiheit Schnellwahl */
    d.appendChild(el('h4', 'ki40-h', t('a11y')));
    var aRow = el('div', 'ki40-row');
    var h = document.documentElement;
    [['contrast', ['Hoher Kontrast', 'High contrast'],
      h.dataset.flvContrast === 'on'],
     ['discreet', ['Dezent-Modus', 'Discreet mode'],
      h.dataset.flvDiscreet === 'on']].forEach(function (cfg) {
      var b = el('button', 'ghost ki40-btn',
        t(cfg[0]) + ': ' + (cfg[2] ? t('on') : t('off')));
      b.type = 'button';
      b.setAttribute('aria-pressed', String(cfg[2]));
      b.onclick = function () {
        var c = findCheck(cfg[1]);
        if (c) { c.checked = !c.checked;
          c.dispatchEvent(new Event('change', { bubbles: true })); }
      };
      aRow.appendChild(b);
    });
    d.appendChild(aRow);
    var fRow = el('div', 'ki40-row');
    fRow.setAttribute('role', 'group');
    fRow.setAttribute('aria-label', t('font'));
    [['normal', 'fN'], ['large', 'fL'], ['xlarge', 'fX']]
      .forEach(function (p) {
        var b = el('button', 'ghost ki40-btn',
          t('font') + ': ' + t(p[1]));
        b.type = 'button';
        b.setAttribute('aria-pressed',
          String(h.dataset.flvFont === p[0]));
        b.onclick = function () {
          var sel = host.querySelector('select[aria-label="' +
            'Schriftgröße"], select[aria-label="Font size"]');
          if (sel) { sel.value = p[0];
            sel.dispatchEvent(new Event('change',
              { bubbles: true })); }
        };
        fRow.appendChild(b);
      });
    d.appendChild(fRow);
    host.appendChild(d);
  }
  /* Einstellungen werden bei jeder Pref-Aenderung neu gebaut:
     Ordner danach wieder einhaengen, Eingaben bleiben (S). */
  var busy = false;
  function mount() {
    if (busy) return; busy = true;
    try { build(); } finally { busy = false; }
  }
  function watch() {
    var host = document.querySelector('[data-flv-settings]');
    if (host && window.MutationObserver && !host.__ki40watch) {
      host.__ki40watch = true;
      new MutationObserver(mount).observe(host,
        { childList: true });
    }
    mount();
  }
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', watch);
  else watch();
  window.__flvKi40 = { icebreakers: icebreakers,
    optimizeBio: optimizeBio, translate: translate };
})();

/*153/KI42 12311/12313/12315: Chat-Uebergabe ThemenRaeume/
  AudioKette/SprachReaktion. ui152 laeuft auch im Chat; Banner
  nur bei ?topic=/?intent=, Gruppenname nur vorbefuellen wenn
  leer (nie Nutzertext ueberschreiben), kein Auto-Erstellen,
  kein Fake. Wegklickbar, kein Reload/Banner-Update. */
(function ideenHandoff153() {
  'use strict';
  if (!/^\/chat(\/|$)/.test(location.pathname)) return;
  var q; try { q = new URLSearchParams(location.search); } catch (e) { return; }
  var topic = (q.get('topic') || '').slice(0, 60);
  var intent = q.get('intent');
  if (!topic && intent !== 'audiokette' && intent !== 'sprachreaktion') return;
  function load() { try { return JSON.parse(localStorage.getItem('flv:ideen152') || '{}'); } catch (e) { return {}; } }
  function mount() {
    if (document.getElementById('ideen-handoff153')) return true;
    var host = document.querySelector('main') || document.body;
    if (!host) return false;
    var box = document.createElement('div');
    box.id = 'ideen-handoff153'; box.className = 'ideen152-panel';
    box.setAttribute('role', 'status');
    var txt = document.createElement('p'); txt.className = 'ideen152-note';
    if (topic) txt.textContent = '💬 ThemenRaum „' + topic + '“: mit + Gruppe erstellen (Name ist eingetragen) oder unten einer Gruppe beitreten.';
    else if (intent === 'audiokette') {
      var chain = load().audioChain;
      txt.textContent = '🎙️ AudioKette: Chat öffnen und mit 🎙️ die erste Sprachnachricht starten' +
        (chain ? ' – Satzanfang: „' + String(chain).slice(0, 200) + '“' : '') + '. Der nächste führt sie weiter.';
    } else txt.textContent = '🎙️ SprachReaktion: Nachricht antippen/antworten, dann mit 🎙️ eine Sprachnachricht senden.';
    var x = document.createElement('button');
    x.type = 'button'; x.className = 'ideen152-act'; x.textContent = 'OK';
    x.setAttribute('aria-label', 'Hinweis schließen');
    x.addEventListener('click', function () { box.remove(); });
    box.appendChild(txt); box.appendChild(x);
    host.insertBefore(box, host.firstChild);
    if (topic) {
      var tries = 0;
      var iv = setInterval(function () {
        var inp = document.getElementById('flvc-create-name');
        if (inp && !inp.value) { inp.value = topic;
          inp.dispatchEvent(new Event('input', { bubbles: true })); }
        if (++tries > 20 || (inp && inp.value)) clearInterval(iv);
      }, 500);
    }
    return true;
  }
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
