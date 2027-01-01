/* Flivanto – „Flivo“ Assistent (Snapshot 22, KI2)
   =================================================
   Ehrliche, rein lokale Assistent-Logik. KEIN Fake:
   - Kein externes KI-Modell, kein API-Key, keine Kosten, kein Internet.
   - Antworten entstehen aus festen Regeln/Textbausteinen auf dem Gerät.
   - Zum aktuell angesehenen Video werden NUR echte, vorhandene Daten
     benutzt (Titel/Autor/Beschreibung/Hashtags/Zahlen, falls geliefert).
     Flivo kann das Video nicht sehen/hören und erfindet keine Szenen,
     Dialoge, Orte oder Personen. Fehlen Daten, sagt Flivo das ehrlich
     und bittet um Titel/Beschreibung.
   - Hilfe-Texte beschreiben nur vorhandene Flivanto-Funktionen.
   - Ideen/Planung (z. B. Urlaub) sind als Vorschläge gekennzeichnet;
     keine erfundenen Preise, Wetter-, Flug- oder Öffnungsdaten.

   Einbindung (minimal, keine Änderung an profile.js/feed nötig):
     <div id="flivo-root"></div>
     <script src="assistant.js" defer></script>
   Ist #flivo-root vorhanden, mountet Flivo sich selbst hinein.
   Alternativ: FlivoAssistant.mount('#mein-container') oder .mount(el).
   Ohne Container passiert nichts Sichtbares (nur Logik + Events).

   DOM-IDs (werden von mount() erzeugt, alle mit Präfix flivo-):
     #flivo-root        Container (von der Seite zu stellen, optional)
     #flivo-log         Nachrichtenverlauf (aria-live="polite")
     #flivo-form        Formular (Enter = senden)
     #flivo-input       Textfeld für die Frage
     #flivo-send        Senden-Button
     #flivo-suggestions Schnellfragen (Buttons, data-flivo-q="…")
     #flivo-video-hint  Zeigt ehrlich, ob ein aktuelles Video bekannt ist
   Klassen: .flivo-msg .flivo-msg-user .flivo-msg-bot .flivo-chip
   Eigenes <style id="flivo-style"> wird einmalig eingefügt.

   Aktuelles Video – Schnittstellen (in dieser Reihenfolge gelesen):
   1. Explizit übergeben:  FlivoAssistant.answer(frage, { video: {...} })
      bzw. FlivoAssistant.setCurrentVideo(video) / .getCurrentVideo()
   2. window.FlivantoCurrentVideo (Objekt, von Feed/Shell gesetzt)
   3. Event:  window.dispatchEvent(new CustomEvent(
        'flivanto:current-video', { detail: { video: {...} } }))
      (Alias 'flivo:current-video' wird ebenfalls gehört.)
      Aus einem iframe heraus: parent.postMessage(
        { type: 'flivanto:current-video', video: {...} }, location.origin)
      – nur Nachrichten von derselben Origin werden angenommen.
   4. localStorage/sessionStorage, Schlüssel 'flivantoCurrentVideo'
      (JSON; Aliase 'flivanto:currentVideo', 'flivoCurrentVideo').
      setCurrentVideo() schreibt genau diesen Schlüssel, damit Flivo
      auch auf der Profil-Seite weiß, was im Feed zuletzt lief.
   5. DOM-Fallback im Feed: sichtbare/spielende .card in #feed
      (.meta h2 = Autor, .meta p = „Titel – Beschreibung“, .tags,
      data-id). Nur was wirklich im DOM steht, wird gelesen.
   6. Eigene API (nur wenn ausdrücklich aufgerufen, kein Fremd-Dienst):
      FlivoAssistant.fetchVideoById(id)  -> GET /api/feed?video_id=<id>
      FlivoAssistant.resolveCurrentVideo({ fetchIfId: true })
      Antwortform der API: { ok, videos: [{ id, title, description,
      username, display_name, views, likes_count, comments_count, … }] }

   Video-Objekt (alle Felder optional, Aliase werden erkannt):
     { id|video_id, title, description|desc|caption,
       author|username|display_name|creator, tags|hashtags,
       category|cat, views, likes|likes_count,
       comments|comments_count }

   Weitere API:
     FlivoAssistant.answer(frage, kontext?) -> { text, kind, video,
        needsVideoInfo, suggestions }   (rein lokal, synchron)
     FlivoAssistant.normalizeVideo(roh)   -> bereinigtes Video oder null
     FlivoAssistant.parseUserVideo(text)  -> Video aus „Titel: …“ o. ä.
     FlivoAssistant.HELP_TOPICS           -> Liste der Hilfe-Themen
*/
(function (global) {
  'use strict';

  var STORAGE_KEY = 'flivantoCurrentVideo';
  var STORAGE_ALIASES = [STORAGE_KEY, 'flivanto:currentVideo', 'flivoCurrentVideo'];
  var EVENT_NAMES = ['flivanto:current-video', 'flivo:current-video'];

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

  /* ---------- Video normalisieren (nur echte Felder, nichts erfinden) ---------- */
  function normalizeVideo(raw) {
    if (!raw || typeof raw !== 'object') return null;
    /* Snapshot 44: Beispielvideos sind entfernt. Alt gespeicherte oder
       noch als Beispiel gekennzeichnete Eintraege nie als echtes Video
       einer Person ausgeben, sondern ehrlich verwerfen. */
    if (raw.isExample || raw.example || raw.is_example) return null;
    var author = str(raw.author || raw.username || raw.display_name ||
                     raw.displayName || raw.creator || raw.user_name || '');
    if (author && author.charAt(0) !== '@' && !/\s/.test(author) &&
        (raw.username || raw.user_name)) author = '@' + author;
    var tags = raw.tags || raw.hashtags || '';
    if (Array.isArray(tags)) {
      tags = tags.filter(function (t) {
        return typeof t === 'string' || typeof t === 'number';
      }).join(' '); /* 122/7649 */
    }
    var video = {
      id: raw.id != null ? raw.id : (raw.video_id != null ? raw.video_id : null),
      title: str(raw.title),
      description: str(raw.description || raw.desc || raw.caption),
      author: author,
      tags: str(tags),
      category: str(raw.category || raw.cat),
      views: num(raw.views),
      likes: num(raw.likes != null ? raw.likes : raw.likes_count),
      comments: num(raw.comments != null ? raw.comments : raw.comments_count),
      source: str(raw.source) || null
    };
    var hasData = video.title || video.description || video.author || video.tags;
    if (!hasData && video.id == null) return null;
    video.hasData = !!hasData;
    return video;
  }

  /* Nutzer gibt Titel/Beschreibung selbst an, z. B.
     „Titel: Mein Urlaub, Beschreibung: Strand in …“ oder
     „Das Video heißt X und es geht um Y“. Nur diese Angaben zählen. */
  function parseUserVideo(text) {
    var t = String(text || '');
    var title = '', desc = '', author = '';
    var m = t.match(/titel\s*[:\-]\s*([^,;\n]+)/i);
    if (m) title = m[1];
    m = t.match(/(?:beschreibung|beschreib\w*)\s*[:\-]\s*([^\n]+)/i);
    if (m) desc = m[1].split(/\s*[.?]\s+(?=(?:worum|was|wer|wie)\b)/i)[0];
    m = t.match(/(?:autor|von|account)\s*[:\-]\s*(@?[\w.\-]{2,30})/i);
    if (m && /autor|account/i.test(t)) author = m[1];
    if (!title) {
      m = t.match(/(?:video\s+)?(?:heißt|heisst|genannt)\s+[„"']?([^„"'\n,;]{2,80})/i);
      if (m) title = m[1];
    }
    if (!desc) {
      m = t.match(/es geht (?:darin |darum )?um\s+([^\n.;]{2,160})/i);
      if (m) desc = 'Es geht um ' + m[1].trim();
    }
    if (!title && !desc) return null;
    return normalizeVideo({ title: title, description: desc, author: author, source: 'user' });
  }

  /* ---------- aktuelles Video: Speicher / Events / DOM ---------- */
  var cachedVideo = null;

  function readStorage() {
    try {
      var stores = [global.localStorage, global.sessionStorage];
      for (var i = 0; i < stores.length; i++) {
        if (!stores[i]) continue;
        for (var j = 0; j < STORAGE_ALIASES.length; j++) {
          var raw = stores[i].getItem(STORAGE_ALIASES[j]);
          if (!raw) continue;
          try {
            var v = normalizeVideo(JSON.parse(raw));
            if (v) { v.source = v.source || 'storage'; return v; }
          } catch (e) { /* kaputtes JSON ehrlich ignorieren */ }
        }
      }
    } catch (e) { /* Storage kann blockiert sein */ }
    return null;
  }

  function readDom() {
    try {
      var doc = global.document;
      if (!doc || !doc.querySelectorAll) return null;
      var marked = doc.querySelector('[data-current-video]');
      if (marked) {
        try {
          var mv = normalizeVideo(JSON.parse(marked.getAttribute('data-current-video')));
          if (mv) { mv.source = 'dom'; return mv; }
        } catch (e) { /* weiter zum Karten-Fallback */ }
      }
      var cards = doc.querySelectorAll('#feed .card, .card[data-id]');
      var best = null, bestScore = -1;
      for (var i = 0; i < cards.length; i++) {
        var card = cards[i], score = 0, vid = card.querySelector('video');
        if (vid && !vid.paused && !vid.ended) score += 3;
        if (card.getBoundingClientRect) {
          var r = card.getBoundingClientRect();
          var vh = global.innerHeight || 0;
          if (vh && r.bottom > 0 && r.top < vh) {
            var visible = Math.min(r.bottom, vh) - Math.max(r.top, 0);
            score += visible / Math.max(1, Math.min(r.height, vh));
          }
        }
        if (score > bestScore) { bestScore = score; best = card; }
      }
      if (!best || bestScore <= 0) return null;
      var h2 = best.querySelector('.meta h2');
      var ps = best.querySelectorAll('.meta p');
      var tagsEl = best.querySelector('.tags');
      var badge = best.querySelector('.badge');
      if (badge && /beispiel/i.test(badge.textContent || '')) return null;
      var author = h2 ? str(h2.textContent) : '';
      var title = '', desc = '';
      for (var k = 0; k < ps.length; k++) {
        var p = ps[k];
        if (p === tagsEl || (p.className && p.className.indexOf('tags') !== -1)) continue;
        var txt = str(p.textContent);
        if (!txt || txt.charAt(0) === '🎵') continue;
        var split = txt.indexOf(' – ');
        if (split > 0) { title = txt.slice(0, split); desc = txt.slice(split + 3); }
        else desc = txt;
        break;
      }
      var v = normalizeVideo({
        id: best.getAttribute('data-id'),
        title: title, description: desc, author: author,
        tags: tagsEl ? str(tagsEl.textContent) : '',
        source: 'dom'
      });
      return v;
    } catch (e) { return null; }
  }

  function getCurrentVideo() {
    if (cachedVideo && cachedVideo.hasData) return cachedVideo;
    var fromWindow = null;
    try { fromWindow = normalizeVideo(global.FlivantoCurrentVideo || global.__flivantoCurrentVideo); } catch (e) {}
    if (fromWindow) { fromWindow.source = fromWindow.source || 'window'; cachedVideo = fromWindow; return fromWindow; }
    if (cachedVideo) return cachedVideo;
    var fromStorage = readStorage();
    if (fromStorage) { cachedVideo = fromStorage; return fromStorage; }
    return readDom();
  }

  function setCurrentVideo(raw, opts) {
    opts = opts || {};
    var video = normalizeVideo(raw);
    cachedVideo = video;
    if (video && opts.persist !== false) {
      try {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify({
          id: video.id, title: video.title, description: video.description,
          author: video.author, tags: video.tags, category: video.category,
          views: video.views, likes: video.likes, comments: video.comments
        }));
      } catch (e) { /* z. B. privater Modus – dann nur im Speicher */ }
    }
    if (video && opts.announce !== false && global.dispatchEvent && typeof CustomEvent !== 'undefined') {
      try {
        global.dispatchEvent(new CustomEvent(EVENT_NAMES[0], { detail: { video: video } }));
      } catch (e) {}
    }
    updateVideoHint();
    return video;
  }

  function clearCurrentVideo() {
    cachedVideo = null;
    try { global.localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    updateVideoHint();
  }

  /* Eigene API, nur auf ausdrücklichen Aufruf. Kein Fremd-Dienst. */
  function fetchVideoById(id, apiBase) {
    var numeric = Number(id);
    if (!Number.isSafeInteger(numeric) || numeric <= 0 ||
        typeof fetch === 'undefined') { /* 122/7649 */
      return Promise.resolve(null);
    }
    var base = String(apiBase || '/api').replace(/\/$/, '');
    return fetch(base + '/feed?video_id=' + encodeURIComponent(numeric), {
      credentials: 'same-origin', headers: { 'x-flivanto-csrf': '1' }
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || !Array.isArray(data.videos)) return null;
        for (var i = 0; i < data.videos.length; i++) {
          if (Number(data.videos[i].id) === numeric) {
            var v = normalizeVideo(data.videos[i]);
            if (v) v.source = 'api';
            return v;
          }
        }
        return null; /* ehrlich: nicht gefunden, nichts erfinden */
      }).catch(function () { return null; });
  }

  function resolveCurrentVideo(opts) {
    opts = opts || {};
    var video = opts.video ? normalizeVideo(opts.video) : getCurrentVideo();
    if (video && video.hasData) return Promise.resolve(video);
    if (opts.fetchIfId && video && video.id != null) {
      return fetchVideoById(video.id, opts.apiBase).then(function (fetched) {
        if (fetched) { cachedVideo = fetched; updateVideoHint(); }
        return fetched || video;
      });
    }
    return Promise.resolve(video);
  }

  /* ---------- Hilfe-Wissen: nur vorhandene Flivanto-Funktionen ---------- */
  var HELP = [
    { id: 'feed', keys: ['feed', 'fuer dich', 'für dich', 'gefolgt', 'startseite', 'videos ansehen', 'scrollen'],
      title: 'Home',
      text: 'Auf Home siehst du die Bereiche Live, Chaträume, Freunde, Dating (nur mit eigenem Dating-Profil), Spiele-Raum und Profil als große Karten. Eigene Videos hochladen gibt es nicht.' },
    { id: 'discover', keys: ['entdecken', 'suche', 'suchen', 'hashtag', 'finden'],
      title: 'Entdecken & Suche',
      text: 'Leute suchst du im Chat- oder Profil-Bereich über die Suche (mindestens 2 Zeichen). Es erscheinen nur echte, registrierte Leute; Test-Bots, die Funktionen prüfen, sind überall als 🤖 Test-Bot gekennzeichnet und tun nicht so, als wären sie echte Nutzer.' }, /* 114/6851 */
    { id: 'live', keys: ['live starten', 'live gehen', 'livestream', 'live'],
      title: 'Live gehen',
      text: 'Tippe unten auf „Live“, gib deinem Live einen Titel und starte es mit dem großen Live-Button. Im Live kannst du Gäste dazuholen (bis zu 20 Leute im Raster), chatten und Spiele spielen. Kamera/Mikrofon musst du im Browser bzw. in der App erlauben, sonst bleibt das Bild schwarz.' },
    { id: 'gifts', keys: ['geschenk', 'gift', 'coins', 'diamant', 'shop', 'aufladen', 'kaufen', 'guthaben', 'wallet', 'paypal', 'stripe', 'echtgeld', 'kreditkarte', 'sepa', 'klarna', 'tauschen', 'max', 'alles benutzen', 'alles ausgeben', 'ausgeben bis 0', 'bis 0 ausgeben', 'kein schutz', 'geschuetzt', 'geschützt', 'floor', 'mindestguthaben', 'restguthaben', 'max alles', 'guthaben leer', 'stand 0', 'coins leer', 'diamanten leer', 'wallet max', 'alles tauschen', 'rest 0', 'tausche', 'bis 0', 'bis null', 'auf null', 'stand null', 'komplett tauschen', 'alles weg', 'spread' /* 117/7152 */, 'tausch-abstand', 'tauschabstand', 'mindeststand', 'reststand', 'split guthaben', 'available coins'] /* 118/7259 */ /* 110/6460 */ /* 107/6160 + 108/6260 */,
      title: 'Geschenke, Coins & Diamanten',
      text: 'Geschenke gibt es nur im Live – dort kannst du sie an den Host oder Gäste schicken. Coins und Diamanten siehst du im Profil unter „Wallet“ – dort kannst du sie tauschen (auch mit Schnellbeträgen und Max = voller Stand), deine Buchungen sehen (mit Filter, Suche und CSV-Download) und im Shop mit Coins/Diamanten kaufen (mit Suche, Sortierung und „Nur bezahlbare“). Direkt dorthin geht es auch per #wallet, #shop oder #buchungen am Profil-Link. Wichtig und ehrlich: Echtgeld-Aufladen ist deaktiviert, solange kein Zahlungsanbieter angebunden ist – die Pakete im Shop sind nur deaktiviert sichtbar, es wird nichts abgebucht und nichts gutgeschrieben. Tausch und Kauf gelten erst nach Server-Bestätigung mit neuem Guthaben. Alle Coins und Diamanten sind benutzbar, beide auch als Bruchteil (z. B. 10,5) und mit Tausender-Punkten (z. B. 1.000) – auch Kleinstbeträge gehen komplett weg (Beträge gehen auch als ,5), angezeigt werden Coins gesamt, Diamanten gesamt und der Wert; Max tauscht alles, dein Stand darf 0 werden, nie negativ. Dein Guthaben aktualisiert sich im Profil automatisch und sanft im Hintergrund – du musst nichts manuell neu laden. Die Basis bleibt gratis; ⭐ Premium ist nur Extra (Profil hervorheben (⭐ Goldring), im Dating „Wer mag mich“ sehen; große Geschenke ab 500 Coins sind im Live als ⭐ gekennzeichnet und mit Coins sendbar, nicht Premium-gesperrt), nur mit Coins/Diamanten, Echtgeld ist aus und es verlängert sich nie automatisch.' },
    { id: 'premium', keys: ['premium', 'abo premium', 'wer mag mich', 'goldring', 'basis gratis', 'gratis basis', 'premium extra', 'premium kaufen', 'basis kostenlos', 'premium abgelaufen', 'premium nur extra', 'basis bleibt gratis', 'echtgeld aus', 'premium bis 0', 'premium volles guthaben', 'premium alles ausgeben'] /* 114/6855 */ /* 110/6460 */ /* 107/6160 + 108/6260 */,
      title: 'Premium',
      text: 'Die Basis bleibt gratis (Profil, Chat, Live). ⭐ Premium ist nur Extra: Profil hervorheben (⭐ Goldring) und im Dating unter „Wer mag mich“ sehen, wer dich mag. Große Geschenke ab 500 Coins sind im Live als ⭐ gekennzeichnet und mit Coins sendbar – nicht Premium-gesperrt. Premium gibt es im Shop nur mit Coins/Diamanten – dein voller Stand ist dafür benutzbar, er darf 0 werden (kein Schutz, kein Mindestguthaben). Echtgeld ist aus, es wird nichts abgebucht, und es verlängert sich nie automatisch. Filter-Extras gibt es nicht – Filter sind raus.' }, /* 118/7258 + 122/7649 */
    { id: 'dating', keys: ['dating', 'match', 'flirt', 'kennenlernen', 'partner'],
      title: 'Dating',
      text: 'Dating ist nur für Erwachsene (18+) und funktioniert erst, wenn du selbst ein Dating-Profil erstellt und deine Stadt nur im Dating zeigst – im Profil steht nie ein Standort und genaue Koordinaten werden nie gezeigt. Nach einem Match geht es nur per Sprachnachricht – Text gibt es im Dating nicht. Ohne eigenes Dating-Profil ist Dating unsichtbar – auch oben in der Navigation.' },
    { id: 'settings', keys: ['einstellung', 'passwort aendern', 'passwort ändern', 'sichtbarkeit', 'blockiert', 'abo', 'mitgliedschaft', 'sitzung', 'geraet', 'gerät', 'daten export', 'konto loeschen', 'konto löschen', 'deaktivieren', 'abmelden', 'verwarnung', 'einspruch'],
      title: 'Einstellungen & Konto',
      text: 'Im Profil unter „Einstellungen“ stellst du die Sichtbarkeit deines Kontos und die Stadt-Anzeige nur fürs Dating ein/aus (nie im Profil steht ein Standort), siehst Konto-Status und Verwarnungen (mit Einspruch), Blockierte (mit Suche und Entblocken), Abos/Mitgliedschaften und angemeldete Geräte (einzeln oder alle anderen auf einmal abmelden), änderst dein Passwort, exportierst deine Daten und meldest dich ab. Konto deaktivieren/löschen geht dort nur mit Passwort und Bestätigungswort (DEAKTIVIEREN bzw. LÖSCHEN).' },
    { id: 'firewall', keys: ['firewall', 'blockaden', '429', 'zu viele versuche', 'rate limit', 'rate-limit'],
      title: 'Firewall & Wartezeit',
      text: 'Den Firewall-Status und Blockaden sieht nur das berechtigte Admin-Konto in seinem eigenen Admin-Bereich im Profil – öffentlich und bei anderen Konten steht davon nichts, und Flivo kennt keine einzelnen Blockaden. Wenn „Zu viele Versuche“ kommt (429), nennt Flivanto ehrlich die Wartezeit und sperrt den Erneut-Knopf so lange – einfach warten und dann einmal erneut versuchen, nichts wurde in der Zeit als gespeichert bestätigt.' },
    { id: 'admin', keys: ['admin', 'moderator', 'rang', 'admin badge', 'admin-badge', 'abzeichen', 'admin erkennen', 'wer ist admin', 'admin modus', 'admin-modus', 'admin versteckt', 'admin schalter', 'admin-modus schalter', 'kein admin badge', 'sieht man admin', 'admin sehen', 'admin erkennbar'] /* 118/7259 */ /* 110/6460 */ /* 107/6160 + 108/6260 */,
      title: 'Admin-Bereich',
      text: 'Admin ist öffentlich nicht erkennbar: kein Abzeichen, kein Rang am Profil, und ob ein Konto Admin ist, sieht man ihm nicht an. Einen Admin-Bereich und den Schalter dafür gibt es nur im eigenen Profil des berechtigten Kontos, nie öffentlich und nie bei anderen.' },
    { id: 'support', keys: ['support', 'bug', 'bug melden', 'fehler melden', 'problem melden', 'fehler im profil', 'interner fehler', 'bug-report', 'bugreport', 'test-bot', 'testbot', 'meldung schreiben', 'hilfe fehler', 'support melden', 'meldung status', 'bug status', 'support status', 'profil laedt nicht', 'profil lädt nicht', 'zahlen strich', 'zahlen fehlen', 'meldung erledigt', 'fehlerbericht', 'fehler report', 'report schreiben', 'meldung senden', 'status unbekannt' /* 117/7155 */, 'bug behoben', 'beitraege laden nicht', 'beiträge laden nicht', 'profil zahlen', 'follower zahl falsch', 'support ticket', 'ticket status', 'meldung wo', 'bug report'] /* 118/7259 */ /* 111/6560 */ /* 110/6460 */ /* 107/6160 + 108/6260 + 109/6360 */,
      title: 'Support & Bug-Reports',
      text: 'Im Profil unter „Support & Bug-Reports“ (oder per #support am Profil-Link) schreibst du eine Meldung: Art wählen (Bug, Anmeldung, Wallet/Shop, Live, Chat, Spiele, Profil, Sonstiges), kurzer Titel, Beschreibung, was passiert ist. Sie landet im Support, und du siehst deine Meldungen dort mit Status: offen, wird geprüft, behoben oder geschlossen. Bitte keine Passwörter oder genaue Adresse in die Meldung schreiben. Ein angefangener Entwurf bleibt nur für dein Konto auf diesem Gerät erhalten, bis du ihn sendest. Test-Bots, die die Funktion prüfen, schreiben ihre eigene Meldung in diese Liste und sind überall als 🤖 Test-Bot gekennzeichnet (Name und Abzeichen) – kein Bot tut so, als wäre er ein Mensch oder Support, und kein Bot antwortet in deiner Meldung. Der Status deiner Meldungen aktualisiert sich automatisch und sanft im Hintergrund, solange du im Profil bist.' }, /* 117/7155 */
    { id: 'profile', keys: ['profil', 'bio', 'profilbild', 'banner', 'links', 'highlight', 'beitrag', 'beiträge', 'konto', 'account', 'banner verdeckt', 'profilbild verdeckt', 'banner aendern', 'banner ändern', 'highlight anpinnen', 'beitraege', 'zahlen im profil', 'zahlen aktualisieren', 'zahlen automatisch', 'follower zahl aktualisiert', 'zahlen live', 'profil zahlen neu laden', 'zahlen neu laden', 'zahlen flackern', 'flackern', 'zahlen automatisch aktualisieren', 'guthaben automatisch', 'support status automatisch'] /* 116/7058 */ /* 113/6759 */, /* 109/6360 */
      title: 'Profil',
      text: 'Im Profil siehst du Banner, Profilbild, Bio, Interessen, Links (wenn gespeichert) und deine echten Zahlen (Gefolgt/Follower/Videos/Likes/Kommentare) – Follower/Gefolgt antippen öffnet die echten Listen. Die Zahlen, dein Wallet-Guthaben und der Status deiner Support-Meldungen aktualisieren sich automatisch und sanft im Hintergrund, solange du im Profil bist – du musst nichts manuell neu laden; „–“ heißt unbekannt, nicht 0. Darunter stehen Beiträge, Highlights (bis zu 3 angepinnte eigene Videos), Empfohlen, Gelikt, Gemerkt, Privat. Über „Profil bearbeiten“ änderst du Name, Bio, Interessen, Stadt-/Entfernungs-Anzeige, Profilbild und Banner (antippen oder „Profilbild einrichten“, Bild auswählen oder direkt fotografieren, Zuschnitt mit Vorschau – ziehen, zoomen, drehen –, hochladen oder entfernen; gespeichert ist es erst nach Server-Bestätigung; das Bild wird lokal zugeschnitten/komprimiert, EXIF/GPS werden nicht mitgesendet) sowie bis zu 5 eigene Links (nur https://, keine Kurzlinks, die das Ziel verstecken, Domain ohne https:// wird ergänzt, mit Live-Vorschau/Testen, Name und Adresse, Reihenfolge änderbar; Video-Plattform-Links sind nicht möglich, andere öffnen in einem neuen Tab). Banner ist voll sichtbar und wird nicht vom Profilbild verdeckt (das sitzt darunter); beide kannst du direkt im Profilkopf antippen, und bei einem kurzen Ladefehler lädt das Bild automatisch erneut; offene Punkte der Profil-Stärke sind Knöpfe zum Einrichten. Spiele-Statistiken stehen dort nur für die 8 Spiele (Mensch ärgere Dich nicht, Vier gewinnt, Tic-Tac-Toe, Kniffel, Mau-Mau, Domino, Memory, Quiz) und nur mit echten Server-Zahlen. Darunter Wallet mit Buchungen, Shop, Einstellungen und Support & Bug-Reports: dort schreibst du eine Meldung (Art, Titel, Beschreibung), sie landet im Support und du siehst deine Meldungen mit Status (offen, wird geprüft, behoben, geschlossen). Test-Bots, die die Funktion prüfen, schreiben ihre eigene Meldung dort und sind überall als 🤖 Test-Bot gekennzeichnet – kein Bot tut so, als wäre er ein Mensch oder Support, und kein Bot antwortet in deiner Meldung. Direkt dorthin geht es per #support am Profil-Link. Im Shop, beim Tauschen, für Premium und für Geschenke im Live sind alle deine Coins und Diamanten benutzbar, Max ist der volle Stand. Deine Stadt wird nur im Dating gezeigt, wenn du das ausdrücklich einschaltest – nie im Profil. Admin ist öffentlich nicht erkennbar – es gibt kein sichtbares Admin-Abzeichen und keinen Rang am Profil.' },
    { id: 'friends', keys: ['freund', 'folgen', 'follower', 'posteingang', 'nachricht', 'inbox', 'freunde einladen', 'einladung wegmachen', 'einladen weg', 'einladung ausblenden', 'einladung wieder anzeigen', 'einladung kommt wieder', 'karte kommt wieder'] /* 119/7343 */,
      title: 'Freunde & Posteingang',
      text: 'Unter „Freunde“ findest du Leute, denen du folgst bzw. die dir folgen. Dort steht auch die Karte „Freunde einladen“: Sie teilt nur die echte Adresse flivanto.pages.dev (eine eigene Domain gibt es noch nicht). Mit „✕ Wegmachen“ machst du sie weg, und sie bleibt für dein Konto auf diesem Gerät weg, auch nach Neuladen – nur der ausdrückliche Knopf „Freunde einladen wieder anzeigen“ unter „Freunde“ zeigt sie wieder (wenn dein Browser Speichern blockiert, bleibt sie wenigstens für diese Sitzung weg und die App sagt das ehrlich). Im „Posteingang“ landen Aktivitäten und Nachrichten; ein rotes Zeichen zeigt Ungelesenes. Folge jemandem über „Folgen“ an seinem Profil.' },
    { id: 'create', keys: ['erstellen', 'starten', 'was kann ich machen', 'bereiche'],
      title: 'Starten & Bereiche',
      text: 'Einen eigenen Video-Upload gibt es nicht. Starte ein Live, geh in Chaträume (nur Sprachnachrichten), ins Dating (nur mit eigenem Dating-Profil, nur Sprachnachrichten) oder in den Spiele-Raum mit den 8 Spielen. Kommunikation außerhalb von Live und Spielen geht nur per Sprachnachricht.' },
    { id: 'games', keys: ['spiel', 'games', 'videochat'],
      title: 'Spiele & Videochat im Live',
      text: 'Die Live-Spiele sind Mehrspieler-Spiele: Mitspielen können Host und Gäste im Live, Zuschauer schauen zu und feuern an. Videochat läuft ebenfalls über die Live-/Gäste-Funktion – Kamera und Mikrofon müssen dafür erlaubt sein.' },
    { id: 'register', keys: ['registrier', 'anmeld', 'login', 'konto erstellen', 'bestaetig', 'bestätig', 'e-mail', 'email', 'passwort', '18', 'geburtstag', 'roboter'],
      title: 'Registrierung & Anmeldung',
      text: 'Es gibt zwei getrennte Wege: „Registrierung“ und „Anmeldung“. Bei der Registrierung brauchst du u. a. deinen Geburtstag (nur 18+) und musst „Ich bin kein Roboter“ anhaken. Danach bekommst du eine Bestätigungs-E-Mail; der Link darin meldet dich direkt in der App an. Anmelden geht mit E-Mail oder Benutzername, auch auf mehreren Geräten. Passwort vergessen? Nutze „Passwort vergessen“ bei der Anmeldung.' },
    { id: 'download', keys: ['download', 'herunterladen', 'apk', 'app installieren', 'app laden', 'ios app', 'iphone app', 'android app', 'csv', 'daten exportieren', 'export herunterladen', 'app herunterladen', 'lade ich die app', 'app downloaden', 'handy app', 'flivanto installieren', 'zum home-bildschirm', 'fake download', 'falsche apk', 'apk aus chat', 'app von anderer seite', 'von fremder seite', 'andere seite laden' /* 117/7158 */, 'app store flivanto', 'play store flivanto', 'app store', 'play store', 'google play', 'home bildschirm', 'safari home'] /* 118/7259 */ /* 114/6859 */ /* 111/6560 */,
      title: 'App-Download & deine Downloads',
      text: 'Die Android-App gibt es als APK nur direkt auf der echten Flivanto-Adresse flivanto.pages.dev zum Herunterladen – die Installation musst du auf dem Handy eventuell erst erlauben. Lade die APK nie von anderen Seiten oder aus Chats herunter, das kann Schadsoftware sein. Für iPhone/iOS gibt es noch keine App im App Store: Öffne flivanto.pages.dev in Safari, tippe auf Teilen und dann auf „Zum Home-Bildschirm“. Deine eigenen Downloads im Profil: Unter „Wallet“ → „Wallet-Buchungen“ lädst du die gezeigten Buchungen als CSV herunter, und unter „Einstellungen“ exportierst du mit „Meine Daten exportieren“ deine Daten als Datei. Beides entsteht nur aus deinen echten, geladenen Daten.' },
    { id: 'domain', keys: ['domain', 'adresse von flivanto', 'webseite', 'website', 'flivanto.de', 'flivanto.com', 'flivanto.app', 'pages.dev', 'echte adresse', 'bestaetigungsmail', 'bestätigungsmail', 'mail kommt nicht', 'e-mail kommt nicht', 'spam-ordner', 'junk', 'mail im spam', 'e-mail im spam', 'spam ordner', 'mail kommt nicht an', 'bestaetigung kommt nicht', 'mail spam', 'spam mail', 'bestaetigungsmail spam', 'bestätigungsmail spam', 'falsche domain', 'fake seite', 'echte webseite', 'fake domain', 'falsche adresse', 'echte domain'] /* 118/7259 */ /* 114/6859 */ /* 111/6560 */,
      title: 'Domain & Bestätigungsmail',
      text: 'Ehrlich: Flivanto hat noch keine eigene Domain. Die echte, aktuelle Adresse ist flivanto.pages.dev – nur dort meldest du dich an und lädst du die App herunter. Nur genau flivanto.pages.dev ist echt: Adressen wie flivanto.de, flivanto.com, flivanto.app, flivanto-de.com oder flivanto.pages.dev mit Anhang dahinter (z. B. flivanto.pages.dev.evil.com) gehören nicht zu Flivanto; gib dort nie dein Passwort ein, auch wenn eine Seite echt aussieht. Die Bestätigungs- und Passwort-E-Mail kann derzeit im Spam-/Junk-Ordner deines E-Mail-Postfachs landen – prüfe bitte auch dort, bevor du dich erneut registrierst.' },
    { id: 'safety', keys: ['melden', 'blockieren', 'sicherheit', 'privat', 'stadt', 'standort', 'sichtbarkeit', 'spam', 'spammt', 'spammer', 'werbung', 'betrug', 'phishing', 'fake account', 'fake-account', 'verdaechtiger link', 'verdächtiger link', 'betrueger', 'betrüger', 'abzocke', 'scam', 'passwort verlangt', 'geld verlangt'] /* 111/6560 */,
      title: 'Melden, Blockieren & Privatsphäre',
      text: 'Spam, Betrug oder störende Leute: Melde die Person bzw. den Inhalt und blockiere sie – dann kann sie dich nicht mehr anschreiben. Klicke keine verdächtigen Links in Chats oder Profilen an und lade nichts von Fremden herunter; die echte App gibt es nur auf flivanto.pages.dev. Flivanto fragt dich nie im Chat nach Passwort, Adresse oder Geld – wer das tut, ist ein Betrüger, auch wenn er sich „Admin“ oder „Support“ nennt (Admins sind öffentlich nicht erkennbar). Deine Stadt wird automatisch erkannt, ist nicht änderbar und wird nur im Dating und nur mit deiner ausdrücklichen Erlaubnis gezeigt, nie im Profil; fürs Dating muss der grobe Standort aktiv sein, genaue Koordinaten sieht niemand. Gib in Chats keine privaten Daten wie Adresse oder Passwort weiter – auch nicht an Flivo.' },
    { id: 'interact', keys: ['herz', 'like', 'kommentar', 'merken', 'teilen', 'sound'],
      title: 'Herzen, Merken, Teilen',
      text: 'Im Live tippst du Herzen direkt aufs Bild. Kommentare gehen nur als Sprachnachricht 🎙️ – Text-Kommentare gibt es nicht; unter deinen Beiträgen im Profil nimmst du Sprach-Kommentare auf und sendest sie erst nach Vorschau und Server-Bestätigung.' }
  ];

  function findHelp(q) {
    /* 123/7750: Fake-Domain auch 'flivanto . de',
       'flivanto[.]de', Unicode-Punkt erkennen. */
    q = String(q || '')
      .replace(/[\u3002\uff0e\u2024]/g, '.')
      .replace(/\[\.\]|\(\.\)/g, '.')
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
    if (/\b(support|bug|fehler melden|bugreport|bug-report|fehlerbericht|fehler report)\b/.test(q) ||
        /meldung (schreiben|senden|status)/.test(q)) {
      return byId('support');
    }
    /* 117/7156+7159: Admin-Badge-/Fake-Domain-/Mail-Spam-
       Absicht schlaegt Premium/Download/Register-Summe. */
    if (/(admin|owner|chef|boss|inhaber)/.test(q) &&
        /(badge|abzeichen|erkennen|schalter|versteckt|rang|oeffentlich|öffentlich)/.test(q)) { /* 121/7549 */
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
    /* 123/7749: Filter-Extras gibt es nicht (Filter
       sind raus) - nicht bei Wallet/Shop landen.
       Shop-Suche/Sortierung ist kein Filter-Extra. */
    if (/(gesichts|beauty|face)[- ]?filter|filter.*(kaufen|extra|premium|gibt es)|premium.*filter/.test(q)) {
      return byId('premium');
    }
    if (/\bpremium\b/.test(q)) return byId('premium');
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
    if (has(q, ['video idee', 'videoidee', 'idee fuer ein video', 'idee für ein video', 'content idee', 'was soll ich posten', 'video machen'])) {
      return 'Hier sind Video-Ideen als Vorschläge (such dir aus, was zu dir passt):\n' +
        '• „Mein Tag in 30 Sekunden“ – kurze Clips vom Morgen bis Abend.\n' +
        '• Ehrlicher Test: ein Produkt/eine Challenge ausprobieren und ehrlich bewerten.\n' +
        '• Vorher/Nachher: Zimmer, Outfit, Frisur oder Training.\n' +
        '• Frage an die Community stellen und die besten Antworten im nächsten Video zeigen.\n' +
        '• Kleiner Sketch aus dem Alltag, den viele kennen.\n' +
        'Sag mir dein Thema (z. B. Musik, Comedy, Sport), dann grenze ich es ein. Titel + 2–5 Hashtags nicht vergessen.';
    }
    if (has(q, ['live idee', 'idee fuer live', 'idee für live', 'live machen', 'was im live'])) {
      return 'Live-Ideen als Vorschläge:\n• Fragerunde mit deinen Zuschauern.\n• Gäste einladen und ein Live-Spiel zusammen spielen.\n• Musik-/Song-Wünsche aus dem Chat.\n• Gemeinsam ein Video schauen und darüber reden (nur eigene/erlaubte Inhalte).\nKündige das Live vorher in einem kurzen Video an, dann kommen mehr Leute.';
    }
    if (has(q, ['hashtag', 'titel fuer', 'titel für', 'beschreibung fuer mein', 'beschreibung für mein'])) {
      var userVideo = parseUserVideo(original);
      var topic = userVideo && (userVideo.title || userVideo.description);
      if (!topic) {
        return 'Gerne – aber ehrlich: Ohne zu wissen, worum dein Video geht, würde ich nur raten. Schreib mir kurz den Titel oder worum es geht (z. B. „Titel: Mein Training, es geht um Kraftsport“), dann schlage ich Beschreibung und Hashtags vor.';
      }
      return 'Vorschlag zu „' + topic + '“ (nur ein Textvorschlag, passe ihn an):\n' +
        'Beschreibung: ' + topic + ' – schaut rein und sagt mir eure Meinung in den Kommentaren! ❤️\n' +
        'Hashtags: #Flivanto #' + topic.split(/\s+/).slice(0, 2).join(' #').replace(/[^#\wäöüÄÖÜß ]/g, '') + ' #Community\n' +
        'Mehr als 5 Hashtags lohnen sich meist nicht.';
    }
    /* 116/7055: 'Support Nachricht schreiben' ist keine
       Dating-Nachricht-Idee. */
    if (!/support|bug/.test(q) &&
        has(q, ['nachricht schreiben', 'was soll ich schreiben', 'anschreiben', 'dating nachricht'])) {
      return 'Ein ehrlicher, druckfreier Vorschlag (in deinen Worten anpassen):\n' +
        '„Hey, ich fand dein Profil sympathisch. Ich suche erstmal nette Gespräche ohne Druck – magst du dich ein bisschen austauschen?“\n' +
        'Tipp: Geh auf etwas Konkretes aus dem Profil ein und akzeptiere ein Nein oder keine Antwort respektvoll.';
    }
    if (has(q, ['geschenk idee', 'geschenkidee', 'geburtstag'])) {
      return 'Geschenk-Ideen als Vorschläge: etwas Persönliches (Foto, handgeschriebene Karte), ein gemeinsames Erlebnis (Essen, Ausflug), oder – im Flivanto-Live – ein Geschenk an die Person, wenn sie gerade live ist. Sag mir, für wen und ungefähr welches Budget, dann wird es genauer. Echte Preise kann ich offline nicht prüfen.';
    }
    if (has(q, ['tagesplan', 'tag planen', 'was soll ich heute', 'langeweile', 'mir ist langweilig'])) {
      return 'Vorschlag für heute (anpassen, wie es passt):\n• Vormittag: Bewegung an der frischen Luft.\n• Mittag: etwas Leckeres kochen oder holen.\n• Nachmittag: ein kurzes Flivanto-Video aufnehmen oder ein Live anschauen.\n• Abend: mit Freunden schreiben oder ein Live-Spiel spielen.\nWillst du eher Action, Ruhe oder Leute treffen?';
    }
    return null;
  }

  /* ---------- Video-Fragen: nur aus vorhandenen Daten ---------- */
  function videoSummary(video) {
    var parts = [];
    if (video.title) parts.push('Titel: „' + video.title + '“');
    if (video.author) parts.push('Von: ' + video.author);
    if (video.description) parts.push('Beschreibung: ' + video.description);
    if (video.tags) parts.push('Hashtags: ' + video.tags);
    if (video.category) parts.push('Kategorie: ' + video.category);
    var counts = [];
    if (video.views != null) counts.push(fmtNum(video.views) + ' Aufrufe');
    if (video.likes != null) counts.push(fmtNum(video.likes) + ' Herzen');
    if (video.comments != null) counts.push(fmtNum(video.comments) + ' Kommentare');
    if (counts.length) parts.push('Zahlen: ' + counts.join(', '));
    return parts.join('\n');
  }

  function missingVideoText() {
    return 'Ehrlich: Ich habe gerade keine Daten zum aktuell angesehenen Video – der Feed hat mir Titel/Autor/Beschreibung nicht übergeben, und ich kann das Video selbst nicht sehen oder hören. Ich erfinde deshalb nichts.\n' +
      'Schreib mir kurz Titel und/oder Beschreibung (z. B. „Titel: …, Beschreibung: …“), dann beantworte ich deine Frage dazu. Oder stelle mir eine Frage zu Flivanto-Funktionen bzw. eine Ideen-Frage.';
  }

  function videoAnswer(question, q, video) {
    if (!video || !video.hasData) {
      return { text: missingVideoText(), kind: 'missing-video', needsVideoInfo: true };
    }
    var note = '\n(Ich nutze nur die vorhandenen Angaben zum Video – sehen/hören kann ich es nicht.)';
    if (has(q, ['worum geht', 'zusammenfassung', 'fass zusammen'])) {
      return { text: 'Das weiß ich aus den vorhandenen Angaben zu dem Video, das du gerade ansiehst:\n' +
        videoSummary(video) + note, kind: 'video' };
    }
    if (has(q, ['wer hat', 'von wem', 'autor', 'gepostet', 'hochgeladen', 'account', 'creator'])) {
      return { text: video.author
        ? 'Das Video ist von ' + video.author + '.' + note
        : 'Ehrlich: Ein Autor ist zu diesem Video nicht angegeben – das weiß ich nicht.' + note, kind: 'video' };
    }
    if (has(q, ['wie heisst', 'wie heißt', 'titel'])) {
      return { text: video.title
        ? 'Der Titel lautet: „' + video.title + '“.' + note
        : 'Ehrlich: Ein Titel ist zu diesem Video nicht angegeben.' +
          (video.description ? ' Die Beschreibung lautet: ' + video.description : '') + note, kind: 'video' };
    }
    if (has(q, ['beschreibung', 'was steht', 'caption'])) {
      return { text: video.description
        ? 'Die Beschreibung lautet: ' + video.description + note
        : 'Ehrlich: Eine Beschreibung ist zu diesem Video nicht angegeben.' +
          (video.title ? ' Der Titel lautet: „' + video.title + '“.' : '') + note, kind: 'video' };
    }
    if (has(q, ['hashtag', 'tags', 'schlagwort'])) {
      return { text: video.tags
        ? 'Die Hashtags sind: ' + video.tags + note
        : 'Ehrlich: Hashtags sind zu diesem Video nicht angegeben.', kind: 'video' };
    }
    if (has(q, ['wie viele', 'aufrufe', 'views', 'herzen', 'likes', 'kommentare'])) {
      var counts = [];
      if (video.views != null) counts.push(fmtNum(video.views) + ' Aufrufe');
      if (video.likes != null) counts.push(fmtNum(video.likes) + ' Herzen');
      if (video.comments != null) counts.push(fmtNum(video.comments) + ' Kommentare');
      return { text: counts.length
        ? 'Die übergebenen Zahlen: ' + counts.join(', ') + '. (Stand der übergebenen Daten, nicht live geprüft.)'
        : 'Ehrlich: Zahlen wie Aufrufe oder Herzen wurden mir zu diesem Video nicht übergeben – die erfinde ich nicht.', kind: 'video' };
    }
    if (has(q, ['was passiert', 'was sieht man', 'was hoert man', 'was hört man', 'szene', 'dialog', 'gesprochen', 'musik', 'song', 'lied', 'wo ist das', 'ort', 'person'])) {
      return { text: 'Das kann ich ehrlich nicht beantworten: Ich kann das Video nicht sehen oder hören und kenne nur die Angaben dazu.\n' +
        videoSummary(video) + '\nWenn du mir beschreibst, was du siehst/hörst, helfe ich dir damit weiter.', kind: 'video' };
    }
    /* Allgemeine Frage zum Video / Zusammenfassung: nur Metadaten. */
    return { text: 'Das weiß ich aus den vorhandenen Angaben zu dem Video, das du gerade ansiehst:\n' +
      videoSummary(video) + note +
      '\nFrag mich gern gezielt nach Titel, Autor, Beschreibung oder Hashtags.', kind: 'video' };
  }

  function isVideoQuestion(q) {
    /* Snapshot 59 (1376): Wortgrenzen - 'Admin-Bereich sehen'
       enthaelt als Teilstring 'ich sehe' und landete faelschlich
       bei den Video-Fragen statt in der Admin-Hilfe. */
    if (/\b(ich sehe|was sehe ich|was schaue ich|gerade ansehe|gerade anschaue)\b/.test(q) &&
        !/\b(profil|admin|wallet|shop|dating|freunde|posteingang|einstellungen)\b/.test(q)) {
      return true;
    }
    return has(q, [
      'dieses video', 'diesem video', 'das video', 'aktuelles video', 'aktuelle video',
      'worum geht', 'zusammenfassung', 'fass zusammen', 'wer hat das', 'von wem ist',
      'wie heisst das', 'wie heißt das'
    ]) || (has(q, ['video']) && has(q, ['titel', 'beschreibung', 'autor', 'hashtag', 'wer', 'was', 'worum', 'wie viele']));
  }

  /* ---------- Hauptlogik ---------- */
  var SUGGESTIONS = [
    'Worum geht es in diesem Video?',
    'Wie starte ich ein Live?',
    'Wie funktioniert Dating?',
    'Plane mir einen Urlaub'
  ];

  function answer(question, context) {
    context = context || {};
    var original = str(question);
    var q = normText(original);
    var result = { text: '', kind: 'unknown', video: null, needsVideoInfo: false, suggestions: SUGGESTIONS.slice() };

    if (!original) {
      result.text = 'Schreib mir einfach deine Frage – z. B. zum Video, das du gerade ansiehst, zu einer Flivanto-Funktion oder eine Ideen-Frage wie „Plane mir einen Urlaub“.';
      result.kind = 'empty';
      return result;
    }

    /* Vom Nutzer selbst angegebene Video-Daten haben Vorrang und werden
       als solche gekennzeichnet – nichts wird dazuerfunden. */
    var userVideo = parseUserVideo(original);
    var video = userVideo || (context.video ? normalizeVideo(context.video) : getCurrentVideo());
    result.video = video;

    if (has(q, ['wer bist du', 'was bist du', 'bist du eine ki', 'bist du echt', 'dein name'])) {
      result.kind = 'about';
      result.text = 'Ich bin Flivo, der eingebaute Assistent von Flivanto. Ehrlich: Ich bin kein großes Online-KI-Modell, sondern eine lokale Logik auf deinem Gerät – ohne Internet, ohne Kosten. Ich helfe dir mit den Angaben zum Video, das du gerade ansiehst (wenn der Feed sie mir übergibt), mit Erklärungen zu Flivanto-Funktionen und mit Ideen/Plänen als Textvorschlägen. Was ich nicht weiß, sage ich ehrlich, statt es zu erfinden.';
      return result;
    }
    /* 116/7055: Begrussung/Dank nur pur - 'Hallo, wie
       tausche ich alles bis 0?' ist eine Wallet-Frage und
       darf nicht mit nur 'Hallo' beantwortet werden. */
    if (/^(hi|hallo|hey|moin|servus|guten (tag|morgen|abend))[!.\s]*$/.test(q)) {
      result.kind = 'greeting';
      result.text = 'Hallo! 👋 Ich bin Flivo. Frag mich zum Video, das du gerade ansiehst, zu Flivanto-Funktionen (z. B. Live, Dating, Geschenke) oder bitte mich um Ideen, z. B. einen Urlaubsplan.';
      return result;
    }
    if (/^(vielen )?dank(e|eschoen|eschön)?[!.\s]*$/.test(q)) {
      result.kind = 'thanks';
      result.text = 'Gerne! 😊 Wenn du noch etwas brauchst – einfach fragen.';
      return result;
    }

    /* Ehrliche Grenzen: keine Live-/Internet-Daten. */
    if (has(q, ['wetter', 'nachrichten', 'news', 'aktien', 'boerse', 'börse', 'flugpreis', 'hotelpreis', 'oeffnungszeiten', 'öffnungszeiten', 'stau', 'fahrplan'])) {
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

    /* Video-Fragen (auch wenn Nutzer gerade Titel/Beschreibung genannt hat). */
    if (isVideoQuestion(q) || (userVideo && has(q, ['video', 'titel', 'beschreibung', 'worum', 'zusammen']))) {
      var va = videoAnswer(original, q, video);
      result.text = va.text; result.kind = va.kind; result.needsVideoInfo = !!va.needsVideoInfo;
      if (userVideo && !result.needsVideoInfo) {
        result.text += '\n(Diese Angaben hast du mir gerade selbst gegeben.)';
      }
      return result;
    }

    /* Ideen/Planung vor Hilfe, damit „Urlaub planen“ nicht in Hilfe landet. */
    var idea = ideaAnswer(original, q);
    if (idea) { result.kind = 'idea'; result.text = idea; return result; }
    if (has(q, ['idee', 'ideen', 'plane', 'planen', 'plan fuer', 'plan für', 'vorschlag', 'vorschlaege', 'vorschläge'])) {
      result.kind = 'idea';
      result.text = 'Gerne! Wofür brauchst du Ideen – Urlaub/Reise, ein eigenes Video, ein Live, eine Nachricht oder einen Tagesplan? Schreib mir kurz das Thema (und gern Ziel/Dauer/Budget), dann mache ich dir einen konkreten Vorschlag. Ehrlich vorab: Das sind Textvorschläge von mir, keine echten Preise oder Buchungen.';
      return result;
    }

    /* Hilfe zu Flivanto-Funktionen. */
    var help = findHelp(q);
    if (help || has(q, ['hilfe', 'wie geht', 'wie funktioniert', 'erklaer', 'erklär', 'was kann flivanto', 'funktionen'])) {
      result.kind = 'help';
      result.text = help
        ? help.title + ':\n' + help.text
        : 'Ich erkläre dir gern die Flivanto-Funktionen: Feed & Entdecken, Live starten, Geschenke/Coins/Diamanten, Dating, Profil, Freunde & Posteingang, Video erstellen, Spiele/Videochat, Registrierung & Anmeldung, Melden/Blockieren. Wonach genau suchst du?';
      return result;
    }

    result.text = 'Das weiß ich ehrlich nicht sicher – ich bin eine lokale Logik ohne Internet und erfinde keine Antworten. Am besten kann ich:\n' +
      '• Fragen zum Video beantworten, das du gerade ansiehst (aus Titel/Autor/Beschreibung, wenn vorhanden)\n' +
      '• Flivanto-Funktionen erklären (Live, Dating, Geschenke, Profil …)\n' +
      '• Ideen und Pläne als Vorschläge machen (z. B. Urlaub, Video-Idee)\n' +
      'Formuliere deine Frage gern in eine dieser Richtungen um.';
    return result;
  }

  /* ---------- optionale UI (nur wenn Container vorhanden) ---------- */
  var ui = null;

  function updateVideoHint() {
    if (!ui || !ui.hint) return;
    var video = getCurrentVideo();
    ui.hint.textContent = video && video.hasData
      ? '🎬 Aktuelles Video bekannt: ' + (video.title || video.description || video.author || '')
      : '🎬 Kein aktuelles Video übergeben – für Video-Fragen bitte Titel/Beschreibung nennen.';
  }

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
    var hint = doc.createElement('div'); hint.id = 'flivo-video-hint'; hint.className = 'flivo-hint';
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
    box.appendChild(hint); box.appendChild(log);
    box.appendChild(suggestions); box.appendChild(form);
    root.appendChild(box);
    ui = { root: root, log: log, hint: hint, input: input, suggestions: suggestions };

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
      var doAnswer = function (video) {
        var res = answer(question, video ? { video: video } : {});
        addMsg(res.text, 'bot');
        renderSuggestions(res.suggestions);
        updateVideoHint();
      };
      if (opts.fetchIfId) {
        resolveCurrentVideo({ fetchIfId: true, apiBase: opts.apiBase }).then(doAnswer);
      } else {
        doAnswer(null);
      }
    }
    form.addEventListener('submit', function (ev) { ev.preventDefault(); ask(input.value); });

    addMsg('Hallo! 👋 Ich bin Flivo, dein Flivanto-Assistent. Ich arbeite ehrlich und lokal: Fragen zum aktuellen Video beantworte ich nur aus echten Angaben (Titel/Autor/Beschreibung), Flivanto-Funktionen erkläre ich dir, und Ideen/Pläne mache ich als Vorschläge.', 'bot');
    renderSuggestions(SUGGESTIONS);
    updateVideoHint();
    return root;
  }

  /* ---------- Events vom Feed / aus iframes entgegennehmen ---------- */
  function listen() {
    if (!global.addEventListener) return;
    EVENT_NAMES.forEach(function (name) {
      global.addEventListener(name, function (ev) {
        var detail = ev && ev.detail;
        var raw = detail && (detail.video || detail);
        if (raw && typeof raw === 'object') setCurrentVideo(raw, { announce: false });
      });
    });
    global.addEventListener('message', function (ev) {
      try {
        if (ev.origin && global.location && ev.origin !== global.location.origin) return;
        var data = ev.data;
        if (data && (data.type === EVENT_NAMES[0] || data.type === EVENT_NAMES[1]) && data.video) {
          setCurrentVideo(data.video, { announce: false });
        }
      } catch (e) { /* fremde/fehlerhafte Nachrichten ignorieren */ }
    });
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
    normalizeVideo: normalizeVideo,
    parseUserVideo: parseUserVideo,
    getCurrentVideo: getCurrentVideo,
    setCurrentVideo: setCurrentVideo,
    clearCurrentVideo: clearCurrentVideo,
    fetchVideoById: fetchVideoById,
    resolveCurrentVideo: resolveCurrentVideo,
    HELP_TOPICS: HELP.map(function (h) { return { id: h.id, title: h.title }; }),
    SUGGESTIONS: SUGGESTIONS.slice(),
    STORAGE_KEY: STORAGE_KEY,
    EVENT_NAME: EVENT_NAMES[0]
  };

  global.FlivoAssistant = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
