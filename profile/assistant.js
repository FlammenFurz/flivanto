/* Flivanto - Flivo Assistent (Snapshot 132, KI9 (8681-8690))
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
      text: 'Das gibt es in Flivanto nicht mehr – Beiträge/Highlights, Feed, Create-Menü, extra Videochat, Social-Login, eigene Videos, YouTube, Vorlagen und Textchat außerhalb von Live/Spielen sind entfernt. Kern bleibt: Dating, Chat, Live, Spiele, Profil, Wallet, Geschenke, Support, Admin und News. Anmelden geht nur mit E-Mail oder Benutzername; Chat/Dating nur per Sprachnachricht, in Live und Spielen geht Text oder Voice.' },
    { id: 'news', keys: ['news', 'neuigkeiten', 'was ist neu', 'updates'],
      title: 'News',
      text: 'Die News stehen im News-Bereich der App – dort steht, was sich in Flivanto geändert hat (was entfernt, hinzugefügt oder repariert wurde).' },
    { id: 'live', keys: ['live starten', 'live gehen', 'livestream', 'live'],
      title: 'Live gehen',
      text: 'Tippe unten auf „Live“, gib deinem Live einen Titel und starte es mit dem großen Live-Button. Im Live kannst du Gäste dazuholen (bis zu 20 Leute im Raster), chatten und Spiele spielen. Kamera/Mikrofon musst du im Browser bzw. in der App erlauben, sonst bleibt das Bild schwarz.' },
    { id: 'gifts', keys: ['geschenk', 'gift', 'coins', 'diamant', 'shop', 'aufladen', 'kaufen', 'guthaben', 'wallet', 'paypal', 'stripe', 'echtgeld', 'kreditkarte', 'sepa', 'klarna', 'tauschen', 'max', 'alles benutzen', 'alles ausgeben', 'ausgeben bis 0', 'bis 0 ausgeben', 'kein schutz', 'geschuetzt', 'geschützt', 'floor', 'mindestguthaben', 'restguthaben', 'max alles', 'guthaben leer', 'stand 0', 'coins leer', 'diamanten leer', 'wallet max', 'alles tauschen', 'rest 0', 'tausche', 'bis 0', 'bis null', 'auf null', 'stand null', 'komplett tauschen', 'alles weg', 'spread' /* 117/7152 */, 'tausch-abstand', 'tauschabstand', 'mindeststand', 'reststand', 'split guthaben', 'available coins', 'wallet overflow', 'overflow', 'guthaben-limit', 'guthaben limit', 'limit erreicht', 'zu gross tauschen', 'zu groß tauschen', 'wallet_limit', 'schutzgrenze'] /* 129/8341 */ /* 118/7259 */ /* 110/6460 */ /* 107/6160 + 108/6260 */,
      title: 'Geschenke, Coins & Diamanten',
      text: 'Geschenke gibt es nur im Live – dort kannst du sie an den Host oder Gäste schicken. Coins und Diamanten siehst du im Profil unter „Wallet“ – dort kannst du sie tauschen (auch mit Schnellbeträgen und Max = voller Stand), deine Buchungen sehen (mit Filter, Suche und CSV-Download) und im Shop mit Coins/Diamanten kaufen (mit Suche, Sortierung und „Nur bezahlbare“). Direkt dorthin geht es auch per #wallet, #shop oder #buchungen am Profil-Link. Wichtig und ehrlich: Echtgeld-Aufladen ist deaktiviert, solange kein Zahlungsanbieter angebunden ist – die Pakete im Shop sind nur deaktiviert sichtbar, es wird nichts abgebucht und nichts gutgeschrieben. Tausch und Kauf gelten erst nach Server-Bestätigung mit neuem Guthaben. Alle Coins und Diamanten sind benutzbar, beide auch als Bruchteil (z. B. 10,5) und mit Tausender-Punkten (z. B. 1.000) – auch Kleinstbeträge gehen komplett weg (Beträge gehen auch als ,5), angezeigt werden Coins gesamt, Diamanten gesamt und der Wert; Max tauscht alles, dein Stand darf 0 werden, nie negativ – es gibt keine Schutzgrenze und kein Mindestguthaben. Nur ein echtes Guthaben-Limit gibt es: Passt die Gutschrift nicht mehr in die Zielwährung (Overflow), wird ehrlich nichts getauscht und dein Stand bleibt unverändert; dann einfach einen kleineren Betrag tauschen. Dein Guthaben aktualisiert sich im Profil automatisch und sanft im Hintergrund – du musst nichts manuell neu laden. Die Basis bleibt gratis; ⭐ Premium ist nur Extra (Profil hervorheben (⭐ Goldring), im Dating „Wer mag mich“ sehen; große Geschenke ab 500 Coins sind im Live als ⭐ gekennzeichnet und mit Coins sendbar, nicht Premium-gesperrt), nur mit Coins/Diamanten, Echtgeld ist aus und es verlängert sich nie automatisch.' },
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
    { id: 'support', keys: ['support', 'bug', 'bug melden', 'fehler melden', 'problem melden', 'fehler im profil', 'interner fehler', 'bug-report', 'bugreport', 'test-bot', 'testbot', 'meldung schreiben', 'hilfe fehler', 'support melden', 'meldung status', 'bug status', 'support status', 'profil laedt nicht', 'profil lädt nicht', 'zahlen strich', 'zahlen fehlen', 'meldung erledigt', 'fehlerbericht', 'fehler report', 'report schreiben', 'meldung senden', 'status unbekannt' /* 117/7155 */, 'bug behoben', 'profil zahlen', 'follower zahl falsch', 'support ticket', 'ticket status', 'meldung wo', 'bug report'] /* 118/7259 */ /* 111/6560 */ /* 110/6460 */ /* 107/6160 + 108/6260 + 109/6360 */,
      title: 'Support & Bug-Reports',
      text: 'Im Profil unter „Support & Bug-Reports“ (oder per #support am Profil-Link) schreibst du eine Meldung: Art wählen (Bug, Anmeldung, Wallet/Shop, Live, Chat, Spiele, Profil, Sonstiges), kurzer Titel, Beschreibung, was passiert ist. Sie landet im Support, und du siehst deine Meldungen dort mit Status: offen, wird geprüft, behoben oder geschlossen. Bitte keine Passwörter oder genaue Adresse in die Meldung schreiben. Ein angefangener Entwurf bleibt nur für dein Konto auf diesem Gerät erhalten, bis du ihn sendest. Test-Bots, die die Funktion prüfen, schreiben ihre eigene Meldung in diese Liste und sind überall als 🤖 Test-Bot gekennzeichnet (Name und Abzeichen) – kein Bot tut so, als wäre er ein Mensch oder Support, und kein Bot antwortet in deiner Meldung. Der Status deiner Meldungen aktualisiert sich automatisch und sanft im Hintergrund, solange du im Profil bist.' }, /* 117/7155 */
    { id: 'profile', keys: ['profil', 'bio', 'profilbild', 'banner', 'links', 'konto', 'account', 'banner verdeckt', 'profilbild verdeckt', 'banner aendern', 'banner ändern', 'zahlen im profil', 'zahlen aktualisieren', 'zahlen automatisch', 'follower zahl aktualisiert', 'zahlen live', 'profil zahlen neu laden', 'zahlen neu laden', 'zahlen flackern', 'flackern', 'zahlen automatisch aktualisieren', 'guthaben automatisch', 'support status automatisch'] /* 116/7058 */ /* 113/6759 */, /* 109/6360 */
      title: 'Profil',
      text: 'Im Profil siehst du Banner, Profilbild, Bio, Interessen, Links (wenn gespeichert) und deine echten Zahlen (Gefolgt/Follower) – Follower/Gefolgt antippen öffnet die echten Listen. Die Zahlen, dein Wallet-Guthaben und der Status deiner Support-Meldungen aktualisieren sich automatisch und sanft im Hintergrund, solange du im Profil bist – du musst nichts manuell neu laden; „–“ heißt unbekannt, nicht 0. Über „Profil bearbeiten“ änderst du Name, Bio, Interessen, Stadt-/Entfernungs-Anzeige, Profilbild und Banner (antippen oder „Profilbild einrichten“, Bild auswählen oder direkt fotografieren, Zuschnitt mit Vorschau – ziehen, zoomen, drehen –, hochladen oder entfernen; gespeichert ist es erst nach Server-Bestätigung; das Bild wird lokal zugeschnitten/komprimiert, EXIF/GPS werden nicht mitgesendet) sowie bis zu 5 eigene Links (nur https://, keine Kurzlinks, die das Ziel verstecken, Domain ohne https:// wird ergänzt, mit Live-Vorschau/Testen, Name und Adresse, Reihenfolge änderbar; Video-Plattform-Links sind nicht möglich, andere öffnen in einem neuen Tab). Banner ist voll sichtbar und wird nicht vom Profilbild verdeckt (das sitzt darunter); beide kannst du direkt im Profilkopf antippen, und bei einem kurzen Ladefehler lädt das Bild automatisch erneut; offene Punkte der Profil-Stärke sind Knöpfe zum Einrichten. Spiele-Statistiken stehen dort nur für die 8 Spiele (Mensch ärgere Dich nicht, Vier gewinnt, Tic-Tac-Toe, Kniffel, Mau-Mau, Domino, Memory, Quiz) und nur mit echten Server-Zahlen. Darunter Wallet mit Buchungen, Shop, Einstellungen und Support & Bug-Reports: dort schreibst du eine Meldung (Art, Titel, Beschreibung), sie landet im Support und du siehst deine Meldungen mit Status (offen, wird geprüft, behoben, geschlossen). Test-Bots, die die Funktion prüfen, schreiben ihre eigene Meldung dort und sind überall als 🤖 Test-Bot gekennzeichnet – auch an Namen wie TestBot1 bis TestBot50 erkennst du sie; das sind keine echten Menschen, sie nehmen nicht am Dating teil, kein Bot tut so, als wäre er ein Mensch oder Support, und kein Bot antwortet in deiner Meldung. Direkt dorthin geht es per #support am Profil-Link. Im Shop, beim Tauschen, für Premium und für Geschenke im Live sind alle deine Coins und Diamanten benutzbar, Max ist der volle Stand. Deine Stadt wird nur im Dating gezeigt, wenn du das ausdrücklich einschaltest – nie im Profil. Admin ist öffentlich nicht erkennbar – es gibt kein sichtbares Admin-Abzeichen und keinen Rang am Profil.' },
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
    if (/\b(support|bug|fehler melden|bugreport|bug-report|fehlerbericht|fehler report)\b/.test(q) ||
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
