/* Snapshot156 KI22 (13111-13120): Thread-Titel/Aria folgt
   Name oben, Platzhalter nennt Ziel, Limit/Over sichtbar,
   Voice-Titel folgt Zustand, Vorschau ersetzt Text-Pille.
   Snapshot153 KI10 (11991-12000): Chat Text/Voice/Wellenform/
 Tempo/Name oben. 11991 Offline-Queue Codepoints statt UTF-16
 (Emoji-Text parkbar, Raum 500/Einzel+Match 1000), Zukunfts-
 Eintraege verfallen. 11992 Vorschau wird erst nach echt
 gestarteter Aufnahme ersetzt (Mikro-Fehler loescht sie nicht).
 11993 Wellenform alle Kanaele, Cache-Fehler loescht nie
 neueren Eintrag, Pending ehrlich flach. 11994 Tempo-Knopf
 sofort im Player, Rate+Fokus ueberleben Re-Render, Aria mit
 aktuellem Tempo. 11995 Name oben: @name/Avatar-Wechsel ohne
 Anzeigename-Wechsel zieht Kopf/Meta/Aria mit, Gruppen-Initiale
 als Graphem. Version unveraendert, nicht veroeffentlicht. */
/* Snapshot149 KI3 (10321-10330): Chat WhatsApp kompakt.
 10321 Kopf repariert (4x head/3x title/ui156.css 4x raus,
 Charset zuerst, Refs ?v=152), 10322 Klappbereich standard
 ZU Bestand, 10323 Gruppe nur kleines + Bestand, 10324
 Name oben: Umbenennen zieht Titel-Aria (Match/Freund) +
 Freund-Meta (@name) mit, 10325 Text+Voice Composer
 Bestand, 10326 Wellenform: Cache auch fuer lange
 Data-URLs (Hash-Schluessel, gedeckelt), Balken decken
 ganzes Audio ab, Observer endet bei entferntem Player,
 10327 Melden: neues Ziel = Grund/Ergaenzung leer (keine
 fremde alte Ergaenzung), 10328 Blockieren Bestand,
 10329 schmaler Voice-Player ohne Ueberlauf (CSS),
 10330 Tests. Ziel 2027.01.02-145, nicht veroeffentlicht,
 keine Fake-Nutzer/Chats. Backend unveraendert. */
/* Snapshot148 KI2 (10211-10220): Dating-Iframe/Entdecken/
   Matches/Swipe/Undo/Filter geprueft, kein Endlos-Laden
   (Lightbox 12s-Timeout+Retry), 50 TEST nur Haupt-Admin+
   Modus, Bots nie echtes Dating, Standort grob nur Swipe,
   Profilbild-Lupe mit Zoom (Dating-Fotos + Profil-Sheet).
   Shell-Duplikate (Topbar/Suche/Entdecken) in index.html weg. */
/* Snapshot 148/KI4 (10231-10240): Chat WhatsApp kompakt.
 10231 Liste Einzel+Gruppen kompakt Bestand, 10232 Klapp-
 bereich standard ZU auch nach Tab-Rueckkehr (Suche/Filter/
 Meldungen/Support drin), 10233 Gruppe nur kleines +,
 10234 Name+Avatar oben Raum/Match/Freund inkl. Umbenennen
 (Meta/Aria mit), 10235 Text+Voice alle Composer Bestand,
 10236 Melden: Grund-Allowlist + kein Passwort/Kennwort in
 Ergaenzung, 10237 Blockieren/Entblocken Bestand,
 10238 Support: stabiles Idempotency-Key (Retry kein
 Duplikat), app_version einmal 2027.01.02-145, kein
 Passwort in Titel/Beschreibung, 10239 Fehlerdatei-Scrub
 (fehler.js 148), 10240 Tests. Refs ?v=152 Chat/Fehler,
 nicht veroeffentlicht, keine Fake-Nutzer/Chats. */
/* Snapshot 147/KI4 (10131-10140): Chat WhatsApp-Style.
 10131 Einzel+Gruppen kompakte Liste Bestand, 10132 Klapp-
 bereich standard ZU (Suche/Filter/kleines +/Meldungen/
 Support), 10133 Name+Avatar oben (Raum/Match/Freund),
 10134 Text+Voice Einzel/Gruppe/Raum/Dating-Match Bestand,
 10135 Wellenform echt + Fetch-/Decode-Timeout + Groessen-
 limit (kein Endlos-Pending), eindeutiger Fokus-Schluessel,
 10136 Uebersetzung ehrlich lokal jetzt in ALLEN Composern
 (Raum/Freund/Match) mit Undo statt irreversibel,
 10137 Offline-Queue konto-gebunden (fremdes Konto sendet
 nie fremde Texte, Alt-Eintraege ohne Konto werden nie
 gesendet), begrenzter Retry-Backoff, Status in Liste/
 Raum/Freund/Match, offener Chat laedt nach Flush frisch,
 10138 Melden/Blockieren Bestand, 10139 Auto-Live ohne
 Flackern/Fokusverlust Bestand, 10140 kein Endlos-Laden
 (s. 10135/10137) + Tests. Version 2027.01.02-144,
 Refs ?v=152, nicht veroeffentlicht, keine Fake-Nutzer. */
/* Snapshot 146/KI4 (10031-10040): Chat WhatsApp kompakt.
 10031 Liste Einzel+Gruppen Bestand, 10032 Klappbereich
 standard ZU (Suche/Filter/kleines +/Meldungen/Support),
 10033 Name oben + Sync bei Umbenennen (Match/Freund),
 10034 Text+Voice beide Bestand, 10035 Sprachnachricht
 ECHTE Wellenform aus den Audio-Daten (WebAudio-Decode,
 keine Fake-Balken) + Play/Pause/Seek/Zeit in Raum/
 Match/Freund/TEST, 10036 Badge ehrlich: '+' auch bei
 gekappten Einzel/Match-Quellen, unbekannt bei Fehler,
 10037 kein Flackern/Fokusverlust (stabiler Fokus-
 Schluessel, Playback/Fokus-Restore im Player),
 10038 Auto-Live: offener Chat bei Sichtbar/Online/
 Fokus sofort frisch, 10039 Melden/Blockieren Bestand,
 10040 Melder nie bestraft (moderation.js 146-Block).
 Ziel 2027.01.02-145, Version/?v Integrator (141 bleibt),
 nicht veroeffentlicht. Genau 8 Spiele, Geloeschtes 410,
 kein CDN, keine Fake-Chats/Zahlen. */
/* Snapshot 145/KI4 (9931-9940): Chat WhatsApp kompakt.
 9931 Liste Zukunfts-Zeit/Fokus Entwurf+Ungelesen/Leerstand
 mit weiteren Seiten ehrlich/Tastatur-Oeffnen Creator-Admin-
 Gruppe, 9932 Klappbereich zu + nur kleines + (Touch/Dot),
 9933 Name oben auch nach Umbenennen + Gruppeninfo-Name,
 9934 Text+Voice: Entwurf-Hoehe nach Sichtbar, Sende-Fokus
 nur wenn er im Feld war, Bubbles kompakt (Gruppierung 1:1,
 Aktionen hinter ... statt Dauer-Knoepfen je Nachricht),
 Jump-Pille ueber der echten Composer-Hoehe, 9935 Gruppen,
 9936 Auto-Live Fokus/Scroll, 9937 Maximum Glas/Neon,
 alte Voice-only-Kommentare raus, 9938 Profilbild Kopf
 eager/Fehlerdatei, 9939 Bots/Wallet/Firewall/8 Spiele
 unberuehrt, 9940 Tests. Ziel 2027.01.02-141, ?v=152,
 nicht veroeffentlicht. Backend unveraendert. */
/* Snapshot 144/KI3 (9821-9830): Chat WhatsApp-Style.
 Einzel+Gruppen kompakte Liste, Klappbereich standard ZU,
 Gruppe nur kleines +, Kopf Avatar+Name, Text+Voice
 (Senden bei Text, sonst gruenes Mikro als SVG statt Emoji),
 Datum-Pille/Muster, Auto-Live ohne Flackern/Fokusverlust,
 kein Endlos-Laden (Retry erst nach Wartezeit, API-Deadline),
 Fehlerdatei (API/Timeout/Netz), Glas/Neon, Texte raus.
 maxlength raus: zaehlte UTF-16 statt Codepoints (Server),
 JS prueft codePointLen. Version/?v Integrator. */
/* Snapshot 142/KI2 (9611-9620): Chat kompakt WhatsApp,
 Klappbereich bei jedem Start ZU (offen wird nicht mehr
 gemerkt), Gruppe nur +, Text+Voice Einzel/Gruppe/Raum/
 Dating, Swipe l/r/hoch+Undo+Filter, Matches/Raumliste
 kein Endlos (kurze Retry-Kette + Ladebox-Retry ueberall),
 Maximum Glas/Neon, doppelte/unnuetzige Texte weg.
 Version/?v unveraendert (Integrator), nicht veroeffentlicht. */
/* Snapshot 141/KI3 (9521-9530): Dating-Swipe/Matches,
 50 TEST nur Haupt-Admin (fail-closed, Aktionen erneut
 geprueft), Profilbild laedt: Avatar als Hero-Fallback
 ohne Dating-Fotos, Hero eager, Fehler-Platzhalter statt
 Luecke, naechste Karte vorgeladen. Nur chat.js (KI2
 parallel in chat/*), kein ?v/Version (Integrator). */
/* Snapshot 141/KI2 (9511-9520): Maximum Glas/Neon nur
 chat/*, kompakt zuklappbar, Text+Voice, Gruppe nur +.
 Kein API-Call mehr 30s-Default (8s, explizit Voice 20s/
 Text 10s bleibt), Support 2000 statt still 1000 gekappt,
 Entwurf-Slice codepoint-sicher (kein halbes Emoji). */
/* Snapshot 140/KI2 (9411-9420): Maximum Glas/Neon nur
 chat/*, kompakt zuklappbar, Text+Voice, Dating-
 Matches nie endlos (9s-UI-Deadline + Retry, Cache
 bleibt, Dating-Fehler-Reload mit Catch statt Spinner,
 Moderation/Voice-Vorbereitung/Loeschen gedeckelt). */
/* Snapshot 139/KI2 (9311-9320): Maximum Glas/Neon/3D-
 Hologramm ganze App (nur Paint, chat.css+Shell/Live/
 Spiele/Profil), kompakt WhatsApp, Text+Voice, Dating-
 Swipe/Matches, kein Endlos: harte API-Deadline auch
 ohne AbortController/bei haengendem Body, Freunde/
 Aktivitaeten/Badges kurz statt 30s x3, Mikro-Frage
 30s-Deadline (Spaet-Stream stoppt), Sende-Timeouts,
 Ladebox-Retry, Timeout/Netz in Fehlerdatei (nur Pfad). */
/* Snapshot 137 / KI3 (9121-9130): Dating/Matches kein
   Endlosladen - alle Dating-/Match-/TEST-Calls mit kurzem
   Timeout (statt 30 s Default), Ladeboxen mit Retry,
   Matches aus Cache sofort + frisch dahinter, Karten-
   Auto-Folgeseiten gedeckelt, TEST-Chat-Fehler ersetzt
   Spinner, 50 TEST nur bei explizitem Server-Ja
   (fail-closed, kein is_admin-Fallback, 404 sperrt 60 s
   gegen Wiederauftauchen), Swipe/Undo/Likes/Filter/
   Boost/Match-Nachrichten zeitlich gedeckelt.
   Snapshot 134 / KI5 (8841-8850): Swipe-Geste laesst Seite
   scrollen (pan-y, Hoch-Super nur ab Foto/Platzhalter),
   Discover/Nearby + Wer-mag-mich laden Folgeseiten echt
   (next_offset, dedupliziert, leere gefilterte Seite blockiert
   nicht mehr), Entwurf ueberlebt Reload (sessionStorage,
   konto-gebunden, Logout loescht). Version Integrator.
   Snapshot 133 / KI2 (8711-8720 + Zusatz): WhatsApp kompakt,
   Klappbereich standard ZU (Session-Fallback nur wenn
   localStorage nicht schreibbar), Gruppe nur +, Name oben,
   Text+Voice Einzel/Gruppe/Raum/Dating-Match, Entwurf/
   Vorschau/Ungelesen (Gruppen-Suche + Postfach-Freunde
   nachgezogen, Entwurf+Ungelesen gleichzeitig sichtbar),
   Dating-Swipe ohne doppelte Undo-Zeile, 50 🤖 TEST-
   Datingprofile nur Haupt-Admin: Server entscheidet,
   UI zeigt sie nur mit explizitem is_test_profile-Flag
   (Aliase s. DATING_TEST_FLAGS) UND Server-Berechtigung
   (can_see_test_profiles/is_beta_tester o. ae. bzw.
   Haupt-Admin-Modus), normale Nutzer nie, keine echten
   Fotos/Banner/Links bei TEST, Swipe/Match/Chat/Call
   testbar. Lange Erklaertexte entfernt/gekuerzt, kurze
   Sicherheits-/Datenschutz-/Fehlerhinweise bleiben.
   Version 2027.01.02-133, ?v=130, kein mensch in chat/.
   Snapshot 129 / KI1 (8301-8310) - Audit128-Chat-Detailfehler
   gefixt: 8301 kompakt zuklappbar standard ZU (removeItem/
   clear = zu, Session-Fallback nur bei localStorage-Fehler),
   8302 WhatsApp Name oben Bestand, 8303 Text+Voice Einzel/
   Gruppe/Raum (maxlength Codepoints, Voice-Busy-Guard),
   8304 Reload-Fehler nach Sende-Erfolg kein Sende-Toast/
   Doppel, 8305 Friend-Text-Read-ID je Chat reset,
   8306 Raum-Text-Gate = Voice-Gate + Join vor Senden
   (Creator/Admin), 8307 Draft+Pending bei Unmatch/Block/
   Gone/Leave/Delete weg statt Resurrect, 8308 Auto-Live
   ohne Flackern Bestand, 8309 Moderation (Melden/Block/
   Admin + Server-Moderation Text) Bestand, 8310 Tests.
   Version/?v unveraendert (Koordinator). Backend nur gelesen.
   Snapshot 126 / KI1 (8001-8010) - Chatliste kompakt wie
   WhatsApp: 8001 Klappzustand vor erstem Zeichnen (Inline
   in index.html, kein Aufblitzen/Springen bei gemerkt
   offen), 8002 storage-Sync anderer Tabs ohne Persist-
   Schleife/Auto-Live-Eingriff, 8003 Esc schliesst Panel
   (Suche mit Text loescht erst), 8004 unten Platz in
   allen Listen (CSS), 8005 Trefferflaechen 48px klein
   (CSS), 8006 Zaehler kurz (N+ Chats) ohne aria-live-Spam
   (HTML), 8007 +/Pfeil als SVG statt Glyphen, 8008 keine
   Erklaertexte Klappbereich/Kontakte, Dating kurz,
   8009 geoeffneter Chat/Auto-Live/Kern/Loeschliste
   Bestand geprueft, 8010 Tests, ?v=128 / 2027.01.01-128.
   Backend nur gelesen. */
/* Snapshot 125 / KI1 (7901-7910) - Chatliste kompakt wie
   WhatsApp (Hats-Screenshot): 7901 schmale Kopfzeile
   (Chats+Zaehler+kleines +/Pfeil, kein grosser Flivanto-
   Kopf/Erklaertext), 7902 oberer Bereich Suche/Filter/
   Meldungen/Support auf-/zuklappbar, standardmaessig zu,
   Zustand localStorage (Session-Fallback), Auto-Live-
   Polling fasst Panel/Pfeil nie an (kein Flackern/Zurueck-
   setzen/Scroll-Sprung; Filter-Chips werden nur IM Panel
   neu gebaut), aktive Suche/Filter am Pfeil markiert,
   7903 Zeilen kompakt (Avatar 48 CSS, Name/Vorschau
   1 Zeile/Zeit/Ungelesen, keine Beschreibung/Meta bei
   beigetretenen Gruppen, Aktionen nur wenn vorhanden
   als schmale Zeile darunter statt Name zu quetschen),
   7904 Kopf klebt nicht ueber Zeilen (CSS static,
   Erfurt-Zeile frei), unten Platz fuer Navigation,
   7905 geoeffneter Chat Bestand (Bild+Name, Match
   Video/Anruf, Muster, Datum Mitte, runde Leiste,
   gruener Mikro, Voice-only), 7906-7909 Kern/Loesch-
   liste Bestand geprueft, 7910 Tests, ?v=121 /
   2027.01.01-121. Backend nur gelesen. */
/* Snapshot 124 / KI1 (7801-7810) - Chat wie WhatsApp,
   eigenes Design, 100x kleinlich + Loeschliste: 7801
   Liste (Keep-Tail nur bei vollen 100 gemappten Gruppen,
   Server-has_more gilt; Postfach-Alt-Tab/UI-Weg raus,
   showTab inbox -> Chats), 7802 Gruppen-Suche lokal
   wortweise wie Einzel/Match, 7803 Gruppen Bestand,
   7804 Kopf Bild+Name (Profil-Links leer = entfernt,
   Avatar-URL absolute API nicht mehr verworfen),
   7805 Anruf (abgelaufenes Fremd-Angebot blockiert
   eigenen Anruf nicht; Signal-Junk/Cursor monoton,
   Angebotszeit auch Epoch), 7806 Muster/Datum Bestand,
   7807 Leiste ohne Emoji/Anhang/Kamera-Fake, Gruppe/
   Freund ohne Fake-Video/Anruf (nur Match echt),
   Support nur ein Knopf, 7808 Voice (Doppel-Stopp
   killt Stream vor finalem Chunk nicht; Gate-Verlust
   auch waehrend Stopp verwirft), 7809 Auto-Live/ETag
   (Generation: In-Flight-GET fuellt Cache nach
   Mutation/401 nicht mit Altstand), 7810 Tests,
   ?v=120 / 2027.01.01-120. Kein Textchat (nur Voice),
   kein Feed/Create-Link/Beitrag/Highlight/Social-
   Login in chat/. News liegt nicht in chat/. */
/* Snapshot 123 / KI1 (7701-7710) - Chat wie WhatsApp,
   eigenes Design, 100x kleinlich: 7701 Liste (Einzel-
   Fehler auch bei leerer Liste ehrlich), 7702 Suche
   (Mitglieder Umlaut/@ wie ueberall, NFKC/Ligaturen,
   Wortreihenfolge egal bei lokalen Treffern), 7703
   Gruppen Bestand, 7704 Kopf Bild+Name (Doppel-Handler
   Gruppeninfo raus), 7705 Video/Anruf (abgelaufenes
   Angebot blockiert Auto-Live/neue Anrufe nicht mehr,
   Disconnect-Frist nach Checking neu stellbar), 7706
   Muster/Datum Bestand, 7707 Leiste/Mikro Bestand,
   7708 Voice Bestand, 7709 Auto-Live/ETag (GET-ETag
   mit 304-Cache, Mutation/401 leert ihn, Fetch-Sync-
   Fehler als ehrliche Ablehnung), 7710 Tests,
   ?v=119 / 2027.01.01-119. */
/* Snapshot 122 / KI1 (7601-7610) - Chat wie WhatsApp,
   eigenes Design, 100x kleinlich: 7601 Liste (Leerstand
   bei Suche loescht Suche statt Sackgasse, toter Code
   raus), 7602 Suche/Filter (Faltung idempotent auch
   aee/ooe), 7603 Gruppen Bestand, 7604 Kopf Bild+Name
   (Gruppenname/Meta antippen+Tastatur = Gruppeninfo
   wie Match/Freund), 7605 Video/Anruf (disconnected
   ehrlich + Abbruch nach 15 s statt Mikro offen),
   7606 Muster/Datum Bestand, 7607 Leiste/Mikro Bestand,
   7608 Voice (unbekannte Absender nie gruppiert/Name
   versteckt, Vorschau-Fehler ehrlich, Playback-Seek
   nie hinter Ende), 7609 Auto-Live (Suche-Loeschen
   bricht Pending-Timer ab, kein Doppel-Load/Flicker),
   7610 Tests, ?v=118 / 2027.01.01-118. */
/* Snapshot 121 / KI1 (7501-7510) - Chat wie WhatsApp,
   eigenes Design, 100x kleinlich: 7501 eine Liste
   Chats+Gruppen (Admin-Voice-Karte kein role=button um
   Ersteller-Knoepfe), 7502 Suche/Filter Bestand,
   7503 Gruppe erstellen/beitreten Bestand, 7504 Kopf
   Bild+Name User/Gruppe, 7505 Video/Anruf ehrlich/echt,
   7506 dunkles Muster + Datum Mitte (keine klebenden
   Pillen uebereinander, CSS), 7507 runde Leiste +
   gruener Mikro, 7508 Voice-only (MediaRecorder-
   Konstruktor-Fehler synct UI statt Pending-Haenger;
   Gleichstand v2 vor v10 numerisch), 7509 Auto-Live
   ohne manuell aktualisieren (Refresh-Knopf raus;
   >100 Gruppen: Seite 1 frisch, geladener Rest bleibt
   statt nie wieder Auto-Live), 7510 Tests, ?v=117 /
   2027.01.01-117. Backend nur gelesen. */
/* Snapshot 120 / KI1 (7401-7410) - Chat wie WhatsApp,
   eigenes Design, 100x kleinlich geprueft: 7401 eine Liste
   Chats+Gruppen (Leertexte Eingeladen/Gruppen ehrlich),
   7402 Suche Gruppen sofort lokal gefiltert (bis Server-
   Antwort) + Umlaut/Akzent-Faltung Einzel/Match/Gruppe/
   Postfach, 7403 Filter/Fokus (gleicher Knopf-Text mehrfach
   = richtiges Vorkommen), 7404 Gruppe erstellen/beitreten
   Bestand geprueft, 7405 Kopf Bild+Name (Gruppen-Avatar
   Touch >=48px CSS), 7406 Video/Anruf ehrlich (kein
   Doppelstart, keine Aufnahme waehrend Anruf-Mikrofon-
   Frage, Angebot laeuft ab Angebots-Zeit ab, Fehler toetet
   nur eigenen Anruf), 7407 dunkles Muster + Datum Mitte
   Bestand, 7408 runde Leiste + gruener Mikro Voice-only
   (Stopp-Timeout ehrlich, Track-Ende nach Stopp-Klick
   verwirft Vorschau nicht), 7409 Auto-Live ohne Flackern
   (eingehender Anruf pollt nur sichtbar/offen/Backoff,
   kein Alt-Match-Cursor), 7410 Tests, ?v=116 /
   2027.01.01-116. Backend nur gelesen (ETag whatsapp/
   poll geprueft, Frontend nutzt ihn nicht - offen). */
/* Snapshot 119 / KI1 (7301-7310) - Chat wie WhatsApp,
   eigenes Design, 100x kleinlich geprueft: 7301 eine Liste
   Chats+Gruppen (Blockierte nie als Einzel/Match, Badge-/
   Admin-Signatur vollstaendig), 7302 Kopf Avatar+Name ohne
   verschachtelten Button, 7303 Video/Anruf echt (ICE-Queue,
   Hangup auch nach 2 Min., kein Anruf nach Chat-Schliessen
   waehrend Mikrofon-Frage, nicht parallel zur Aufnahme),
   7304 dunkles Muster + Datum-Pille (Mitternacht frischt
   Heute/Gestern auf), 7305 runde Leiste + gruener Mikro
   (Aufnahme-Leiste schmal ohne Ueberlauf/Scroll-Sprung),
   7306 Voice-only (Stopp-Race, Dauer ab Stopp-Klick, Anruf-
   Audio wird von Voice-Playback nie pausiert), 7307
   Auto-Live quasi live ohne Flackern (Block-Sync rendert
   nur bei echter Aenderung, Badges ohne Ueberlappung,
   Force-Tick geht nicht verloren), 7308 Scroll/Jump auch
   bei gleicher Nachrichten-Zahl, 7309 keine Fake-Funktion,
   kein YouTube, ?v=115 / 2027.01.01-115, 7310 Tests.
   Backend nur gelesen, keine neuen Endpunkte. */
/* Snapshot 117 / KI5 (7141-7150) - Chat wie WhatsApp,
   eigenes Design, 100x geprueft: 7141 Liste Chats+Gruppen
   (+Matches) neueste oben, 7142 geoeffnet Avatar+Name oben,
   7143 Video+Anruf-Symbole (Match echt WebRTC, Gruppe/Freund
   ehrlich erklaert), 7144 dunkler Muster-Hintergrund +
   7145 Datum Mitte (CSS randlos), 7146 runde Leiste +
   gruener Mikro, Antippen der Leiste erklaert Voice-only
   (Text nur Live/Spiele), 7147 Voice-only Bestand,
   7148 Dating-Match-Chat wie WhatsApp, 7149 Freunde
   einladen X bleibt weg (Bestand), 7150 Auto-Live 4s ohne
   Flackern (Sig-Skip/Scroll/Fokus/Playback Bestand),
   ?v=113, Ziel 2027.01.01-113. Backend nur gelesen. */
/* Snapshot 116 / KI5 (7041-7050) - Chat wie WhatsApp in
   eigenem Flivanto-Stil, 100x kleinlich geprueft:
   7041 Chatliste Chats+Gruppen neueste oben, Avatar/Name/
   Vorschau/Zeit (Match-/Freunde-Zeit jetzt wie Gruppen
   waTime statt relativ, Ungelesen-Zeit gruen, Match-Zeile
   sofort beim Start statt erst Auto-Live)/Ungelesen,
   7042 Suche filtert Einzel/Matches sofort (nicht erst
   nach Server-Antwort), Filter-'+' nur wo Gruppen fehlen
   koennen (nicht Einzel/Matches), Gruppe erstellen Bestand,
   7043 geoeffnet Bild+Name oben, Video+Anruf-Symbole
   (Match echt WebRTC, Gruppe/Freund ehrlich erklaert),
   Touch-Kopf/Pille >=48px (CSS), 7044 dunkles Muster +
   Datum Mitte (CSS Bestand), 7045 runde Nachrichten-Leiste
   + gruener Mikro-Knopf, Voice-only Text ehrlich abgelehnt
   (Pillen-Text bricht um statt abgeschnitten, CSS),
   7046 Freunde-einladen weg bleibt weg (Bestand geprueft),
   7047 Auto-Live 4s (Raum-Poll 3s->4s vereinheitlicht)
   ohne Flackern/Scroll/Fokus (Fokus-Erhalt jetzt auch in
   Raum-/Match-/Freunde-Verlauf + Zaehler-sicher in Listen)/
   Aufnahmeabbruch, 7048 Dating-Match-Chat Name oben +
   Voice + Anruf/Video, 7049 schmale Geraete/48px,
   7050 Tests jsdom 100x, ?v=113, Ziel 2027.01.01-112,
   Support app_version 109->112. Backend nur gelesen. */
/* Snapshot 115 / KI5 (6941-6950) - Chat wie WhatsApp-
   Screenshot, eigenes Flivanto-Design, keine fremden Assets:
   6941 eine Chatliste neueste oben (Gruppenzeile ohne
   Oeffnen-Knopf, ganze Zeile + Tastatur, Ungelesen nur
   rechts), 6942 Suche/Filter/Gruppe erstellen (Bestand),
   6943 Kopf Zurueck/Avatar/grosser Name/Video/Anruf/Menue
   in Gruppe/Match/Freund (Match Videoanruf echt WebRTC,
   Gruppe/Freund ehrlich deaktiviert erklaert), 6944 dunkles
   eigenes Punktmuster + Datum-Pille Mitte klebend (CSS),
   6945 Voice-Bubbles, 6946 runde Nachrichten-Pille
   Voice-only + Anhang/Kamera ehrlich deaktiviert erklaert
   + gruener runder Mikro-Knopf rechts, kein Text-Senden
   ausser Live/Spiele, 6947 Auto-Live-Poll ohne Flackern/
   Scroll-Sprung (Scroll-Stand auch ohne neue Nachricht
   erhalten) /Aufnahme-Abbruch, 6948 schmale Geraete,
   6949 kein Fake-Anruf/-Video/-Anhang, Bots nie Dating,
   6950 Tests jsdom 100x, ?v=111, Ziel 2027.01.01-111.
   Backend nur gelesen, keine neuen Endpunkte. */
/* Snapshot 114 / KI5 (6841-6850) - Chat wie WhatsApp:
   6841 EINE Chatliste (Einzel=Freunde, Gruppen=Raeume,
   Matches=Postfach) neueste oben, Entdecken darunter,
   6842 Avatar/Name/Voice-Vorschau/Zeit/Ungelesen-Badge,
   6843 Filter Alle/Einzel/Gruppen/Matches/Ungelesen/
   Eingeladen + Suche, 6844 Gruppe erstellen/beitreten/
   Einladung/Anfrage, 6845 Gruppeninfo+Mitglieder (Kopf
   antippen), 6846 Voice-only, runder Mikro-Knopf,
   Aufnahme-Timer/Puls/Vorschau/Senden, kein Text,
   6847 Auto-Live alle Chatarten ohne Scroll-Sprung/
   Aufnahme-Abbruch, 6848 Freunde-einladen weg bleibt weg,
   6849 Bots \u{1F916} erkennbar, nie Dating/Match,
   6850 Tests, ?v=110. Backend nur gelesen, keine neuen
   Endpunkte. */
/* Snapshot 112 / KI5 (6641-6650) - Dating+Chat Umbau:
   6641 Dating wie WhatsApp (Matches-Modus = Chatliste wie
   Postfach, Match-Chat nur Voice, Anruf-Knopf: WebRTC nur
   nach ehrlicher Backend-Capability-Pruefung, fehlt sie,
   ehrliche Meldung statt Fake-Klingeln), 6642 Dating nur
   selbst erstelltes Profil + grober Standort, sonst Tab
   unsichtbar/gesperrt, Stadt/grobe Distanz nur Swipe,
   Koordinaten nie (auch nicht in Match-Liste), 6643 Raeume/
   Freunde/Postfach, Einladen-X bleibt weg, 6644 Text nur
   Live/Spiele, hier nur Sprachnachricht + ehrlich abgelehnt,
   6645 Video-Funktion + doppelte Menues/
   Hinweise raus (Profil-Links nur noch sicher extern),
   6646 50 Test-Bots erkennbar, Bots nie Dating/Match/Anruf,
   6647 Support/Bug in jedem Bereich erreichbar, 6648 ?v=109,
   6649 Fehler ehrlich mit Retry, Zaehler nie '?',
   6650 Tests (node --check, Grep, 100x). Wallet unberuehrt.
   Vorher Snapshot 111 / KI5 (6541-6550) - Chat/Freunde/Dating/
   Postfach: 6541 Voice-only Bestand geprueft (kein Text-
   Senden ausser Live/Spiele), 6542 Einladen-X bleibt weg
   (Reload/anderer Tab), 6543 Follow/Freunde-Fehler ehrlich
   per Code, Interner Fehler nie pauschal, 6544 50 Test-Bots
   auch mit DB-Text-Flag '1'/'true' immer 🤖 + nie Dating
   (Standort-Gate auch Bot-zu), 6545 Standort nur grob
   Dating-Swipe, Koordinaten nie, 6546 Touch >=48px
   (chat.css), 6547-6549 100x geprueft, 6550 Tests, ?v=109.
   Vorher Snapshot 110 / KI5 (6441-6450) - Chat/Freunde/Dating/
   Postfach: 6441 Voice-only Varianten Backend ehrlich,
   6442 Einladen-X auch Cookie-anderer-Tab (Fokus/visibility
   Recheck, Temp-Open endet), 6443 Dating nur eigenes echtes
   Profil, 6444 Stadt fremd nur Swipe (Backend Feed/Profil
   null), 6445 Koordinaten nie (grob 0,05/Bucket Bestand),
   6446 Interner Fehler nie (Router jeder Status + hier
   friendlyError normalisiert), 6447 Postfach-Badge Voice
   mitgezaehlt, 6448 Freunde Voice Bestand, 6449 Raeume
   Voice Bestand, 6450 Tests. Wallet unberuehrt.
   Vorher Snapshot 109 / KI5 (6341-6350) - Chat/Freunde/Dating/
   Postfach: 6341 Raeume laden (Retry/Altstand, transienter
   Fehler loescht Admin-Recht nicht -> Aufnehmen nicht falsch
   grau, Interner Fehler/Gerade-nicht-moeglich nie sichtbar),
   6342 Freunde/Follow laden, Zaehler nie '?' (unbekannt =
   Badge ehrlich versteckt statt Fake-0/'?'), 6343 Einladen
   X bleibt ueber Reload weg, fester Knopf oeffnet wieder,
   6344 Voice-only (Text ehrlich abgelehnt, kein Textpfad),
   6345 Postfach laedt (Bot-Match zaehlt nicht in Badge),
   6346 Support/Bug-Sheet echt erreichbar + eigene Meldungen,
   50 Test-Bots immer 🤖 (auch Profil-Merge), 6347 Dating nur
   eigenes Profil, Stadt/Distanz nur Swipe, 6348 Touch>=48/
   Scroll (chat.css), 6349 (alte Version), 6350 Tests. Wallet unberuehrt.
   Vorher Snapshot 108 / KI5 (6241-6250) - Chat/Freunde/Dating/
   Postfach: 6241 Bots nie Dating (Karte/Likes/Swipe/Postfach-
   Match/eigenes Bot-Profil), 6242 grosse Trefferflaechen >=48
   (chat.css), 6243 Animationen nacheinander (Swipe erst raus-
   animieren, dann Entscheidung; Ziehen ohne Transition-Lag;
   Einladen erst scrollen, dann Fokus; reduced-motion sofort),
   6244 Voice-only Bestand, 6245 Interner Fehler auch ZW/
   Homoglyph/gesperrt nie sichtbar, 6246 Profil-Zahlen dt.
   Tausender + Aliase ohne Konflikt-Fake, 6247 Einladen bleibt
   weg auch Cookie-Fallback, 6248 Stadt/Entfernung nur Swipe,
   6249 Postfach Bot-Match zu, 6250 Tests. Kein ?v-Bump.
   Vorher Snapshot 107 / KI5 (6141-6150) - Chat/Freunde/Dating/
   Postfach: 6141/6142 Einladen bleibt weg auch bei bfcache/
   anderem Tab/sessionStorage-Fallback + Freunde-Reentry,
   6143/6144 Interner Fehler in allen Schreibweisen nie
   sichtbar, 6145 Folgen kein Selbst/408-Retry/Erfolg bleibt,
   6146 Follow-Anfrage ID/Selbst/Aktion ehrlich, 6147 Swipe
   null/selbst-sicher, 6148 Voice-only Bestand geprueft,
   6149 Postfach Gate-Text sicher + Dating-Knopf nur mit
   eigenem Profil, 6150 Tests. Dating nur eigenes Profil,
   Stadt/Entfernung nur Swipe, kein ?v-Bump.
   Vorher Snapshot 106 / KI5 (6041-6050) - Chat/Freunde/Dating/
   Postfach Voice-only (kein Text-Senden), Freunde-einladen
   wegmachbar bleibt weg (Wieder-Oeffnen nur temporaer, X-Stand
   bleibt gespeichert, Tabwechsel/Neuladen = wieder weg),
   "Interner Fehler" nie sichtbar (auch 200 ok:false/4xx/rohe
   e.message in Toast/Status/ErrorBox), 50 Test-Bots immer
   gekennzeichnet (Bot-Flag OR verschachtelt, Aktivitaeten/
   Ersteller-Fallback), Support-Hinweise in allen Bereichen.
   Vorher Snapshot 105 / KI5 (5941-5950) - Chat/Freunde/Dating/
   Postfach/Voice/Bots 100x:
   5942 Freunde-einladen-Kasten mit X schliessbar, bleibt weg
   (localStorage, kein Flash; nur ausdruecklicher Einladen-
   Knopf oeffnet ihn wieder). Folgen Interner Fehler Frontend
   repariert: IDs numerisch (Backend strikt Integer, String-ID
   war 400/Fehler), transienter 5xx/Netz wird bei idempotentem
   Folgen/Entfolgen ehrlich wiederholt, 5xx zeigt nie roh
   "Interner Fehler". Alle Personen-/Match-ID-Bodies numerisch.
   5941/5944 Raeume/Postfach: alter Stand + sichtbarer Retry
   statt nur Toast, Aktivitaeten-GET mit Retry/Dedupe.
   Voice-only ausser Live/Spiele, Admin AN sendet Allgemein,
   Standort nur grob Dating/Swipe, Koordinaten nie, Bots
   gekennzeichnet (Bestand geprueft). Wallet unberuehrt.
   Vorher Snapshot 104 / KI5 (5841-5850) - Chat/Freunde/Dating/
   Postfach/Voice/Bots/Support-Anzeige 100x:
   5841-5844 Test-Bots ueberall als Test-Bot erkennbar
   (nameOf zentral: Raum/Mitglieder/Freunde/Dating-Karten/
   Postfach/Profil), nie als Mensch; nur echtes true/1.
   5843 Geohash 8 nackt + lat/lon ohne Trenner redigiert.
   5845 Mikrofon-Mute (Anruf) bricht Aufnahme ehrlich ab.
   5846 Bots schreiben nur gekennzeichnet. 5847-5849
   Profil-Upload/Support in profile.js. 5850 Tests.
   Wallet unberuehrt, nichts veroeffentlicht.
   Vorher Snapshot 102 / KI5 (5641–5650) – Voice-only 100x:
   5641 Zaehler gedeckelt (nie 1e+21), Datum ohne Zeit echt
   (Tag war Zeitzone), zuletzt-aktiv nur mit Datum.
   5642 Initial-Fehler behaelt Voice-Verlauf in der Ansicht.
   5643 Koordinaten nie: Geohash/Maidenhead nackt, MGRS mit
   Zonen-Leerzeichen, Easting/Northing, Grad-Wert einzeln,
   Emoji/+ /&-Paar, GPS-Mikrograd, Punkt-Dezimal, doppelt
   kodiert, HTML-Entity, Zifferngruppen, what3words-Label,
   DMS-Sekunden (NFKC ″->′′). 5644 401 schliesst Admin-Sheet.
   5645 Swipe auch ab Dating-Foto (Tap oeffnet weiter).
   5646 Meldung nur mit echter Ziel-/Nachrichten-ID.
   5647 Standort nur Dating/Klick/grob (Bestand).
   5648 Alte Recorder-Chunks nie in neue Aufnahme, leere
   Vorschau sendet nicht, Freunde-Chat null-sicher.
   5649 Grau auch Ghost/Swipe. 5650 Tests.
   Wallet unberuehrt, nichts veroeffentlicht.
   Vorher Snapshot 101 / KI5 (5541–5550) – Voice-only 100x:
   5541 Raumliste: Erfolg ohne me/me-Felder loescht Admin-/
   Moderations-Stand nicht (Aufnehmen in Allgemein nicht
   falsch grau), Liste/Retry Bestand (kein falsches Alle (0)).
   5542 Raum-Chat: has_more strikt ("false" kein Mehr/Gap),
   rohe Raum-Flags (Create/Einladung/Sichtbarkeit/Oeffnen)
   normalisiert – room_banned:"false" ist kein Bann.
   5543 Koordinaten nie: JSON-lat/lng, %2C-, Bullet-/Tilde-,
   sowie/bis-Paar, +Vorzeichen, Keycap-Ziffern, _/'-Dezimal,
   UTM kompakt/MGRS kurz, GPS-Paar ganz, Geohash-Label;
   "Breite 52 cm" bleibt (keine falsche Ablehnung).
   5544 Admin AN sendet in Allgemein (Bestand), Session weg
   sperrt Standort/Swipe-Aktion frisch.
   5545 Dating-Profil kaputt (profile fehlt/kein Objekt) ist
   Fehler statt Dating aus, Swipe-Ende misst dx frisch,
   Match-/Freunde-Audio kanonisch zur API-Base.
   5546 Meldung haelt Raum beim Oeffnen fest, Aktivitaets-
   Voice-ID kaputt ehrlich statt Profil-Meldung, Block null-
   sicher. 5547 Standort nur Dating/Klick/grob, Session-Gate
   vor Standort-Abfrage. 5548 Leere Aufnahme/Base64-Fehler
   ehrlich, Voice-only Bestand. 5549 Grau auch forced-colors.
   5550 Tests. Wallet unberuehrt, nichts veroeffentlicht.
   Vorher Snapshot 100 / KI5 (5441–5450) – Voice-only 100x:
   5441 Raumliste: Retry auch 500/408, Online-Auto-Retry,
   Mehr auch bei leerer gemappter Seite, Append-Pending.
   5442 Mitglieder-Fehler: keine stale Rolle/joined, Voice-
   Liste auch fuer can_send_voice (Admin Allgemein).
   5443 Koordinaten nie: fremde Ziffern (arabisch/Devanagari/
   hochgestellt/eingekreist/mathematisch), _/\-Paar, MGRS,
   lat.-Label, Report-/Bann-/Such-Eingaben abgelehnt.
   5444 Session-Seq: alte Antwort heilt/schliesst Gate nicht
   falsch, Match/Friend ohne Ziel Aufnehmen grau.
   5445 Freunde-Threads-Fehler sichtbar, Dating-Karten nur
   gleicher Modus/Radius, Swipe diagonal keine Entscheidung.
   5446 Voice-Meldung kaputte ID ehrlich, Admin-Raum aus
   Meldung sofort sendefaehig. 5447 Standort nur Dating/
   Swipe/grob unveraendert. 5448 Voice-only unveraendert.
   5449 Grau nur gesperrt. 5450 Tests.
   Vorher Snapshot 99 / KI5 (5341–5350) – Voice-only 100x:
   5341 Raumliste: kaputter Erfolg (rooms kein Array) ist Fehler
   statt Alle (0), alte Liste nur bei gleicher Suche, veraltete
   Suche-Antwort rendert nicht, Timeout kein Retry-Sturm.
   5342 Raum-Detail/Teilnehmer wirken auch bei Nachrichten-
   Fehler, Rolle nie stale, kaputte Nachrichtenliste ehrlich.
   5343 Koordinaten nie: Fullwidth/ZW/Bidi zuerst normalisiert,
   Doppelpunkt/Bindestrich/Pfeil/x-Paar, GPS-Label einzeln, UTM.
   5344 Admin-Modus AN in Allgemein Aufnehmen aktiv, AUS normal;
   401 schliesst jedes Voice-Gate sofort (grau), Listen-Stand
   synct offenen Raum. 5345 Freunde/Dating/Postfach/Aktivitaeten:
   kaputter Erfolg/Fehler loescht keine echte Liste.
   5346 Voice-Meldung nur mit passendem Voice-Echo.
   5347 Stadt/Distanz nur Swipe/Premium-Karten, Standort nur
   Dating-Klick grob. 5348 Sende-Gate frisch nach Base64,
   Aufnahme sperrt andere Voice-Leisten ehrlich.
   5349 Aufnehmen deaktiviert sichtbar grau. 5350 Tests.
   Vorher Snapshot 98 / KI5 (5241–5250): Chaträume laden wieder
   (Backend-Ensure 1 Probe statt ~200 D1-Calls, Allgemein
   selbstheilend), Liste Retry/Backoff + alte Liste bleibt,
   Polling-Backoff 429/503, Voice-only unverändert.
   Snapshot 97 / KI5 (5141–5150) – Voice-only 100x:
   5141 Polling holt Raum-Detail frisch (Admin-Modus AN: Aufnehmen
   in 'Allgemein'/Moderations-Ansicht aktiv, AUS: normal/grau;
   Bann/Beitritt ohne Neuoeffnen aktuell), Hinweis widerspricht
   can_send_voice nie. 5142 Detail-null loescht kein Recht,
   Bann schlaegt Mitgliederliste, loadRooms synct Voice-UI.
   5143 Koordinaten nie: Unicode-Minus, Grad-Paar, und/&-Paar,
   GPS-/Koordinaten-Label. 5144 Standort/Dating-aktiv nur ohne
   Moderations-Pause/Unberechtigung. 5145 Recorder stoppt vor
   120 s, Vorschau nie ueber 120 s gekappt gesendet. 5146
   Hintergrund bricht Mikrofon-Pending ab (kein Leak).
   5147 Premium-Likes Zaehler/Profile konsistent, ohne Premium
   nur Anzahl. 5148 Block-Sync entfernt Premium-Likes-Zeilen.
   5149 Sende-Echo: Empfaenger-user_id ist kein Absender.
   5150 Tests. Wallet unberuehrt, nichts veroeffentlicht.
   Vorher Snapshot 96 / KI5 (5041–5050) – Voice-only 100x:
   5041 Vorschau waehrend Senden zentral unverwerfbar (nur Server-
   Erfolg verwirft), Mikrofon-Pending abbrechbar, kein Record
   waehrend Senden. 5042 can_send_voice (Haupt-Admin) konsistent:
   Bann-Hinweis/Join-Zwang/Raumliste widersprechen dem Gate nicht,
   anderer Admin bleibt bei Raum-Bann zu. 5043 Koordinaten nie:
   N/E-Dezimal, Breite/Laenge, Pipe-Paar, Link-Fragment, Bild-URL-
   Query. 5044 Swipe: pointercancel loest nie Like/Nein aus,
   zweiter Finger kapert die Geste nicht. 5045 Dating-Formular:
   kaputte Serverwerte nie als [object Object] speichern.
   5046 Playback-Erhalt: Spielendes schlaegt nur Fokussiertes.
   5047 Sende-/Loesch-Echo: Ziel-IDs auch flach geprueft.
   5048 Freunde-Thread/Mutual: ID-Konflikt/unberechtigt = kein
   Voice. 5049 Block entfernt Premium-Likes-Zeile + Freunde auch
   mit id statt user_id. 5050 Tests. Wallet unberuehrt.
   Vorher Snapshot 95 / KI5 (4941–4950) – Admin-Voice + Voice-only:
   4941 Admin (is_admin, Admin-Modus an) darf in der Moderations-
   Ansicht aufnehmen/senden: Button aktiv, Beitritt wird vor der
   Aufnahme serverbestaetigt nachgeholt (Backend-Voice braucht
   Mitgliedschaft), Voice-Liste auch fuer Moderation geladen,
   privater Raum fuer Admin direkt Beitreten statt Anfrage.
   Nicht-Admin-Moderation bleibt sendegesperrt, Bann bleibt zu.
   4942 Vorschau waehrend Senden nicht verwerfbar, client_msg_id-
   Echo muss passen. 4943 api-Timeout deckt Body-Lesen ab.
   4944/4945 Koordinaten nie: mehr Formen redigiert (auch Alt-
   Text), Raum-/Dating-Eingaben mit Koordinaten abgelehnt.
   4946 Kein aria-live-Spam (Timer/Liste/Verlauf). 4947 Laufende
   Voice + Fokus ueberleben Re-Render. 4948 Block entfernt auch
   Premium-Likes-Zeile. 4949 Create-/Aktivitaet-Echo geprueft.
   4950 Tests. Wallet unberuehrt, nichts veroeffentlicht.
   Vorher Snapshot 93 / KI5 (4741–4750) – Voice-only weiter gehaertet:
   4741 Recorder-Fehler/Track-Ende/kein Audio-Track verwirft ehrlich,
   4742 Hintergrund stoppt Aufnahme in Vorschau, pagehide/Tabwechsel
   Mikrofon+Vorschau weg, 4743 Premium-Likes Zaehler/Profile konsistent
   (kein falsches 50+/niemand), Basis gratis, 4744 Swipe-Bestaetigung
   muss Person/Like/Match meinen, 4745 Melden-Bestaetigung muss Ziel
   meinen, 4746 Unmatch-Bestaetigung muss Match meinen, 4747 Admin-
   Knopf/Sheet nur mit bestaetigtem Recht (Fehler/Rechteverlust =
   versteckt+zu), 4748 Standort nach Berechtigung erneut Profil-Gate
   vor POST, 4749 keine falsche Verbindungs-/404-/413-Meldung,
   4750 Tests. Wallet/Admin-Anzeige sonst unberuehrt.
   100x-Nachpruefung: mine nie fremd (Match/Freund), Raum-/Follow-
   Aktionen nur mit passendem Echo, Raumname-Toast gefiltert,
   Freunde-Meta erst nach Mutual-Bestaetigung, Inbox-Voice-
   Vorschau ehrlich. Probe ki5-100x-probe.mjs (138+ Checks).
   Vorher Snapshot 92 / KI5 (4641–4650) – Voice-only gehaertet:
   4641 Raum-Bann/Block stoppt Aufnahme+Vorschau, 4642 Freunde-
   Voice nur bestaetigt gegenseitig (Server-Thread allein reicht
   nicht zum Aufnehmen/Senden), 4643 Premium-Likes: Zeile erst
   nach Server-Erfolg weg, Zaehler strikt, 4644 Dating-Navigation
   auch bei unbekanntem Profil zu, 4645 Standort nur mit eigenem
   Dating-Profil + ausdruecklichem Klick, 4646 Voice-Kommentar in
   Aktivitaeten mit Melden/Blockieren, 4647 Recorder hart max.
   120 s (auch bei gedrosseltem Timer), 4648 Sende-Bestaetigung
   muss von mir sein, 4649 toter Emoji-Kommentar raus, 4650 Tests.
   Vorher Snapshot 91 / KI5 (4541–4550) – Freunde-Voice direkt:
   nur gegenseitige Freunde oeffnen den 1:1-Chat (4541), eigene
   Ansicht ohne Textfeld/Emoji/Bild-Senden, Alt-Text nur Verlauf
   (4542), Recorder als drittes Ziel 'friend' mit frischem
   Mutual-/Block-Gate bei Aufnahme+Senden (4543), Vertrag
   GET/POST /chat-rooms/friend-voice(?user_id=|{user_id,
   client_msg_id,audio:{mime,data_base64,duration_ms}}),
   Audio/DELETE /chat-rooms/friend-voice/<id>[/audio],
   POST /chat-rooms/friend-voice/read {user_id} (4544), Verlauf
   strikt Absender ich/Freund + kanonische Audio-URL (4545),
   Melden/Blockieren fremd, Loeschen eigen (4546), Stadt/grobe
   Entfernung nur noch Swipe-Karten, nicht Profil-Sheet (4547),
   kein Bild-Upload/EXIF in Chat (4548), Freunde-Ungelesen nur
   aus echtem Server-Feld (4549), Zurueck genau ein Schritt
   Freunde-Chat -> Freunde (4550). Erfolg nur Server-Antwort;
   fehlt das Backend, ehrlicher Fehler statt Fake-Erfolg.
   Vorher Snapshot 90 / KI5 (4441–4450) – Alles Sprachnachricht ausser
   Live/Spiele: Freunde ohne Text-Chat (Voice nur Raum/Match,
   4441), Kommentare in Aktivitaeten nur als Voice (4442),
   fremde Voice-Bubble mit Melden+Blockieren (4443), Meldung
   mit Voice-ID fuer Moderation (4444), Recorder ohne Doppel-
   start/Race (4445), nur ein Audio gleichzeitig (4446),
   Sende-Gate frisch Block/Bann/Match (4447), Dating-Likes
   mit denselben Gates wie Swipe-Karten, Stadt/grobe Entfer-
   nung nur im Swipe-Kontext, Koordinaten nie (4448), kein
   Textfeld/Alt-Text in Vorschau/Suche (4449), Bilder ohne
   Upload/EXIF/GPS in Chat (4450). Erfolg nur Server-Antwort.
   Vorher Snapshot 89 / KI5 (4341–4350) – Chaträume nur Sprachnachricht
   (Hats: alles Voice außer Livestream/Spiele, dort Wahl):
   Raum-Composer ohne Textfeld/Emoji/Bild-Senden (Alt-Text/-Bild
   nur Verlauf), Recorder max. 120 s mit Timer/Verwerfen/Vorschau
   (generisch für Raum + Dating-Match), Senden POST
   /chat-rooms/<id>/voice {audio_base64,mime,duration_ms,
   client_msg_id}, Liste GET /chat-rooms/<id>/voice im Verlauf
   (Dauer/Player), Audio /chat-rooms/voice/<id>/audio, eigene
   DELETE /chat-rooms/voice/<id>. Erfolg nur Server-Bestätigung.
   Vorher Snapshot 87 / KI5 (4141–4150) – Chaträume/Freunde/Dating/
   Postfach: api() nur mit echtem ok:true als Erfolg (4141),
   Koordinaten auch als Plus-Code/Karten-Parameter nie zeigen
   (4142), Aktions-Antworten (Sichtbarkeit/Löschen/Mod/Einladen/
   Anfrage/Admin-Meldung/Follow) müssen zur Aktion passen (4143),
   Canvas-JPEG exakt ohne Anhang/Doppel-SOF (4144), Dating-
   Pausieren/Löschen/Standort/Speichern/Swipe nur mit bestätigtem
   Stand als Erfolg (4149), Zurück ohne veraltete Einträge/
   hängende Pop-Unterdrückung (4150). Backend s. src/chatrooms.js
   (4145–4148).
   Dating nur Sprachnachricht (Hats): Match-Chat ohne Textfeld/
   Emoji, Aufnahme per MediaRecorder (max. 2 Min., Timer,
   Vorschau, Verwerfen), Senden nur mit Server-Bestätigung,
   Abspielen mit Dauer, eigene löschen, Melden/Blockieren bleibt.
   Alte Textnachrichten bleiben als Verlauf sichtbar, neue gehen
   nur als Voice. (Snapshot 89: Chaträume jetzt ebenfalls Voice.)
   Vorher KI4 (4031–4040) – Chat/Dating: Block/Entblocken/Bann/
   Entbannen nur mit passender Server-Antwort als Erfolg (kein
   Fake-Erfolg bei falscher ID/Flag, „war schon …“ ehrlich),
   Block-Fallback nicht bei Auth/Rate-Limit/Serverfehler,
   Koordinaten nie in Anzeigetexten/Profil-Links/Serverfehlern,
   Dating-Standort nur nach bestätigtem has_location, Canvas-
   JPEG vor dem Senden bytegeprüft ohne APP1/EXIF/COM.
   Flivanto Snapshot 85 / KI6 (3951–3960) – Chaträume/Freunde/
   Dating/Postfach: Block-/Dating-Flags auch unter partner/
   other_user/match_user (3951), Aktivitäts-Akteur auch author/
   from_user/sender (3952), personLike author/partner ohne
   Hybrid (3953), Manage-Anfrage unberechtigt nicht freigebbar
   (3954), Raum-Detail Bann/Privat fail-closed (3955), Dating-
   Gates auch actor/author/partner (3956), Postfach-Absender
   auch author/from_user (3957), Blockliste auch blocked_user
   (3958). Bilder Backend s. src/chatrooms.js (3959/3960).
   Vorher Snapshot 84 / KI6 (3851–3860) – Chaträume/Freunde/
   Dating/Postfach: author/from_user/partner auch verschachtelt
   berechtigt+18–120 (3851), Block-/Dating-Flags auch unter
   actor/sender/author (3852), personLike ohne Hybrid aus zwei
   verschachtelten Personen (3853), Raumliste unbekannter
   Bann/privat fail-closed + unberechtigter Ersteller ohne Chip
   (3854), entschiedene Anfrage auch verschachtelt (3855),
   Postfach-Partner-Objekt muss dieselbe Match-Person sein
   (3856), Dating-Karte nur mit Standort + ohne Block-Flag
   (3857), eigenes Dating ohne Stadt-Konflikt darunter (3858).
   Bilder Backend s. src/chatrooms.js (3859/3860).
   Vorher Snapshot 82 / KI6 (3651–3660) – Chaträume/Freunde/
   Dating/Postfach: geliefertes Alter auch verschachtelt nur
   18–120 (3651), eigenes Dating-Gate ohne explizit
   Unberechtigte (3652), personLike ohne fremde verschachtelte
   Identität (3653), Absender auch über author/from_user/user
   geprüft (3654), Postfach ohne explizites Nicht-Match/
   Dating-Aus (3655), Admin-Meldungen ohne ID-Konflikt/Status-
   Widerspruch (3656), Raum-Detail-Merge ehrlich (3657), Stadt/
   Entfernung auch verschachtelt nur mit Opt-in (3658). Bilder
   Backend s. src/chatrooms.js (3659/3660). Regeln unverändert.
   Vorher Snapshot 81 / KI6 (3551–3560) – Chaträume/Freunde/
   Dating/Postfach: Blockliste ohne ID-Konflikte (3551),
   verschachtelt explizit Unberechtigte raus (3552), Aktivitäten
   ohne unberechtigte/eigene Akteure + Block-Propagation über
   verschachtelte Akteur-ID (3553), kaputte Zusatz-Absender-ID
   ist Nachrichten-Konflikt (3554), Postfach-Absender strikt
   (3555), Dating-Karte/-Foto verschachtelt ehrlich (3556),
   „Dein Raum“ auch nur mit owner_id + Detail-Merge ohne
   Ersteller-Konflikt-Überschreiben (3557), Manage-/Mitglieder-
   Listen ohne verschachtelte Fremd-Identität (3558). Bilder
   Backend s. src/chatrooms.js (3559/3560). Regeln unverändert.
   Vorher Snapshot 80 / KI6 (3451–3460) – Chaträume/Freunde/
   Dating/Postfach: Identitäts-Konflikte auch bei Dating-Karte/
   Postfach-Top-Level/Aktivitäts-Akteur/Raum-Ersteller (3451/3457),
   explizit unverifizierte/deaktivierte/suspendierte Personen raus
   (3452), Einladungslink nie auf localhost/private Hosts (3453),
   Freunde-Kappung aus Server-Flag + kein Freund ohne mutual
   (3454), Postfach-Suche ohne Dritt-Absender-Text (3455), Dating-
   Foto nur vom Karteninhaber (3456), kein Raum mit kaputter/
   widersprüchlicher ID öffnen (3458), fremde Raum-Detailantwort
   übernimmt den Chat nicht (3459), Dating-Aus schließt offenen
   Match-Chat (3460). Alle übrigen Regeln unverändert (nur
   registrierte verifizierte 18–120, Dating nur eigenes Profil +
   aktivierte Stadt sonst unsichtbar, Chat nur Match, Koordinaten
   nie, Block/Bann überall, Bilder ohne EXIF/GPS, Ungelesene
   ehrlich, keine Fake-Freunde/-Nachrichten, Zurück genau eins).
   Vorher Snapshot 79 / KI6 (3351–3360) – Chaträume/Freunde/
   Dating/Postfach: Dating-Tab/-Karten nur mit gültigem Alter und
   nicht explizit unsichtbarem/pausiertem/fehlendem Dating-Profil
   (3352), Identitäts-Konflikte (user_id vs. id, sender_id vs.
   sender-Objekt, match_id vs. id) sind Fake und fliegen raus
   statt Block/Match zu umgehen (3353/3355/3356), Freunde-Listen
   ohne geliefertes Alter ausserhalb 18–120 (3355), Manage-/
   Admin-/Aktivitäts-IDs strikt (3359), read_at nur mit echtem
   Datum als „Gelesen“ (3358), Raum-Flags/Rollen auch beim
   Detail-Merge normalisiert, is_me nur mit eigener ID (3354).
   Alle übrigen Regeln unverändert (nur registrierte verifizierte
   18–120, Dating nur eigenes Profil + aktivierte Stadt sonst
   unsichtbar, Chat nur Match, Koordinaten nie, Block/Bann
   überall, Bilder ohne EXIF/GPS, Ungelesene ehrlich, keine
   Fake-Freunde/-Nachrichten, Zurück genau eins).
   Vorher Snapshot 78 / KI6 (3251–3260) – Chaträume/Freunde/
   Dating/Postfach: Nachrichten nur mit gültiger ID + echter
   Absender-Identität (sender_id-Fallback, mine aus Absender statt
   Flag, Block-Filter greift auch ohne sender-Objekt), moderierte
   Platzhalter zählen im Lesestand-Gate als gesehen (Badge hängt
   nicht), Kappung aus Server-Flags statt Längen-Raterei (Dating/
   Follow-Anfragen/Personen-Suche), Dating/Postfach mit
   geliefertem Alter nur 18–120, Raum-/Mitglieder-IDs und Rollen
   strikt. Alle übrigen Regeln unverändert (nur registrierte
   verifizierte 18–120, Dating nur eigenes Profil + aktivierte
   Stadt sonst unsichtbar, Chat nur Match, Koordinaten nie,
   Block/Bann überall, Bilder ohne EXIF/GPS, Ungelesene ehrlich,
   keine Fake-Freunde/-Nachrichten, Zurück genau eins).
   Vorher Snapshot 77: Profil-Links sicher extern
   (112/6645: keine eingebaute Video-Funktion mehr).
   Vorher Snapshot 75 / KI6 (2951–2960) – Chaträume/Freunde/
   Dating/Postfach: Einlade-Suche nutzt Server-truncated statt
   10er-Raterei, ehrliche Toasts fuer erneuerte Einladung,
   Sichtbarkeit ohne Wechsel und schon geloeschte Nachricht.
   Vorher Snapshot 74 / KI6 (2851–2860) – Chaträume/Freunde/
   Dating/Postfach: Kappung überall aus Server-Flags
   (truncated/has_more) statt Längen-Raterei (Manage-Einladungen/
   -Anfragen, Bannliste, Admin-Meldungen, Postfach-Badge in
   loadBadges); Block-Sync kennt truncated (exakt 200 ohne
   Kappung ist komplett, Entblocken auf anderem Gerät greift).
   Vorher Snapshot 71 / KI6 (2551–2560) – Zurück geht immer genau
   einen Schritt: Bild/Sheet/Emoji-Panel zuerst, dann Raum-Chat zur
   Liste bzw. Match-Chat ins Postfach, dann Bereich zu Räume; erst
   am Anfang (Raumliste) verlässt Zurück den Bereich zur Shell/App.
   Manuelles Schließen (‹/X/Backdrop/Escape/Reiter) verbraucht den
   eigenen Verlaufseintrag, kein Doppel-Zurück, keine Sackgasse.
   Vorher Snapshot 70 / KI6 (2451–2460) – Chaträume/Freunde/
   Dating/Postfach. 2457 Match-/Dating-Texte in Codepoints statt
   UTF-16-maxlength, 2458 Profilbild-/Banner-/Dating-Foto-Pfade nur
   mit eigenem Nutzernamen (keine Identitäts-Imitation), 2459
   Nachrichten-/Aktivitäts-/Meldungs-Texte ohne Bidi/Steuerzeichen,
   2460 Postfach: eine Zeile je Person (kein Doppel-Match mit
   doppelten Ungelesenen). Rest Server (src/chatrooms.js).
   Vorher Snapshot 69 / KI6 (2351–2360) + Snapshot 68 / KI6 (2251–2260) – Chaträume/Freunde/
   Dating/Postfach. 2260 Zeichenlängen in Codepoints wie Server/DB
   (Emoji zählt 1 statt 2: Zähler, Emoji-Einfügen, Senden, Raum
   erstellen; maxlength zählt UTF-16 und ist raus), Rest Server
   (src/chatrooms.js): strikte IDs/Flags, Block beidseitig,
   before_id=0, Freigabe-/Hierarchie-/Bidi-/Bild-Metadaten-Fixes.
   Vorher Snapshot 67 / KI6 (2151–2160) – Chaträume/Freunde/
   Dating/Postfach. 2151 Ersteller-Fallback + Einladungs-Antwort
   identitäts-/flag-sicher, 2152 gelöscht/moderiert/eigen/blockiert
   nur bei echtem Wahr, 2153 Label-Maps prototype-sicher
   („constructor“ ist kein Geschlecht/Icon), 2154 Profil-Links nie
   auf localhost./Intranet/reservierte Netze, 2155 Personen-IDs
   gültig + id-Fallback (Freunde), 2156 Dating-Alter/Präferenzen
   streng dezimal, 2157 Postfach-Identität normalisiert,
   2158 Datum streng (kein 31.02., keine Arrays/Epoch-0),
   2159 @Nutzername nur echt gültig angezeigt/genutzt,
   2160 Anzeigetexte ohne Bidi/Steuerzeichen, Namen/Tags gekappt.
   Vorher Snapshot 66 / KI6 (2051–2060) – Chaträume/Freunde/
   Dating/Postfach. 2051 Dating-Gate strikt (kein "false"-String als
   aktiv), 2052 Match/Premium/Folgen/Senden nur bei echtem Wahr,
   2053 kaputte Textfelder nie als [object Object], 2054 Suche
   "@ name" normalisiert, 2055 Zähler/Badges streng geparst,
   2056 Serverfehler ohne Koordinaten/Kontaktdaten-Leak, 2057
   Profil-Links nie auf lokale/private Hosts, 2058 Profil-Refresh
   nur bei gleicher Person, 2059 Sheet-Fokus-Race behoben,
   2060 Bilder: Größen-/Typ-Check vor Canvas-Re-Encode (EXIF weg).
   Vorher Snapshot 64 / KI3 (1821–1830) – Freunde einladen/Chat/
   Dating/Postfach. 1821 Einladungs-Karte oben bei Freunde, 1822
   Link teilen (Web-Share, sonst ehrlich Kopieren), 1823 Link
   kopieren (Clipboard + manuelle Auswahl als Fallback), 1824 Link
   nur zur Startseite/Registrierung – kein Referral, keine
   Belohnung, kein Fake-/Auto-Freund, 1825 Einladungstext nur mit
   echtem eigenen @Nutzernamen, Freund erst nach Registrierung +
   gegenseitigem Folgen, 1826 Freunde finden leichter (2-Zeichen-
   Hinweis, Suche löschen, bei keinem Treffer einladen), 1827 leere
   Freundesliste führt zum Einladen statt Fake-Personen, 1828
   Dating-Gate unverändert (nur eigenes Profil + Stadt), 1829
   Block/Badges unverändert ehrlich (Einladen zählt nirgends),
   1830 Abbruch/Fehler beim Teilen/Kopieren ehrlich + Doppel-Tipp-
   Schutz. Kein neues Spiel, Wallet wird nicht berührt.
   Vorher Snapshot 61 / KI6 (1551–1560) – Chaträume + Freunde +
   Dating + Postfach. 1551/1552 Ältere-Nachrichten-Cursor rückt auch
   über blockierte/leere Seiten vor (keine Endlosschleife), 1553
   Raum-Badge bei Lesestand-Race ehrlich '?', 1554 Adresswörter
   (Weg/Platz/Ring/Hauptstr) sind keine Stadt, 1555 Block/Entblocken
   zieht Profil/Suchen/Zugang sofort nach, 1556 HEIC-Endungen im
   Datei-Dialog, 1557 entferntes Profilbild bleibt entfernt,
   1558 Match-Chat nur mit frischer Inbox-Zeile (Match+Person),
   1559 Aktivitäten-gelesen sofort sichtbar 0, 1560 Folgen/Anfrage/
   Block/Swipe teilen einen Personen-Busy-Schlüssel.
   Vorher Snapshot 60 / KI6 (1451–1460) – Chaträume + Freunde +
   Dating + Postfach. 1451 keine widersprüchlichen Doppel-Aktionen
   (Annehmen+Ablehnen u. ä. teilen einen Busy-Schlüssel), 1452
   Freunde-Suche nach Folgen/Anfrage-Entscheid frisch, 1453
   Entfernung nur als echte grobe Stufen (kein „ca. 1 km“), 1454
   Straßenangaben sind keine Stadt, 1455 Aktivitäten-Badge und
   sichtbarer Gelesen-Zähler stimmen überein, 1456 Block-Sync zieht
   auch Freunde/Suchen/Profil/Match nach, 1457 HEIC-Fotos per Canvas
   neu kodiert (EXIF/GPS weg), 1458 Meldungen ohne Doppel in einer
   Seite, 1459 Teilnehmer-/Einlade-Suche ehrlich bei Kappung, 1460
   Unicode-Initialen + lange Wörter sprengen kein Layout.
   Vorher Snapshot 59 / KI7 (1361–1370) – Chaträume + Freunde +
   Dating + Postfach. 1361 echte Städtenamen mit Unicode/Klammern
   (Frankfurt (Oder), São Paulo) zählen als Stadt, Koordinaten nie,
   1362 Raum-Menü: Blockierte entblocken statt erneut blockieren,
   1363 blockiertes Profil ohne Details/Fetch, 1364 Block/Entblocken
   zählt Raum-Badge echt neu, 1365 Lesestand rückt auch über
   blockierte Nachrichten vor, 1366 Blocklisten-Sync zieht sichtbare
   Listen nach, 1367 Entblocken räumt Raum-Stand auf, 1368 Noscript-
   Hinweis, 1369 Emoji nur bei offenem Senden, 1370 Fokus-Falle +
   lange Wörter sprengen kein Layout.
   Vorher Snapshot 58 / KI6 (1251–1260) – Chaträume + Freunde + Dating + Postfach.
   1251 Sheet-Schließen (Backdrop/X/Abbrechen) geht wieder, 1252 Raum
   eines blockierten Erstellers ohne Beitreten/Einladung/Anfrage und
   ohne Ersteller-Chip, 1253 Zugang verwalten: blockierte Anfrage
   nicht freigebbar, 1254 Entblocken im Personen-Menü/-Profil statt
   erneut Blockieren, 1255 Block-Sync-Races (frisch Blockierte bleiben
   in der Liste, frisch Entblockte werden nicht re-blockiert),
   1256 veraltete Dating-Profil-Antwort wirft niemanden aus Dating/
   Postfach, 1257 Gate-Ansicht räumt sich nach erfolgreichem Laden
   weg, 1258 identische echte Aktivitäten ohne ID nicht verstecken,
   1259 Koordinaten schon auf dem Gerät grob runden (exakt verlässt
   es nie), 1260 Dating-Erfolg (Pausieren/Löschen/Standort/Speichern)
   bleibt Erfolg, auch wenn das Nachladen danach fehlschlägt.
   Vorher Snapshot 57 / KI6 (1151–1160) – Chaträume + Freunde + Dating + Postfach.
   1151 Kappungs-Hinweise aus Rohzeilen (Einladen/Suche), 1152 Freunde-
   Zähler '+' aus Rohseiten, 1153 Dating-Fotos auch als eigenes
   Profilbild-/Banner-Media, 1154 entferntes Profilbild/ausgeblendete
   Stadt bleibt nicht als Altstand stehen, 1155 eigenes Profilbild im
   Match-Chat echt laden, 1156 Aktivitäten-Badge auch in gefilterter
   Ansicht ohne Blockierte, 1157 Blockliste vor Badge-Zählern laden +
   Entblocken auf anderem Gerät übernehmen, 1158 Block/Entblocken
   aktualisiert Badges auch ohne geladene Listen ('+' bleibt),
   1159 Postfach-Kappungshinweis aus Rohzeilen, 1160 Raum-Badge bei
   Suche ohne ungefilterten Stand ehrlich '?'.
   Vorher Snapshot 56 / KI7 (1061–1070) – Chaträume + Freunde + Dating + Postfach.
   1061 keine Doppel-Räume, 1062 keine Doppel-Nachrichten (Idempotenz
   je Chat+Text), 1063 ehrliche Badges, 1064 Bilder ohne EXIF (Canvas-
   Re-Encode), 1065 Dating nur mit eigenem Profil + Stadt, 1066 genaue
   Koordinaten nie zeigen, 1067 Match-Chat nur bei echtem Match,
   1068 Block gilt überall (auch Raum-Block beendet Match/Folgen),
   1069 Freunde ohne Doppel/Blockierte, 1070 Postfach ehrlich.
   Vorher Snapshot 55 / KI6 (951–960) – Chaträume + Freunde + Dating + Postfach.
   851 Räume erstellen/beitreten/suchen (Suche auch über Ersteller),
   852 private Räume, 853 Emoji ohne Textverlust, 854 echte Bilder,
   855 Melden/Blockieren, 856 Moderatoren, 857 Bannliste + Entbannen,
   858 ehrliche Badges, 859 keine Doppel (Raum + Nachrichten),
   860 Dating nur mit eigenem Profil + aktivierter Stadt, Match-Chat
   nur bei gegenseitigem Match, genaue Koordinaten nie zeigen.
   Chaträume privat (Einladung/Anfrage), Emoji, echte kleine Bilder,
   Admin-Meldungen. Freunde = gegenseitiges Folgen (Follow-Anfragen,
   Suche, Blockliste). Dating nur nach selbst erstelltem Dating-Profil
   + Stadt/grobem Standort; 1:1-Chat nur nach gegenseitigem Match.
   Postfach = Match-Chats + Aktivitäten. Keine Fake-Daten, keine Videos,
   kein Upload in Dating/Postfach. Profilbilder (avatar_url) überall mit
   Initialen-Fallback; fremdes Profil (Antippen) mit Banner/Links, falls
   die API sie liefert – sonst ehrlich ohne, nichts erfunden.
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
    filters: $('flvc-filters'),
    createOpen: $('flvc-create-open'),
    topToggle: $('flvc-top-toggle'), topPanel: $('flvc-top-panel'), /* 125/7902 */
    roomName: $('flvc-room-name'), roomMeta: $('flvc-room-meta'),
    chatStatus: $('flvc-chat-status'), messages: $('flvc-messages'),
    jump: $('flvc-jump-new'),
    back: $('flvc-back'), membersOpen: $('flvc-members-open'),
    roomAva: $('flvc-room-ava'), /* 115/6943 */
    adminOpen: $('flvc-admin-open'),
    roomVoiceRecord: $('flvc-room-voice-record'),
    roomVoiceTimer: $('flvc-room-voice-timer'),
    roomVoiceCancel: $('flvc-room-voice-cancel'),
    roomVoicePreview: $('flvc-room-voice-preview'),
    roomVoicePreviewAudio: $('flvc-room-voice-preview-audio'),
    roomVoicePreviewInfo: $('flvc-room-voice-preview-info'),
    roomVoiceSend: $('flvc-room-voice-send'),
    roomVoiceDiscard: $('flvc-room-voice-discard'),
    roomMenuOpen: $('flvc-room-menu-open'), members: $('flvc-members'),
    membersTitle: $('flvc-members-title'),
    tabs: $('flvc-tabs'),
    friendsView: $('flvc-friends-view'), datingView: $('flvc-dating-view'),
    inboxView: $('flvc-inbox-view'), matchView: $('flvc-match-view'),
    friendsBody: $('flvc-friends-body'), datingBody: $('flvc-dating-body'),
    inboxBody: $('flvc-inbox-body'), activityBody: $('flvc-activity-body'),
    activityFilters: $('flvc-activity-filters'),
    peopleSearch: $('flvc-people-search'), peopleResults: $('flvc-people-results'),
    peopleSearchClear: $('flvc-people-search-clear'),
    friendInvite: $('flvc-friend-invite'),
    friendInviteLink: $('flvc-friend-invite-link'),
    friendInviteShare: $('flvc-friend-invite-share'),
    friendInviteCopy: $('flvc-friend-invite-copy'),
    friendInviteCard: $('flvc-friend-invite-card'), /*146*/
    friendInviteStatus: $('flvc-friend-invite-status'),
    friendInviteClose: $('flvc-friend-invite-close'),
    friendInviteOpen: $('flvc-friend-invite-open'), /* 109/6343 */
    inboxSearch: $('flvc-inbox-search'), inboxSearchClear: $('flvc-inbox-search-clear'),
    inboxUnreadOnly: $('flvc-inbox-unread-only'),
    matchName: $('flvc-match-name'), matchMeta: $('flvc-match-meta'),
    matchStatus: $('flvc-match-status'), matchMessages: $('flvc-match-messages'),
    matchJump: $('flvc-match-jump'), matchAva: $('flvc-match-ava'),
    matchCall: $('flvc-match-call'), matchCallAudio: $('flvc-match-call-audio'), /* 112/6641 */
    matchVideo: $('flvc-match-video'), /* 115/6943 */
    matchVideoStage: $('flvc-match-video-stage'),
    matchVideoRemote: $('flvc-match-video-remote'),
    matchVideoLocal: $('flvc-match-video-local'),
    voiceRecord: $('flvc-voice-record'), voiceTimer: $('flvc-voice-timer'),
    voiceCancel: $('flvc-voice-cancel'),
    voicePreview: $('flvc-voice-preview'),
    voicePreviewAudio: $('flvc-voice-preview-audio'),
    voicePreviewInfo: $('flvc-voice-preview-info'),
    voiceSend: $('flvc-voice-send'), voiceDiscard: $('flvc-voice-discard'),
    friendView: $('flvc-friend-view'), friendName: $('flvc-friend-name'),
    friendMeta: $('flvc-friend-meta'), friendStatus: $('flvc-friend-status'),
    friendMessages: $('flvc-friend-messages'), friendJump: $('flvc-friend-jump'),
    friendAva: $('flvc-friend-ava'),
    friendVoiceRecord: $('flvc-friend-voice-record'),
    friendVoiceTimer: $('flvc-friend-voice-timer'),
    friendVoiceCancel: $('flvc-friend-voice-cancel'),
    friendVoicePreview: $('flvc-friend-voice-preview'),
    friendVoicePreviewAudio: $('flvc-friend-voice-preview-audio'),
    friendVoicePreviewInfo: $('flvc-friend-voice-preview-info'),
    friendVoiceSend: $('flvc-friend-voice-send'),
    friendVoiceDiscard: $('flvc-friend-voice-discard')
  };

  var state = {
    rooms: [], roomsLoaded: false, query: '', filter: 'all',
    room: null,          // aktueller Raum (aus messages.room oder Liste)
    roomVoice: [],       // 4341: Raum-Sprachnachrichten (Server-Liste)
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
    isAdminGlobal: false,     // eigenes is_admin aus der Raumliste (me.is_admin)
    reportCtx: null, confirmFn: null, lastFocus: null,
    tab: 'rooms', membersQuery: '', /* 119/7309 toter Sortier-Stand raus */
    friends: null, followRequests: null, friendsFilter: 'friends',
    peopleSeq: 0, blocks: null,
    datingProfile: undefined, // undefined=unbekannt, sonst echtes Profil-Objekt
    datingMode: 'discover', datingCards: [], nearbyRadius: 50,
    datingDaily146: null, datingDailySeq146: 0, /*146 Daily echt*/
    datingNextOffset: null, datingPageOffset: 0, /* 134 Pagination */
    inbox: null, inboxLoaded: false, activity: null, activityFilter: 'all',
    inboxUnread: 0, activityUnread: 0, /* echte Postfach-Badge-Teile */
    roomsHasMore: false, adminReportStatus: 'open',
    datingGateError: null, swipedIds: {},
    match: null, matchMessages: [], matchPollTimer: null,
    matchReturnTab: 'inbox', matchCall: null, datingMatchesSeq: 0, /* 112/6641 */
    friend: null, friendMessages: [], friendPollTimer: null,
    friendPolling: false, friendNearBottom: true, friendReadSentId: 0,
    friendTextReadSentId: 0, /* 129/8305 je Chat, nie Alt-ID */
    friendThreads: null, friendThreadsError: null, friendUnread: 0,
    friendBadgePlus: false, friendThreadsSeq: 0,
    matchPolling: false, matchNearBottom: true, matchHasOlder: true,
    messagesPendingInitial: false, matchPendingInitial: null,
    membersError: null, friendsErrors: null, datingSeq: 0,
    adminSeq: 0, activitySeq: 0,
    roomsOffset: 0, friendsSeq: 0, inboxSeq: 0,
    manageSeq: 0, profileSeq: 0, openSheet: null, roomsError: false,
    roomsLoadedOnce: false, /* 98/5244: Fehler loescht echte Liste nie */
    roomsQueryLoaded: null, /* 99/5341: Suche, zu der state.rooms gehoert */
    sessionLost: false, /* 99/5344: 401 schliesst jedes Voice-Gate */
    apiSeq: 0, sessionSeq: 0, /* 100/5444: Session-Stand nur juengste Anfrage */
    roomsPendingAppend: false, /* 100/5441: Mehr-Klick waehrend Laden */
    datingCardsKey: null, /* 100/5445: Modus+Radius der Karten */
    pollBackoffUntil: 0, pollFailures: 0, /* 98/5245: 429/503-Backoff */
    matchReadSentId: 0, voiceReadSentId: 0,
    voiceRecorder: null, voiceStream: null, voiceChunks: [],
    voiceStartedAt: 0, voiceTimerInt: null, voicePreviewData: null,
    voiceRecordingTarget: null, // {kind:'room'|'match'|'friend', id}
    voicePending: false, voiceGen: 0, /* 4445: kein Doppelstart */
    matchNotice: null, matchNoticeId: null, badgesSeq: 0,
    /* Snapshot 50: Pagination fuer Meldungen/Sperren, Idempotenz-
       Schluessel fuer Sende-Retries (kein Doppel bei Timeout). */
    adminReports: [], adminReportsOffset: 0, adminReportsHasMore: false,
    bansOffset: 0, bansHasMore: false, bansLoaded: [],
    activityBadgeUnknown: false, inboxBadgeUnknown: false,
    activityBadgePlus: false, inboxBadgePlus: false, /* Kappung: Summe ist Mindestwert */
    pendingCreateRooms: {}, /* Snapshot 56: Idempotenz je Raum-Entwurf */
    sheetSeq: 0, imageSeq: 0, datingLoadSeq: 0, /* Snapshot 52: Race-Schutz */
    myPerson: null, personProfileSeq: 0, /* Snapshot 53: eigenes/fremdes Profil */
    /* Snapshot 55: ehrliche Raum-Badge auch waehrend Suche, Block
       sofort ueberall, Pagination ohne Endlosschleife. */
    roomsBadgeSum: null, roomsBadgePlus: false, blockedIdsLocal: {},
    roomsNoNewPages: 0, bansNoNewPages: 0, adminNoNewPages: 0,
    /* Snapshot 57: Kappung ('+') aus den rohen Server-Seiten merken –
       nach Dedupe/Block-Filter ist die sichtbare Länge kleiner und
       die Zahl sähe falsch exakt aus. */
    friendsCapped: {}, friendsBadgePlus: false, inboxRawCapped: false,
    /* Snapshot 58: Block-Sync-Races – Name frisch Blockierter (Liste
       darf sie nicht verlieren, wenn die Server-Liste älter ist) und
       Zeitpunkt frisch Entblockter (ältere Server-Liste darf sie
       nicht wieder blockieren). */
    blockedLocalNames: {}, unblockedLocal: {},
    /* Snapshot 60: offenes Profil (Block-Sync) + schon Eingeladene
       je Raum (Einlade-Suche darf keinen Doppel-Knopf zeigen). */
    personProfileCurrent: null, invitedLocal: {},
    /* Snapshot 61: Älteste je geladene Nachrichten-ID (auch von
       blockierten/leeren Seiten) als Cursor für „Ältere laden“ und
       ehrlich unbekannte Raum-Badge nach Lesestand-Race. */
    oldestFetchedId: null, matchOldestFetchedId: null,
    roomsBadgeUnknown: false,
    /* Snapshot 62: Lesestand-Races gegen ältere Listen-/Badge-
       Antworten und ehrliche Dating-Kappung. */
    matchReadSeq: 0, matchReadDone: {}, roomsReadSeq: 0,
    roomsReadDoneRoomId: null, datingRawCapped: false,
    /* Snapshot 65 (1951/1952/1960): Lesestand-Gate je geöffnetem
       Chat (Ungelesen beim Öffnen + größte ID des ersten Fensters)
       und Entwürfe je Raum/Match (nur diese Sitzung, nie gesendet). */
    roomReadGate: null, matchReadGate: null,
    /* 113/6741: Auto-Live (Listen/Badges ohne manuelles
       Aktualisieren), Render-Signaturen gegen Scroll-/Fokus-/
       Playback-Abbruch bei unveraendertem Stand. */
    liveSig: {}, autoLiveBusy: false, autoLiveQuiet: false,
    autoLiveTick: 0, autoLiveLastAt: 0, autoDatingKey: null,
    /* 119/7304-7307: Datum-Stand, Recorder-Stopp, Auto-Live. */
    renderedDayKey: null, voiceStopping: false,
    voiceStoppingRec: null,
    voiceStopRequestedAt: 0, autoBadgesBusy: false,
    callStarting: false, /* 120/7406 Anruf-Mikrofon-Frage laeuft */
    autoLiveForcePending: false,
    textDrafts: {}, textPendingIds: {}, /* 127/8103-8105 Entwurf je Chat */
    canSeeDatingTestProfiles: null, /* 133: null=unbekannt, Server entscheidet */
    datingTest134: null, datingTestSeq134: 0, /* 134 TEST-Modus */
    datingTestDeniedUntil137: 0, datingCardsLoading137: false,
    msgActionsOpen145: {} /*145 Aktionen je Nachricht offen*/
  };

  /* 125/7902: Oberer Bereich (Suche/Filter/Meldungen/
     Support) auf-/zuklappbar, standardmaessig ZU kompakt.
     Zustand wird gemerkt (localStorage, Session-Fallback
     falls blockiert). Das Panel steht ausserhalb von
     #flvc-rooms: Auto-Live baut nur Liste/Filter-Chips
     neu und fasst hidden/Pfeil nie an - kein Flackern,
     kein Zuruecksetzen, kein Scroll-Sprung durch Polling.
     Nur der Pfeil (oder Suche-Loeschen aus der Leerliste)
     aendert den Zustand. */
  var TOP_PANEL_KEY = 'flvc-chat-top-open-v1';
  /*142/9612: Standard ZU bei JEDEM Start, damit die Chats
    voll sichtbar sind. Frueher wurde "offen" gemerkt und
    das Panel stand nach Reload wieder offen ueber der
    Liste. Offen gilt jetzt nur in dieser Ansicht; ein
    alter gemerkter Stand wird weggeraeumt, nie geoeffnet. */
  var topPanelOpen = false;
  try { window.localStorage.removeItem(TOP_PANEL_KEY); } catch (e) {}
  try { window.sessionStorage.removeItem(TOP_PANEL_KEY); } catch (e) {}
  function applyTopPanel() {
    if (els.topPanel) els.topPanel.hidden = !topPanelOpen;
    if (els.topToggle) {
      els.topToggle.setAttribute('aria-expanded',
        topPanelOpen ? 'true' : 'false');
      syncTopPanelActive();
    }
  }
  function setTopPanelOpen(open) { /*142/9612 nie merken*/
    topPanelOpen = !!open;
    /* Fokus nie in verstecktem Panel verlieren. */
    if (!topPanelOpen && els.topPanel && document.activeElement &&
        els.topPanel.contains(document.activeElement) &&
        els.topToggle) {
      try { els.topToggle.focus({ preventScroll: true }); }
      catch (e3) { els.topToggle.focus(); }
    }
    applyTopPanel();
  }
  /* Aktive Suche/Filter auch zugeklappt erkennbar (Punkt
     am Pfeil + aria-Label), sonst wirkt die Liste grundlos
     gefiltert. */
  function syncTopPanelActive() {
    if (!els.topToggle) return;
    var active = false;
    try {
      active = !!(state && ((state.query || '').trim() ||
        (state.filter && state.filter !== 'all')));
    } catch (e) { active = false; }
    els.topToggle.classList.toggle('has-active', active);
    els.topToggle.setAttribute('aria-label',
      (topPanelOpen ? 'Suche, Filter und mehr ausblenden'
        : 'Suche, Filter und mehr anzeigen') +
      (active && !topPanelOpen ? ' (Suche/Filter aktiv)' : ''));
    /*153/11985: Titel folgt dem Zustand (war statisch).*/
    els.topToggle.title = topPanelOpen
      ? 'Suche, Filter und mehr ausblenden'
      : 'Suche, Filter und mehr';
  }
  if (els.topToggle) {
    els.topToggle.addEventListener('click', function () {
      setTopPanelOpen(!topPanelOpen);
    });
  }
  applyTopPanel(); /* 138/9222 Standard ZU auch ohne Inline-Script */
  /* 126/8002: anderer Tab klappt um -> hier mitziehen,
     ohne erneut zu speichern (keine Schleife). Auto-Live
     bleibt aussen vor. */
  window.addEventListener('storage', function (ev) {
    if (!ev) return;
    /* 127/8101+129/8301: Speicher geleert (key null) ODER
       Key entfernt (newValue null) = Standard ZU, alter
       Session-Stand darf nicht wieder oeffnen. */
    if (ev.key === null || (ev.key === TOP_PANEL_KEY &&
        ev.newValue === null)) {
      try { window.sessionStorage.removeItem(TOP_PANEL_KEY); }
      catch (e) {}
      if (topPanelOpen) setTopPanelOpen(false); /*142*/
      return;
    }
    /*142/9612: Fremder/alter Stand oeffnet hier nie;
      nur Schliessen (oben) wird uebernommen. */
    if (ev.key === TOP_PANEL_KEY && ev.newValue === '0' &&
        topPanelOpen) setTopPanelOpen(false);
  });
  /* 126/8003: Esc schliesst den Klappbereich (Fokus geht
     zum Pfeil). In der Suche mit Text loescht Esc erst
     den Text (nativ), schliesst nicht gleich mit. */
  /* 127/8101: Esc auch wenn der Fokus auf dem Pfeil selbst steht. */
  if (els.topToggle) els.topToggle.addEventListener('keydown', function (ev) {
    if (ev && ev.key === 'Escape' && topPanelOpen) {
      ev.preventDefault(); setTopPanelOpen(false);
    }
  });
  if (els.topPanel) {
    els.topPanel.addEventListener('keydown', function (ev) {
      if (!ev || ev.key !== 'Escape' || !topPanelOpen) return;
      var t = ev.target;
      /*153/11986: Esc in der Suche loescht zuerst Suche
        UND state.query (nativ leerte nur das Feld, Liste
        blieb gefiltert + Aktiv-Punkt stehen). Zweites Esc
        (Feld leer) schliesst den Klappbereich.*/
      if (t && els.search && t === els.search && t.value) {
        ev.preventDefault();
        clearTimeout(searchTimer);
        t.value = ''; state.query = '';
        syncSearchClear(); renderRooms(); loadRooms();
        return;
      }
      if (t && t.tagName === 'INPUT' && t.value) return;
      ev.preventDefault();
      setTopPanelOpen(false);
    });
  }
  applyTopPanel();

  /* 113/6742: Liste nur neu rendern, wenn sich echt etwas
     geaendert hat (Minuten-Bucket fuer relative Zeiten).
     Unveraendert = DOM bleibt stehen: kein Scroll-Sprung,
     kein Fokus-Verlust, laufende Sprachnachricht spielt weiter,
     Aufnahme/Vorschau werden nie angefasst. */
  function liveSigOf(v) {
    try { return JSON.stringify(v); }
    catch (e) { return 'x' + Date.now(); }
  }
  function liveMinute() { return Math.floor(Date.now() / 60000); }
  /* 119/7304: Kalendertag-Schluessel – nach Mitternacht darf
     die Datum-Pille nicht weiter "Heute" fuer gestern sagen,
     nur weil der Poll keine neue Nachricht brachte. */
  function chatDayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate();
  }
  function liveRenderSkip(key, container, sig) {
    if (!container || !container.childNodes.length) return false;
    if (!container.dataset || container.dataset.liveRendered !== key)
      return false;
    var prev = state.liveSig[key];
    return !!(prev && prev.sig === sig &&
      prev.count === container.childNodes.length);
  }
  function liveRenderDone(key, container, sig) {
    if (!container) return;
    if (container.dataset) delete container.dataset.liveError;
    state.liveSig[key] = { sig: sig, count: container.childNodes.length };
    if (container.dataset) container.dataset.liveRendered = key;
  }
  function invalidateLiveSig(key) { delete state.liveSig[key]; }
  /* 113/6743: Auch bei echter Aenderung Scroll-Position,
     Fokus (gleicher Knopf) und Voice-Playback erhalten. */
  /* 116/7047: Fokus-Schluessel zaehler-sicher: Filter-Chip
     "Alle (3)" -> "Alle (4)" und Zeile ", 2 ungelesen" ->
     ", 3 ungelesen" duerfen den Fokus beim Auto-Live-
     Re-Render nicht verlieren. */
  function focusKeyOf(node) {
    /*146: stabiler Schluessel (Voice-Play wechselt
      Abspielen/Pause, Fokus darf nicht verloren gehen).*/
    if (node.dataset && node.dataset.focusKey)
      return node.dataset.focusKey;
    var key = node.getAttribute('aria-label') ||
      (node.textContent || '').trim().slice(0, 80) || '';
    /*145: Ungelesen+Entwurf in beliebiger Reihenfolge raus.*/
    return key.replace(/\s*\(\d+\+?\)$/, '')
      .replace(/, \d+ ungelesen/g, '')
      .replace(/, Entwurf vorhanden/g, '') || null;
  }
  function captureFocus(container) {
    var ae = document.activeElement;
    if (!ae || !container || !container.contains(ae)) return null;
    var key = focusKeyOf(ae);
    if (!key) return null;
    /* 120/7403: Gleicher Text mehrfach in der Liste (z. B.
       "Ablehnen" bei mehreren Einladungen) - das Vorkommen
       zaehlen, sonst sprang der Fokus zur ersten Zeile. */
    var nodes = container.querySelectorAll(
      'button,a,input,select,textarea,audio,[tabindex]');
    var nth = 0;
    for (var i = 0; i < nodes.length && nodes[i] !== ae; i++) {
      if (nodes[i].tagName === ae.tagName &&
          focusKeyOf(nodes[i]) === key) nth++;
    }
    return { el: ae, tag: ae.tagName, key: key, nth: nth };
  }
  function restoreFocus(container, saved) {
    if (!saved || !container || saved.el.isConnected) return;
    var nodes = container.querySelectorAll(
      'button,a,input,select,textarea,audio,[tabindex]');
    var seen = 0, fallback = null;
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].tagName === saved.tag &&
          focusKeyOf(nodes[i]) === saved.key) {
        if (!fallback) fallback = nodes[i];
        if (seen++ === (saved.nth || 0)) { fallback = nodes[i]; break; }
      }
    }
    if (fallback) {
      try { fallback.focus({ preventScroll: true }); }
      catch (e) { fallback.focus(); }
    }
  }
  function preserveListUi(container, fn) {
    var y = window.scrollY || 0;
    var visible = !!(container && container.getClientRects &&
      container.getClientRects().length);
    var savedFocus = captureFocus(container); /* 116/7047 */
    var playback = container ? captureVoicePlayback(container) : null;
    var out = fn();
    if (visible && (window.scrollY || 0) !== y) window.scrollTo(0, y);
    restoreFocus(container, savedFocus);
    if (playback) restoreVoicePlayback(container, playback);
    return out;
  }

  /* ---------- kleine Helfer ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  /* Snapshot 66 (2053): Objekte/Arrays/Booleans aus kaputten
     Antworten nie als "[object Object]"/"true" anzeigen. */
  function str(v) {
    return typeof v === 'string' ? v
      : (typeof v === 'number' && isFinite(v) ? String(v) : '');
  }
  function num(v) { var n = Number(v); return isFinite(n) ? n : null; }
  /* Zaehler ehrlich: nie negativ, nie Bruchteile (1.5 neu). */
  function count(v) {
    /* Snapshot 66 (2055): " ", [], "1e9", "0x10" sind keine Zähler
       (Number() machte daraus 0 bzw. Milliarden-Badges). */
    if (typeof v === 'string') {
      v = v.trim();
      /* 108/6246: dt. Tausender "1.234"/"1 234" ist 1234,
         nicht 1 (Profil-Zahlen). Dezimal "12,9"/"12.9" bleibt
         abgerundet, "1.234.567" Tausender-Gruppen. */
      if (/^\d{1,3}([.\u00a0 ]\d{3})+$/.test(v))
        v = Number(v.replace(/[.\u00a0 ]/g, ''));
      else if (/^\d+([.,]\d+)?$/.test(v))
        v = Number(v.replace(',', '.'));
      else return null;
    }
    if (typeof v !== 'number' || !isFinite(v)) return null;
    /* 102/5641: Absurde Zaehler deckeln – nie "1e+21 Teilnehmer". */
    return Math.min(999999999, Math.max(0, Math.floor(v)));
  }
  /* Snapshot 66 (2051/2052): Nur echtes Wahr zählt – der String
     "false" (oder 2/"ja") darf Dating nicht öffnen, kein Match,
     Premium, Folgen oder Sende-Recht vortäuschen. D1 liefert 0/1. */
  function isTrue(v) {
    return v === true || v === 1 || v === '1' ||
      (typeof v === 'string' && v.trim().toLowerCase() === 'true');
  }
  /* Snapshot 65 (1954): Suchen einheitlich normalisieren – führende
     @ (auch mehrere, z. B. @@name) und mehrfache Leerzeichen/Tab
     dürfen echte Treffer nicht verstecken (Personen, Einladen,
     Raum-Ersteller, Postfach). */
  /* Snapshot 67 (2153): Label-Maps nur mit eigenen Schlüsseln –
     „constructor“/„toString“ aus kaputten Antworten sind keine
     Labels (sonst landet Funktions-Code als Text in der UI). */
  function ownLabel(map, key) {
    return (typeof key === 'string' &&
      Object.prototype.hasOwnProperty.call(map, key)) ? map[key] : '';
  }
  /* Snapshot 67 (2155): IDs nur als endliche Zahl oder nichtleerer
     Text – Objekte/Arrays/Booleans würden als „[object Object]“
     dedupliziert und als Aktion an die API geschickt. */
  function validId(v) {
    /* Snapshot 69 (2357): IDs sind positive Ganzzahlen – -3, 1.5,
       „0x10“, „__proto__“ oder „012“ sind keine IDs und dürfen
       nicht an Aktionen/Swipes/Blocklisten gehen oder Dedupe-Maps
       vergiften. Dezimaler String bleibt gültig (API-Varianten). */
    if (typeof v === 'number') {
      return Number.isSafeInteger(v) && v >= 1 ? v : null;
    }
    if (typeof v === 'string' && /^[1-9]\d{0,15}$/.test(v.trim())) {
      return v.trim();
    }
    return null;
  }
  /* 105/5942: Backend verlangt strikt Integer-IDs
     (Number.isSafeInteger) – eine String-ID ("7" aus D1/API-
     Variante) im Body war ein sicherer Fehler beim Folgen/
     Blockieren/Swipe/Voice. validId bleibt Anzeige-/Vergleichs-
     Form, gesendet wird immer die Zahl (oder gar nichts). */
  function idNum(v) {
    var id = validId(v);
    return id == null ? null : Number(id);
  }
  /* Snapshot 80 (3451): Mehrere gelieferte IDs derselben Person/
     Sache müssen übereinstimmen – ein Konflikt (oder eine kaputte
     Zusatz-ID) ist Fake und darf Block/Match nicht umgehen. */
  function conflictingIds(values) {
    var seen = Object.create(null), countIds = 0;
    for (var i = 0; i < values.length; i++) {
      if (values[i] == null) continue;
      var id = validId(values[i]);
      if (id == null) return true;
      if (!seen[String(id)]) { seen[String(id)] = true; countIds++; }
    }
    return countIds > 1;
  }
  /* KI4 (4031–4035): Erfolgs-Antwort muss zur Aktion passen.
     Liefert der Server eine Ziel-ID (blocked_user_id u. ä.), muss
     sie exakt die gemeinte Person sein – sonst kein lokaler
     Block/Bann und kein Erfolgs-Toast für die falsche Person.
     Fehlt das Feld (Alt-/Minimal-Antwort), bleibt ok:true der
     Beleg wie bisher. */
  function actionIdMatches(data, fields, expectedId) {
    if (!data || typeof data !== 'object') return false;
    for (var i = 0; i < fields.length; i++) {
      var v = data[fields[i]];
      if (v != null && String(validId(v)) !== String(expectedId)) return false;
    }
    return true;
  }
  /* 99/5341: ok:true ohne die versprochene Liste ist ein
     Fehler, keine leere Liste (kein falsches Alle (0)). */
  function unexpectedError() {
    var e = new Error('Unerwartete Server-Antwort. Bitte gleich ' +
      'noch einmal versuchen.');
    e.status = 503;
    return e;
  }
  function actionMismatchError() {
    return new Error('Die Server-Antwort passte nicht zur Aktion. ' +
      'Bitte Ansicht aktualisieren und den Stand prüfen.');
  }
  /* 100x: Raum-Aktion (Beitreten/Einladung/Anfrage/Verlassen/
     Loeschen) – gelieferte Raum-ID (flach oder in room) muss
     dieser Raum sein, sonst kein Erfolgs-Toast. */
  function roomEchoMatches(data, roomId) {
    if (!actionIdMatches(data, ['room_id', 'chat_room_id'], roomId))
      return false;
    var r = data && data.room;
    return !(r && typeof r === 'object' &&
      !actionIdMatches(r, ['id', 'room_id'], roomId));
  }
  function nestedIdConflict(person, topId) {
    if (!person || typeof person !== 'object') return false;
    return ['profile', 'user', 'actor', 'sender', 'author',
      'from_user', 'partner', 'other_user', 'match_user'].some(function (key) {
      var n = person[key];
      return !!(n && typeof n === 'object' && !Array.isArray(n) &&
        conflictingIds([topId, n.id, n.user_id]));
    });
  }
  /* Snapshot 80 (3452): Explizit unverifiziert/deaktiviert/noch
     suspendiert/gebannt gehört in keine Freunde-/Dating-/Postfach-
     Liste (fehlende Felder: Server-Garantie wie bisher). Haupt-
     Admin-Ausnahme beim Bann wie im Backend. */
  function explicitlyIneligible(person) {
    if (!person || typeof person !== 'object') return false;
    var falsey = function (v) {
      return v === false || v === 0 ||
        (typeof v === 'string' &&
          ['0', 'false', 'null', ''].indexOf(v.trim().toLowerCase()) !== -1);
    };
    /* Snapshot 83 (3751): Unbekannte Werte fail-closed wie das
       Backend – is_banned:2/„yes“, suspended_until:„garbage“
       oder email_verified:„yes“ sind kein Freifahrtschein.
       Haupt-Admin bleibt bei Bann/Suspendierung ausgenommen. */
    var mainAdmin = usernameOf(person.username).toLowerCase() ===
      'mrflammenfurz';
    if (['email_verified', 'is_verified', 'verified'].some(function (k) {
      return k in person && person[k] != null && !isTrue(person[k]) &&
        !parseDate(person[k]);
    })) return true;
    if ('email_verified_at' in person &&
        (person.email_verified_at == null ||
         falsey(person.email_verified_at) ||
         (!isTrue(person.email_verified_at) &&
          !parseDate(person.email_verified_at)))) {
      return true;
    }
    if ('deactivated_at' in person && person.deactivated_at != null &&
        !falsey(person.deactivated_at)) return true;
    if (person.suspended_until != null &&
        !falsey(person.suspended_until) && !mainAdmin) {
      var until = parseDate(person.suspended_until);
      if (!until || until.getTime() > Date.now()) return true;
    }
    if (!mainAdmin && ['is_banned', 'banned'].some(function (k) {
      return k in person && person[k] != null && !falsey(person[k]);
    })) {
      return true;
    }
    /* Snapshot 81 (3552): Auch verschachtelt (profile/user/actor/
       sender) explizit unverifiziert/deaktiviert/suspendiert/
       gebannt ist dieselbe Person – Top-Level allein liess sie
       in Freunde/Dating/Postfach/Aktivitäten stehen. */
    /* 3851: author/from_user/partner sind dieselbe Person wie
       sender/actor – gebannt/minderjaehrig darunter zaehlt. */
    return ['profile', 'user', 'actor', 'sender', 'author',
      'from_user', 'partner', 'other_user', 'match_user'].some(function (key) {
      var n = person[key];
      return !!(n && typeof n === 'object' && !Array.isArray(n) &&
        explicitlyIneligible(n));
    });
  }
  /* Snapshot 82 (3651): Geliefertes Alter ausserhalb 18–120 ist
     auch verschachtelt (profile/user/actor/sender, rekursiv)
     dieselbe Person – Top-Level allein liess z. B. eine Karte
     mit age:30, aber profile.age:17 in Dating/Freunde/Postfach. */
  function ageOutOfRange(person) {
    if (!person || typeof person !== 'object' || Array.isArray(person)) {
      return false;
    }
    if (person.age != null && strictAge(person.age) == null) return true;
    return ['profile', 'user', 'actor', 'sender', 'author',
      'from_user', 'partner', 'other_user', 'match_user'].some(function (key) {
      return ageOutOfRange(person[key]);
    });
  }
  /* Snapshot 67 (2160): Anzeigetexte ohne Bidi-Overrides/
     Steuerzeichen (Namens-Spoofing) und graphem-sicher gekappt. */
  /* KI4 (4036): Genaue Koordinaten nie zeigen – auch nicht als
     Text in Dating-Bio/Name/Raumname/Bann-Grund/Postfach-
     Vorschau. Paare, DMS, geo:-URIs und beschriftete Werte
     (lat/lon/Breitengrad …) werden ersetzt; Stadt und grobe
     Entfernung bleiben die einzigen Ortsangaben. Private
     Nachrichtentexte (cleanMessageText) bleiben außen vor. */
  /* 99/5343: Erst normalisieren, dann redigieren – sonst
     verstecken Fullwidth-Ziffern, Zero-Width/Bidi/Soft-Hyphen
     zwischen den Ziffern oder Fullwidth-Satzzeichen die
     Koordinate vor jedem Muster, und die Anzeige-Bereinigung
     dahinter macht sie wieder lesbar. */
  function normalizeCoordText(text) {
    /* 100/5443: Fremde Ziffernschriften erst auf 0-9 bringen,
       sonst versteckt z. B. arabische/hochgestellte Schreibweise
       die Koordinate vor jedem Muster und bleibt lesbar stehen.
       NFKC faltet Fullwidth/hochgestellt/eingekreist/mathematisch;
       arabisch-indisch/Devanagari u. a. von Hand. Akzente bleiben
       (kein generelles Strip), nur unsichtbare Zeichen zwischen
       Ziffern fallen weg. */
    /* 101/5543: Gradzeichen vor NFKC retten (º wuerde zu "o"). */
    var t = str(text).replace(/[\u00ba\u02da]/g, '°');
    try { t = t.normalize('NFKC'); } catch (e) { /* Alt-Browser */ }
    return t
      .replace(/[\u0660-\u0669\u06f0-\u06f9\u0966-\u096f\u09e6-\u09ef\u0a66-\u0a6f\u0ae6-\u0aef\u0b66-\u0b6f\u0be6-\u0bef\u0c66-\u0c6f\u0ce6-\u0cef\u0d66-\u0d6f\u0de6-\u0def\u0e50-\u0e59\u0ed0-\u0ed9\u0f20-\u0f29\u1040-\u1049\u17e0-\u17e9\u1810-\u1819\u1946-\u194f\u19d0-\u19d9\u1a80-\u1a89\u1a90-\u1a99\u1b50-\u1b59\u1bb0-\u1bb9\u1c40-\u1c49\u1c50-\u1c59\ua620-\ua629\ua8d0-\ua8d9\ua900-\ua909\ua9d0-\ua9d9\ua9f0-\ua9f9\uaa50-\uaa59\uabf0-\uabf9\uff10-\uff19]/g,
        function (c) {
          var cp = c.charCodeAt(0);
          var starts = [0x660,0x6f0,0x966,0x9e6,0xa66,0xae6,0xb66,
            0xbe6,0xc66,0xce6,0xd66,0xde6,0xe50,0xed0,0xf20,0x1040,
            0x17e0,0x1810,0x1946,0x19d0,0x1a80,0x1a90,0x1b50,0x1bb0,
            0x1c40,0x1c50,0xa620,0xa8d0,0xa900,0xa9d0,0xa9f0,0xaa50,
            0xabf0,0xff10];
          for (var i = 0; i < starts.length; i++) {
            if (cp >= starts[i] && cp <= starts[i] + 9)
              return String(cp - starts[i]);
          }
          return c;
        })
      .replace(/[\u066b\u2024\uff0e]/g, '.')
      .replace(/[\u066c\uff0c]/g, ',')
      .replace(/\uff1b/g, ';').replace(/\uff1a/g, ':')
      .replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff\u00ad\ufe00-\ufe0f\u20d0-\u20f0]/g, '') /* 101/5543 Keycap */
      .replace(/[\u{1f3fb}-\u{1f3ff}\u{e0000}-\u{e007f}]/gu, '')
      .replace(/([0-9])[\u0300-\u036f]+(?=[0-9.,])/g, '$1')
      .replace(/[\u00b7\u2027\u22c5](?=\d)/g, '.')
      .replace(/[\u00ba\u02da]/g, '°')
      .replace(/[\u2212\u2013\u2014](?=\d)/g, '-') /* 5143 zuerst */
      /* 102/5643: "52 Punkt 520008" / "52&#46;520008" ist
         dieselbe Koordinate wie mit Punkt. */
      .replace(/(\d{1,3})\s+Punkt\s+(\d{3,})/gi, '$1.$2')
      .replace(/(\d)\s*(?:&#46;|&#x2e;|&period;)\s*(?=\d)/gi, '$1.')
      /* 103/5743: %2E-Punkt und Entity-Komma zwischen Ziffern
         (52%2E520008%2C13%2E404954) sind dieselbe Koordinate. */
      .replace(/(\d)%(?:25)?2e(?=\d)/gi, '$1.')
      .replace(/(\d)\s*(?:&#44;|&#x2c;|&comma;)\s*(?=\d)/gi, '$1,');
  }
  function redactCoordinates(text) {
    return normalizeCoordText(text)
      /* 103/5743: Himmelsrichtung als Wort (North/East/Nord/Ost,
         degrees), Label mit is/ist, Maidenhead 10-stellig,
         UTM mit Leerzeichen nach der Zone, w3w-Label,
         DMS in Worten und DMS nur mit Leerzeichen + N/E. */
      .replace(/[+-]?\d{1,3}[.,]\d{3,}\s*(?:degrees?\s*)?(?:north|south|east|west|nord|süd|sued|ost)\b/gi, '[Standort entfernt]')
      .replace(/\b(?:north|south|east|west|nord|süd|sued|ost)\s*[+-]?\d{1,3}[.,]\d{3,}/gi, '[Standort entfernt]')
      .replace(/[+-]?\d{1,3}[.,]\d{3,}\s*degrees?\b/gi, '[Standort entfernt]')
      .replace(/(?<![0-9A-Za-z.])[A-R]{2}\d{2}[A-Za-z]{2}\d{2}[A-Za-z]{2}(?![0-9A-Za-z])/g, '[Standort entfernt]')
      .replace(/\b\d{1,2}\s+[A-HJ-NP-Z]\s+\d{5,6}\s+\d{6,7}\b/gi, '[Standort entfernt]')
      .replace(/\bw3w\s*[:=]?\s*[\p{L}]+\.[\p{L}]+\.[\p{L}]+/giu, '[Standort entfernt]')
      .replace(/\b\d{1,3}\s*(?:degrees?|grad)\s+\d{1,2}\s*(?:minutes?|minuten)\s+\d{1,2}(?:[.,]\d+)?\s*(?:seconds?|sekunden)?\s*(?:north|south|east|west|nord|süd|sued|ost|[NSEW])?\b/gi, '[Standort entfernt]')
      .replace(/\b\d{1,3}\s+\d{1,2}\s+\d{1,2}(?:[.,]\d+)?\s*[NSEW]\b/g, '[Standort entfernt]')
      /* 102/5643: Geohash/Maidenhead nackt, MGRS mit Leerzeichen
         nach der Zone, Easting/Northing, what3words mit Label,
         GPS als Mikrograd-Ganzzahlen sind genaue Orte. */
      .replace(/(?<![0-9A-Za-z.])(?=[0-9bcdefghjkmnpqrstuvwxyz]*\d)(?=[0-9bcdefghjkmnpqrstuvwxyz]*[bcdefghjkmnpqrstuvwxyz])[0-9bcdefghjkmnpqrstuvwxyz]{9,12}(?![0-9A-Za-z.])/gi, '[Standort entfernt]')
      /* 104/5843: Geohash 8 nackt (~19 m) ist ein genauer Ort;
         gemischt Ziffer/Buchstabe, Nutzername-Stil (test1234,
         nur Buchstaben+Ziffern-Suffix) bleibt stehen. */
      .replace(/(?<![0-9A-Za-z.])(?=[0-9bcdefghjkmnpqrstuvwxyz]{8}(?![0-9A-Za-z.]))(?=(?:[0-9bcdefghjkmnpqrstuvwxyz]*\d){2,})(?=(?:[0-9bcdefghjkmnpqrstuvwxyz]*[bcdefghjkmnpqrstuvwxyz]){2,})(?![bcdefghjkmnpqrstuvwxyz]+\d+(?![0-9A-Za-z.]))(?![0-9]+[bcdefghjkmnpqrstuvwxyz]+(?![0-9A-Za-z.]))[0-9bcdefghjkmnpqrstuvwxyz]{8}(?![0-9A-Za-z.])/gi, '[Standort entfernt]')
      .replace(/(?<![0-9A-Za-z.])[A-R]{2}\d{2}[A-Za-z]{2}(?:\d{2})?(?![0-9A-Za-z])/g, '[Standort entfernt]')
      .replace(/\b\d{1,2}\s+[A-HJ-NP-Z]\s+[A-HJ-NP-Z]{2}\s+\d{2,5}\s+\d{2,5}\b/gi, '[Standort entfernt]')
      .replace(/\b(?:easting|northing|rechtswert|hochwert)\s*[:=]?\s*\d{5,7}\b/gi, '[Standort entfernt]')
      .replace(/\bwhat3words\s*[:=]?\s*[\p{L}]+\.[\p{L}]+\.[\p{L}]+/giu, '[Standort entfernt]')
      .replace(/\b(?:gps|koordinaten|coordinates?|position|standort)\b[^0-9+\-]{0,20}?[+-]?\d{7,9}\s*[,;/ ]\s*[+-]?\d{7,9}\b/gi, '[Standort entfernt]')
      /* 102/5643: Grad-Wert einzeln (52.520008° / … Grad Nord),
         Paar mit Emoji/+ /& als Trenner, Zifferngruppen. */
      .replace(/[+-]?\d{1,3}[.,]\d{3,}\s*(?:°|Grad\b)(?:\s*(?:Nord|Süd|Ost|West|N|S|E|W)\b)?/gi, '[Standort entfernt]')
      .replace(/[+-]?\d{1,3}[.,]\d{3,}\s*[^\w\s.,;:/|_\\-]{1,4}\s*[+-]?\d{1,3}[.,]\d{3,}/gu, '[Standort entfernt]')
      .replace(/-?\d{1,3}[.,]\d{3}\s\d{3}\s*[,;/]\s*-?\d{1,3}[.,]\d{3}\s\d{3}/g, '[Standort entfernt]')
      /* 99/5343: UTM/MGRS ist ein genauer Ort ohne Dezimalpaar. */
      .replace(/\b\d{1,2}[A-HJ-NP-Z]\s+\d{5,6}\s+\d{6,7}\b/gi, '[Standort entfernt]')
      .replace(/\b\d{1,2}[A-HJ-NP-Z]{3}\d{10,13}\b/gi, '[Standort entfernt]')
      /* 100/5443: MGRS mit 100-km-Quadrat (33U UU 89912 58200). */
      .replace(/\b\d{1,2}[A-HJ-NP-Z]\s*[A-HJ-NP-Z]{2}\s*\d{5}\s*\d{5}\b/gi, '[Standort entfernt]')
      .replace(/\b\d{1,2}[A-HJ-NP-Z]\s+[A-HJ-NP-Z]{2}\s+\d{4,5}\s+\d{4,5}\b/gi, '[Standort entfernt]')
      /* 101/5543: UTM kompakt + MGRS kurz (100 m) ohne Leerzeichen. */
      .replace(/\b\d{1,2}[A-HJ-NP-Z]\d{10,13}\b/gi, '[Standort entfernt]')
      .replace(/\b\d{1,2}[A-HJ-NP-Z]{3}\d{6,10}\b/gi, '[Standort entfernt]')
      .replace(/\b\d{1,2}[A-HJ-NP-Z]\s+[A-HJ-NP-Z]{2}\s+\d{2,3}\s+\d{2,3}\b/gi, '[Standort entfernt]')
      /* 101/5543: Geohash/Maidenhead mit Label ist ein genauer Ort. */
      .replace(/\b(?:geohash|maidenhead|locator)\s*[:=]?\s*[0-9a-z]{5,12}\b/gi, '[Standort entfernt]')
      /* 99/5343 + 101/5543: GPS-/Standort-Label, Paar ganz
         (zweiter Wert blieb stehen) und Stadtwort dazwischen. */
      .replace(/\b(?:gps|koordinaten|coordinates?|position|standort)\b[^0-9+\-]{0,30}?[+-]?\d{1,3}[.,]\d{3,}(?:\s*[,;/| ]\s*[+-]?\d{1,3}[.,]\d{3,})?/gi, '[Standort entfernt]')
      /* 4142: Open Location Code (Plus-Code) ist eine genaue
         Koordinate ohne Zahlenpaar – voll (8+2) und kurz (4+2,
         braucht die Stadt daneben) nie zeigen. Alphabet des
         Codes ist fest, normale Wörter mit + bleiben. */
      .replace(/\b[23456789CFGHJMPQRVWX]{4,8}\+[23456789CFGHJMPQRVWX]{2,3}\b/gi, '[Standort entfernt]')
      /* 4142: Karten-Kontext (@lat,lon / q= / ll= / center= /
         destination= …) auch mit nur 2 Dezimalstellen (~1 km)
         ist eine Koordinate; ein nacktes Zahlenpaar im Text
         (Größe/Gewicht) bleibt dagegen stehen. */
      .replace(/(@\s*|[@?&](?:q|query|ll|center|destination|origin|coords?|location|place)=?\s*|\b(?:q|query|ll|center|destination|origin|coords?|location|place)=\s*)-?\d{1,3}[.,]\d{2,}\s*[,;/]\s*-?\d{1,3}[.,]\d{2,}/gi, '$1[Standort entfernt]')
      .replace(/\bgeo:\s*-?\d+(?:[.,]\d+)?\s*[,;]\s*-?\d+(?:[.,]\d+)?[^\s]*/gi, '[Standort entfernt]')
      /* 101/5543: JSON-Label ("lat":…/'latitude':/lat => …);
         Breite/Länge nur mit Dezimalwert ("Breite 52 cm" bleibt). */
      .replace(/["']?(?<![A-Za-z])(?:lat(?:itude)?|lon|lng|long(?:itude)?|breitengrad|längengrad|laengengrad)["']?\.?\s*(?:=>|[:=]|\b(?:is|ist)\b)?\s*[+-]?\d{1,3}(?:[.,]\d+)?/gi, '[Standort entfernt]') /* 103/5743 is/ist, 104/5843 lat..lon.. ohne Trenner */
      .replace(/\b(?:breite|länge|laenge)\.?\s*(?:=>|[:=]|\b(?:is|ist)\b)?\s*[+-]?\d{1,3}[.,]\d{2,}/gi, '[Standort entfernt]')
      /* 5043: Himmelsrichtung als Praefix/Suffix (N52.520008,
         13.404954E) und Pipe-Paar sind genaue Koordinaten. */
      .replace(/\b[NSEW]\s*-?\d{1,3}[.,]\d{3,}\b/gi, '[Standort entfernt]')
      .replace(/\b-?\d{1,3}[.,]\d{3,}\s*[NSEW]\b/gi, '[Standort entfernt]')
      /* 101/5543: Paar mit %2C/Bullet/Tilde/sowie/bis, +-Vorzeichen,
         d-Suffix, N/E ohne Trenner, _/' als Dezimalzeichen. */
      .replace(/[+-]?\d{1,3}[.,]\d{3,}d?\s*(?:[,;/|_\\•·~]|%252c|%2c|%3b|%20,?)\s*[+-]?\d{1,3}[.,]\d{3,}d?/gi, '[Standort entfernt]')
      .replace(/[+-]?\d{1,3}[.,]\d{3,}\s+(?:sowie|bis)\s+[+-]?\d{1,3}[.,]\d{3,}/gi, '[Standort entfernt]')
      .replace(/\d{1,3}[.,]\d{3,}[NSEW]\d{1,3}[.,]\d{3,}[NSEW]/gi, '[Standort entfernt]')
      .replace(/\d{1,3}[_']\d{3,}\s*[,;/]\s*\d{1,3}[_']\d{3,}/g, '[Standort entfernt]')
      .replace(/-?\d{1,3}[.,]\d{3,}\s*[,;/|_\\]\s*-?\d{1,3}[.,]\d{3,}/g, '[Standort entfernt]')
      /* 100/5443: Leerzeichen um den Dezimalpunkt (52 . 520008). */
      .replace(/-?\d{1,3}\s*[.,]\s*\d{3,}\s*[,;/]\s*-?\d{1,3}\s*[.,]\s*\d{3,}/g, '[Standort entfernt]')
      .replace(/-?\d{1,3}[.,]\d{3,}\s+-?\d{1,3}[.,]\d{3,}/g, '[Standort entfernt]')
      /* 5143: Unicode-Minus, Grad-Paar ohne Himmelsrichtung,
         Paar mit und/& und GPS-/Koordinaten-Label (auch 2
         Dezimalstellen) sind genaue Koordinaten. */
      .replace(/-?\d{1,3}[.,]\d{2,}\s*°\s*[,;/|]?\s*-?\d{1,3}[.,]\d{2,}\s*°/g, '[Standort entfernt]')
      .replace(/-?\d{1,3}[.,]\d{3,}\s+(?:und|&|\+)\s+-?\d{1,3}[.,]\d{3,}/gi, '[Standort entfernt]')
      /* 99/5343: Paar mit Doppelpunkt/Bindestrich/Pfeil/x. */
      .replace(/-?\d{1,3}[.,]\d{3,}\s*(?::|->|→|–|—)\s*-?\d{1,3}[.,]\d{3,}/g, '[Standort entfernt]')
      .replace(/-?\d{1,3}[.,]\d{3,}\s+-\s+-?\d{1,3}[.,]\d{3,}/g, '[Standort entfernt]')
      .replace(/-?\d{1,3}[.,]\d{3,}\s*[x×]\s*-?\d{1,3}[.,]\d{3,}/gi, '[Standort entfernt]')
      .replace(/\b(?:gps|koordinaten|coordinates?|position|standort)\s*[:=]\s*-?\d{1,3}[.,]\d{2,}\s*[,;/| ]\s*-?\d{1,3}[.,]\d{2,}/gi, '[Standort entfernt]')
      /* 4944: DMS auch ohne Himmelsrichtung + what3words-artige
         Drei-Wort-Adresse (///wort.wort.wort) sind genaue Orte. */
      .replace(/\b\d{1,3}°\s*\d{1,2}(?:[.,]\d+)?\s*['′](?:\s*\d{1,2}(?:[.,]\d+)?\s*(?:["″]|['′]{2}))?/g, '[Standort entfernt]') /* 102/5643 */
      .replace(/\/{3}[\p{L}]+\.[\p{L}]+\.[\p{L}]+/gu, '[Standort entfernt]')
      .replace(/\b\d{1,3}°\s*\d{1,2}(?:[.,]\d+)?\s*['′]?\s*(?:\d{1,2}(?:[.,]\d+)?\s*(?:["″]|['′]{2}))?\s*[NSEW]\b/gi, '[Standort entfernt]') /* 102/5643 */
      .replace(/\b\d{1,3}[.,]\d{3,}\s*°\s*[NSEW]\b/gi, '[Standort entfernt]');
  }
  /* 99/5343: Vergleich gegen die normalisierte Form – ein
     Emoji-ZWJ oder Fullwidth-Text ist keine Koordinate. */
  function hasCoordinates(text) {
    return redactCoordinates(text) !== normalizeCoordText(text);
  }
  function cleanDisplayText(v, max) {
    var clean = redactCoordinates(str(v)).replace(
      /[\u0000-\u001f\u007f\u200b\u200e\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
      ' ').replace(/\s+/g, ' ').trim();
    if (max && Array.from(clean).length > max) {
      clean = Array.from(clean).slice(0, max).join('').trim() + '…';
    }
    return clean;
  }
  /* Snapshot 67 (2159): @Name nur, wenn er wie ein echter
     Nutzername aussieht (Unicode-Buchstaben/Zahlen/._-, kein
     „@@ name“, keine Zeilenumbrüche) – sonst ehrlich weglassen
     statt einen gefälschten @Namen zu zeigen/zu fetchen. */
  /* Snapshot 70 (2459): Nachrichtentexte (Altbestand) ohne Bidi-
     Overrides/Steuerzeichen anzeigen – Zeilenumbrüche bleiben,
     Spoofing über unsichtbare Zeichen geht nicht. */
  function cleanMessageText(v) {
    /* 4944: Koordinaten nie zeigen – auch nicht im Alt-Text. */
    return redactCoordinates(str(v)).replace(
      /[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u200b\u200e\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
      '');
  }
  function usernameOf(v) {
    var raw = str(v).trim().replace(/^@+\s*/, '');
    if (raw.length < 2 || raw.length > 40) return '';
    if (!/^[\p{L}\p{N}](?:[\p{L}\p{N}._-]*[\p{L}\p{N}])?$/u.test(raw)) {
      return '';
    }
    if (/[._-]{2}/.test(raw)) return '';
    return raw;
  }
  function usernameLabel(v) {
    var u = usernameOf(v);
    return u ? '@' + u : '';
  }
  function normalizeSearchQuery(v) {
    /*153/KI8 (11971): max. 80 Zeichen wie Home-Suche, per
      Codepoint geschnitten (Emoji nie halbiert); Paste oder
      ?q= mit Riesen-Text geht nie als Riesen-URL ans Backend.*/
    return Array.from(str(v).trim().replace(/^(?:@+\s*)+/, '')
      .replace(/\s+/g, ' ').trim()).slice(0, 80).join('').trim();
  }
  /* Snapshot 65 (1956): Textfelder ehrlich – Objekte/Arrays aus
     einer kaputten Antwort nie als „[object Object]“ zeigen. */
  function textField(v) {
    /* Snapshot 67 (2160): Bio/Sucht-Text ohne Bidi/Steuerzeichen. */
    if (typeof v === 'string') return cleanDisplayText(v, 600);
    if (typeof v === 'number' && isFinite(v)) return String(v);
    return '';
  }
  function interestTags(v) {
    var raw = Array.isArray(v) ? v : str(v).split(',');
    /* Snapshot 67 (2153/2160): „constructor“ ist ein echtes Tag,
       Riesen-Tags sprengen kein Layout. */
    var seen = Object.create(null);
    return raw.map(function (t) { return cleanDisplayText(textField(t), 40); })
      .filter(function (t) {
        var k = t.toLowerCase();
        if (!t || seen[k]) return false;
        seen[k] = true; return true;
      }).slice(0, 10);
  }
  /* Snapshot 65 (1959): Läuft für eine Person schon eine Aktion
     (Folgen/Block/Swipe teilen den Schlüssel), ehrlich sagen statt
     den Tipp still zu schlucken. */
  function personBusy(userId) {
    if (!state.busy['person-' + userId]) return false;
    toast('Für diese Person läuft schon eine Aktion. Bitte kurz warten.');
    return true;
  }
  /* Snapshot 54 (860): Stadt nur anzeigen/als Gate zählen, wenn sie
     wirklich wie ein Stadtname aussieht – koordinatenähnliche Werte
     (Dezimalzahlen, DMS, lat/lon) gelten als „keine Stadt“ und werden
     nie gezeigt, selbst wenn die API sie fälschlich liefern sollte. */
  function safeCity(v) {
    var city = str(v).trim();
    if (!city || city.length > 80) return '';
    /* Snapshot 55: Stadtname, keine Adresse/Koordinaten – Ziffern,
       Komma (Strasse/PLZ dahinter) oder Gradangaben sind keine Stadt.
       Snapshot 59: echte Städtenamen dürfen Unicode-Buchstaben und
       Klammern enthalten (Frankfurt (Oder), Halle (Saale), São Paulo,
       Saint-Étienne) – sonst bliebe Dating für diese Nutzer zu und
       ihre Karten unsichtbar, obwohl die Stadt echt ist. */
    if (!/^[\p{L}][\p{L} .()'’-]*$/u.test(city)) return '';
    if ((city.match(/\(/g) || []).length !==
        (city.match(/\)/g) || []).length) return '';
    if (/\b(lat|lon|lng|latitude|longitude)\b/i.test(city)) return '';
    /* Snapshot 60: Auch ohne Hausnummer ist eine Straßenangabe
       keine Stadt („Hauptstraße Eisenach“, „Eisenach, Allee“ ohne
       Komma) und darf weder gezeigt werden noch als Dating-Gate
       zählen. Echte Städtenamen wie Stralsund/Straßburg bleiben. */
    /* Snapshot 61: Auch Weg/Platz/Ring/Damm-Adressen und „Hauptstr“
       ohne Punkt sind keine Stadt („Lindenweg Eisenach“,
       „Marktplatz Eisenach“, „Am Markt“). Echte Namen wie Wegberg,
       Ringsted oder Frankfurt (Oder) bleiben gültig. */
    /* Snapshot 62: Auch zusammengesetzte Adresswörter („Schulgasse
       Eisenach“, „Bergallee“, „Seepromenade“, „Königschaussee“)
       sind keine Stadt – bisher zählten nur die Einzelwörter. */
    /* Snapshot 65 (1957): „Markt Schwaben/Erlbach“ ist ein echter
       Ortsname (Markt als erstes Wort), „Eisenach Markt“ und
       zusammengesetzte „Kornmarkt/Fischmarkt“ sind Adressen.
       Auch -steig/-pfad/-zeile/-wall/-schanze sind Adresswörter,
       keine Städtenamen. */
    var cityWords = city.toLowerCase().split(/[\s-]+/);
    var streetWord = cityWords.some(function (w, i) {
      if (w === 'markt') return !(i === 0 && cityWords.length > 1);
      return /(straße|strasse|str\.?|weg|platz|ring|damm|gasse|allee|promenade|chaussee|steig|pfad|zeile)$/.test(w) ||
        (w.length > 6 && /graben$/.test(w)) || (w.length > 4 && /ufer$/.test(w)) ||
        (w.length > 5 && /markt$/.test(w)) ||
        (w.length > 4 && /(wall|schanze)$/.test(w)) ||
        ['graben', 'ufer', 'kirchhof', 'friedhof'].indexOf(w) !== -1;
    });
    if (streetWord) return '';
    return city;
  }
  /* Entfernung nur als grobe Stufe zeigen, nie exakt/koordinatenähnlich. */
  function coarseDistanceLabel(v) {
    /* Snapshot 60: Nur die echten groben Stufen des Servers zeigen.
       Ein fehlerhaftes „ca. 1 km“/„über 5 km“ würde Nähe viel zu
       genau verraten und wird ehrlich weggelassen statt gezeigt. */
    var label = str(v).trim().replace(/\s+/g, ' ').toLowerCase();
    var buckets = {
      'weniger als ca. 10 km': 'Weniger als ca. 10 km',
      'ca. 10 km': 'ca. 10 km',
      'ca. 25 km': 'ca. 25 km',
      'ca. 50 km': 'ca. 50 km',
      'über 50 km': 'über 50 km',
      'in deiner nähe': 'In deiner Nähe'
    };
    return ownLabel(buckets, label); /* 2153 */
  }
  /* Snapshot 73 (2758): Stadt/Entfernung fremder Personen nur mit
     Opt-in zeigen - liefert eine (fehlerhafte/Alt-)API city bzw.
     distance_label trotz show_city/show_distance=false, bleibt sie
     versteckt. Fehlt das Flag (Dating-Karte: Server nullt schon),
     gilt die bisherige Server-Garantie. Eigene Stadt unveraendert. */
  /* Snapshot 82 (3658): Opt-out auch verschachtelt – ein
     Top-Level show_city:true schlägt ein profile.show_city:false
     nicht (Stadt/Entfernung sonst trotz Aus gezeigt, z. B. im
     Profil-Sheet ausserhalb der Dating-Karten-Prüfung). */
  function nestedOptOut(person, key) {
    if (!person || typeof person !== 'object') return false;
    if (key in person && person[key] != null && !isTrue(person[key])) {
      return true;
    }
    return ['profile', 'user', 'actor', 'sender', 'author',
      'from_user', 'partner', 'other_user', 'match_user'].some(
      function (k) { /* 3852/3951 */
      return nestedOptOut(person[k], key);
    });
  }
  /* Snapshot 83 (3753/3754): Wahr-Flag auch verschachtelt
     (profile/user, rekursiv) – z. B. dating_suspended. */
  function nestedFlagTrue(person, key) {
    if (!person || typeof person !== 'object') return false;
    if (isTrue(person[key])) return true;
    return ['profile', 'user', 'actor', 'sender', 'author',
      'from_user', 'partner', 'other_user', 'match_user'].some(
      function (k) { /* 3852/3951 */
      return nestedFlagTrue(person[k], key);
    });
  }
  function cityVisible(person) {
    if (!person || typeof person !== 'object') return '';
    if (nestedOptOut(person, 'show_city') &&
        !isSelfPerson(person)) return '';
    return safeCity(person.city);
  }
  function distanceVisible(card) {
    if (!card || typeof card !== 'object') return '';
    if (nestedOptOut(card, 'show_distance')) return '';
    return coarseDistanceLabel(card.distance_label);
  }
  /* 111/6544: Test-Bot bei echtem true/1 UND DB-Text-Flag
     '1'/'true' (Legacy-Backend wertet Alt-Text so, sonst
     stuende ein der 50 Bots ohne 🤖 da / im Dating).
     'false'/'0'/2/'yes' macht niemanden zum Bot. */
  function isBotFlagValue(v) {
    /*153/11943: wie Backend strictFlag - 'yes'/'on'/2/
       '2.0'/'+1' ist Bot, '0'/'false'/'off' nie. Vorher
       stand Alt-Bot 'yes'/2 ohne \u{1F916} in echter Karte. */
    if (v === true) return true;
    if (typeof v === 'number') return isFinite(v) && v > 0;
    if (typeof v !== 'string') return false;
    var t = v.trim().toLowerCase();
    return (/^[+]?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(t) &&
        Number(t) > 0) ||
      ['true', 'yes', 'ja', 'on', 'an', 'enabled', 'aktiv',
       'y', 'active', 'wahr', 't'].indexOf(t) !== -1;
  }
  function isTestBot(u) {
    var p = personLike(u);
    /*153/11943: reservierter TestBot-Name/.invalid-Mail
       ist Bot auch ohne Flag (wie chatrooms142). */
    return !!(p && (isBotFlagValue(p.is_test_bot) ||
      /^testbot\d*$/i.test(String(p.username || '')
        .replace(/[._\- ]/g, '')) ||
      /\.invalid\s*$/i.test(String(p.email || ''))));
  }
  /* 133 ZUSATZ 50 Dating-Testprofile: NUR mit explizitem
     Test-Flag (Server-Vertrag is_test_profile, Aliase fuer
     Parallel-KIs) UND Server-Berechtigung des Betrachters
     (Haupt-Admin-Modus oder Beta-Flag aus einer Antwort).
     Normaler Test-Bot ohne Flag bleibt nie Dating, normale
     Nutzer sehen TEST nie - auch wenn der Server sie
     faelschlich mitschickt (fail-closed). */
  var DATING_TEST_FLAGS = ['is_test_profile', 'test_profile',
    'dating_test_profile', 'is_dating_test_profile'];
  function isDatingTestProfile(u) {
    var p = personLike(u);
    /*145/9924: nur echte TEST-Profile (Slot 1-50, kein Username).*/
    var slot145 = p ? num(p.slot) : null;
    return !!(p && isBotFlagValue(p.is_test_bot) &&
      slot145 != null && slot145 >= 1 && slot145 <= 50 &&
      slot145 % 1 === 0 && !usernameOf(p.username) &&
      DATING_TEST_FLAGS.some(function (k) {
        return isBotFlagValue(p[k]);
      }));
  }
  function canSeeDatingTestProfiles() {
    /* 137/9127: NUR explizites Server-Ja. Kein is_admin-
       Fallback (Moderator/Alt-Admin sah TEST-Knopf/-Karten,
       Server-404 liess ihn per Profil-Flag wiederkommen). */
    return !!(!state.sessionLost &&
      state.canSeeDatingTestProfiles === true &&
      Date.now() >= (state.datingTestDeniedUntil137 || 0));
  }
  /* Match-Zeile: Flag darf auf Zeile oder User stehen. */
  function datingTestMatchVisible(conv, user) {
    return canSeeDatingTestProfiles() &&
      (isDatingTestProfile(user) ||
       (conv && isTestBot(user) && DATING_TEST_FLAGS.some(
         function (k) { return isBotFlagValue(conv[k]); })));
  }
  function mergeDatingTestFlags(conv, user) {
    var out = Object.assign({}, user);
    DATING_TEST_FLAGS.forEach(function (k) {
      if (conv && isBotFlagValue(conv[k])) out[k] = true;
    });
    return out;
  }
  /* Berechtigung nur vom Server uebernehmen (nie selbst
     setzen): explizites false gilt auch fuer Admin. */
  function captureDatingTestAccess(data) {
    /*153/11942: NUR Top-Level-Vertragsfeld als echtes
       Boolean. Vorher gaben Aliase und verschachtelte
       me/profile/viewer/user-Objekte (fremde Person in
       Karte/Match) ein TEST-Ja, 'true'-Text reichte.
       Server sendet can_see_dating_test_profiles bool. */
    if (!data || typeof data !== 'object' || Array.isArray(data) ||
        typeof data.can_see_dating_test_profiles !== 'boolean')
      return;
    state.canSeeDatingTestProfiles =
      data.can_see_dating_test_profiles;
    /* 137/9127: Server-Nein schliesst TEST sofort. */
    if (state.canSeeDatingTestProfiles === false &&
        (state.datingTest134 || state.datingMode === 'test')) {
      state.datingTest134 = null;
      if (state.datingMode === 'test')
        state.datingMode = 'discover';
      if (typeof syncDatingTab === 'function')
        syncDatingTab();
      if (state.tab === 'dating' &&
          typeof renderDating === 'function' &&
          els.datingView && !els.datingView.hidden)
        renderDating();
    }
  }
  function nameOf(u) {
    var p = personLike(u);
    if (!p) return 'Unbekannt';
    /* Snapshot 67 (2159/2160): Name ohne Bidi-Spoofing/Riesenlänge,
       Fallback nur ein echt gültiger Nutzername. */
    var name = cleanDisplayText(p.display_name, 80) ||
      usernameOf(p.username) || 'Unbekannt';
    /* 104/5841-5846: Bots schreiben nie als Mensch - Kenn-
       zeichnung zentral im Namen (Raum/Freunde/Dating/Postfach/
       Profil/Meldung), ohne Doppelung bei Bot-Anzeigename. */
    /* 109/6346: 🤖 immer sichtbar - ein Anzeigename mit
       "Test-Bot" ohne Emoji reichte nicht als Kennzeichnung. */
    if (isDatingTestProfile(p)) {
      /* 133: immer 🤖 + TEST, auch bei Server-Name "TEST · …". */
      if (name.indexOf('\u{1F916}') === -1)
        name = /TEST/.test(name) ? '\u{1F916} ' + name
          : name + ' \u{1F916} TEST';
    } else if (isTestBot(p) && /*153/11943 Identitaet*/
        name.indexOf('\u{1F916}') === -1) name += ' \u{1F916} Test-Bot';
    return name;
  }
  function personIdOf(u) {
    var p = personLike(u);
    /* Snapshot 67 (2155): kaputte ID (Objekt/Bool) ist keine ID. */
    return p ? validId(p.user_id != null ? p.user_id : p.id) : null;
  }
  function isSelfPerson(u) {
    var id = personIdOf(u);
    return !!(id != null && state.myId != null &&
      String(id) === String(state.myId));
  }
  /* Eigenen Stand (Name/Bild) merken, wo die API ihn ohnehin liefert –
     fuer eigene Match-Nachrichten statt generischem „D“. */
  function rememberMe(p) {
    var person = personLike(p);
    if (!person) return;
    if (!str(person.display_name).trim() && !usernameOf(person.username) &&
        !person.avatar_url) return;
    state.myPerson = Object.assign({}, state.myPerson || {}, person);
    /* Snapshot 57: Explizit geliefertes avatar_url:null heißt
       „Profilbild entfernt“ – der alte Stand darf nicht als
       angeblich echtes Bild weiterlaufen (personLike verwirft null). */
    if (p && typeof p === 'object' && 'avatar_url' in p && !p.avatar_url) {
      delete state.myPerson.avatar_url;
    }
    syncFriendInvite(); /* Snapshot 64: echter @Name in den Text */
  }
  function roleLabel(role) {
    if (role === 'owner') return 'Inhaber';
    if (role === 'moderator') return 'Moderator';
    return '';
  }
  function canModerate() {
    /* Inhaber/Raum-Moderator oder globale Moderation/Admin (Backend
       erlaubt beiden das Loeschen fremder Nachrichten + Entfernen). */
    return !!((state.me && (state.me.role === 'owner' ||
      state.me.role === 'moderator')) || state.canModerateGlobal);
  }
  function isOwner() { return !!(state.me && state.me.role === 'owner'); }
  /* Globaler Admin (Backend: Ersteller ODER Admin darf Zugang/Sicht-
     barkeit/Löschen/Raum-Mod; globaler Moderator allein darf das nicht). */
  function isAdmin() { return !!state.isAdminGlobal; }
  /* 4941: Admin (me.is_admin = effektive Rolle, Admin-Modus an)
     darf auch in der Moderations-Ansicht Voice senden – die
     Moderations-Ansicht allein sperrt ihn nicht. Globale
     Moderation ohne Admin bleibt sendegesperrt, Raum-Bann zu.
     Backend-Voice braucht Mitgliedschaft: Beitritt wird vor
     der Aufnahme serverbestaetigt nachgeholt (s. u.). */
  function roomVoiceGateOpen(room) {
    /* Haupt-Admin (Admin-Modus an) sendet auch in Moderations-
       Ansicht ohne Mitgliedschaft und trotz Raum-Bann (Backend
       can_send_voice); alle anderen brauchen Mitgliedschaft. */
    /* 5042: Nur serverbestaetigtes can_send_voice (Haupt-Admin
       Modus an / Mitglied) oeffnet trotz Raum-Bann. Ein anderer
       Admin ohne dieses Recht bleibt bei Bann zu; ohne Bann darf
       Admin per Auto-Beitritt senden (4941). */
    /* 99/5344: Session weg (401) schliesst auch das Admin-/
       Mitglieds-Gate sofort – Aufnehmen grau, kein Senden. */
    return !!(!state.sessionLost && room &&
      (isTrue(room.can_send_voice) ||
      (!isTrue(room.room_banned) &&
       (isTrue(room.joined) || isTrue(room.is_creator) ||
        state.isAdminGlobal))));
  }
  /* Wie Backend canManageAccess: Ersteller, Raum-Mod oder Admin
     (globaler Moderator allein verwaltet keinen Zugang). */
  function canManageAccess() {
    return isOwner() || isAdmin() ||
      !!(state.me && state.me.role === 'moderator' && !state.me.global);
  }

  /* 106/6043: Technische Fehlertexte ("Interner Fehler",
     Internal Server Error, SQL/Stack/TypeError, Failed to
     fetch) erreichen die Oberflaeche nie roh - egal ob vom
     Server (auch HTTP 200 mit ok:false oder 4xx) oder als
     rohe e.message aus Browser-APIs in Toast/Status/Box. */
  var TECHNICAL_ERROR_RE = /interner[\s_-]*fehler|internal[\s_-]*(server)?[\s_-]*error|server[\s_-]*fehler|server error|unbekannter fehler|exception|stack ?trace|sqlite|d1_error|no such table|sql error|database error|typeerror|referenceerror|syntaxerror|aborterror|domexception|notallowederror|securityerror|cannot read propert|undefined is not|failed to fetch|fetch failed|networkerror|load failed|\b(?:http|error|fehler|status)[\s:_-]*5\d\d\b|\b5\d\d[\s:_-]*(?:error|fehler)\b/i;
  function safeUserMessage(msg) {
    var text = typeof msg === 'string' ? msg : '';
    if (!text) return text;
    /* 107/6143: auch Zeilenumbruch/Doppel-Leerzeichen/Homoglyph-
       Trenner zwischen Interner und Fehler darf nicht durch. */
    var norm = text.normalize ? text.normalize('NFKC') : text;
    /* 108/6245: ZW/Bidi raus, Homoglyphen (kyrill./griech.
       Lookalikes) auf lateinisch, gesperrte Schreibweise
       "I n t e r n e r  F e h l e r" zusammenziehen. */
    norm = norm.replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '')
      .replace(/[\u0430\u03b1]/g,'a').replace(/[\u0435\u0454\u03b5]/g,'e')
      .replace(/[\u043e\u03bf]/g,'o').replace(/[\u0440\u03c1]/g,'p')
      .replace(/[\u0441\u03f2]/g,'c').replace(/[\u0445\u03c7]/g,'x')
      .replace(/[\u0456\u0458\u03b9]/g,'i').replace(/\u0442/g,'t')
      .replace(/\u043d/g,'h').replace(/\u043c/g,'m')
      .replace(/\u0432/g,'b').replace(/\u043a/g,'k')
      .replace(/[\u0410]/g,'A').replace(/[\u0415]/g,'E')
      .replace(/[\u041e]/g,'O').replace(/[\u0420]/g,'P')
      .replace(/[\u0421]/g,'C').replace(/[\u0425]/g,'X')
      .replace(/[\u0406]/g,'I').replace(/\u0422/g,'T')
      .replace(/\u041d/g,'H').replace(/\u041c/g,'M')
      .replace(/\u0412/g,'B').replace(/\u041a/g,'K')
      .replace(/(?:\b\w[ \u00a0]){3,}\w\b/g, function (m) {
        return m.replace(/[ \u00a0]/g, ''); });
    if (TECHNICAL_ERROR_RE.test(norm) ||
        /interner[\s_-]*fehler|internal[\s_-]*(server)?[\s_-]*error/i
          .test(norm.replace(/[^a-z]/gi, '')))
      return 'Das hat gerade nicht geklappt. Bitte versuche es gleich erneut.';
    return text;
  }
  var toastTimer = null;
  function toast(msg) {
    var t = $('flvc-toast');
    t.textContent = safeUserMessage(msg); t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 3600);
  }
  function setStatus(node, msg, isError) {
    if (!msg) { node.hidden = true; node.textContent = ''; return; }
    node.textContent = safeUserMessage(msg);
    node.className = 'flvc-status' + (isError ? ' err' : '');
    node.hidden = false;
  }

  /* ---------- API ---------- */
  function friendlyError(status, data) {
    var serverMsg = data && (data.error || data.message);
    // Server-Meldung nur übernehmen, wenn sie wie ein deutscher Satz aussieht
    // (keine technischen Codes/URLs/Objekte an den Nutzer durchreichen).
    /* 105/5942: 5xx-Servertext ("Interner Fehler …") nie roh
       zeigen – ehrliche eigene Meldung mit Retry-Hinweis unten. */
    if (status < 500 && typeof serverMsg === 'string' &&
        !TECHNICAL_ERROR_RE.test(serverMsg) && /* 106/6043 */
        safeUserMessage(serverMsg) === serverMsg && /* 110/6446 gesperrt/Homoglyph */
        /[ äöüÄÖÜß]/.test(serverMsg) &&
        serverMsg.length <= 200 && !/[_<>{}\[\]]|:\/\//.test(serverMsg) &&
        /* Snapshot 66 (2056): Keine Koordinatenpaare, E-Mails oder
           lange Nummern (Telefon/Konto) aus Servertexten zeigen. */
        !hasCoordinates(serverMsg) && /* 4037: auch geo:/DMS/lat=… */
        serverMsg.indexOf('@') === -1 &&
        !/\+?\d[\d\s/-]{6,}\d/.test(serverMsg)) {
      return serverMsg;
    }
    /* 111/6543: Bekannter Fehler-Code ehrlich benennen statt
       pauschal (Folgen/Freunde/Dating) - auch wenn der rohe
       Servertext oben gefiltert wurde. Nie "Interner Fehler". */
    var codeMsg = {
      self_follow: 'Du kannst dir nicht selbst folgen.',
      target_not_found: 'Diese Person wurde nicht gefunden – vielleicht ist sie nicht mehr verfügbar.',
      follow_declined_recently: 'Diese Follow-Anfrage wurde abgelehnt. Bitte versuche es in ein paar Tagen erneut.',
      rate_limited: 'Zu viele Anfragen. Bitte warte kurz und versuche es dann erneut.',
      test_bot_not_dating: 'Test-Bots nehmen nicht am Dating teil. Es wurde nichts gespeichert.',
      dating_profile_required: 'Dating geht nur mit selbst erstelltem Dating-Profil.',
      dating_location_required: 'Für Dating fehlt dein grober Standort.',
      dating_city_required: 'Für Dating fehlt deine Stadt.',
      dating_suspended: 'Dein Dating ist von der Moderation pausiert.',
      blocked: 'Das geht nicht, weil eine Blockierung besteht.',
      already_blocked: 'Diese Person ist bereits blockiert.'
    };
    if (data && typeof data.code === 'string' &&
        Object.prototype.hasOwnProperty.call(codeMsg, data.code))
      return codeMsg[data.code];
    if (status === 401) return 'Bitte melde dich an, um Flivanto zu nutzen.';
    if (status === 403) return 'Das ist gerade nicht erlaubt – vielleicht fehlt dir der Zugang oder die Berechtigung.';
    /* 4749: 404/413 nicht pauschal als Raum/Text/Bild deuten –
       hier geht es um Voice/Freunde/Dating/Melden. */
    if (status === 404) return 'Das wurde nicht gefunden – vielleicht wurde es gelöscht oder ist nicht mehr verfügbar.';
    if (status === 409) return 'Das geht gerade nicht – der Stand hat sich geändert. Bitte aktualisiere die Ansicht.';
    if (status === 400 || status === 422) return 'Die Angaben waren nicht gültig. Bitte prüfe deine Eingabe und versuche es erneut.';
    if (status === 405) return 'Diese Aktion geht so nicht. Bitte lade die App neu.';
    if (status === 413) return 'Das war zu groß. Bitte nimm eine kürzere Sprachnachricht auf (max. 2 Minuten) oder kürze deine Eingabe.';
    if (status === 408) return 'Die Anfrage hat zu lange gedauert. Bitte versuche es erneut.';
    if (status === 429) return 'Zu viele Anfragen. Bitte warte kurz und versuche es dann erneut.';
    if (status === 503) return 'Der Dienst ist gerade nicht verfügbar. Bitte versuche es gleich erneut.';
    if (status >= 500) return 'Server gerade nicht erreichbar. Bitte versuche es gleich erneut.';
    return 'Das hat nicht geklappt. Bitte versuche es erneut.';
  }
  var apiGetInFlight = Object.create(null); /* 103/5741 */
  var apiGetRecent155 = Object.create(null); /*155/KI46 13354*/
  /* 123/7709: ETag-Revalidierung fuer GET-Polls (Liste/
     Verlauf/Badges alle 4-8 s): Server-ETag merken, per
     If-None-Match fragen, 304 = letzter echter Stand
     (Kopie, Aufrufer duerfen ihn mutieren). Mutation
     oder 401 leert den Cache komplett - nie Altstand
     nach Aenderung/Session-Wechsel. Nur ASCII-ETags
     begrenzter Laenge, Cache gedeckelt (Suche-URLs). */
  var apiEtagCache = Object.create(null);
  var apiEtagGen = 0; /* 124/7809 */
  function clearApiEtagCache() {
    apiEtagCache = Object.create(null); apiEtagGen++;
  }
  function apiEtagValid(v) {
    return typeof v === 'string' && /^[\x21-\x7e]{1,200}$/.test(v);
  }
  function api(path, opts) {
    opts = opts || {};
    /* 103/5741: Mutation macht laufende Listen-GETs alt –
       neue Aufrufer duerfen sie nicht mehr teilen. */
    if (opts.method && opts.method !== 'GET') {
      apiGetInFlight = Object.create(null);
      apiGetRecent155 = Object.create(null); /*155/KI46 Mutation=frisch*/
      clearApiEtagCache(); /* 123/7709 + 124/7809 */
    }
    /* 100/5444: Nur die juengste Anfrage bestimmt den Session-
       Stand – eine alte Erfolg-Antwort darf ein frisches 401
       nicht heilen (Aufnehmen falsch aktiv) und ein altes 401
       darf nach Neu-Anmeldung nicht grau machen. */
    var apiSeq = ++state.apiSeq;
    /* Haengende Anfrage darf Buttons/Polling nicht ewig sperren. */
    var ctrl = window.AbortController ? new AbortController() : null;
    /* 4943+139/9318: harte Deadline auch ohne AbortController
       und bei haengendem fetch/Body; spaete Antwort verworfen
       (expired139, keine Session-/Cache-Spaeteffekte), 304-
       Nachholen teilt dieselbe Deadline. */
    /*141/9516 Default 8s statt 30s: Gruppe+/Beitritt/Einladung/
     Raum-Laden/Suche/Support/Admin/Badges nie endlos;
     explizit laenger (Voice-Upload 20s, Text 10s) bleibt. */
    var timeoutMs139=Math.min(30000,Math.max(1000,num(opts.timeoutMs)||8000));
    if(opts.__deadlineAt139)timeoutMs139=Math.max(250,Math.min(timeoutMs139,opts.__deadlineAt139-Date.now()));
    var deadlineAt139=Date.now()+timeoutMs139,expired139=false,rejectDeadline139=null;
    var timer=setTimeout(function(){expired139=true;
      if(ctrl){try{ctrl.abort()}catch(e){}}
      if(rejectDeadline139){var t=new Error('Die Anfrage hat zu lange gedauert. Bitte versuche es erneut.');t.timeout=true;rejectDeadline139(t)}
    },timeoutMs139);
    function clearTimer() { if (timer) clearTimeout(timer); }
    var bodyText;
    try {
      bodyText = opts.body ? JSON.stringify(opts.body) : undefined;
    } catch (e) {
      clearTimer();
      return Promise.reject(new Error(
        'Die Angaben konnten nicht gesendet werden. Bitte versuche es erneut.'));
    }
    var isGet = !opts.method || opts.method === 'GET';
    var etagHit = isGet && !opts.__noEtag ? apiEtagCache[path] : null;
    var etagGenAtStart = apiEtagGen; /* 124/7809 */
    var reqHeaders = Object.assign({ 'x-flivanto-csrf': '1' },
      opts.body ? { 'Content-Type': 'application/json' } : {},
      etagHit ? { 'If-None-Match': etagHit.etag } : {});
    var fetchPromise;
    try {
      fetchPromise = fetch(API + path, {
        method: opts.method || 'GET', credentials: 'same-origin',
        signal: ctrl ? ctrl.signal : undefined,
        headers: reqHeaders,
        body: bodyText
      });
    } catch (e) {
      /* 123/7709: fetch() kann synchron werfen (kaputte
         URL/Header) - Aufrufer erwarten ein Promise,
         kein uncaught throw mitten im Tipp-Handler. */
      clearTimer();
      return Promise.reject(new Error(
        'Die Anfrage konnte nicht abgeschlossen werden. Bitte prüfe deine Verbindung und versuche es erneut.'));
    }
    var result139 = fetchPromise.then(function (r) {
      if (expired139) return new Promise(function () {}); /*139*/
      if (r.status === 304 && isGet) { /* 123/7709 */
        clearTimer();
        if (etagHit && apiEtagCache[path] === etagHit) {
          if (state.pollFailures > 0) state.pollFailures--;
          if (apiSeq >= state.sessionSeq) {
            state.sessionSeq = apiSeq;
            if (state.sessionLost) {
              state.sessionLost = false;
              syncVoiceUi();
            }
          }
          return JSON.parse(JSON.stringify(etagHit.data));
        }
        /* 304 ohne eigenen Cache (Server/Browser-Cache):
           einmal ehrlich ohne ETag neu holen statt Fehler. */
        if (!opts.__noEtag)
          return api(path, Object.assign({}, opts, { __noEtag: true, __deadlineAt139: deadlineAt139 }));
      }
      return r.text().then(function (txt) {
        if (expired139) return new Promise(function () {}); /*139*/
        clearTimer();
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) { /* kein JSON */ }
        /* 4141: Nur echtes ok:true ist Erfolg – HTTP 200 mit
           ok:false/"false"/0/fehlend/Array war bisher ein
           Fake-Erfolg (Block/Swipe/Senden angeblich geklappt). */
        if (!r.ok || !data || typeof data !== 'object' ||
            Array.isArray(data) || !isTrue(data.ok)) {
          var err = new Error(friendlyError(r.status, data));
          err.status = r.status;
          err.code = data && data.code ? String(data.code) : null;
          /* 98/5245: retry_after ehrlich uebernehmen + Polling-
             Backoff (429/503 = kein Request-Sturm gegen Firewall/
             Rate-Limit, exponentiell bis 60 s). */
          var ra = data && Number(data.retry_after_seconds);
          err.retryAfter = isFinite(ra) && ra > 0
            ? Math.min(120, Math.ceil(ra)) : null;
          if (r.status === 429 || r.status === 503) {
            state.pollFailures = Math.min(6, state.pollFailures + 1);
            var waitSec = err.retryAfter ||
              Math.min(60, 3 * Math.pow(2, state.pollFailures - 1));
            state.pollBackoffUntil = Math.max(state.pollBackoffUntil,
              Date.now() + waitSec * 1000);
          }
          /* 99/5344: 401 = Session weg. Admin-Recht und jedes
             Voice-Gate sofort zu (Aufnehmen grau), statt mit
             stale can_send_voice weiter aktiv zu zeigen. */
          if (r.status === 401) { clearApiEtagCache();
            apiGetRecent155 = Object.create(null); } /*124+155/KI46*/
          if (r.status === 401 && apiSeq >= state.sessionSeq) {
            state.sessionSeq = apiSeq;
            state.sessionLost = true;
            state.canModerateGlobal = false;
            state.isAdminGlobal = false;
            state.canSeeDatingTestProfiles = null; /* 133 */
            clearStoredTextDrafts134(); /* 134 Entwurf weg */
            if (els.adminOpen) els.adminOpen.hidden = true;
            /* 102/5644: 401 schliesst auch ein offenes Admin-
               Sheet (Meldungen), nicht nur den Knopf. */
            if (state.openSheet === 'admin') {
              state.adminReports = []; closeSheets();
            }
            syncVoiceUi();
          }
          if(window.flvLogError&&r.status>=400)window.flvLogError('api',path.split('?')[0]+' '+r.status+' '+err.message);throw err;
        }
        if (state.pollFailures > 0) state.pollFailures--;
        if (apiSeq >= state.sessionSeq) {
          state.sessionSeq = apiSeq;
          if (state.sessionLost) {
            state.sessionLost = false; /* Session wieder da */
            syncVoiceUi();
          }
        }
        /* 124/7809: GET startete vor Mutation/401 und kam
           danach zurueck - sein Altstand darf den geleerten
           ETag-Cache nicht wieder fuellen (304 = veraltet). */
        if (isGet && etagGenAtStart === apiEtagGen &&
            r.headers && r.headers.get) {
          var newEtag = null;
          try { newEtag = r.headers.get('etag'); } catch (e) {}
          if (apiEtagValid(newEtag)) {
            if (!apiEtagCache[path] &&
                Object.keys(apiEtagCache).length >= 100)
              delete apiEtagCache[Object.keys(apiEtagCache)[0]];
            apiEtagCache[path] = { etag: newEtag,
              data: JSON.parse(JSON.stringify(data)) };
          } else if (apiEtagCache[path]) {
            /* Server liefert kein ETag mehr: Altstand nie
               per altem ETag wiederbeleben. */
            delete apiEtagCache[path];
          }
        }
        return data;
      }, function (e) {
        clearTimer();
        if (e && e.name === 'AbortError') {
          var te = new Error('Die Anfrage hat zu lange gedauert. Bitte versuche es erneut.');
          te.timeout = true; /* 99/5341: kein Retry nach 30 s */
          throw te;
        }
        throw e;
      });
    }, function (e) {
      clearTimer();
      if (e && e.name === 'AbortError') {
        var te2 = new Error('Die Anfrage hat zu lange gedauert. Bitte versuche es erneut.');
        te2.timeout = true;
        throw te2;
      }
      /* 4749: Fetch-Abbruch beweist kein fehlendes Internet
         (Server/CORS/Abbruch sehen gleich aus) – ehrlich offen. */
      throw new Error('Die Anfrage konnte nicht abgeschlossen werden. Bitte prüfe deine Verbindung und versuche es erneut.');
    });
    return Promise.race([result139,new Promise(function(res,rej){
      rejectDeadline139=rej;
      if(expired139){var t=new Error('Die Anfrage hat zu lange gedauert. Bitte versuche es erneut.');t.timeout=true;rej(t)}
    })]).then(function(v){clearTimer();return v},function(e){clearTimer();
      if(e&&!e.status&&window.flvLogError)window.flvLogError(e.timeout?'timeout':'netz',path.split('?')[0]+' '+e.message);
      throw e});
  }
  /*139/9315 Mikro-Frage nie endlos: 30s, Spaet-Stream stoppt.*/
  function gumWithTimeout139(c){var to=false,g;
    try{g=navigator.mediaDevices.getUserMedia(c)}catch(e){return Promise.reject(e)}
    g.then(function(st){if(to&&st&&st.getTracks)st.getTracks().forEach(function(t){t.stop()})},function(){});
    return Promise.race([g,new Promise(function(res,rej){setTimeout(function(){
      to=true;var e=new Error('Mikrofon-Frage zu lange offen.');e.name='AbortError';rej(e)},30000)})])}

  /* 103/5741: "Gerade nicht moeglich" (503 vom Router/Backend,
     z. B. Compat-/Ensure-Heilung oder DB-Lock beim parallelen
     Laden aller Tabs) darf Chat/Freunde/Postfach/Dating nicht
     sofort toeten. Bisher retryte nur die Raumliste; Freunde-,
     Dating- und Postfach-GETs zeigten den 503 sofort. Jetzt:
     alle Listen-GETs retryen transient (408/500/502/503/504/
     Netz, nie Timeout/401/403/404), retry_after wird geehrt.
     Identische GETs laufen nur einmal gleichzeitig (Badges +
     Freunde + Postfach luden blocks/friend-voice/dating-
     profile/inbox parallel mehrfach = Burst gegen D1). */
  function apiGetWithRetry(url, attempt, opts135) {
    attempt = attempt || 0;
    var maxAttempt135 = opts135 && num(opts135.maxAttempt) != null
      ? Math.max(0, Math.min(2, num(opts135.maxAttempt))) : 2;
    return api(url, opts135).catch(function (e) {
      var retryable = !e.timeout &&
        (!e.status || e.status === 408 || e.status === 500 ||
        e.status === 502 || e.status === 503 || e.status === 504);
      if (!retryable || attempt >= maxAttempt135) throw e;
      var wait = e.retryAfter
        ? Math.min(3000, Math.max(400, e.retryAfter * 1000))
        : (attempt === 0 ? 600 : 1500); /*135 kein endlos Warten*/
      return new Promise(function (resolve) {
        setTimeout(resolve, wait);
      }).then(function () {
        return apiGetWithRetry(url, attempt + 1, opts135); });
    });
  }
  function apiGetShared(url, opts135) {
    /*136: schneller Aufrufer darf nicht an langsamer Badge-Anfrage haengen*/
    var key136=url+'|'+((opts135&&opts135.timeoutMs)||'')+'|'+((opts135&&opts135.maxAttempt)!=null?opts135.maxAttempt:'');
    if (apiGetInFlight[key136]) return apiGetInFlight[key136];
    /*155/KI46 13354: Auto-Live-Liste und Badges (nach Blocks)
      luden friend-voice/inbox/dating-profile zeitversetzt
      doppelt - InFlight-Dedupe griff nicht mehr. Erfolg
      1,5 s teilen (Mutation/401 leert oben), Fehler nie. */
    var recent155 = apiGetRecent155[key136];
    if (recent155 && Date.now() - recent155.at < 1500)
      return Promise.resolve(
        JSON.parse(JSON.stringify(recent155.data)));
    var p = apiGetWithRetry(url, 0, opts135);
    apiGetInFlight[key136] = p;
    function clear() {
      if (apiGetInFlight[key136] === p) delete apiGetInFlight[key136];
    }
    p.then(function (data) {
      clear();
      apiGetRecent155[key136] = { at: Date.now(), data: data };
    }, clear);
    return p;
  }

  /* Moderations-Check: der Server prüft den ganzen Text in einem
     Aufruf (bis 4000 Zeichen; längster legitimer Text hier ist die
     Match-Nachricht mit 1000). Kein Chunking mehr nötig – zu lange
     Texte lehnt der Server ehrlich mit 413 ab statt halb zu prüfen. */
  function checkTextModeration(text, context) {
    var clean = str(text);
    if (!clean.trim()) return Promise.resolve();
    return api('/moderation/check-text', /*140/9414 nie 30s*/
      { method: 'POST', timeoutMs: 6000,
        body: { text: clean, context: context || 'chat' } });
  }

  /* Busy-Schutz: gleiche Aktion nicht doppelt ausführen, Button sperren. */
  function withBusy(key, btn, label, fn) {
    if (state.busy[key]) return Promise.resolve();
    state.busy[key] = true;
    var old = btn ? btn.textContent : null;
    var iconBtn144 = !!(btn && btn.querySelector &&
      btn.querySelector('svg')); /*144 SVG nie durch Text ersetzen*/
    if (btn) { btn.disabled = true;
      if (label && !iconBtn144) btn.textContent = label;
      if (iconBtn144) btn.setAttribute('aria-busy', 'true'); }
    function done() {
      delete state.busy[key];
      if (btn && btn.isConnected) { btn.disabled = false;
        if (label && !iconBtn144) btn.textContent = old;
        if (iconBtn144) btn.removeAttribute('aria-busy'); }
      /* 100/5444: Voice-Knoepfe nie pauschal aktiv zuruecklassen
         (Gate kann waehrend Beitritt/Senden geschlossen sein). */
      if (btn && [els.roomVoiceRecord, els.voiceRecord,
            els.friendVoiceRecord, els.roomVoiceSend, els.voiceSend,
            els.friendVoiceSend].indexOf(btn) !== -1 &&
          typeof syncVoiceUi === 'function') syncVoiceUi();
    }
    var p;
    try { p = Promise.resolve(fn()); } catch (e) { p = Promise.reject(e); }
    return p.then(function (v) { done(); return v; },
                  function (e) { done(); throw e; });
  }

  /* ---------- Profilbild / Banner / Links (XSS-sicher) ----------
     Snapshot 53: avatar_url in Chatraeumen (Nachrichten, Teilnehmer,
     Ersteller), Freunden/Suche/Anfragen/Blockierten, Dating-Karten,
     Postfach (Match-Zeilen, Aktivitaeten, Match-Kopf + Nachrichten)
     und Meldungen. Fehlt/kaputt das Bild: Initialen statt Emoji/Luecke.
     Banner/Links nur, wenn die API sie wirklich liefert (banner_url,
     links/profile_links) – sonst wird nichts erfunden. */
  function personLike(u) {
    if (!u || typeof u !== 'object') return null;
    var out = {};
    /* Snapshot 82 (3653): Verschachtelte Fremd-Identität darf
       Name/Bild/Bio/Stadt/Links nicht auf die Top-Person
       übertragen (Imitation + Block-Aktion an die falsche
       Person). profile/user sind dieselbe Person wie oben
       (user_id, sonst id); sender/actor definieren die Person
       nur, wenn oben keine user_id steht (oben kann dann eine
       Nachrichten-/Aktivitäts-ID stehen, keine Personen-ID). */
    var topPersonId = u.user_id != null ? u.user_id : u.id;
    /* 3953: author/from_user/partner/other_user/match_user sind
       dieselbe Person wie sender/actor – ohne sie fehlte der
       echte Name, mit Fremd-ID duerfen sie nichts ergaenzen. */
    var nested = [['profile', u.profile], ['user', u.user],
      ['sender', u.sender], ['actor', u.actor],
      ['author', u.author], ['from_user', u.from_user],
      ['partner', u.partner], ['other_user', u.other_user],
      ['match_user', u.match_user]];
    var fields = ['id', 'user_id', 'username', 'display_name', 'avatar_url',
      'avatar', 'profile_picture_url', 'profile_image_url', 'photo_url',
      'image_url', 'banner_url', 'banner', 'cover_url', 'header_url',
      'cover_image_url', 'links', 'profile_links', 'bio', 'interests', 'city',
      'premium', 'account_visibility', 'restricted', 'stats', 'age',
      'gender', 'looking_for', 'distance_label', 'show_city', 'show_distance',
      'is_test_bot', 'is_test_profile', 'test_profile',
      'dating_test_profile', 'is_dating_test_profile']; /* 104/5846+133 */
    var senderActorId = null;
    /* Snapshot 83 (3752): Verschachteltes Stadt-/Entfernungs-
       Opt-out derselben Person darf der Merge nicht verlieren –
       renderPersonProfile prüft danach nur noch das gemergte
       Objekt, ein Top-Level-true überschrieb das Aus sonst. */
    var cityOptOut = false, distanceOptOut = false;
    var botFlag = false; /* 106/6046: Bot-Kennzeichnung ist OR */
    var acceptedNestedId = null; /* 3853 */
    nested.forEach(function (pair) {
      var n = pair[1];
      if (!n || typeof n !== 'object' || Array.isArray(n)) return;
      var senderLike = pair[0] !== 'profile' && pair[0] !== 'user';
      var anchor = senderLike && u.user_id == null ? null : topPersonId;
      if (conflictingIds([anchor, n.id, n.user_id])) return;
      /* 3853: Zwei verschachtelte Objekte mit verschiedenen IDs
         sind zwei Personen – das zweite darf Name/Bild/Bio/Stadt
         der ersten nicht ergaenzen (Hybrid-Imitation). */
      var nestedId = n.user_id != null ? n.user_id : n.id;
      if (nestedId != null &&
          conflictingIds([acceptedNestedId, nestedId])) return;
      if (nestedId != null) acceptedNestedId = nestedId;
      if (senderLike && senderActorId == null) {
        senderActorId = n.user_id != null ? n.user_id : n.id;
      }
      if (isTestBot(n)) botFlag = true; /*153/11943*/
      if (nestedOptOut(n, 'show_city')) cityOptOut = true;
      if (nestedOptOut(n, 'show_distance')) distanceOptOut = true;
      fields.forEach(function (f) {
        if (out[f] == null && n[f] != null) out[f] = n[f];
      });
    });
    fields.forEach(function (f) { if (u[f] != null) out[f] = u[f]; });
    /* 106/6046: Ein top-level is_test_bot:false darf ein
       verschachteltes true nicht loeschen (Bot nie als Mensch). */
    if (botFlag || isTestBot(u)) /*153/11943*/
      out.is_test_bot = true;
    if (cityOptOut) out.show_city = false; /* 3752 */
    if (distanceOptOut) out.show_distance = false; /* 3752 */
    /* 3653: Mit user_id ist id oben die Objekt-ID (Nachricht/
       Aktivität), nicht die Person – Personen-ID bleibt user_id. */
    if (!out.avatar_url) out.avatar_url = out.avatar ||
      out.profile_picture_url || out.profile_image_url ||
      out.photo_url || out.image_url || null; /*135+144/9853*/
    if (!out.banner_url) out.banner_url = out.banner ||
      out.cover_url || out.header_url || out.cover_image_url ||
      null; /*144/9853 Banner-Aliase wie Profil*/
    if (u.user_id != null) out.id = u.user_id;
    else if (senderActorId != null) {
      out.id = senderActorId; out.user_id = senderActorId;
    }
    return out;
  }
  function initialsOf(user) {
    var name = nameOf(user).replace(/ \u{1F916} (Test-Bot|TEST)$/u, ''); /* 104/5846+133 */
    if (name === 'Unbekannt') return '\u{1F464}'; /* 109/6342 nie '?' */
    /* Snapshot 60: Unicode-Namen (Łódź, São, Étienne) bekommen
       echte Initialen statt verstümmelter ASCII-Reste. */
    var words = name.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    if (!words.length) return '\u{1F464}';
    if (words.length >= 2) {
      return (Array.from(words[0])[0] +
        Array.from(words[words.length - 1])[0]).toUpperCase();
    }
    return Array.from(words[0]).slice(0, 2).join('').toUpperCase();
  }
  function safeImgUrl(v, ownerUsername) { /* 2458 */
    var url = typeof v === 'string' ? v.trim() : '';
    if (!url || url.length > 2048) return null;
    /*135: absolute URL derselben Herkunft (Server/App liefern
       teils https://host/api/...) auf Pfad kuerzen statt Bild
       verwerfen (= nur Initiale). Fremde Herkunft bleibt raus. */
    if (/^https?:\/\//i.test(url)) {
      try {
        var parsed135 = new URL(url);
        if (parsed135.origin !== window.location.origin ||
            parsed135.username || parsed135.password ||
            parsed135.hash) return null;
        url = parsed135.pathname + parsed135.search;
      } catch (e135) { return null; }
    }
    if (url.indexOf('//') === 0) return null;
    /* Snapshot 55: Profilbild/Banner nur als eigener Flivanto-Pfad
       (wie Backend safeOwnAvatarUrl) – keine fremden URLs/Tracking-
       Pixel, kein data:, sonst ehrlich Initialen-Fallback. */
    var prefixes = [API + '/media/', API + '/profile/avatar/',
      API + '/profile/banner/', '/api/media/', '/api/profile/avatar/',
      '/api/profile/banner/'];
    var ownPrefix = null;
    prefixes.forEach(function (pre) {
      if (!ownPrefix && url.indexOf(pre) === 0) ownPrefix = pre;
    });
    if (!ownPrefix) return null;
    /* 124/7804: '//' nur im Rest pruefen - absolute API-Basis
       (https://host/api/...) verwarf sonst jedes Avatar. */
    if (/[\\\s\u0000-\u001f"'<>]/.test(url) || /%(2e|2f|5c)/i.test(url) ||
        url.slice(ownPrefix.length).indexOf('//') !== -1 ||
        url.split('/').indexOf('..') !== -1) return null;
    /* 5043: Bild-URL darf keine Koordinaten in Query/Fragment
       tragen (DOM/Netzwerk-Log waere ein Standort-Leak). */
    var imgDecoded = url;
    try { imgDecoded = decodeURIComponent(url); } catch (e) { return null; }
    if (hasCoordinates(imgDecoded) ||
        /[?&#](?:lat|lng|lon|latitude|longitude)=/i.test(imgDecoded) ||
        /[?#]-?\d{1,3}[.,]\d{2,}\s*[,;/|]\s*-?\d{1,3}[.,]\d{2,}/.test(imgDecoded))
      return null;
    /* Snapshot 70 (2458): Profilbild-/Banner-Pfad nur mit dem
       eigenen Nutzernamen der Person – sonst Identitäts-Imitation
       mit fremdem Bild auf Karte/Profil/Postfach (wie Server). */
    var prof = /\/profile\/(?:avatar|banner)\/([^/?#]+)/.exec(url);
    if (prof) {
      var owner = usernameOf(ownerUsername).toLowerCase();
      var pathName = '';
      try { pathName = decodeURIComponent(prof[1]).toLowerCase(); }
      catch (e) { return null; }
      if (owner && pathName !== owner) return null; /*135 ohne Username kein F*/
    }
    return url;
  }
  /* 144/9851-9853: Payload ohne avatar_url (profile_media ist
     Wahrheit, users.avatar_url-Kopie kann fehlen) - ehrlicher
     Username-Fallback wie Live, 404 = Initialen + 5 Min. Ruhe
     (kein Probe-Spam in Listen), TEST/Bot nie. */
  var avatarMiss144 = {};
  function avatarFallback144(person) {
    /*147 Explizites avatar_url=null/'' (entfernt/privat)
      schlaegt den Username-Fallback - sonst kam das Bild
      in Chat/Dating zurueck, obwohl die API es entfernt
      meldet. Fehlendes Feld darf weiter probieren. */
    if (person && 'avatar_url' in person &&
        (person.avatar_url === null ||
         (typeof person.avatar_url === 'string' &&
          !person.avatar_url.trim()))) return null;
    var u = usernameOf(person && person.username);
    if (!u || isDatingTestProfile(person) ||
        isBotFlagValue(person && person.is_test_bot)) return null;
    if ((avatarMiss144[u.toLowerCase()] || 0) > Date.now()) return null;
    return safeImgUrl('/api/profile/avatar/' + u, u);
  }
  function testAvatarSvg145(person) {
    /*145/9929 nur kanonisches Server-SVG der TEST-Profile.*/
    if (!isDatingTestProfile(person)) return null;
    var url = typeof person.avatar_url === 'string' ? person.avatar_url.trim() : '';
    if (url.length > 4096 || url.indexOf('data:image/svg+xml;charset=utf-8,') !== 0) return null;
    var svg = '';
    try { svg = decodeURIComponent(url.slice(33)); } catch (e) { return null; }
    if (!/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="400" height="400"><rect width="400" height="400" fill="hsl\(\d{1,3},70%,45%\)"\/><text [^<>]*>T\d{1,2}<\/text><text [^<>]*>\u{1F916} TEST<\/text><\/svg>$/u.test(svg)) return null;
    var m145 = />T(\d{1,2})</.exec(svg);
    if (!m145 || Number(m145[1]) !== num(person.slot)) return null;
    return url;
  }
  function avatar(user, clickable, eager145) {
    var person = personLike(user) || {};
    var canOpen = !!clickable && (personIdOf(person) != null ||
      usernameOf(person.username));
    var box = el(canOpen ? 'button' : 'div',
      'flvc-ava' + (canOpen ? ' flvc-ava-btn' : ''));
    if (canOpen) {
      box.type = 'button';
      box.setAttribute('aria-label', 'Profil von ' + nameOf(person) + ' ansehen');
      box.title = 'Profil von ' + nameOf(person) + ' ansehen';
      box.addEventListener('click', function (ev) {
        ev.stopPropagation();
        openPersonProfile(person);
      });
    } else {
      box.setAttribute('aria-hidden', 'true');
    }
    var url = isDatingTestProfile(person)
      ? testAvatarSvg145(person) /*145/9929 TEST-SVG, kein Foto*/
      : safeImgUrl(person.avatar_url, person.username) ||
        avatarFallback144(person); /* 2458+144/9853 */
    /*153/12331: Chat-Avatare sind max. 72px - echtes 96px-
      Thumbnail statt vollem 512px-Bild (Server faellt ohne
      Thumb ehrlich aufs Hauptbild zurueck, v= bleibt).*/
    if (url && /\/profile\/avatar\//.test(url) &&
        !/[?&]thumb=/.test(url))
      url += (url.indexOf('?') >= 0 ? '&' : '?') + 'thumb=1';
    if (url) {
      var img = document.createElement('img');
      img.alt = '';
      img.loading = eager145 ? 'eager' : 'lazy';
      if (eager145) img.fetchPriority = 'high';
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      /*153/11960: auch der unversionierte Fallback bekommt
        EINEN frischen Versuch - ein Kurzfehler (503/429) setzte
        vorher sofort 5 Min. Negativ-Cache, ein gerade erst
        hochgeladenes Bild blieb im Chat Initiale. Erst der
        zweite Fehler (echtes 404) setzt die Ruhezeit. */
      var avatarRetried135 = false;
      img.addEventListener('error', function () {
        if (avatarRetried135 && usernameOf(person.username) &&
            url.indexOf('?v=') < 0 &&
            url.indexOf('/api/profile/avatar/') === 0)
          avatarMiss144[usernameOf(person.username).toLowerCase()] =
            Date.now() + 300000; /*144/9853*/
        /*135: kaputter Browser-Cache darf Bild nicht dauerhaft
           durch Initiale ersetzen: einmal frisch (?v= bzw. &r=),
           erst dann ehrlich Initialen. */
        if (!avatarRetried135) {
          avatarRetried135 = true;
          img.src = url + (url.indexOf('?') === -1 ? '?' : '&') +
            'flvretry=' + Date.now() /*149/10316 Server kennt nur flvretry/flvbust*/;
          return;
        }
        /*155/12999 Thumb-URL endgueltig kaputt: einmal das
          Hauptbild ohne thumb=1, erst dann Initialen. */
        if (/[?&]thumb=1(&|$)/.test(url) && !img.dataset.mainTried155) {
          img.dataset.mainTried155 = '1';
          avatarRetried135 = false;
          url = url.replace(/([?&])thumb=1&?/g, '$1')
            .replace(/[?&]$/, '');
          img.src = url;
          return;
        }
        img.remove();
        box.textContent = initialsOf(person);
      });
      img.src = url;
      box.appendChild(img);
    } else {
      box.textContent = isDatingTestProfile(person)
        ? '\u{1F916}' : initialsOf(person); /* 133 */
    }
    return box;
  }
  function nameButton(person, text) {
    var p = personLike(person) || {};
    if (personIdOf(p) == null && !usernameOf(p.username)) {
      return el('b', null, text);
    }
    var b = el('button', 'flvc-name-btn', text);
    b.type = 'button';
    b.setAttribute('aria-label', 'Profil von ' + nameOf(p) + ' ansehen');
    b.addEventListener('click', function (ev) {
      ev.stopPropagation();
      openPersonProfile(p);
    });
    return b;
  }
  function bannerEl(person) {
    var p = personLike(person) || {};
    if (isDatingTestProfile(p)) return null; /* 133 kein echtes Foto */
    var url = safeImgUrl(p.banner_url, p.username); /* 2458 */
    if (!url) return null;
    /*153/12331+12334: Banner-Zeile ist ~104px hoch - 480px-
      Thumbnail statt 1280px-Hauptbild (Alt-96px-Thumb
      liefert der Server hier nicht, s. serveProfileImage).*/
    if (/\/profile\/banner\//.test(url) && !/[?&]thumb=/.test(url))
      url += (url.indexOf('?') >= 0 ? '&' : '?') + 'thumb=1';
    var box = el('div', 'flvc-banner');
    box.setAttribute('aria-hidden', 'true');
    var img = document.createElement('img');
    img.alt = '';
    img.loading = 'lazy'; img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    var bannerRetried135 = false;
    img.addEventListener('error', function () {
      if (!bannerRetried135) { bannerRetried135 = true;
        img.src = url + (url.indexOf('?') === -1 ? '?' : '&') +
          'flvretry=' + Date.now() /*149/10316 Server kennt nur flvretry/flvbust*/; return; }
      box.remove(); });
    img.src = url;
    box.appendChild(img);
    return box;
  }
  /* Profil-Links: nur http/https ohne Zugangsdaten, max. 5, ohne
     Dubletten; Ziel-Host immer sichtbar (kein irrefuehrendes Label). */
  /* Snapshot 80 (3453): Lokale/private/reservierte Hosts – für
     Profil-Links und den Freunde-Einladungslink gleichermaßen. */
  function isPrivateHost(hostname) {
    var hostLower = str(hostname).toLowerCase()
      .replace(/^\[|\]$/g, '').replace(/\.+$/, '');
    if (!hostLower) return true;
    var ipParts = hostLower.split('.').map(Number);
    var isIpv4 = ipParts.length === 4 && ipParts.every(function (n) {
      return Number.isInteger(n) && n >= 0 && n <= 255;
    });
    return hostLower === 'localhost' ||
      hostLower.slice(-10) === '.localhost' ||
      hostLower.indexOf('.') === -1 ||
      /\.(local|internal|lan|home|intranet|corp)$/.test(hostLower) ||
      hostLower.indexOf(':') !== -1 ||
      (isIpv4 && (ipParts[0] === 10 || ipParts[0] === 127 ||
        ipParts[0] === 0 || (ipParts[0] === 172 && ipParts[1] >= 16 && ipParts[1] <= 31) ||
        (ipParts[0] === 192 && ipParts[1] === 168) ||
        (ipParts[0] === 169 && ipParts[1] === 254) ||
        (ipParts[0] === 198 && (ipParts[1] === 18 || ipParts[1] === 19)) ||
        ipParts[0] >= 240 ||
        (ipParts[0] === 100 && ipParts[1] >= 64 && ipParts[1] <= 127)));
  }
  function profileLinksOf(person) {
    var p = personLike(person) || {};
    var raw = Array.isArray(p.links) ? p.links
      : Array.isArray(p.profile_links) ? p.profile_links : [];
    var seen = {}, out = [];
    raw.slice(0, 20).forEach(function (l) {
      if (out.length >= 5) return;
      var href = typeof l === 'string' ? l : l && (l.url || l.href);
      if (typeof href !== 'string' || href.trim().length > 300) return;
      var u;
      try { u = new URL(href.trim()); } catch (e) { return; }
      if ((u.protocol !== 'https:' && u.protocol !== 'http:') ||
          u.username || u.password || !u.hostname) return;
      /* Snapshot 66 (2057): Profil-Link darf nicht ins lokale Netz
         zeigen (localhost/private IPs/.local) – Antippen würde sonst
         fremde Geräte/Dienste im eigenen Netz öffnen. */
      /* Snapshot 67 (2154): „localhost.“/„router.local.“/
         „sub.localhost“ und Intranet-Namen ohne Punkt („router“)
         zeigen genauso ins lokale Netz wie „localhost“. */
      if (isPrivateHost(u.hostname)) return; /* 3453 */
      /* KI4 (4037): Kein Profil-Link mit genauen Koordinaten in
         Pfad/Query (Karten-Link /@50.123,10.123, ?lat=…&lng=…). */
      var decodedUrl = u.href;
      try { decodedUrl = decodeURIComponent(u.href); } catch (e) {}
      if (hasCoordinates(decodedUrl) ||
          /(?:^|[?&])(?:lat|lng|lon|latitude|longitude)=/i.test(u.search) ||
          /* 4142: Koordinatenpaar/Plus-Code als Wert irgendeines
             Parameters (x=/y=, q=, center= …) ist ein Karten-Link
             auf den genauen Ort, auch mit 2 Dezimalstellen. */
          /[?&][^=&#]*=(?:[^&#]*%2[cC]|[^&#]*,)[^&#]*/.test(u.search) &&
            /-?\d{1,3}[.,]\d{2,}\s*(?:,|%2[cC])\s*-?\d{1,3}[.,]\d{2,}/i.test(decodedUrl) ||
          /[?&][^=&#]*=[23456789CFGHJMPQRVWX]{4,8}(?:\+|%2[bB])[23456789CFGHJMPQRVWX]{2,3}(?:&|#|$)/i.test(u.search) ||
          /* 5043: Koordinatenpaar im Fragment (#52.52,13.40,
             #map=52.52/13.40) ist ein Karten-Link. */
          /-?\d{1,3}[.,]\d{2,}\s*[,;/|]\s*-?\d{1,3}[.,]\d{2,}/.test(
            (function () { try { return decodeURIComponent(u.hash); }
              catch (e) { return u.hash; } })())) return;
      if (seen[u.href]) return;
      seen[u.href] = true;
      var host = u.hostname.replace(/^www\./, '');
      var label = (l && typeof l === 'object' &&
        cleanDisplayText(l.label || l.title, 40)) || host;
      out.push({ label: label, host: host, url: u.href });
    });
    return out;
  }
  /* 112/6645: Profil-Links oeffnen nur sicher extern
     (target=_blank, noopener) - keine eingebaute
     Video-Funktion in Chat/Dating. */
  function linksEl(person) {
    var links = profileLinksOf(person);
    if (!links.length) return null;
    var nav = el('nav', 'flvc-profile-links');
    nav.setAttribute('aria-label',
      'Profil-Links von ' + nameOf(person));
    links.forEach(function (l) {
      var a = el('a', 'flvc-profile-link',
        '🔗 ' + l.label + (l.label !== l.host ? ' · ' + l.host : ''));
      a.href = l.url;
      a.rel = 'noopener noreferrer nofollow';
      a.target = '_blank'; /* 112/6645 nur extern */
      nav.appendChild(a);
    });
    return nav;
  }

  /* Fremdes Profil als Sheet: sofort mit dem bereits sichtbaren
     Stand (Bild/Banner/Links, falls geliefert), danach frische
     Profildaten per Nutzername – Fehler loeschen nichts Sichtbares. */
  function renderPersonProfile(person, note) {
    var body = $('flvc-person-body');
    if (!body) return;
    var p = personLike(person) || {};
    state.personProfileCurrent = p; /* Snapshot 60: Block-Sync */
    $('flvc-person-title').textContent = nameOf(p);
    body.replaceChildren();
    /* Snapshot 59: Block gilt auch im Profil – von einer blockierten
       Person bleiben nur Name/Bild/@Name + Entblocken sichtbar,
       keine Banner/Bio/Stadt/Links/Stats aus Altständen. */
    var earlyPid = personIdOf(p);
    var blockedProfile = !!(earlyPid != null && !isSelfPerson(p) &&
      blockedIdSet()[String(earlyPid)]);
    var banner = blockedProfile ? null : bannerEl(p);
    if (banner) { banner.classList.add('sheet'); body.appendChild(banner); }
    var head = el('div', 'flvc-person-head');
    head.appendChild(avatar(p));
    var titleBox = el('div');
    titleBox.appendChild(el('h3', 'flvc-person-name',
      nameOf(p) + (isTrue(p.premium) ? ' ⭐' : '')));
    var meta = [];
    if (usernameLabel(p.username)) meta.push(usernameLabel(p.username));
    /* 4547: Stadt/grobe Entfernung nur auf Swipe-Karten (Dating),
       nie im Profil-Sheet aus Freunde/Raeumen/Postfach. */
    if (p.account_visibility === 'private') meta.push('privates Konto');
    else if (p.account_visibility === 'followers') {
      meta.push('nur für Follower sichtbar');
    }
    if (meta.length) {
      titleBox.appendChild(el('p', 'flvc-dating-meta', meta.join(' · ')));
    }
    head.appendChild(titleBox);
    body.appendChild(head);
    /*148/KI2 Lupe im Profil-Sheet: Profilbild/Banner gross
      mit Zoom. Blockiert/TEST: keine Lupe (kein Bild-Detail
      ueber die Block-Grenze, TEST ohne echtes Foto). */
    if (!blockedProfile && !isDatingTestProfile(p)) {
      var lupeRow148 = el('div', 'flvc-lupe-row148');
      var avaSrc148 = safeImgUrl(p.avatar_url, p.username) ||
        avatarFallback144(p);
      if (avaSrc148) {
        var avaBtn148 = el('button', 'flvc-btn ghost',
          '\u{1F50D} Profilbild groß');
        avaBtn148.type = 'button';
        avaBtn148.addEventListener('click', function () {
          openImageViewer(avaSrc148, 'Profilbild von ' + nameOf(p));
        });
        lupeRow148.appendChild(avaBtn148);
      }
      var banSrc148 = safeImgUrl(p.banner_url, p.username);
      if (banSrc148) {
        var banBtn148 = el('button', 'flvc-btn ghost',
          '\u{1F50D} Banner groß');
        banBtn148.type = 'button';
        banBtn148.addEventListener('click', function () {
          openImageViewer(banSrc148, 'Banner von ' + nameOf(p));
        });
        lupeRow148.appendChild(banBtn148);
      }
      if (lupeRow148.childNodes.length) body.appendChild(lupeRow148);
    }
    if (isDatingTestProfile(p)) /* 133 kurz + klar */
      body.appendChild(el('p', 'flvc-note flvc-test-note',
        '🤖 TEST – keine echte Person.' /*135*/));
    if (!blockedProfile && textField(p.bio)) {
      body.appendChild(el('p', 'flvc-dating-bio', textField(p.bio)));
    }
    var tags = interestTags(p.interests);
    if (!blockedProfile && tags.length) {
      var tagBox = el('div', 'flvc-tags');
      tags.forEach(function (t) { tagBox.appendChild(el('span', 'flvc-tag', t)); });
      body.appendChild(tagBox);
    }
    var links = (blockedProfile || isDatingTestProfile(p))
      ? null : linksEl(p); /* 133 TEST ohne Links */
    if (links) body.appendChild(links);
    if (!blockedProfile && !isDatingTestProfile(p) &&
        p.stats && typeof p.stats === 'object') { /* 133 */
      var statBits = [];
      /* 108/6246: Aliase sind dieselbe Zahl; widersprechen
         sie sich, ehrlich weglassen statt Fake-Zahl. */
      [[['following','following_count','followingCount'], 'Gefolgt'],
       [['followers','followers_count','follower_count','followersCount'], 'Follower'],
       [['likes_received','likes','likes_count','likesReceived'], 'Likes']]
      .forEach(function (cfg) {
        var vals = cfg[0].map(function (k) { return count(p.stats[k]); })
          .filter(function (n) { return n != null; });
        if (vals.length && vals.every(function (n) { return n === vals[0]; }))
          statBits.push(vals[0].toLocaleString('de-DE') + ' ' + cfg[1]);
      });
      if (statBits.length) {
        body.appendChild(el('p', 'flvc-dating-meta', statBits.join(' · ')));
      }
    }
    if (!blockedProfile && p.restricted) {
      body.appendChild(el('p', 'flvc-note',
        'Profil eingeschränkt.')); /* 133 kurz */
    }
    if (note) body.appendChild(el('p', 'flvc-note', note));
    var pid = personIdOf(p);
    if (pid != null && !isSelfPerson(p)) {
      /* Snapshot 58: Blockierte Person ehrlich als blockiert zeigen
         und Entblocken anbieten statt erneut Blockieren. */
      var personBlocked = blockedProfile;
      if (personBlocked) {
        body.appendChild(el('p', 'flvc-note',
          '⛔ Diese Person ist von dir blockiert.'));
      }
      var actions = el('button', 'flvc-btn ghost block',
        personBlocked ? '⋯ Melden / Entblocken' : '⋯ Melden / Blockieren');
      actions.type = 'button';
      actions.addEventListener('click', function () {
        openPersonMenu({ kind: 'profile', userId: pid, name: nameOf(p) });
      });
      body.appendChild(actions);
    }
  }
  function openPersonProfile(person) {
    var p = personLike(person) || {};
    var seq = ++state.personProfileSeq;
    var openPid = personIdOf(p);
    var openBlocked = !!(openPid != null && !isSelfPerson(p) &&
      blockedIdSet()[String(openPid)]);
    renderPersonProfile(p, !openBlocked && usernameOf(p.username)
      ? 'Profil wird aktualisiert …' : null);
    openSheet('person');
    /* Snapshot 59: Blockierte Profile gar nicht erst nachladen
       (Server lehnt ab, Altstand-Details bleiben ausgeblendet). */
    if (openBlocked) return;
    var username = usernameOf(p.username); /* 2159 */
    if (!username) return;
    api('/users/' + encodeURIComponent(username)).then(function (data) {
      if (seq !== state.personProfileSeq) return;
      var fresh = personLike(data && data.profile) || {};
      /* Snapshot 66 (2058): Antwort muss dieselbe Person sein –
         sonst würden fremde Details/Aktionen (Blockieren!) unter
         diesem Namen erscheinen. */
      var freshId = personIdOf(fresh);
      var freshName = usernameOf(fresh.username).toLowerCase();
      if ((openPid != null && freshId != null &&
            String(freshId) !== String(openPid)) ||
          (freshName && freshName !== username.toLowerCase())) {
        renderPersonProfile(p,
          'Profil-Details konnten nicht sicher zugeordnet werden – gezeigt wird der bereits bekannte Stand.');
        return;
      }
      /* Leere frische Felder loeschen keinen bereits sichtbaren Stand
         (z. B. Dating-Bio bei eingeschraenktem Allgemeinprofil). */
      var merged = Object.assign({}, p);
      Object.keys(fresh).forEach(function (k) {
        var v = fresh[k];
        if (v != null && v !== '' && !(Array.isArray(v) && !v.length)) {
          merged[k] = v;
        }
      });
      /* Snapshot 57: Frisch gelieferte Null-Werte für Bild/Banner/
         Stadt sind eine echte Aussage (entfernt bzw. Stadt
         ausgeblendet) – der Altstand aus Karte/Liste darf sie nicht
         weiter zeigen. Bio/Interessen bleiben wie bisher erhalten,
         sie waren im Ausgangskontext (z. B. Dating-Karte) sichtbar. */
      /* 109/6346: Frisches is_test_bot:false loescht die
         Bot-Kennzeichnung nie (Bot wird kein Mensch). */
      if (isTestBot(p) || isTestBot(fresh)) merged.is_test_bot = true;
      /* 133: TEST-Flag frisch:false loescht Kennzeichnung nie. */
      DATING_TEST_FLAGS.forEach(function (k) {
        if (isBotFlagValue(p[k]) || isBotFlagValue(fresh[k]))
          merged[k] = true;
      });
      var rawProfile = (data && data.profile) || {};
      ['avatar_url', 'banner_url', 'city'].forEach(function (k) {
        if (k in rawProfile && !rawProfile[k]) delete merged[k];
      });
      /* 124/7804: Frisch leere Link-Liste = Links entfernt -
         Alt-Links duerfen nicht weiter im Profil stehen. */
      ['links', 'profile_links'].forEach(function (k) {
        if (Array.isArray(rawProfile[k]) && !rawProfile[k].length)
          delete merged[k];
      });
      renderPersonProfile(merged);
    }).catch(function () {
      if (seq !== state.personProfileSeq) return;
      renderPersonProfile(p,
        'Profil-Details konnten nicht geladen werden – gezeigt wird der bereits bekannte Stand.');
    });
  }

  /* ---------- Zeit ---------- */
  function parseDate(ts) {
    /* Snapshot 67 (2158): Nur echte Zahlen/Text-Daten – Arrays/
       Booleans/Objekte, Epoch 0 und absurde Jahre sind kein Datum,
       und „2026-02-31“ darf nicht still zum 03.03. werden. */
    if (typeof ts === 'number' ||
        (typeof ts === 'string' && /^\d{10,13}$/.test(ts.trim()))) {
      var epoch = Number(ts);
      if (!isFinite(epoch) || epoch <= 0) return null;
      var ed = new Date(epoch < 1e12 ? epoch * 1000 : epoch);
      return (!isNaN(ed) && ed.getFullYear() >= 2000 &&
        ed.getFullYear() <= 2100) ? ed : null;
    }
    if (typeof ts !== 'string') return null;
    var s = ts.trim();
    var m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.\d{1,6})?)?\s*(Z|[+-]\d{2}(?::?\d{2})?)?)?$/
      .exec(s);
    if (!m) return null;
    var y = +m[1], mo = +m[2], dnum = +m[3];
    var hh = m[4] ? +m[4] : 0, mm = m[5] ? +m[5] : 0, ss = m[6] ? +m[6] : 0;
    if (y < 2000 || y > 2100 || mo < 1 || mo > 12 || dnum < 1 ||
        dnum > 31 || hh > 23 || mm > 59 || ss > 59) return null;
    var probe = new Date(Date.UTC(y, mo - 1, dnum));
    if (probe.getUTCFullYear() !== y || probe.getUTCMonth() !== mo - 1 ||
        probe.getUTCDate() !== dnum) return null;
    /* 102/5641: Zeitzonen-Suffix nur mit Uhrzeit – bei reinem
       Datum frass "-29" den Tag und jedes Datum war kaputt. */
    var iso = s.replace(' ', 'T');
    if (!m[4]) iso += 'T00:00:00Z';
    else {
      iso = iso.replace(/([+-]\d{2})$/, '$1:00');
      if (!m[7]) iso += 'Z';
    }
    var d = new Date(iso);
    return isNaN(d) ? null : d;
  }
  function timeLabel(ts) {
    var d = parseDate(ts);
    if (!d) return '';
    return d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  }
  function relativeLabel(ts) {
    var d = parseDate(ts);
    if (!d) return '';
    var mins = Math.floor((Date.now() - d.getTime()) / 60000);
    if (mins < -5) return dayLabel(ts); /* Zukunft ehrlich als Datum */
    if (mins < 1) return 'gerade eben';
    if (mins < 60) return 'vor ' + mins + ' Min.';
    var hours = Math.floor(mins / 60);
    if (hours < 24) return 'vor ' + hours + ' Std.';
    var days = Math.floor(hours / 24);
    if (days === 1) return 'gestern';
    if (days < 7) return 'vor ' + days + ' Tagen';
    return dayLabel(ts);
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


  /*153 KI12 (12011-12013,12019): Archiv/Stumm/Als-ungelesen
    ECHT lokal auf diesem Geraet (152-Kommentar behauptete
    Stumm/Archiv, Code fehlte komplett). Konto-gebunden
    (myId im Schluessel, fremdes Konto sieht nichts), nur
    Chat-Schluessel+Zeitstempel, nie Name/Text. Kein Server-
    Stand wird vorgetaeuscht: Archiv versteckt nur hier,
    Stumm = graue Zahl + nicht in Chats-Badge (Push/Ton
    gibt es nicht), Ungelesen-Markierung = Punkt hier,
    Server-Lesestand unveraendert. */
  function chatPrefKey153(kind, id) {
    var v = validId(id);
    if (v == null) return null;
    if (kind === 'group') return 'g:' + v;
    if (kind === 'single') return 's:' + v;
    if (kind === 'match') return 'm:' + v;
    return null;
  }
  function loadChatPrefs153() {
    if (state.myId == null) return {};
    try {
      var raw = localStorage.getItem(
        'flv153-chat-prefs-v1:' + String(state.myId));
      if (!raw) return {};
      var data = JSON.parse(raw);
      if (!data || typeof data !== 'object' || Array.isArray(data) ||
          !data.chats || typeof data.chats !== 'object' ||
          Array.isArray(data.chats)) return {};
      var now = Date.now(), out = {};
      Object.keys(data.chats).slice(0, 500).forEach(function (k) {
        /*155/13140: wie validId - g:0/Riesen-ID ist kein
          echter Chat-Schluessel. */
        if (!/^[gsm]:[1-9]\d{0,15}$/.test(k)) return;
        var v = data.chats[k];
        if (!v || typeof v !== 'object' || Array.isArray(v)) return;
        var e = {};
        ['a', 'u'].forEach(function (f) {
          if (typeof v[f] === 'number' && isFinite(v[f]) &&
              v[f] > 1577836800000 && v[f] < now + 86400000)
            e[f] = Math.floor(v[f]);
        });
        if (v.m === 'inf') e.m = 'inf';
        else if (typeof v.m === 'number' && isFinite(v.m) &&
            v.m > now && v.m < now + 366 * 86400000)
          e.m = Math.floor(v.m);
        if (Object.keys(e).length) out[k] = e;
      });
      return out;
    } catch (e) { return {}; }
  }
  function saveChatPrefs153(chats) {
    if (state.myId == null) return false;
    try {
      var keys = Object.keys(chats);
      if (!keys.length) {
        localStorage.removeItem(
          'flv153-chat-prefs-v1:' + String(state.myId));
        return true;
      }
      localStorage.setItem('flv153-chat-prefs-v1:' +
        String(state.myId), JSON.stringify({ v: 1, chats: chats }));
      return true;
    } catch (e) { return false; }
  }
  function chatPref153(key) {
    return (key && loadChatPrefs153()[key]) || {};
  }
  function prefFlags153(pref) {
    pref = pref || {};
    return { archived: !!pref.a, marked: !!pref.u,
      muted: pref.m === 'inf' ||
        (typeof pref.m === 'number' && pref.m > Date.now()),
      muteUntil: pref.m || null };
  }
  function setChatPref153(key, patch) {
    if (!key || state.myId == null) {
      toast('Das geht erst nach dem Anmelden.');
      return false;
    }
    var chats = loadChatPrefs153();
    var cur = Object.assign({}, chats[key] || {});
    Object.keys(patch).forEach(function (f) {
      if (patch[f] == null) delete cur[f];
      else cur[f] = patch[f];
    });
    if (Object.keys(cur).length) chats[key] = cur;
    else delete chats[key];
    /* Deckel 500: aelteste Eintraege raus, nie endlos wachsen. */
    var keys = Object.keys(chats);
    if (keys.length > 500) {
      keys.sort(function (x, y) {
        function ts(k) { var v = chats[k];
          return Math.max(v.a || 0, v.u || 0,
            /*155/13133: 'inf'-Stumm ist kein Alt-Eintrag (0
              verdraengte ihn am 500er-Deckel zuerst). */
            v.m === 'inf' ? Date.now()
              : typeof v.m === 'number' ? v.m : 0); }
        return ts(y) - ts(x);
      });
      var kept = {};
      keys.slice(0, 500).forEach(function (k) { kept[k] = chats[k]; });
      chats = kept;
    }
    if (!saveChatPrefs153(chats)) {
      toast('Konnte auf diesem Gerät nicht gespeichert werden.');
      return false;
    }
    return true;
  }
  function clearMarked153(key) {
    if (key && chatPref153(key).u)
      setChatPref153(key, { u: null });
  }
  /*155/13131: Chat endet echt (Block/Unmatch/Verlassen/
    Loeschen) = Archiv/Stumm/Markiert dieses Chats weg,
    sonst taucht er bei Neu-Folgen/Rejoin mysterioes
    archiviert/stumm wieder auf. Nur vorhandene Prefs
    anfassen (kein Toast/Schreiben ohne Eintrag). */
  function clearChatPref155(key) {
    if (key && Object.keys(chatPref153(key)).length)
      setChatPref153(key, { a: null, m: null, u: null });
  }
  function prefArchived155(kind, id) {
    return prefFlags153(
      chatPref153(chatPrefKey153(kind, id))).archived;
  }
  function muteUntilLabel153(pref) {
    if (!pref || !pref.m) return '';
    if (pref.m === 'inf') return 'immer';
    var until155 = new Date(pref.m);
    var opts155 = { day: '2-digit', month: '2-digit',
      hour: '2-digit', minute: '2-digit' };
    /*155/13133: Jahreswechsel nicht als gleiches Jahr lesen. */
    if (until155.getFullYear() !== new Date().getFullYear())
      opts155.year = 'numeric';
    return 'bis ' + until155.toLocaleString('de-DE', opts155);
  }
  /*153: Archiv/Stumm/Ungelesen-Aktionen fuer Listen- und
    Chat-Menue (ein Weg). ctx: {key,name,reportKind,userId,
    roomId,isCreator}. Melden/Blockieren laufen ueber die
    echten Server-Pfade (openReport/blockPerson). */
  function appendPrefActions153(list, ctx) {
    var pref = chatPref153(ctx.key), fl = prefFlags153(pref);
    function done(msg, badgeRelevant155) {
      /*155/13134: waehrend Suche ist die Gruppenliste nur
        eine Teilmenge - alte exakte Badge waere nach
        Archiv/Stumm falsch, ehrlich '?' bis Suche weg. */
      if (badgeRelevant155 &&
          normalizeSearchQuery(state.query))
        state.roomsBadgeSum = null;
      closeSheets(); renderRooms(); toast(msg);
    }
    list.appendChild(actionButton(
      fl.archived ? '📦 Aus dem Archiv holen' : '📦 Archivieren',
      'Nur auf diesem Gerät. Filter „Archiv“ zeigt ihn, Suche ' +
      'findet ihn unter den geladenen Chats. Neue Nachrichten ' +
      'holen ihn nicht zurück.',
      false, function () {
        if (setChatPref153(ctx.key,
            { a: fl.archived ? null : Date.now() }))
          done(fl.archived ? '„' + ctx.name + '“ ist wieder in den Chats.'
            : '„' + ctx.name + '“ archiviert (nur dieses Gerät).', true);
      }));
    if (fl.muted) {
      list.appendChild(actionButton('🔔 Stumm aufheben',
        'Stumm ' + muteUntilLabel153(pref) +
        ' (nur dieses Gerät).', false, function () {
          if (setChatPref153(ctx.key, { m: null }))
            done('„' + ctx.name + '“ ist nicht mehr stumm.', true);
        }));
    } else {
      [['🔇 Stumm für 8 Stunden', 8 * 3600000],
       ['🔇 Stumm für 1 Woche', 7 * 86400000],
       ['🔇 Stumm immer', 'inf']].forEach(function (opt, i) {
        list.appendChild(actionButton(opt[0],
          i ? null : 'Nur auf diesem Gerät: 🔇, graue Zahl, ' +
            'zählt nicht in die Chats-Badge. Push/Ton gibt ' +
            'es in Flivanto noch nicht.',
          false, function () {
            if (setChatPref153(ctx.key, { m: opt[1] === 'inf'
                ? 'inf' : Date.now() + opt[1] }))
              done('„' + ctx.name + '“ stumm (nur dieses Gerät).', true);
          }));
      });
    }
    list.appendChild(actionButton(
      fl.marked ? '● Ungelesen-Markierung entfernen'
        : '● Als ungelesen markieren',
      'Nur auf diesem Gerät (grüner Punkt). Server-Lesestand ' +
      'bleibt, Öffnen entfernt die Markierung.',
      false, function () {
        if (setChatPref153(ctx.key,
            { u: fl.marked ? null : Date.now() }))
          done(fl.marked ? 'Markierung entfernt.'
            : '„' + ctx.name + '“ als ungelesen markiert.');
      }));
  }
  function openChatListMenu153(ctx) {
    if (!ctx || !ctx.key) return;
    var list = $('flvc-action-list');
    list.replaceChildren();
    $('flvc-action-title').textContent = ctx.name;
    appendPrefActions153(list, ctx);
    if (ctx.reportKind === 'room' && !ctx.isCreator) {
      list.appendChild(actionButton('🚩 Raum melden',
        'An Moderation/Admin.', false, function () {
          openReport({ kind: 'room', userId: null,
            name: ctx.name, roomId: ctx.roomId, messageId: null });
        }));
    } else if (ctx.reportKind === 'friend' ||
        ctx.reportKind === 'match') {
      list.appendChild(actionButton('🚩 Melden',
        'An Moderation/Admin.', false, function () {
          openReport({ kind: ctx.reportKind,
            userId: ctx.userId, name: ctx.name });
        }));
      list.appendChild(actionButton('⛔ Blockieren',
        ctx.reportKind === 'match'
          ? 'Beendet das Match und entfernt Folgen in beide Richtungen.'
          : 'Beendet Folgen und diesen Freunde-Chat.',
        true, function () {
          closeSheets();
          confirmAction('Person blockieren?',
            '„' + ctx.name + '“ wird blockiert' +
            (ctx.reportKind === 'match'
              ? ' und das Match beendet.' : '.'),
            'Ja, blockieren', function () {
              return blockPerson({ kind: ctx.reportKind,
                userId: ctx.userId, name: ctx.name })
                .then(function () {
                  /*153: nur bei echtem Block-Stand raeumen
                    (Busy-Fruehreturn loescht nichts). */
                  if (blockedIdSet()[String(ctx.userId)]) {
                    setChatPref153(ctx.key,
                      { a: null, m: null, u: null });
                    renderRooms();
                  }
                });
            });
        }));
    }
    openSheet('action');
  }
  /*153: 🔇/📦 + Ungelesen-Pille (stumm/archiviert grau,
     markiert ohne Zahl = Punkt, Server-Zahl bleibt echt). */
  function prefSide153(side, pref, unread) {
    var fl = prefFlags153(pref);
    if (fl.muted || fl.archived) {
      var icons = el('span', 'flvc-pref153-icons',
        (fl.archived ? '📦' : '') + (fl.muted ? '🔇' : ''));
      icons.setAttribute('aria-hidden', 'true');
      side.appendChild(icons);
    }
    if (unread) side.appendChild(el('span',
      'flvc-unread-dot' + (fl.muted || fl.archived
        ? ' muted153' : ''),
      unread > 99 ? '99+' : String(unread)));
    else if (fl.marked) side.appendChild(el('span',
      'flvc-unread-dot marked153', '●'));
    return fl;
  }
  function prefAria153(pref) {
    var fl = prefFlags153(pref), out = '';
    if (fl.archived) out += ', archiviert';
    if (fl.muted) out += ', stumm ' + muteUntilLabel153(pref);
    if (fl.marked) out += ', als ungelesen markiert';
    return out;
  }
  function wrapRowMenu153(row, ctx) {
    var wrap = el('div', 'flvc-wa-wrap153');
    wrap.appendChild(row);
    var b = el('button', 'flvc-row-menu153', '⋯');
    b.type = 'button';
    b.setAttribute('aria-label', 'Optionen für ' + ctx.name +
      ': Archiv, Stumm, Ungelesen, Melden, Blockieren');
    b.setAttribute('aria-haspopup', 'dialog');
    b.addEventListener('click', function (ev) {
      ev.stopPropagation(); openChatListMenu153(ctx);
    });
    wrap.appendChild(b);
    return wrap;
  }

  /* ================= Raumliste ================= */
  /* Snapshot 32: Filter-Chips + klare Reihenfolge (Ungelesen/Einladung
     zuerst, dann eigene Räume, dann Rest alphabetisch). Gefiltert wird
     nur die bereits geladene echte Liste, Suche bleibt serverseitig. */
  /* 114/6843: WhatsApp-Filter ueber der einen Chatliste. */
  var ROOM_FILTERS = [
    ['all', 'Alle'], ['single', 'Einzel'], ['groups', 'Gruppen'],
    ['matches', 'Matches'], ['unread', 'Ungelesen'],
    ['invites', 'Eingeladen'], ['archived', 'Archiv'] /*153*/
  ];
  function roomMatchesFilter(room, filter) {
    if (filter === 'single' || filter === 'matches') return false;
    if (filter === 'groups') return true;
    if (filter === 'unread') {
      var u = count(room.unread_count);
      return !!room.joined && u != null && u > 0;
    }
    if (filter === 'invites') return !!(room.my_invite && !room.joined);
    if (filter === 'archived') return !!room.joined; /*153*/
    return true;
  }
  function renderFilters() {
    if (!els.filters) return;
    /* 143/9727: Chips wiederverwenden statt bei jedem
       Auto-Live-/Minuten-Render neu zu bauen - sonst gingen
       Fokus und ein laufender Tipp auf dem Chip verloren
       (Flackern). Nur Klasse/aria am Bestand nachziehen. */
    var chips = els.filters.children;
    if (chips.length !== ROOM_FILTERS.length) {
      els.filters.replaceChildren();
      ROOM_FILTERS.forEach(function (f) {
        /* 138/9228: nur Wort, keine (N+)-Klammern wie WhatsApp. */
        var b = el('button', 'flvc-filter', f[1]);
        b.type = 'button';
        b.dataset.filter = f[0];
        b.addEventListener('click', function () {
          state.filter = f[0]; renderRooms();
        });
        els.filters.appendChild(b);
      });
      chips = els.filters.children;
    }
    ROOM_FILTERS.forEach(function (f, i) {
      var b = chips[i]; if (!b) return;
      var on = state.filter === f[0];
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    syncTopPanelActive(); /* 125/7902 Punkt am Pfeil */
  }
  /* Snapshot 55: Raum-Badge bleibt auch waehrend einer Suche ehrlich:
     letzter ungefilterter Stand wird gemerkt und bei Gelesen/Einladung
     angepasst statt veraltet stehen zu bleiben. */
  function adjustRoomsBadge(delta) {
    if (state.roomsBadgeSum == null || !delta) return;
    state.roomsBadgeSum = Math.max(0, state.roomsBadgeSum + delta);
  }
  /* 114/6841-6842: EINE Chatliste wie WhatsApp: Gruppen
     (Raeume), Einzel-Chats (Freunde-Voice-Threads) und Matches
     (Postfach) gemischt, neueste Nachricht oben. Einladungen
     zuerst (Aktion noetig), Gruppen ohne Beitritt darunter als
     Entdecken. Nur echte Backend-Felder: Gruppen liefern
     last_message_at/unread_count (kein Absender/keine Dauer),
     Freunde-Threads last_at/unread_count (kein Absender),
     Matches last_kind/last_at/unread. Nichts erfunden. */
  function waTime(ts) {
    var d = parseDate(ts); if (!d) return '';
    var today = new Date(); today.setHours(0,0,0,0);
    var that = new Date(d); that.setHours(0,0,0,0);
    var diff = Math.round((today - that) / 86400000);
    if (diff <= 0) return timeLabel(ts); /*145 Zukunft=Uhrzeit*/
    if (diff === 1) return 'Gestern';
    if (diff > 1 && diff < 7)
      return d.toLocaleDateString('de-DE', { weekday: 'short' });
    return d.toLocaleDateString('de-DE',
      { day: '2-digit', month: '2-digit', year: '2-digit' });
  }
  /* 120/7402: Suche wie gewohnt auch ohne Umlaute/Akzente
     ("jose" findet "José", "mueller" findet "Müller"). */
  function foldSearchText(v) {
    /* 123/7702: NFKC zuerst - Fullwidth/Ligaturen (ﬀ)
       finden sich sonst nie per normaler Schreibweise. */
    var folded = str(v).normalize('NFKC').toLowerCase()
      .replace(/ß/g, 'ss').replace(/æ/g, 'ae').replace(/œ/g, 'oe')
      .replace(/ø/g, 'o').replace(/ł/g, 'l').replace(/đ/g, 'd')
      .replace(/ð/g, 'd').replace(/þ/g, 'th').replace(/ħ/g, 'h')
      .replace(/ŋ/g, 'n').replace(/ı/g, 'i') /* 120/7402 */
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    /* 122/7602: bis stabil falten - "aee" wurde "ae", erst
       ein zweites Falten "a" (Suche/Name uneinheitlich). */
    var prevFold;
    do { prevFold = folded;
      folded = folded.replace(/ae/g, 'a').replace(/oe/g, 'o')
        .replace(/ue/g, 'u');
    } while (folded !== prevFold);
    return folded;
  }
  /* 123/7702: Lokale Suche wortweise - "Mueller Max"
     findet "Max Müller" (Reihenfolge egal). Nur lokal;
     Gruppen-Server-Suche bleibt unveraendert. */
  function foldQueryMatch(haystacks, foldedQuery) {
    if (!foldedQuery) return true;
    var hay = haystacks.map(foldSearchText).join(' ');
    return foldedQuery.split(' ').every(function (tok) {
      return !tok || hay.indexOf(tok) !== -1;
    });
  }
  function waQueryMatch(user, extra) {
    var q = foldSearchText(normalizeSearchQuery(state.query));
    if (!q) return true;
    /* 126: Suche findet auch Textinhalte (Vorschau). */
    return foldQueryMatch([nameOf(user),
      usernameLabel(user && user.username), extra], q);
  }
  /* 120/7402: Gruppen standen bis zur Server-Antwort ungefiltert
     in der Liste, waehrend Einzel/Matches schon gefiltert waren.
     Lokal sofort wie der Server (Name/Beschreibung/Ersteller)
     filtern - aber nur solange die geladene Liste noch zur alten
     Suche gehoert; die Server-Antwort zur aktuellen Suche gilt
     unveraendert (sie kennt z. B. den Ersteller-Usernamen). */
  function waRoomQueryMatch(room) {
    var rawQ = normalizeSearchQuery(state.query);
    if (!rawQ) return true;
    if (state.roomsQueryLoaded === rawQ) return true;
    var q = foldSearchText(rawQ);
    var creator = room.creator || {};
    /* 124/7802: wortweise wie Einzel/Match - "Mueller Max"
       findet die Gruppe "Max Müller" lokal sofort. */
    return foldQueryMatch([room.name, room.description,
      room.owner_name, creator.display_name, creator.username,
      room.preview_text,
      /* 133/8715: Gruppen-Entwurf wie Einzel/Match findbar,
         nur wo er auch angezeigt wird (Gate offen). */
      roomVoiceGateOpen(room) ? draftPreview('room', room.id) : ''],
      q); /* 126 Suche findet Textchats */
  }
  /* 118/7241: Zukunfts-Zeit (Uhr/Server) klemmt auf jetzt,
     sonst klebt ein Chat fuer immer oben; Gleichstand stabil
     per Name+ID, damit Auto-Live Zeilen nie vertauscht. */
  function waTs(v) { var d = parseDate(v);
    return d ? Math.min(d.getTime(), Date.now()) : 0; }
  function waEntryKey(e) {
    return e.kind === 'group'
      ? 'g:' + String(e.room && e.room.id) + ':' +
        cleanDisplayText(e.room && e.room.name, 80).toLowerCase()
      : e.kind === 'single'
      ? 's:' + String(e.thread && e.thread.user && e.thread.user.id)
      : 'm:' + String(e.conv && e.conv.match_id);
  }
  function waEntries(filter) {
    var out = [];
    var blockedWa = blockedIdSet(); /* 119/7301 */
    /*153: Archiv nur im Archiv-Filter oder bei Suche sichtbar
      (wie WhatsApp), Markiert zaehlt im Ungelesen-Filter,
      Blockierte bleiben immer draussen. */
    var prefs153 = loadChatPrefs153();
    var searching153 = !!normalizeSearchQuery(state.query);
    function prefOf(kind, id) {
      var k = chatPrefKey153(kind, id);
      return (k && prefs153[k]) || {};
    }
    function prefGate(pref) {
      var fl = prefFlags153(pref);
      if (filter === 'archived') return fl.archived;
      if (fl.archived && !searching153 &&
          filter !== 'invites') return false;
      return true;
    }
    if (filter === 'all' || filter === 'groups' ||
        filter === 'unread' || filter === 'invites' ||
        filter === 'archived') {
      state.rooms.forEach(function (r) {
        if (!roomMatchesFilter(r, filter === 'all' ? 'all' : filter))
          return;
        if (!waRoomQueryMatch(r)) return; /* 120/7402 */
        var pref = r.joined ? prefOf('group', r.id) : {};
        if (!prefGate(pref)) return;
        var u = r.joined ? (count(r.unread_count) || 0) : 0;
        if (filter === 'unread' && !u && !pref.u) return;
        out.push({ kind: 'group', room: r, unread: u, pref: pref,
          invite: !!(r.my_invite && !r.joined),
          discover: !r.joined && !(r.my_invite && !r.joined),
          ts: waTs(r.last_message_at || r.created_at) });
      });
    }
    if (filter === 'all' || filter === 'single' ||
        filter === 'unread' || filter === 'archived') {
      (state.friendThreads || []).forEach(function (t) {
        if (!t || !t.user || blockedWa[String(t.user.id)] ||
            !waQueryMatch(t.user, (t.preview_text || '') + ' ' +
              draftPreview('friend', t.user.id))) return; /* 126+132 Entwurf-Suche */
        var pref = prefOf('single', t.user.id);
        if (!prefGate(pref)) return;
        var u = count(t.unread_count) || 0;
        if (filter === 'unread' && !u && !pref.u) return;
        out.push({ kind: 'single', thread: t, unread: u,
          pref: pref, ts: waTs(t.last_at) });
      });
    }
    if ((filter === 'all' || filter === 'matches' ||
        filter === 'unread' || filter === 'archived') &&
        state.inboxLoaded && Array.isArray(state.inbox)) {
      state.inbox.forEach(function (c) {
        /* 114/6849: Bot-Match nie in der Chatliste/Dating. */
        if (!c || !c.user ||
            (isTestBot(c.user) && !datingTestMatchVisible(c, c.user)) || /* 133 */
            blockedWa[String(c.user.id)] ||
            !waQueryMatch(c.user, (c.preview_text || c.last_body || '') +
              ' ' + draftPreview('match', c.match_id))) return; /* 126+132 */
        var pref = prefOf('match', c.match_id);
        if (!prefGate(pref)) return;
        var u = count(c.unread) || 0;
        if (filter === 'unread' && !u && !pref.u) return;
        out.push({ kind: 'match', conv: c, unread: u,
          pref: pref, ts: waTs(c.last_at || c.matched_at) });
      });
    }
    function rank(e) {
      if (e.invite) return 0;
      /*153: Archivierte Suchtreffer unter den normalen. */
      if (prefFlags153(e.pref).archived && filter !== 'archived')
        return 3;
      return e.discover ? 2 : 1;
    }
    out.sort(function (a, b) {
      return rank(a) - rank(b) || b.ts - a.ts ||
        (b.unread - a.unread) ||
        (waEntryKey(a) < waEntryKey(b) ? -1
          : waEntryKey(a) > waEntryKey(b) ? 1 : 0);
    });
    return out;
  }
  /* 130/8407: geparkter Entwurf steht wie bei WhatsApp in
     der Liste (sonst vergisst man ihn); eigener Text, keine
     Server-Vorschau wird dafuer erfunden. */
  function draftPreview(kind, id) {
    if (id == null || !state.textDrafts) return '';
    var d = state.textDrafts[kind + ':' + String(id)];
    return d && String(d).trim()
      ? '✏️ Entwurf: ' + cleanDisplayText(d, 90) : '';
  }
  function waFriendRow(t) {
    var unread = count(t.unread_count) || 0;
    var row = el('button', 'flvc-inbox-row flvc-wa-row');
    row.type = 'button';
    row.appendChild(avatar(t.user));
    var main = el('div', 'flvc-inbox-main');
    /* nameOf haengt bei Bots immer \u{1F916} Test-Bot an (6849). */
    main.appendChild(el('div', 'flvc-inbox-name', nameOf(t.user)));
    /* 126 TEXT: Vorschau Text oder 🎙️ Sprachnachricht. */
    var friendDraft = draftPreview('friend', t.user && t.user.id);
    main.appendChild(el('div',
      /* 133/8715: Entwurf UND Ungelesen gleichzeitig. */
      'flvc-inbox-preview' + (friendDraft ? ' draft' : '') +
        (unread ? ' unread' : ''),
      friendDraft || cleanDisplayText(t.preview_text, 90) ||
        (t.last_at ? '🎙️ Sprachnachricht' : ''))); /* 138 ehrlich */
    row.appendChild(main);
    var side = el('div', 'flvc-inbox-side');
    var pref153 = chatPref153(chatPrefKey153('single', t.user.id));
    side.appendChild(el('div',
      'flvc-wa-time' + (unread ? ' unread' : ''), waTime(t.last_at)));
    prefSide153(side, pref153, unread); /*153*/
    row.appendChild(side);
    row.setAttribute('aria-label', 'Einzel-Chat mit ' +
      nameOf(t.user) + (unread ? ', ' + unread + ' ungelesen' : '') +
      prefAria153(pref153) + /*153*/
      (friendDraft ? ', Entwurf vorhanden' : '')); /* 132 */
    row.addEventListener('click', function () {
      openFriendVoice(t.user, { serverThread: true,
        mutual: !!t.mutualConfirmed, returnTab: 'rooms' });
    });
    return wrapRowMenu153(row, { /*153*/
      key: chatPrefKey153('single', t.user.id),
      name: nameOf(t.user), reportKind: 'friend',
      userId: t.user.id });
  }
  function renderRooms() {
    var sig = liveSigOf([liveMinute(), state.filter,
      state.query, state.roomsLoaded, state.roomsError,
      state.roomsHasMore, state.roomsBadgeUnknown, state.roomsBadgeSum,
      state.rooms, blockedIdSet(), state.myId,
      state.friendThreads, state.friendThreadsError,
      state.inbox, state.inboxLoaded,
      /* 119/7301: Badge-Summen + Admin-/Moderations-Knoepfe
         haengen an diesen Werten – ohne sie blieb die Liste
         bei nur geaenderter Badge/Recht bis zur naechsten
         Minute stehen (Sig-Skip). */
      state.canModerateGlobal, state.isAdminGlobal,
      state.friendUnread, state.inboxUnread,
      state.roomsBadgePlus, state.friendBadgePlus,
      state.inboxBadgePlus, state.inboxBadgeUnknown, /*146*/
      state.canSeeDatingTestProfiles, /* 133 */
      loadChatPrefs153(), /*153 Archiv/Stumm/Markiert*/
      state.textDrafts]); /* 130/8407 Entwurf-Vorschau */
    if (liveRenderSkip('rooms', els.rooms, sig)) return;
    preserveListUi(els.listView, renderRoomsNow);
    liveRenderDone('rooms', els.rooms, sig);
  }
  function renderRoomsNow() {
    els.rooms.replaceChildren();
    renderFilters();
    var entries = waEntries(state.filter); /* 114/6841 */
    var rooms = entries.filter(function (e) {
      return e.kind === 'group';
    }).map(function (e) { return e.room; });
    /* 138/9221: kein "N Chats" neben "Chats" (Filter/Liste zeigen es). */
    /* Echte Badge: ungelesene Nachrichten + offene Einladungen.
       Nicht aus Suchergebnissen rechnen (gefilterte Teilmenge). */
    if ((state.roomsBadgeUnknown || state.friendThreadsError ||
        state.inboxBadgeUnknown) && !state.roomsError) {
      /*146: Einzel-/Match-Teil unbekannt (Ladefehler) =
        Summe unbekannt, nie falsch exakt aus Resten.*/
      /* Snapshot 61: Lesestand-Race – Summe ist unbekannt, kein
         falsch exakter Stand aus der alten Raumliste. */
      badgeUnknown('rooms');
    } else if (!normalizeSearchQuery(state.query) &&
        !state.roomsError) { /*155/13135 '@' ist keine Suche*/
      var badgeSum = state.rooms.reduce(function (sum, r) {
        var u = count(r.unread_count);
        return sum + (r.joined && u != null && u > 0 ? u : 0) +
          (r.my_invite && !r.joined ? 1 : 0);
      }, 0) + (count(state.friendUnread) || 0) +
        (state.inboxLoaded ? (count(state.inboxUnread) || 0) : 0);
      /*153: Stumm/Archiviert (dieses Geraet) zaehlt nicht in
        die Chats-Badge. Abgezogen wird nur Bekanntes aus den
        geladenen Listen; ist eine Quelle gekappt, bleibt das
        '+' unten ehrlich stehen. Markiert addiert nichts. */
      var prefsBadge153 = loadChatPrefs153();
      function badgeOff153(kind, id, u) {
        var k = chatPrefKey153(kind, id);
        var fl = prefFlags153(k && prefsBadge153[k]);
        return (fl.muted || fl.archived) && u > 0 ? u : 0;
      }
      badgeSum -= state.rooms.reduce(function (sum, r) {
        return sum + (r.joined
          ? badgeOff153('group', r.id, count(r.unread_count) || 0)
          : 0);
      }, 0);
      badgeSum -= (state.friendThreads || []).reduce(
        function (sum, t) {
          return sum + (t && t.user
            ? badgeOff153('single', t.user.id,
                count(t.unread_count) || 0) : 0);
        }, 0);
      if (state.inboxLoaded && Array.isArray(state.inbox))
        badgeSum -= state.inbox.reduce(function (sum, c) {
          return sum + (c
            ? badgeOff153('match', c.match_id,
                count(c.unread) || 0) : 0);
        }, 0);
      badgeSum = Math.max(0, badgeSum);
      /* 114/6842: Chats-Badge zaehlt alle Chatarten. */
      state.roomsBadgeSum = badgeSum;
      /*146: '+' auch wenn Einzel-/Match-Quelle gekappt ist
        (weitere Ungelesene moeglich), nicht nur Gruppen.*/
      state.roomsBadgePlus = !!state.roomsHasMore ||
        !!state.friendBadgePlus ||
        !!(state.inboxLoaded && state.inboxBadgePlus);
      /* Weitere Seiten sind nicht mitgezaehlt: '+' statt falscher
         exakter Zahl (auch bei 0 auf der ersten Seite). */
      setTabBadge('rooms', state.roomsBadgePlus ? badgeSum + '+' : badgeSum);
    } else if (state.roomsBadgeSum != null && !state.roomsError) {
      setTabBadge('rooms', state.roomsBadgePlus
        ? state.roomsBadgeSum + '+' : state.roomsBadgeSum);
    } else if (!state.roomsError && state.roomsLoaded) {
      /* Snapshot 57: Nur Suchergebnisse geladen (z. B. erster
         ungefilterter Ladeversuch war fehlgeschlagen) – kein
         erfundener/veralteter Zähler, ehrlich '?'. */
      badgeUnknown('rooms');
    }

    function appendLoadMore() {
      /* 100/5441: Auch leere gemappte Seite (alle Zeilen kaputt/
         gefiltert) mit has_more braucht Mehr – sonst falsches
         Leer statt echter naechster Seite. */
      if (!state.roomsHasMore) return;
      var more = el('button', 'flvc-btn ghost flvc-load-more',
        'Mehr laden');
      more.type = 'button';
      more.addEventListener('click', function () { loadRooms(more, true); });
      els.rooms.appendChild(more);
    }
    if (!state.roomsLoaded && !entries.length) {
      els.rooms.appendChild(loadingBox('Chats laden …', /*142 Retry statt totem Spinner*/
        function () { loadRooms(); }));
      return;
    }
    if (!entries.length) {
      var empty = el('div', 'flvc-empty');
      /*155/13135/13138: '@'/Leerzeichen ist keine Suche;
        Archivierte machen 'Noch keine Chats'/'Alles
        gelesen' sonst falsch. */
      var qNorm155 = normalizeSearchQuery(state.query);
      var archivedAll155 = qNorm155 ? [] : waEntries('archived');
      var archivedUnread155 = archivedAll155.filter(
        function (e) {
          return e.unread > 0 || (e.pref && e.pref.u);
        });
      empty.appendChild(el('span', 'big',
        qNorm155 ? '🔎' : '💬'));
      /*145: Filter leer, weitere Gruppen-Seiten offen = ehrlich.*/
      var emptyMore145 = !qNorm155 && state.roomsHasMore &&
        ['all', 'groups', 'unread', 'invites', 'archived'].indexOf(state.filter) !== -1; /*153*/
      empty.appendChild(el('div', null, emptyMore145
        ? 'Hier noch nichts geladen. Weitere Gruppen können folgen.'
        : qNorm155
        ? 'Kein Treffer.'
        : state.filter === 'single'
          ? 'Noch keine Einzel-Chats.'
          : state.filter === 'matches'
            ? 'Noch keine Matches.'
            : state.filter === 'unread'
              ? (archivedUnread155.length
                  ? 'Hier keine ungelesenen Chats. Archivierte mit Ungelesen stehen im Archiv.'
                  : 'Alles gelesen. 🎉')
              : state.filter === 'invites'
              ? 'Keine offenen Einladungen.'
              : state.filter === 'archived'
              ? 'Nichts archiviert. Archivieren geht über ⋯ an einem Chat (nur dieses Gerät).'
              : state.filter === 'groups'
              ? 'Noch keine Gruppen. Oben: +'
              : archivedAll155.length
              ? 'Keine Chats hier. Archivierte stehen im Archiv.'
              : 'Noch keine Chats.')); /* 134/8828 kurz */
      /*155/13135: Suche sieht nur Geladenes (Einzel/Match
        lokal, Gruppen seitenweise) - Kappung ehrlich. */
      if (qNorm155 && (state.roomsHasMore ||
          state.friendBadgePlus || state.inboxRawCapped))
        empty.appendChild(el('p', 'flvc-note',
          'Gesucht wird in den geladenen Chats. Weitere Treffer können in älteren Chats stehen.'));
      /* 122/7601: Leer wegen Suche - Knopf muss die Suche
         loeschen, sonst blieb die Liste trotz "Alle Chats
         zeigen"/Gruppe-erstellen leer (Query blieb stehen). */
      var searching = !!qNorm155; /*155/13135*/
      /* 127/8102: Gruppe erstellen NUR ueber das kleine + oben,
         kein zweiter grosser Erstellen-Knopf im Leerstand. */
      if (searching || (state.filter !== 'all' &&
          state.filter !== 'groups')) {
        var b = el('button', 'flvc-btn primary',
          searching ? 'Suche löschen' : 'Alle zeigen');
        b.type = 'button';
        b.addEventListener('click', function () {
          if (searching) {
            clearTimeout(searchTimer); /* 122/7609 */
            els.search.value = ''; state.query = '';
            syncSearchClear(); renderRooms(); loadRooms();
            setTopPanelOpen(true); /* 125/7902 Fokus nie versteckt */
            els.search.focus();
          } else { state.filter = 'all'; renderRooms(); }
        });
        empty.appendChild(b);
      }
      if (!searching && archivedAll155.length &&
          (state.filter === 'all' ||
           (state.filter === 'unread' &&
            archivedUnread155.length))) {
        var archBtn155 = el('button', 'flvc-btn primary',
          '📦 Archiv zeigen');
        archBtn155.type = 'button';
        archBtn155.addEventListener('click', function () {
          state.filter = 'archived'; renderRooms();
        });
        empty.appendChild(archBtn155);
      }
      els.rooms.appendChild(empty);
      /* 123/7701: Einzel-Chat-Fehler auch bei leerer Liste
         ehrlich zeigen - "Noch keine Chats" allein war
         falsch, wenn nur die Freunde-Threads fehlten. */
      if (state.friendThreadsError &&
          (state.filter === 'all' || state.filter === 'single' ||
           state.filter === 'archived' || state.filter === 'unread')) {
        els.rooms.appendChild(el('p', 'flvc-note',
          'Einzel-Chats nicht geladen: ' +
          safeUserMessage(state.friendThreadsError)));
      }
      appendLoadMore();
      return;
    }

    var blockedCreators = blockedIdSet();
    var cardByRoom = Object.create(null); /* 114/6841 */
    rooms.forEach(function (room) {
      var card = el('article', 'flvc-room');
      /* Erstes Zeichen graphem-sicher (Emoji-Raumname nicht zerreißen). */
      var ava = el('div', 'flvc-room-ava',
        (Array.from(cleanDisplayText(room.name, 80))[0] || '#').toUpperCase()); /* 2358 */
      ava.setAttribute('aria-hidden', 'true');
      card.appendChild(ava);

      var main = el('div', 'flvc-room-main');
      var title = el('h2', 'flvc-room-name');
      var roomNameTxt145 = el('span', 'flvc-room-name-txt',
        cleanDisplayText(room.name, 80) || 'Chatraum');
      roomNameTxt145.title = roomNameTxt145.textContent; /*145*/
      title.appendChild(roomNameTxt145); /* 118/7241 */
      if (room.is_creator) title.appendChild(el('span', 'flvc-badge own', 'Dein Raum'));
      if (room.is_private) title.appendChild(el('span', 'flvc-badge', '🔒 Privat'));
      var maxMembers = count(room.max_members);
      var memberCount = count(room.member_count);
      var roomFull = maxMembers != null && maxMembers > 0 && memberCount != null &&
        memberCount >= maxMembers && !room.joined;
      if (roomFull) title.appendChild(el('span', 'flvc-badge full', 'Voll'));
      /* 138/9226 Einladung steht in Vorschau+Knoepfen, kein Badge doppelt. */
      /* 115/6941: Ungelesen nur als gruene Pille rechts. */
      main.appendChild(title);
      /* 114/6842: Voice-Vorschau wie WhatsApp. Backend liefert
         fuer Gruppen keinen letzten Absender/keine Dauer –
         ehrlich nur Art + Zeit, nichts erfunden. */
      var waPreview = room.joined
        ? (cleanDisplayText(room.preview_text, 90) ||
            (room.last_message_at ? '🎙️ Sprachnachricht' : ''))
        : room.room_banned && !isTrue(room.can_send_voice)
          ? '⛔ Gesperrt' /* 138/9226 statt totem Knopf */
        : room.my_invite ? '✉️ Du bist eingeladen'
        : room.my_join_request ? '⏳ Anfrage läuft'
        : ''; /* 138/9226 Entdecken-Kopf sagt schon Gruppe */
      /* 132: Entwurf auch Creator/Admin/Haupt-Admin ohne joined
         (Text-Gate offen), nicht nur Mitgliedern zeigen. */
      var roomDraft = roomVoiceGateOpen(room)
        ? draftPreview('room', room.id) : '';
      main.appendChild(el('p', 'flvc-room-preview' +
        (roomDraft ? ' draft' : '') +
        ((count(room.unread_count) || 0) > 0 && room.joined
          ? ' unread' : ''), roomDraft || waPreview)); /* 133 */
      /* 125/7903: Beschreibung nicht in der kompakten Liste
         (steht im geoeffneten Chat oben als Meta) - sonst
         war jede Entdecken-Zeile 4-5 Zeilen hoch. */
      var meta = el('p', 'flvc-room-meta');
      var parts = [];
      if (memberCount != null) {
        parts.push(maxMembers != null && maxMembers > 0
          ? memberCount + '/' + maxMembers + ' Teilnehmer'
          : (memberCount === 1 ? '1 Teilnehmer' : memberCount + ' Teilnehmer'));
      }
      /* Ersteller mit Profilbild/Initialen statt nur Name (falls
         die API creator.avatar_url liefert; sonst ehrlich Initialen). */
      /* 102/5641: Kaputtes Datum nie als "zuletzt aktiv " leer. */
      if (room.last_message_at && relativeLabel(room.last_message_at)) {
        parts.push('aktiv ' + relativeLabel(room.last_message_at));
      }
      meta.textContent = parts.join(' · ');
      var creator = room.creator || (str(room.owner_name).trim()
        ? { id: room.owner_id, display_name: room.owner_name,
            is_test_bot: (isBotFlagValue(room.owner_is_test_bot) ||
              isBotFlagValue(room.creator_is_test_bot)) } : null); /* 111/6544 */
      var creatorId = validId(creator && creator.id != null ? creator.id : room.owner_id);
      /* Snapshot 58: Block gilt auch in der Raumliste – Ersteller-
         Chip (Bild/Name/Profil) einer blockierten Person nicht
         zeigen, Beitritt/Einladung/Anfrage lehnt der Server ohnehin
         ab. Mitgliedern bleibt Öffnen (Nachrichten der Person sind
         serverseitig ausgeblendet), Moderation bleibt möglich. */
      /* 3457: Bei Ersteller-ID-Konflikt zählt jeder Kandidat für
         den Block-Check, aber keiner für Chip/„Dein Raum“. */
      var creatorBlocked = !!((creatorId != null &&
        blockedCreators[String(creatorId)] &&
        !(state.myId != null && String(creatorId) === String(state.myId))) ||
        (Array.isArray(room.creator_blocked_ids) &&
          room.creator_blocked_ids.some(function (cid) {
            return blockedCreators[String(cid)] &&
              !(state.myId != null && String(cid) === String(state.myId));
          })));
      if (creatorBlocked) {
        if (parts.length) meta.appendChild(document.createTextNode(' · '));
        meta.appendChild(el('span', 'pending', '⛔ Ersteller blockiert'));
      } else if (!room.joined && creator && nameOf(creator) !== 'Unbekannt') {
        if (parts.length) meta.appendChild(document.createTextNode(' · von '));
        else meta.appendChild(document.createTextNode('von '));
        var chip = el('span', 'flvc-creator-chip');
        chip.appendChild(avatar(creator, true));
        chip.appendChild(nameButton(creator, nameOf(creator)));
        meta.appendChild(chip);
      }
      if (room.joined) {
        if (meta.childNodes.length) meta.appendChild(document.createTextNode(' · '));
        meta.appendChild(el('span', 'joined', 'Du bist dabei'));
      } /*134: Anfrage steht schon in Vorschau*/
      /* 125/7903: Meta (Teilnehmer/Ersteller) nur bei nicht
         beigetretenen Gruppen bzw. blockiertem Ersteller;
         beigetreten = Name+Vorschau wie WhatsApp. */
      if (meta.childNodes.length && (!room.joined || creatorBlocked))
        main.appendChild(meta);
      card.appendChild(main);

      var actions = el('div', 'flvc-room-actions');
      function roomBtn(label, cls, fn) {
        var b = el('button', 'flvc-btn sm ' + cls, label);
        b.type = 'button';
        b.addEventListener('click', function () { fn(b); });
        actions.appendChild(b);
        return b;
      }
      if (room.room_banned && !isTrue(room.can_send_voice)) {
        /* 3756 Bann echt, kein Öffnen; 138/9226 Sperre steht
           in der Vorschau, kein toter Knopf darunter. */
      } else if (isTrue(room.can_send_voice) && !room.joined) {
        /* 115/6941: kein Oeffnen-Knopf, ganze Zeile oeffnet. */
      } else if (room.joined) {
        /* 115/6941: kein Oeffnen-Knopf, ganze Zeile oeffnet. */
      } else if (creatorBlocked) {
        /* Nur noch ehrlich ablehn-/zurückziehbar, kein toter Beitritt. */
        if (room.my_invite) {
          roomBtn('Ablehnen', 'ghost', function (b) { declineInvite(room, b); });
        } else if (room.my_join_request) {
          roomBtn('Zurückziehen', 'ghost', function (b) { withdrawRequest(room, b); });
        } /* 138/9226 Block steht in Meta, kein toter Knopf. */
      } else if (room.my_invite && roomFull) {
        /* 138/9226 Voll-Badge reicht, kein toter Knopf. */
        roomBtn('Ablehnen', 'ghost', function (b) { declineInvite(room, b); });
      } else if (room.my_invite) {
        roomBtn('Annehmen', 'primary', function (b) { acceptInvite(room, b); });
        roomBtn('Ablehnen', 'ghost', function (b) { declineInvite(room, b); });
      } else if (room.is_private && state.isAdminGlobal) {
        /* 4941: Admin braucht keine Beitrittsanfrage (Backend
           laesst Admin/Mod in private Raeume) – direkt beitreten. */
        roomBtn('Beitreten', 'primary', function (b) { joinRoom(room, b); });
      } else if (room.is_private && room.my_join_request) {
        roomBtn('Zurückziehen', 'ghost', function (b) { withdrawRequest(room, b); });
      } else if (room.is_private) {
        /* Auch bei vollem Raum anfragbar: Freigabe prueft Kapazitaet
           serverseitig, die Anfrage ist die Warteschlange. */
        roomBtn('Anfragen', /* 138/9226 Voll steht als Badge */
          'ghost', function (b) { requestJoin(room, b); });
      } else if (roomFull) {
        /* 138/9226 Voll-Badge reicht, kein toter Knopf. */
      } else {
        roomBtn('Beitreten', 'ghost', function (b) { joinRoom(room, b); });
      }
      /* Globale Moderation/Admin darf jeden Raum zur Moderation
         öffnen, ohne beitreten zu müssen (Backend canModerate;
         4941: Admin darf darin Voice senden, reine Moderation
         bleibt als Nicht-Teilnehmer sendegesperrt). */
      if (state.canModerateGlobal && !room.joined && !room.my_invite &&
          !isTrue(room.can_send_voice)) { /* 5042: kein Doppel-Knopf */
        roomBtn('🛡️ Moderation', 'primary', function () { openRoom(room); });
      }
      var waSide = el('div', 'flvc-inbox-side');
      var waUnread = room.joined ? (count(room.unread_count) || 0) : 0;
      var roomPref153 = room.joined
        ? chatPref153(chatPrefKey153('group', room.id)) : {};
      waSide.appendChild(el('div',
        'flvc-wa-time' + (waUnread ? ' unread' : ''),
        waTime(room.last_message_at || room.created_at)));
      prefSide153(waSide, roomPref153, waUnread); /*153*/
      card.appendChild(waSide);
      if (room.joined) { /*153 ⋯ nur fuer eigene Gruppen*/
        var roomMenu153 = el('button', 'flvc-row-menu153', '⋯');
        roomMenu153.type = 'button';
        roomMenu153.setAttribute('aria-label', 'Optionen für ' +
          (cleanDisplayText(room.name, 80) || 'Chatraum') +
          ': Archiv, Stumm, Ungelesen, Melden');
        roomMenu153.setAttribute('aria-haspopup', 'dialog');
        roomMenu153.addEventListener('click', function (ev) {
          ev.stopPropagation();
          openChatListMenu153({
            key: chatPrefKey153('group', room.id),
            name: cleanDisplayText(room.name, 80) || 'Chatraum',
            reportKind: 'room', roomId: room.id,
            isCreator: !!room.is_creator });
        });
        card.appendChild(roomMenu153);
      }
      /* 125/7903: leere Aktionen gar nicht anhaengen (Gap/
         Breite ohne Inhalt quetschte Name und Zeit). */
      if (actions.childNodes.length) card.appendChild(actions);
      if (room.joined || state.canModerateGlobal ||
          isTrue(room.can_send_voice)) {
        card.classList.add('openable');
        card.title = 'Chat öffnen';
        card.addEventListener('click', function (ev) {
          if (!ev.target.closest('button')) openRoom(room);
        });
        /* 115/6941: Tastatur oeffnet wie Antippen (nur ohne
           eigene Aktions-Knoepfe in der Zeile). */
        /* 119/7302: keine Aktions-Knoepfe in einem role=button. */
        /* 121/7501: Ersteller-Chip (Avatar/Name-Knoepfe) in
           der Karte = kein role=button darum (Button im
           Button, doppelter Tab-Stopp). Antippen oeffnet
           weiter, Tastatur geht ueber die Chip-Knoepfe. */
        if ((room.joined || isTrue(room.can_send_voice)) &&
            !actions.childNodes.length &&
            !card.querySelector('button')) {
          card.tabIndex = 0;
          card.setAttribute('role', 'button');
          card.setAttribute('aria-label', 'Gruppen-Chat ' +
            (cleanDisplayText(room.name, 80) || 'Chatraum') + ' öffnen' +
            ((count(room.unread_count) || 0) > 0 && room.joined
              ? ', ' + count(room.unread_count) + ' ungelesen' : '') +
            prefAria153(roomPref153) + /*153*/
            (roomDraft ? ', Entwurf vorhanden' : '')); /* 132 */
          card.addEventListener('keydown', function (ev) {
            if ((ev.key === 'Enter' || ev.key === ' ') &&
                ev.target === card) {
              ev.preventDefault(); openRoom(room);
            }
          });
        } else if (room.joined || isTrue(room.can_send_voice)) {
          /*145: Creator/Admin ohne joined hat Chip-Knoepfe in der
            Karte (kein role=button), Tastatur konnte nie oeffnen.
            Sichtbar erst bei Fokus, Zeilen-Tipp oeffnet weiter.*/
          var openBtn145 = el('button', 'flvc-room-open145',
            'Gruppen-Chat ' +
            (cleanDisplayText(room.name, 80) || 'Chatraum') + ' öffnen' +
            /*155/13139: wie role=button-Zweig, sonst hoert SR
              weder Ungelesen noch Archiv/Stumm/Markiert. */
            ((count(room.unread_count) || 0) > 0 && room.joined
              ? ', ' + count(room.unread_count) + ' ungelesen' : '') +
            prefAria153(roomPref153) +
            (roomDraft ? ', Entwurf vorhanden' : ''));
          openBtn145.type = 'button';
          openBtn145.addEventListener('click', function (ev) {
            ev.stopPropagation(); openRoom(room);
          });
          card.appendChild(openBtn145);
        }
      }
      cardByRoom[String(room.id)] = card;
    });
    /* 114/6841: gemischt anhaengen, Entdecken abgesetzt. */
    var discoverHeadDone = false;
    var archivedHeadDone153 = false;
    entries.forEach(function (e) {
      if (e.discover && !discoverHeadDone &&
          (state.filter === 'all' || state.filter === 'groups')) {
        els.rooms.appendChild(sectionHead(
          'Gruppen entdecken'));
        discoverHeadDone = true;
      }
      /*153: archivierte Suchtreffer klar abgesetzt. */
      if (!archivedHeadDone153 && state.filter !== 'archived' &&
          prefFlags153(e.pref).archived) {
        els.rooms.appendChild(sectionHead('📦 Archiviert'));
        archivedHeadDone153 = true;
      }
      if (e.kind === 'group') {
        var card = cardByRoom[String(e.room.id)];
        if (card) els.rooms.appendChild(card);
      } else if (e.kind === 'single') {
        els.rooms.appendChild(waFriendRow(e.thread));
      } else if (e.kind === 'match') {
        els.rooms.appendChild(matchChatRow(e.conv, 'rooms'));
      }
    });
    if (state.friendThreadsError &&
        (state.filter === 'all' || state.filter === 'single' ||
         state.filter === 'archived' || state.filter === 'unread')) {
      els.rooms.appendChild(el('p', 'flvc-note',
        'Einzel-Chats nicht aktualisiert: ' +
        safeUserMessage(state.friendThreadsError)));
    }
    appendLoadMore();
  }

  /* Snapshot 83 (3756): Raumlisten-Eintrag ehrlich normalisieren.
     Raum-Bann schlägt Alt-Mitgliedschaft/Einladung/Anfrage/
     Ungelesen (kein Öffnen, keine Badge), eine unbekannte
     Sichtbarkeit ist nicht öffentlich, und eine fremde
     Ersteller-ID schlägt ein widersprüchliches is_creator. */
  function normalizeRoomListEntry(r) {
    var creator = (r.creator && typeof r.creator === 'object' &&
      !Array.isArray(r.creator)) ? r.creator : null;
    var creatorCandidates = [creator && creator.id,
      creator && creator.user_id, r.owner_id, r.creator_id];
    var creatorConflict = conflictingIds(creatorCandidates);
    var creatorIds = creatorCandidates.map(validId).filter(function (v) {
      return v != null;
    });
    /* 3854: Unbekannter Bann-/Privat-Wert (2/„yes“) ist
       fail-closed wie beim Personen-Bann (3751), nicht offen. */
    var falseyFlag = function (v) {
      return v === false || v === 0 || (typeof v === 'string' &&
        ['', '0', 'false', 'null'].indexOf(v.trim().toLowerCase()) !== -1);
    };
    var roomBanned = [r.room_banned, r.is_banned, r.banned].some(
      function (v) { return v != null && !falseyFlag(v); });
    var creatorBad = !!(creator &&
      !(state.myId != null && creatorIds.some(function (cid) {
        return String(cid) === String(state.myId); })) &&
      (explicitlyIneligible(creator) || ageOutOfRange(creator)));
    return Object.assign({}, r, {
      creator: (creatorConflict || creatorBad) ? null : creator, /* 3854 */
      creator_blocked_ids: creatorConflict ? creatorIds : [],
      owner_id: creatorConflict ? null
        : validId(creator && creator.id != null
          ? creator.id : (r.owner_id != null ? r.owner_id : r.creator_id)),
      owner_name: (creatorConflict || creatorBad) ? '' : cleanDisplayText(
        (creator && (creator.display_name || usernameOf(creator.username))) ||
        r.owner_name, 80),
      room_banned: roomBanned,
      joined: !roomBanned && (isTrue(r.joined) ||
        ['creator', 'moderator', 'member'].indexOf(r.my_role) !== -1),
      is_private: (r.is_private != null && !falseyFlag(r.is_private)) ||
        (r.visibility != null && r.visibility !== 'public'), /* 3854 */
      is_creator: !creatorConflict && !roomBanned &&
        (creatorIds.length && state.myId != null
          ? creatorIds.some(function (cid) {
              return String(cid) === String(state.myId);
            })
          : isTrue(r.is_creator)),
      my_invite: !roomBanned && isTrue(r.my_invite),
      my_join_request: !roomBanned && isTrue(r.my_join_request),
      can_send_voice: isTrue(r.can_send_voice), /* 5042 strikt */
      unread_count: roomBanned ? 0 : r.unread_count });
  }

  /* Snapshot 85 (3955): Raum-Detail-Merge wie die Raumliste
     fail-closed – unbekannter Bann/Privat-Wert in der Detail-
     antwort war offen/oeffentlich, ein unberechtigter Ersteller
     bekam Chip/Name. Bann schlaegt Mitgliedschaft/Einladung/
     Anfrage/Ungelesen auch hier. */
  function mergeRoomDetail(current, detailRoom) {
    var detailCreator = (detailRoom.creator &&
      typeof detailRoom.creator === 'object' &&
      !Array.isArray(detailRoom.creator)) ? detailRoom.creator : null;
    var detailCreatorConflict = conflictingIds(
      [detailCreator && detailCreator.id,
       detailCreator && detailCreator.user_id,
       detailRoom.owner_id, detailRoom.creator_id]);
    var detailCreatorIds = [detailCreator && detailCreator.id,
      detailCreator && detailCreator.user_id,
      detailRoom.owner_id, detailRoom.creator_id]
      .map(validId).filter(function (v) { return v != null; });
    var falseyFlag = function (v) {
      return v === false || v === 0 || (typeof v === 'string' &&
        ['', '0', 'false', 'null'].indexOf(v.trim().toLowerCase()) !== -1);
    };
    var banFields = [detailRoom.room_banned, detailRoom.is_banned,
      detailRoom.banned].filter(function (v) { return v != null; });
    var roomBanned = banFields.length
      ? banFields.some(function (v) { return !falseyFlag(v); })
      : isTrue(current.room_banned);
    var creatorBad = !!(detailCreator &&
      !(state.myId != null && detailCreatorIds.some(function (cid) {
        return String(cid) === String(state.myId); })) &&
      (explicitlyIneligible(detailCreator) ||
       ageOutOfRange(detailCreator)));
    return Object.assign({}, current, detailRoom, {
      id: current.id,
      creator: detailCreatorConflict ? current.creator
        : creatorBad ? null : (detailCreator || current.creator),
      owner_id: detailCreatorConflict ? current.owner_id
        : validId(detailRoom.owner_id != null ? detailRoom.owner_id
            : detailCreator && detailCreator.id != null
              ? detailCreator.id
              : detailRoom.creator_id != null ? detailRoom.creator_id
              : current.owner_id),
      owner_name: (detailCreatorConflict || creatorBad) ? ''
        : cleanDisplayText(detailRoom.owner_name ||
            (detailCreator && (detailCreator.display_name ||
              usernameOf(detailCreator.username))) ||
            current.owner_name, 80),
      room_banned: roomBanned,
      joined: !roomBanned && (['creator', 'moderator', 'member']
          .indexOf(detailRoom.my_role) !== -1 ? true
        : detailRoom.joined != null ? isTrue(detailRoom.joined)
        : isTrue(current.joined)), /* 5142: null = keine Angabe */
      is_private: detailRoom.visibility === 'private' ? true
        : detailRoom.visibility === 'public' ? false
        : detailRoom.visibility != null ? true
        : detailRoom.is_private != null
          ? !falseyFlag(detailRoom.is_private)
          : isTrue(current.is_private),
      is_creator: !roomBanned && !creatorBad &&
        (!detailCreatorConflict && detailCreatorIds.length
          ? !!(state.myId != null && detailCreatorIds.some(
              function (cid) {
                return String(cid) === String(state.myId);
              }))
          : detailRoom.is_creator != null
            ? isTrue(detailRoom.is_creator)
            : isTrue(current.is_creator)),
      my_invite: !roomBanned && (detailRoom.my_invite != null
        ? isTrue(detailRoom.my_invite) : isTrue(current.my_invite)),
      my_join_request: !roomBanned &&
        (detailRoom.my_join_request != null
        ? isTrue(detailRoom.my_join_request)
        : isTrue(current.my_join_request)),
      /* 99/5342: my_role fehlend = keine Angabe (Rolle bleibt),
         explizit null/fremder Wert = keine Rolle (entfernt). */
      my_role: roomBanned ? null
        : ['creator', 'moderator', 'member'].indexOf(detailRoom.my_role) !== -1
        ? detailRoom.my_role
        : 'my_role' in detailRoom ? null : (current.my_role || null),
      can_send_voice: detailRoom.can_send_voice != null
        ? isTrue(detailRoom.can_send_voice)
        : isTrue(current.can_send_voice), /* 5042/5142 */
      unread_count: roomBanned ? 0
        : detailRoom.unread_count != null ? detailRoom.unread_count
        : current.unread_count
    });
  }

  /* 98/5244: Raumliste bei 503/Netzfehler automatisch mit
     Backoff erneut versuchen (kalter Server/Isolate), statt
     sofort "Gerade nicht moeglich" + Alle (0) zu zeigen.
     401/403/429 nie automatisch wiederholen (ehrlich/Backoff). */
  /* 103/5741: Raumliste nutzt denselben GET-Retry wie alle Tabs. */
  function apiRoomsWithRetry(url) { /*142/9616: war 3x8s=~26s Spinner*/
    return apiGetWithRetry(url, 0, { timeoutMs: 6000, maxAttempt: 1 }); }

  function loadRooms(showBusyBtn, append) {
    if (state.busy['load-rooms']) {
      if (append) state.roomsPendingAppend = true; /* 100/5441 */
      else state.roomsPending = true;
      return Promise.resolve();
    }
    var q = normalizeSearchQuery(state.query);
    /* 100/5443: Koordinaten nie als Suche an den Server senden. */
    if (q && hasCoordinates(q)) {
      setStatus(els.listStatus,
        'Bitte keine genauen Koordinaten suchen – ein Raum- oder Personenname reicht.', true);
      return Promise.resolve();
    }
    var roomsReadSeqAtStart = state.roomsReadSeq;
    var offset = append ? state.roomsOffset : 0;
    var url = '/chat-rooms?limit=100&offset=' + offset +
      (q ? '&q=' + encodeURIComponent(q) : '');
    return withBusy('load-rooms', showBusyBtn || null, 'Lädt …', function () {
      return apiRoomsWithRetry(url).then(function (data) {
        /* 99/5341: Suche inzwischen gewechselt – diese Antwort
           gehoert zur alten Suche und darf Zaehler/Liste unter
           dem neuen Suchtext nicht falsch zeigen. Neu laden. */
        if (q !== normalizeSearchQuery(state.query)) {
          state.roomsPending = true;
          return;
        }
        /* 99/5341: ok:true ohne rooms-Array ist kaputt, nicht
           leer – Fehlerweg behaelt die echte Liste. */
        if (!Array.isArray(data.rooms)) throw unexpectedError();
        var raw = data.rooms;
        /* 121/7509: Auto-Live mit >100 geladenen Gruppen:
           Seite 1 frisch laden, schon geladene weitere
           Seiten behalten (statt Liste nie wieder frisch
           oder auf Seite 1 zurueckgesetzt). Nur bei
           gleicher Suche, sonst gilt die neue Suche pur. */
        var keepTail = null; /* 124/7801 unten nach mapped */
        var prevOffset = state.roomsOffset;
        var prevHasMore = state.roomsHasMore;
        /* Server-Offset zaehlt rohe Zeilen, nicht deduplizierte -
           sonst laedt "Mehr" dieselbe Seite endlos erneut. */
        state.roomsOffset = offset + raw.length;
        if (data.me && validId(data.me.id) != null) {
          state.myId = validId(data.me.id);
          restoreTextDrafts134(); /* 134 Entwurf nach Reload */
          queue146Flush(); /*147 Queue erst mit Konto senden*/
        }
        var seenRoom = Object.create(null);
        var mapped = raw.filter(function (r) {
          /* Snapshot 78 (3259): Keine Fake-Räume mit kaputter ID.
             Snapshot 80 (3457): id/room_id-Konflikt ist Fake. */
          if (!r || validId(r.id) == null ||
              conflictingIds([r.id, r.room_id]) ||
              seenRoom[String(r.id)]) return false;
          seenRoom[String(r.id)] = true; return true;
        }).map(normalizeRoomListEntry);
        /* 124/7801: Tail nur, wenn Seite 1 echt 100 gemappte
           Gruppen hat - bei Junk/Dubletten (mapped<100) fielen
           sonst Gruppen mapped..99 aus der Liste. Dann ehrlich
           Seite 1 pur + "Mehr" (Server-has_more unten). */
        if (!append && state.autoLiveQuiet && mapped.length >= 100 &&
            state.roomsOffset > 100 && state.roomsQueryLoaded === q)
          keepTail = state.rooms.slice(100);
        if (append) {
          var known = Object.create(null);
          state.rooms.forEach(function (r) { known[String(r.id)] = true; });
          var freshRooms = mapped.filter(function (r) {
            return !known[String(r.id)];
          });
          state.rooms = state.rooms.concat(freshRooms);
          /* Snapshot 55: Seiten ohne neue Raeume (verschobene Liste/
             Server ignoriert Offset) nicht endlos anbieten. */
          state.roomsNoNewPages = freshRooms.length
            ? 0 : state.roomsNoNewPages + 1;
        } else if (keepTail) {
          var seenTail = Object.create(null);
          mapped.forEach(function (r) { seenTail[String(r.id)] = true; });
          state.rooms = mapped.concat(keepTail.filter(function (r) {
            return !seenTail[String(r.id)];
          }));
          state.roomsOffset = Math.max(prevOffset, raw.length);
        } else {
          state.rooms = mapped;
          state.roomsNoNewPages = 0;
        }
        /* Snapshot 73 (2759): Server-has_more schlaegt die 100er-Raterei
           (genau 100 Raeume sind nicht „mehr verfuegbar“). */
        state.roomsHasMore = (keepTail &&
            typeof data.has_more !== 'boolean' &&
            data.has_more == null ? prevHasMore
          : (typeof data.has_more === 'boolean'
          ? data.has_more
          : data.has_more != null ? isTrue(data.has_more)
          : raw.length >= 100)) && state.roomsNoNewPages < 3;
        state.roomsLoaded = true;
        state.roomsLoadedOnce = true; /* 98/5244 */
        if (!append) state.roomsQueryLoaded = q; /* 99/5341 */
        state.roomsError = false;
        /* 99/5344: Offenen Raum aus dem frischen Listen-Stand
           syncen – Admin-Modus AUS/AN, Bann, Beitritt wirken
           sofort in der Voice-Leiste, nicht erst per Polling. */
        if (state.room) {
          var openEntry = mapped.filter(function (r) {
            return String(r.id) === String(state.room.id);
          })[0];
          if (openEntry) {
            state.room = mergeRoomDetail(state.room, openEntry);
            syncRoomHead145(); /*145 Name oben frisch*/
          }
        }
        if (!append) state.roomsBadgeUnknown = false; /* frischer Stand */
        /* Snapshot 62: Diese Antwort wurde vor einem erfolgreichen
           Lesestand geholt – ihre Ungelesen-Zahl für den gelesenen
           Raum ist veraltet und darf die Badge nicht wieder
           hochsetzen. Rest ehrlich unbekannt statt falsch exakt. */
        if (roomsReadSeqAtStart !== state.roomsReadSeq) {
          state.roomsBadgeUnknown = true;
          state.rooms.forEach(function (r) {
            if (String(r.id) === String(state.roomsReadDoneRoomId)) {
              r.unread_count = null;
            }
          });
        }
        rememberMe(data.me);
        captureDatingTestAccess(data); /* 133 */
        /* 101/5541: Erfolg ohne me/me-Felder (kaputte Teilantwort,
           Append-Seite) loescht Admin-/Moderations-Stand nicht –
           sonst Aufnehmen in Allgemein falsch grau trotz Modus AN.
           Gelieferte Felder (auch false = Modus AUS) gelten strikt. */
        if (data.me && typeof data.me === 'object' &&
            !Array.isArray(data.me)) {
          if ('can_moderate_global' in data.me)
            state.canModerateGlobal = isTrue(data.me.can_moderate_global);
          if ('is_admin' in data.me)
            state.isAdminGlobal = isTrue(data.me.is_admin);
        }
        els.adminOpen.hidden = !state.canModerateGlobal;
        syncDatingTab(); /* 134 TEST-Tab Haupt-Admin */
        /* 4747: Admin bleibt versteckt – Rechteverlust schliesst
           auch ein offenes Meldungen-Sheet sofort. */
        if (!state.canModerateGlobal && state.openSheet === 'admin') {
          state.adminReports = []; closeSheets();
        }
        setStatus(els.listStatus, '');
        renderRooms();
        syncVoiceUi(); /* 5142: Admin-Modus/Bann sofort in Voice-UI */
      }).catch(function (e) {
        /* 109/6341: Nur 401 (Session weg) loescht das bestaetigte
           Admin-/Moderationsrecht. Ein transienter 503/Netzfehler
           bewies keinen Rechteverlust, graute aber Aufnehmen in
           Allgemein falsch und versteckte Meldungen. Server
           prueft jedes Recht bei jeder Aktion selbst. */
        if (!append && e.status === 401) {
          state.canModerateGlobal = false; state.isAdminGlobal = false;
          els.adminOpen.hidden = true;
          if (state.openSheet === 'admin') {
            state.adminReports = []; closeSheets();
          }
        }
        state.roomsLoaded = true;
        if (!append) state.roomsError = true; /* Badge nicht falsch loeschen */
        if (append) { /* geladene Räume behalten, Fehler ehrlich melden */
          renderRooms();
          syncVoiceUi(); /* 99/5344: auch Append-401 graut Voice */
          toast(e.message);
          throw e;
        }
        /* 98/5244: Echte, schon geladene Liste bei Refresh-Fehler
           nie auf Alle (0) loeschen - letzter bekannter Stand +
           ehrlicher Hinweis (401 ausgenommen: Session weg).
           99/5341: Nur bei gleicher Suche – Raeume der alten
           Suche unter neuem Suchtext waeren falsche Treffer. */
        if (state.roomsLoadedOnce && state.rooms.length &&
            state.roomsQueryLoaded === q &&
            e.status !== 401) {
          renderRooms();
          syncVoiceUi();
          /* 113/6747: Auto-Live baut Status/Retry nicht staendig
             neu (Fokus auf Retry bliebe sonst weg). */
          if (state.autoLiveQuiet &&
              els.listStatus.querySelector('.flvc-list-retry')) {
            badgeUnknown('rooms');
            throw e;
          }
          setStatus(els.listStatus,
            'Aktualisieren hat nicht geklappt: ' + e.message +
            ' Angezeigt wird der letzte bekannte Stand.', true);
          /* 105/5941: Retry sichtbar am Fehler, nicht nur der
             kleine Aktualisieren-Knopf oben. */
          var listRetry = el('button', 'flvc-btn ghost sm flvc-list-retry',
            'Erneut versuchen');
          listRetry.type = 'button';
          listRetry.addEventListener('click', function () {
            loadRooms(listRetry);
          });
          els.listStatus.appendChild(listRetry);
          badgeUnknown('rooms');
          throw e;
        }
        /* Keine alten Filter-Zaehler ueber der Fehlermeldung stehen lassen. */
        state.rooms = []; state.roomsHasMore = false; state.roomsOffset = 0;
        state.roomsQueryLoaded = null;
        renderRooms();
        syncVoiceUi(); /* 99/5344 */
        if (e.status !== 401) badgeUnknown('rooms');
        var box = el('div', 'flvc-empty');
        box.appendChild(el('span', 'big', '⚠️'));
        box.appendChild(el('div', null, safeUserMessage(e.message)));
        var retry = el('button', 'flvc-btn primary', 'Erneut versuchen');
        retry.type = 'button';
        retry.addEventListener('click', function () { loadRooms(retry); });
        box.appendChild(retry);
        invalidateLiveSig('rooms'); /* 113/6744 */
        els.rooms.replaceChildren(box);
        throw e;
      });
    }).catch(function () { /* Fehler steht schon ehrlich in der Liste */ })
      .then(function () {
        if (state.roomsPending) {
          state.roomsPending = false;
          state.roomsPendingAppend = false;
          loadRooms();
        } else if (state.roomsPendingAppend) {
          state.roomsPendingAppend = false;
          if (state.roomsHasMore) loadRooms(null, true);
        }
      });
  }

  /* Snapshot 60: Beitreten/Einladung annehmen+ablehnen/Anfrage
     teilen je Raum einen Busy-Schlüssel – ein schneller Doppel-
     Klick auf widersprüchliche Knöpfe sendet nur eine Aktion. */
  function joinRoom(room, btn) {
    return withBusy('room-membership-' + room.id, btn, 'Beitritt …', function () {
      return api('/chat-rooms/' + encodeURIComponent(room.id) + '/join', { method: 'POST', timeoutMs: 8000, body: {} }) /*139*/
        .then(function (data) {
          if (!roomEchoMatches(data, room.id) ||
              (data && 'joined' in data && data.joined != null &&
               !isTrue(data.joined))) throw actionMismatchError();
          room.joined = true;
          toast('Du bist dem Raum „' + (cleanDisplayText(room.name, 80) || 'Chatraum') + '“ beigetreten.');
          renderRooms();
          /* Nicht aus einem anderen Bereich herausreissen. */
          if (state.tab === 'rooms' && !els.listView.hidden) openRoom(room);
        });
    }).catch(function (e) { toast(e.message); loadRooms(); });
  }

  function acceptInvite(room, btn) {
    return withBusy('room-membership-' + room.id, btn, 'Beitritt …', function () {
      return api('/chat-rooms/' + encodeURIComponent(room.id) + '/invites/accept',
        { method: 'POST', body: {} }).then(function (data) {
          /* 100x: Fremder Antwort-Raum ist kein Beitritt. */
          if (!roomEchoMatches(data, room.id) ||
              (data && 'joined' in data && data.joined != null &&
               !isTrue(data.joined))) throw actionMismatchError();
          /* Teil-Antwort darf ID/Name des Raums nicht verlieren. */
          adjustRoomsBadge(-1); /* Einladung ist keine offene mehr */
          /* Snapshot 67 (2151): Antwort-Raum muss derselbe Raum
             sein (kein fremder Raum öffnen), Flags strikt. */
          var respRoom = (data.room && typeof data.room === 'object' &&
            (data.room.id == null ||
             String(data.room.id) === String(room.id))) ? data.room : {};
          /* 101/5542: Antwort-Flags ueber Detail-Merge, nicht roh. */
          var joined = mergeRoomDetail(room, respRoom);
          joined = Object.assign({}, joined,
            { joined: !joined.room_banned, my_invite: false,
              my_join_request: false });
          joined.id = room.id;
          toast('Du bist dem Raum „' + (cleanDisplayText(joined.name || room.name, 80) || 'Chatraum') + '“ beigetreten.');
          loadRooms();
          if (state.tab === 'rooms' && !els.listView.hidden) openRoom(joined);
        });
    }).catch(function (e) { toast(e.message); loadRooms(); });
  }
  function declineInvite(room, btn) {
    return withBusy('room-membership-' + room.id, btn, '…', function () {
      return api('/chat-rooms/' + encodeURIComponent(room.id) + '/invites/decline',
        { method: 'POST', body: {} }).then(function (data) {
          if (!roomEchoMatches(data, room.id)) throw actionMismatchError();
          if (room.my_invite) adjustRoomsBadge(-1);
          room.my_invite = false;
          toast('Einladung zu „' + (cleanDisplayText(room.name, 80) || 'Chatraum') + '“ abgelehnt.');
          renderRooms();
        });
    }).catch(function (e) { toast(e.message); loadRooms(); });
  }
  function requestJoin(room, btn) {
    return withBusy('room-membership-' + room.id, btn, 'Senden …', function () {
      return api('/chat-rooms/' + encodeURIComponent(room.id) + '/join-request',
        { method: 'POST', body: {} }).then(function (data) {
          if (!roomEchoMatches(data, room.id)) throw actionMismatchError();
          room.my_join_request = true;
          toast('Beitrittsanfrage gesendet. Der Ersteller oder ein Raum-Moderator entscheidet.');
          renderRooms();
        });
    }).catch(function (e) { toast(e.message); loadRooms(); });
  }
  function withdrawRequest(room, btn) {
    return withBusy('room-membership-' + room.id, btn, '…', function () {
      return api('/chat-rooms/' + encodeURIComponent(room.id) + '/join-request',
        { method: 'DELETE' }).then(function (data) {
          if (!roomEchoMatches(data, room.id)) throw actionMismatchError();
          room.my_join_request = false;
          toast('Beitrittsanfrage zurückgezogen.');
          renderRooms();
        });
    }).catch(function (e) { toast(e.message); loadRooms(); });
  }

  /* ================= Chat öffnen / Polling ================= */
  function showChat() {
    setView('roomchat');
    window.scrollTo(0, 0);
  }
  function showList(clearDraft) {
    /* 129/8307: normal Zurueck parkt den Entwurf; Raum weg/
       verlassen/geloescht/gate-verloren loescht Draft+Pending. */
    if (clearDraft) clearTextDraft('room');
    else parkTextDraft('room'); /* 127/8104 Entwurf bleibt */
    /* 4342: Raum-Aufnahme/Vorschau nie in einen anderen Chat. */
    stopVoiceRecording(true, 'room'); discardVoicePreview('room');
    state.roomReadGate = null;
    stopPolling();
    state.room = null; state.me = null; state.members = [];
    state.messages = []; state.roomVoice = [];
    state.seenIds = {}; state.lastId = 0;
    state.hasMoreOlder = false; state.lastReadSent = 0;
    state.oldestFetchedId = null;
    setView('rooms');
    /* 143/9722: Zurueck zur Liste = Klappbereich wieder zu
       (Standard), Chats voll sichtbar. Aktive Suche/Filter
       bleibt am Pfeil-Punkt erkennbar, wird nicht geloescht. */
    if (topPanelOpen) setTopPanelOpen(false);
    els.jump.hidden = true;
    setStatus(els.chatStatus, '');
    renderRooms();
  }

  function openRoom(room) {
    /* Snapshot 80 (3458): Kein Raum mit kaputter/widersprüchlicher
       ID (z. B. aus einer kaputten Erstell-Antwort) öffnen. */
    if (!room || validId(room.id) == null ||
        conflictingIds([room.id, room.room_id])) {
      toast('Dieser Chatraum konnte nicht sicher geöffnet werden. Bitte aktualisiere die Raumliste.');
      loadRooms();
      return;
    }
    /* 101/5542: Rohe Flags normalisieren – room_banned:"false"
       (Create-/Einladungs-Antwort) ist kein Bann, unbekannter
       Bann-Wert bleibt fail-closed, joined:"false" kein Mitglied. */
    var falseyFlag = function (v) {
      return v === false || v === 0 || (typeof v === 'string' &&
        ['', '0', 'false', 'null'].indexOf(v.trim().toLowerCase()) !== -1);
    };
    room = Object.assign({}, room, {
      room_banned: [room.room_banned, room.is_banned, room.banned]
        .some(function (v) { return v != null && !falseyFlag(v); }),
      joined: isTrue(room.joined) ||
        ['creator', 'moderator', 'member'].indexOf(room.my_role) !== -1,
      is_private: room.visibility === 'private' ? true
        : room.visibility === 'public' ? false
        : room.visibility != null ? true
        : room.is_private != null ? !falseyFlag(room.is_private) : false,
      is_creator: isTrue(room.is_creator),
      my_invite: isTrue(room.my_invite),
      my_join_request: isTrue(room.my_join_request),
      can_send_voice: isTrue(room.can_send_voice)
    });
    if (room.room_banned) room.joined = false;
    /* 3955: Raum-Bann echt – kein Oeffnen aus Alt-Zeile/Karte,
       globale Moderation darf zur Moderation hinein. */
    if (room.room_banned && !state.canModerateGlobal &&
        !isTrue(room.can_send_voice)) { /* 5042 */
      toast('Du bist für diesen Raum gesperrt.');
      loadRooms();
      return;
    }
    clearMarked153(chatPrefKey153('group', room.id)); /*153*/
    stopVoiceRecording(true, 'room'); discardVoicePreview('room');
    /* Snapshot 65 (1951): Ungelesen-Stand beim Öffnen festhalten.
       Neue Nachrichten per Polling dürfen ein Defizit älterer
       ungesehener Ungelesener nicht scheinbar auffüllen. */
    state.roomReadGate = { roomId: room.id,
      unread: count(room.unread_count), maxId: null };
    state.room = room;
    restoreTextDraft('room'); /* 127/8104 kein Fremd-Entwurf */
    state.membersQuery = '';
    if ($('flvc-members-search')) $('flvc-members-search').value = '';
    state.me = null; state.members = []; state.messages = [];
    state.roomVoice = [];
    state.seenIds = {}; state.lastId = 0; state.nearBottom = true;
    state.hasMoreOlder = false; state.lastReadSent = 0;
    state.oldestFetchedId = null;
    syncVoiceUi();
    syncRoomHead145(); /*145 Name/Avatar/Aria aus einem Stand*/
    els.roomMeta.textContent = cleanDisplayText(room.description, 200);
    els.roomMeta.title = els.roomMeta.textContent; /*153*/
    els.messages.replaceChildren(loadingBox('Lädt …', /*144*/
      function () { loadMessages(true).catch(function () {}); }));
    setStatus(els.chatStatus, '');
    els.jump.hidden = true;
    showChat();
    syncTextUi('room'); /*145 Entwurf-Hoehe erst sichtbar messbar*/
    loadMessages(true).then(
      function () { if (state.room) startPolling(); },
      function () { if (state.room) startPolling(); });
  }

  function startPolling() {
    stopPolling();
    state.pollTimer = setInterval(function () {
      if (Date.now() < state.pollBackoffUntil) return; /* 98/5245 */
      if (document.visibilityState !== 'visible') return;  // nur sichtbar
      if (!state.room || els.chatView.hidden) return;
      loadMessages(false).catch(function () { /* Status zeigt den Fehler */ });
    }, 4000); /* 116/7047 Auto-Live einheitlich 4 s */
  }
  function stopPolling() {
    if (state.pollTimer) { clearInterval(state.pollTimer); state.pollTimer = null; }
  }
  /* 100/5441: Verbindung zurueck = Raumliste/Threads echt neu
     laden statt Fehler stehen lassen (kein Sturm: nur bei Fehler). */
  window.addEventListener('online', function () {
    if (state.roomsError || !state.roomsLoadedOnce) loadRooms();
    if (state.friendThreadsError) loadFriendThreads();
    if (state.room && els.chatView && !els.chatView.hidden)
      loadMessages(false).catch(function () {});
  });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState !== 'visible') {
      /* 4742: Mikrofon laeuft nicht im Hintergrund weiter –
         Aufnahme endet als Vorschau (oder ehrlich zu kurz).
         5146: Auch Pending abbrechen – sonst oeffnet das
         Mikrofon erst im Hintergrund und nimmt dort auf. */
      if (state.voicePending) stopVoiceRecording(true);
      else if (state.voiceRecorder) stopVoiceRecording(false);
      return;
    }
    if (state.room && !els.chatView.hidden) {
      loadMessages(false).catch(function () {});
    }
    if (state.match && !els.matchView.hidden) {
      loadMatchMessages(false).catch(function () {});
    }
    if (state.friend && els.friendView && !els.friendView.hidden) {
      loadFriendMessages(false).catch(function () {});
    }
  });

  /* Snapshot 82 (3654): Absender-ID auch aus author_id/
     from_user_id und verschachtelt (sender.profile/user,
     user/author-Objekt) – nur diese Felder geliefert, galt
     sonst das mine-Flag und ein Dritter war Match-/Raum-
     Absender bzw. umging den Block-Filter. */
  function senderIdCandidates(m) {
    var obj = function (v) {
      return v && typeof v === 'object' && !Array.isArray(v) ? v : null;
    };
    var sender = obj(m && m.sender), author = obj(m && m.author),
      user = obj(m && m.user);
    var sProfile = sender && obj(sender.profile),
      sUser = sender && obj(sender.user);
    return [m && m.sender_id, m && m.user_id, m && m.author_id,
      m && m.from_user_id,
      sender && sender.id, sender && sender.user_id,
      sProfile && sProfile.id, sProfile && sProfile.user_id,
      sUser && sUser.id, sUser && sUser.user_id,
      author && author.id, author && author.user_id,
      user && user.id, user && user.user_id];
  }
  function normalizeMsg(m) {
    /* Snapshot 78 (3253/3255): sender darf kaputt sein (String/
       Array) – kein Crash, und die echte Absender-ID kommt auch
       aus sender_id, sonst griff der Block-Filter ohne sender-
       Objekt nicht und „mine“ war ein reines Flag. */
    var sender = (m.sender && typeof m.sender === 'object' &&
      !Array.isArray(m.sender)) ? m.sender : {};
    /* Snapshot 61: Explizites avatar_url:null im Sender heißt
       „Profilbild entfernt“ – ein Altstand in m.avatar_url darf das
       entfernte Bild nicht wieder zeigen. */
    var avatarUrl = null; /* unten nach Identitaets-Pruefung */
    /* Snapshot 79 (3353): Widersprüchliche Absender-IDs
       (sender-Objekt vs. sender_id/user_id) sind Fake – sonst
       umging eine Nachricht den Block-Filter mit fremder ID im
       sender-Objekt und blockiertem echtem Absender. */
    var rawIds = senderIdCandidates(m); /* 3654 */
    var idCandidates = rawIds
      .map(function (v) { return v == null ? null : validId(v); })
      .filter(function (v) { return v != null; });
    /* Snapshot 81 (3554): Eine kaputte Zusatz-ID („garbage“/Array)
       wurde still ignoriert und die andere ID galt als Absender –
       widersprüchliche Identität ist Fake wie ein ID-Konflikt. */
    var identityConflict = conflictingIds(rawIds); /* 3654 */
    var senderId = identityConflict ? null
      : (idCandidates.length ? idCandidates[0] : null);
    /* Name/Bild aus dem sender-Objekt nur, wenn es dieselbe
       Person ist (ID passt) oder gar keine ID geliefert wurde –
       sonst wäre es Namens-Imitation zur fremden sender_id. */
    var senderTrusted = !identityConflict &&
      (rawIds.every(function (v) { return v == null; }) ||
       (senderId != null &&
        ((sender.id != null && String(validId(sender.id)) === String(senderId)) ||
         (sender.user_id != null &&
          String(validId(sender.user_id)) === String(senderId)))));
    var myId = state.myId != null ? state.myId
      : state.me && state.me.id != null ? state.me.id : null;
    avatarUrl = senderTrusted && 'avatar_url' in sender
      ? sender.avatar_url : m.avatar_url;
    return Object.assign({}, m, {
      identityConflict: identityConflict,
      id: validId(m.id),
      /* Snapshot 67 (2152): "false"-String löscht/moderiert nichts. */
      deleted: isTrue(m.deleted), moderated: isTrue(m.moderated),
      mine: senderId != null && myId != null
        ? String(senderId) === String(myId) : isTrue(m.mine),
      user_id: senderId,
      sender_id: senderId,
      username: (senderTrusted && sender.username) || m.username,
      display_name: (senderTrusted && sender.display_name) ||
        m.display_name,
      avatar_url: avatarUrl || null,
      /* 104/5846: Bot-Flag nur vom vertrauten Absender bzw.
         flach ohne Sender-Objekt - Fremd-Sender faelscht nichts. */
      is_test_bot: senderTrusted && 'is_test_bot' in sender
        ? sender.is_test_bot
        : (!m.sender || typeof m.sender !== 'object' ||
           Array.isArray(m.sender) ? m.is_test_bot : false),
      body: str(m.body)
    });
  }
  /* Nachrichten einpflegen: neue anhaengen, bekannte aktualisieren
     (z. B. von Moderation geloescht). Bei einem frischen Fenster
     (latest=true) verschwinden lokal gezeigte Nachrichten, die der
     Server im selben ID-Bereich nicht mehr liefert (z. B. nach
     Blockieren) – eigene Nachrichten bleiben immer. */
  function mergeMessages(list, latest) {
    var changed = false;
    var byId = Object.create(null);
    state.messages.forEach(function (m) { byId[String(m.id)] = m; });
    var incoming = Object.create(null);
    var blockedNow = blockedIdSet();
    list.forEach(function (raw) {
      /* Snapshot 78 (3259): Keine Fake-Nachrichten mit kaputter
         ID (1.5/-3/"__proto__") rendern oder als Cursor nutzen. */
      if (!raw || validId(raw.id) == null) return;
      /* Snapshot 61: Cursor auch über blockierte Nachrichten –
         sonst lädt „Ältere“ dieselbe Seite endlos erneut. */
      var rawIdn = num(raw.id);
      if (rawIdn != null && (state.oldestFetchedId == null ||
          rawIdn < state.oldestFetchedId)) {
        state.oldestFetchedId = rawIdn;
      }
      var m = normalizeMsg(raw);
      if (m.identityConflict) { /* 3353: Fake, Cursor trotzdem weiter */
        var conflictIdn = num(m.id);
        if (conflictIdn != null && conflictIdn > state.lastId) {
          state.lastId = conflictIdn;
        }
        return;
      }
      /* Snapshot 83 (3757): Explizit unberechtigter Absender
         oder Alter ausserhalb 18–120 (auch verschachtelt) ist
         keine sichtbare Raumnachricht – eigene bleiben. */
      var senderIsMe = m.user_id != null &&
        ((state.me && String(m.user_id) === String(state.me.id)) ||
         (state.myId != null && String(m.user_id) === String(state.myId)));
      if (!senderIsMe &&
          (explicitlyIneligible(raw) || ageOutOfRange(raw))) {
        var ineligibleIdn = num(m.id);
        if (ineligibleIdn != null && ineligibleIdn > state.lastId) {
          state.lastId = ineligibleIdn;
        }
        return;
      }
      /* Block gilt auch gegen Polling: blockierte Absender nie wieder
         einpflegen (eigene Nachrichten bleiben). */
      if (m.user_id != null && blockedNow[String(m.user_id)] &&
          !(state.me && String(m.user_id) === String(state.me.id)) &&
          !(state.myId != null && String(m.user_id) === String(state.myId))) {
        /* Snapshot 59: Lesestand trotzdem vorrücken – sonst werden
           diese (nie gezeigten) Nachrichten nach einem Entblocken
           plötzlich als ungelesen gezählt, obwohl man im Raum war. */
        var blockedIdn = num(m.id);
        if (blockedIdn != null && blockedIdn > state.lastId) {
          state.lastId = blockedIdn;
        }
        return;
      }
      incoming[String(m.id)] = true;
      var old = byId[String(m.id)];
      if (old) {
        if (isTrue(old.deleted) !== isTrue(m.deleted) || str(old.body) !== str(m.body) ||
            isTrue(old.mine) !== isTrue(m.mine) ||
            String(old.user_id) !== String(m.user_id) ||
            !!old.image !== !!m.image || isTrue(old.moderated) !== isTrue(m.moderated) ||
            str(old.display_name) !== str(m.display_name) ||
            str(old.username) !== str(m.username) ||
            str(old.created_at) !== str(m.created_at) ||
            str(old.image && old.image.url) !==
              str(m.image && m.image.url) ||
            str(old.avatar_url) !== str(m.avatar_url) ||
            isTestBot(old) !== isTestBot(m)) { /* 104/5846 */
          Object.assign(old, m);
          changed = true;
        }
      } else {
        byId[String(m.id)] = m; /* Doppel-ID in derselben Antwort nur einmal */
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
    /* Sicherheitsnetz: gleiche ID nie zweimal rendern, auch wenn
       eine Antwort sie doppelt enthielt. */
    var seenMsg = Object.create(null);
    state.messages = state.messages.filter(function (m) {
      if (seenMsg[String(m.id)]) return false;
      seenMsg[String(m.id)] = true; return true;
    });
    state.messages.sort(function (a, b) { return (num(a.id) || 0) - (num(b.id) || 0); });
    return changed;
  }

  /* 4343: Raum-Sprachnachricht strikt prüfen (wie Match-Voice):
     echte ID ohne Konflikt, Raum muss passen, Dauer 0,5–120 s,
     gelieferte Audio-URL exakt der Voice-Endpunkt dieser ID.
     Absender/Block/Berechtigung wie bei Raumnachrichten. */
  function normalizeRoomVoice(raw, roomId) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    if (conflictingIds([raw.voice_id, raw.id]) ||
        conflictingIds([raw.room_id, raw.chat_room_id])) return null;
    var vid = validId(raw.voice_id != null ? raw.voice_id : raw.id);
    var dur = count(raw.duration_ms);
    if (vid == null || dur == null || dur < 500 || dur > 120000) return null;
    var rawRoom = raw.room_id != null ? raw.room_id : raw.chat_room_id;
    if (rawRoom != null && String(validId(rawRoom)) !== String(roomId))
      return null;
    if (isTrue(raw.deleted) || isTrue(raw.moderated)) return null;
    if (raw.audio_url != null && str(raw.audio_url) !== '' &&
        str(raw.audio_url) !== '/api/chat-rooms/voice/' + vid + '/audio' &&
        str(raw.audio_url) !== API + '/chat-rooms/voice/' + vid + '/audio')
      return null;
    var m = normalizeMsg(Object.assign({}, raw, { id: vid }));
    if (m.identityConflict) return null;
    var senderIsMe = m.user_id != null &&
      ((state.me && String(m.user_id) === String(state.me.id)) ||
       (state.myId != null && String(m.user_id) === String(state.myId)));
    if (!senderIsMe && (explicitlyIneligible(raw) || ageOutOfRange(raw) ||
        (m.user_id != null && blockedIdSet()[String(m.user_id)])))
      return null;
    return { kind: 'voice', id: 'v' + vid, voice_id: vid,
      room_id: roomId, duration_ms: dur,
      audio_url: API + '/chat-rooms/voice/' +
        encodeURIComponent(vid) + '/audio',
      created_at: raw.created_at || null,
      user_id: m.user_id, sender_id: m.sender_id,
      username: m.username, display_name: m.display_name,
      avatar_url: m.avatar_url, is_test_bot: m.is_test_bot,
      mine: senderIsMe || isTrue(m.mine) }; /* 104/5846 */
  }
  function roomVoiceSignature(list) {
    return JSON.stringify(list.map(function (m) {
      return [m.voice_id, m.user_id, m.duration_ms, m.created_at,
        m.display_name, m.username, m.avatar_url, !!m.mine,
        isBotFlagValue(m.is_test_bot)]; /* 111/6544 */
    }));
  }
  /* Server-Liste ersetzt den Stand (Löschungen verschwinden);
     Einzel-Merge nur für die bestätigte eigene Sende-Antwort. */
  function mergeRoomVoice(list, roomId, replace) {
    var before = roomVoiceSignature(state.roomVoice);
    var byId = Object.create(null);
    if (!replace) state.roomVoice.forEach(function (m) {
      byId[String(m.voice_id)] = m;
    });
    (Array.isArray(list) ? list : []).forEach(function (raw) {
      var m = normalizeRoomVoice(raw, roomId);
      if (m) byId[String(m.voice_id)] = m;
    });
    state.roomVoice = Object.keys(byId).map(function (k) { return byId[k]; })
      .sort(function (a, b) {
        var da = parseDate(a.created_at), db = parseDate(b.created_at);
        if (da && db && da.getTime() !== db.getTime())
          return da.getTime() - db.getTime();
        return num(a.voice_id) - num(b.voice_id);
      });
    return roomVoiceSignature(state.roomVoice) !== before;
  }
  function markRead() {
    if (!state.room || !state.room.joined || !state.lastId) return;
    /* Snapshot 63/65 (1951): Ältere ungesehene Ungelesene nie als
       gelesen melden. Gezählt werden nur eingehende Nachrichten
       bis zur größten ID des ersten Fensters (Gate): später per
       Polling eingetroffene füllen ein Defizit nicht auf, und
       gelöschte zählen nicht als gesehene Ungelesene (moderierte
       Platzhalter schon, s. u.).
       Eingehende bis zur Gate-ID sind ein zusammenhängender Block
       (Ungelesene direkt über Gelesenen) – erreicht ihre Zahl den
       Ungelesen-Stand beim Öffnen, ist keiner mehr ungesehen. */
    if (state.hasMoreOlder) {
      var gate = state.roomReadGate;
      var accounted = 0;
      if (gate && gate.maxId != null &&
          String(gate.roomId) === String(state.room.id)) {
        accounted = state.messages.filter(function (m) {
          var idn = num(m.id);
          /* Snapshot 78 (3258): Moderierte zählen serverseitig
             ungelesen und stehen als Platzhalter sichtbar da –
             sie sind gesehen. Vorher erreichte accounted die
             Gate-Zahl nie und die Badge hing für immer. Gelöschte
             zählen serverseitig nicht ungelesen, bleiben raus. */
          return !isTrue(m.mine) && !isTrue(m.deleted) &&
            idn != null && idn <= gate.maxId;
        }).length;
      }
      if (!gate || gate.unread == null || accounted < gate.unread) {
        setStatus(els.chatStatus,
          (gate && gate.unread != null
            ? 'Es gibt ältere ungelesene Nachrichten. '
            : 'Es können ältere ungelesene Nachrichten existieren. ') +
          'Lade oben ältere Nachrichten, damit sie als gelesen zählen.', false);
        return;
      }
    }
    if (/^Es (gibt|können) ältere ungelesene/.test(
        els.chatStatus.textContent)) {
      setStatus(els.chatStatus, '');
    }
    if (state.lastId <= state.lastReadSent) return;
    state.lastReadSent = state.lastId;
    var readRoomId = state.room.id, readUpTo = state.lastId;
    api('/chat-rooms/' + encodeURIComponent(readRoomId) + '/read', {
      method: 'POST', body: { last_read_message_id: readUpTo }
    }).then(function () {
      /* Snapshot 62: Ältere Raumlisten-Antworten erkennen daran,
         dass ihr Ungelesen-Stand für diesen Raum veraltet ist. */
      state.roomsReadSeq++;
      state.roomsReadDoneRoomId = readRoomId;
      /* Snapshot 61: Kamen inzwischen neue Nachrichten, ist die
         Rest-Ungelesen-Zahl unbekannt – alte volle Zahl stehen zu
         lassen wäre falsch exakt, 0 wäre gelogen. Ehrlich '?',
         bis die Raumliste frisch geladen ist. */
      if (state.lastId !== readUpTo) {
        state.roomsBadgeUnknown = true;
        state.rooms.forEach(function (r) {
          if (String(r.id) === String(readRoomId)) r.unread_count = null;
        });
        badgeUnknown('rooms');
        renderRooms();
        return;
      }
      var readRoomKnown = false;
      state.rooms.forEach(function (r) {
        if (String(r.id) === String(readRoomId)) {
          readRoomKnown = true;
          /*153: stumm/archiviert zaehlte nicht in die Badge,
            Lesen darf nicht doppelt abziehen. */
          var fl153 = prefFlags153(chatPref153(
            chatPrefKey153('group', r.id)));
          if (!fl153.muted && !fl153.archived)
            adjustRoomsBadge(-(count(r.unread_count) || 0));
          r.unread_count = 0;
        }
      });
      /* Raum nicht in aktueller (Such-)Liste: Abzug unbekannt,
         Badge ehrlich unbekannt statt falsch exakt. */
      if (!readRoomKnown && state.query.trim()) {
        state.roomsBadgeSum = null; badgeUnknown('rooms');
      }
      renderRooms(); /* Badge ehrlich aktualisieren */
    }).catch(function () {
      /* Fehlgeschlagen: naechster Poll darf es erneut melden,
         sonst bleibt die Badge fuer immer stehen. */
      if (state.room && String(state.room.id) === String(readRoomId) &&
          state.lastReadSent === readUpTo) state.lastReadSent = 0;
    });
  }

  /* Snapshot 83 (3757): Teilnehmer nur berechtigt und 18–120
     (auch verschachtelt); ich selbst bleibe immer sichtbar. */
  function memberEligible(m, mid) {
    if (mid != null && state.myId != null &&
        String(mid) === String(state.myId)) return true;
    return !explicitlyIneligible(m) && !ageOutOfRange(m);
  }
  function loadMessages(initial) {
    if (!state.room) return Promise.resolve();
    if (state.polling) {
      /* Raumwechsel waehrend eines Polls: Initial-Laden nicht verlieren,
         sonst kaemen per after_id=0 die aeltesten statt der neuesten. */
      if (initial) state.messagesPendingInitial = true;
      return Promise.resolve();
    }
    state.polling = true;
    var roomId = state.room.id;
    var base = '/chat-rooms/' + encodeURIComponent(roomId);
    /* Start: neuestes Fenster (ohne after_id). Mit after_id=0 kaemen
       die AELTESTEN 100 Nachrichten statt der neuesten. Polling danach
       per after_id; parallel ein frisches Fenster, damit Loeschungen
       und Blockierungen auch ohne Neuoeffnen sichtbar werden. */
    var url = initial ? base + '/messages?limit=100'
      : base + '/messages?after_id=' + encodeURIComponent(state.lastId || 0) + '&limit=100';
    /* 4344: Voice-Liste parallel zum Alt-Verlauf. Nur Teilnehmer
       (joined bekannt false = Moderations-/Vorschau-Ansicht: kein
       Call, ehrlicher Hinweis an der Voice-Leiste). Fehler der
       Voice-Liste löscht den Verlauf nicht, wird aber gezeigt. */
    /* 4941: Voice-Liste auch in der Moderations-Ansicht laden
       (Backend: Mitglieder + canModerate) – sonst sah der Admin
       in 'Allgemein' keine Sprachnachrichten. */
    var voicePromise = (state.room && state.room.joined === false &&
        !state.canModerateGlobal && !state.isAdminGlobal &&
        !isTrue(state.room.can_send_voice)) /* 100/5442 */
      ? Promise.resolve({ voiceSkipped: true })
      : api(base + '/voice').then(function (vd) {
          var list = vd && (Array.isArray(vd.voice_messages)
            ? vd.voice_messages
            : Array.isArray(vd.voice) ? vd.voice
            : Array.isArray(vd.messages) ? vd.messages : null);
          return list ? { voice: list }
            : { voiceError: 'Sprachnachrichten konnten nicht geladen werden (unerwartete Server-Antwort).' };
        }, function (e) { return { voiceError: e.message }; });
    return Promise.all([
      /* 99/5342: Nachrichten-Fehler darf Detail/Teilnehmer/
         Voice nicht mitreissen – Admin-Modus AUS/Bann wirken
         auch dann sofort. Kaputte Liste = Fehler, nicht leer. */
      api(url).then(function (d) {
        if (!Array.isArray(d.messages)) throw unexpectedError();
        return d;
      }).catch(function (e) { return { __messagesError: e }; }),
      api(base + '/members?limit=200').catch(function (e) { return { membersError: e.message }; }),
      initial ? api(base).catch(function(){return null;})
              : Promise.all([
                  api(base + '/messages?limit=100').catch(function(){return null;}),
                  /* 5141: Detail frisch je Poll – Admin-Modus AN/AUS,
                     Bann/Beitritt wirken ohne Neuoeffnen (Aufnehmen
                     in 'Allgemein' nicht falsch grau/aktiv). */
                  api(base).catch(function(){return null;})
                ]).then(function (pair) {
                  var fresh = pair[0] || { __freshFailed: true };
                  fresh.__detail = pair[1];
                  if (!pair[1]) fresh.__detailFailed = true;
                  return fresh;
                }),
      voicePromise
    ]).then(function (all) {
      var data = all[0] || {};
      if (!state.room || String(state.room.id) !== String(roomId)) return;
      if (all[1] && Array.isArray(all[1].members)) {
        state.membersError = null;
        var seenMember = Object.create(null);
        state.members = all[1].members.filter(function (m) {
          /* Snapshot 78 (3259): Nur echte IDs, Rollen nur aus der
             Whitelist – ein geliefertes role:"owner" macht
             niemanden zum Inhaber. */
          var mid = m && validId(m.user_id != null ? m.user_id : m.id);
          /* 3355/3558: user_id/id- oder verschachtelter Konflikt
             ist Fake (keine Aktion an die falsche Person). */
          if (!m || conflictingIds([m.user_id, m.id]) ||
              (mid != null && nestedIdConflict(m, mid)) ||
              !memberEligible(m, mid)) return false; /* 3757 */
          if (mid == null || seenMember[String(mid)]) return false;
          seenMember[String(mid)] = true; return true;
        }).map(function(m){
          return Object.assign({}, m, {
            user_id: validId(m.user_id != null ? m.user_id : m.id),
            role: m.role === 'creator' ? 'owner'
              : m.role === 'moderator' ? 'moderator' : 'member' });
        });
      } else if (all[1] && all[1].membersError) {
        state.membersError = all[1].membersError;
      } else {
        state.membersError = 'Teilnehmerliste gerade nicht verfügbar.';
      }
      /* Frische echte Teilnehmerzahl statt altem Listenstand. */
      if (all[1] && count(all[1].member_count) != null && state.room) {
        state.room.member_count = count(all[1].member_count);
      }
      var detailResp = initial ? all[2]
        : (all[2] && all[2].__detail);
      var detailBad = !detailResp || !detailResp.room ||
        typeof detailResp.room !== 'object' ||
        Array.isArray(detailResp.room) ||
        conflictingIds([roomId, detailResp.room.id,
          detailResp.room.room_id]);
      if (!detailBad) {
        /* Snapshot 80 (3459): Detail-Antwort eines ANDEREN Raums
           (id/room_id-Konflikt) übernimmt den offenen Chat nicht. */
        /* Snapshot 79 (3354): Detail-Antwort darf normalisierte
           Flags nicht roh überschreiben ("false" wäre wahr). */
        var detailRoom = detailResp.room;
        /* 3557/3657/3955: Merge ehrlich + fail-closed (s. o.). */
        state.room = mergeRoomDetail(state.room, detailRoom);
        syncRoomHead145(); /*145 Umbenennen: Name+Aria+Avatar*/
      }
      /* Eigene Rolle: aus der Teilnehmerliste; globale Moderation ohne
         Mitgliedschaft (Meldungs-Ansicht) bekommt Moderator-Rechte in
         der UI, ist aber kein Teilnehmer (Senden bleibt gesperrt). */
      /* Snapshot 79 (3354): is_me nur mit eigener ID – ein
         fremder Eintrag mit is_me macht niemanden zum Inhaber. */
      /* 100/5442: Nur frische Mitgliederliste beweist Rolle/
         Mitgliedschaft – bei Listen-Fehler darf der Altstand
         ein Detail mit my_role:null/joined:false (Admin-Modus
         AUS, entfernt) nicht mit joined=true ueberschreiben. */
      var membersFresh = !!(all[1] && Array.isArray(all[1].members));
      var mine = membersFresh ? state.members.filter(function(m){
        return isTrue(m.is_me) &&
          (state.myId == null || String(m.user_id) === String(state.myId));
      })[0] : null;
      if (mine) rememberMe(mine);
      /* 99/5342: Rolle jedes Mal frisch ableiten – entfernt/
         degradiert/gebannt darf keine stale Owner-Rolle lassen. */
      state.me = null;
      if (mine && !(state.room && state.room.room_banned)) {
        /* 5142: Raum-Bann schlaegt Mitgliederliste immer –
           joined bleibt false, can_send_voice (Haupt-Admin)
           oeffnet allein; kein Widerspruch Hinweis/Button. */
        state.me = { id: mine.user_id, role: mine.role };
        if (state.room) state.room.joined = true;
      } else if (state.canModerateGlobal && state.myId != null) {
        state.me = { id: state.myId, role: 'moderator', global: true };
      } else if (state.room &&
          ['creator', 'moderator', 'member'].indexOf(state.room.my_role) !== -1) {
        /* 3354: my_role nur Whitelist ('owner'/'admin' ist Fake). */
        state.me = { id: state.myId,
                     role: state.room.my_role === 'creator' ? 'owner'
                       : state.room.my_role };
      }
      updateRoomMeta();
      syncVoiceUi();
      /* 99/5342: Voice-Stand auch bei Nachrichten-Fehler
         uebernehmen, dann ehrlich werfen (Status/Retry unten). */
      var voiceChanged = false, voiceError = null;
      if (all[3] && Array.isArray(all[3].voice)) {
        voiceChanged = mergeRoomVoice(all[3].voice, roomId, true);
      } else if (all[3] && all[3].voiceError) {
        voiceError = all[3].voiceError;
      }
      if (data.__messagesError) {
        if (voiceChanged) renderMessages(false);
        throw data.__messagesError;
      }
      var pollPrevLastId = state.lastId;
      var changed = mergeMessages(Array.isArray(data.messages) ? data.messages : [], initial);
      if (initial) state.hasMoreOlder = isTrue(data.has_more);
      /* Snapshot 65 (1951): Gate-ID = größte ID des ersten Fensters. */
      if (initial && state.roomReadGate && state.roomReadGate.maxId == null &&
          String(state.roomReadGate.roomId) === String(roomId)) {
        state.roomReadGate.maxId = state.lastId || 0;
      }
      if (!initial && all[2] && Array.isArray(all[2].messages)) {
        changed = mergeMessages(all[2].messages, true) || changed;
      }
      /* Luecke: after_id-Seite voll (100) + Frisch-Fenster neuer =
         dazwischen koennten Nachrichten fehlen und lastId waere
         schon darueber hinweg. Zwischenseiten per after_id holen. */
      var gapFrom = null;
      if (!initial && isTrue(data.has_more) && Array.isArray(data.messages) && /* 101/5542 */
          data.messages.length) {
        var afterIds = data.messages.map(function (m) { return num(m && m.id); })
          .filter(function (n) { return n != null; });
        if (afterIds.length) gapFrom = Math.max.apply(null, afterIds);
      }
      changed = changed || voiceChanged;
      /* Teilfehler nicht als „alles aktuell“ verkaufen: Mitglieder-,
         Frisch-Fenster- oder Voice-Fehler ehrlich als Hinweis. */
      if (state.membersError || detailBad || !all[2] ||
          (!initial && all[2] && !Array.isArray(all[2].messages)) ||
          (all[2] && (all[2].__freshFailed ||
            all[2].__detailFailed)) || voiceError) { /* 5141/5342 */
        setStatus(els.chatStatus,
          voiceError
            ? 'Sprachnachrichten konnten nicht aktualisiert werden: ' +
              voiceError + ' Angezeigt wird der letzte bekannte Stand.'
            : 'Ein Teil konnte gerade nicht aktualisiert werden' +
              (state.membersError ? ' (Teilnehmerliste)' : ' (Nachrichtenstand)') +
              '. Angezeigt wird der letzte bekannte Stand.', true);
      } else {
        setStatus(els.chatStatus, '');
      }
      if (initial || changed) renderMessages(initial);
      /* Lesestand erst nach gefuellter Luecke melden, sonst waeren
         ungesehene Zwischen-Nachrichten als gelesen markiert.
         hasMoreOlder: markRead meldet nichts, solange aeltere
         ungesehene Ungelesene existieren koennten. */
      if ((initial || state.nearBottom) && gapFrom == null) markRead();
      if (!$('flvc-members-sheet').hidden) renderMembers();
      if (gapFrom != null && gapFrom > pollPrevLastId) {
        return fillRoomGap(roomId, gapFrom, 20).then(function (filled) {
          /* Ungesehene Zwischen-Nachrichten nie als gelesen melden. */
          if (filled && state.nearBottom) markRead();
        });
      }
    }).catch(function (e) {
      if (!state.room || String(state.room.id) !== String(roomId)) return;
      /* Entfernt/gesperrt/Raum weg: ehrlich zurueck zur Liste statt
         in einem toten Chat haengen zu bleiben. */
      if (e.code === 'not_member' || e.code === 'room_banned' ||
          e.code === 'blocked' || /* 4148: privater Raum + Block */
          e.code === 'room_not_found') {
        toast(e.message);
        showList(true); /* 129/8307 */
        loadRooms();
        return;
      }
      if (initial) {
        /* 102/5642: Geladener Voice-/Alt-Verlauf bleibt sichtbar,
           Fehler kommt dazu statt alles zu ersetzen. */
        var hadContent = !!(state.roomVoice.length ||
          state.messages.length);
        if (hadContent) renderMessages(false);
        else els.messages.replaceChildren();
        var box = el('div', 'flvc-chat-empty');
        box.appendChild(el('span', 'big', '⚠️'));
        box.appendChild(el('div', null, safeUserMessage(e.message)));
        var retry = el('button', 'flvc-btn primary', 'Erneut versuchen');
        retry.type = 'button';
        retry.style.marginTop = '14px';
        retry.addEventListener('click', function () {
          els.messages.replaceChildren(loadingBox('Lädt …', /*144*/
      function () { loadMessages(true).catch(function () {}); }));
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
    }).then(function () {
      state.polling = false;
      if (state.messagesPendingInitial && state.room) {
        state.messagesPendingInitial = false;
        return loadMessages(true);
      }
    }, function (e) {
      state.polling = false;
      if (state.messagesPendingInitial && state.room) {
        state.messagesPendingInitial = false;
        return loadMessages(true);
      }
      throw e;
    });
  }

  function fillRoomGap(roomId, cursor, pagesLeft) {
    if (!state.room || String(state.room.id) !== String(roomId)) {
      return Promise.resolve(false);
    }
    if (pagesLeft <= 0) {
      setStatus(els.chatStatus,
        'Sehr viele neue Nachrichten: Ein Teil dazwischen konnte nicht geladen werden. Bitte Raum erneut öffnen.', true);
      return Promise.resolve(false);
    }
    return api('/chat-rooms/' + encodeURIComponent(roomId) +
      '/messages?after_id=' + encodeURIComponent(cursor) + '&limit=100')
      .then(function (data) {
        if (!state.room || String(state.room.id) !== String(roomId)) return false;
        if (!Array.isArray(data.messages)) throw unexpectedError();
        var list = data.messages;
        if (mergeMessages(list, false)) renderMessages(false);
        if (!isTrue(data.has_more)) return true; /* 101/5542 */
        if (!list.length) return false;
        var ids = list.map(function (m) { return num(m && m.id); })
          .filter(function (n) { return n != null; });
        if (!ids.length) return false;
        var nextCursor = Math.max.apply(null, ids);
        if (nextCursor <= cursor) return false; /* kein Fortschritt */
        return fillRoomGap(roomId, nextCursor, pagesLeft - 1);
      }).catch(function (e) {
        if (state.room && String(state.room.id) === String(roomId)) {
          setStatus(els.chatStatus,
            'Ein Teil der neuen Nachrichten konnte nicht geladen werden: ' +
            e.message, true);
        }
        return false;
      });
  }
  function loadOlder(btn) {
    if (!state.room || state.busy['older']) return;
    var roomId = state.room.id;
    /* Snapshot 61: Cursor ist die älteste geladene ID (auch wenn
       alle sichtbaren Nachrichten blockiert waren und die Liste
       leer ist), nicht die älteste sichtbare. */
    var oldest = state.oldestFetchedId != null ? state.oldestFetchedId
      : state.messages.length ? state.messages[0].id : null;
    if (oldest == null) return;
    withBusy('older', btn, 'Lädt …', function () {
      return api('/chat-rooms/' + encodeURIComponent(roomId) +
        '/messages?before_id=' + encodeURIComponent(oldest) + '&limit=100')
        .then(function (data) {
          if (!state.room || String(state.room.id) !== String(roomId)) return;
          if (!Array.isArray(data.messages)) throw unexpectedError();
          var olderList = data.messages;
          mergeMessages(olderList, false);
          var progressed = olderList.some(function (m) {
            var idn = num(m && m.id);
            return idn != null && idn < num(oldest);
          });
          /* Leere Seite ohne Fortschritt: ehrlich Ende statt
             Endlosschleife mit demselben Cursor. */
          state.hasMoreOlder = isTrue(data.has_more) && progressed && /* 101/5542 */
            olderList.length > 0;
          renderMessages('keep');
          markRead(); /* Gate in markRead schützt Ungesehene (1951) */
        });
    }).catch(function (e) { toast(e.message); });
  }

  /*145/9933: Gruppenname oben - ein Sync fuer Kopf-Name,
     Titel (Ellipsis), Avatar-Initiale und Aria-Labels.*/
  /*153: Initiale als Graphem (Flagge/Familie/ZWJ bleibt
    ganz statt halbem Emoji im Kopf-Avatar). */
  function headInitial153(name, fallback) {
    var clean153 = cleanDisplayText(name, 80);
    if (!clean153) return fallback;
    try {
      if (typeof Intl !== 'undefined' && Intl.Segmenter) {
        var seg153 = new Intl.Segmenter('de',
          { granularity: 'grapheme' }).segment(clean153);
        var first153 = seg153[Symbol.iterator]().next();
        if (first153.value && first153.value.segment)
          return first153.value.segment.toUpperCase();
      }
    } catch (e153) {}
    return (Array.from(clean153)[0] || fallback).toUpperCase();
  }
  /*155/KI22 13111: Browser-/SR-Titel folgt dem offenen
    Thread (Name oben), nie stale vom vorigen Chat. */
  function syncThreadTitle155() {
    var view155 = !els.chatView.hidden ? ['room', els.roomName]
      : !els.matchView.hidden ? ['match', els.matchName]
      : !els.friendView.hidden ? ['friend', els.friendName] : null;
    if (!view155) { document.title = 'Flivanto \u2013 Chats'; return; }
    var name155 = cleanDisplayText(view155[1] &&
      view155[1].textContent, 80);
    if (!name155) return;
    document.title = name155 + ' \u00b7 Flivanto';
    var sec155 = view155[0] === 'room' ? els.chatView
      : view155[0] === 'match' ? els.matchView : els.friendView;
    if (sec155) sec155.setAttribute('aria-label',
      (view155[0] === 'room' ? 'Chat in ' : 'Chat mit ') + name155);
  }
  function syncRoomHead145() {
    if (!state.room) return;
    var name145 = cleanDisplayText(state.room.name, 80) || 'Chatraum';
    els.roomName.textContent = name145;
    els.roomName.title = name145;
    if (els.roomName.parentElement) els.roomName.parentElement
      .setAttribute('aria-label', 'Gruppeninfo und Mitglieder von ' +
        name145 + ' anzeigen');
    if (els.roomAva) els.roomAva.textContent =
      headInitial153(name145, '👥'); /*153 Graphem*/
    syncThreadTitle155(); /*155 Umbenennen: Titel mit*/
    if (typeof syncTextUi === 'function') syncTextUi('room');
  }
  function updateRoomMeta() {
    var bits = [];
    /* Teilnehmerliste kann Inaktive ausblenden: groesseren echten Wert zeigen. */
    var total = Math.max(state.members.length,
      state.room ? (count(state.room.member_count) || 0) : 0);
    if (total) bits.push(total === 1 ? '1 Teilnehmer' : total + ' Teilnehmer');
    if (state.room && state.room.is_private) bits.push('🔒 Privat');
    if (state.room && cleanDisplayText(state.room.description, 200)) bits.push(cleanDisplayText(state.room.description, 200)); /* 2358 */
    els.roomMeta.textContent = bits.join(' · ');
    els.roomMeta.title = els.roomMeta.textContent; /*153 Ellipsis*/
    /* 115/6943: Avatar-Knopf bleibt Avatar, Zahl steht in der
       Meta-Zeile + im aria-label. */
    if (els.membersOpen) els.membersOpen.setAttribute('aria-label',
      'Gruppeninfo und Mitglieder von ' +
      (cleanDisplayText(state.room && state.room.name, 80) || 'Chatraum') +
      ' anzeigen' + (total ? ' (' + total + ' Teilnehmer)' : '')); /*145*/
    if (els.roomAva && state.room) els.roomAva.textContent =
      headInitial153(state.room.name, '👥'); /*153 Graphem*/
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
    var prevIds = {}; /* 119/7308: neu = neue ID, nicht nur mehr Zeilen */
    els.messages.querySelectorAll('.flvc-msg-row').forEach(function (r) {
      if (r.dataset && r.dataset.msgId) prevIds[r.dataset.msgId] = true;
    });
    var prevHeight = els.messages.scrollHeight, prevTop = els.messages.scrollTop;
    state.renderedDayKey = chatDayKey(); /* 119/7304 */
    var savedPlayback = captureVoicePlayback(els.messages); /* 4947 */
    var savedFocus = captureFocus(els.messages); /* 116/7047 */
    els.messages.replaceChildren();
    if (state.hasMoreOlder &&
        (state.messages.length || state.oldestFetchedId != null)) {
      var older = el('button', 'flvc-btn ghost flvc-older', 'Ältere laden');
      older.type = 'button';
      older.addEventListener('click', function () { loadOlder(older); });
      els.messages.appendChild(older);
    }

    /* 4345: Alt-Text/-Bild und Voice chronologisch in einem Verlauf. */
    var combined = state.messages.concat(state.roomVoice).sort(
      function (a, b) {
        var da = parseDate(a.created_at), db = parseDate(b.created_at);
        var ta = da ? da.getTime() : 0, tb = db ? db.getTime() : 0;
        if (ta !== tb) return ta - tb;
        var ka = a.kind === 'voice' ? 1 : 0, kb = b.kind === 'voice' ? 1 : 0;
        if (ka !== kb) return ka - kb;
        return (num(a.voice_id != null ? a.voice_id : a.id) || 0) -
          (num(b.voice_id != null ? b.voice_id : b.id) || 0);
      });
    if (combined.length === 0) {
      var empty = el('div', 'flvc-chat-empty');
      empty.appendChild(el('span', 'big', '💬'));
      empty.appendChild(el('div', null, state.hasMoreOlder
        ? 'Keine Nachrichten sichtbar. Ältere oben laden.'
        : 'Noch keine Nachrichten.')); /*144 kurz*/
      els.messages.appendChild(empty);
      els.jump.hidden = true; /* 119/7308: kein Jump ins Leere */
      restoreFocus(els.messages, savedFocus); /* 116/7047 */
      return;
    }

    var lastDay = '';
    var prevMsg = null;
    combined.forEach(function (m) {
      var day = dayLabel(m.created_at);
      var newDay = !!(day && day !== lastDay);
      if (newDay) {
        lastDay = day;
        els.messages.appendChild(el('div', 'flvc-day', day));
      }
      var mine = isTrue(m.mine) ||
        !!(state.me && String(m.user_id) === String(state.me.id)) ||
        !!(state.myId != null && m.user_id != null &&
           String(m.user_id) === String(state.myId));
      /* Aufeinanderfolgende Nachrichten derselben Person (<=5 Min.)
         gruppieren: Avatar/Name nur einmal zeigen. */
      var grouped = false;
      /* 122/7608: user_id null auf beiden Seiten ist nicht
         dieselbe Person - sonst versteckte die Gruppierung
         Avatar+Name eines zweiten unbekannten Absenders. */
      if (!newDay && prevMsg && prevMsg.user_id != null &&
          m.user_id != null &&
          String(prevMsg.user_id) === String(m.user_id)) {
        var tPrev = parseDate(prevMsg.created_at), tNow = parseDate(m.created_at);
        grouped = !!(tPrev && tNow && tNow - tPrev >= 0 && tNow - tPrev <= 300000);
      }
      prevMsg = m;
      var row = el('div', 'flvc-msg-row' + (mine ? ' mine' : '') +
        (grouped ? ' grouped' : ''));
      row.dataset.msgId = String(m.kind === 'voice'
        ? 'v' + m.voice_id : m.id); /* 119/7308 */
      row.appendChild(avatar(m, !mine && !grouped));

      var wrap = el('div', 'flvc-msg-wrap');
      var who = nameOf(m) + (mine ? ' (du)' : '');
      /*145: eigener Name visuell weg (rechts=ich), SR behaelt ihn.*/
      wrap.appendChild(el('p', 'flvc-msg-who' +
        (mine ? ' flvc-msg-who-mine145' : ''), who));
      var roomVoiceActs145 = null;
      var bubble = el('div', 'flvc-msg' +
        (m.kind === 'voice' ? ' flvc-msg-voice' : ''));
      if (m.kind === 'voice') {
        bubble.appendChild(el('span', 'flvc-voice-meta',
          '🎙️ Sprachnachricht · ' + voiceDurationLabel(m.duration_ms)));
        bubble.appendChild(voicePlayer146(m.audio_url,
          m.duration_ms,
          'Sprachnachricht von ' + nameOf(m) + ', Dauer ' +
          voiceDurationLabel(m.duration_ms), function () {
            setStatus(els.chatStatus,
              'Sprachnachricht konnte nicht abgespielt werden. Bitte erneut laden.', true);
          })); /*146 Wellenform echt*/
        var vActs = el('div', 'flvc-voice-actions');
        if (mine) {
          vActs.appendChild(smallBtn('🗑️ Löschen', 'ghost',
            function (b) { deleteRoomVoiceMessage(m, b); }));
        } else if (m.user_id != null) {
          /*153/KI14 (12035): Moderation loescht fremde Voice wie
            fremden Text (Backend prueft Hierarchie). */
          if (canModerate()) {
            vActs.appendChild(smallBtn('🗑️ Löschen (Moderation)', 'ghost',
              function (b) { deleteRoomVoiceMessage(m, b); }));
          }
          vActs.appendChild(smallBtn('🚩 Melden', 'ghost', function () {
            openReport({ kind: 'member', userId: m.user_id,
              name: nameOf(m), voiceId: m.voice_id });
          }));
          /* 4443: Blockieren direkt an der Sprachnachricht,
             ueber den echten Block-Pfad (Server-Bestaetigung). */
          vActs.appendChild(smallBtn('⛔ Blockieren', 'ghost', function () {
            confirmAction('Person blockieren?',
              '„' + nameOf(m) + '“ wird überall blockiert. Match/Folgen enden. Aufheben: Freunde → Blockiert.' /* 133 */,
              'Ja, blockieren', function () {
                return blockUser({ userId: m.user_id, name: nameOf(m) });
              });
          }));
        }
        if (vActs.childNodes.length) {
          bubble.appendChild(vActs);
          roomVoiceActs145 = vActs; /*145 hinter ...*/
        }
      } else if (isTrue(m.deleted)) {
        bubble.textContent = 'Nachricht gelöscht';
      } else if (isTrue(m.moderated)) {
        /* Alt-Nachricht mit verbotenem Text: Server liefert body=null,
           moderated=true – nicht als „ohne Inhalt“ verkaufen. */
        bubble.textContent = 'Nachricht von der Moderation entfernt';
      } else {
        if (m.image && m.image.url) {
          var img = document.createElement('img');
          img.className = 'flvc-msg-img';
          img.alt = 'Bild von ' + nameOf(m);
          img.loading = 'lazy'; img.decoding = 'async'; /*153/12335*/
          var iw = num(m.image.width), ih = num(m.image.height);
          if (iw > 0 && ih > 0) {
            img.width = Math.min(4096, Math.round(iw));
            img.height = Math.min(4096, Math.round(ih));
          }
          img.addEventListener('error', function () {
            var note = el('span', null, 'Bild konnte nicht geladen werden.');
            img.replaceWith(note);
          });
          img.title = 'Bild groß ansehen (in Flivanto)';
          img.tabIndex = 0; img.setAttribute('role', 'button');
          img.addEventListener('keydown', function (ev) {
            if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); img.click(); }
          });
          img.addEventListener('click', function () {
            /* Snapshot 44: Bild bleibt in der App, kein neuer Tab. */
            openImageViewer(API + '/chat-rooms/' +
              encodeURIComponent(state.room.id) + '/messages/' +
              encodeURIComponent(m.id) + '/image', img.alt);
          });
          // Same-origin: Session-Cookie geht mit, Server prüft Mitgliedschaft.
          img.src = API + '/chat-rooms/' + encodeURIComponent(state.room.id) +
            '/messages/' + encodeURIComponent(m.id) + '/image';
          bubble.appendChild(img);
        }
        if (str(m.body).trim()) bubble.appendChild(document.createTextNode(cleanMessageText(m.body))); /* 2459 */
        if (!bubble.childNodes.length) bubble.textContent = 'Nachricht ohne Inhalt';
      }
      wrap.appendChild(bubble);
      var t = timeLabel(m.created_at);
      if (t) wrap.appendChild(el('p', 'flvc-msg-time', t));
      row.appendChild(wrap);

      /*145: Voice-Aktionen hinter ... wie Text-Menue.*/
      if (roomVoiceActs145) {
        var vMenu145 = msgActions145('room-voice', m.voice_id,
          roomVoiceActs145, nameOf(m));
        if (vMenu145) row.appendChild(vMenu145);
      }
      if (m.kind !== 'voice' && !isTrue(m.deleted) && !isTrue(m.moderated)) {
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

    var grew = combined.some(function (m) {
      return !prevIds[String(m.kind === 'voice'
        ? 'v' + m.voice_id : m.id)];
    }); /* 119/7308: Loeschen+Neu bei gleicher Zahl zaehlt */
    if (keepPos) {
      els.messages.scrollTop = prevTop + (els.messages.scrollHeight - prevHeight);
    } else if (wasNear) {
      els.messages.scrollTop = els.messages.scrollHeight;
      state.nearBottom = true;
      els.jump.hidden = true;
    } else {
      /* 115/6947: Re-Render (z. B. Gelesen/Loeschen per Poll)
         darf nie an den Anfang springen. */
      els.messages.scrollTop = prevTop;
      if (grew && !forceScroll) els.jump.hidden = false;
    }
    restoreVoicePlayback(els.messages, savedPlayback); /* 4947 */
    restoreFocus(els.messages, savedFocus); /* 116/7047 */
  }

  function memberRole(userId) {
    for (var i = 0; i < state.members.length; i++) {
      if (String(state.members[i].user_id) === String(userId)) return state.members[i].role;
    }
    return null;
  }

  /* ================= Senden: Text + Sprachnachricht ======
     145: Textfeld + Mikro in Einzel/Gruppe/Raum/Match. */
  function clientMsgId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
  }
  /* Snapshot 68 (2260): Codepoints zählen wie Server/DB. */
  function codePointLen(v) { return Array.from(String(v || '')).length; }

  /* ================= Sheets (allgemein) ================= */
  var sheets = ['create', 'members', 'action', 'report', 'confirm', 'manage', 'admin', 'dating-profile', 'person', 'support']; /* 109/6346 */
  function openSheet(name) {
    state.sheetSeq++; /* jede neue Sheet-Oeffnung entwertet alte Async-Antworten */
    sheets.forEach(function (s) {
      $('flvc-' + s + '-sheet').hidden = s !== name;
      $('flvc-' + s + '-backdrop').hidden = s !== name;
    });
    state.openSheet = name;
    queueBackSync(); /* 2551/2558 */
    /* Sheet -> Sheet (z. B. Aktionen -> Melden): Ruecksprungziel bleibt
       der urspruengliche Knopf, nicht ein Knopf im versteckten Sheet. */
    var active = document.activeElement;
    var inSheet = active && sheets.some(function (s) {
      return $('flvc-' + s + '-sheet').contains(active);
    });
    if (!inSheet) state.lastFocus = active;
    var sheet = $('flvc-' + name + '-sheet');
    /* Snapshot 65 (1953): Nur sichtbare Elemente fokussieren – das
       versteckte Grund-Feld im Bestätigen-Sheet bzw. die versteckte
       Einlade-Suche (Moderator-Ansicht) standen sonst als erstes
       „fokussierbares“ Element da und der Fokus ging ins Leere. */
    var focusable = sheetFocusable(sheet)[0];
    var focusSeq = state.sheetSeq;
    if (focusable) setTimeout(function () {
      /* Snapshot 66 (2059): Inzwischen geschlossenes/anderes Sheet
         darf den Fokus nicht mehr stehlen. */
      if (focusSeq === state.sheetSeq && state.openSheet === name &&
          focusable.isConnected && !focusable.closest('[hidden]')) {
        focusable.focus();
      }
    }, 30);
  }
  function sheetFocusable(box) {
    return Array.prototype.filter.call(
      box.querySelectorAll('button,input,textarea,select,a[href]'),
      function (n) {
        return !n.disabled && !n.hidden && !n.closest('[hidden]') &&
          n.getClientRects().length;
      });
  }
  function closeSheets(onlyName, sheetToken) {
    /* Snapshot 58: Als Event-Handler aufgerufen kam das Klick-Event
       als onlyName an und Backdrop/X/Abbrechen schlossen nie. Nur
       ein echter Sheet-Name (String) darf das Schließen einschränken. */
    if (typeof onlyName !== 'string') onlyName = null;
    /* Spaete async-Antwort darf kein inzwischen geoeffnetes
       anderes (auch gleichnamiges) Sheet schliessen. */
    if (onlyName && state.openSheet !== onlyName) return;
    if (sheetToken != null && sheetToken !== state.sheetSeq) return;
    sheets.forEach(function (s) {
      $('flvc-' + s + '-sheet').hidden = true;
      $('flvc-' + s + '-backdrop').hidden = true;
    });
    state.openSheet = null;
    queueBackSync(); /* 2557: Eintrag verbrauchen, kein Doppel-Zurück */
    state.actionCtx = null;
    state.confirmFn = null;
    if (state.lastFocus && state.lastFocus.isConnected &&
        !state.lastFocus.closest('[hidden]')) state.lastFocus.focus();
  }
  sheets.forEach(function (s) {
    $('flvc-' + s + '-backdrop').addEventListener('click', function () {
      closeSheets();
    });
  });
  ['create', 'members', 'action', 'report', 'manage', 'admin', 'dating-profile', 'person', 'support'].forEach(function (s) {
    $('flvc-' + s + '-close').addEventListener('click', function () {
      closeSheets();
    });
  });
  /* Bildansicht/Lightbox in der App (Snapshot 44): Chat- und
     Dating-Bilder oeffnen hier statt in neuem Tab/externer App.
     148/KI2 (10220): echte Lupe mit Zoom (+/-, Doppeltipp,
     Ziehen, Pinch, Mausrad, Tastatur +/-/0, Prozent, Reset)
     und kein Endlos-Laden: Ladeanzeige, nach 12 s ehrlicher
     Fehler mit Retry in der Ansicht (vorher: haengendes Bild
     = leerer Bildschirm ohne Meldung, Fehler schloss sofort). */
  var imgViewReturnFocus = null;
  var imgZoom148 = { scale: 1, x: 0, y: 0, src: '', timer: null,
    pointers: {}, pinchDist: 0, pinchScale: 1, lastTap: 0,
    downAt: 0, downX: 0, downY: 0 };
  function imgZoomClamp148() {
    var img = $('flvc-imgview-img');
    imgZoom148.scale = Math.min(4, Math.max(1, imgZoom148.scale));
    if (imgZoom148.scale <= 1) { imgZoom148.x = 0; imgZoom148.y = 0; }
    else if (img) {
      var mx = (imgZoom148.scale - 1) * (img.clientWidth || 0) / 2;
      var my = (imgZoom148.scale - 1) * (img.clientHeight || 0) / 2;
      imgZoom148.x = Math.min(mx, Math.max(-mx, imgZoom148.x));
      imgZoom148.y = Math.min(my, Math.max(-my, imgZoom148.y));
    }
  }
  function imgZoomApply148() {
    var img = $('flvc-imgview-img');
    if (!img) return;
    imgZoomClamp148();
    img.style.transform = 'translate(' + imgZoom148.x + 'px,' +
      imgZoom148.y + 'px) scale(' + imgZoom148.scale + ')';
    img.classList.toggle('zoomed148', imgZoom148.scale > 1);
    var pct = $('flvc-imgview-pct');
    if (pct) pct.textContent =
      Math.round(imgZoom148.scale * 100) + ' %';
    var out = $('flvc-imgview-out'), inn = $('flvc-imgview-in');
    if (out) out.disabled = imgZoom148.scale <= 1;
    if (inn) inn.disabled = imgZoom148.scale >= 4;
    var rst153 = $('flvc-imgview-reset'); /*153/KI8 11978*/
    if (rst153) rst153.disabled = imgZoom148.scale <= 1 &&
      !imgZoom148.x && !imgZoom148.y;
  }
  function imgZoomSet148(scale) {
    if (!isFinite(scale)) return; /*153/KI8 11977 NaN nie Zoom*/
    imgZoom148.scale = scale;
    if (scale <= 1) { imgZoom148.x = 0; imgZoom148.y = 0; }
    imgZoomApply148();
  }
  function imgViewStatus148(text, retry) {
    var st = $('flvc-imgview-status'), rb = $('flvc-imgview-retry');
    if (st) { st.textContent = text || ''; st.hidden = !text; }
    if (rb) rb.hidden = !retry;
  }
  function imgViewLoad148(src) {
    var view = $('flvc-imgview'), img = $('flvc-imgview-img');
    if (!view || !img) return;
    clearTimeout(imgZoom148.timer);
    imgZoom148.src = src;
    img.classList.add('loading148');
    imgViewStatus148('Bild lädt …', false);
    img.onload = function () {
      if (view.hidden) return;
      clearTimeout(imgZoom148.timer);
      img.classList.remove('loading148');
      imgViewStatus148('', false);
      imgZoomApply148();
    };
    img.onerror = function () {
      if (view.hidden) return;
      clearTimeout(imgZoom148.timer);
      img.classList.remove('loading148');
      imgViewStatus148(
        'Bild konnte nicht geladen werden. Bitte Verbindung prüfen.', true);
    };
    imgZoom148.timer = setTimeout(function () {
      if (view.hidden || !img.classList.contains('loading148')) return;
      img.classList.remove('loading148');
      imgViewStatus148(
        'Bild lädt zu lange. Bitte erneut versuchen.', true);
    }, 12000); /*148 kein Endlos-Laden in der Lightbox*/
    img.src = src;
    if (img.complete && img.naturalWidth > 0) img.onload();
  }
  function openImageViewer(src, alt) {
    var view = $('flvc-imgview'), img = $('flvc-imgview-img');
    if (!view || !img || !src) return;
    imgViewReturnFocus = document.activeElement;
    img.alt = alt || 'Bild';
    imgZoom148.scale = 1; imgZoom148.x = 0; imgZoom148.y = 0;
    imgZoom148.pointers = {}; imgZoom148.lastTap = 0; /*153/KI8 11977*/
    imgZoom148.pinchDist = 0; imgZoom148.moved153 = false;
    view.hidden = false;
    imgZoomApply148();
    imgViewLoad148(String(src));
    queueBackSync(); /* 2552 */
    $('flvc-imgview-close').focus();
  }
  function closeImageViewer() {
    var view = $('flvc-imgview');
    if (!view || view.hidden) return false;
    clearTimeout(imgZoom148.timer);
    view.hidden = true;
    queueBackSync(); /* 2557 */
    var img = $('flvc-imgview-img');
    img.removeAttribute('src');
    img.style.transform = '';
    img.classList.remove('loading148', 'zoomed148', 'dragging148');
    imgZoom148.scale = 1; imgZoom148.x = 0; imgZoom148.y = 0;
    imgZoom148.pointers = {}; imgZoom148.lastTap = 0; /*153/KI8 11977*/
    imgZoom148.pinchDist = 0; imgZoom148.src = '';
    imgViewStatus148('', false);
    if (imgViewReturnFocus && imgViewReturnFocus.isConnected) {
      imgViewReturnFocus.focus();
    }
    return true;
  }
  /*148 Lupe-Knopf fuer Dating-/Profilbilder (echter Knopf,
     Swipe-Geste startet nie darauf, TEST/Bot nie). */
  function lupeBtn148(src, alt, label) {
    var b = el('button', 'flvc-lupe148', '\u{1F50D}');
    b.type = 'button';
    b.setAttribute('aria-label', label || 'Bild groß ansehen');
    b.title = label || 'Bild groß ansehen';
    b.addEventListener('click', function (ev) {
      ev.preventDefault(); ev.stopPropagation();
      openImageViewer(src, alt);
    });
    return b;
  }
  (function bindImgZoom148() {
    var view = $('flvc-imgview'), img = $('flvc-imgview-img');
    if (!view || !img) return;
    $('flvc-imgview-in').addEventListener('click', function () {
      imgZoomSet148(imgZoom148.scale + 0.5); });
    $('flvc-imgview-out').addEventListener('click', function () {
      imgZoomSet148(imgZoom148.scale - 0.5); });
    $('flvc-imgview-reset').addEventListener('click', function () {
      imgZoomSet148(1); });
    $('flvc-imgview-retry').addEventListener('click', function () {
      if (!imgZoom148.src) return;
      var base = imgZoom148.src.replace(/([?&])(?:r|flvretry)=\d+(&|$)/, '$1') /*149*/
        .replace(/[?&]$/, '');
      imgViewLoad148(base + (base.indexOf('?') === -1 ? '?' : '&') +
        'flvretry=' + Date.now() /*149/10316 Server kennt nur flvretry/flvbust*/);
    });
    img.addEventListener('dblclick', function (ev) {
      /*153/KI8 (11977): Touch-Doppeltipp loeste schon Zoom aus,
        nachlaufendes dblclick toggelte sofort zurueck auf 100%.*/
      if (Date.now() - (imgZoom148.touchZoomAt153 || 0) < 600) return;
      ev.preventDefault();
      imgZoomSet148(imgZoom148.scale > 1 ? 1 : 2);
    });
    img.addEventListener('wheel', function (ev) {
      ev.preventDefault();
      imgZoomSet148(imgZoom148.scale + (ev.deltaY < 0 ? 0.25 : -0.25));
    }, { passive: false });
    img.addEventListener('pointerdown', function (ev) {
      if (Object.keys(imgZoom148.pointers).length >= 2) return; /*153/KI8 11976 3. Finger nie*/
      imgZoom148.pointers[ev.pointerId] =
        { x: ev.clientX, y: ev.clientY };
      imgZoom148.downAt = Date.now();
      imgZoom148.downX = ev.clientX; imgZoom148.downY = ev.clientY;
      imgZoom148.moved153 = Object.keys(imgZoom148.pointers).length > 1;
      if (imgZoom148.moved153) imgZoom148.lastTap = 0;
      var ids = Object.keys(imgZoom148.pointers);
      if (ids.length === 2) {
        var a = imgZoom148.pointers[ids[0]];
        var b = imgZoom148.pointers[ids[1]];
        imgZoom148.pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
        imgZoom148.pinchScale = imgZoom148.scale;
      }
      img.classList.add('dragging148');
      try { img.setPointerCapture(ev.pointerId); } catch (e) {}
    });
    img.addEventListener('pointermove', function (ev) {
      var prev = imgZoom148.pointers[ev.pointerId];
      if (!prev) return;
      var dx = ev.clientX - prev.x, dy = ev.clientY - prev.y;
      imgZoom148.pointers[ev.pointerId] =
        { x: ev.clientX, y: ev.clientY };
      /*153/KI8 (11975): downAt/downX/downY NICHT bei jedem Move
        ueberschreiben - sonst galt langes Ziehen/Pannen beim
        Loslassen als kurzer Tipp und Doppeltipp-Zoom sprang.*/
      if (Math.hypot(ev.clientX - imgZoom148.downX,
          ev.clientY - imgZoom148.downY) >= 12)
        imgZoom148.moved153 = true;
      var ids = Object.keys(imgZoom148.pointers);
      if (ids.length === 2 && imgZoom148.pinchDist > 0) {
        var a = imgZoom148.pointers[ids[0]];
        var b = imgZoom148.pointers[ids[1]];
        var dist = Math.hypot(a.x - b.x, a.y - b.y);
        imgZoom148.scale = imgZoom148.pinchScale *
          (dist / imgZoom148.pinchDist);
        imgZoomApply148();
      } else if (ids.length === 1 && imgZoom148.scale > 1) {
        imgZoom148.x += dx; imgZoom148.y += dy;
        imgZoomApply148();
      }
    });
    function imgPointerEnd148(ev) {
      if (!imgZoom148.pointers[ev.pointerId]) return; /*153/KI8 11976 fremder/3. Finger nie*/
      var wasSingle = Object.keys(imgZoom148.pointers).length === 1 &&
        !!imgZoom148.pointers[ev.pointerId];
      delete imgZoom148.pointers[ev.pointerId];
      if (!Object.keys(imgZoom148.pointers).length)
        img.classList.remove('dragging148');
      else { /*153/KI8 11976 Pinch->1 Finger: Rest nie Tipp,
               Pinch-Basis weg (kein Zoom-Sprung beim 2. Finger)*/
        imgZoom148.moved153 = true; imgZoom148.lastTap = 0;
        imgZoom148.pinchDist = 0;
        var rest153 = imgZoom148.pointers[
          Object.keys(imgZoom148.pointers)[0]];
        imgZoom148.downX = rest153.x; imgZoom148.downY = rest153.y;
        imgZoom148.downAt = Date.now();
      }
      /*148 Doppeltipp (Touch) wie Doppeltklick, nur ohne
        Ziehen: kurzer Tipp zweimal hintereinander. */
      if (wasSingle && !imgZoom148.moved153 && /*153/KI8 11975*/
          ev.type === 'pointerup' &&
          ev.pointerType === 'touch' &&
          Date.now() - imgZoom148.downAt < 300 &&
          Math.hypot(ev.clientX - imgZoom148.downX,
            ev.clientY - imgZoom148.downY) < 12) {
        var now = Date.now();
        if (now - imgZoom148.lastTap < 350) {
          imgZoom148.lastTap = 0;
          imgZoom148.touchZoomAt153 = now; /*153/KI8 11977*/
          imgZoomSet148(imgZoom148.scale > 1 ? 1 : 2);
        } else imgZoom148.lastTap = now;
      }
    }
    img.addEventListener('pointerup', imgPointerEnd148);
    img.addEventListener('pointercancel', imgPointerEnd148);
    document.addEventListener('keydown', function (ev) {
      if (view.hidden) return;
      if (ev.key === '+' || ev.key === '=') {
        ev.preventDefault(); imgZoomSet148(imgZoom148.scale + 0.5);
      } else if (ev.key === '-') {
        ev.preventDefault(); imgZoomSet148(imgZoom148.scale - 0.5);
      } else if (ev.key === '0') {
        ev.preventDefault(); imgZoomSet148(1);
      }
    });
  })();
  $('flvc-imgview-close').addEventListener('click', closeImageViewer);
  $('flvc-imgview').addEventListener('click', function (e) {
    if (e.target === e.currentTarget) closeImageViewer();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !closeImageViewer()) {
      if (state.openSheet) closeSheets();
    }
    /* Fokus im offenen Sheet/Bild halten (aria-modal ehrlich). */
    if (e.key === 'Tab') {
      var box = !$('flvc-imgview').hidden ? $('flvc-imgview')
        : state.openSheet ? $('flvc-' + state.openSheet + '-sheet') : null;
      if (!box) return;
      var focusable = sheetFocusable(box);
      if (!focusable.length) return;
      var first = focusable[0], last = focusable[focusable.length - 1];
      /* Snapshot 65 (1953): Fokus außerhalb des Sheets (z. B. nach
         Klick auf den Hintergrund) wird wieder eingefangen statt
         hinter dem aria-modal-Sheet weiterzutabben. */
      if (focusable.indexOf(document.activeElement) === -1) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    }
  });


  /* ================= Zurück: genau ein Schritt (2551–2560) =================
     Ebenen: Räume-Liste = Anfang (0, kein eigener Eintrag, Zurück
     geht zur Shell/App), Freunde/Dating/Postfach oder Raum-Chat = 1,
     Match-Chat = 2 (Postfach darunter), Emoji-Panel/Sheet/Bild je
     +1 obenauf. Pro Ebene steht genau ein Verlaufseintrag
     {flvChat:Ebene}; Zurück (Taste/Geste) schließt nur die oberste
     Ebene. Manuelles Schließen/Wechseln gleicht den Eintrag ab
     (Microtask, damit Sheet->Sheet oder Sheet->Chat in einem Tipp
     keinen Eintrag verliert oder verdoppelt). Ist der oberste
     Eintrag nicht unserer (Shell-Menü/Sheet darüber), wird er nie
     angefasst; veraltete eigene Einträge darunter sind beim
     nächsten Zurück durchsichtig (Kette), statt eine tote
     Zurück-Pressung zu kosten. Vorwärts stellt nie einen
     geschlossenen Chat/Sheet wieder her. */
  /* BACK-CORE-START */
  var backCurrent = 0, backSuppressPops = 0, backSyncQueued = false,
    backHistoryBroken = false, backSuppressTimer = null;
  /* 4150: Unterdrückung verfällt, wenn der erwartete Pop nie
     kommt (Verlauf gekürzt) – sonst frisst sie das nächste
     echte Zurück als tote Pressung. */
  function suppressNextPop() {
    backSuppressPops++;
    clearTimeout(backSuppressTimer);
    backSuppressTimer = setTimeout(function () {
      backSuppressPops = 0;
    }, 2000);
  }
  function backUiState() {
    var view = els.friendView && !els.friendView.hidden ? 'friend'
      : !els.matchView.hidden ? 'match'
      : !els.chatView.hidden ? 'roomchat'
      : !els.friendsView.hidden ? 'friends'
      : !els.datingView.hidden ? 'dating'
      : !els.inboxView.hidden ? 'inbox' : 'rooms';
    return {
      view: view,
      sheet: !!state.openSheet,
      img: !$('flvc-imgview').hidden
    };
  }
  function backDepth(ui) {
    var base = ui.view === 'match' || ui.view === 'friend' ? 2
      : ui.view === 'rooms' ? 0 : 1;
    return base + (ui.sheet ? 1 : 0) + (ui.img ? 1 : 0);
  }
  function backTopAction(ui) {
    if (ui.img) return 'img';
    if (ui.sheet) return 'sheet';
    if (ui.view === 'friend') return 'friend';
    if (ui.view === 'match') return 'match';
    if (ui.view === 'roomchat') return 'roomchat';
    if (ui.view !== 'rooms') return 'tab';
    return null;
  }
  function performBackAction(action) {
    if (action === 'img') closeImageViewer();
    else if (action === 'sheet') closeSheets();
    else if (action === 'friend') { closeFriendVoice();
      showTab(state.friendReturnTab || 'friends'); }
    else if (action === 'match') { closeMatch(); showTab(state.matchReturnTab === 'dating' ? 'dating'
        : state.matchReturnTab === 'rooms' ? 'rooms' : 'inbox'); } /* 112/6641 */
    else if (action === 'roomchat') { showList(); loadRooms(); }
    else if (action === 'tab') showTab('rooms');
  }
  function queueBackSync() {
    if (backSyncQueued || backHistoryBroken) return;
    backSyncQueued = true;
    queueMicrotask(function () {
      backSyncQueued = false;
      syncBackHistory();
    });
  }
  function syncBackHistory() {
    if (backHistoryBroken) return;
    var desired = backDepth(backUiState());
    try {
      while (backCurrent < desired) {
        backCurrent++;
        history.pushState({ flvChat: backCurrent }, '');
      }
      if (backCurrent > desired) {
        var st = history.state;
        /* Nur den eigenen obersten Eintrag verbrauchen – ein
           Shell-Overlay darüber bleibt unangetastet (2559). */
        if (st && st.flvChat === backCurrent) {
          var steps = backCurrent - desired;
          backCurrent = desired;
          suppressNextPop();
          history.go(-steps);
        }
      }
    } catch (e) {
      /* 2560: Verlauf nicht verfügbar (z. B. Sandbox-iframe) –
         Chat bleibt voll nutzbar, nur ohne eigene Einträge. */
      backHistoryBroken = true;
    }
  }
  /* 2560: Reload mit altem eigenen Eintrag – Ansicht startet an
     der Raumliste, Eintrag ehrlich räumen statt Sackgasse. */
  try {
    if (history.state && history.state.flvChat) {
      history.replaceState(null, '');
    }
  } catch (e) { backHistoryBroken = true; }
  window.addEventListener('popstate', function (e) {
    if (backSuppressPops > 0) {
      backSuppressPops--;
      if (!backSuppressPops) clearTimeout(backSuppressTimer);
      return;
    }
    var entry = e && e.state && Number.isInteger(e.state.flvChat) &&
      e.state.flvChat > 0 ? e.state.flvChat : 0;
    if (entry > backCurrent) {
      /* Vorwärts in eine schon geschlossene Ebene: nicht
         wiederherstellen, an den Ausgangspunkt zurück (2559). */
      try { suppressNextPop(); history.back(); }
      catch (err) { backHistoryBroken = true; }
      return;
    }
    if (entry === backCurrent) {
      /* 4150: Shell-Overlay-Pop landet auf unserem Eintrag –
         darunter manuell geschlossene Ebenen jetzt verbrauchen
         statt veraltete Einträge stehen zu lassen. */
      queueBackSync();
      return;
    }
    backCurrent = entry;
    var action = backTopAction(backUiState());
    if (action) {
      performBackAction(action);
      queueBackSync(); /* veraltete Reste gleich mit verbrauchen */
      return;
    }
    /* Veralteter Eintrag (manuell unter Shell-Overlay geschlossen):
       durchsichtig weiter zurück statt toter Pressung (2559). */
    if (entry > 0) {
      try { history.back(); }
      catch (err) { backHistoryBroken = true; }
    }
  });
  /* Direktes hidden-Umschalten (Emoji beim Senden, Bildfehler …)
     ebenfalls abgleichen; Microtask legt Doppelwechsel zusammen. */
  if (typeof MutationObserver !== 'undefined') {
    var backObserver = new MutationObserver(queueBackSync);
    [els.listView, els.chatView, els.friendsView, els.datingView,
     els.inboxView, els.matchView, els.friendView,
     $('flvc-imgview')].concat(
      sheets.map(function (s) { return $('flvc-' + s + '-sheet'); })
    ).forEach(function (n) {
      if (n) backObserver.observe(n,
        { attributes: true, attributeFilter: ['hidden'] });
    });
  }
  /* BACK-CORE-END */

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
    if (codePointLen(name.replace(/[\u200c\u200d\s]/g, '')) < 3 ||
        codePointLen(name) > 60 || codePointLen(desc) > 200) {
      errBox.textContent = 'Raumname: 3 bis 60 sichtbare Zeichen, Beschreibung maximal 200 Zeichen.';
      errBox.hidden = false;
      $('flvc-create-name').focus();
      return;
    }
    /* 4945: Genaue Koordinaten nie in oeffentlichem Raumname/
       Beschreibung – ehrlich ablehnen statt speichern/zeigen. */
    if (hasCoordinates(name) || hasCoordinates(desc)) {
      errBox.textContent = 'Bitte keine genauen Koordinaten oder Standort-Links in Name/Beschreibung. Eine Stadt reicht.';
      errBox.hidden = false;
      $('flvc-create-name').focus();
      return;
    }
    errBox.hidden = true;
    var createSheetToken = state.sheetSeq;
    var createKey = null; /* auch im Fehlerpfad unten sichtbar */
    withBusy('create-room', $('flvc-create-submit'), 'Wird erstellt …', function () {
      var visEl = document.querySelector('input[name="flvc-create-vis"]:checked');
      /* 132: kein Radio = privat (Standard), nie still oeffentlich. */
      var visibility = visEl && visEl.value === 'public'
        ? 'public' : 'private';
      var maxMembers = num($('flvc-create-max') && $('flvc-create-max').value);
      /* Snapshot 54 (859): gleicher Entwurf = gleicher Schlüssel bis
         Server-Erfolg, Retry nach Timeout erstellt keinen Doppel-Raum. */
      createKey = JSON.stringify([name, desc, visibility, maxMembers]);
      if (!state.pendingCreateRooms[createKey]) {
        var createKeys = Object.keys(state.pendingCreateRooms);
        if (createKeys.length >= 20) delete state.pendingCreateRooms[createKeys[0]];
        state.pendingCreateRooms[createKey] = clientMsgId();
      }
      var clientRoomId = state.pendingCreateRooms[createKey];
      return checkTextModeration(name + '\n' + desc, 'chat').then(function () {
      return api('/chat-rooms', { method: 'POST',
        body: { name: name, description: desc, visibility: visibility,
                max_members: maxMembers != null ? maxMembers : 200,
                client_room_id: clientRoomId } })
        .then(function (data) {
          var room = data.room || {};
          /* 4949: Gelieferte client_room_id muss dieser Entwurf
             sein – sonst kein fremder Raum als 'erstellt' offen. */
          if ((data.client_room_id != null &&
               String(data.client_room_id) !== String(clientRoomId)) ||
              (room.client_room_id != null &&
               String(room.client_room_id) !== String(clientRoomId)))
            throw actionMismatchError();
          delete state.pendingCreateRooms[createKey];
          /* 101/5542: Erstell-Antwort normalisieren (Flags roh
             wuerden z. B. room_banned:"false" als Bann zeigen),
             Name/Beschreibung aus dem Entwurf als Fallback. */
          room = normalizeRoomListEntry(Object.assign({}, room,
            { joined: true, name: room.name || name,
              description: room.description || desc,
              visibility: room.visibility || visibility }));
          if ($('flvc-create-name').value.trim() === name) $('flvc-create-name').value = '';
          if ($('flvc-create-desc').value.trim() === desc) $('flvc-create-desc').value = '';
          $('flvc-create-name').dispatchEvent(new Event('input'));
          $('flvc-create-desc').dispatchEvent(new Event('input'));
          /* 132: naechste Gruppe startet wieder privat (Standard),
             ausser waehrend des Erstellens wurde neu gewaehlt. */
          var visNow = document.querySelector(
            'input[name="flvc-create-vis"]:checked');
          if (!visNow || visNow.value === visibility) {
            var privEl = document.querySelector(
              'input[name="flvc-create-vis"][value="private"]');
            if (privEl) privEl.checked = true;
          }
          closeSheets('create', createSheetToken);
          toast(data && isTrue(data.duplicate)
            ? 'Chatraum „' + (cleanDisplayText(room.name || name, 80) || 'Chatraum') + '“ war schon erstellt.'
            : 'Chatraum „' + (cleanDisplayText(room.name || name, 80) || 'Chatraum') + '“ erstellt.');
          loadRooms();
          /* 3458: Nur mit echter, widerspruchsfreier ID öffnen. */
          if (validId(room.id) != null &&
              !conflictingIds([room.id, room.room_id]) &&
              state.tab === 'rooms' && !els.listView.hidden) openRoom(room);
        });
      });
    }).catch(function (err) {
      /* Konflikt: Schlüssel verbraucht, nächster Versuch neu. */
      if (err.code === 'client_room_conflict' && createKey) delete state.pendingCreateRooms[createKey];
      if (createSheetToken !== state.sheetSeq) { toast(err.message); return; }
      errBox.textContent = safeUserMessage(err.message);
      errBox.hidden = false;
    });
  });

  /* ================= Teilnehmer ================= */
  function renderMembers() {
    var memberTotal = Math.max(state.members.length,
      state.room ? (count(state.room.member_count) || 0) : 0);
    /*145/9933: Gruppeninfo zeigt den Gruppennamen oben.*/
    els.membersTitle.textContent =
      (cleanDisplayText(state.room && state.room.name, 80) || 'Gruppe') +
      (memberTotal ? ' · ' + memberTotal + ' Teilnehmer' : '');
    els.membersTitle.title = els.membersTitle.textContent;
    els.members.replaceChildren();
    if (!state.members.length) {
      els.members.appendChild(el('p', 'flvc-note',
        state.membersError
          ? 'Teilnehmerliste konnte nicht geladen werden: ' + safeUserMessage(state.membersError)
          : 'Teilnehmerliste gerade nicht verfügbar. Bitte öffne den Raum erneut.'));
      var retryMembers = el('button', 'flvc-btn primary', 'Erneut versuchen');
      retryMembers.type = 'button';
      retryMembers.addEventListener('click', function () {
        loadMessages(false).then(renderMembers, renderMembers);
      });
      els.members.appendChild(retryMembers);
      return;
    }
    var order = { owner: 0, moderator: 1, member: 2 }; /* 2153: ownLabel unten */
    /* 123/7702: Mitglieder-Suche wie ueberall Umlaut-/
       Akzent-Faltung + @-Normalisierung ("mueller"/
       "@max" fanden Müller/Max hier sonst nie). */
    var q = foldSearchText(normalizeSearchQuery(state.membersQuery));
    var sorted = state.members.filter(function (m) {
      if (!q) return true;
      return foldQueryMatch([nameOf(m),
        usernameLabel(m.username)], q);
    }).sort(function (a, b) {
      return (ownLabel(order, a.role) !== '' ? ownLabel(order, a.role) : 3) -
             (ownLabel(order, b.role) !== '' ? ownLabel(order, b.role) : 3) ||
        nameOf(a).localeCompare(nameOf(b), 'de');
    });
    /* Snapshot 60: Auch bei Suche ehrlich sagen, dass nur die
       geladenen Teilnehmer durchsucht werden (Liste ist gekappt) –
       „kein Treffer“ darf keine nicht geladene Person verstecken. */
    if (memberTotal > state.members.length) {
      els.members.appendChild(el('p', 'flvc-note', q
        ? 'Suche nur in den geladenen ' + state.members.length + ' von ' +
          memberTotal + ' Teilnehmern – weitere können fehlen.'
        : 'Zeigt ' + state.members.length + ' von ' + memberTotal + ' Teilnehmern.'));
    }
    /*153/KI14 (12031/12032): eigene Rolle/Rechte ehrlich oben +
      Mitglied einladen direkt hier (vorher nur versteckt im
      Raum-Menue), nur fuer Ersteller/Raum-Mod/Admin. */
    var myRole153 = state.me && state.me.global
      ? 'Du schaust als Moderation zu (kein Teilnehmer).'
      : state.me && state.me.role === 'owner'
      ? 'Du bist Inhaber: einladen, Moderatoren, entfernen, sperren.'
      : state.me && state.me.role === 'moderator'
      ? 'Du bist Raum-Moderator: einladen, entfernen, sperren.'
      : state.me
      ? 'Du bist Teilnehmer: schreiben und Sprachnachrichten senden.'
      : '';
    if (myRole153) els.members.appendChild(el('p', 'flvc-note', myRole153));
    if (canManageAccess()) {
      var invite153 = el('button', 'flvc-btn primary', '➕ Mitglied einladen');
      invite153.type = 'button';
      invite153.addEventListener('click', function () { openManage(); });
      els.members.appendChild(invite153);
    }
    if (!sorted.length) {
      els.members.appendChild(el('p', 'flvc-note',
        'Kein Teilnehmer passt zu deiner Suche.'));
      return;
    }
    sorted.forEach(function (member) {
      var row = el('div', 'flvc-member');
      row.appendChild(avatar(member, true));
      var who = el('div', 'flvc-member-who');
      var mine = !!(state.me && String(member.user_id) === String(state.me.id));
      who.appendChild(nameButton(member, nameOf(member) + (mine ? ' (du)' : '')));
      var sub = [];
      if (usernameLabel(member.username)) sub.push(usernameLabel(member.username));
      if (member.joined_at) sub.push('dabei seit ' + dayLabel(member.joined_at));
      if (isTrue(member.blocked_by_me)) sub.push('von dir blockiert');
      if (sub.length) who.appendChild(el('span', null, sub.join(' · ')));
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
  if (els.roomName && els.roomName.parentElement) {
    els.roomName.parentElement.style.cursor = 'pointer';
    els.roomName.parentElement.setAttribute('role', 'button');
    els.roomName.parentElement.setAttribute('aria-label',
      'Gruppeninfo und Mitglieder anzeigen');
    els.roomName.parentElement.tabIndex = 0; /* 118/7242 Tastatur */
    els.roomName.parentElement.addEventListener('click', function () {
      if (state.room && els.membersOpen) els.membersOpen.click();
    });
    els.roomName.parentElement.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        if (state.room && els.membersOpen) els.membersOpen.click();
      }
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
      ctx.kind === 'room' ? cleanDisplayText(state.room && state.room.name, 80) || 'Raum' : ctx.name;

    if (ctx.kind === 'room') {
      if (state.room && state.room.joined) /*153*/
        appendPrefActions153(list, {
          key: chatPrefKey153('group', state.room.id),
          name: cleanDisplayText(state.room.name, 80) || 'Raum' });
      list.appendChild(actionButton('👥 Teilnehmer anzeigen', null, false, function () {
        renderMembers(); openSheet('members');
      }));
      if (canManageAccess()) {
        list.appendChild(actionButton('✉️ Zugang verwalten',
          'Personen einladen, Anfragen und gesperrte Personen sehen.', false, function () {
          openManage();
        }));
      } else if (canModerate()) {
        /* Globaler Moderator: kein Zugang verwalten, aber gesperrte
           Personen sehen/entsperren darf er (Backend canModerate). */
        list.appendChild(actionButton('⛔ Gesperrte Personen',
          'Für diesen Raum gesperrte Personen sehen und entsperren.', false, function () {
          openManage();
        }));
      }
      if (isOwner() || isAdmin()) {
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
                ? '„' + cleanDisplayText(state.room.name, 80) + '“ wird privat. Bestehende Mitglieder bleiben im Raum.'
                : '„' + cleanDisplayText(state.room.name, 80) + '“ wird öffentlich, jeder kann beitreten.',
              toPrivate ? 'Ja, privat' : 'Ja, öffentlich',
              function () { return setVisibility(toPrivate ? 'private' : 'public'); });
          }));
      }
      if (!isOwner()) {
        list.appendChild(actionButton('🚩 Raum melden',
          'An Moderation/Admin.' /* 133 */, false, function () {
          openReport({ kind: 'room', userId: null, name: cleanDisplayText(state.room.name, 80), messageId: null });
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
              'Du verlässt „' + cleanDisplayText(state.room.name, 80) + '“. Deine bisherigen Nachrichten bleiben im Raum.',
              'Ja, verlassen', leaveRoom);
          }));
      }
      if (isOwner() || isAdmin()) {
        list.appendChild(actionButton('🗑️ Raum löschen',
          'Der Raum und alle Nachrichten werden endgültig gelöscht.', true, function () {
            closeSheets();
            confirmAction('Raum endgültig löschen?',
              '„' + cleanDisplayText(state.room.name, 80) + '“ und alle Nachrichten darin werden endgültig gelöscht. Das kann nicht rückgängig gemacht werden.',
              'Ja, löschen', deleteRoom);
          }));
      }
    } else if (ctx.userId == null) {
      if (ctx.kind === 'message' && canModerate()) {
        list.appendChild(actionButton('🗑️ Nachricht löschen (Moderation)',
          'Die Nachricht (inkl. Bild) wird für alle entfernt.', true, function () {
          closeSheets();
          confirmAction('Nachricht löschen?', 'Diese Nachricht wird für alle im Raum gelöscht.',
            'Ja, löschen', function () { return deleteMessage(ctx); });
        }));
      } else {
        list.appendChild(el('p', 'flvc-note', 'Für diese Nachricht sind keine Aktionen verfügbar.'));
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
      /* Snapshot 59: Schon blockierte Raum-Teilnehmer (Mitglieder-
         liste zeigt sie markiert) entblocken statt erneut blockieren
         – wie im Personen-Menü/-Profil seit Snapshot 58. */
      if (blockedIdSet()[String(ctx.userId)]) {
        list.appendChild(actionButton('✅ Entblocken',
          'Nachrichten wieder sichtbar. Folgen/Matches bleiben beendet.' /* 133 */,
          false, function (b) {
            unblockPerson(ctx.userId, ctx.name, b, function () {
              closeSheets();
            });
          }));
      } else {
        list.appendChild(actionButton('⛔ Blockieren',
          'Nachrichten ausgeblendet, Match-Chat zu.' /* 133 */, true, function () {
          closeSheets();
          confirmAction('Person blockieren?',
            '„' + ctx.name + '“ wird überall blockiert. Match/Folgen enden. Aufheben: Freunde → Blockiert.' /* 133 */,
            'Ja, blockieren', function () { return blockUser(ctx); });
        }));
      }
      if (ctx.kind === 'message' && canModerate()) {
        list.appendChild(actionButton('🗑️ Nachricht löschen (Moderation)',
          'Die Nachricht (inkl. Bild) wird für alle entfernt.', true, function () {
          closeSheets();
          confirmAction('Nachricht löschen?',
            'Diese Nachricht von „' + ctx.name + '“ wird für alle im Raum gelöscht.',
            'Ja, löschen', function () { return deleteMessage(ctx); });
        }));
      }
      // Entfernen nur für Inhaber/Moderator, nie den Inhaber selbst,
      // Moderatoren entfernen nur normale Teilnehmer (Inhaber/Admin
      // dürfen auch Raum-Moderatoren entfernen, wie im Backend).
      var mayRemove = canModerate() && ctx.role !== 'owner' &&
        (isOwner() || isAdmin() || ctx.role !== 'moderator');
      if ((isOwner() || isAdmin()) && ctx.kind === 'member' && ctx.role !== 'owner') {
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
            '„' + ctx.name + '“ wird aus „' + cleanDisplayText(state.room.name, 80) + '“ entfernt.',
            'Ja, entfernen', function () { return removeUser(ctx); });
        }));
        list.appendChild(actionButton('⛔ Entfernen und sperren',
          'Die Person kann diesem Raum nicht wieder beitreten.', true, function () {
          closeSheets();
          confirmAction('Entfernen und sperren?',
            '„' + ctx.name + '“ wird aus „' + cleanDisplayText(state.room.name, 80) + '“ entfernt und für diesen Raum gesperrt.',
            'Ja, sperren', function (reason) { return removeUser(ctx, true, reason); },
            { reason: true });
        }));
      }
    }
    openSheet('action');
  }
  els.roomMenuOpen.addEventListener('click', function () {
    openActionMenu({ kind: 'room' });
  });

  /*148/10236+10238: Passwort/Kennwort nie in Meldung/
     Support senden (Moderation braucht es nie). Nur
     eindeutige Muster, normaler Text ("Passwort vergessen")
     bleibt erlaubt. */
  function hasSecretText148(text) {
    return /\b(passwort|kennwort|password|sicherheitsantwort|otp|einmalcode)\b\s*(?:ist|lautet|heißt|heisst|[:=])\s*\S+/i
      .test(String(text || '')) ||
      /\b(?:bearer|authorization)\s*[:=]?\s*\S+/i.test(String(text || ''));
  }
  /* ================= Melden ================= */
  function openReport(ctx) {
    /* 101/5546: Raum beim Oeffnen festhalten – ein Raumwechsel
       waehrend offenem Formular darf die Meldung nicht in den
       falschen Raum schicken. */
    if ((ctx.kind === 'message' || ctx.kind === 'member' ||
         ctx.kind === 'room') && ctx.roomId == null && state.room)
      ctx = Object.assign({}, ctx, { roomId: state.room.id });
    /*149/10327: Neues Melde-Ziel startet leer - alte
      Ergaenzung/Grund einer abgebrochenen Meldung darf
      nie an eine andere Person/Raum mitgesendet werden. */
    if (state.reportCtx !== ctx) {
      $('flvc-report-reason').value = '';
      $('flvc-report-note').value = '';
    }
    state.reportCtx = ctx;
    $('flvc-report-who').textContent = ctx.textId != null
      ? 'Du meldest eine Textnachricht von „' + ctx.name + '“.' +
        (ctx.kind === 'match' ? ' (Match-Chat)' : ' (Freunde-Chat)')
      : ctx.voiceId != null
      ? 'Du meldest eine Sprachnachricht von „' + ctx.name + '“.' +
        (ctx.kind === 'match' ? ' (Match-Chat)'
          : ctx.kind === 'friend' ? ' (Freunde-Chat)'
          : ctx.kind === 'activity' ? ' (Kommentar)' : ' (Chatraum)')
      : ctx.kind === 'message'
      ? 'Du meldest eine Nachricht von „' + ctx.name + '“ in diesem Raum.'
      : ctx.kind === 'room'
        ? 'Du meldest den Raum „' + ctx.name + '“.'
        : ctx.kind === 'dating'
          ? 'Du meldest das Dating-Profil von „' + ctx.name + '“.'
          : ctx.kind === 'match'
            ? 'Du meldest „' + ctx.name + '“ aus eurem Match-Chat.'
            : ctx.kind === 'friend'
              ? 'Du meldest das Profil von „' + ctx.name + '“.'
              : 'Du meldest „' + ctx.name + '“ in diesem Raum.';
    $('flvc-report-error').hidden = true;
    openSheet('report');
  }
  $('flvc-report-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var ctx = state.reportCtx;
    if (!ctx) return;
    var inRoom = ctx.kind === 'message' || ctx.kind === 'member' || ctx.kind === 'room';
    var reportRoomId = inRoom
      ? (ctx.roomId != null ? ctx.roomId
         : state.room ? state.room.id : null) : null; /* 4745/101 */
    if (inRoom && validId(reportRoomId) == null) {
      var errBoxR = $('flvc-report-error');
      errBoxR.textContent = 'Dieser Raum konnte nicht sicher zugeordnet werden. Bitte Raum erneut öffnen und erneut melden.';
      errBoxR.hidden = false;
      return;
    }
    /* 102/5646: Meldung nur mit echter Ziel-/Nachrichten-ID –
       kaputt wird ehrlich abgelehnt statt an die API geschickt. */
    if ((ctx.kind !== 'room' && validId(ctx.userId) == null) ||
        (ctx.messageId != null && validId(ctx.messageId) == null)) {
      var errBoxId = $('flvc-report-error');
      errBoxId.textContent = 'Diese Meldung konnte nicht sicher zugeordnet werden. Bitte Ansicht aktualisieren und erneut melden.';
      errBoxId.hidden = false;
      return;
    }
    var reason = $('flvc-report-reason').value;
    var note = $('flvc-report-note').value.trim();
    /* 4444: Voice-ID fuer die Moderation in details (message_id
       ist die Text-Nachrichten-FK und darf keine Voice-ID sein).
       Gesamtlaenge bleibt <=500, Ergaenzung wird nicht gekuerzt,
       sondern ehrlich abgelehnt, wenn sie nicht mehr passt. */
    /* 100/5446: Kaputte Voice-ID nie still als Profil-Meldung
       ohne Voice-Bezug senden. */
    if ((ctx.voiceId != null && validId(ctx.voiceId) == null) ||
        (ctx.textId != null && validId(ctx.textId) == null)) {
      var errBoxV = $('flvc-report-error');
      errBoxV.textContent = 'Diese Nachricht konnte nicht sicher zugeordnet werden. Bitte Ansicht aktualisieren und erneut melden.';
      errBoxV.hidden = false;
      return;
    }
    /* 100/5443: Keine genauen Koordinaten in der Ergaenzung. */
    if (hasCoordinates(note)) {
      var errBoxC = $('flvc-report-error');
      errBoxC.textContent = 'Bitte keine genauen Koordinaten in der Ergänzung. Beschreibe kurz, was passiert ist.';
      errBoxC.hidden = false;
      $('flvc-report-note').focus();
      return;
    }
    /* 130/8409: Freund-Text-ID ist keine messages-FK, darum
       wie Voice als Kennung in den Details (Match-Text laeuft
       ueber die echte message_id). */
    var voicePrefix = ctx.voiceId != null && validId(ctx.voiceId) != null
      ? '[Sprachnachricht #' + validId(ctx.voiceId) + '] '
      : ctx.textId != null && validId(ctx.textId) != null
      ? '[Textnachricht #' + validId(ctx.textId) + '] ' : '';
    if (voicePrefix && codePointLen(voicePrefix + note) > 500) {
      var errBox0 = $('flvc-report-error');
      errBox0.textContent = 'Ergänzung zu lang für diese Meldung (max. 500 Zeichen inkl. Kennung).';
      errBox0.hidden = false;
      $('flvc-report-note').focus();
      return;
    }
    note = voicePrefix + note;
    var errBox = $('flvc-report-error');
    if (codePointLen(note) > 500) { /* 2360: nicht still kürzen */
      errBox.textContent = 'Ergänzung: maximal 500 Zeichen.';
      errBox.hidden = false;
      $('flvc-report-note').focus();
      return;
    }
    if (!reason || ['harassment', 'spam', 'sexual_content',
        'scam', 'fake_profile', 'underage_suspected', 'other']
        .indexOf(reason) === -1) { /*148 Allowlist wie Select*/
      errBox.textContent = 'Bitte wähle einen Grund aus.';
      errBox.hidden = false;
      $('flvc-report-reason').focus();
      return;
    }
    if (hasSecretText148(note)) { /*148*/
      errBox.textContent = 'Bitte kein Passwort/Kennwort in die Ergänzung schreiben. Es wurde nichts gesendet.';
      errBox.hidden = false;
      $('flvc-report-note').focus();
      return;
    }
    errBox.hidden = true;
    var reportSheetToken = state.sheetSeq;
    withBusy('report', $('flvc-report-submit'), 'Wird gesendet …', function () {
      var request = inRoom
        ? api('/chat-rooms/' + encodeURIComponent(reportRoomId) + '/report', { /* 101/5546 */
            method: 'POST',
            body: {
              reported_user_id: idNum(ctx.userId),
              message_id: ctx.messageId != null ? idNum(ctx.messageId) : null,
              reason: reason, details: note || null
            }
          })
        : api('/report', {
            method: 'POST',
            body: {
              target_user_id: idNum(ctx.userId),
              context: ctx.kind === 'dating' ? 'dating'
                : ctx.kind === 'match' ||
                  ((ctx.kind === 'friend' || ctx.kind === 'activity') &&
                   (ctx.voiceId != null || ctx.textId != null))
                  ? 'chat' : 'profile',
              message_id: ctx.messageId != null ? idNum(ctx.messageId) : null,
              reason: reason, details: note || null
            }
          });
      return request.then(function (data) {
        /* 4745: Gelieferte Ziel-/Raum-/Nachrichten-ID muss diese
           Meldung meinen – sonst kein „gesendet“, Formular bleibt. */
        if ((ctx.userId != null && !actionIdMatches(data,
              ['target_user_id', 'reported_user_id', 'reported_id'],
              ctx.userId)) ||
            (reportRoomId != null && !actionIdMatches(data,
              ['room_id', 'chat_room_id'], reportRoomId)) ||
            (ctx.messageId != null && !actionIdMatches(data,
              ['message_id', 'reported_message_id'], ctx.messageId)) ||
            /* 99/5346: Voice-Echo muss diese Sprachnachricht sein. */
            (ctx.voiceId != null && validId(ctx.voiceId) != null &&
             !actionIdMatches(data,
              ['voice_id', 'voice_message_id', 'reported_voice_id'],
              validId(ctx.voiceId))) ||
            conflictingIds([data && data.id, data && data.report_id]))
          throw actionMismatchError();
        /* Nur das eigene Formular leeren/schliessen, kein neueres. */
        if (state.reportCtx === ctx) {
          $('flvc-report-reason').value = '';
          $('flvc-report-note').value = '';
          state.reportCtx = null;
          closeSheets('report', reportSheetToken);
        }
        toast(data && isTrue(data.duplicate)
          ? 'Diese Meldung liegt der Moderation / dem Admin bereits vor.'
          : 'Danke, deine Meldung wurde an die Moderation / den Admin gesendet.');
      });
    }).catch(function (err) {
      if (state.reportCtx !== ctx || reportSheetToken !== state.sheetSeq) {
        toast(err.message); return;
      }
      errBox.textContent = safeUserMessage(err.message);
      errBox.hidden = false;
    });
  });

  /* ================= Bestätigen + Raum-Aktionen ================= */
  function confirmAction(title, text, okLabel, fn, opts) {
    $('flvc-confirm-title').textContent = title;
    $('flvc-confirm-text').textContent = text;
    var ok = $('flvc-confirm-ok');
    ok.textContent = okLabel;
    /* Optionaler Grund (z. B. Sperre): wird in der Sperrliste
       angezeigt, serverseitig moderiert, max. 200 Zeichen. */
    var reasonWrap = $('flvc-confirm-reason-wrap');
    var reasonInput = $('flvc-confirm-reason');
    if (reasonWrap && reasonInput) {
      reasonWrap.hidden = !(opts && opts.reason);
      reasonInput.value = '';
    }
    state.confirmFn = fn;
    openSheet('confirm');
  }
  $('flvc-confirm-cancel').addEventListener('click', function () {
    closeSheets();
  });
  $('flvc-confirm-ok').addEventListener('click', function () {
    var fn = state.confirmFn;
    if (!fn) { closeSheets(); return; }
    var reasonInput = $('flvc-confirm-reason');
    var reason = reasonInput && !$('flvc-confirm-reason-wrap').hidden
      ? reasonInput.value.trim() : '';
    if (codePointLen(reason) > 200) { /* 2360: nicht still kürzen */
      toast('Sperrgrund: maximal 200 Zeichen.');
      if (reasonInput) reasonInput.focus();
      return;
    }
    if (reason && hasCoordinates(reason)) { /* 100/5443 */
      toast('Bitte keine genauen Koordinaten im Sperrgrund.');
      if (reasonInput) reasonInput.focus();
      return;
    }
    var confirmSheetToken = state.sheetSeq;
    withBusy('confirm', $('flvc-confirm-ok'), 'Bitte warten …', function () {
      return Promise.resolve(fn(reason)).then(function () {
        closeSheets('confirm', confirmSheetToken);
      });
    }).catch(function (e) { toast(e.message); });
  });

  function leaveRoom() {
    var room = state.room;
    return api('/chat-rooms/' + encodeURIComponent(room.id) + '/leave', { method: 'POST', body: {} })
      .then(function (data) {
        if (!roomEchoMatches(data, room.id)) throw actionMismatchError();
        clearChatPref155(chatPrefKey153('group', room.id)); /*155*/
        toast('Du hast „' + (cleanDisplayText(room.name, 80) || 'Chatraum') + '“ verlassen.'); /* 2459 */
        if (state.room && String(state.room.id) === String(room.id)) showList(true); /* 129/8307 */
        return loadRooms();
      });
  }
  function deleteRoom() {
    var room = state.room;
    return api('/chat-rooms/' + encodeURIComponent(room.id), { method: 'DELETE' })
      .then(function (data) {
        if (!roomEchoMatches(data, room.id) ||
            !actionIdMatches(data, ['deleted_room_id', 'deleted_id'], room.id))
          throw actionMismatchError();
        clearChatPref155(chatPrefKey153('group', room.id)); /*155*/
        toast('Chatraum „' + (cleanDisplayText(room.name, 80) || 'Chatraum') + '“ wurde gelöscht.'); /* 2459 */
        if (state.room && String(state.room.id) === String(room.id)) showList(true); /* 129/8307 */
        return loadRooms();
      });
  }
  /* Snapshot 55: Block gilt sofort ueberall – Nachrichten, Mitglieder-
     Markierung, Dating-Karten, Postfach inkl. Badge, Freunde/Anfragen
     inkl. Badge und Aktivitaeten. Server blendet zusaetzlich aus. */
  function applyBlockEverywhere(userId, name) {
    var uid = String(userId);
    /*155/13131: Block beendet Einzel-/Match-Chat echt -
      Archiv/Stumm/Markiert nicht fuer spaeter aufheben
      (Liste raeumte nur, Chat-Menues nicht). Match-IDs
      vor dem Filtern unten einsammeln. */
    clearChatPref155(chatPrefKey153('single', userId));
    if (Array.isArray(state.inbox))
      state.inbox.forEach(function (c) {
        if (c && c.user && String(c.user.id) === uid)
          clearChatPref155(chatPrefKey153('match', c.match_id));
      });
    if (state.match && state.match.user &&
        String(state.match.user.id) === uid)
      clearChatPref155(
        chatPrefKey153('match', state.match.match_id));
    state.blockedIdsLocal[uid] = Date.now();
    if (name) state.blockedLocalNames[uid] = name;
    delete state.unblockedLocal[uid]; /* frischer Block schlägt Entblock-Marke */
    if (Array.isArray(state.blocks) &&
        !state.blocks.some(function (b) {
          return String(b.user_id != null ? b.user_id : b.id) === uid;
        })) {
      state.blocks.push({ user_id: userId, display_name: name });
    }
    state.messages = state.messages.filter(function (m) {
      var drop = String(m.user_id) === uid;
      if (drop) delete state.seenIds[String(m.id)];
      return !drop;
    });
    state.roomVoice = state.roomVoice.filter(function (m) {
      return String(m.user_id) !== uid;
    });
    /* Person bleibt Raum-Teilnehmer (Server listet sie mit
       blocked_by_me) – nur markieren statt kurz verschwinden. */
    state.members.forEach(function (m) {
      if (String(m.user_id) === uid) m.blocked_by_me = true;
    });
    state.datingCards = state.datingCards.filter(function (c) {
      return String(c.id) !== uid;
    });
    if (Array.isArray(state.inbox)) {
      var removedUnread = 0;
      state.inbox = state.inbox.filter(function (c) {
        var drop = !!(c.user && String(c.user.id) === uid);
        if (drop) {
          removedUnread += count(c.unread) || 0;
        }
        return !drop;
      });
      if (removedUnread) {
        state.inboxUnread = Math.max(0,
          (count(state.inboxUnread) || 0) - removedUnread);
        updateInboxBadge();
      }
      if (state.inboxLoaded) renderInbox();
    }
    if (state.friends) {
      ['friends', 'following', 'followers'].forEach(function (k) {
        state.friends[k] = (state.friends[k] || []).filter(function (x) {
          /* 5049: id statt user_id darf nicht stehen bleiben. */
          return String(x.user_id != null ? x.user_id : x.id) !== uid;
        });
      });
    }
    if (state.followRequests) {
      ['incoming', 'outgoing'].forEach(function (k) {
        state.followRequests[k] = (state.followRequests[k] || [])
          .filter(function (x) {
            return String(x.user_id != null ? x.user_id : x.id) !== uid;
          });
      });
      if (!(state.friendsErrors && state.friendsErrors.requests)) {
        /* '+' der vollen Server-Seite bleibt: hinter der Kappung
           können weitere Anfragen stehen. */
        setFriendsBadge(state.followRequests.incoming.length,
          state.friendsBadgePlus);
      }
    }
    if (state.friends) renderFriends();
    if (state.activity && Array.isArray(state.activity.items)) {
      var removedUnreadAct = 0;
      var actReadAt = parseDate(state.activity.readAt);
      state.activity.items = state.activity.items.filter(function (it) {
        /* 3553: Akteur auch verschachtelt (actor/user) erkennen. */
        var aid = activityActorId(it);
        var drop = aid != null && aid !== -1 && String(aid) === uid;
        if (drop) {
          var created = parseDate(it.created_at);
          if (!actReadAt || (created && created.getTime() > actReadAt.getTime()))
            removedUnreadAct++;
        }
        return !drop;
      });
      if (removedUnreadAct) {
        /* Badge ehrlich senken statt Ungelesene der blockierten
           Person weiter zu zählen. */
        state.activityUnread = Math.max(0,
          (count(state.activityUnread) || 0) - removedUnreadAct);
        state.activity.unread = Math.max(0,
          (count(state.activity.unread) || 0) - removedUnreadAct);
        updateInboxBadge();
      }
      renderActivity();
    }
    /* 5049: Premium-Likes-Zeile auch bei Block aus Profil/Menü
       sofort weg, nicht nur nach Swipe-Rueckkehr (4948). */
    document.querySelectorAll('[data-flvc-like-user]').forEach(
      function (row) {
        if (row.getAttribute('data-flvc-like-user') === uid) row.remove();
      });
    if (state.matchNoticeId != null &&
        String(state.matchNoticeId) === uid) {
      state.matchNotice = null; state.matchNoticeId = null;
      if ($('flvc-dating-cards')) renderDatingCards();
    }
    /* Offene Suchtreffer (Personen/Einladen) dürfen die blockierte
       Person nicht weiter mit Folgen-/Einladen-Knopf zeigen. */
    if (els.peopleSearch &&
        codePointLen(normalizeSearchQuery(els.peopleSearch.value)) >= 2)
      refreshPeopleSearch();
    else if (els.peopleResults) els.peopleResults.replaceChildren();
    refreshInviteSearch();
    /* Snapshot 61: Offenes Profil sofort ohne Details, nicht erst
       wenn der Badge-Lauf die Blockliste erfolgreich nachlädt. */
    if (state.openSheet === 'person' && state.personProfileCurrent &&
        String(personIdOf(state.personProfileCurrent)) === uid) {
      renderPersonProfile(state.personProfileCurrent);
    }
    if (state.openSheet === 'manage') loadManageLists();
    if (state.room) { updateRoomMeta(); renderMembers(); renderMessages(false); }
    /* Snapshot 58: Raumliste sofort mitziehen (Ersteller-Chip und
       Beitritts-Knöpfe der blockierten Person verschwinden). */
    if (state.roomsLoaded && !state.roomsError) renderRooms();
    if ($('flvc-dating-cards')) renderDatingCards();
    if (state.match && state.match.user &&
        String(state.match.user.id) === uid) closeMatch(true);
    if (state.friend && state.friend.user &&
        String(state.friend.user.id) === uid) closeFriendVoice(true); /* 129/8307 */
    if (Array.isArray(state.friendThreads)) {
      state.friendThreads = state.friendThreads.filter(function (t) {
        return !!(t && t.user && String(t.user.id) !== uid); /* 101/5546 */
      });
      state.friendUnread = state.friendThreads.reduce(function (s, t) {
        return s + (count(t.unread_count) || 0);
      }, 0);
      updateInboxBadge();
    }
    /* Snapshot 59: Raum-Badge echt nachzählen – Ungelesene der
       blockierten Person stehen sonst weiter in unread_count/Badge
       (loadBadges zählt Räume nicht). Bei aktiver Suche ist der
       ungefilterte Stand unbekannt statt falsch exakt. */
    if (state.query.trim()) state.roomsBadgeSum = null;
    loadRooms();
    /* Snapshot 57: Badges immer echt nachzählen. Lokale Abzüge
       sehen nur geladene/sichtbare Einträge – ohne geladenes
       Postfach/Aktivitäten oder hinter einer Kappung blieben
       Ungelesene der blockierten Person sonst in der Badge. */
    loadBadges();
  }
  function blockUser(ctx) {
    /* Snapshot 61: Block teilt den Personen-Schlüssel mit
       Folgen/Anfrage/Swipe – keine widersprüchlichen Doppel. */
    if (state.busy['person-' + ctx.userId]) {
      toast('Für diese Person läuft schon eine Aktion. Bitte kurz warten.');
      return Promise.resolve();
    }
    return withBusy('person-' + ctx.userId, null, null, function () {
      return blockUserInner(ctx);
    });
  }
  function blockUserInner(ctx) {
    /* Snapshot 56: Block gilt überall – auch aus einem Raum heraus
       beendet er Match + Folgen (POST /block). Nur falls dieser Weg
       abgelehnt wird (z. B. Erwachsenen-Prüfung), greift der reine
       Raum-Block; lokal wird die Person trotzdem überall entfernt
       und Postfach/Dating filtern sie beim Laden heraus. */
    return api('/block', { method: 'POST', body: { target_user_id: idNum(ctx.userId) } })
      .catch(function (e) {
        /* KI4 (4031): Fallback nur bei Ablehnung der Route/Person
           (400/403/404/422), nicht bei Auth (401), Rate-Limit
           (429), Serverfehler/Timeout – keine Limit-Umgehung,
           kein unklarer Stand als Erfolg. */
        if (!e || [400, 403, 404, 422].indexOf(e.status) === -1) throw e;
        return api('/chat-rooms/blocks',
          { method: 'POST', body: { target_user_id: idNum(ctx.userId) } });
      })
      .then(function (data) {
        if (!actionIdMatches(data, ['blocked_user_id', 'blocked_id', 'target_user_id'], ctx.userId))
          throw actionMismatchError();
        toast(data && (isTrue(data.duplicate) || isTrue(data.already_blocked) || data.changed === false)
          ? '„' + ctx.name + '“ war schon blockiert.'
          : '„' + ctx.name + '“ wurde blockiert.');
        applyBlockEverywhere(ctx.userId, ctx.name);
        return loadMessages(false).catch(function () {});
      });
  }
  function setVisibility(visibility) {
    var roomId = state.room.id;
    return api('/chat-rooms/' + encodeURIComponent(roomId) + '/visibility', {
      method: 'POST', body: { visibility: visibility }
    }).then(function (data) {
      /* 4143: Antwort muss diesen Raum und die gewünschte
         Sichtbarkeit meinen – sonst kein „jetzt privat“. */
      var respRoom = data && data.room;
      if ((respRoom && !actionIdMatches(respRoom, ['id', 'room_id'], roomId)) ||
          (respRoom && respRoom.visibility != null &&
            respRoom.visibility !== visibility) ||
          (respRoom && 'is_private' in respRoom &&
            isTrue(respRoom.is_private) !== (visibility === 'private')) ||
          (data && data.visibility != null &&
            data.visibility !== visibility)) {
        loadRooms();
        throw actionMismatchError();
      }
      if (state.room && String(state.room.id) === String(roomId)) {
        /* 101/5542: Antwort-Flags ueber Detail-Merge, nicht roh
           (joined/room_banned:"false" wuerde sonst wahr wirken). */
        if (data.room && typeof data.room === 'object' &&
            !Array.isArray(data.room)) {
          var respRoom = data.room;
          state.room = Object.assign({},
            mergeRoomDetail(state.room, respRoom), {
            is_private: isTrue(respRoom.is_private) ||
              respRoom.visibility === 'private' ||
              (!('is_private' in respRoom) &&
               !('visibility' in respRoom) &&
               visibility === 'private')
          });
        }
        else state.room.is_private = visibility === 'private';
        updateRoomMeta();
      }
      /* Snapshot 75 (2957): ohne Wechsel ehrlich sagen. */
      toast(data && data.changed === false
        ? (visibility === 'private' ? 'Raum war schon privat. 🔒' : 'Raum war schon öffentlich. 🌍')
        : visibility === 'private' ? 'Raum ist jetzt privat. 🔒' : 'Raum ist jetzt öffentlich. 🌍');
      loadRooms();
    });
  }
  function deleteMessage(ctx) {
    var roomId = state.room.id;
    return api('/chat-rooms/' + encodeURIComponent(roomId) +
      '/messages/' + encodeURIComponent(ctx.messageId), { method: 'DELETE' })
      .then(function (data) {
        /* 4143: Nur die gemeldete Nachricht als gelöscht zeigen. */
        if (!actionIdMatches(data, ['deleted_message_id', 'message_id'],
              ctx.messageId)) throw actionMismatchError();
        if (!state.room || String(state.room.id) !== String(roomId)) return;
        state.messages = state.messages.map(function (m) {
          return String(m.id) === String(ctx.messageId)
            ? Object.assign({}, m, { deleted: true, body: '', image: null }) : m;
        });
        renderMessages(false);
        /* Snapshot 75 (2958): schon geloescht ehrlich melden. */
        toast(data && isTrue(data.already_deleted)
          ? 'Nachricht war schon gelöscht.' : 'Nachricht gelöscht.');
      });
  }
  function setModerator(ctx, makeMod) {
    var roomId = state.room.id;
    return api('/chat-rooms/' + encodeURIComponent(roomId) +
      '/moderators/' + encodeURIComponent(ctx.userId),
      { method: makeMod ? 'POST' : 'DELETE', body: makeMod ? {} : undefined })
      .then(function (data) {
        /* 4143: Person + Rolle müssen zur Aktion passen (Creator-
           Altrolle ehrlich statt Moderator-Erfolg vortäuschen). */
        if (!actionIdMatches(data, ['user_id', 'target_user_id'], ctx.userId) ||
            (data && data.role != null &&
              data.role !== (makeMod ? 'moderator' : 'member'))) {
          if (state.room && String(state.room.id) === String(roomId))
            loadMessages(false).catch(function () {});
          throw actionMismatchError();
        }
        toast(data && data.changed === false
          ? (makeMod ? '„' + ctx.name + '“ war schon Raum-Moderator.'
                     : '„' + ctx.name + '“ war schon kein Raum-Moderator mehr.')
          : makeMod ? '„' + ctx.name + '“ ist jetzt Raum-Moderator.'
                    : 'Moderator-Rechte von „' + ctx.name + '“ entfernt.');
        if (state.room && String(state.room.id) === String(roomId)) {
          return loadMessages(false).catch(function () {});
        }
      });
  }
  function removeUser(ctx, ban, reason) {
    var roomId = state.room.id;
    return api('/chat-rooms/' + encodeURIComponent(roomId) +
      '/members/' + encodeURIComponent(ctx.userId) + '/remove', {
      method: 'POST',
      body: { ban: !!ban, reason: ban && reason ? reason : undefined }
    }).then(function (data) {
      /* KI4 (4034): Bann nur als Erfolg, wenn Server genau diese
         Person und banned passend zur Aktion meldet. */
      if (!actionIdMatches(data, ['removed_user_id', 'banned_user_id', 'target_user_id'], ctx.userId) ||
          (data && data.banned != null && isTrue(data.banned) !== !!ban)) {
        if (state.room && String(state.room.id) === String(roomId))
          loadMessages(false).catch(function () {});
        throw actionMismatchError();
      }
      toast(ban ? '„' + ctx.name + '“ wurde entfernt und für diesen Raum gesperrt.'
                : '„' + ctx.name + '“ wurde aus dem Raum entfernt.');
      if (!state.room || String(state.room.id) !== String(roomId)) return;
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
    row.appendChild(avatar(person, true));
    var who = el('div', 'flvc-member-who');
    who.appendChild(nameButton(person, nameOf(person)));
    if (usernameLabel(person.username)) who.appendChild(el('span', null, usernameLabel(person.username)));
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
  /*145/9934: Aktionen hinter kleinem ... statt 48px Dauer-
     Knoepfen in jeder Bubble. Offen-Stand bleibt ueber
     Auto-Live-Re-Render, gedeckelt, Funktionen echt.*/
  function msgActions145(kind, id, actions, whoLabel) {
    if (!actions || !actions.childNodes.length || id == null)
      return null;
    var key = kind + ':' + String(id);
    var open = !!state.msgActionsOpen145[key];
    actions.hidden = !open;
    var b = el('button', 'flvc-msg-menu', '⋯');
    b.type = 'button';
    b.setAttribute('aria-label',
      'Aktionen zur Nachricht von ' + whoLabel);
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    b.addEventListener('click', function () {
      var nowOpen = !state.msgActionsOpen145[key];
      if (nowOpen) {
        var keys = Object.keys(state.msgActionsOpen145);
        if (keys.length >= 100)
          delete state.msgActionsOpen145[keys[0]];
        state.msgActionsOpen145[key] = true;
      } else delete state.msgActionsOpen145[key];
      actions.hidden = !nowOpen;
      b.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
    });
    return b;
  }
  /* Snapshot 60: Sichtbare Suchtreffer nach einer Aktion frisch
     laden, statt veraltete Folgen-/Einladen-Knöpfe stehen zu lassen. */
  function refreshPeopleSearch() {
    if (els.peopleSearch &&
        codePointLen(normalizeSearchQuery(els.peopleSearch.value)) >= 2)
      els.peopleSearch.dispatchEvent(new Event('input'));
  }
  function refreshInviteSearch() {
    if (state.openSheet !== 'manage') return; /* Sheet-Öffnen leert die Suche */
    var s = $('flvc-invite-search');
    if (s && codePointLen(normalizeSearchQuery(s.value)) >= 2)
      s.dispatchEvent(new Event('input'));
  }
  function openManage() {
    if (!state.room) return;
    /* Globaler Moderator sieht hier nur die gesperrten Personen;
       Einladen/Anfragen bleiben Ersteller/Raum-Mod/Admin. */
    var manageAccess = canManageAccess();
    $('flvc-manage-title').textContent =
      manageAccess ? 'Zugang verwalten' : '⛔ Gesperrte Personen';
    ['flvc-manage-invite-block', 'flvc-invite-head', 'flvc-invite-list',
     'flvc-request-head', 'flvc-request-list'].forEach(function (id) {
      var node = $(id);
      if (node) node.hidden = !manageAccess;
    });
    $('flvc-invite-search').value = '';
    $('flvc-invite-results').replaceChildren(
      el('p', 'flvc-note', 'Tippe mindestens 2 Zeichen – gesucht wird am Anfang von Name oder Benutzername.'));
    openSheet('manage');
    loadManageLists();
  }
  /* Snapshot 85 (3954): Beitrittsanfrage/Einladung einer explizit
     unberechtigten, minderjaehrigen oder blockierten Person ist
     nicht freigebbar – vorher stand ein toter „Freigeben“-Knopf
     da (Server lehnt ab). Ablehnen/Zurueckziehen bleibt moeglich,
     die Bannliste (Entbannen) ist bewusst nicht betroffen. */
  function managePersonIneligible(person) {
    if (!person || typeof person !== 'object') return true;
    if (explicitlyIneligible(person) || ageOutOfRange(person)) return true;
    return ['blocked_by_me', 'is_blocked', 'blocked',
      'has_blocked_me', 'blocked_me'].some(function (k) {
        return nestedFlagTrue(person, k);
      });
  }
  function dedupeByUserId(list) {
    /* Snapshot 79 (3359): Nur echte IDs – "__proto__"/1.5 sind
       keine Personen und keine Aktionen wert. */
    var seen = Object.create(null);
    return (Array.isArray(list) ? list : []).map(function (x) {
      if (!x || typeof x !== 'object') return null;
      var pid = validId(x.user_id != null ? x.user_id : x.id);
      if (pid == null) return null;
      if (conflictingIds([x.user_id, x.id]) ||
          nestedIdConflict(x, pid)) return null; /* 3558 */
      return Object.assign({}, x, { user_id: pid });
    }).filter(function (x) {
      if (!x || seen[String(x.user_id)]) return false;
      seen[String(x.user_id)] = true; return true;
    });
  }
  function loadManageLists() {
    if (!state.room) return;
    var seq = ++state.manageSeq; /* alte Antwort darf neuere nicht ueberschreiben */
    var roomId = state.room.id;
    var inviteBox = $('flvc-invite-list');
    var requestBox = $('flvc-request-list');
    var banBox = $('flvc-ban-list');
    /* 100/5445: Echte Listen gleichen Raums beim Aktualisieren
       behalten (Fehler loescht sie nicht), fremder Raum nie. */
    var keepInvite = inviteBox.dataset.roomId === String(roomId) &&
      !!inviteBox.querySelector('.flvc-member');
    var keepRequest = requestBox.dataset.roomId === String(roomId) &&
      !!requestBox.querySelector('.flvc-member');
    if (!keepInvite)
      inviteBox.replaceChildren(el('p', 'flvc-note', 'Wird geladen …'));
    if (!keepRequest)
      requestBox.replaceChildren(el('p', 'flvc-note', 'Wird geladen …'));
    if (banBox && !(state.bansRoomId === String(roomId) &&
        state.bansLoaded.length))
      banBox.replaceChildren(el('p', 'flvc-note', 'Wird geladen …'));
    if (canManageAccess()) api('/chat-rooms/' + encodeURIComponent(roomId) + '/invites').then(function (data) {
      if (seq !== state.manageSeq || !state.room || String(state.room.id) !== String(roomId)) return;
      if (!Array.isArray(data.invites)) throw unexpectedError();
      inviteBox.dataset.roomId = String(roomId);
      inviteBox.replaceChildren();
      var invites = dedupeByUserId(data.invites);
      /* Snapshot 60: Eingeladene merken, damit die Einlade-Suche
         nach einem Neuladen keinen zweiten Einladen-Knopf zeigt. */
      Object.keys(state.invitedLocal).forEach(function (k) {
        if (k.indexOf(roomId + ':') === 0) delete state.invitedLocal[k];
      });
      invites.forEach(function (person) {
        state.invitedLocal[roomId + ':' + person.user_id] = true;
      });
      /* Snapshot 74 (2853): Server-truncated statt 200er-Raterei. */
      var invitesRawCapped = typeof data.truncated === 'boolean'
        ? data.truncated
        : Array.isArray(data.invites) && data.invites.length >= 200;
      if (!invites.length) {
        inviteBox.appendChild(el('p', 'flvc-note', 'Keine offenen Einladungen.'));
        return;
      }
      if (invitesRawCapped) inviteBox.appendChild(el('p', 'flvc-note',
        'Zeigt höchstens die ersten 200 offenen Einladungen – weitere können fehlen.'));
      var blockedInvites = blockedIdSet();
      invites.forEach(function (person) {
        var inviteButtons = [];
        /* Snapshot 58: Blockierte Eingeladene ehrlich markieren –
           Zurückziehen bleibt die richtige Aktion. */
        if (blockedInvites[String(person.user_id)]) {
          inviteButtons.push(el('span', 'flvc-role', '⛔ Blockiert'));
        } else if (managePersonIneligible(person)) { /* 3954 */
          inviteButtons.push(el('span', 'flvc-role', '⛔ Nicht berechtigt'));
        }
        inviteButtons.push(
          smallBtn('Zurückziehen', 'ghost', function (btn) {
            withBusy('invite-' + roomId + '-' + person.user_id, btn, '…', function () {
              return api('/chat-rooms/' + encodeURIComponent(roomId) + '/invites/' +
                encodeURIComponent(person.user_id), { method: 'DELETE' })
                .then(function (data) {
                  if (!actionIdMatches(data,
                        ['invite_removed_user_id', 'user_id'], person.user_id))
                    throw actionMismatchError();
                  delete state.invitedLocal[roomId + ':' + person.user_id];
                  toast('Einladung an „' + nameOf(person) + '“ zurückgezogen.');
                  loadManageLists(); refreshInviteSearch();
                });
            }).catch(function (e) { toast(e.message); loadManageLists(); });
          }));
        inviteBox.appendChild(personRow(person, inviteButtons));
      });
    }).catch(function (e) {
      if (seq !== state.manageSeq || !state.room || String(state.room.id) !== String(roomId)) return;
      if (keepInvite) {
        toast('Einladungen gerade nicht aktualisierbar: ' + e.message +
          ' Angezeigt wird der letzte bekannte Stand.');
        return;
      }
      inviteBox.replaceChildren(el('p', 'flvc-note', safeUserMessage(e.message)),
        smallBtn('Erneut versuchen', 'ghost', function () { loadManageLists(); }));
    });
    if (canManageAccess()) api('/chat-rooms/' + encodeURIComponent(roomId) + '/join-requests').then(function (data) {
      if (seq !== state.manageSeq || !state.room || String(state.room.id) !== String(roomId)) return;
      if (!Array.isArray(data.join_requests)) throw unexpectedError();
      requestBox.dataset.roomId = String(roomId);
      requestBox.replaceChildren();
      var requests = dedupeByUserId(data.join_requests);
      var requestsRawCapped = typeof data.truncated === 'boolean'
        ? data.truncated
        : Array.isArray(data.join_requests) &&
          data.join_requests.length >= 200;
      if (!requests.length) {
        requestBox.appendChild(el('p', 'flvc-note', 'Keine offenen Beitrittsanfragen.'));
        return;
      }
      if (requestsRawCapped) requestBox.appendChild(el('p', 'flvc-note',
        'Zeigt höchstens die ersten 200 offenen Beitrittsanfragen – weitere können fehlen.'));
      var blockedRequests = blockedIdSet();
      requests.forEach(function (person) {
        /* Snapshot 58: Freigabe einer blockierten Person lehnt der
           Server ab (Block mit Ersteller/Moderation) – keinen toten
           Freigeben-Knopf zeigen, Ablehnen bleibt möglich. */
        var requestButtons = blockedRequests[String(person.user_id)]
          ? [el('span', 'flvc-role', '⛔ Blockiert')]
          : managePersonIneligible(person) /* 3954 */
          ? [el('span', 'flvc-role', '⛔ Nicht berechtigt')]
          : [smallBtn('Freigeben', 'primary', function (btn) {
              decideRequest(roomId, person, 'approve', btn);
            })];
        requestButtons.push(smallBtn('Ablehnen', 'ghost', function (btn) {
          decideRequest(roomId, person, 'reject', btn);
        }));
        requestBox.appendChild(personRow(person, requestButtons));
      });
    }).catch(function (e) {
      if (seq !== state.manageSeq || !state.room || String(state.room.id) !== String(roomId)) return;
      if (keepRequest) {
        toast('Beitrittsanfragen gerade nicht aktualisierbar: ' +
          e.message + ' Angezeigt wird der letzte bekannte Stand.');
        return;
      }
      requestBox.replaceChildren(el('p', 'flvc-note', safeUserMessage(e.message)),
        smallBtn('Erneut versuchen', 'ghost', function () { loadManageLists(); }));
    });
    loadBans(false);
  }
  /* Sperrliste seitenweise (Server limit/offset): auch die 101.
     gesperrte Person bleibt entsperrbar. */
  function loadBans(append, btn) {
    if (!state.room) return Promise.resolve();
    var roomId = state.room.id;
    var seq = state.manageSeq;
    var banBox = $('flvc-ban-list');
    if (!banBox) return Promise.resolve();
    var offset = append ? state.bansOffset : 0;
    var keepBans = !append && state.bansRoomId === String(roomId) &&
      state.bansLoaded.length > 0; /* 100/5446 */
    if (!append && !keepBans) {
      state.bansLoaded = []; state.bansOffset = 0; state.bansHasMore = false;
      state.bansNoNewPages = 0;
      banBox.replaceChildren(el('p', 'flvc-note', 'Wird geladen …'));
    }
    if (btn) { btn.disabled = true; btn.textContent = 'Lädt …'; }
    return api('/chat-rooms/' + encodeURIComponent(roomId) +
        '/bans?limit=100&offset=' + offset).then(function (data) {
        if (seq !== state.manageSeq || !state.room ||
            String(state.room.id) !== String(roomId)) return;
        if (!Array.isArray(data.bans)) throw unexpectedError();
        var raw = data.bans;
        if (!append) { /* erst Erfolg ersetzt den Altstand */
          state.bansLoaded = []; state.bansNoNewPages = 0;
          state.bansRoomId = String(roomId);
        }
        state.bansOffset = offset + raw.length;
        var known = Object.create(null);
        state.bansLoaded.forEach(function (b) { known[String(b.user_id)] = true; });
        var freshBans = dedupeByUserId(raw).filter(function (b) {
          return !known[String(b.user_id)];
        });
        state.bansLoaded = state.bansLoaded.concat(freshBans);
        state.bansNoNewPages = freshBans.length
          ? 0 : state.bansNoNewPages + 1;
        state.bansHasMore = (typeof data.has_more === 'boolean'
          ? data.has_more : raw.length >= 100) &&
          state.bansNoNewPages < 3; /* 2853 */
        renderBans(roomId);
      }).catch(function (e) {
      if (seq !== state.manageSeq || !state.room ||
          String(state.room.id) !== String(roomId)) return;
      if (append || keepBans) {
        toast('Sperrliste gerade nicht aktualisierbar: ' + e.message +
          (keepBans ? ' Angezeigt wird der letzte bekannte Stand.' : ''));
        renderBans(roomId); return;
      }
      banBox.replaceChildren(el('p', 'flvc-note', safeUserMessage(e.message)),
        smallBtn('Erneut versuchen', 'ghost', function () { loadBans(false); }));
    });
  }
  function renderBans(roomId) {
    var banBox = $('flvc-ban-list');
    if (!banBox) return;
    banBox.replaceChildren();
    if (!state.bansLoaded.length) {
      banBox.appendChild(el('p', 'flvc-note',
        'Keine gesperrten Personen in diesem Raum.'));
      return;
    }
    state.bansLoaded.forEach(function (person) {
      var row = personRow(person, [
        smallBtn('Entsperren', 'primary', function (btn) {
          withBusy('unban-' + person.user_id, btn, '…', function () {
            return api('/chat-rooms/' + encodeURIComponent(roomId) + '/members/' +
              encodeURIComponent(person.user_id) + '/unban',
              { method: 'POST', body: {} })
              .then(function (data) {
                /* KI4 (4035): Entbannen nur für gemeldete Person. */
                if (!actionIdMatches(data, ['unbanned_user_id', 'target_user_id'], person.user_id))
                  throw actionMismatchError();
                toast(data && data.was_banned === false
                  ? '„' + nameOf(person) + '“ war für diesen Raum schon entsperrt.'
                  : '„' + nameOf(person) + '“ wurde für diesen Raum entsperrt.');
                loadManageLists(); refreshInviteSearch();
              });
          }).catch(function (e) { toast(e.message); loadManageLists(); });
        })
      ]);
      var sub = el('span', null, 'Gesperrt' +
        (person.banned_at ? ' seit ' + dayLabel(person.banned_at) : '') +
        (str(person.reason).trim() ? ' · Grund: ' + cleanDisplayText(person.reason, 200) : '')); /* 2459 */
      sub.style.display = 'block';
      row.querySelector('.flvc-member-who').appendChild(sub);
      banBox.appendChild(row);
    });
    if (state.bansHasMore) {
      var more = el('button', 'flvc-btn ghost flvc-load-more',
        'Mehr gesperrte Personen laden (' + state.bansLoaded.length + ' geladen)');
      more.type = 'button';
      more.addEventListener('click', function () { loadBans(true, more); });
      banBox.appendChild(more);
    }
  }
  function decideRequest(roomId, person, verb, btn) {
    withBusy('req-' + roomId + '-' + person.user_id, btn, '…', function () {
      return api('/chat-rooms/' + encodeURIComponent(roomId) + '/join-requests/' +
        encodeURIComponent(person.user_id) + '/' + verb, { method: 'POST', body: {} })
        .then(function (data) {
          if (!actionIdMatches(data,
                [verb === 'approve' ? 'approved_user_id' : 'rejected_user_id',
                 'user_id'], person.user_id)) {
            loadManageLists();
            throw actionMismatchError();
          }
          toast(verb === 'approve'
            ? '„' + nameOf(person) + '“ ist jetzt im Raum.'
            : 'Anfrage von „' + nameOf(person) + '“ abgelehnt.');
          loadManageLists(); refreshInviteSearch();
          loadMessages(false).catch(function () {});
        });
    }).catch(function (e) {
      toast(e.message);
      loadManageLists(); /* z. B. Raum inzwischen voll: echten Stand zeigen */
    });
  }
  var inviteSearchTimer = null;
  $('flvc-invite-search').addEventListener('input', function () {
    clearTimeout(inviteSearchTimer);
    var q = normalizeSearchQuery($('flvc-invite-search').value);
    var box = $('flvc-invite-results');
    var seq = ++state.inviteSeq;
    if (codePointLen(q) < 2) { /* 2359 */
      box.replaceChildren(el('p', 'flvc-note', 'Tippe mindestens 2 Zeichen – gesucht wird am Anfang von Name oder Benutzername.'));
      return;
    }
    if (hasCoordinates(q)) { /* 100/5443 */
      box.replaceChildren(el('p', 'flvc-note',
        'Bitte keine genauen Koordinaten suchen – ein Name reicht.'));
      return;
    }
    inviteSearchTimer = setTimeout(function () {
      if (!state.room) return;
      var roomId = state.room.id;
      box.replaceChildren(el('p', 'flvc-note', 'Suche läuft …'));
      api('/chat-rooms/user-search?q=' + encodeURIComponent(q)).then(function (data) {
        if (seq !== state.inviteSeq || !state.room ||
            String(state.room.id) !== String(roomId)) return;
        if (!Array.isArray(data.users)) throw unexpectedError();
        box.replaceChildren();
        var users = dedupePeople(data.users);
        if (!users.length) {
          box.appendChild(el('p', 'flvc-note', 'Keine Person gefunden. Die Suche findet nur den Anfang von Name oder Benutzername – prüfe die Schreibweise.'));
          return;
        }
        /* Snapshot 75 (2952): Kappung aus dem Server-Flag statt
           10er-Raterei (genau 10 Treffer sind komplett); Fallback
           auf die alte Heuristik fuer Alt-Antworten ohne Flag. */
        if (typeof data.truncated === 'boolean'
            ? data.truncated
            : Array.isArray(data.users) && data.users.length >= 10) {
          box.appendChild(el('p', 'flvc-note',
            'Zeigt höchstens die ersten 10 Treffer – Suche verfeinern für mehr.'));
        }
        /* Snapshot 60: Teilnehmer-/Sperrliste kann gekappt sein –
           „Schon dabei“/„Gesperrt“ ist dann nicht für alle Treffer
           prüfbar und Einladen kann serverseitig noch scheitern. */
        var memberTotalInvite = Math.max(state.members.length,
          state.room ? (count(state.room.member_count) || 0) : 0);
        if (memberTotalInvite > state.members.length || state.bansHasMore) {
          box.appendChild(el('p', 'flvc-note',
            'Liste evtl. unvollständig – Server prüft beim Einladen.' /* 133 */));
        }
        var blockedIds = blockedIdSet();
        var bannedIds = Object.create(null);
        (state.bansLoaded || []).forEach(function (b) {
          bannedIds[String(b.user_id)] = true;
        });
        users.forEach(function (person) {
          var isMember = state.members.some(function (m) {
            return String(m.user_id) === String(person.user_id);
          });
          box.appendChild(personRow(person, [
            bannedIds[String(person.user_id)]
              ? el('span', 'flvc-role', '⛔ Für Raum gesperrt')
              : blockedIds[String(person.user_id)]
              ? el('span', 'flvc-role', '⛔ Blockiert')
              : isMember
              ? el('span', 'flvc-role', 'Schon dabei')
              : state.invitedLocal[roomId + ':' + person.user_id]
              ? el('span', 'flvc-role', 'Eingeladen')
              : smallBtn('Einladen', 'primary', function (btn) {
                  withBusy('invite-' + roomId + '-' + person.user_id, btn, 'Senden …', function () {
                    return api('/chat-rooms/' + encodeURIComponent(roomId) + '/invites', {
                      method: 'POST', body: { user_id: idNum(person.user_id) }
                    }).then(function (res) {
                      if (!actionIdMatches(res,
                            ['invited_user_id', 'user_id'], person.user_id))
                        throw actionMismatchError();
                      state.invitedLocal[roomId + ':' + person.user_id] = true;
                      toast(res && isTrue(res.refreshed)
                        ? 'Einladung an „' + nameOf(person) + '“ erneuert.'
                        : res && isTrue(res.duplicate)
                        ? '„' + nameOf(person) + '“ ist bereits eingeladen.'
                        : 'Einladung an „' + nameOf(person) + '“ gesendet.');
                      loadManageLists();
                    });
                  }).then(function () {
                    btn.disabled = true; btn.textContent = 'Eingeladen';
                  }, function (e) { toast(e.message); });
                })
          ]));
        });
      }).catch(function (e) {
        if (seq !== state.inviteSeq) return;
        box.replaceChildren(el('p', 'flvc-note', safeUserMessage(e.message)),
          smallBtn('Erneut versuchen', 'ghost', function () {
            $('flvc-invite-search').dispatchEvent(new Event('input'));
          }));
      });
    }, 300);
  });


  /* ================= Support / Bug-Reports (109/6346) =================
     Echt erreichbar aus Raeumen/Freunde/Dating/Postfach statt nur
     Hinweistext. Vertrag: POST /support/bug-reports
     {category,title,description,app_version,platform} ->
     {ok:true,bug_report:{id,category,title,description,status,
     username,is_test_bot,created_at}}; GET -> {ok:true,
     bug_reports:[...],truncated}. Erfolg nur mit passendem
     Echo, sonst bleibt der Entwurf stehen. */
  var SUPPORT_STATUS = { open: 'Offen', reviewing: 'Wird geprüft',
    fixed: 'Behoben', closed: 'Geschlossen' };
  var SUPPORT_CATS = { bug: 'Fehler (Bug)', login: 'Anmeldung / Konto',
    wallet: 'Wallet / Shop', live: 'Live', chat: 'Chat / Freunde / Dating',
    spiele: 'Spiele', profil: 'Profil', fehlerdatei: 'Fehlerdatei',
    sonstiges: 'Sonstiges' }; /* 143 Kategorie wie Backend */
  var supportSeq = 0;
  function supportNorm(v) {
    return str(v).replace(/\s+/g, ' ').trim();
  }
  function renderSupportReports(reports, truncated) {
    var box = $('flvc-support-list');
    if (!box) return;
    box.replaceChildren();
    if (!reports.length) {
      box.appendChild(el('p', 'flvc-note', 'Noch keine Meldungen.'));
      return;
    }
    reports.forEach(function (r) {
      var card = el('div', 'flvc-admin-card');
      var head = el('p', null, '#' + r.id + ' · ' +
        (ownLabel(SUPPORT_CATS, r.category) || 'Sonstiges') + ' · ' +
        (ownLabel(SUPPORT_STATUS, r.status) || 'Offen') +
        (r.created_at ? ' · ' + relativeLabel(r.created_at) : ''));
      card.appendChild(head);
      card.appendChild(el('p', null,
        cleanDisplayText(r.title, 120) || 'Ohne Titel'));
      if (str(r.description).trim()) {
        card.appendChild(el('p', 'flvc-support-desc',
          cleanMessageText(r.description)));
      }
      if (isTestBot(r)) {
        card.appendChild(el('p', 'meta',
          '🤖 Test-Bot – keine echte Person, kein Support.'));
      }
      box.appendChild(card);
    });
    if (truncated) {
      box.appendChild(el('p', 'flvc-note',
        'Nur die neuesten 100 Meldungen gezeigt.'));
    }
  }
  function loadSupportReports() {
    var box = $('flvc-support-list');
    if (!box) return Promise.resolve();
    var seq = ++supportSeq;
    box.replaceChildren(el('p', 'flvc-note', 'Meldungen werden geladen …'));
    return apiGetWithRetry('/support/bug-reports', 0,
      { timeoutMs: 6000, maxAttempt: 1 }).then(function (data) { /*142*/
      if (seq !== supportSeq || state.openSheet !== 'support') return;
      if (!Array.isArray(data.bug_reports)) throw unexpectedError();
      var seen = Object.create(null);
      var reports = data.bug_reports.filter(function (r) {
        if (!r || validId(r.id) == null || seen[String(r.id)] ||
            conflictingIds([r.id, r.bug_report_id])) return false;
        seen[String(r.id)] = true; return true;
      });
      renderSupportReports(reports, isTrue(data.truncated));
    }).catch(function (e) {
      if (seq !== supportSeq || state.openSheet !== 'support') return;
      box.replaceChildren(
        el('p', 'flvc-note', safeUserMessage(e.message)),
        smallBtn('Erneut versuchen', 'ghost', loadSupportReports));
    });
  }
  function openSupport() {
    var err = $('flvc-support-error');
    if (err) err.hidden = true;
    openSheet('support');
    loadSupportReports();
  }
  document.querySelectorAll('.flvc-support-open').forEach(function (b) {
    b.addEventListener('click', openSupport);
  });
  var supportForm = $('flvc-support-form');
  if (supportForm) {
    supportForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var cat = $('flvc-support-category').value;
      var title = $('flvc-support-subject').value.trim();
      var desc = $('flvc-support-description').value.trim();
      var err = $('flvc-support-error');
      var fail = function (msg) {
        err.textContent = safeUserMessage(msg);
        err.hidden = false;
      };
      err.hidden = true;
      if (!ownLabel(SUPPORT_CATS, cat)) {
        fail('Bitte eine Art auswählen. Es wurde nichts gesendet.');
        return;
      }
      if (codePointLen(title) < 3 || codePointLen(title) > 120) {
        fail('Bitte kurzen Titel eingeben (3–120 Zeichen). Es wurde nichts gesendet.');
        return;
      }
      if (codePointLen(desc) < 5 || codePointLen(desc) > 2000) {
        fail('Bitte den Fehler beschreiben (5–2000 Zeichen). Es wurde nichts gesendet.');
        return;
      }
      if (hasCoordinates(title) || hasCoordinates(desc)) {
        fail('Bitte keine genauen Koordinaten in die Meldung schreiben. Es wurde nichts gesendet.');
        return;
      }
      if (hasSecretText148(title) || hasSecretText148(desc)) { /*148*/
        fail('Bitte kein Passwort/Kennwort in die Meldung schreiben. Es wurde nichts gesendet.');
        return;
      }
      /*148/10238: Idempotency-Key stabil fuer genau diesen
        Text (Retry nach verlorener Antwort = kein Duplikat);
        erst Erfolg oder Textaenderung gibt einen neuen Key.
        147 erzeugte ihn bei jedem Absenden neu. */
      var supportSig148 = cat + '\n' + title + '\n' + desc;
      if (!supportForm._idem148 ||
          supportForm._idemSig148 !== supportSig148) {
        supportForm._idemSig148 = supportSig148;
        supportForm._idem148 = 'chat-support-' +
          Date.now().toString(36) + '-' +
          Math.random().toString(36).slice(2, 10);
      }
      var payload = { category: cat, title: title, description: desc,
        app_version: '2027.01.02-152', /*150 einmal*/
        platform: /Android/i.test(navigator.userAgent || '')
          ? 'Android' : /iPhone|iPad/i.test(navigator.userAgent || '')
          ? 'iOS' : 'Web',
        idempotency_key: supportForm._idem148 };
      withBusy('support-send', $('flvc-support-submit'),
        'Wird gesendet …', function () {
        return api('/support/bug-reports',
          { method: 'POST', body: payload }).then(function (data) {
          var rep = data && data.bug_report;
          /* Echo muss meine Meldung sein, sonst kein Erfolg. */
          /* 147: Fehlerdatei wird serverseitig scrubbt -
             Echo darf dann abweichen (Meldung steht in DB,
             UI sagte sonst 'nicht gesendet' + Retry-Duplikat). */
          var fehlerEcho147 = rep
            && rep.category === 'fehlerdatei'
            && (payload.category === 'fehlerdatei'
              || /^(?:flivanto\s+)?fehler(?:datei|liste)\b/i
                .test(title));
          if (!rep || validId(rep.id) == null ||
              (!fehlerEcho147 && rep.category !== payload.category) ||
              (!fehlerEcho147
                && supportNorm(rep.title) !== supportNorm(title)) ||
              (!fehlerEcho147
                && supportNorm(rep.description)
                  !== supportNorm(desc))) {
            throw new Error('Der Support hat die Meldung nicht ' +
              'bestätigt – dein Text bleibt stehen.');
          }
          $('flvc-support-subject').value = '';
          $('flvc-support-description').value = '';
          supportForm._idem148 = null; /*148 naechste Meldung neu*/
          supportForm._idemSig148 = null;
          toast('✅ Meldung #' + rep.id + ' gesendet – Status: ' +
            (ownLabel(SUPPORT_STATUS, rep.status) || 'Offen') + '.');
          loadSupportReports();
        });
      }).catch(function (e) { fail(e.message); });
    });
  }

  /* ================= Admin/Moderation: Meldungen ================= */
  var REASON_LABELS = {
    harassment: 'Beleidigung/Belästigung', spam: 'Spam/Werbung',
    sexual_content: 'Unangemessener Inhalt', scam: 'Betrug/Täuschung',
    fake_profile: 'Fake-Profil', underage_suspected: 'Verdacht: minderjährig',
    other: 'Sonstiges'
  };
  els.adminOpen.addEventListener('click', function () {
    /* 4747: Auch programmatischer Klick oeffnet ohne bestaetigtes
       Recht nichts (Knopf ist dann versteckt). */
    if (!state.canModerateGlobal) { els.adminOpen.hidden = true; return; }
    openSheet('admin');
    loadAdminReports();
  });
  /* Meldungen seitenweise (Server limit/offset, aelteste zuerst):
     ohne Pagination waeren Meldungen ab Nr. 101 unsichtbar.
     Alle vier Status einsehbar, Erledigte/Verworfene wieder in
     Pruefung holbar. Sperren direkt aus der Meldung (auch wenn
     die Person den Raum schon verlassen hat). */
  function loadAdminReports(append, btn) {
    if (!state.canModerateGlobal) { /* 4747 */
      els.adminOpen.hidden = true;
      if (state.openSheet === 'admin') closeSheets();
      return Promise.resolve();
    }
    var status = state.adminReportStatus;
    var seq = append ? state.adminSeq : ++state.adminSeq;
    var offset = append ? state.adminReportsOffset : 0;
    var keepReports = !append &&
      state.adminReportsStatusLoaded === status &&
      state.adminReports.length > 0; /* 100/5446 */
    if (!append && !keepReports) {
      state.adminReports = []; state.adminReportsOffset = 0;
      state.adminReportsHasMore = false; state.adminNoNewPages = 0;
      renderAdminReports(true);
    }
    if (btn) { btn.disabled = true; btn.textContent = 'Lädt …'; }
    return api('/chat-rooms/admin/reports?status=' +
        encodeURIComponent(status) + '&limit=100&offset=' + offset)
        .then(function (data) {
          if (seq !== state.adminSeq || status !== state.adminReportStatus) return;
          if (!Array.isArray(data.reports)) throw unexpectedError();
          var raw = data.reports;
          if (!append) {
            state.adminReports = []; state.adminNoNewPages = 0;
            state.adminReportsStatusLoaded = status;
          }
          state.adminReportsOffset = offset + raw.length;
          var known = Object.create(null);
          state.adminReports.forEach(function (r) { known[String(r.id)] = true; });
          var freshReports = raw.filter(function (r) {
            /* Snapshot 60: Doppel-ID auch innerhalb derselben
               Seite nur einmal (known sofort mitführen).
               Snapshot 79 (3359): Nur echte Meldungs-IDs.
               Snapshot 82 (3656): ID-Konflikte (Meldung/Raum/
               gemeldete Person/Melder/Nachricht) oder Status
               ≠ angefragtem Tab sind Fake/Altstand – Sperren/
               Öffnen/Aktion träfe sonst Raum/Person falsch
               bzw. eine schon geschlossene Meldung. */
            if (!r || validId(r.id) == null || known[String(r.id)] ||
                conflictingIds([r.id, r.report_id]) ||
                conflictingIds([r.room_id, r.room && r.room.id,
                  r.room && r.room.room_id]) ||
                conflictingIds([r.reported_user_id,
                  r.reported_user && r.reported_user.id,
                  r.reported_user && r.reported_user.user_id]) ||
                conflictingIds([r.reporter_id,
                  r.reporter && r.reporter.id,
                  r.reporter && r.reporter.user_id]) ||
                conflictingIds([r.message_id,
                  r.message && r.message.id,
                  r.message && r.message.message_id]) ||
                (r.status != null && r.status !== status)) return false;
            known[String(r.id)] = true; return true;
          });
          state.adminReports = state.adminReports.concat(freshReports);
          state.adminNoNewPages = freshReports.length
            ? 0 : state.adminNoNewPages + 1;
          state.adminReportsHasMore =
            (typeof data.has_more === 'boolean'
              ? data.has_more : raw.length >= 100) &&
            state.adminNoNewPages < 3; /* 2853 */
          renderAdminReports(false);
        }).catch(function (e) {
      if (seq !== state.adminSeq || status !== state.adminReportStatus) return;
      if (append || keepReports) {
        toast('Meldungen gerade nicht aktualisierbar: ' + e.message +
          (keepReports ? ' Angezeigt wird der letzte bekannte Stand.' : ''));
        renderAdminReports(false); return;
      }
      var box = $('flvc-admin-list');
      box.replaceChildren(adminChips(),
        el('p', 'flvc-note', safeUserMessage(e.message)),
        smallBtn('Erneut versuchen', 'ghost', function () { loadAdminReports(); }));
    });
  }
  function adminChips() {
    var chips = el('div', 'flvc-filters');
    chips.setAttribute('role', 'group');
    chips.setAttribute('aria-label', 'Meldungen filtern');
    [['open', 'Offen'], ['reviewing', 'In Prüfung'],
     ['actioned', 'Erledigt'], ['dismissed', 'Verworfen']].forEach(function (f) {
      var b = el('button', 'flvc-filter' +
        (state.adminReportStatus === f[0] ? ' on' : ''), f[1]);
      b.type = 'button';
      b.setAttribute('aria-pressed',
        state.adminReportStatus === f[0] ? 'true' : 'false');
      b.addEventListener('click', function () {
        state.adminReportStatus = f[0]; loadAdminReports();
      });
      chips.appendChild(b);
    });
    return chips;
  }
  function renderAdminReports(loading) {
    var box = $('flvc-admin-list');
    var status = state.adminReportStatus;
    box.replaceChildren(adminChips());
    if (loading) {
      box.appendChild(el('p', 'flvc-note', 'Meldungen werden geladen …'));
      return;
    }
    var reports = state.adminReports;
    if (!reports.length) {
      box.appendChild(el('p', 'flvc-note',
        status === 'reviewing' ? 'Keine Meldungen in Prüfung.'
        : status === 'actioned' ? 'Keine erledigten Meldungen.'
        : status === 'dismissed' ? 'Keine verworfenen Meldungen.'
        : 'Keine offenen Meldungen. 🎉'));
      return;
    }
    box.appendChild(el('p', 'flvc-note', reports.length +
      (reports.length === 1 ? ' Meldung geladen' : ' Meldungen geladen') +
      (state.adminReportsHasMore ? ' – mehr verfügbar.' : '.')));
    reports.forEach(function (r) {
      var card = el('article', 'flvc-admin-card');
      var reportedPerson = r.reported_user || r.reporter;
      if (reportedPerson) {
        var adminHead = el('div', 'flvc-admin-head');
        adminHead.appendChild(avatar(reportedPerson, true));
        adminHead.appendChild(nameButton(reportedPerson,
          nameOf(reportedPerson) +
          (r.reported_user ? ' (gemeldet)' : ' (meldet)')));
        card.appendChild(adminHead);
      }
      card.appendChild(el('p', null,
        '🚩 ' + (ownLabel(REASON_LABELS, r.reason) || 'Sonstiges') +
        ' · Raum „' + (cleanDisplayText(r.room && r.room.name, 80) || 'Chatraum') + '“' +
        (r.room && r.room.visibility === 'private' ? ' (privat)' : '')));
      card.appendChild(el('p', 'meta',
        'Gemeldet von ' + nameOf(r.reporter) +
        (r.reported_user ? ' · Gemeldet: ' + nameOf(r.reported_user) : ' · Raum-Meldung') +
        (r.created_at ? ' · ' + dayLabel(r.created_at) + ' ' + timeLabel(r.created_at) : '')));
      if (r.message) {
        card.appendChild(el('p', null, isTrue(r.message.deleted)
          ? 'Nachricht bereits gelöscht.'
          : 'Nachricht: ' + (cleanDisplayText(r.message.body, 500) || '(nur Bild)') + /* 2459 */
            (isTrue(r.message.has_image) ? ' [mit Bild]' : '')));
      }
      if (str(r.details).trim()) card.appendChild(el('p', null, 'Ergänzung: ' + cleanDisplayText(r.details, 500))); /* 2459 */
      var actions = el('div', 'flvc-admin-actions');
      (status === 'reviewing'
        ? [['actioned', 'Erledigt (Maßnahme)', 'primary'],
           ['dismiss', 'Verwerfen', 'danger']]
        : status === 'open'
          ? [['reviewing', 'In Prüfung', 'ghost'],
             ['actioned', 'Erledigt (Maßnahme)', 'primary'],
             ['dismiss', 'Verwerfen', 'danger']]
          : [['reviewing', 'Wieder in Prüfung', 'primary']]).forEach(function (cfg) {
        actions.appendChild(smallBtn(cfg[1], cfg[2], function (btn) {
          withBusy('admin-report-' + r.id, btn, '…', function () {
            return api('/chat-rooms/admin/reports/' + encodeURIComponent(r.id) + '/action', {
              method: 'POST', body: { action: cfg[0] }
            }).then(function (data) {
              /* 4143: Gemeldeter Status muss die Entscheidung sein. */
              var wantStatus = cfg[0] === 'dismiss' ? 'dismissed' : cfg[0];
              if (!actionIdMatches(data, ['report_id'], r.id) ||
                  (data && data.status != null &&
                    data.status !== wantStatus)) {
                loadAdminReports();
                throw actionMismatchError();
              }
              toast('Meldung aktualisiert.');
              loadAdminReports();
            });
          }).catch(function (e) { toast(e.message); });
        }));
      });
      if (r.room && validId(r.room.id) != null) { /* 3359 */
        actions.appendChild(smallBtn('Raum öffnen', 'ghost', function () {
          closeSheets();
          openRoom({ id: r.room.id, name: r.room.name, joined: false,
                     /* 100/5446: Admin-Modus AN sofort aktiv statt
                        grau bis zum Detail-Poll. */
                     can_send_voice: state.isAdminGlobal,
                     is_private: r.room.visibility === 'private' });
        }));
      }
      /* Sperren auch ohne Mitgliedschaft (Backend members/:id/ban). */
      if (r.room && validId(r.room.id) != null && r.reported_user &&
          validId(r.reported_user.id) != null &&
          (status === 'open' || status === 'reviewing')) {
        actions.appendChild(smallBtn('⛔ Person für Raum sperren', 'danger', function () {
          var roomId = r.room.id, userId = r.reported_user.id;
          var who = nameOf(r.reported_user);
          closeSheets();
          confirmAction('Person für Raum sperren?',
            '„' + who + '“ wird aus „' + (cleanDisplayText(r.room.name, 80) || 'Chatraum') +
            '“ entfernt und kann diesem Raum nicht wieder beitreten. ' +
            'Entsperren geht später über Zugang verwalten → Gesperrte Personen.',
            'Ja, sperren', function (reason) {
              return api('/chat-rooms/' + encodeURIComponent(roomId) +
                '/members/' + encodeURIComponent(userId) + '/ban', {
                method: 'POST', body: { reason: reason || undefined }
              }).then(function (data) {
                /* KI4 (4035): Admin-Bann nur mit Person + banned:true. */
                if (!actionIdMatches(data, ['removed_user_id', 'banned_user_id', 'target_user_id'], userId) ||
                    (data && data.banned != null && !isTrue(data.banned)))
                  throw actionMismatchError();
                toast('„' + who + '“ wurde für den Raum gesperrt.');
              });
            }, { reason: true });
        }));
      }
      card.appendChild(actions);
      box.appendChild(card);
    });
    if (state.adminReportsHasMore) {
      var more = el('button', 'flvc-btn ghost flvc-load-more',
        'Mehr Meldungen laden (' + reports.length + ' geladen)');
      more.type = 'button';
      more.addEventListener('click', function () { loadAdminReports(true, more); });
      box.appendChild(more);
    }
  }

  /* ================= Liste: Suche / Aktualisieren / Zurück ================= */
  var searchTimer = null;
  function syncSearchClear() {
    if (els.searchClear) els.searchClear.hidden = !els.search.value;
  }
  if (els.searchClear) els.searchClear.addEventListener('click', function () {
    clearTimeout(searchTimer); /* 122/7609 kein Doppel-Load */
    els.search.value = ''; state.query = ''; syncSearchClear();
    renderRooms(); loadRooms(); els.search.focus(); /* 114/6843 */
  });
  els.search.addEventListener('search', function () { /*153/KI8 11972*/
    els.search.dispatchEvent(new Event('input')); });
  els.search.addEventListener('input', function () {
    syncSearchClear();
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      state.query = els.search.value;
      /* 116/7042: Einzel-/Match-Zeilen sofort lokal filtern,
         nicht erst wenn die Server-Suche antwortet (bei
         Fehler/langsam standen sonst unpassende Chats da). */
      renderRooms();
      loadRooms();   /* serverseitig suchen, nicht nur die ersten 50 filtern */
    }, 300);
  });
  /* 121/7509: kein manueller Refresh-Knopf - Auto-Live
     (4 s + Sichtbar/Online/Fokus) haelt die Liste frisch,
     Fehler zeigen ihren eigenen Retry-Knopf. */
  els.back.addEventListener('click', function () { showList(); loadRooms(); });

  /* Zeichenzähler im Erstellen-Formular (Snapshot 32). */
  [['flvc-create-name', 'flvc-create-name-count', 60],
   ['flvc-create-desc', 'flvc-create-desc-count', 200]].forEach(function (pair) {
    var input = $(pair[0]), out = $(pair[1]);
    if (!input || !out) return;
    var sync = function () {
      out.textContent = codePointLen(input.value) + '/' + pair[2];
    };
    input.addEventListener('input', sync); sync();
  });


  /* ================= Bereiche (Snapshot 36) ================= */
  var VIEW_ELS = {
    rooms: els.listView, friends: els.friendsView, dating: els.datingView,
    inbox: els.inboxView, roomchat: els.chatView, match: els.matchView,
    friend: els.friendView
  };
  function setView(name) {
    Object.keys(VIEW_ELS).forEach(function (k) {
      if (VIEW_ELS[k]) VIEW_ELS[k].hidden = k !== name;
    });
    queueBackSync(); /* 2554–2556: Ansicht = eine Zurück-Ebene */
    var isTab = ['rooms', 'friends', 'dating', 'inbox'].indexOf(name) !== -1;
    if (els.tabs) els.tabs.hidden = !isTab;
    syncThreadTitle155(); /*155 Name oben = Titel, Liste = neutral*/
    if (isTab) {
      state.tab = name;
      els.tabs.querySelectorAll('.flvc-tab').forEach(function (b) {
        var on = b.getAttribute('data-tab') === name;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
  }
  function setTabBadge(tab, value) {
    var badge = $('flvc-badge-' + tab);
    if (!badge) return;
    /* '12+' = mindestens 12, weitere Seiten nicht mitgezaehlt. */
    var plus = typeof value === 'string' && /\+$/.test(value);
    var n = count(plus ? value.slice(0, -1) : value);
    badge.hidden = !(n != null && (n > 0 || plus));
    badge.textContent = n == null ? ''
      : n > 99 ? '99+' : String(n) + (plus ? '+' : '');
    badge.setAttribute('aria-label', badge.hidden ? ''
      : plus ? 'mindestens ' + n + ' neu' : badge.textContent + ' neu');
    if (plus && !badge.hidden) badge.title = 'mindestens ' + n + ' neu';
    else badge.removeAttribute('title');
  }
  /* Postfach-Badge = echte ungelesene Match-Nachrichten (nur bei
     aktivem Dating) + echte ungelesene Aktivitäten. */
  /* Follow-Anfragen kommen serverseitig mit Limit 100: bei voller
     Seite ist die Badge ein Mindestwert, keine exakte Zahl. */
  function setFriendsBadge(rawCount, rawCapped) {
    var n = count(rawCount) || 0;
    /* Snapshot 55: gezaehlt werden deduplizierte Anfragen (Liste);
       '+' nur, wenn die rohe Server-Seite voll war (Limit 100). */
    var capped = rawCapped != null ? !!rawCapped : n >= 100;
    state.friendsBadgePlus = capped;
    setTabBadge('friends', capped ? n + '+' : n);
  }
  function badgeUnknown(tab) {
    /* 109/6342: Zaehler nie '?' und nie Fake-0 - unbekannt
       heisst Badge ehrlich versteckt, bis ein echter Stand
       laedt (Listen zeigen den Fehler + Retry selbst). */
    var badge = $('flvc-badge-' + tab);
    if (!badge) return;
    badge.hidden = true;
    badge.textContent = '';
    badge.removeAttribute('aria-label');
    badge.removeAttribute('title');
  }
  /* Server liefert je Aktivitaets-Typ nur die 30 neuesten; ist ein
     Typ voll, koennen aeltere Ungelesene fehlen (Mindestwert). */
  function activityCapped(items) {
    var perType = Object.create(null);
    (Array.isArray(items) ? items : []).forEach(function (it) {
      if (it && it.type) perType[it.type] = (perType[it.type] || 0) + 1;
    });
    if ((Array.isArray(items) ? items.length : 0) >= 100) return true;
    return Object.keys(perType).some(function (t) { return perType[t] >= 30; });
  }
  function updateInboxBadge() {
    /* Ein unbekannter Teil macht die Summe unbekannt (Badge weg),
       nicht falsch exakt. */
    if (state.activityBadgeUnknown) {
      badgeUnknown('inbox');
      return;
    }
    /* 114/6842: Einzel-/Match-Ungelesen zaehlt die Chats-Badge,
       Postfach nur noch Aktivitaeten (kein Doppelzaehlen). */
    var sum = count(state.activityUnread) || 0;
    /* Gekappte Quellen (100 Match-Chats / 30 Aktivitäten je Typ)
       koennen weitere Ungelesene verbergen: '+' statt falscher
       exakter Zahl, auch wenn die sichtbare Summe klein ist. */
    setTabBadge('inbox', state.activityBadgePlus ? sum + '+' : sum);
  }
  function clearMatchBadge() {
    state.inboxUnread = 0;
    state.inboxBadgePlus = false;
    state.inboxBadgeUnknown = false;
    updateInboxBadge();
  }
  function showTab(name) {
    /* 124/7801: Postfach-Alt-Tab komplett raus - Matches/
       Freunde stehen in der einen WhatsApp-Chatliste, jeder
       alte inbox-Rueckweg landet in Chats (ein Weg). */
    if (name === 'inbox') name = 'rooms';
    /* 4644: Auch bei noch unbekanntem Profil-Stand bleibt Dating
       inkl. Navigation zu – erst der bestaetigte eigene Profil-
       Stand oeffnet den Bereich (Inhalt dann weiter Stadt+grober
       Standort-Gate in renderDating/datingActive). */
    if (name === 'dating' &&
        !(state.datingProfile && !isTestBot(state.datingProfile) &&
          isTrue(state.datingProfile.profile_created) &&
          !nestedOptOut(state.datingProfile, 'profile_created') &&
          !ageOutOfRange(state.datingProfile) && /* 3651/3652 */
          !explicitlyIneligible(state.datingProfile))) {
      toast(state.datingProfile === undefined
        ? 'Dating wird erst geprüft – ohne selbst erstelltes Dating-Profil bleibt es unsichtbar.'
        : 'Dating erscheint erst, wenn du dein Dating-Profil in deinem Profil erstellt hast.');
      if (state.datingProfile === undefined)
        loadDatingProfile().catch(function () {});
      name = 'rooms';
    }
    /* 4742: Bereichswechsel nimmt nie Mikrofon/Vorschau mit –
       Aufnahme verwerfen, Vorschau nur ausserhalb eines laufenden
       Sendens (das der Server schon bestaetigen kann). */
    stopVoiceRecording(true);
    if (!state.busy['voice-send']) discardVoicePreview();
    stopMatchPolling(); stopFriendPolling();
    resetFriendInviteTempOpen(); /* 107/6142: auch Freunde-Reentry = weg */
    if (name !== 'rooms') stopPolling();
    setView(name);
    window.scrollTo(0, 0);
    /*148/10232: Rueckkehr zu Chats = Klappbereich standard
      ZU (offen blieb sonst ueber der Liste stehen). Aktive
      Suche/Filter bleibt am Pfeil-Punkt erkennbar. */
    if (name === 'rooms' && topPanelOpen) setTopPanelOpen(false);
    if (name === 'rooms') { renderRooms(); loadRooms();
      loadFriendThreads(); /* 114/6841 */
      if (datingActive(state.datingProfile)) loadInbox(); }
    if (name === 'friends') loadFriends();
    if (name === 'dating') loadDating();
    if (name === 'inbox') { loadInbox(); loadActivity(); }
  }
  if (els.tabs) {
    els.tabs.querySelectorAll('.flvc-tab').forEach(function (b) {
      b.addEventListener('click', function () {
        showTab(b.getAttribute('data-tab'));
      });
    });
  }
  var membersSearch = $('flvc-members-search');
  if (membersSearch) {
    membersSearch.addEventListener('input', function () {
      state.membersQuery = membersSearch.value;
      renderMembers();
    });
  }

  function emptyBox(icon, text, btnLabel, onBtn) {
    var box = el('div', 'flvc-empty');
    box.appendChild(el('span', 'big', icon));
    box.appendChild(el('div', null, text));
    if (btnLabel && onBtn) {
      var b = el('button', 'flvc-btn primary', btnLabel);
      b.type = 'button';
      b.addEventListener('click', onBtn);
      box.appendChild(b);
    }
    return box;
  }
  function errorBox(message, retryFn) {
    return emptyBox('⚠️', safeUserMessage(message), /* 106/6043 */ retryFn ? 'Erneut versuchen' : null, retryFn);
  }
  function loadingBox(text, retryFn) { /* 137/9121, 144 */
    var box = el('div', 'flvc-load', text);
    box.setAttribute('role', 'status');
    if (retryFn) {
      /* 144: Retry nicht sofort (wirkt wie Fehler + Spam-Tipp
         waehrend normalem Laden), erst wenn es echt haengt.
         API-Deadline (8 s) ersetzt die Box sonst durch Fehler. */
      setTimeout(function () {
        if (!box.isConnected || box.querySelector('button')) return;
        var b = el('button', 'flvc-btn ghost', 'Erneut versuchen');
        b.type = 'button';
        b.addEventListener('click', retryFn);
        box.appendChild(document.createElement('br'));
        box.appendChild(b);
      }, 6000);
    }
    return box;
  }
  function sectionHead(text) { return el('h2', 'flvc-subhead', text); }

  /* Person-Aktionen ausserhalb von Räumen (Freunde/Dating/Match).
     Blockieren über /block beendet auch Match + Folgen (Server). */
  function openPersonMenu(ctx) {
    if (!ctx || ctx.userId == null) { toast('Für diese Person sind keine Aktionen verfügbar.'); return; }
    var list = $('flvc-action-list');
    list.replaceChildren();
    $('flvc-action-title').textContent = ctx.name;
    var ctxBlocked = !!blockedIdSet()[String(ctx.userId)];
    if (ctx.following && !ctxBlocked) {
      list.appendChild(actionButton('➖ Nicht mehr folgen', null, false, function (b) {
        followAction(ctx.userId, 'unfollow', b, function () {
          closeSheets(); toast('Du folgst „' + ctx.name + '“ nicht mehr.');
          if (state.tab === 'friends') loadFriends();
          refreshPeopleSearch(); /* Snapshot 60: kein veraltetes „Folgst du“ */
        });
      }));
    }
    list.appendChild(actionButton('🚩 Melden',
      'An Moderation/Admin.' /* 133 */, false, function () {
      openReport(ctx);
    }));
    if (ctxBlocked) {
      /* Snapshot 58: Schon blockiert – Entblocken statt erneut
         Blockieren (Folgen/Matches kommen nicht automatisch zurück). */
      list.appendChild(actionButton('✅ Entblocken',
        'Wieder erreichbar. Folgen/Matches bleiben beendet.' /* 133 */,
        false, function (b) {
          unblockPerson(ctx.userId, ctx.name, b, function () {
            closeSheets();
          });
        }));
    } else {
      list.appendChild(actionButton('⛔ Blockieren',
        'Match/Folgen enden, kein Kontakt mehr.' /* 133 */,
        true, function () {
          closeSheets();
          confirmAction('Person blockieren?',
            '„' + ctx.name + '“ wird blockiert. Match/Folgen enden. Aufheben: Freunde → Blockiert.' /* 133 */,
            'Ja, blockieren', function () { return blockPerson(ctx); });
        }));
    }
    openSheet('action');
  }
  /* Entblocken an einer Stelle (Freunde-Liste, Personen-Menü/-Profil):
     lokaler Stand + Badges + sichtbare Listen ehrlich nachziehen. */
  function unblockPerson(userId, name, btn, after) {
    return withBusy('person-' + userId, btn, '…', function () {
      return api('/chat-rooms/blocks/' + encodeURIComponent(userId),
        { method: 'DELETE' }).then(function (data) {
          /* KI4 (4033): Entblocken nur lokal übernehmen, wenn die
             Antwort diese Person meint. */
          if (!actionIdMatches(data, ['unblocked_user_id', 'target_user_id'], userId))
            throw actionMismatchError();
          delete state.blockedIdsLocal[String(userId)];
          delete state.blockedLocalNames[String(userId)];
          /* Snapshot 58: Marke gegen ältere Blocklisten-Antworten,
             die sonst gleich wieder blockieren würden. */
          state.unblockedLocal[String(userId)] = Date.now();
          if (Array.isArray(state.blocks)) {
            state.blocks = state.blocks.filter(function (b) {
              return String(b.user_id != null ? b.user_id : b.id) !==
                String(userId);
            });
          }
          toast(data && data.was_blocked === false
            ? '„' + name + '“ war schon entblockt.'
            : '„' + name + '“ entblockt. Folgen und Matches werden nicht automatisch wiederhergestellt.');
          if (after) after();
          if (state.tab === 'friends') loadFriends();
          else if (state.tab === 'inbox') { loadInbox(); loadActivity(); }
          else if (state.tab === 'dating' && datingActive(state.datingProfile)) {
            loadDatingCards();
          }
          /* Snapshot 59: Raum-Stand aufräumen – „von dir blockiert“-
             Markierung weg, Nachrichten der Person echt nachladen;
             Raum-Badge/Liste neu zählen (ihre Ungelesenen zählen
             serverseitig wieder, bei Suche ehrlich unbekannt). */
          state.members.forEach(function (m) {
            if (String(m.user_id) === String(userId)) m.blocked_by_me = false;
          });
          if (state.room && !els.chatView.hidden) {
            renderMembers();
            loadMessages(false).catch(function () {});
          }
          if (state.query.trim()) state.roomsBadgeSum = null;
          loadRooms();
          /* Snapshot 61: Sichtbare Suchen/Zugang/Profil sofort
             nachziehen – kein veraltetes „Blockiert“ stehen lassen. */
          refreshPeopleSearch(); refreshInviteSearch();
          if (state.openSheet === 'manage') loadManageLists();
          if (state.openSheet === 'members') renderMembers();
          if (state.openSheet === 'person' &&
              state.personProfileCurrent &&
              String(personIdOf(state.personProfileCurrent)) ===
                String(userId)) {
            renderPersonProfile(state.personProfileCurrent,
              'Entblockt – Profil-Details werden beim erneuten Öffnen frisch geladen.');
          }
          /* Aktivitäten der Person können wieder zählen. */
          loadBadges();
        });
    }).catch(function (e) { toast(e.message); });
  }
  function blockPerson(ctx) {
    if (state.busy['person-' + ctx.userId]) {
      toast('Für diese Person läuft schon eine Aktion. Bitte kurz warten.');
      return Promise.resolve();
    }
    return withBusy('person-' + ctx.userId, null, null, function () {
      return blockPersonInner(ctx);
    });
  }
  function blockPersonInner(ctx) {
    return api('/block', { method: 'POST', body: { target_user_id: idNum(ctx.userId) } })
      .then(function (data) {
        /* KI4 (4032): Dating-/Match-/Freunde-Block nur mit
           passender Server-Antwort lokal anwenden. */
        if (!actionIdMatches(data, ['blocked_user_id', 'blocked_id', 'target_user_id'], ctx.userId))
          throw actionMismatchError();
        toast(data && (isTrue(data.duplicate) || isTrue(data.already_blocked) || data.changed === false)
          ? '„' + ctx.name + '“ war schon blockiert.'
          : '„' + ctx.name + '“ wurde blockiert.');
        var wasInMatch = !!(state.match && state.match.user &&
          String(state.match.user.id) === String(ctx.userId) &&
          !els.matchView.hidden);
        var wasInFriend = !!(state.friend && state.friend.user &&
          String(state.friend.user.id) === String(ctx.userId) &&
          els.friendView && !els.friendView.hidden);
        applyBlockEverywhere(ctx.userId, ctx.name);
        if (wasInFriend) showTab('friends');
        else if (wasInMatch) showTab('inbox');
        else if (state.tab === 'friends') loadFriends();
        else if (state.tab === 'inbox') loadInbox();
        /* Suchtreffer duerfen die Blockierte nicht weiter mit Folgen-Knopf zeigen. */
        refreshPeopleSearch();
      });
  }
  function followAction(userId, action, btn, after) {
    /* 105/5942: Kaputte ID gar nicht erst senden (Backend:
       strikt Integer) – ehrlich sagen statt Interner Fehler. */
    if (validId(userId) == null ||
        (action !== 'follow' && action !== 'unfollow')) {
      toast('Folgen geht für diese Person gerade nicht. Bitte Ansicht aktualisieren.');
      return Promise.resolve();
    }
    if (state.myId != null && String(userId) === String(state.myId)) {
      toast('Dir selbst kannst du nicht folgen.');
      return Promise.resolve();
    }
    if (action === 'follow' && blockedIdSet()[String(userId)]) {
      toast('Diese Person ist blockiert. Entblocken geht bei Freunde → Blockiert.');
      return Promise.resolve();
    }
    if (personBusy(userId)) return Promise.resolve(); /* 1959 */
    return withBusy('person-' + userId, btn, '…', function () {
      /* 105/5942: Folgen/Entfolgen ist idempotent (INSERT OR
         IGNORE / DELETE) – transienter 500/502/503/504/Netz
         ("Interner Fehler") wird ehrlich wiederholt statt
         sofort zu scheitern. Nie 4xx/Timeout wiederholen. */
      function attempt(n) {
        return api('/follow', { method: 'POST',
          body: { following_id: idNum(userId), action: action } })
          .catch(function (e) {
            var retryable = e && !e.timeout &&
              (!e.status || e.status === 408 || e.status === 500 ||
               e.status === 502 || e.status === 503 ||
               e.status === 504); /* 107/6145 */
            if (!retryable || n >= 2) throw e;
            var wait = e.retryAfter
              ? Math.min(5000, Math.max(600, e.retryAfter * 1000))
              : (n === 0 ? 700 : 1800);
            return new Promise(function (resolve) {
              setTimeout(resolve, wait);
            }).then(function () { return attempt(n + 1); });
          });
      }
      return attempt(0).then(function (data) {
          /* 4143: Folgen nur mit following/requested, Entfolgen
             nur ohne following – sonst Fake-Erfolg im Toast. */
          if (action === 'follow' && data &&
              'following' in data && !isTrue(data.following) &&
              !isTrue(data.requested)) throw actionMismatchError();
          if (action === 'unfollow' && data && isTrue(data.following))
            throw actionMismatchError();
          /* 100x: Gelieferte Ziel-ID muss diese Person sein. */
          if (!actionIdMatches(data,
                ['following_id', 'target_user_id', 'followed_user_id'],
                userId)) throw actionMismatchError();
          /* 107/6145: Server-Erfolg bleibt Erfolg, auch wenn
             ein UI-Callback danach wirft. */
          try { if (after) after(data); } catch (e2) {}
          try { refreshPeopleSearch(); } catch (e3) {}
          return data;
        });
    }).catch(function (e) {
      toast(e && e.message ? e.message
        : 'Folgen hat gerade nicht geklappt. Bitte erneut versuchen.');
      if (state.tab === 'friends') loadFriends(); /* kein veralteter Folgen-Knopf */
    });
  }
  function personMenuBtn(ctx) {
    var b = el('button', 'flvc-icon', '⋯');
    b.type = 'button';
    b.setAttribute('aria-label', 'Aktionen zu ' + ctx.name);
    b.setAttribute('aria-haspopup', 'dialog');
    b.addEventListener('click', function () { openPersonMenu(ctx); });
    return b;
  }
  /* Zeile für Freunde/Suche/Anfragen/Blockierte. person: {user_id,...} */
  function friendRow(person, sub, buttons, ctxKind, following) {
    var row = el('div', 'flvc-member');
    row.appendChild(avatar(person, true));
    var who = el('div', 'flvc-member-who');
    who.appendChild(nameButton(person, nameOf(person)));
    var parts = [];
    if (usernameLabel(person.username)) parts.push(usernameLabel(person.username));
    if (sub) parts.push(sub);
    if (parts.length) who.appendChild(el('span', null, parts.join(' · ')));
    row.appendChild(who);
    (buttons || []).forEach(function (b) { row.appendChild(b); });
    row.appendChild(personMenuBtn({
      kind: ctxKind || 'friend',
      userId: validId(person.user_id != null ? person.user_id : person.id),
      name: nameOf(person), following: !!following
    }));
    return row;
  }

  /* ================= Freunde einladen (Snapshot 64) =================
     148/10266-10267: echter Invite-Code/Link vom Server
     (/me/referral), Belohnung nur wenn reward_active und erst
     nach bestaetigter Registrierung. Ohne Code ehrlich ohne
     Belohnung. Kein automatischer Freund, keine Fake-Person –
     Freund wird man erst nach echter Registrierung +
     gegenseitigem Folgen. Konto-gebunden: Code eines anderen
     Kontos (Wechsel im selben Tab) wird nie geteilt. */
  var friendInviteRef148 = null;
  var friendInviteRefPromise148 = null;
  var friendInviteRefAt148 = 0;
  function friendInviteRefValid148() {
    var username = friendInviteUsername();
    return !!(friendInviteRef148 && username &&
      friendInviteRef148.owner === username &&
      friendInviteRef148.code && friendInviteRef148.link);
  }
  function loadFriendInviteRef148(force148) {
    var username = friendInviteUsername();
    if (!username) return Promise.resolve(null);
    if (friendInviteRefValid148()) return Promise.resolve(friendInviteRef148);
    if (friendInviteRefPromise148) return friendInviteRefPromise148;
    if (!force148 && Date.now() - friendInviteRefAt148 < 60000)
      return Promise.resolve(null);
    friendInviteRefAt148 = Date.now();
    friendInviteRefPromise148 = api('/me/referral', { timeoutMs: 8000 })
      .then(function (r) {
        friendInviteRefPromise148 = null;
        var code = r && typeof r.code === 'string' &&
          /^[A-Z0-9-]{4,32}$/.test(r.code) ? r.code : '';
        var link = r && typeof r.invite_link === 'string' &&
          /^https:\/\/flivanto\.pages\.dev\/\?ref=[A-Z0-9-]{4,32}$/
            .test(r.invite_link) ? r.invite_link : '';
        if (!code || !link || friendInviteUsername() !== username) {
          friendInviteRef148 = null;
          return null;
        }
        friendInviteRef148 = { owner: username, code: code, link: link,
          rewardActive: r.reward_active === true,
          rewardCoins: Number.isSafeInteger(r.reward_coins) &&
            r.reward_coins > 0 ? r.reward_coins : 0 };
        syncFriendInvite();
        return friendInviteRef148;
      }, function () {
        friendInviteRefPromise148 = null;
        return null;
      });
    return friendInviteRefPromise148;
  }
  function friendInviteLink() {
    if (friendInviteRefValid148()) return friendInviteRef148.link;
    try {
      var u = new URL(window.location.href);
      if (u.protocol !== 'https:' && u.protocol !== 'http:') return '';
      /* 3453: localhost/Intranet-Adresse ist kein echter
         Einladungslink und verrät nur das eigene Netz. */
      if (isPrivateHost(u.hostname)) return '';
      return u.origin + '/';
    } catch (e) { return ''; }
  }
  function friendInviteUsername() {
    return state.myPerson ? usernameOf(state.myPerson.username) : '';
  }
  function friendInviteText(includeLink) {
    var link = friendInviteLink();
    var username = friendInviteUsername();
    var ref148 = friendInviteRefValid148() ? friendInviteRef148 : null;
    return 'Komm zu Flivanto! Registriere dich hier' +
      (includeLink === false ? '.' : ': ' + link) +
      (ref148 ? ' Invite-Code: ' + ref148.code + '.' : '') +
      (ref148 && ref148.rewardActive && ref148.rewardCoins
        ? ' Belohnung gibt es erst nach bestaetigter Registrierung.'
        : '') +
      (username
        ? ' Danach findest du mich bei Freunde über die Personensuche als @' +
          username + '. Freunde werden wir, wenn wir uns gegenseitig folgen.'
        : ' Danach finden wir uns bei Freunde über die Personensuche. ' +
          'Freunde werden wir, wenn wir uns gegenseitig folgen.');
  }
  function setFriendInviteStatus(msg) {
    if (els.friendInviteStatus) els.friendInviteStatus.textContent = msg || '';
  }
  /* 105/5942: Einladen-Kasten wegmachbar und bleibt weg.
     Persistiert ohne Personendaten; localStorage kann fehlen/
     werfen (privater Modus) – dann gilt es fuer diese Sitzung.
     Automatisch kommt er nie wieder; nur der ausdrueckliche
     "Freunde einladen"-Knopf (leere Liste/Suche) oeffnet ihn. */
  var friendInviteDismissed = null; /* null=unbekannt */
  var friendInviteTempOpen = false; /* 106/6042 nur Sitzung */
  var FRIEND_INVITE_KEY = 'flvc-friend-invite-dismissed-v1';
  function friendInviteStored() {
    /* 107/6141: localStorage kann werfen (privat/blockiert) -
       sessionStorage ueberlebt dann wenigstens Neuladen im Tab. */
    try {
      if (window.localStorage.getItem(FRIEND_INVITE_KEY) === '1')
        return true;
    } catch (e) {}
    try {
      if (window.sessionStorage.getItem(FRIEND_INVITE_KEY) === '1')
        return true;
    } catch (e2) {}
    /* 108/6247: Beide Storages blockiert/voll -> Cookie
       (keine Personendaten) haelt das X ueber Neuladen. */
    try {
      return /(?:^|;\s*)flvc-friend-invite-dismissed-v1=1(?:;|$)/.test(
        document.cookie || '');
    } catch (e3) { return false; }
  }
  function friendInviteIsDismissed() {
    if (friendInviteDismissed != null) return friendInviteDismissed;
    friendInviteDismissed = friendInviteStored();
    return friendInviteDismissed;
  }
  function syncFriendInviteVisibility() {
    if (els.friendInvite)
      els.friendInvite.hidden =
        friendInviteIsDismissed() && !friendInviteTempOpen;
  }
  /* 106/6042: Bereichswechsel beendet das temporaere Oeffnen -
     zurueck bei Freunde ist der Kasten wieder weg. */
  function resetFriendInviteTempOpen() {
    if (!friendInviteTempOpen) return;
    friendInviteTempOpen = false;
    syncFriendInviteVisibility();
  }
  function dismissFriendInvite() {
    friendInviteTempOpen = false;
    friendInviteDismissed = true;
    try {
      window.localStorage.setItem(FRIEND_INVITE_KEY, '1');
    } catch (e) { /* 107/6141: Fallback unten */ }
    try {
      window.sessionStorage.setItem(FRIEND_INVITE_KEY, '1');
    } catch (e2) { /* Cookie-Fallback unten */ }
    try {
      document.cookie = FRIEND_INVITE_KEY +
        '=1; Max-Age=31536000; Path=/; SameSite=Lax' +
        (window.location.protocol === 'https:' ? '; Secure' : '');
    } catch (e3) { /* Sitzung merkt es sich trotzdem */ }
    syncFriendInviteVisibility();
    /* Fokus nicht ins Leere fallen lassen. */
    if (els.peopleSearch) els.peopleSearch.focus({ preventScroll: true });
  }
  function syncFriendInvite() {
    loadFriendInviteRef148(false); /*148/10266 echten Code laden*/
    syncFriendInviteVisibility(); /* 105/5942: nie wieder aufklappen */
    if (!els.friendInviteLink) return;
    var link = friendInviteLink();
    els.friendInviteLink.value = link;
    var usable = !!link; /*151 usable vor Nutzung*/
    if (els.friendInviteCard) els.friendInviteCard.disabled = !usable;
    if (els.friendInviteShare) els.friendInviteShare.disabled = !usable;
    if (els.friendInviteCopy) els.friendInviteCopy.disabled = !usable;
    if (!usable) {
      setFriendInviteStatus('Einladungslink ist hier nicht verfügbar – ' +
        'bitte Flivanto über seine normale Web-Adresse öffnen.');
    }
  }
  function focusFriendInvite() {
    if (!els.friendInvite) return;
    /* 106/6042: Nur dieser ausdrueckliche Knopf oeffnet den
       weggeklickten Kasten - aber nur temporaer fuer diese
       Sitzung/Ansicht. Der gespeicherte Weg-Stand bleibt
       bestehen: Neuladen oder Bereichswechsel = wieder weg,
       ohne dass der Nutzer erneut auf X tippen muss. */
    if (friendInviteIsDismissed() && !friendInviteTempOpen) {
      friendInviteTempOpen = true;
      syncFriendInviteVisibility();
      syncFriendInvite();
    }
    /* 108/6243: Animationen nacheinander - erst scrollen,
       dann Fokus (nicht beides gleichzeitig); reduced-motion
       sofort ohne Smooth-Scroll. */
    var reduced = !!(window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    els.friendInvite.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    var focusInvite = function () {
      if (!els.friendInvite || els.friendInvite.hidden) return;
      var target = els.friendInviteShare &&
          !els.friendInviteShare.disabled
        ? els.friendInviteShare : els.friendInviteLink;
      if (target) target.focus({ preventScroll: true });
    };
    if (reduced) focusInvite();
    else setTimeout(focusInvite, 450);
  }
  function copyFriendInvite() {
    var link = friendInviteLink();
    if (!link) { syncFriendInvite(); return Promise.resolve(false); }
    function manual() {
      if (els.friendInviteLink) {
        els.friendInviteLink.focus();
        els.friendInviteLink.select();
      }
      setFriendInviteStatus('Automatisches Kopieren ging nicht – der Link ' +
        'ist markiert, bitte manuell kopieren (lang tippen oder Strg+C).');
      return false;
    }
    function legacyCopy() {
      try {
        if (!els.friendInviteLink) return false;
        els.friendInviteLink.focus();
        els.friendInviteLink.select();
        return !!(document.execCommand &&
          document.execCommand('copy'));
      } catch (e) { return false; }
    }
    function done(ok) {
      if (ok) {
        var username = friendInviteUsername();
        setFriendInviteStatus('Link kopiert. Einfach an deine Freunde ' +
          'schicken – registrieren müssen sie sich selbst.' +
          (username ? ' Sag dazu deinen Namen @' + username +
            ', damit sie dich danach finden.' : ''));
        return true;
      }
      return manual();
    }
    if (navigator.clipboard && navigator.clipboard.writeText &&
        window.isSecureContext) {
      return navigator.clipboard.writeText(link).then(function () {
        return done(true);
      }, function () { return done(legacyCopy()); });
    }
    return Promise.resolve(done(legacyCopy()));
  }
  function shareFriendInvite(btn) {
    return loadFriendInviteRef148(true).then(function () {
      return shareFriendInviteNow148(btn);
    });
  }
  function shareFriendInviteNow148(btn) {
    var link = friendInviteLink();
    if (!link) { syncFriendInvite(); return Promise.resolve(); }
    return withBusy('friend-invite-share', btn, 'Teilen …', function () {
      if (!navigator.share) {
        /* Kein Web-Share (z. B. Desktop): ehrlich kopieren statt
           einen Teilen-Erfolg vorzutäuschen. */
        return copyFriendInvite().then(function (copied) {
          if (copied) {
            setFriendInviteStatus('Teilen wird hier nicht angeboten – ' +
              'der Link ist kopiert und kann jetzt verschickt werden.');
          }
        });
      }
      if (window.flvShareCard) {
        return window.flvShareCard({ icon: '🔥',
          title: 'Freunde einladen',
          text: friendInviteText(false), url: link })
          .then(function () {
            setFriendInviteStatus('Einladung bereit – Teilen entscheidet die gewählte App.');
          });
      }
      return navigator.share({
        title: 'Flivanto – Freunde einladen',
        text: friendInviteText(false),
        url: link
      }).then(function () {
        setFriendInviteStatus('Teilen abgeschlossen. Ob die Einladung ' +
          'ankommt, entscheidet die gewählte App.');
      }, function (e) {
        if (e && e.name === 'AbortError') {
          setFriendInviteStatus('Teilen abgebrochen – nichts wurde gesendet.');
          return;
        }
        setFriendInviteStatus('Teilen ging nicht – bitte „Link kopieren“ ' +
          'nutzen und den Link selbst verschicken.');
      });
    });
  }
  if (els.friendInviteClose) {
    els.friendInviteClose.addEventListener('click', dismissFriendInvite);
  }
  /* 109/6343: Fester Knopf in Freunde oeffnet den weggeklickten
     Kasten wieder (temporär, Weg-Stand bleibt) - auch wenn die
     Freunde-Liste nicht leer ist. Automatisch nie. */
  if (els.friendInviteOpen) {
    els.friendInviteOpen.addEventListener('click', focusFriendInvite);
  }
  if (els.friendInviteShare) {
    els.friendInviteShare.addEventListener('click', function () {
      shareFriendInvite(els.friendInviteShare);
    });
  }
  if (els.friendInviteCopy) {
    els.friendInviteCopy.addEventListener('click', function () {
      loadFriendInviteRef148(true).then(function () {
        withBusy('friend-invite-copy', els.friendInviteCopy, 'Kopieren …',
          copyFriendInvite);
      }); /*148/10266 erst Code, dann kopieren*/
    });
  }
  if (els.friendInviteCard) { /*148 Invite-Karte mit echtem Code*/
    els.friendInviteCard.addEventListener('click', function () {
      loadFriendInviteRef148(true).then(function () {
      var link = friendInviteLink(); if (!link) { syncFriendInvite(); return; }
      var username = friendInviteUsername();
      var btn = els.friendInviteCard; btn.disabled = true;
      var done146 = function () { btn.disabled = false; };
      try {
        if (window.parent !== window && window.parent.flvShareCard146) {
          window.parent.flvShareCard146({ kind: 'einladung', emoji: '💌',
            title: 'Komm zu Flivanto',
            lines: ['Dating, Chat, Live und Spiele.',
              username ? 'Finde mich als @' + username : '',
              friendInviteRefValid148()
                ? 'Code: ' + friendInviteRef148.code : '',
              friendInviteRefValid148() &&
                friendInviteRef148.rewardActive &&
                friendInviteRef148.rewardCoins
                ? friendInviteRef148.rewardCoins +
                  ' Coins nach bestaetigter Registrierung.'
                : friendInviteRefValid148()
                ? 'Invite-Belohnung ist gerade nicht aktiv.'
                : 'Ohne Code keine Belohnung – einfach dabei sein.' /*153/12282 Code da != ohne Code*/
              ].filter(Boolean), /*148/10267 ehrlich*/
            url: link }).then(function (r) { done146();
              setFriendInviteStatus(r === 'aborted' ? 'Teilen abgebrochen.'
                : r === 'downloaded' ? 'Karte heruntergeladen – bitte selbst senden.' /*153 Clipboard kann fehlschlagen*/
                : 'Teilen abgeschlossen.'); },
            function () { done146(); setFriendInviteStatus('Teilen ging nicht – Link kopieren geht.'); });
          return;
        }
      } catch (e) { /* Fallback */ }
      done146(); shareFriendInvite(els.friendInviteShare);
      }); /*148/10267*/
    });
  }
  if (els.friendInviteLink) {
    els.friendInviteLink.addEventListener('click', function () {
      els.friendInviteLink.select();
    });
  }
  syncFriendInvite();
  /* 107/6141: In anderem Tab weggeklickt oder per bfcache
     zurueck (Temp-Open waere sonst wieder da) = bleibt weg. */
  window.addEventListener('storage', function (ev) {
    if (ev && ev.key && ev.key !== FRIEND_INVITE_KEY) return;
    if (friendInviteStored()) {
      friendInviteDismissed = true;
      friendInviteTempOpen = false;
      syncFriendInviteVisibility();
    }
  });
  window.addEventListener('pageshow', function (ev) {
    if (!ev || !ev.persisted) return;
    friendInviteTempOpen = false;
    if (friendInviteStored()) friendInviteDismissed = true;
    syncFriendInviteVisibility();
  });
  /* 110/6442: Wegklicken per Cookie in anderem Tab loest kein
     storage-Event aus - bei Rueckkehr (Fokus/sichtbar) Stand
     frisch pruefen, Temp-Open endet, Kasten bleibt weg. */
  function friendInviteRecheck() {
    if (!friendInviteStored()) return;
    friendInviteDismissed = true;
    friendInviteTempOpen = false;
    syncFriendInviteVisibility();
  }
  window.addEventListener('focus', friendInviteRecheck);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) friendInviteRecheck();
  });

  /* ================= Freunde ================= */
  /* Snapshot 47: Personenlisten ohne Doppelgaenger und ohne mich
     selbst - Zaehler an den Filtern muessen stimmen. */
  function dedupePeople(list) {
    /* Snapshot 67 (2155): id-Fallback wie überall sonst, kaputte
       IDs raus, „__proto__“ dedupliziert nicht alles weg. */
    var seen = Object.create(null);
    return (Array.isArray(list) ? list : []).map(function (p) {
      if (!p || typeof p !== 'object') return null;
      /* Snapshot 79 (3355): user_id/id-Konflikt ist Fake, und ein
         geliefertes Alter ausserhalb 18–120 gehört in keine
         Freunde-/Anfragen-/Suchliste (nur registrierte
         verifizierte Erwachsene). Ohne Alter gilt Server-Garantie. */
      if (p.user_id != null && p.id != null &&
          String(validId(p.user_id)) !== String(validId(p.id))) return null;
      if (ageOutOfRange(p)) return null; /* 3651 auch verschachtelt */
      /* Snapshot 80 (3451/3452): Verschachtelte Fremd-Identität
         oder explizit unverifiziert/deaktiviert/suspendiert raus. */
      if (explicitlyIneligible(p)) return null;
      /* Snapshot 83 (3755): Explizit blockiert (auch
         verschachtelt) oder eine schon entschiedene Anfrage
         (abgelehnt/zurückgezogen/entfernt) ist keine offene
         Freunde-/Anfragen-/Suchzeile mit Aktions-Knopf. */
      if (['blocked_by_me', 'is_blocked', 'blocked',
           'has_blocked_me', 'blocked_me'].some(function (k) {
            return nestedFlagTrue(p, k);
          })) return null;
      /* 3855: Entschiedene Anfrage auch verschachtelt. */
      if ([p, p.profile, p.user, p.actor, p.sender, p.author].some(
          function (o) {
            return !!(o && typeof o === 'object' && !Array.isArray(o) &&
              ['request_status', 'follow_status',
               'friendship_status'].some(function (k) {
                return typeof o[k] === 'string' &&
                  ['declined', 'cancelled', 'canceled', 'rejected',
                   'blocked', 'removed', 'expired', 'unmatched'].indexOf(
                     o[k].trim().toLowerCase()) !== -1;
              }));
          })) return null;
      var pid = validId(p.user_id != null ? p.user_id : p.id);
      if (pid != null && nestedIdConflict(p, pid)) return null;
      return pid == null ? null : Object.assign({}, p, { user_id: pid });
    }).filter(function (p) {
      if (!p) return false;
      if (state.myId != null && String(p.user_id) === String(state.myId)) return false;
      if (seen[String(p.user_id)]) return false;
      seen[String(p.user_id)] = true;
      return true;
    });
  }
  /* Snapshot 57: Blockliste vom Server übernehmen – auch Entblocken
     auf einem anderen Gerät. Server liefert max. 200: nur bei
     kürzerer Liste ist sie vollständig und darf lokale Einträge
     entfernen. Gerade erst selbst Blockierte (Race: Liste wurde vor
     dem Block geholt) bleiben 60 s geschützt. */
  /* Snapshot 85 (3958): Blocklisten-Eintrag auch als blocked_user/
     blocked_id – nur so geliefert, fiel die Blockierung aus dem
     Sync/Set und die Person tauchte wieder ueberall auf.
     Widerspruechliche IDs blockieren niemanden (3551). */
  function blockEntryId(b) {
    if (!b || typeof b !== 'object' || Array.isArray(b)) return null;
    var obj = function (v) {
      return v && typeof v === 'object' && !Array.isArray(v) ? v : null;
    };
    var blockedUser = obj(b.blocked_user), blocked = obj(b.blocked);
    var raw = [b.id, b.user_id, b.blocked_id, b.blocked_user_id,
      blockedUser && blockedUser.id, blockedUser && blockedUser.user_id,
      blocked && blocked.id, blocked && blocked.user_id];
    if (conflictingIds(raw)) return null;
    var bid = null;
    raw.forEach(function (v) {
      if (bid == null && v != null) bid = validId(v);
    });
    return bid;
  }
  function syncBlocksFromServer(rawBlocks, truncated) { /* 2857 */
    var raw = Array.isArray(rawBlocks) ? rawBlocks : [];
    var now = Date.now();
    /* Snapshot 58: Frisch Entblockte (60 s) darf eine ältere, noch
       unterwegs gewesene Blocklisten-Antwort nicht wieder blockieren. */
    Object.keys(state.unblockedLocal).forEach(function (id) {
      if (now - (Number(state.unblockedLocal[id]) || 0) > 60000) {
        delete state.unblockedLocal[id];
      }
    });
    var seen = {}, list = [];
    raw.forEach(function (b) {
      /* Snapshot 81 (3551): id/user_id-Konflikt (oder verschachtelt
         fremd) ist keine echte Blockierung – sonst blockiert/
         entblockt die Liste eine andere Person als gezeigt. */
      var bid = blockEntryId(b); /* 3958 */
      if (bid == null || nestedIdConflict(b, bid) ||
          seen[String(bid)]) return;
      if (state.myId != null && String(bid) === String(state.myId)) return;
      if (state.unblockedLocal[String(bid)]) return;
      seen[String(bid)] = true;
      list.push(Object.assign({}, b, { user_id: bid }));
    });
    Object.keys(seen).forEach(function (id) {
      if (!state.blockedIdsLocal[id]) state.blockedIdsLocal[id] = now;
    });
    /* Snapshot 74 (2857): exakt 200 ohne Kappung ist komplett -
       truncated=false darf lokale Alt-Eintraege entfernen. */
    if (truncated === false || (truncated !== true && raw.length < 200)) {
      Object.keys(state.blockedIdsLocal).forEach(function (id) {
        var stamp = Number(state.blockedIdsLocal[id]) || 0;
        if (!seen[id] && now - stamp > 60000) {
          delete state.blockedIdsLocal[id];
          delete state.blockedLocalNames[id];
        }
      });
    }
    /* Snapshot 58: Gerade erst selbst Blockierte, die in dieser
       (älteren) Server-Liste noch fehlen, bleiben auch in der
       sichtbaren Blockliste – mit dem echten Namen vom Blockieren,
       nicht nur unsichtbar in blockedIdsLocal. */
    Object.keys(state.blockedIdsLocal).forEach(function (id) {
      if (seen[id]) return;
      var stamp = Number(state.blockedIdsLocal[id]) || 0;
      if (now - stamp <= 60000 && state.blockedLocalNames[id]) {
        list.push({ user_id: isNaN(Number(id)) ? id : Number(id),
          display_name: state.blockedLocalNames[id] });
        seen[id] = true;
      }
    });
    state.blocks = list;
    return list;
  }
  function loadFriends() {
    var seq = ++state.friendsSeq;
    /* 99/5345: Echte Liste beim Aktualisieren nicht durch
       Lade-/Fehleransicht ersetzen. */
    if (!state.friends) {
      invalidateLiveSig('friends'); /* 113/6744 */
      els.friendsBody.replaceChildren(loadingBox('Freunde werden geladen …', loadFriends) /*139*/);
    }
    return Promise.all([
      apiGetShared('/friends', { timeoutMs: 8000, maxAttempt: 1 }) /*139*/.catch(function (e) { return { loadError: e.message }; }),
      apiGetShared('/follow-requests', { timeoutMs: 8000, maxAttempt: 1 }) /*139*/.catch(function (e) { return { loadError: e.message }; }),
      apiGetShared('/chat-rooms/blocks', { timeoutMs: 8000, maxAttempt: 1 }) /*139*/.catch(function (e) { return { loadError: e.message }; }),
      apiGetShared('/chat-rooms/friend-voice', { timeoutMs: 8000, maxAttempt: 1 }) /*139*/.catch(function (e) { return { loadError: e.message }; })
    ]).then(function (all) {
      if (seq !== state.friendsSeq) return; /* veraltete Antwort */
      /* 99/5345: ok:true ohne die versprochenen Arrays ist ein
         Teilfehler, keine leere Freunde-/Anfragen-/Blockliste. */
      var partBad = function (d, keys) {
        return !d || d.loadError || keys.some(function (k) {
          return !Array.isArray(d[k]);
        });
      };
      if (partBad(all[0], ['friends', 'following', 'followers']) &&
          !(all[0] && all[0].loadError)) {
        all[0] = { loadError: unexpectedError().message };
      }
      if (partBad(all[1], ['incoming', 'outgoing']) &&
          !(all[1] && all[1].loadError)) {
        all[1] = { loadError: unexpectedError().message };
      }
      if (partBad(all[2], ['blocks']) &&
          !(all[2] && all[2].loadError)) {
        all[2] = { loadError: unexpectedError().message };
      }
      /* Teilfehler ehrlich zeigen statt „keine Anfragen/niemand
         blockiert“ – geladene Teile bleiben trotzdem nutzbar. */
      state.friendsErrors = {
        friends: all[0] && all[0].loadError ? all[0].loadError : null,
        requests: all[1] && all[1].loadError ? all[1].loadError : null,
        blocks: all[2] && all[2].loadError ? all[2].loadError : null
      };
      var prevFriends = state.friends, prevRequests = state.followRequests;
      var prevCapped = state.friendsCapped || {};
      state.friends = state.friendsErrors.friends && prevFriends
        ? prevFriends : {
        /* Snapshot 80 (3454): Freund nur bei gegenseitigem Folgen –
           explizit mutual=false ist kein Freund (fehlend: Server). */
        friends: dedupePeople(all[0] && all[0].friends).filter(function (x) {
          /* 3755: mutual=false auch verschachtelt ist kein Freund. */
          return !nestedOptOut(x, 'mutual');
        }),
        following: dedupePeople(all[0] && all[0].following),
        followers: dedupePeople(all[0] && all[0].followers)
      };
      state.followRequests = state.friendsErrors.requests && prevRequests
        ? prevRequests : {
        incoming: dedupePeople(all[1] && all[1].incoming),
        outgoing: dedupePeople(all[1] && all[1].outgoing)
      };
      /* Snapshot 57: Kappung an Rohseiten messen (Dedupe/Block-
         Filter verkleinern die sichtbare Liste). Freunde leitet der
         Server aus „Folge ich“ (max. 200) ab. */
      function rawLen(v) { return Array.isArray(v) ? v.length : 0; }
      /* 3454: Server-truncated schlägt die 200er-Raterei (genau
         200 sind komplett, wenn der Server das sagt). Das Flag gilt
         für beide Listen zusammen – eine Liste unter 200 ist
         trotzdem sicher komplett. */
      var friendsTrunc = all[0] && typeof all[0].truncated === 'boolean'
        ? all[0].truncated : null;
      var cappedList = function (raw) {
        return friendsTrunc != null
          ? friendsTrunc && rawLen(raw) >= 200
          : rawLen(raw) >= 200;
      };
      state.friendsCapped = {
        friends: cappedList(all[0] && all[0].following),
        following: cappedList(all[0] && all[0].following),
        followers: cappedList(all[0] && all[0].followers),
        /* Snapshot 78 (3259): Server-Flags statt 100er-Raterei. */
        incoming: typeof (all[1] && all[1].incoming_truncated) === 'boolean'
          ? all[1].incoming_truncated
          : typeof (all[1] && all[1].truncated) === 'boolean'
            ? all[1].truncated
            : rawLen(all[1] && all[1].incoming) >= 100,
        outgoing: typeof (all[1] && all[1].outgoing_truncated) === 'boolean'
          ? all[1].outgoing_truncated
          : typeof (all[1] && all[1].truncated) === 'boolean'
            ? all[1].truncated
            : rawLen(all[1] && all[1].outgoing) >= 100,
        blocks: (all[2] && typeof all[2].truncated === 'boolean')
          ? all[2].truncated : rawLen(all[2] && all[2].blocks) >= 200
      };
      /* 99/5345: Kappung erhaltener Listen bleibt ehrlich. */
      if (state.friendsErrors.friends) {
        state.friendsCapped.friends = !!prevCapped.friends;
        state.friendsCapped.following = !!prevCapped.following;
        state.friendsCapped.followers = !!prevCapped.followers;
      }
      if (state.friendsErrors.requests) {
        state.friendsCapped.incoming = !!prevCapped.incoming;
        state.friendsCapped.outgoing = !!prevCapped.outgoing;
      }
      if (state.friendsErrors.blocks) {
        state.friendsCapped.blocks = !!prevCapped.blocks;
      }
      var blocksBeforeFriends = blockedIdSet();
      if (!state.friendsErrors.blocks) {
        syncBlocksFromServer(all[2] && all[2].blocks,
          all[2] && all[2].truncated);
      } else if (!Array.isArray(state.blocks)) {
        state.blocks = [];
      }
      /* Block gilt überall: blockierte Personen stehen in keiner
         Freunde-/Anfragen-Liste und zählen in keiner Badge. */
      /* 4549: Ungelesen je Freund nur aus echten Threads. */
      if (all[3] && all[3].loadError) { /* 100/5445 */
        state.friendThreadsError = all[3].loadError;
        if (state.friendThreads == null) state.friendThreads = [];
      } else if (all[3] && !all[3].loadError &&
          !Array.isArray(all[3].threads)) {
        /* 99/5345: kaputt != keine Freunde-Chats. */
        state.friendThreadsError = unexpectedError().message;
        if (state.friendThreads == null) state.friendThreads = [];
      } else if (all[3] && !all[3].loadError) {
        applyFriendThreads(all[3]);
        var unreadByFriend = Object.create(null);
        (state.friendThreads || []).forEach(function (t) {
          if (t && t.user) unreadByFriend[String(t.user.id)] = t.unread_count;
        });
        state.friends.friends.forEach(function (x) {
          if (unreadByFriend[String(x.user_id)] != null)
            x.voice_unread_count = unreadByFriend[String(x.user_id)];
        });
      }
      var blockedFriends = blockedIdSet();
      ['friends', 'following', 'followers'].forEach(function (k) {
        state.friends[k] = state.friends[k].filter(function (x) {
          return !blockedFriends[String(x.user_id)];
        });
      });
      ['incoming', 'outgoing'].forEach(function (k) {
        state.followRequests[k] = state.followRequests[k].filter(function (x) {
          return !blockedFriends[String(x.user_id)];
        });
      });
      if (!state.friendsErrors.requests) {
        setFriendsBadge(state.followRequests.incoming.length,
          state.friendsCapped.incoming);
      } else {
        badgeUnknown('friends'); /* alter Zaehler waere falsch exakt */
      }
      renderFriends();
      /* Snapshot 62: Block/Entblocken auf anderem Gerät hier
         entdeckt – Räume und Postfach-Badges echt nachzählen,
         statt Ungelesene Blockierter weiter zu zeigen. */
      if (!state.friendsErrors.blocks &&
          blockedSetChanged(blocksBeforeFriends, blockedIdSet())) {
        if (state.query.trim()) state.roomsBadgeSum = null;
        loadRooms();
        loadBadges();
      }
    });
  }
  function decideFollowRequest(person, action, btn, after) {
    /* 107/6146: kaputte/eigene ID oder fremde Aktion gar nicht
       erst senden (idNum(null) war ein sicherer Server-Fehler). */
    if (!person || validId(person.user_id) == null ||
        ['accept', 'decline', 'cancel'].indexOf(action) === -1 ||
        (state.myId != null &&
         String(person.user_id) === String(state.myId))) {
      toast('Diese Anfrage geht gerade nicht. Bitte Ansicht aktualisieren.');
      loadFriends();
      return;
    }
    if (personBusy(person.user_id)) return; /* 1959 */
    withBusy('person-' + person.user_id, btn, '…', function () {
      return api('/follow-requests', { method: 'POST',
        body: { user_id: idNum(person.user_id), action: action } }).then(function (data) {
          if ((data && data.action != null && data.action !== action) ||
              !actionIdMatches(data,
                ['target_user_id', 'requester_id', 'from_user_id'],
                person.user_id) ||
              (action === 'cancel' && data && 'cancelled' in data &&
                !isTrue(data.cancelled))) {
            loadFriends();
            throw actionMismatchError();
          }
          toast(action === 'accept'
            ? '„' + nameOf(person) + '“ folgt dir jetzt.'
            : action === 'decline' ? 'Anfrage abgelehnt.' : 'Anfrage zurückgezogen.');
          loadFriends(); refreshPeopleSearch(); /* Snapshot 60 */
          if (after) after();
        });
    }).catch(function (e) { toast(e && e.message ? e.message : 'Das hat gerade nicht geklappt. Bitte erneut versuchen.'); loadFriends(); });
  }
  function blockedIdSet() {
    var set = Object.create(null); /* 2357: „__proto__“ vergiftet nichts */
    (state.blocks || []).forEach(function (b) {
      /* 3551: Konflikt-Eintrag blockiert niemanden (s. o.). */
      var bid = blockEntryId(b); /* 3958 */
      if (bid != null && !nestedIdConflict(b, bid)) {
        set[String(bid)] = true;
      }
    });
    Object.keys(state.blockedIdsLocal || {}).forEach(function (id) {
      if (validId(id) != null) set[id] = true;
    });
    return set;
  }
  /* Snapshot 62: Block-Stand von einem anderen Gerät erkennen –
     Raumliste/Badge zählen Ungelesene serverseitig ohne Blockierte,
     ein alter Listenstand stimmt dann nicht mehr. */
  function blockedSetChanged(before, after) {
    var keys = Object.create(null);
    Object.keys(before || {}).forEach(function (k) { keys[k] = true; });
    Object.keys(after || {}).forEach(function (k) { keys[k] = true; });
    return Object.keys(keys).some(function (k) {
      return !!before[k] !== !!after[k];
    });
  }
  function renderFriends() {
    var sig = liveSigOf([liveMinute(), state.friendsFilter,
      state.friends, state.followRequests, state.friendsErrors,
      state.friendsCapped, blockedIdSet()]);
    if (liveRenderSkip('friends', els.friendsBody, sig)) return;
    preserveListUi(els.friendsView, renderFriendsNow);
    liveRenderDone('friends', els.friendsBody, sig);
  }
  function renderFriendsNow() {
    var blocked = blockedIdSet();
    var body = els.friendsBody;
    body.replaceChildren();
    if (!state.friends) return;
    var req = state.followRequests || { incoming: [], outgoing: [] };
    if (state.friendsErrors && state.friendsErrors.requests) {
      body.appendChild(sectionHead('Follow-Anfragen'));
      body.appendChild(errorBox(
        'Follow-Anfragen konnten nicht geladen werden: ' +
        state.friendsErrors.requests, loadFriends));
    }

    if (req.incoming.length) {
      body.appendChild(sectionHead('Follow-Anfragen an dich (' + req.incoming.length +
        (state.friendsCapped.incoming ? '+' : '') + ')'));
      if (state.friendsCapped.incoming) {
        body.appendChild(el('p', 'flvc-note',
          'Zeigt höchstens die ersten 100 Follow-Anfragen – weitere können fehlen.'));
      }
      req.incoming.forEach(function (p) {
        body.appendChild(friendRow(p,
          p.created_at ? 'angefragt ' + relativeLabel(p.created_at) : 'möchte dir folgen',
          blocked[String(p.user_id)]
            ? [el('span', 'flvc-role', '⛔ Blockiert')]
            : [smallBtn('Annehmen', 'primary', function (b) { decideFollowRequest(p, 'accept', b); }),
               smallBtn('Ablehnen', 'ghost', function (b) { decideFollowRequest(p, 'decline', b); })]));
      });
    }
    if (req.outgoing.length) {
      body.appendChild(sectionHead('Deine offenen Anfragen (' + req.outgoing.length +
        (state.friendsCapped.outgoing ? '+' : '') + ')'));
      if (state.friendsCapped.outgoing) {
        body.appendChild(el('p', 'flvc-note',
          'Zeigt höchstens die ersten 100 offenen Anfragen – weitere können fehlen.'));
      }
      req.outgoing.forEach(function (p) {
        body.appendChild(friendRow(p, 'Anfrage läuft',
          [smallBtn('Zurückziehen', 'ghost', function (b) { decideFollowRequest(p, 'cancel', b); })]));
      });
    }

    if (state.friendsErrors && state.friendsErrors.friends) {
      body.appendChild(sectionHead('Freunde'));
      body.appendChild(errorBox(
        'Freunde konnten nicht geladen werden: ' +
        state.friendsErrors.friends, loadFriends));
    } else {
    var filters = [
      ['friends', '🤝 Freunde', state.friends.friends],
      ['following', 'Folge ich', state.friends.following],
      ['followers', 'Follower', state.friends.followers]
    ];
    var chips = el('div', 'flvc-filters');
    chips.setAttribute('role', 'group');
    chips.setAttribute('aria-label', 'Freunde filtern');
    filters.forEach(function (f) {
      /* Server liefert max. 200 je Liste: '+' statt falscher Gesamtzahl. */
      /* Freunde werden aus „Folge ich“ (max. 200) abgeleitet: ist
         diese Liste voll, kann die Freunde-Zahl zu klein sein. */
      var capped = !!state.friendsCapped[f[0]];
      var b = el('button', 'flvc-filter' + (state.friendsFilter === f[0] ? ' on' : ''),
        f[1] + ' (' + f[2].length + (capped ? '+' : '') + ')');
      b.type = 'button';
      b.setAttribute('aria-pressed', state.friendsFilter === f[0] ? 'true' : 'false');
      b.addEventListener('click', function () {
        state.friendsFilter = f[0]; renderFriends();
      });
      chips.appendChild(b);
    });
    body.appendChild(chips);

    var list = state.friends[state.friendsFilter] || [];
    if (!list.length) {
      body.appendChild(emptyBox('👥',
        state.friendsFilter === 'friends'
          ? 'Noch keine Freunde. Gegenseitig folgen = Freunde.' /* 133 */
          : state.friendsFilter === 'following'
            ? 'Du folgst noch niemandem. Suche oben nach Personen.'
            : 'Dir folgt noch niemand.',
        state.friendsFilter === 'friends' ? '📤 Freunde einladen' : null,
        state.friendsFilter === 'friends' ? focusFriendInvite : null));
    } else {
      list.forEach(function (p) {
        var buttons = [];
        var following = state.friends.following.some(function (x) {
          return String(x.user_id) === String(p.user_id);
        });
        if (blocked[String(p.user_id)]) {
          buttons.push(el('span', 'flvc-role', '⛔ Blockiert'));
        } else if (state.friendsFilter === 'friends' || isTrue(p.mutual)) {
          /* 4541: Direkt-Voice nur fuer gegenseitige Freunde.
             4549: Ungelesen nur, wenn der Server es echt liefert. */
          var voiceUnread = count(p.voice_unread_count != null
            ? p.voice_unread_count
            : p.unread_voice_count != null ? p.unread_voice_count
            : p.voice_unread);
          var voiceBtn = smallBtn('🎙️ Voice' +
            (voiceUnread > 0 ? ' (' + (voiceUnread > 99 ? '99+' : voiceUnread) + ')' : ''),
            'primary', function () { openFriendVoice(p); });
          voiceBtn.setAttribute('aria-label',
            'Nachrichten mit ' + nameOf(p) + ' öffnen' +
            (voiceUnread > 0 ? ', ' + voiceUnread + ' ungelesen' : ''));
          buttons.push(voiceBtn);
        } else if (state.friendsFilter === 'followers' && !following) {
          buttons.push(smallBtn('Zurückfolgen', 'primary', function (b) {
            followAction(p.user_id, 'follow', b, function (data) {
              toast(data && isTrue(data.requested)
                ? 'Follow-Anfrage an „' + nameOf(p) + '“ gesendet.'
                : 'Du folgst „' + nameOf(p) + '“ jetzt.');
              loadFriends();
            });
          }));
        }
        body.appendChild(friendRow(p, null, buttons, 'friend', following));
      });
      if (state.friendsCapped[state.friendsFilter]) {
        body.appendChild(el('p', 'flvc-note',
          'Zeigt höchstens die ersten 200 Einträge dieser Liste – weitere können fehlen.'));
      }
    }
    }

    /* Snapshot 62: Bei Ladefehler keine alte Blockiert-Zahl in der
       Überschrift zeigen, während die Liste ehrlich Fehler zeigt. */
    body.appendChild(sectionHead('⛔ Blockiert' +
      (!(state.friendsErrors && state.friendsErrors.blocks) &&
        state.blocks && state.blocks.length
        ? ' (' + state.blocks.length + (state.friendsCapped.blocks ? '+' : '') + ')'
        : '')));
    if (state.friendsErrors && state.friendsErrors.blocks) {
      body.appendChild(errorBox(
        'Blockliste konnte nicht geladen werden: ' +
        state.friendsErrors.blocks, loadFriends));
    } else if (!state.blocks || !state.blocks.length) {
      body.appendChild(el('p', 'flvc-note', 'Du hast niemanden blockiert.'));
    } else {
      if (state.friendsCapped.blocks) {
        body.appendChild(el('p', 'flvc-note',
          'Nur erste 200 gezeigt.' /* 133 */));
      }
      state.blocks.forEach(function (p) {
        var person = Object.assign({}, p, { user_id: p.user_id != null ? p.user_id : p.id });
        var row = el('div', 'flvc-member');
        row.appendChild(avatar(person, true));
        var who = el('div', 'flvc-member-who');
        who.appendChild(nameButton(person, nameOf(person)));
        var sub = [];
        if (usernameLabel(person.username)) sub.push(usernameLabel(person.username));
        if (p.blocked_at) sub.push('blockiert ' + relativeLabel(p.blocked_at));
        if (sub.length) who.appendChild(el('span', null, sub.join(' · ')));
        row.appendChild(who);
        row.appendChild(smallBtn('Entblocken', 'ghost', function (btn) {
          unblockPerson(person.user_id, nameOf(person), btn);
        }));
        body.appendChild(row);
      });
    }
  }

  /* Personen-Suche (Freunde): echte Suche, ehrlich leer. */
  var peopleTimer = null;
  if (els.peopleSearchClear && els.peopleSearch) {
    els.peopleSearchClear.addEventListener('click', function () {
      els.peopleSearch.value = '';
      els.peopleSearch.dispatchEvent(new Event('input'));
      els.peopleSearch.focus();
    });
  }
  if (els.peopleSearch) {
    /*153/KI8 (11972): natives X im type=search feuert in
      manchen Browsern nur 'search', kein 'input' - sonst
      blieben alte Treffer stehen, obwohl Feld leer ist.*/
    els.peopleSearch.addEventListener('search', function () {
      els.peopleSearch.dispatchEvent(new Event('input')); });
    els.peopleSearch.addEventListener('input', function () {
      clearTimeout(peopleTimer);
      var q = normalizeSearchQuery(els.peopleSearch.value);
      var seq = ++state.peopleSeq;
      if (els.peopleSearchClear) {
        els.peopleSearchClear.hidden = !els.peopleSearch.value;
      }
      if (codePointLen(q) < 2) { /* 2359: ein Emoji = 1 Zeichen */
        els.peopleResults.replaceChildren();
        if (codePointLen(q) === 1) {
          els.peopleResults.appendChild(el('p', 'flvc-note',
            'Mindestens 2 Zeichen eingeben – gesucht werden nur echt registrierte Personen.'));
        }
        return;
      }
      if (hasCoordinates(q)) { /* 100/5443 */
        els.peopleResults.replaceChildren(el('p', 'flvc-note',
          'Bitte keine genauen Koordinaten suchen – ein Name reicht.'));
        return;
      }
      peopleTimer = setTimeout(function () {
        els.peopleResults.replaceChildren(el('p', 'flvc-note', 'Suche läuft …'));
        api('/search?q=' + encodeURIComponent(q)).then(function (data) {
          if (seq !== state.peopleSeq) return;
          if (!Array.isArray(data.users)) throw unexpectedError();
          els.peopleResults.replaceChildren();
          /* Suche: keine Doppelgaenger, nicht ich selbst und keine
             von mir blockierte Person mit Folgen-Knopf. */
          var blockedIds = blockedIdSet();
          var users = dedupePeople(data.users).filter(function (p) {
            return !blockedIds[String(p.user_id)];
          });
          if (!users.length) {
            els.peopleResults.appendChild(el('p', 'flvc-note',
              'Keine Person gefunden. Schreibweise prüfen oder einladen.' /* 133 */));
            var inviteBtn = smallBtn('📤 Freunde einladen', 'primary',
              function () { focusFriendInvite(); });
            els.peopleResults.appendChild(inviteBtn);
            return;
          }
          if (typeof data.truncated === 'boolean' ? data.truncated
              : typeof data.has_more === 'boolean' ? data.has_more
              : Array.isArray(data.users) && data.users.length >= 30) {
            els.peopleResults.appendChild(el('p', 'flvc-note',
              'Zeigt höchstens die ersten 30 Treffer – Suche verfeinern für mehr.'));
          }
          users.forEach(function (p) {
            var buttons = [];
            if (isTrue(p.following_by_me)) {
              buttons.push(el('span', 'flvc-role', 'Folgst du'));
            } else if (isTrue(p.requested_by_me)) {
              buttons.push(smallBtn('Anfrage zurückziehen', 'ghost', function (b) {
                decideFollowRequest(p, 'cancel', b, function () {
                  els.peopleSearch.dispatchEvent(new Event('input'));
                });
              }));
            } else {
              buttons.push(smallBtn(
                p.account_visibility && p.account_visibility !== 'public'
                  ? 'Anfragen' : 'Folgen', 'primary', function (b) {
                  followAction(p.user_id, 'follow', b, function (res) {
                    toast(res && isTrue(res.requested)
                      ? 'Follow-Anfrage an „' + nameOf(p) + '“ gesendet.'
                      : 'Du folgst „' + nameOf(p) + '“ jetzt.');
                    loadFriends();
                    els.peopleSearch.dispatchEvent(new Event('input'));
                  });
                }));
            }
            els.peopleResults.appendChild(friendRow(p,
              p.account_visibility === 'private' ? 'privates Konto'
                : p.account_visibility === 'followers' ? 'nur für Follower' : null,
              buttons, 'friend', isTrue(p.following_by_me)));
          });
        }).catch(function (e) {
          if (seq !== state.peopleSeq) return;
          els.peopleResults.replaceChildren(el('p', 'flvc-note', safeUserMessage(e.message)),
            smallBtn('Erneut versuchen', 'ghost', function () {
              els.peopleSearch.dispatchEvent(new Event('input'));
            }));
        });
      }, 300);
    });
  }

  /* ================= Dating =================
     Regeln: Profil entsteht nur selbst; ohne Profil/Stadt/Standort
     wird NICHTS vom Dating geladen oder gezeigt (kein Discover-Call).
     Chat erst nach gegenseitigem Match (Postfach). */
  var GENDER_LABELS = { female: 'Weiblich', male: 'Männlich', diverse: 'Divers' };
  /* Snapshot 55: Dating ist ohne selbst erstelltes Dating-Profil
     unsichtbar – auch der Tab oben. Erstellt wird es im Profil;
     hier erscheint Dating erst, wenn das Profil existiert. */
  function syncDatingTab() {
    if (!els.tabs) return;
    var tab = els.tabs.querySelector('[data-tab="dating"]');
    if (!tab) return;
    /* Snapshot 79 (3352): Geliefertes Alter ausserhalb 18–120 =
       Dating komplett unsichtbar, auch der Tab. */
    /* 3652: Explizit unverifiziert/deaktiviert/suspendiert/
       gebannt ist auch das eigene Dating unsichtbar (Tab zu). */
    var created = !!(state.datingProfile &&
      !isTestBot(state.datingProfile) && /* 108/6241 Bots nie Dating */
      isTrue(state.datingProfile.profile_created) &&
      !nestedOptOut(state.datingProfile, 'profile_created') && /* 3753 */
      !ageOutOfRange(state.datingProfile) &&
      !explicitlyIneligible(state.datingProfile));
    /* 134: Haupt-Admin darf TEST auch ohne eigenes Profil testen. */
    tab.hidden = !(created || canSeeDatingTestProfiles());
    if (!created && !canSeeDatingTestProfiles() && state.tab === 'dating' &&
        els.datingView && !els.datingView.hidden) {
      showTab('rooms');
    }
  }
  var deepLink146Done = false; /*146: Modus nur einmal aus URL*/
  function loadDatingProfile() {
    var seq = ++state.profileSeq;
    return apiGetShared('/dating/profile',
      { timeoutMs: 6000, maxAttempt: 1 }).then(function (data) { /*135*/
      /* 101/5545: profile fehlt/kein Objekt ist kaputter Erfolg,
         kein "kein Dating-Profil" (Tab/Match wuerden falsch
         schliessen). profile:null bleibt ehrlich "keins". */
      if (!('profile' in data) ||
          (data.profile != null &&
           (typeof data.profile !== 'object' ||
            Array.isArray(data.profile))))
        throw unexpectedError();
      var fetched = data.profile || { profile_created: false };
      /* Veraltete Antwort darf einen neueren Stand (z. B. pausiert
         auf einem anderen Geraet / gerade gespeichert) nicht
         wieder als aktiv zeigen – sie überschreibt den State nicht.
         Snapshot 58: Der Aufrufer bekommt aber sein echt geladenes
         Profil statt eines leeren Altstands; sonst warf ein
         paralleler Badge-Lauf Nutzer fälschlich aus Dating/Postfach
         („kein Profil“), obwohl ihr Profil existiert. */
      /* Snapshot 62: Gibt es schon einen neueren Stand im State,
         bekommt auch der Aufrufer diesen – sonst sperrte eine
         veraltete Antwort Postfach/Dating trotz aktivem Profil
         (oder öffnete es trotz Pause) und löschte die Badge. */
      if (seq !== state.profileSeq) {
        return state.datingProfile !== undefined
          ? state.datingProfile : fetched;
      }
      state.datingProfile = fetched;
      captureDatingTestAccess(data); /* 133 */
      rememberMe(state.datingProfile);
      syncDatingTab();
      /*146: Entdecken/In der Naehe/Matches/Daily echt per
         mode, aber nur einmal - spaetere Polls setzen den
         Modus nie zurueck und reissen niemanden aus einem
         anderen Bereich. */
      if (!deepLink146Done) {
        var q146 = new URLSearchParams(location.search);
        if (q146.get('view') === 'dating' && datingActive(fetched)) {
          deepLink146Done = true;
          var mode146 = q146.get('mode');
          if (['discover', 'nearby', 'matches', 'daily'].indexOf(mode146) !== -1)
            state.datingMode = mode146;
          showTab('dating');
        }
      }
      /* Snapshot 80 (3460): Dating inzwischen aus (anderes Gerät/
         Pause/Alter) – offener Match-Chat wird sofort geschlossen,
         statt Nachrichten weiter lesbar zu lassen. */
      if (!datingActive(fetched) && state.match &&
          els.matchView && !els.matchView.hidden) {
        closeMatch(true);
        clearMatchBadge();
        showTab('inbox');
      }
      return state.datingProfile;
    });
  }
  function invalidateDatingViews() {
    state.datingSeq++; state.inboxSeq++; state.datingLoadSeq++;
    state.datingCards = []; state.matchNotice = null; state.matchNoticeId = null;
    state.datingRawCapped = false;
    state.datingNextOffset = null; state.datingPageOffset = 0; /* 134 */
    state.inbox = null; state.inboxLoaded = false;
    state.inboxRawCapped = false;
  }
  function datingActive(p) {
    /* Strikt: eigenes Profil + echte Stadt + Stadt anzeigen + grober
       Standort + sichtbar. show_city allein ohne Stadt reicht nicht.
       Snapshot 78 (3251/3252): Liefert die API ein Alter mit, muss
       es 18–120 sein – sonst bleibt Dating/Postfach zu. */
    /* Snapshot 83 (3753): Auch verschachtelt explizit aus
       (Profil/Sichtbarkeit/Stadt/Standort) oder pausiert ist
       kein aktives eigenes Dating – Top-Level-true allein
       öffnete Karten/Postfach trotz Aus-Stand darunter. */
    return !!(p && !isTestBot(p) && /* 108/6241 */
      isTrue(p.profile_created) && isTrue(p.dating_visible) &&
      isTrue(p.show_city) && safeCity(p.city) && isTrue(p.has_location) &&
      !nestedOptOut(p, 'profile_created') &&
      !nestedOptOut(p, 'dating_visible') &&
      !nestedOptOut(p, 'show_city') &&
      !nestedOptOut(p, 'has_location') &&
      !nestedFlagTrue(p, 'dating_suspended') &&
      /* 3858: Verschachtelte Nicht-Stadt/Stadt-Konflikt darunter
         ist kein aktiviertes Stadt-Gate. */
      !['profile', 'user', 'actor', 'sender', 'author', 'from_user',
        'partner', 'other_user', 'match_user'].some(function (key) {
        var n = p[key]; /* 3956 */
        return !!(n && typeof n === 'object' && !Array.isArray(n) &&
          n.city != null && n.city !== '' &&
          (!safeCity(n.city) || safeCity(n.city) !== safeCity(p.city)));
      }) &&
      !ageOutOfRange(p) && /* 3651 */
      !explicitlyIneligible(p)); /* 3652 eigenes Gate ehrlich */
  }
  function pauseDating() {
    /*147 Heisst ehrlich Dating pausieren: der Dezent-Modus
      im Profil ist ein anderer, umkehrbarer Modus (privat,
      Matches nur pausiert). Hier enden Matches endgueltig. */
    confirmAction('Dating pausieren?',
      'Du bist im Dating versteckt, Matches enden endgültig, Standort wird gelöscht.' /*146*/,
      'Ja, pausieren', function () {
        return api('/dating/profile', { method: 'POST', timeoutMs: 8000,
          body: { dating_visible: false } }) /*137*/.then(function () {
            invalidateDatingViews();
            state.datingGateError = null;
            clearMatchBadge();
            /* Snapshot 58: Pausieren ist serverseitig schon Erfolg –
               schlägt nur das Nachladen fehl, dürfen keine Karten
               stehen bleiben und kein Fehler den Erfolg verdecken. */
            return loadDatingProfile().then(function (p) {
              /* 4149: Pausiert nur, wenn der frische Stand es sagt. */
              if (p && isTrue(p.dating_visible) &&
                  !nestedOptOut(p, 'dating_visible')) {
                renderDating();
                toast('Dating konnte nicht pausiert werden – es ist noch sichtbar. Bitte erneut versuchen.');
                return;
              }
              renderDating();
              toast('Dating pausiert. Du bist nicht mehr sichtbar.');
            }, function () {
              if (state.datingProfile) {
                state.datingProfile = Object.assign({},
                  state.datingProfile, { dating_visible: false });
              }
              renderDating();
              toast('Dating pausiert. Du bist nicht mehr sichtbar. Der aktuelle Stand konnte nur nicht neu geladen werden.');
            });
          });
      });
  }
  /* 134/8819: 🤖 TEST-Dating-Modus, NUR Haupt-Admin.
     Eigene Admin-API, nie im echten Swipe/Match/Suche/Zähler
     normaler Nutzer. Server entscheidet (404 = sofort zu).
     Keine echten Fotos: Initialen-Avatar. */
  function datingTestFail134(e) {
    if (e && (e.status === 404 || e.status === 401)) {
      state.canSeeDatingTestProfiles = false;
      state.datingTestDeniedUntil137 = Date.now() + 60000; /*137*/
      state.datingTest134 = null;
      if (state.datingMode === 'test') state.datingMode = 'discover';
      syncDatingTab(); renderDating();
      toast('🤖 TEST nur Haupt-Admin (Admin-Modus an).');
      return true;
    }
    toast(e && e.message ? e.message : 'Fehler.');
    return false;
  }
  function loadDatingTest134() {
    if (!canSeeDatingTestProfiles()) return Promise.resolve();
    if (state.busy['dating-test-load']) return Promise.resolve(); /*135*/
    state.busy['dating-test-load'] = true;
    state.datingTestError135 = null;
    var seq = ++state.datingTestSeq134;
    var fast135 = { timeoutMs: 8000 };
    /*149/10318: TEST nutzt dieselben echten Filter wie
      Entdecken (Alter/Geschlecht/Entfernung aus den eigenen
      Preferences), statt Filter nur zu behaupten. Ohne
      Dating-Profil: alle 50, ehrlich ungefiltert.*/
    var tp149 = (state.datingProfile &&
      state.datingProfile.preferences) || {};
    var tq149 = ['only_unswiped=1'];
    if (['female', 'male', 'diverse'].indexOf(
        tp149.looking_for_gender) !== -1)
      tq149.push('gender=' + tp149.looking_for_gender);
    if (strictAge(tp149.age_min) != null)
      tq149.push('age_min=' + strictAge(tp149.age_min));
    if (strictAge(tp149.age_max) != null)
      tq149.push('age_max=' + strictAge(tp149.age_max));
    if ([0, 5, 10, 25, 50, 100].indexOf(
        num(tp149.max_distance_km)) !== -1)
      tq149.push('max_distance_km=' + num(tp149.max_distance_km));
    return Promise.all([
      api('/admin/dating-test/profiles?' + tq149.join('&'), fast135),
      api('/admin/dating-test/matches', fast135),
      api('/admin/dating-test', fast135)
    ]).then(function (r) {
      if (seq !== state.datingTestSeq134) return;
      captureDatingTestAccess(r[2]);
      if (!canSeeDatingTestProfiles()) { /*137 Server-Nein gewinnt*/
        state.datingTest134 = null;
        if (state.datingMode === 'test') state.datingMode = 'discover';
        syncDatingTab();
        if (state.tab === 'dating') renderDating();
        return;
      }
      var seenSlot137 = Object.create(null);
      var seenMatch141 = Object.create(null); /*141*/
      state.datingTest134 = {
        /* 137/9128: hoechstens 50, jeder Slot einmal. */
        profiles: (Array.isArray(r[0].profiles) ? r[0].profiles : []).filter(function (pr) {
          if (!isDatingTestProfile(pr)) return false;
          var k = String(pr.slot != null ? pr.slot : pr.id);
          if (seenSlot137[k]) return false;
          seenSlot137[k] = true; return true;
        }).slice(0, 50),
        matches: (Array.isArray(r[1].matches) ? r[1].matches : [])
          .filter(function (m) { /*141/9523 Dedupe+echte ID*/
            if (!m || !isDatingTestProfile(m.profile) ||
                validId(m.match_id) == null ||
                seenMatch141[String(m.match_id)]) return false;
            seenMatch141[String(m.match_id)] = true; return true;
          }).slice(0, 50),
        seeded: Math.min(50, Math.max(0, num(r[2].seeded) || 0))
      };
      if (state.datingMode === 'test' && state.tab === 'dating')
        renderDating();
    }).catch(function (e) {
      if (seq !== state.datingTestSeq134) return;
      /*135: kein endlos „TEST laedt“: Fehler + Retry im Panel. */
      if (!datingTestFail134(e)) {
        state.datingTestError135 = e && e.message
          ? e.message : 'TEST konnte nicht geladen werden.';
        if (state.datingMode === 'test' && state.tab === 'dating')
          renderDating();
      }
    }).then(function () {
      state.busy['dating-test-load'] = false;
    });
  }
  function datingTestSwipe134(dir) {
    /*141/9523: Recht bei jeder Aktion erneut pruefen. */
    if (!canSeeDatingTestProfiles()) {
      toast('🤖 TEST nur Haupt-Admin.'); return;
    }
    var t = state.datingTest134;
    var card = t && t.profiles[0];
    if (!card || state.busy['dating-test'] ||
        !(num(card.slot) >= 1 && num(card.slot) <= 50 &&
          num(card.slot) % 1 === 0) ||
        ['left', 'right', 'up'].indexOf(dir) === -1) return; /*141*/
    state.busy['dating-test'] = true;
    api('/admin/dating-test/swipe', { method: 'POST', timeoutMs: 8000,
      body: { slot: card.slot, direction: dir } }) /*137*/
      .then(function (r) {
        if (isTrue(r && r.matched) && validId(r.match_id) != null)
          showMatchModal146(card, r.match_id, true); /*146*/
        toast(isTrue(r && r.matched) ? '🤖 TEST Match!' : /*141 strikt*/
          dir === 'up' ? '⭐ Super-Like (TEST)' : 'Gespeichert (TEST).');
        return loadDatingTest134();
      }).catch(datingTestFail134)
      .then(function () { state.busy['dating-test'] = false; });
  }
  function datingTestChat134(matchId, box) {
    /*141/9523: Kein TEST-Chat ohne aktuelles Server-Ja. */
    if (!canSeeDatingTestProfiles() || validId(matchId) == null) {
      toast('🤖 TEST nur Haupt-Admin.'); return;
    }
    box.replaceChildren(loadingBox('🤖 TEST-Chat lädt …', /*142*/
      function () { datingTestChat134(matchId, box); }));
    api('/admin/dating-test/matches/' + matchId + '/chat',
      { timeoutMs: 8000 }) /*137*/
      .then(function (r) {
        captureDatingTestAccess(r);
        box.replaceChildren();
        box.appendChild(el('p', 'flvc-test-note',
          '🤖 TEST-Chat · keine echte Person'));
        (r.messages || []).forEach(function (m) {
          var row = el('div', 'flvc-msg ' +
            (m.sender === 'admin' ? 'me' : 'other'));
          if (m.kind === 'voice' && validId(m.id) != null) {
            /*144/9815 Liste liefert nur Marker (kein Base64-
              Berg) - Voice einzeln laden, sonst leere Blase. */
            var vBtn = smallBtn('🎙️ Voice' +
              (num(m.duration_ms) ? ' ' +
                Math.max(1, Math.round(num(m.duration_ms) / 1000)) +
                's' : ''), 'ghost', function () {
              vBtn.disabled = true; vBtn.textContent = 'Lädt …';
              api('/admin/dating-test/matches/' + matchId +
                  '/chat?voice_id=' + encodeURIComponent(m.id),
                  { timeoutMs: 10000 }).then(function (vr) {
                var vm = vr && vr.message;
                if (!vm || String(vm.id) !== String(m.id) ||
                    ['audio/webm', 'audio/ogg', 'audio/mp4']
                      .indexOf(vm.mime) === -1 ||
                    !/^[A-Za-z0-9+/=]+$/.test(vm.data_base64 || ''))
                  throw new Error('🤖 TEST Voice nicht verfügbar.');
                row.replaceChildren(voicePlayer146(
                  'data:' + vm.mime + ';base64,' + vm.data_base64,
                  m.duration_ms, '🤖 TEST Sprachnachricht',
                  function () {
                    toast('🤖 TEST Voice nicht verfügbar.');
                  })); /*146 Wellenform echt*/
              }).catch(function (e) {
                vBtn.disabled = false;
                vBtn.textContent = '🎙️ Voice erneut laden';
                if (!datingTestFail134(e)) toast(e.message);
              });
            });
            row.appendChild(vBtn);
          } else {
            row.appendChild(el('p', null,
              (m.sender === 'test' ? '🤖 ' : '') +
              String(m.body || '')));
          }
          box.appendChild(row);
        });
        var input = document.createElement('input');
        input.type = 'text'; input.maxLength = 1000;
        input.placeholder = '🤖 TEST Nachricht …';
        input.setAttribute('aria-label', 'TEST Nachricht');
        var send = smallBtn('Senden', 'primary', function () {
          var text = input.value.trim();
          if (!text) return;
          send.disabled = true;
          api('/admin/dating-test/matches/' + matchId + '/chat',
            { method: 'POST', timeoutMs: 8000, body: { body: text } })
            .then(function () { datingTestChat134(matchId, box); })
            .catch(function (e) {
              send.disabled = false; datingTestFail134(e);
            });
        });
        input.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') send.click();
        });
        var recBtn = smallBtn('🎙️ Voice', 'ghost', function () {
          if (!navigator.mediaDevices ||
              !window.MediaRecorder) {
            toast('Voice hier nicht möglich.'); return;
          }
          recBtn.disabled = true;
          gumWithTimeout139({ audio: true }) /*139*/
            .then(function (stream) {
              var chunks = [], started = Date.now();
              var rec = new MediaRecorder(stream);
              rec.ondataavailable = function (ev) {
                if (ev.data && ev.data.size) chunks.push(ev.data);
              };
              rec.onstop = function () {
                stream.getTracks().forEach(function (tr) {
                  tr.stop();
                });
                var blob = new Blob(chunks,
                  { type: rec.mimeType || 'audio/webm' });
                var mime = blob.type.split(';')[0];
                if (['audio/webm', 'audio/ogg', 'audio/mp4']
                    .indexOf(mime) === -1) mime = 'audio/webm';
                var reader = new FileReader();
                reader.onload = function () {
                  var b64 = String(reader.result || '')
                    .split(',')[1] || '';
                  api('/admin/dating-test/matches/' + matchId +
                      '/voice', { method: 'POST', timeoutMs: 15000, body: {
                    duration_ms: Math.max(500,
                      Date.now() - started),
                    mime: mime, data_base64: b64 } })
                    .then(function () {
                      datingTestChat134(matchId, box);
                    }).catch(datingTestFail134);
                };
                reader.readAsDataURL(blob);
              };
              rec.start();
              recBtn.textContent = '⏹️ Stopp';
              recBtn.disabled = false;
              recBtn.onclick = function () { rec.stop(); };
              setTimeout(function () {
                if (rec.state !== 'inactive') rec.stop();
              }, 120000);
            }).catch(function () {
              recBtn.disabled = false;
              toast('Mikrofon nicht erlaubt.');
            });
        });
        var row2 = el('div', 'flvc-dating-filters');
        row2.appendChild(input); row2.appendChild(send);
        row2.appendChild(recBtn);
        box.appendChild(row2);
      }).catch(function (e) {
        /* 137/9126: Fehler ersetzt Ladebox (war Endlos-Spinner). */
        if (!datingTestFail134(e) && box.isConnected)
          box.replaceChildren(errorBox(
            e && e.message ? e.message
              : '🤖 TEST-Chat konnte nicht geladen werden.',
            function () { datingTestChat134(matchId, box); }));
      });
  }
  function datingTestPanel134() {
    var wrap = el('div', 'flvc-card');
    wrap.appendChild(el('h2', null, '🤖 TEST-Dating (nur Haupt-Admin)'));
    wrap.appendChild(el('p', 'flvc-test-note',
      '🤖 TEST – keine echten Personen/Fotos. Normale Nutzer ' +
      'sehen das nie.'));
    var t = state.datingTest134;
    /*141/9523: Seed/Undo/Loeschen nur mit aktuellem
       Server-Ja und nie doppelt (Doppelklick-Undo nahm
       sonst zwei Entscheidungen zurueck). */
    function testAction141(fn) {
      if (!canSeeDatingTestProfiles()) {
        toast('🤖 TEST nur Haupt-Admin.'); return;
      }
      if (state.busy['dating-test-action141']) return;
      state.busy['dating-test-action141'] = true;
      Promise.resolve().then(fn).catch(datingTestFail134)
        .then(function () {
          state.busy['dating-test-action141'] = false;
        });
    }
    var bar = el('div', 'flvc-dating-filters');
    bar.appendChild(smallBtn('🌱 50 TEST seeden', 'primary',
      function () {
        testAction141(function () {
          return api('/admin/dating-test/seed',
            { method: 'POST', timeoutMs: 10000,
              body: { count: 50 } }) /*137*/.then(function (r) {
            /*153/11944 ehrliche Zahl + Support-Stand*/
            toast('🤖 ' + Math.min(50, Math.max(0,
              num(r && r.seeded) || 0)) + '/50 TEST bereit.' +
              (r && r.support_report_created === false
                ? ' Support-Meldung fehlt.' : ''));
            return loadDatingTest134();
          });
        });
      }));
    bar.appendChild(smallBtn('↩️ Undo', 'ghost', function () {
      testAction141(function () {
        return api('/admin/dating-test/undo',
          { method: 'POST', timeoutMs: 8000, body: {} })
          .then(function () { return loadDatingTest134(); });
      });
    }));
    bar.appendChild(smallBtn('🗑️ TEST löschen', 'ghost',
      function () {
        if (!window.confirm('Alle 🤖 TEST-Profile löschen?'))
          return;
        testAction141(function () {
          return api('/admin/dating-test/delete',
            { method: 'POST', timeoutMs: 10000,
              body: {} }) /*137*/.then(function (r) {
            /*153/11945 echte geloeschte Zahl*/
            toast('🤖 ' + Math.max(0, num(r && r.deleted) || 0) +
              ' TEST gelöscht.' +
              (r && r.support_reports_deleted === -1
                ? ' Support-Meldung blieb stehen.' : ''));
            return loadDatingTest134();
          });
        });
      }));
    wrap.appendChild(bar);
    if (!t) {
      if (state.datingTestError135) {
        wrap.appendChild(errorBox(state.datingTestError135,
          function () { loadDatingTest134(); renderDating(); }));
      } else {
        wrap.appendChild(loadingBox('🤖 TEST lädt …', /*142 ein Retry, nicht zwei*/
          function () { loadDatingTest134(); }));
        loadDatingTest134();
      }
      return wrap;
    }
    wrap.appendChild(el('p', 'flvc-note',
      '🤖 ' + t.seeded + '/50 TEST · ' + t.matches.length +
      ' Matches · ' + t.profiles.length + ' übrig'));
    var card = t.profiles[0];
    if (card) {
      var c = el('article', 'flvc-dating-card');
      var heroSvg145 = testAvatarSvg145(card); /*145/9929*/
      if (heroSvg145) {
        var heroImg145 = document.createElement('img');
        heroImg145.className = 'flvc-dating-hero flvc-test-hero';
        heroImg145.alt = '🤖 TEST-Profil, keine echte Person';
        heroImg145.loading = 'eager'; heroImg145.decoding = 'async';
        heroImg145.draggable = false; heroImg145.style.touchAction = 'pan-y';
        heroImg145.src = heroSvg145; c.appendChild(heroImg145);
      } else {
        var hero = el('div','flvc-dating-hero flvc-dating-hero-fallback flvc-test-hero',
          '🤖 ' + (textField(card.initials).slice(0, 4) || 'TEST'));
        c.appendChild(hero);
      }

      c.appendChild(el('h2', 'flvc-dating-name',
        nameOf(card) + (strictAge(card.age) != null
          ? ', ' + strictAge(card.age) : ''))); /*141*/
      c.appendChild(el('p', 'flvc-dating-meta',
        [textField(card.gender), safeCity(card.city),
         coarseDistanceLabel(card.distance_label) ||
         (num(card.distance_km) != null && num(card.distance_km) >= 0
           ? coarseDistanceLabel(num(card.distance_km) < 7
               ? 'weniger als ca. 10 km'
               : num(card.distance_km) < 17 ? 'ca. 10 km'
               : num(card.distance_km) < 37 ? 'ca. 25 km'
               : num(card.distance_km) < 75 ? 'ca. 50 km'
               : 'über 50 km') : ''), /*144 nur grob*/
         textField(card.interests)].filter(Boolean).join(' · ')));
      c.appendChild(el('p', 'flvc-dating-bio',
        textField(card.bio)));
      var startX = null, startY = null;
      c.style.touchAction = 'pan-y'; /*135 Scroll bleibt Scroll*/
      c.addEventListener('pointerdown', function (e) {
        if (e.button != null && e.button !== 0) return; /*141*/
        if (e.target.closest('button, a, input, select, textarea'))
          return;
        startX = e.clientX; startY = e.clientY;
      });
      c.addEventListener('pointercancel', function () {
        startX = startY = null;
      });
      c.addEventListener('pointerup', function (e) {
        if (startX == null) return;
        var dx = e.clientX - startX, dy = e.clientY - startY;
        startX = startY = null;
        if (dy < -60 && Math.abs(dy) > Math.abs(dx))
          datingTestSwipe134('up');
        else if (dx > 60 && Math.abs(dx) > Math.abs(dy))
          datingTestSwipe134('right');
        else if (dx < -60 && Math.abs(dx) > Math.abs(dy))
          datingTestSwipe134('left');
      });
      c.tabIndex = 0; /*146 Tastatur wie echtes Dating*/
      c.setAttribute('aria-label',
        '🤖 TEST-Profil. Pfeil links Nein, rechts Ja, hoch Super-Like.');
      c.addEventListener('keydown', function (ev) {
        if (ev.target.closest('button, a, input, select, textarea'))
          return;
        if (ev.key === 'ArrowLeft') {
          ev.preventDefault(); datingTestSwipe134('left');
        } else if (ev.key === 'ArrowRight') {
          ev.preventDefault(); datingTestSwipe134('right');
        } else if (ev.key === 'ArrowUp') {
          ev.preventDefault(); datingTestSwipe134('up');
        }
      });
      var btns = el('div', 'flvc-dating-filters');
      [['✕ Nein', 'left'], ['⭐ Super', 'up'],
       ['❤️ Ja', 'right']].forEach(function (b) {
        btns.appendChild(smallBtn(b[0], 'ghost', function () {
          datingTestSwipe134(b[1]);
        }));
      });
      c.appendChild(btns);
      wrap.appendChild(c);
    } else {
      wrap.appendChild(el('p', 'flvc-note',
        t.seeded ? '🤖 Keine TEST zu deinen Filtern / alle geswiped. Undo, Filter ändern oder neu seeden.' /*149/10318*/
          : '🤖 Noch keine TEST. Oben seeden.'));
    }
    if (t.matches.length) {
      wrap.appendChild(el('h2', 'flvc-subhead', '🤖 TEST-Matches'));
      t.matches.forEach(function (m) {
        var row = el('div', 'flvc-dating-filters');
        row.appendChild(el('span', null,
          nameOf(m.profile) + (strictAge(m.profile.age) != null
            ? ', ' + strictAge(m.profile.age) : ''))); /*141*/
        var chatBox = el('div');
        row.appendChild(smallBtn('💬 Chat', 'ghost', function () {
          datingTestChat134(m.match_id, chatBox);
        }));
        wrap.appendChild(row);
        wrap.appendChild(chatBox);
      });
    }
    return wrap;
  }
  function loadDating() {
    var loadSeq = ++state.datingLoadSeq;
    state.datingGateError = null;
    /*135: bekannter Stand sofort zeigen, frisch im Hintergrund.
       Nur unbekannt = Ladeanzeige (mit Timeout unten). */
    var cached135 = state.datingProfile;
    var cachedShown135 = !!(cached135 &&
      isTrue(cached135.profile_created) && !isTestBot(cached135));
    if (cachedShown135) {
      renderDating();
      if (datingActive(cached135) && state.datingMode !== 'matches' &&
          state.datingMode !== 'test' && state.datingCards.length)
        renderDatingCards();
    } else if (canSeeDatingTestProfiles()) {
      state.datingMode = 'test'; renderDating();
    } else {
      els.datingBody.replaceChildren(
        loadingBox('Dating wird geladen …', loadDating)); /*137*/
    }
    loadDatingProfile().then(function (p) {
      if (loadSeq !== state.datingLoadSeq) return; /* neuerer Stand gewinnt */
      if (!(p && isTrue(p.profile_created)) || isTestBot(p)) {
        /* 134: Haupt-Admin ohne Profil direkt in TEST-Modus. */
        if (canSeeDatingTestProfiles() && !isTestBot(p)) {
          state.datingMode = 'test'; renderDating(); return;
        }
        toast('Dating erscheint erst, wenn du dein Dating-Profil in deinem Profil erstellt hast.');
        if (state.tab === 'dating') showTab('rooms');
        return;
      }
      renderDating();
      if (datingActive(p) && state.datingMode !== 'matches' &&
          state.datingMode !== 'test' &&
          state.datingMode !== 'daily') loadDatingCards(); /*112+146*/
    }).catch(function (e) {
      if (loadSeq !== state.datingLoadSeq) return;
      /*135: gezeigten Stand nicht durch Fehler ersetzen. */
      if (cachedShown135 && state.tab === 'dating') {
        toast('Dating-Stand konnte nicht aktualisiert werden: ' +
          (e && e.message ? e.message : 'Bitte erneut versuchen.'));
        return;
      }
      els.datingBody.replaceChildren(errorBox(
        e && e.message ? e.message
          : 'Dating konnte nicht geladen werden.', loadDating));
    });
  }
  function datingSteps(p) {
    var city = p ? safeCity(p.city) : '';
    var cityDone = !!(p && isTrue(p.profile_created) && isTrue(p.show_city) && city);
    var steps = [
      [!!(p && isTrue(p.profile_created)), 'Dating-Profil selbst erstellt'],
      [cityDone,
        cityDone ? 'Stadt an: ' + city
          : city ? 'Stadt: ' + city + ' – „Stadt anzeigen“ noch aus'
            : 'Stadt fehlt (automatisch, nicht änderbar)'],
      [!!(p && isTrue(p.profile_created) && isTrue(p.has_location)),
        'Grober Standort nur Dating (Koordinaten nie)'],
      [!!(p && isTrue(p.dating_visible) && !isTrue(p.dating_suspended)),
        p && isTrue(p.dating_suspended)
          ? 'Dating von der Moderation pausiert'
          : 'Dating aktiv und sichtbar']
    ];
    var ul = el('ul', 'flvc-steps');
    steps.forEach(function (s) {
      var li = el('li', s[0] ? 'done' : '');
      li.appendChild(el('span', 'mark', s[0] ? '✅' : '⬜'));
      li.appendChild(el('span', null, s[1]));
      ul.appendChild(li);
    });
    return ul;
  }
  function renderDating() {
    var body = els.datingBody;
    var p = state.datingProfile;
    body.replaceChildren();
    /* 134: TEST-Modus unabhaengig vom eigenen Dating-Profil. */
    if (state.datingMode === 'test' && canSeeDatingTestProfiles()) {
      var back134 = smallBtn('💘 Echtes Dating', 'ghost', function () {
        state.datingMode = 'discover'; renderDating();
        if (datingActive(state.datingProfile)) loadDatingCards();
      });
      body.appendChild(back134);
      body.appendChild(datingTestPanel134());
      return;
    }
    if (state.datingMode === 'test') state.datingMode = 'discover';
    if (!p) {
      body.appendChild(loadingBox('Dating wird geladen …', /*142 ein Retry*/
        loadDating));
      return;
    }

    if (isTrue(p.dating_suspended)) {
      var paused = el('div', 'flvc-card');
      paused.appendChild(el('h2', null, '⏸️ Dating pausiert'));
      paused.appendChild(el('p', null,
        'Von Moderation pausiert. Bitte Support kontaktieren.' /* 133 kurz */));
      if (isTrue(p.profile_created)) {
        var viewProfile = el('button', 'flvc-btn ghost', 'Profil ansehen / löschen');
        viewProfile.type = 'button';
        viewProfile.addEventListener('click', openDatingProfileForm);
        paused.appendChild(viewProfile);
      }
      body.appendChild(paused);
      body.appendChild(datingSteps(p));
      return;
    }

    if (!isTrue(p.profile_created)) {
      var intro = el('div', 'flvc-card');
      intro.appendChild(el('h2', null, '💘 Noch kein Dating-Profil'));
      intro.appendChild(el('p', null,
        'Profil selbst erstellen, Stadt + groben Standort an.' /* 133 kurz */));
      var create = el('button', 'flvc-btn primary', 'Dating-Profil erstellen');
      create.type = 'button';
      create.addEventListener('click', openDatingProfileForm);
      intro.appendChild(create);
      body.appendChild(intro);
      body.appendChild(datingSteps(p));
      return;
    }

    if (!datingActive(p)) {
      var setup = el('div', 'flvc-card');
      setup.appendChild(el('h2', null, '💘 Dating fast bereit'));
      setup.appendChild(el('p', null,
        'Noch nicht aktiv – Schritt unten fehlt.' /* 133 kurz */));
      var edit = el('button', 'flvc-btn primary', 'Profil & Stadt bearbeiten');
      edit.type = 'button';
      edit.addEventListener('click', openDatingProfileForm);
      setup.appendChild(edit);
      body.appendChild(setup);
      body.appendChild(datingSteps(p));
      return;
    }

    /* Aktiv: Modus + Karten + Profil-Aktionen */
    var bar = el('div', 'flvc-filters');
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Dating-Modus');
    [['matches', '💬 Matches'], ['discover', '💘 Entdecken'], ['daily', '🌅 Daily'], ['nearby', '📍 In der Nähe']] /*146*/.forEach(function (m) { /* 112/6641 */
      var b = el('button', 'flvc-filter' + (state.datingMode === m[0] ? ' on' : ''), m[1]);
      b.type = 'button';
      b.setAttribute('aria-pressed', state.datingMode === m[0] ? 'true' : 'false');
      b.addEventListener('click', function () {
        state.datingMode = m[0]; renderDating();
        if (m[0] !== 'matches' && m[0] !== 'daily')
          loadDatingCards(); /*112+146 Daily laedt selbst*/
      });
      bar.appendChild(b);
    });
    if (canSeeDatingTestProfiles()) { /* 134 nur Haupt-Admin */
      var testBtn = el('button', 'flvc-filter', '🤖 TEST');
      testBtn.type = 'button';
      testBtn.addEventListener('click', function () {
        state.datingMode = 'test'; renderDating();
      });
      bar.appendChild(testBtn);
    }
    var editBtn = el('button', 'flvc-filter', '✏️ Mein Profil');
    editBtn.type = 'button';
    editBtn.addEventListener('click', openDatingProfileForm);
    bar.appendChild(editBtn);
    var pauseBtn = el('button', 'flvc-filter', '🙈 Dating pausieren'); /*147 ehrlich statt Dezent*/
    pauseBtn.type = 'button';
    pauseBtn.addEventListener('click', pauseDating);
    bar.appendChild(pauseBtn);
    body.appendChild(bar);

    /* Server-Gate trotz aktivem Profil (z. B. privates Konto): ehrlich
       anzeigen statt ewig „Profile werden geladen …“. */
    if (state.datingGateError) {
      var gate = el('div', 'flvc-card');
      gate.appendChild(el('h2', null, '🔒 Dating gerade nicht verfügbar'));
      gate.appendChild(el('p', null,
        safeUserMessage(state.datingGateError))); /* 133 kurz */
      var retryGate = el('button', 'flvc-btn primary', 'Erneut prüfen');
      retryGate.type = 'button';
      retryGate.addEventListener('click', loadDating);
      gate.appendChild(retryGate);
      var editGate = el('button', 'flvc-btn ghost', '✏️ Mein Profil');
      editGate.type = 'button';
      editGate.addEventListener('click', openDatingProfileForm);
      gate.appendChild(editGate);
      var pauseGate = el('button', 'flvc-btn ghost', '⏸️ Pausieren');
      pauseGate.type = 'button';
      pauseGate.addEventListener('click', pauseDating);
      gate.appendChild(pauseGate);
      body.appendChild(gate);
      body.appendChild(datingSteps(p));
      return;
    }

    if (state.datingMode === 'matches') { /* 112/6641 wie WhatsApp-Chatliste */
      body.appendChild(el('h2', 'flvc-subhead', '💬 Deine Matches'));

      var matchBox = el('div', 'flvc-match-list');
      matchBox.id = 'flvc-dating-matches';
      matchBox.appendChild(loadingBox('Matches werden geladen …',
        function () { renderDating(); })); /*137*/
      body.appendChild(matchBox);
      loadDatingMatches(matchBox);
      return;
    }
    if (state.datingMode === 'daily') { /*146/10025*/
      body.appendChild(el('h2', 'flvc-subhead', '🌅 Daily Match'));
      body.appendChild(el('p', 'flvc-note',
        'Ein echtes Profil für heute zu deinen Filtern. ' +
        'Keine Prozent-Angabe, keine Fake-Profile.'));
      var dailyBox146 = el('div');
      dailyBox146.id = 'flvc-dating-daily';
      dailyBox146.appendChild(loadingBox(
        'Daily Match wird geladen …', loadDailyMatch146));
      body.appendChild(dailyBox146);
      body.appendChild(datingFilterBox126());
      loadDailyMatch146();
      return;
    }
    if (state.datingMode === 'nearby') {
      var radiusRow = el('div', 'flvc-sort-row');

      var label = el('label', 'flvc-sort-label', 'Radius ');
      var select = el('select', 'flvc-sort');
      select.setAttribute('aria-label', 'Radius in Kilometern');
      [5, 10, 25, 50, 100].forEach(function (km) {
        var opt = el('option', null, km + ' km');
        opt.value = String(km);
        if (km === state.nearbyRadius) opt.selected = true;
        select.appendChild(opt);
      });
      select.addEventListener('change', function () {
        state.nearbyRadius = num(select.value) || 50;
        loadDatingCards();
      });
      label.appendChild(select);
      radiusRow.appendChild(label);
      /*148/KI2 Server begrenzt Radius auf gespeicherten
        Entfernungs-Filter - ehrlich zeigen statt still
        weniger Treffer bei grossem Radius zu liefern.*/
      var capKm148 = num(state.datingProfile &&
        state.datingProfile.preferences &&
        state.datingProfile.preferences.max_distance_km);
      if (capKm148 > 0 && capKm148 < state.nearbyRadius)
        radiusRow.appendChild(el('span', 'flvc-note',
          'Dein Filter begrenzt auf ' + capKm148 +
          ' km (unten bei Filter änderbar).'));
      body.appendChild(radiusRow);
    }
    /*144/9811 Karte zuerst (wie Bild: grosse Hologramm-Karte
      oben, kein Scrollen an Filter/Boost/Likes vorbei);
      Werkzeuge kompakt darunter, Funktion unveraendert. */
    var cardsBox = el('div');
    cardsBox.id = 'flvc-dating-cards';
    cardsBox.appendChild(loadingBox('Profile werden geladen …',
      loadDatingCards)); /*137*/
    body.appendChild(cardsBox);
    body.appendChild(datingFilterBox126());
    body.appendChild(boostBox126());
    body.appendChild(likesBoxEl());
    body.appendChild(eventsBox146()); /*146*/
    /*135: bekannte Karten sofort statt Lade-Flackern. */
    if (state.datingCards.length || state.matchNotice)
      renderDatingCards();
    /* Karten erst nach dem echten Laden rendern (kein Leer-Flackern);
       loadDatingCards wird von den Aufrufern direkt danach gestartet. */
  }
  /* 130 DATING (8411-8420): Geste+Tastatur, Undo aus DB,
     Filter ehrlich, Likes ohne Stadt/Entfernung, Auto-Live
     ersetzt aktuelle Karte nie. */
  /* 126 DATING: Schnellfilter Alter/Entfernung direkt im
     Dating, echt über dating/preferences gespeichert. */
  function datingFilterBox126() {
    var prefs = (state.datingProfile &&
      state.datingProfile.preferences) || {};
    var box = el('div', 'flvc-card flvc-dating-tool'); /*142 kompakt*/
    box.appendChild(el('h2', null, '🎛️ Filter'));
    var row = el('div', 'flvc-dating-filters');
    function numField(label, value, min, max) {
      var lab = el('label', null, label);
      var input = document.createElement('input');
      input.type = 'number'; input.min = String(min);
      input.max = String(max); input.value = String(value);
      input.setAttribute('aria-label', label);
      lab.appendChild(input); row.appendChild(lab);
      return input;
    }
    var ageMin = numField('Alter von',
      strictAge(prefs.age_min) != null ? strictAge(prefs.age_min) : 18, 18, 120);
    var ageMax = numField('Alter bis',
      strictAge(prefs.age_max) != null ? strictAge(prefs.age_max) : 120, 18, 120);
    var distLab = el('label', null, 'Entfernung');
    var dist = el('select');
    dist.setAttribute('aria-label', 'Maximale Entfernung');
    var distOpts148 = [[5, '5 km'], [10, '10 km'], [25, '25 km'],
     [50, '50 km'], [100, '100 km'], [0, 'Überall']];
    /*148/KI2 Alt-Wert ausserhalb der Liste (z. B. 30 km) ehrlich
      als gespeicherte Option zeigen statt still 5 km zu waehlen;
      Anwenden meldet dann ehrlich den Server-Fehler.*/
    if (num(prefs.max_distance_km) != null &&
        !distOpts148.some(function (o) {
          return o[0] === num(prefs.max_distance_km); }))
      distOpts148.unshift([num(prefs.max_distance_km),
        num(prefs.max_distance_km) + ' km (gespeichert)']);
    distOpts148.forEach(function (o) {
      var opt = el('option', null, o[1]); opt.value = String(o[0]);
      if (num(prefs.max_distance_km) === o[0] ||
          (prefs.max_distance_km == null && o[0] === 50)) opt.selected = true;
      dist.appendChild(opt);
    });
    distLab.appendChild(dist); row.appendChild(distLab);
    /*144/9818 Wen du suchst fehlte im Schnellfilter (nur im
      Profil-Formular) - echt ueber preferences, mit Echo. */
    var seekLab = el('label', null, 'Ich suche');
    var seek = el('select');
    seek.setAttribute('aria-label', 'Wen du suchst');
    /*148/KI2 DB-Altwerte weiblich/maennlich/divers auf UI-Werte
      abbilden statt still Alle zu zeigen.*/
    var seekCur148 = { weiblich: 'female', 'männlich': 'male',
      maennlich: 'male', divers: 'diverse' }[prefs.looking_for_gender] ||
      prefs.looking_for_gender || 'all';
    [['all', 'Alle'], ['female', 'Frauen'], ['male', 'Männer'],
     ['diverse', 'Divers']].forEach(function (o) {
      var opt = el('option', null, o[1]); opt.value = o[0];
      if (seekCur148 === o[0]) opt.selected = true;
      seek.appendChild(opt);
    });
    seekLab.appendChild(seek); row.appendChild(seekLab);
    var save = el('button', 'flvc-btn primary', 'Filter anwenden');
    save.type = 'button';
    save.addEventListener('click', function () {
      var aMin = num(ageMin.value), aMax = num(ageMax.value);
      if (aMin == null || aMax == null || aMin % 1 !== 0 ||
          aMax % 1 !== 0 || aMin < 18 || aMax > 120 ||
          aMax < aMin) { /*130/8413 keine Kommazahlen*/
        toast('Alter bitte 18 bis 120, von ≤ bis. Es wurde nichts gespeichert.');
        return;
      }
      save.disabled = true;
      api('/dating/preferences', { method: 'POST', timeoutMs: 8000, body: { /*137*/
        age_min: aMin, age_max: aMax,
        max_distance_km: num(dist.value) || 0,
        looking_for_gender: seek.value /*144/9818*/
      } }).then(function (r) {
        var rp = r && r.preferences;
        if (!rp || num(rp.age_min) !== aMin ||
            num(rp.age_max) !== aMax ||
            rp.looking_for_gender !== seek.value ||
            num(rp.max_distance_km) !== (num(dist.value) || 0))
          throw new Error('Filter konnte nicht sicher gespeichert werden. Bitte erneut versuchen.');
        if (state.datingProfile) {
          state.datingProfile.preferences = Object.assign({},
            state.datingProfile.preferences,
            { age_min: aMin, age_max: aMax,
              looking_for_gender: seek.value,
              max_distance_km: num(dist.value) || 0 });
        }
        toast('Filter gespeichert.');
        /*147 Im Daily-Modus laedt loadDatingCards nichts -
          Daily blieb mit alten Filtern stehen. Tageswahl
          bleibt stabil, neue Filter gelten fuer Entdecken
          und die naechste Tageswahl. */
        if (state.datingMode === 'daily') loadDailyMatch146();
        else loadDatingCards();
      }).catch(function (e) { toast(e.message); })
        .then(function () { save.disabled = false; });
    });
    row.appendChild(save);
    box.appendChild(row);

    return box;
  }
  /* 126 DATING: Boost ehrlich – echter Stand vom Server,
     Kauf nur im Shop mit Coins/Diamanten, Echtgeld aus. */
  function boostBox126() {
    var box = el('div', 'flvc-card flvc-dating-tool'); /*142 kompakt*/
    var btn = el('button', 'flvc-btn ghost', '🚀 Boost');
    btn.type = 'button';
    var info = el('div');
    btn.addEventListener('click', function () {
      btn.disabled = true; btn.textContent = 'Lädt …';
      api('/dating/boost', { timeoutMs: 8000 }).then(function (r) { /*137*/
        btn.disabled = false; btn.textContent = '🚀 Boost';
        info.replaceChildren();
        info.appendChild(el('p', 'flvc-note',
          isTrue(r && r.boost_active)
            ? '🚀 Boost aktiv.'
            : 'Boost aus. Keine garantierten Matches.')); /* 133 */
        /*153/12154 beide Boosts getrennt, nicht nur frueheres Datum*/
        [['Profil-Boost (Entdecken + In der Nähe)', r && r.profile_boost_until], ['Dating-Boost (nur Entdecken)', r && r.dating_boost_until]].forEach(function (b153) {
          if (isTrue(r && r.boost_active) && b153[1])
            info.appendChild(el('p', 'flvc-note', b153[0] + ' läuft bis ' + String(b153[1]).slice(0, 16).replace('T', ' ') + ' Uhr (Serverzeit).'));
        });
        info.appendChild(el('p', 'flvc-note',
          'Eigenes Shop-Extra, nicht in Premium enthalten. Nur im Shop mit Coins/Diamanten. Echtgeld aus.' /*135+153/12154*/));
      }).catch(function (e) {
        btn.disabled = false; btn.textContent = '🚀 Boost';
        toast(e.message);
      });
    });
    box.appendChild(btn); box.appendChild(info);
    return box;
  }
  /* Streng: nur Karten mit echter Stadt und Alter 18–120 zeigen.
     „In der Nähe“ wendet serverseitig keine Alters-/Geschlechts-
     Präferenzen an – hier wie bei Entdecken nachfiltern. Bereits
     in dieser Sitzung entschiedene Personen nicht erneut zeigen
     (Nearby schließt Swipes serverseitig nicht aus). */
  function strictAge(v) {
    if (typeof v === 'string') {
      if (!/^\d{1,3}$/.test(v.trim())) return null;
      v = Number(v.trim());
    }
    return (typeof v === 'number' && isFinite(v) && v % 1 === 0 &&
      v >= 18 && v <= 120) ? v : null;
  }
  function datingCardVisible(card, mode) {
    if (!card || validId(card.id) == null || state.swipedIds[String(card.id)]) return false; /* 2357 */
    if (isTestBot(card)) return false; /*145/9924 Bots nie echte Karte*/
    /* Snapshot 80 (3451/3452): ID-Konflikt (id/user_id/verschachtelt)
       oder explizit unverifiziert/deaktiviert/suspendiert: keine Karte,
       kein Swipe an eine andere Person als die gezeigte. */
    if (conflictingIds([card.id, card.user_id]) ||
        nestedIdConflict(card, card.id) ||
        explicitlyIneligible(card)) return false;
    /* Snapshot 47: nie die eigene Karte zeigen (Serverfehler/Altstand
       duerfen kein Selbst-Like anbieten). */
    if (state.myId != null && String(card.id) === String(state.myId)) return false;
    if (blockedIdSet()[String(card.id)]) return false; /* Block gilt ueberall */
    if (mode !== 'likes' && !cityVisible(card)) return false; /*130/8418 Likes ohne Stadt*/
    /* Snapshot 79 (3352): Explizit unsichtbar/pausiert/ohne
       Dating-Profil ist keine Dating-Karte (fehlende Felder:
       Server-Garantie wie bisher). */
    if ('dating_visible' in card && card.dating_visible != null &&
        !isTrue(card.dating_visible)) return false;
    if (isTrue(card.dating_suspended)) return false;
    if ('profile_created' in card && card.profile_created != null &&
        !isTrue(card.profile_created)) return false;
    /* 3857: Standort aus (auch verschachtelt) oder explizit
       blockiert ist keine Dating-Karte. */
    if (nestedOptOut(card, 'has_location')) return false;
    if (['blocked_by_me', 'is_blocked', 'blocked',
         'has_blocked_me', 'blocked_me'].some(function (k) {
          return nestedFlagTrue(card, k);
        })) return false;
    /* Snapshot 81 (3556): Dieselben Gates verschachtelt
       (profile/user) – explizit unsichtbar/pausiert/ohne Profil/
       Stadt aus ist keine Karte, auch wenn Top-Level fehlt. */
    var nestedGateBad = ['profile', 'user', 'actor', 'sender',
      'author', 'from_user', 'partner', 'other_user',
      'match_user'].some(function (key) { /* 3956 */
      var n = card[key];
      if (!n || typeof n !== 'object' || Array.isArray(n)) return false;
      return (('dating_visible' in n && n.dating_visible != null &&
               !isTrue(n.dating_visible)) ||
              isTrue(n.dating_suspended) ||
              ('profile_created' in n && n.profile_created != null &&
               !isTrue(n.profile_created)) ||
              ('show_city' in n && n.show_city != null &&
               !isTrue(n.show_city)));
    });
    if (nestedGateBad) return false;
    /* Snapshot 83 (3758): Widersprüchliche verschachtelte
       Angaben derselben Person (Alter/Geschlecht/Stadt/
       Nutzername) sind Fake – gezeigt/gefiltert würde sonst
       ein anderer Stand als der darunter gelieferte. */
    var nestedConflict = ['profile', 'user', 'actor', 'sender',
      'author', 'from_user', 'partner', 'other_user',
      'match_user'].some(function (key) { /* 3956 */
      var n = card[key];
      if (!n || typeof n !== 'object' || Array.isArray(n)) return false;
      var nAge = strictAge(n.age), topAge = strictAge(card.age);
      if (n.age != null && nAge != null && topAge != null &&
          nAge !== topAge) return true;
      if (typeof n.gender === 'string' && n.gender.trim() &&
          typeof card.gender === 'string' && card.gender.trim() &&
          n.gender.trim().toLowerCase() !==
            card.gender.trim().toLowerCase()) return true;
      if (n.city != null && n.city !== '' &&
          (!safeCity(n.city) ||
           (safeCity(card.city) && safeCity(n.city) !== safeCity(card.city))))
        return true;
      if (n.username != null &&
          (!usernameOf(n.username) ||
           (usernameOf(card.username) &&
            usernameOf(n.username).toLowerCase() !==
              usernameOf(card.username).toLowerCase()))) return true;
      return false;
    });
    if (nestedConflict) return false;
    /* Snapshot 67 (2156): Alter streng dezimal – „0x12“/true/[]
       sind kein Alter, Präferenzen nur gültige Werte. */
    var age = strictAge(card.age);
    if (age == null || ageOutOfRange(card)) return false; /* 3651 */
    if (mode === 'nearby') {
      var prefs = (state.datingProfile && state.datingProfile.preferences) || {};
      if (['female', 'male', 'diverse'].indexOf(prefs.looking_for_gender) !== -1 &&
          card.gender !== prefs.looking_for_gender) return false;
      var ageMin = strictAge(prefs.age_min), ageMax = strictAge(prefs.age_max);
      if (ageMin != null && age < ageMin) return false;
      if (ageMax != null && age > ageMax) return false;
    }
    return true;
  }
  function restoreUndo130(data) {
    if (state.lastSwipe126 || !data || !isTrue(data.can_undo) ||
        !data.last_swipe || validId(data.last_swipe.to_user_id) == null)
      return;
    state.lastSwipe126 = {
      card: { id: data.last_swipe.to_user_id },
      liked: isTrue(data.last_swipe.liked),
      superLike: isTrue(data.last_swipe.super_like),
      matched: false, restored130: true };
  }
  function loadDatingCardsQuiet126() {
    if (!datingActive(state.datingProfile) ||
        state.datingMode === 'matches' ||
        state.datingMode === 'daily' || /*146*/
        state.datingMode === 'test' ||
        state.datingPageOffset > 0) return Promise.resolve(); /* 134 */
    var mode = state.datingMode;
    var radius130 = state.nearbyRadius;
    var seq130 = state.datingSeq;
    var url = mode === 'nearby'
      ? '/nearby?radius=' + encodeURIComponent(state.nearbyRadius)
      : '/dating/discover';
    var currentCard130 = state.datingCards.length
      ? state.datingCards[0] : null;
    var currentId = currentCard130 ? String(currentCard130.id) : null;
    return apiGetWithRetry(url, 0,
      { timeoutMs: 8000, maxAttempt: 0 }).then(function (data) { /*135*/
      if (mode !== state.datingMode || state.tab !== 'dating' ||
          radius130 !== state.nearbyRadius ||
          seq130 !== state.datingSeq ||
          state.datingDragging126 || state.busy['dating-undo'] ||
          (currentId && state.busy['person-' + currentId]) ||
          !datingActive(state.datingProfile)) return;
      captureDatingTestAccess(data); /* 133 vor Filter */
      restoreUndo130(data);
      if (!Array.isArray(data.profiles) && !Array.isArray(data.people))
        return;
      var raw = Array.isArray(data.profiles) ? data.profiles : data.people;
      var seen = Object.create(null);
      var fresh = raw.filter(function (card) {
        if (!datingCardVisible(card, mode) || seen[String(card.id)])
          return false;
        seen[String(card.id)] = true; return true;
      });
      var oldIds = state.datingCards.map(function (c) { return String(c.id); });
      var newIds = fresh.map(function (c) { return String(c.id); });
      if (oldIds.join(',') === newIds.join(',')) return;
      /*130/8420: Aktuelle Karte IMMER vorne behalten (auch wenn
        sie aus der neuen Seite faellt) - Auto-Live ersetzt sie
        nie. Nur blockiert/entschieden entfernt sie.*/
      if (currentCard130 && currentId &&
          !state.swipedIds[currentId] &&
          !blockedIdSet()[currentId] &&
          !isTestBot(currentCard130)) { /*145/9924*/
        fresh = [currentCard130].concat(fresh.filter(function (c) {
          return String(c.id) !== currentId;
        }));
      }
      state.datingCards = fresh;
      renderDatingCards();
    }).catch(function () { /* still: nächster Tick */ });
  }
  function loadDatingCards(more134, auto134) {
    if (!datingActive(state.datingProfile) ||
        state.datingMode === 'daily') /*146 Daily eigener Weg*/
      return Promise.resolve();
    var more = more134 === true; /* Klick-Event ist kein more */
    /* 137/9122: Doppelklick stapelt keine Requests, aber
       Modus-/Radiuswechsel darf nie am Guard haengen. */
    var loadKey137 = state.datingMode + ':' +
      state.nearbyRadius + ':' +
      (more ? state.datingNextOffset : 0);
    if (state.datingCardsLoading137 && !auto134 &&
        state.datingCardsLoadingKey137 === loadKey137)
      return Promise.resolve();
    if (more && state.datingNextOffset == null)
      return Promise.resolve();
    if (!more) { state.matchNotice = null; state.matchNoticeId = null; }
    var seq = ++state.datingSeq;
    var mode = state.datingMode;
    var offset134 = more ? state.datingNextOffset : 0;
    var cardsKey = mode + ':' + state.nearbyRadius; /* 100/5445 */
    var url = (mode === 'nearby'
      ? '/nearby?radius=' + encodeURIComponent(state.nearbyRadius)
      : '/dating/discover') +
      (offset134 > 0
        ? (mode === 'nearby' ? '&offset=' : '?offset=') + offset134
        : '');
    state.datingCardsLoading137 = true; /*137*/
    state.datingCardsLoadingKey137 = loadKey137;
    /*149/10311 harte UI-Deadline wie Matches: nach 9 s ohne
      Karten Fehler+Retry statt Spinner (Retry-Logik dahinter
      darf den Fehler bei Erfolg noch ersetzen).*/
    var deadline149 = setTimeout(function () {
      if (seq !== state.datingSeq || state.datingCards.length ||
          state.tab !== 'dating') return;
      var box149 = $('flvc-dating-cards');
      if (box149 && box149.isConnected)
        box149.replaceChildren(errorBox(
          'Profile laden zu lange. Bitte versuche es erneut.',
          loadDatingCards));
    }, 9000);
    return apiGetWithRetry(url, 0,
      { timeoutMs: 6000, maxAttempt: 1 }).then(function (data) { /*135*/
      /* Veraltete Antwort (Modus/Radius gewechselt oder Dating inzwischen
         aus) darf keine Karten mehr zeigen. */
      if (seq !== state.datingSeq || mode !== state.datingMode ||
          !datingActive(state.datingProfile)) return;
      /* Snapshot 58: Gate war gesetzt (z. B. privates Konto) und der
         Nutzer lädt über Modus-/Radiuswechsel neu – Erfolg muss die
         Gate-Ansicht wegräumen, sonst hängt er trotz aktivem Dating
         im Schloss, weil es keinen Karten-Bereich zum Rendern gibt. */
      var hadGateError = !!state.datingGateError;
      state.datingGateError = null;
      if (hadGateError) renderDating();
      /* Doppelte IDs nur einmal: sonst bliebe nach dem Swipe eine
         zweite Karte derselben Person stehen und liefe in 409. */
      var seenCard = Object.create(null);
      /* 99/5345: kaputt != keine Profile mehr. */
      if (!Array.isArray(data.profiles) && !Array.isArray(data.people)) {
        throw unexpectedError();
      }
      var rawCards = Array.isArray(data.profiles) ? data.profiles
        : data.people;
      /* Snapshot 62: Volle Server-Seite (Entdecken 20/50, Nähe 50),
         von der der Client alles herausfiltert (blockiert, schon
         entschieden, Stadt/Alter), heißt nicht „keine weiteren
         Profile“ – dahinter können echte weitere stehen. */
      /* Snapshot 78 (3259): Server-Flag schlägt Längen-Raterei
         (genau 20/50 Profile sind nicht automatisch gekappt). */
      state.datingRawCapped = typeof data.truncated === 'boolean'
        ? data.truncated
        : typeof data.has_more === 'boolean' ? data.has_more
        : rawCards.length >= (mode === 'nearby' ? 50 : 20);
      captureDatingTestAccess(data); /* 133 vor Filter */
      restoreUndo130(data); /*130/8412 Undo nach Reload*/
      state.datingCardsKey = cardsKey;
      /* 134/8843: Folgeseite echt erreichbar (next_offset),
         sonst war alles hinter Seite 1 unerreichbar, sobald
         der Client Seite 1 komplett herausfilterte. */
      var next134 = state.datingRawCapped
        ? (num(data.next_offset) != null ? num(data.next_offset)
          : offset134 + rawCards.length) : null;
      state.datingNextOffset = next134 != null && next134 > offset134
        ? next134 : null;
      state.datingPageOffset = offset134;
      var fresh134 = rawCards
        .filter(function (card) {
          if (!datingCardVisible(card, mode)) return false;
          if (seenCard[String(card.id)]) return false;
          seenCard[String(card.id)] = true;
          return true;
        });
      if (more) {
        var known134 = Object.create(null);
        state.datingCards.forEach(function (c) {
          known134[String(c.id)] = true; });
        fresh134 = fresh134.filter(function (c) {
          return !known134[String(c.id)]; });
        state.datingCards = state.datingCards.concat(fresh134);
      } else state.datingCards = fresh134;
      renderDatingCards();
      /* Leere gefilterte Seite mit Folgeseite: begrenzt
         automatisch weiter, statt Sackgasse. */
      /*144/9817 auch erste Seite komplett herausgefiltert:
        begrenzt automatisch weiter statt leerer Sackgasse
        mit Knopf (max 2, danach ehrlich Knopf). */
      if (!state.datingCards.length && !fresh134.length &&
          state.datingNextOffset != null && (auto134 || 0) < 2)
        return loadDatingCards(true, (auto134 || 0) + 1);
      /*137: max 2 Auto-Seiten, danach ehrlich Knopf statt
        bis zu ~72 s Ladezeit (6 Seiten x Retry). */
    }).catch(function (e) {
      if (seq !== state.datingSeq) return;
      /* 99/5345: Echte Karten bei transientem Fehler behalten
         (Gate-Fehler unten loescht weiter ehrlich). */
      if (!(e.code && e.code.indexOf('dating_') === 0) &&
          state.datingCards.length && datingActive(state.datingProfile) &&
          state.datingCardsKey === cardsKey) { /* 100/5445 */
        toast('Aktualisieren hat nicht geklappt: ' + e.message +
          ' Angezeigt wird der letzte bekannte Stand.');
        renderDatingCards();
        return;
      }
      var box = $('flvc-dating-cards');
      if (box) box.replaceChildren(errorBox(e.message, loadDatingCards));
      /* Gate-Fehler (Profil/Stadt weg oder privates Konto): ehrlich
         zurück in den Setup-/Gate-Stand statt Lade-Anzeige. */
      if (e.code && e.code.indexOf('dating_') === 0) {
        state.datingGateError = e.message;
        state.datingCards = [];
        loadDatingProfile().then(renderDating).catch(function () {
          renderDating();
        });
      }
    }).then(function (v) {
      clearTimeout(deadline149); /*149*/
      if (seq === state.datingSeq)
        state.datingCardsLoading137 = false; /*137*/
      return v;
    }, function (e) {
      clearTimeout(deadline149); /*149*/
      if (seq === state.datingSeq)
        state.datingCardsLoading137 = false;
      throw e;
    });
  }

  /*146 Eisbrecher echt: Vorschlaege NUR aus echten
    Interessen (Match-Profil + eigenes Dating-Profil),
    gemeinsame zuerst. Kein Interesse = ehrlich leer, nichts
    erfunden. Klick fuellt nur das Eingabefeld - gesendet
    wird ausschliesslich vom Nutzer selbst. Diskret: lokal. */
  function icebreakerSuggestions146() {
    if (!state.match || !state.match.user) return [];
    var other146 = interestTags(state.match.user.interests);
    var mine146 = interestTags(state.datingProfile &&
      state.datingProfile.interests);
    var mineKeys146 = Object.create(null);
    mine146.forEach(function (x) { mineKeys146[x.toLowerCase()] = true; });
    var common146 = other146.filter(function (x) {
      return mineKeys146[x.toLowerCase()]; });
    var rest146 = other146.filter(function (x) {
      return !mineKeys146[x.toLowerCase()]; });
    var out146 = [];
    common146.slice(0, 2).forEach(function (x) {
      out146.push('Hi! ' + x + ' mag ich auch. ' +
        'Was gefällt dir daran am meisten?');
    });
    rest146.slice(0, 2).forEach(function (x) {
      out146.push('Hi! In deinem Profil steht ' + x + '. ' +
        'Erzähl mal, wie bist du dazu gekommen?');
    });
    if (!out146.length && mine146.length)
      out146.push('Hi! Ich mag ' + mine146[0] + '. ' +
        'Was machst du gern in deiner Freizeit?');
    return out146.slice(0, 3);
  }
  /*146 Uebersetzung DE/EN ehrlich: nur feste Wendungen/
    Woerter lokal (Regeln), kein Server, kein Fake. Ist ein
    Wort unbekannt, wird NICHTS ersetzt und ehrlich gesagt,
    dass es lokal nicht geht. */
  var TRANSLATE146 = {
    'hallo': 'hello', 'hi': 'hi', 'danke': 'thank you',
    'bitte': 'please', 'ja': 'yes', 'nein': 'no',
    'wie geht es dir': 'how are you',
    'mir geht es gut': 'I am fine',
    'guten morgen': 'good morning',
    'guten abend': 'good evening',
    'gute nacht': 'good night',
    'bis später': 'see you later',
    'bis bald': 'see you soon',
    'ich freue mich': 'I am happy',
    'was machst du': 'what are you doing',
    'woher kommst du': 'where are you from',
    'schön dich kennenzulernen': 'nice to meet you',
    'magst du': 'do you like', 'ich mag': 'I like',
    'musik': 'music', 'sport': 'sport', 'filme': 'movies',
    'kochen': 'cooking', 'reisen': 'travelling',
    'natur': 'nature', 'spiele': 'games', 'gaming': 'gaming',
    /*153/KI13 12025: mehr feste Wendungen, weiter nur lokal*/
    'ich vermisse dich': 'I miss you',
    'kein problem': 'no problem', 'gute idee': 'good idea',
    'vielleicht später': 'maybe later',
    'hast du zeit': 'do you have time',
    'ich bin da': 'I am here', 'alles gut': 'all good',
    'viel spaß': 'have fun', 'herzlichen glückwunsch':
      'happy birthday', 'frohes neues jahr': 'happy new year',
    'kommst du live': 'are you going live',
    'ich schaue zu': 'I am watching'
  };
  var TRANSLATE_ALIAS153 = { "i'm fine": 'mir geht es gut',
    "i'm here": 'ich bin da', "i'm watching": 'ich schaue zu' };
  function translateLocal146(text) {
    var raw146 = String(text || '').trim();
    if (!raw146) return null;
    var punct146 = /[.!?]+$/.test(raw146)
      ? raw146.match(/[.!?]+$/)[0] : '';
    var core146 = raw146.replace(/[.!?]+$/, '').trim()
      .toLowerCase().replace(/\s+/g, ' ');
    var rev146 = Object.create(null);
    Object.keys(TRANSLATE146).forEach(function (k) {
      rev146[TRANSLATE146[k]] = k; });
    var hit153 = TRANSLATE146[core146]
      ? { text: TRANSLATE146[core146], dir: 'DE→EN' }
      : (rev146[core146] ? { text: rev146[core146], dir: 'EN→DE' }
      : (TRANSLATE_ALIAS153[core146]
        ? { text: TRANSLATE_ALIAS153[core146], dir: 'EN→DE' } : null));
    if (!hit153) return null; /* unbekannt = ehrlich nicht verfuegbar */
    /*153/KI13: Satzanfang-Grossschreibung des Originals erhalten*/
    if (/^[A-ZÄÖÜ]/.test(raw146))
      hit153.text = hit153.text.charAt(0).toUpperCase() +
        hit153.text.slice(1);
    hit153.text += punct146;
    return hit153;
  }
  (function bindIceTranslate146() {
    var iceBtn146 = $('flvc-ice-btn146');
    var iceList146 = $('flvc-ice-list146');
    if (iceBtn146 && iceList146)
      iceBtn146.addEventListener('click', function () {
        var sugg146 = icebreakerSuggestions146();
        iceList146.replaceChildren();
        iceList146.hidden = false;
        if (!sugg146.length) {
          iceList146.appendChild(el('p', 'flvc-note',
            'Keine Interessen im Profil – kein Eisbrecher ' +
            'erfunden. Schreib einfach selbst hi.'));
          return;
        }
        iceList146.appendChild(el('p', 'flvc-note',
          'Regelbasierte Vorschläge aus echten Interessen ' +
          '(keine KI). Tippen füllt das Feld, senden ' +
          'musst du selbst.')); /*147 ehrlich*/
        sugg146.forEach(function (s) {
          var b146 = el('button', 'flvc-btn ghost', s);
          b146.type = 'button';
          b146.addEventListener('click', function () {
            var input146 = $('flvc-match-text-input');
            if (!input146) return;
            input146.value = s;
            input146.dispatchEvent(new Event('input',
              { bubbles: true }));
            syncTextUi('match');
            iceList146.hidden = true;
            input146.focus();
            toast('Vorschlag im Feld – senden musst du selbst.');
          });
          iceList146.appendChild(b146);
        });
      });
    /*147: Uebersetzung in allen Composern (Raum/Freund/
      Match), ehrlich nur feste Wendungen lokal. Zweiter
      Tipp stellt den Originaltext wieder her (Undo),
      geaenderter Text wird nie ueberschrieben. */
    var trUndo147 = {};
    document.querySelectorAll('[data-translate147]')
      .forEach(function (btn147) {
      var kind147 = btn147.getAttribute('data-translate147');
      btn147.addEventListener('mousedown', function (ev) {
        ev.preventDefault(); /* Fokus/Tastatur bleibt */
      });
      btn147.addEventListener('click', function () {
        var input146 = $('flvc-' + kind147 + '-text-input');
        if (!input146 || input146.disabled) return;
        var undo147 = trUndo147[kind147];
        if (undo147 && input146.value === undo147.to) {
          input146.value = undo147.from;
          delete trUndo147[kind147];
          input146.dispatchEvent(new Event('input',
            { bubbles: true }));
          syncTextUi(kind147);
          toast('Originaltext wiederhergestellt.');
          return;
        }
        if (!input146.value.trim()) {
          toast('Erst Text schreiben, dann 🌐 DE↔EN. ' +
            'Nur feste Wendungen lokal.');
          return;
        }
        var r146 = translateLocal146(input146.value);
        if (!r146) {
          toast('Übersetzung dafür lokal nicht verfügbar ' +
            '(nur feste Wendungen, kein Fake). Text bleibt.');
          return;
        }
        trUndo147[kind147] = { from: input146.value,
          to: r146.text };
        input146.value = r146.text;
        input146.dispatchEvent(new Event('input',
          { bubbles: true }));
        syncTextUi(kind147);
        toast('Lokal übersetzt (' + r146.dir + '). ' +
          '🌐 nochmal = Original. Prüfen und selbst senden.');
      });
    });
  })();
  /*146/10024 Match-Modal (Glas-Neon, eigenes CSS, kein CDN):
    nur bei bestaetigtem Match (matched:true + echte ID, vom
    Aufrufer geprueft). Chat oeffnet erst ueber frische Inbox-
    Zeile (openMatch-Gate), Weiter/ESC/Backdrop = weiterswipen.
    Melden/Blockieren ueber ⋯ wie ueberall. Diskret: kein
    Inhalt, keine Prozent-/Online-Angabe. */
  function showMatchModal146(card, matchId, isTest146) {
    if (!card || validId(matchId) == null) return;
    var old146 = document.querySelector('.flvc-match-modal146');
    if (old146) old146.remove();
    var prevFocus146 = document.activeElement;
    var overlay146 = el('div', 'flvc-match-modal146');
    var box146 = el('div', 'flvc-match-modal-box146');
    box146.setAttribute('role', 'dialog');
    box146.setAttribute('aria-modal', 'true');
    box146.setAttribute('aria-label',
      (isTest146 ? '🤖 TEST Match mit ' : 'Match mit ') + nameOf(card));
    box146.appendChild(el('div', 'flvc-match-hearts146', '💘'));
    box146.appendChild(el('h2', null,
      (isTest146 ? '🤖 TEST Match mit ' : '💘 Match mit ') +
      nameOf(card)));
    box146.appendChild(el('p', 'flvc-note', isTest146
      ? '🤖 TEST – keine echte Person. Text + Voice im TEST-Chat.'
      : 'Ihr mögt euch gegenseitig. Text + Sprachnachricht ' +
        'gehen jetzt, Anruf direkt (kein TURN-Server).'));
    var row146 = el('div', 'flvc-match-modal-actions146');
    var chatBtn146 = el('button', 'flvc-btn primary', '💬 Chat öffnen');
    chatBtn146.type = 'button';
    var moreBtn146 = el('button', 'flvc-btn ghost', '💘 Weiter swipen');
    moreBtn146.type = 'button';
    function close146() {
      overlay146.remove();
      document.removeEventListener('keydown', key146, true);
      if (prevFocus146 && prevFocus146.focus) {
        try { prevFocus146.focus(); } catch (e) {}
      }
    }
    function key146(ev) {
      if (ev.key === 'Escape') { ev.preventDefault(); close146(); }
      if (ev.key === 'Tab') {
        var btns146 = box146.querySelectorAll('button');
        if (!btns146.length) return;
        var first146 = btns146[0];
        var last146 = btns146[btns146.length - 1];
        if (ev.shiftKey && document.activeElement === first146) {
          ev.preventDefault(); last146.focus();
        } else if (!ev.shiftKey &&
            document.activeElement === last146) {
          ev.preventDefault(); first146.focus();
        }
      }
    }
    chatBtn146.addEventListener('click', function () {
      close146();
      if (isTest146) {
        state.datingMode = 'test'; showTab('dating'); renderDating();
        return;
      }
      state.matchReturnTab = 'dating';
      loadInbox().then(function () {
        var conv146 = (state.inbox || []).filter(function (c) {
          return String(c.match_id) === String(matchId) &&
            c.user && String(c.user.id) === String(card.id);
        })[0];
        if (conv146) openMatch(conv146);
        else showTab('inbox');
      }).catch(function () { showTab('inbox'); });
    });
    moreBtn146.addEventListener('click', close146);
    row146.appendChild(chatBtn146);
    row146.appendChild(moreBtn146);
    if (!isTest146)
      row146.appendChild(personMenuBtn({ kind: 'dating',
        userId: card.id, name: nameOf(card) }));
    box146.appendChild(row146);
    overlay146.appendChild(box146);
    overlay146.addEventListener('click', function (ev) {
      if (ev.target === overlay146) close146();
    });
    document.addEventListener('keydown', key146, true);
    document.body.appendChild(overlay146);
    chatBtn146.focus();
  }
  /*146/10025 Daily Match laden: Timeout+1 Retry, Fehler mit
    Retry statt Endlos-Laden (Fehlerdatei erfasst API-Fehler
    ueber fehler.js). Karte = normale Swipe-Karte (Buttons,
    Geste, Tastatur, Undo, Melden/Blockieren). */
  function loadDailyMatch146() {
    if (!datingActive(state.datingProfile) ||
        state.datingMode !== 'daily') return Promise.resolve();
    var seq146 = ++state.datingDailySeq146;
    return apiGetWithRetry('/dating/daily-match', 0,
      { timeoutMs: 6000, maxAttempt: 1 }).then(function (data) {
      if (seq146 !== state.datingDailySeq146 ||
          state.datingMode !== 'daily' || state.tab !== 'dating')
        return;
      var box146 = $('flvc-dating-daily');
      if (!box146) return;
      if (!data || typeof data.date !== 'string' ||
          !/^\d{4}-\d{2}-\d{2}$/.test(data.date))
        throw unexpectedError();
      captureDatingTestAccess(data);
      restoreUndo130(data);
      state.datingDaily146 = data;
      box146.replaceChildren();
      if (!data.profile) {
        box146.appendChild(emptyBox('🌅',
          /*147 Server-Grund ehrlich (unverfuegbar != Filter). */
          (typeof data.note === 'string' && data.note.trim()
            ? cleanDisplayText(data.note, 240)
            : 'Heute kein echtes Profil zu deinen Filtern. ' +
              'Filter ändern oder morgen erneut prüfen.'),
          '💘 Entdecken', function () {
            state.datingMode = 'discover'; renderDating();
            loadDatingCards();
          }));
        if (data.pool_truncated === true)
          box146.appendChild(el('p', 'flvc-note',
            'Sehr viele Profile: geprüft wurden die ersten Profile. Filter enger stellen.')); /*153/11940*/
        return;
      }
      /*153/11940 Auswahl-Deckel ehrlich zeigen. */
      if (data.pool_truncated === true)
        box146.appendChild(el('p', 'flvc-note',
          'Sehr viele Profile: Daily heute aus den zuerst geprüften Profilen.'));
      var card146 = data.profile;
      var wasSwiped146 = state.swipedIds[String(card146.id)];
      delete state.swipedIds[String(card146.id)];
      var visible146 = datingCardVisible(card146, 'discover');
      if (wasSwiped146) state.swipedIds[String(card146.id)] = true;
      if (!visible146) {
        box146.appendChild(errorBox(
          'Daily Match konnte nicht sicher gezeigt werden.',
          loadDailyMatch146));
        return;
      }
      if (isTrue(data.already_decided)) {
        var info146 = el('div', 'flvc-card');
        info146.appendChild(el('h2', null, isTrue(data.matched)
          ? '💘 Daily Match: ihr habt ein Match'
          : isTrue(data.liked)
            ? '❤️ Daily Match: Like gesendet'
            : '✕ Daily Match: heute übersprungen'));
        info146.appendChild(el('p', 'flvc-note',
          'Morgen gibt es ein neues Daily Match.'));
        if (isTrue(data.matched) && validId(data.match_id) != null) {
          var open146 = el('button', 'flvc-btn primary',
            '💬 Chat öffnen');
          open146.type = 'button';
          open146.addEventListener('click', function () {
            showMatchModal146(card146, data.match_id, false);
          });
          info146.appendChild(open146);
        }
        var disc146 = el('button', 'flvc-btn ghost',
          '💘 Weiter entdecken');
        disc146.type = 'button';
        disc146.addEventListener('click', function () {
          state.datingMode = 'discover'; renderDating();
          loadDatingCards();
        });
        info146.appendChild(disc146);
        box146.appendChild(info146);
      }
      box146.appendChild(datingCardEl(card146));
      if (isTrue(data.already_decided)) {
        box146.querySelectorAll(
          '.flvc-swipe-actions button:not(.undo)')
          .forEach(function (b) { b.disabled = true; });
        /*153/11940 Undo an der Daily-Karte nur, wenn Daily
          wirklich die letzte Entscheidung war und der Server
          Undo erlaubt - sonst nahm es eine andere Person
          zurueck, waehrend Daily entschieden blieb. */
        if (!isTrue(data.can_undo) || !state.lastSwipe126 ||
            String(state.lastSwipe126.card.id) !==
              String(card146.id)) {
          box146.querySelectorAll('.flvc-swipe-actions button.undo')
            .forEach(function (b) {
              b.disabled = true;
              b.title = 'Zurück geht nur, wenn Daily deine letzte Entscheidung war.';
            });
        }
      }
    }).catch(function (e) {
      if (seq146 !== state.datingDailySeq146 ||
          state.datingMode !== 'daily') return;
      var box146 = $('flvc-dating-daily');
      if (box146) box146.replaceChildren(
        errorBox(e && e.message, loadDailyMatch146));
      if (e && e.code && e.code.indexOf('dating_') === 0) {
        state.datingGateError = e.message;
        loadDatingProfile().then(renderDating).catch(renderDating);
      }
    });
  }
  /* Snapshot 88 (4243/4245): Premium "Wer mag mich" + Swipe-Geste.
     Ohne Premium nur Anzahl, keine Namen (Server). */
  function likesBoxEl() {
    var box = el('div', 'flvc-card flvc-dating-tool'); /*142 kompakt*/
    var btn = el('button', 'flvc-btn ghost', '💘 Wer mag mich?');
    btn.type = 'button';
    var list = el('div');
    /* 134/8845: Folgeseiten echt laden (next_offset),
       dedupliziert; ohne Premium nur Anzahl wie bisher. */
    var likesSeen134 = Object.create(null);
    function loadLikes134(offset134, append134) {
      if (!datingActive(state.datingProfile)) {
        toast('Dating ist nicht aktiv (Profil + Stadt + grober Standort nötig).');
        renderDating(); return;
      }
      btn.disabled = true; btn.textContent = 'Lädt …';
      api('/dating/likes' + (offset134 > 0
        ? '?offset=' + offset134 : ''), { timeoutMs: 8000 })
        .then(function (r) { /*137*/
        captureDatingTestAccess(r); /* 133 vor Filter */
        btn.disabled = false; btn.textContent = '💘 Wer mag mich?';
        if (!append134) {
          list.replaceChildren();
          likesSeen134 = Object.create(null);
        }
        if (!datingActive(state.datingProfile)) { renderDating(); return; }
        var likeCount = count(r && r.count);
        if (likeCount == null ||
            (isTrue(r && r.premium) &&
             (!Array.isArray(r.profiles) ||
              (likeCount > offset134 && !r.profiles.length) ||
              r.profiles.length > likeCount))) /* 5147+134 */
          throw new Error('„Wer mag mich“ konnte nicht sicher geladen werden.');
        var label = String(likeCount); /*130/8415 echte Anzahl*/
        if (!isTrue(r && r.premium)) {
          list.appendChild(el('p', 'flvc-note', '🔒 ' + (likeCount
            ? label + (likeCount === 1 ? ' Person mag' : ' Personen mögen') +
              ' dich. Wer: ⭐ Premium.'
            : 'Noch niemand.'))); /* 133 kurz */
          return;
        }
        var profiles = Array.isArray(r.profiles) ? r.profiles : [];
        if (!profiles.length && !append134) {
          list.appendChild(el('p', 'flvc-note',
            '⭐ Premium aktiv. Noch niemand.')); /* 133 */
          return;
        }
        if (!append134)
          list.appendChild(el('p', 'flvc-note',
            '⭐ ' + label + ' mögen dich. ❤️ = Match.')); /* 133 */
        /*130/8418: keine Stadt/Entfernung hier (nur Swipe).*/
        var visibleProfiles = profiles.filter(function (c) {
          if (!datingCardVisible(c, 'likes') ||
              likesSeen134[String(c.id)]) return false;
          likesSeen134[String(c.id)] = true; return true;
        });
        if (visibleProfiles.length < profiles.length &&
            !append134) {
          list.appendChild(el('p', 'flvc-note',
            'Einzelne Profile gerade nicht sichtbar.')); /* 133 */
        }
        visibleProfiles.forEach(function (c) {
          if (validId(c.id) == null) return;
          var row = el('div', 'flvc-dating-head');
          row.setAttribute('data-flvc-like-user', String(c.id)); /* 5049 */
          row.appendChild(avatar(c, true));
          var meta = [strictAge(c.age) != null ? strictAge(c.age) + ' Jahre' : '']
            .filter(Boolean).join(' · '); /*130/8418 kein Standort*/
          var who = el('div');
          who.appendChild(el('b', null, nameOf(c) +
            (isTrue(c.super_like) ? ' 💘' : '')));
          who.appendChild(el('p', 'flvc-dating-meta', meta));
          row.appendChild(who);
          var yes = el('button', 'flvc-btn primary', '❤️');
          yes.type = 'button';
          yes.setAttribute('aria-label', nameOf(c) + ' zurück liken');
          yes.addEventListener('click', function () {
            swipeCard(c, true, false, yes).then(function (ok) {
              if (ok || blockedIdSet()[String(c.id)]) row.remove();
            }); });
          var no = el('button', 'flvc-btn ghost', '✕');
          no.type = 'button';
          no.setAttribute('aria-label', nameOf(c) + ' überspringen');
          no.addEventListener('click', function () {
            swipeCard(c, false, false, no).then(function (ok) {
              if (ok || blockedIdSet()[String(c.id)]) row.remove();
            }); });
          row.appendChild(yes); row.appendChild(no);
          /*146 Melden/Blockieren auch in Wer-mag-mich.*/
          row.appendChild(personMenuBtn({ kind: 'dating',
            userId: c.id, name: nameOf(c) }));
          list.appendChild(row);
        });
        var next134 = (isTrue(r.truncated) || isTrue(r.has_more))
          ? num(r.next_offset) : null;
        if (next134 != null && next134 > offset134) {
          var more134 = el('button', 'flvc-btn ghost',
            'Weitere laden');
          more134.type = 'button';
          more134.addEventListener('click', function () {
            more134.remove();
            loadLikes134(next134, true);
          });
          list.appendChild(more134);
        }
      }).catch(function (e) {
        btn.disabled = false; btn.textContent = '💘 Wer mag mich?';
        toast(e.message);
      });
    }
    btn.addEventListener('click', function () {
      loadLikes134(0, false);
    });
    box.appendChild(btn);
    box.appendChild(list);
    return box;
  }
  /*146 Zusatz: Speed-Dating-Events echt vom Server.
    Nur echte Termine/Teilnehmer, leer ehrlich, 18+ ueber
    Dating-Gate, Stadt grob (Host-Stadt), kein Preis.
    Lokaler Launch/Creator: Host echte Person mit
    Melden/Blockieren, keine Fake-Lokalzahlen. */
  function eventsBox146() {
    var box = el('div', 'flvc-card flvc-dating-tool');
    box.appendChild(el('h2', null, '🎉 Speed-Dating (18+)'));
    var list = el('div');
    var btn = el('button', 'flvc-btn ghost', 'Termine laden');
    btn.type = 'button';
    function renderEvents146(events) {
      list.replaceChildren();
      if (!events.length) {
        list.appendChild(el('p', 'flvc-note',
          'Noch keine Termine. Erstelle den ersten in deiner Stadt.'));
        return;
      }
      events.forEach(function (ev) {
        var card = el('div', 'flvc-event146');
        var head149 = el('div', 'flvc-dating-head');
        head149.appendChild(avatar({ id: ev.host_id,
          username: ev.host_username,
          display_name: ev.host_display_name,
          avatar_url: ev.host_avatar_url }, true)); /*149/10316*/
        head149.appendChild(el('h3', null,
          cleanDisplayText(ev.title, 80) || 'Speed-Dating'));
        card.appendChild(head149);
        var when = parseDate(ev.starts_at);
        card.appendChild(el('p', 'flvc-dating-meta', [
          when ? when.toLocaleString('de-DE',
            { day: '2-digit', month: '2-digit', hour: '2-digit',
              minute: '2-digit' }) + ' Uhr' : '',
          safeCity(ev.city) ? '📍 ' + safeCity(ev.city) : '',
          (count(ev.participant_count) == null ? '…' :
            count(ev.participant_count)) + '/' +
            (count(ev.capacity) == null ? '…' : count(ev.capacity)) +
            ' dabei', /*147/10158 unbekannt nie 0*/
          ev.host_display_name
            ? 'von ' + cleanDisplayText(ev.host_display_name, 40) : ''
        ].filter(Boolean).join(' · ')));
        var row = el('div', 'flvc-dating-filters');
        var joinBtn = el('button',
          'flvc-btn ' + (ev.joined ? 'ghost' : 'primary'),
          ev.is_host ? 'Event absagen'
            : ev.joined ? 'Nicht mehr dabei' : 'Ich bin dabei');
        joinBtn.type = 'button';
        joinBtn.addEventListener('click', function () {
          joinBtn.disabled = true;
          /* 149/10357: Host ohne Teilnahme-Zeile (joined=false)
             trat per Absage-Knopf dem eigenen Event bei. */
          api('/dating/events/' +
            ((ev.is_host || ev.joined) ? 'leave' : 'join'),
            { method: 'POST', timeoutMs: 8000,
              body: { event_id: idNum(ev.id) } }).then(function (r) {
            if (!r || String(r.event_id) !== String(ev.id) ||
                typeof r.joined !== 'boolean' ||
                r.joined !== !(ev.is_host || ev.joined) ||
                (r.participant_count != null &&
                 (!Number.isSafeInteger(r.participant_count) ||
                  r.participant_count < 0)))
              throw new Error('Event konnte nicht sicher bestätigt werden.'); /*153/12287 kein Fake-Toast*/
            toast(r.cancelled ? 'Event abgesagt.'
              : r.joined ? 'Du bist dabei. 🎉'
              : 'Du bist nicht mehr dabei.');
            loadEvents146();
          }).catch(function (e) {
            joinBtn.disabled = false; toast(e.message);
          });
        });
        row.appendChild(joinBtn);
        if (!ev.is_host && validId(ev.host_id) != null)
          row.appendChild(personMenuBtn({ kind: 'dating',
            userId: ev.host_id,
            name: cleanDisplayText(ev.host_display_name, 40) || 'Host' }));
        card.appendChild(row);
        list.appendChild(card);
      });
    }
    function loadEvents146() {
      btn.disabled = true; btn.textContent = 'Lädt …';
      api('/dating/events', { timeoutMs: 8000 }).then(function (r) {
        btn.disabled = false; btn.textContent = 'Termine laden';
        if (!r || !Array.isArray(r.events))
          throw new Error('Termine konnten nicht sicher geladen werden.');
        var okEv153 = r.events.filter(function (ev) {
          return ev && validId(ev.id) != null && parseDate(ev.starts_at);
        });
        renderEvents146(okEv153);
        if (okEv153.length < r.events.length)
          list.appendChild(el('p', 'flvc-note',
            'Einige Termine konnten nicht sicher angezeigt werden.')); /*153 nie fake-leer*/
        if (r.truncated) list.appendChild(el('p', 'flvc-note',
          'Es gibt weitere Termine – gezeigt werden die nächsten 30.')); /*149/10357*/
      }).catch(function (e) {
        btn.disabled = false; btn.textContent = 'Termine laden';
        list.replaceChildren(errorBox(e.message, loadEvents146));
      });
    }
    btn.addEventListener('click', loadEvents146);
    box.appendChild(btn);
    box.appendChild(list);
    var titleIn = el('input', 'flvc-input');
    titleIn.placeholder = 'Titel, z. B. Speed-Dating Café';
    titleIn.maxLength = 80;
    titleIn.setAttribute('aria-label', 'Event-Titel');
    var whenIn = el('input', 'flvc-input');
    whenIn.type = 'datetime-local';
    whenIn.setAttribute('aria-label', 'Event-Start');
    var capIn = el('input', 'flvc-input');
    capIn.type = 'number'; capIn.min = '2'; capIn.max = '50';
    capIn.value = '20';
    capIn.setAttribute('aria-label', 'Plätze (2 bis 50)');
    var createBtn = el('button', 'flvc-btn primary',
      'Speed-Dating erstellen');
    createBtn.type = 'button';
    createBtn.addEventListener('click', function () {
      var title = titleIn.value.trim();
      var when = whenIn.value ? new Date(whenIn.value) : null;
      var cap = num(capIn.value);
      if (!title || !when || isNaN(when) ||
          when.getTime() < Date.now() + 5 * 60000 ||
          cap == null || cap % 1 !== 0 || cap < 2 || cap > 50) {
        toast('Titel, Zukunfts-Termin und 2–50 Plätze nötig. Es wurde nichts erstellt.');
        return;
      }
      createBtn.disabled = true;
      api('/dating/events', { method: 'POST', timeoutMs: 8000,
        body: { title: title, starts_at: when.toISOString(),
          capacity: cap } }).then(function (r) {
          createBtn.disabled = false;
          if (!r || validId(r.event_id) == null ||
              typeof r.duplicate !== 'boolean')
            throw new Error('Event konnte nicht sicher bestätigt werden.'); /*153*/
          toast(r.duplicate ? 'Dieses Event gibt es schon.'
            : 'Speed-Dating erstellt. 🎉');
          titleIn.value = '';
          loadEvents146();
        }).catch(function (e) {
          createBtn.disabled = false; toast(e.message);
        });
    });
    box.appendChild(titleIn);
    box.appendChild(whenIn);
    box.appendChild(capIn);
    box.appendChild(createBtn);
    box.appendChild(el('p', 'flvc-note',
      'Kostenlos, nur echte Termine/Teilnehmer. Quiz läuft in ' +
      'Spiele/Live um Punkte – keine Coins versprochen.')); /*147/10158*/
    return box;
  }
  /* Karte ziehen: rechts Like, links Nein. Knoepfe bleiben. */
  function bindSwipeGesture(wrap, card) {
    var startX = 0, startY = 0, dx = 0, dy126 = 0, dragging = false;
    var activePointer = null; /* 5044: ein Finger, kein Kapern */
    var suppressClickUntil = 0; /* 102/5645 */
    /* 134/8841: Seite scrollt ueber der Karte (pan-y),
       links/rechts wischen geht ueberall, hoch = Super-Like
       ab Foto/Platzhalter (dort touch-action none). */
    wrap.style.touchAction = 'pan-y';
    /* 102/5645: Ziehen ab Foto ist Swipe, Tippen oeffnet weiter
       gross – Klick nach echtem Ziehen wird unterdrueckt. */
    wrap.addEventListener('click', function (ev) {
      if (Date.now() < suppressClickUntil &&
          ev.target.closest('img, .flvc-lupe148')) { /*153/KI8 11973 Swipe nie Lupe*/
        ev.preventDefault(); ev.stopPropagation();
      }
    }, true);
    wrap.addEventListener('pointerdown', function (ev) {
      if (ev.button != null && ev.button !== 0) return; /*141 Rechts-/Mittelklick wischt nie*/
      if (dragging) return;
      /*153/KI8 (11973): Swipe darf auf der Lupe starten (Tap =
        Lupe, Ziehen = Swipe, Klick danach unterdrueckt);
        andere Knoepfe/Links/Felder starten nie einen Swipe.*/
      if (ev.target.closest('button, a, input, select, textarea') &&
          !ev.target.closest('.flvc-lupe148')) return;
      dragging = true; dx = 0; dy126 = 0;
      startX = ev.clientX; startY = ev.clientY;
      state.datingDragging126 = true;
      activePointer = ev.pointerId;
      wrap.classList.add('dragging'); /* 108/6243 kein Transition-Lag */
      try { wrap.setPointerCapture(ev.pointerId); } catch (e) {}
    });
    wrap.addEventListener('pointermove', function (ev) {
      if (!dragging || ev.pointerId !== activePointer) return;
      dx = ev.clientX - startX;
      dy126 = ev.clientY - startY;
      /* 126: hoch ziehen = Super-Like (blau), links Nein,
         rechts Ja. Runter = Scroll-Abbruch, keine Entscheidung. */
      if (dy126 > 90 && Math.abs(dx) < 30) {
        dragging = false; activePointer = null;
        state.datingDragging126 = false;
        /*142: Abbruch raeumt ALLE Richtungs-Klassen + Capture,
          sonst blieb Like/Nein-Farbe an der Karte kleben.*/
        wrap.classList.remove('dragging', 'swipe-super',
          'swipe-like', 'swipe-no');
        suppressClickUntil = Date.now() + 400; /*153/KI8 11979 Scroll-Abbruch nie Lupe/Bild*/
        try { wrap.releasePointerCapture(ev.pointerId); } catch (e) {}
        wrap.style.transform = ''; return;
      }
      var up = dy126 < -40 && Math.abs(dy126) > Math.abs(dx);
      wrap.style.transform = 'translate(' + dx + 'px,' +
        Math.min(0, dy126) + 'px) rotate(' + (dx / 18) + 'deg)';
      wrap.classList.toggle('swipe-super', up);
      wrap.classList.toggle('swipe-like', !up && dx > 40);
      wrap.classList.toggle('swipe-no', !up && dx < -40);
    });
    var end = function (ev) {
      if (!dragging || ev.pointerId !== activePointer) return;
      dragging = false; activePointer = null;
      state.datingDragging126 = false;
      wrap.classList.remove('swipe-like', 'swipe-no', 'swipe-super', 'dragging');
      /* 100/5445: Diagonales Scrollen ist keine Entscheidung.
         101/5545: Endposition frisch messen, nicht letztes Move. */
      dx = ev.clientX - startX; /* 101/5545 */
      var dyRaw = ev.clientY - startY;
      if (Math.abs(dx) > 10 || Math.abs(dyRaw) > 10) suppressClickUntil = Date.now() + 400; /*130/8411*/
      var dy = Math.abs(dyRaw);
      var superSwipe = dyRaw < -90 && dy > Math.abs(dx);
      var decide = superSwipe ? true
        : (dx > 90 && dy < Math.abs(dx)) ? true
        : (dx < -90 && dy < Math.abs(dx)) ? false : null;
      dx = 0;
      if (decide == null) { wrap.style.transform = ''; return; }
      /*142: Laeuft schon eine Aktion fuer diese Person, Karte
        nicht erst rausfliegen lassen und zurueckspringen.*/
      if (state.busy['person-' + card.id]) {
        wrap.style.transform = ''; personBusy(card.id); return; }
      /* 108/6243: Animationen nacheinander - Karte erst
         sichtbar raus/snap animieren, DANACH Entscheidung
         senden (nicht zeitgleich). Reduced-motion: sofort. */
      var reduced = !!(window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      if (reduced) { wrap.style.transform = ''; swipeCard(card, decide, superSwipe, null); return; }
      wrap.style.transform = superSwipe
        ? 'translateY(-110%)'
        : 'translateX(' + (decide ? 110 : -110) +
          '%) rotate(' + (decide ? 8 : -8) + 'deg)';
      var sent = false;
      var sendOnce = function () {
        if (sent) return; sent = true;
        wrap.style.transform = '';
        swipeCard(card, decide, superSwipe, null);
      };
      wrap.addEventListener('transitionend', sendOnce, { once: true });
      setTimeout(sendOnce, 220); /* Fallback ohne transitionend */
    };
    /* 5044: Abbruch (Scroll/System) ist keine Entscheidung. */
    var cancelGesture = function (ev) {
      if (!dragging || ev.pointerId !== activePointer) return;
      if (Math.abs(dx) > 10 || Math.abs(dy126) > 10)
        suppressClickUntil = Date.now() + 400; /*153/KI8 11979 Abbruch nie Lupe*/
      dragging = false; activePointer = null; dx = 0;
      state.datingDragging126 = false;
      wrap.classList.remove('swipe-like', 'swipe-no', 'swipe-super', 'dragging');
      wrap.style.transform = '';
    };
    wrap.addEventListener('pointerup', end);
    wrap.addEventListener('pointercancel', cancelGesture);
  }
  /*146 Share-Card Match: Bild ueber Shell-Helfer, bewusst
     OHNE Name/Foto der anderen Person (Privatsphaere). */
  function shareMatchCard146(btn) {
    var done = function (msg) { if (msg) toast(msg); };
    var opts = { kind: 'match', emoji: '💘',
      title: 'Match bei Flivanto',
      lines: ['Ich habe ein Match!', 'Text + Sprachnachricht gehen jetzt.'],
      url: location.origin + '/' };
    if (btn) btn.disabled = true;
    var finish = function () { if (btn) btn.disabled = false; };
    try {
      if (window.parent !== window && window.parent.flvShareCard146) {
        window.parent.flvShareCard146(opts).then(function (r) {
          finish(); done(r === 'downloaded'
            ? 'Match-Karte heruntergeladen – bitte selbst senden.' : '');
        }, function () { finish(); done('Teilen ging nicht.'); });
        return;
      }
    } catch (e) { /* Fallback unten */ }
    var text = opts.title + '\n' + opts.lines.join('\n') + '\n' + opts.url;
    if (navigator.share) {
      navigator.share({ title: opts.title, text: text, url: opts.url })
        .then(finish, function (e) { finish();
          if (!e || e.name !== 'AbortError') done('Teilen ging nicht.'); });
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        finish(); done('Match-Text kopiert.');
      }, function () { finish(); done('Kopieren ging nicht.'); });
    } else { finish(); done(opts.url); }
  }
  function matchShareBtn146() {
    var b = el('button', 'flvc-btn ghost', '💘 Match-Karte teilen');
    b.type = 'button';
    b.setAttribute('aria-label', 'Match-Karte teilen, ohne Name oder Foto der anderen Person');
    b.addEventListener('click', function () { shareMatchCard146(b); });
    return b;
  }
  function renderDatingCards() {
    var box = $('flvc-dating-cards');
    if (!box) return;
    box.replaceChildren();
    if (!state.datingCards.length && !state.matchNotice) {
      var emptyWrap = el('div', 'flvc-dating-empty-compact');
      emptyWrap.appendChild(emptyBox('💘',
        state.datingRawCapped
          ? 'Hier gerade kein sichtbares Profil. Dahinter können weitere stehen.'
          : state.datingMode === 'nearby'
          ? 'Niemand in diesem Radius. Radius/Filter ändern.'
          : 'Keine weiteren Profile. Filter ändern oder später prüfen.', /* 133 kurz */
        'Filter anpassen', openDatingProfileForm));
      var againBtn = el('button', 'flvc-btn ghost', 'Später erneut prüfen');
      againBtn.type = 'button';
      againBtn.addEventListener('click', loadDatingCards);
      emptyWrap.appendChild(againBtn);
      if (state.datingNextOffset != null) { /* 134 Folgeseite */
        var moreBtn134 = el('button', 'flvc-btn primary',
          'Weitere Profile laden');
        moreBtn134.type = 'button';
        moreBtn134.addEventListener('click', function () {
          loadDatingCards(true); });
        emptyWrap.appendChild(moreBtn134);
      }
      if (state.lastSwipe126) {
        var undoEmpty = el('button', 'flvc-btn ghost undo', '↩️ Letzte Entscheidung zurück');
        undoEmpty.type = 'button';
        undoEmpty.addEventListener('click', function () { undoSwipe126(undoEmpty); });
        emptyWrap.appendChild(undoEmpty);
      }
      box.appendChild(emptyWrap);
      return;
    }
    if (!state.datingCards.length && state.matchNotice) {
      var onlyMatch = el('div', 'flvc-card');
      onlyMatch.appendChild(el('h2', null, '💘 Match mit ' + state.matchNotice));
      onlyMatch.appendChild(el('p', null,
        'Text + Sprachnachricht gehen jetzt.')); /* 133 kurz */
      var openOnly = el('button', 'flvc-btn primary', '📬 Zum Postfach');
      openOnly.type = 'button';
      openOnly.addEventListener('click', function () { showTab('inbox'); });
      onlyMatch.appendChild(openOnly);
      onlyMatch.appendChild(matchShareBtn146()); /*146*/
      var moreProfiles = el('button', 'flvc-btn ghost', 'Weitere Profile laden');
      moreProfiles.type = 'button';
      moreProfiles.addEventListener('click', loadDatingCards);
      onlyMatch.appendChild(moreProfiles);
      box.appendChild(onlyMatch);
      return;
    }
    if (state.matchNotice) {
      var matchBox = el('div', 'flvc-card');
      matchBox.appendChild(el('h2', null, '💘 Match mit ' + state.matchNotice));
      matchBox.appendChild(el('p', null,
        'Text + Sprachnachricht gehen jetzt.')); /* 133 kurz */
      var openInbox = el('button', 'flvc-btn primary', '📬 Zum Postfach');
      openInbox.type = 'button';
      openInbox.addEventListener('click', function () { showTab('inbox'); });
      matchBox.appendChild(openInbox);
      matchBox.appendChild(matchShareBtn146()); /*146*/
      box.appendChild(matchBox);
    }
    /*142/9618: "x Profile"-Zeile weg (unnuetz, Karte zaehlt).*/
    /* 126 DATING: Kartenstapel – nur oberste Karte groß,
       Rest als Anzahl (kein endloses Scrollen, kein Fake). */
    box.appendChild(datingCardEl(state.datingCards[0]));
    preloadDating141(state.datingCards[1]); /*141 naechstes Profilbild bereit*/

    if (state.datingNextOffset != null &&
        state.datingCards.length <= 2) { /* 134 Folgeseite */
      var moreStack134 = el('button', 'flvc-btn ghost',
        'Weitere Profile laden');
      moreStack134.type = 'button';
      moreStack134.addEventListener('click', function () {
        loadDatingCards(true); });
      box.appendChild(moreStack134);
    }
    /* 133/8711: kein zweites Undo unter der Karte (↩️ in der Karte). */
  }
  /*141/9524: Naechste Karte Bild vorladen (nur eigene
     Flivanto-Pfade, TEST nie, Datensparmodus respektiert),
     damit das Profilbild nach dem Swipe nicht erst laedt. */
  function preloadDating141(card) {
    if (!card || isDatingTestProfile(card)) return;
    if (navigator.connection && navigator.connection.saveData) return;
    var src = null;
    var photo = Array.isArray(card.photos) ? card.photos[0] : null;
    if (photo && typeof photo === 'object' &&
        !conflictingIds([card.id, photo.user_id, photo.owner_id]))
      src = safeImgUrl(textField(photo.url || photo.href), card.username);
    else if (typeof photo === 'string')
      src = safeImgUrl(photo, card.username);
    if (!src) {
      var person = personLike(card) || {};
      src = safeImgUrl(person.avatar_url, person.username) ||
        avatarFallback144(person); /*144/9853*/
    }
    if (!src) return;
    var im = new Image(); im.decoding = 'async'; im.src = src;
  }
  function datingCardEl(card) {
    var wrap = el('article', 'flvc-dating-card');
    /*147/10153 Highlight-Extra echt vom Server, nur Optik*/
    var hl147 = Array.isArray(card.profile_effects) &&
      card.profile_effects.indexOf('highlight_profile_7d') !== -1;
    if (hl147) wrap.classList.add('flvc-highlight147');
    /* Fremdes Profil: Banner oben, Links unten – nur falls geliefert. */
    var banner = bannerEl(card);
    if (banner) { banner.classList.add('dating'); wrap.appendChild(banner); }
    var head = el('div', 'flvc-dating-head');
    head.appendChild(avatar(card, true));
    var titleBox = el('div');
    var name = nameOf(card);
    var age = strictAge(card.age);
    var datingTitle = el('h2', 'flvc-dating-name');
    datingTitle.appendChild(nameButton(card,
      name + (age != null ? ', ' + age : '') +
      (isTrue(card.premium) ? ' ⭐' : '') + (hl147 ? ' ✨' : ''))); /*147/10153*/
    titleBox.appendChild(datingTitle);
    var meta = [];
    if (usernameLabel(card.username)) meta.push(usernameLabel(card.username));
    if (cityVisible(card)) meta.push('📍 ' + cityVisible(card));
    if (distanceVisible(card)) meta.push(distanceVisible(card));
    if (ownLabel(GENDER_LABELS, card.gender)) meta.push(ownLabel(GENDER_LABELS, card.gender));
    if (meta.length) titleBox.appendChild(el('p', 'flvc-dating-meta', meta.join(' · ')));
    head.appendChild(titleBox);
    var menu = personMenuBtn({ kind: 'dating', userId: card.id, name: name });
    menu.style.marginLeft = 'auto';
    head.appendChild(menu);
    /*144/9811 Hologramm-Stage wie Bild: grosses Foto, Glas-
      Kopf (Name/Stadt/Distanz grob) als Overlay unten auf
      dem Foto statt Zeilen darueber; TEST-Pille oben klar. */
    var stage144 = el('div', 'flvc-dating-stage');
    wrap.appendChild(stage144);
    if (isDatingTestProfile(card)) /* 133 klar gekennzeichnet */
      stage144.appendChild(el('p', 'flvc-note flvc-test-note flvc-test-pill',
        '🤖 TEST – keine echte Person.'));

    /* 4450: Kein Bild-Upload in Chat/Dating; Fotos nur eigene
       Flivanto-Pfade (safeImgUrl), serverseitig ohne EXIF/GPS. */
    var seenPhoto = Object.create(null);
    var heroDone126 = false;
    /* Erst gueltige Fotos filtern, dann max. 6 - sonst verdecken
       kaputte/doppelte Eintraege echte Fotos dahinter. */
    /* Snapshot 57: Backend erlaubt als Dating-Foto auch eigene
       Profilbild-/Banner-Pfade (/api/profile/avatar|banner/…),
       nicht nur /api/media/ – dieselbe Prüfung wie Profilbilder,
       sonst fehlen echte Fotos auf der Karte. */
    var datingPhotos141 = (isDatingTestProfile(card) ? [] /* 133 keine echten Fotos */
      : Array.isArray(card.photos) ? card.photos : []).map(function (photo) {
      /* Snapshot 80 (3456): Objekt-Foto mit fremder user_id/
         username ist nicht das Foto dieser Karte. */
      if (photo && typeof photo === 'object') {
        /* 3556: Eigentümer auch verschachtelt; kaputter
           Foto-Username ist kein Freifahrtschein (früher ''=='' ). */
        var photoOwner = photo.user && typeof photo.user === 'object'
          ? photo.user : photo.owner && typeof photo.owner === 'object'
            ? photo.owner : null;
        if (conflictingIds([card.id, photo.user_id, photo.owner_id,
              photoOwner && photoOwner.id,
              photoOwner && photoOwner.user_id]) ||
            (photo.username != null &&
             (!usernameOf(photo.username) ||
              usernameOf(photo.username).toLowerCase() !==
                usernameOf(card.username).toLowerCase())) ||
            (photoOwner && photoOwner.username != null &&
             (!usernameOf(photoOwner.username) ||
              usernameOf(photoOwner.username).toLowerCase() !==
                usernameOf(card.username).toLowerCase())) ||
            (str(photo.url).trim() && str(photo.href).trim() &&
             str(photo.url).trim() !== str(photo.href).trim())) {
          return null;
        }
      }
      return safeImgUrl(typeof photo === 'string' ? photo
        : photo && typeof photo === 'object'
          ? textField(photo.url || photo.href) : '', card.username); /* 2458 */
    }).filter(function (src) {
      if (!src || seenPhoto[src]) return false;
      seenPhoto[src] = true; return true;
    }).slice(0, 6);
    /*141/9524: Nur Profilbild, keine Dating-Fotos (Backend
       liefert avatar_url getrennt von photos): Profilbild
       gross als Hero statt Initiale. TEST nie echtes Foto. */
    if (!datingPhotos141.length && !isDatingTestProfile(card)) {
      var person141 = personLike(card) || {};
      var avatar141 = safeImgUrl(person141.avatar_url,
        person141.username) || avatarFallback144(person141); /*144*/
      if (avatar141) datingPhotos141 = [avatar141];
    }
    datingPhotos141.forEach(function (photo) {
      var img = document.createElement('img');
      /* 126: erstes Foto groß als Hero, Rest klein darunter. */
      var isHero141 = !heroDone126;
      img.className = isHero141 ? 'flvc-dating-hero' : 'flvc-msg-img';
      heroDone126 = true;
      img.alt = 'Foto von ' + name;
      /*141/9524: Hero sofort laden, Rest lazy. */
      img.loading = isHero141 ? 'eager' : 'lazy';
      img.decoding = 'async';
      if (isHero141) img.fetchPriority = 'high';
      if (!isHero141) img.style.marginTop = '14px'; /*144*/
      var heroRetried135 = false;
      img.addEventListener('error', function () {
        if (!heroRetried135) { heroRetried135 = true;
          img.src = String(photo) +
            (String(photo).indexOf('?') === -1 ? '?' : '&') +
            'flvretry=' + Date.now() /*149/10316 Server kennt nur flvretry/flvbust*/; return; }
        var lupeParent148 = img.parentNode; /*148 vor Entfernen*/
        /*141/9524: Kaputtes Hero = Platzhalter statt Luecke. */
        if (img.classList.contains('flvc-dating-hero') &&
            img.parentNode) {
          var heroFallback141 = el('div',
            'flvc-dating-hero flvc-dating-hero-fallback',
            (name || '?').trim().charAt(0).toUpperCase() || '?');
          heroFallback141.style.touchAction = 'none';
          heroFallback141.setAttribute('aria-label',
            'Profilbild konnte nicht geladen werden');
          img.replaceWith(heroFallback141);
        } else img.remove();
        /*148 Lupe zum kaputten Foto mit weg (kein toter Knopf).*/
        var lupeGone148 = lupeParent148 &&
          lupeParent148.querySelector('.flvc-lupe148');
        if (lupeGone148) lupeGone148.remove(); }); /*135*/
      img.title = 'Foto groß ansehen (in Flivanto)';
      img.tabIndex = 0; img.setAttribute('role', 'button');
      img.draggable = false; /* 102/5645: Swipe statt Bild-Drag */
      img.style.touchAction = 'none'; /* 134 Hoch-Super ab Foto */
      img.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); img.click(); }
      });
      img.addEventListener('click', function () {
        openImageViewer(String(photo), img.alt);
      });
      img.src = String(photo);
      /*148/KI2 Lupe auf jedem Dating-Foto (Hero + weitere),
        TEST hat nie echte Fotos und bekommt keine Lupe.
        Knopf statt nur Tipp aufs Bild: Swipe bleibt Swipe. */
      if (isHero141) {
        stage144.appendChild(img);
        stage144.appendChild(lupeBtn148(String(photo), img.alt,
          'Foto von ' + name + ' groß ansehen'));
      } else {
        var zoomWrap148 = el('div', 'flvc-zoom-wrap148');
        zoomWrap148.appendChild(img);
        zoomWrap148.appendChild(lupeBtn148(String(photo), img.alt,
          'Foto von ' + name + ' groß ansehen'));
        wrap.appendChild(zoomWrap148);
      }
    });
    if (!heroDone126) {
      /* Kein Foto: großer Initial-Platzhalter, kein Fake-Bild. */
      var heroFallback = el('div',
        'flvc-dating-hero flvc-dating-hero-fallback' +
          (isDatingTestProfile(card) ? ' flvc-test-hero' : ''),
        isDatingTestProfile(card) ? '🤖 TEST' /* 133 */
          : (name || '?').trim().charAt(0).toUpperCase() || '?');
      heroFallback.style.touchAction = 'none'; /* 134 */
      heroFallback.setAttribute('aria-label',
        isDatingTestProfile(card) ? '🤖 TEST-Profil, kein echtes Foto'
          : 'Kein Profilbild');
      stage144.appendChild(heroFallback); /*144*/
    }
    stage144.appendChild(head); /*144 Glas-Overlay unten*/
    if (textField(card.bio)) {
      wrap.appendChild(el('p', 'flvc-dating-bio', textField(card.bio)));
    }
    if (textField(card.looking_for)) {
      wrap.appendChild(el('p', 'flvc-dating-meta',
        'Sucht: ' + textField(card.looking_for)));
    }
    var interests = interestTags(card.interests);
    if (interests.length) {
      var tags = el('div', 'flvc-tags');
      interests.forEach(function (t) { tags.appendChild(el('span', 'flvc-tag', t)); });
      wrap.appendChild(tags);
    }
    var datingLinks = isDatingTestProfile(card) ? null : linksEl(card); /* 133 */
    if (datingLinks) wrap.appendChild(datingLinks);
    var actions = el('div', 'flvc-swipe-actions');
    var pass = el('button', 'flvc-btn ghost pass', '✕');
    pass.type = 'button';
    pass.setAttribute('aria-label', name + ' überspringen');
    pass.addEventListener('click', function () { swipeCard(card, false, false, pass); });
    var like = el('button', 'flvc-btn primary like', '❤️');
    like.type = 'button';
    like.setAttribute('aria-label', name + ' liken');
    like.addEventListener('click', function () { swipeCard(card, true, false, like); });
    var superLike = el('button', 'flvc-btn ghost super', '⭐');
    superLike.type = 'button';
    superLike.setAttribute('aria-label', name + ' ein Super-Like senden');
    superLike.addEventListener('click', function () { swipeCard(card, true, true, superLike); });
    var undo = el('button', 'flvc-btn ghost undo', '↩️');
    undo.type = 'button';
    undo.disabled = !state.lastSwipe126;
    undo.setAttribute('aria-label', 'Letzte Entscheidung zurücknehmen');
    undo.addEventListener('click', function () { undoSwipe126(undo); });
    actions.appendChild(pass);
    actions.appendChild(undo);
    actions.appendChild(superLike);
    actions.appendChild(like);
    wrap.appendChild(actions);
    /* 133: Wisch-Hinweis steht kurz oben, kein Langtext an jeder Karte. */
    bindSwipeGesture(wrap, card);
    /*130/8411: Tastatur wie Geste (Karte fokussiert).*/
    wrap.tabIndex = 0;
    wrap.setAttribute('aria-label', name +
      (isDatingTestProfile(card) ? '. 🤖 TEST-Profil, keine echte Person.' : '') +
      ' Pfeil links Nein, rechts Ja, hoch Super-Like.'); /* 133 */
    wrap.addEventListener('keydown', function (ev) {
      if (ev.target.closest('button, a, input, select, textarea'))
        return;
      if (ev.key === 'ArrowLeft') {
        ev.preventDefault(); swipeCard(card, false, false, null);
      } else if (ev.key === 'ArrowRight') {
        ev.preventDefault(); swipeCard(card, true, false, null);
      } else if (ev.key === 'ArrowUp') {
        ev.preventDefault(); swipeCard(card, true, true, null);
      }
    });
    return wrap;
  }
  /* 126 DATING: Zurück/Undo – letzte Entscheidung echt in
     der DB zurücknehmen. Match mit Nachrichten: ehrlich 409.
     Super-Like-Tageslimit wird nicht erstattet (Server). */
  function undoSwipe126(btn) {
    var last = state.lastSwipe126;
    if (!last || !last.card || validId(last.card.id) == null) {
      toast('Keine Entscheidung zum Zurücknehmen.');
      return Promise.resolve(false);
    }
    if (state.busy['dating-undo']) return Promise.resolve(false);
    state.busy['dating-undo'] = true;
    if (btn) btn.disabled = true;
    return api('/dating/swipe/undo', { method: 'POST', timeoutMs: 8000,
      body: { to_user_id: idNum(last.card.id) } }) /*137*/.then(function (r) {
      if (!r || String(r.to_user_id) !== String(last.card.id))
        throw new Error('Zurücknehmen konnte nicht sicher bestätigt werden. Bitte Ansicht aktualisieren.');
      delete state.swipedIds[String(last.card.id)];
      /*153/11933 Match mit Nachrichten bleibt bestehen. */
      if (state.matchNoticeId != null &&
          String(state.matchNoticeId) === String(last.card.id) &&
          !isTrue(r.match_kept_started)) {
        state.matchNotice = null; state.matchNoticeId = null;
      }
      state.lastSwipe126 = null;
      if (last.restored130) {
        /*130/8412: Platzhalter-Karte nie zeigen, echt neu laden.*/
        loadDatingCards();
      } else {
        state.datingCards = [last.card].concat(state.datingCards.filter(
          function (c) { return String(c.id) !== String(last.card.id); }));
        renderDatingCards();
      }
      if (state.datingMode === 'daily') loadDailyMatch146(); /*146*/
      toast(isTrue(r.match_kept_started)
        ? 'Entscheidung zurückgenommen. Der Match-Chat bleibt, weil schon Nachrichten da sind – im Postfach beenden oder blockieren.'
        : 'Entscheidung zurückgenommen.' +
          (last.superLike ? ' Das Super-Like-Tageslimit bleibt verbraucht.' : '')); /*153/11933*/
      loadBadges();
      return true;
    }).catch(function (e) {
      toast(e.message || 'Zurücknehmen geht gerade nicht.');
      /*148 404 (nichts mehr ruecknehmbar) wie 409: kein toter
        Undo-Knopf, der endlos denselben Fehler anbietet.*/
      if (e.status === 409 || e.status === 404)
        state.lastSwipe126 = null;
      renderDatingCards();
      return false;
    }).then(function (v) {
      state.busy['dating-undo'] = false;
      if (btn) btn.disabled = false;
      return v;
    });
  }
  function swipeCard(card, liked, superLike, btn) {
    /* 107/6147: null/kaputte/eigene Karte nie senden, kein Crash. */
    if (!card || validId(card.id) == null ||
        (state.myId != null && String(card.id) === String(state.myId))) {
      toast('Dieses Profil geht gerade nicht. Bitte Ansicht aktualisieren.');
      return Promise.resolve(false);
    }
    if (blockedIdSet()[String(card.id)] ||
        isTestBot(card)) { /*145/9924*/
      /* 108/6241+133: Bot nie swipen, TEST nur Admin. */
      state.datingCards = state.datingCards.filter(function (c) {
        return String(c.id) !== String(card.id);
      });
      renderDatingCards();
      toast(isTestBot(card)
        ? '🤖 TEST nur Haupt-Admin. Karte entfernt.'
        : 'Blockiert. Karte entfernt.'); /* 133 kurz */
      return Promise.resolve(false);
    }
    if (state.sessionLost || !datingActive(state.datingProfile)) {
      toast(state.sessionLost
        ? 'Bitte melde dich an. Es wurde nichts gesendet.'
        : 'Dating ist nicht aktiv (Profil + Stadt nötig). Es wurde nichts gesendet.');
      renderDating(); return Promise.resolve(false);
    }
    if (state.datingMode === 'daily' && state.datingDaily146 &&
        isTrue(state.datingDaily146.already_decided) &&
        state.datingDaily146.profile &&
        String(state.datingDaily146.profile.id) === String(card.id)) {
      toast('Daily Match heute schon entschieden. Undo geht, wenn es deine letzte Entscheidung war.');
      return Promise.resolve(false);
    }
    if (personBusy(card.id)) return Promise.resolve(false);
    return withBusy('person-' + card.id, btn, '…', function () {
      return api('/dating/swipe', { method: 'POST', timeoutMs: 8000, body: {
        to_user_id: idNum(card.id), liked: liked, super_like: superLike
      } }) /*137: Karte haengt nie 30 s; Timeout=ehrlich, 409 raeumt auf*/.then(function (data) {
        /* 4744: Bestaetigung muss diese Person + diese Entscheidung
           meinen. Unklares Match ist kein „nur Like“ und kein
           Match-Erfolg, sondern ehrlich Postfach pruefen. */
        if (!actionIdMatches(data,
              ['to_user_id', 'target_user_id', 'swiped_user_id'], card.id) ||
            (data && 'liked' in data && data.liked != null &&
             isTrue(data.liked) !== !!liked) ||
            (data && 'super_like' in data && data.super_like != null &&
             isTrue(data.super_like) !== !!superLike))
          throw actionMismatchError();
        var matchedKnown = !(data && 'matched' in data &&
          data.matched != null && !isTrue(data.matched) &&
          !(data.matched === false || data.matched === 0 ||
            data.matched === '0' ||
            (typeof data.matched === 'string' &&
             data.matched.trim().toLowerCase() === 'false')));
        var unknownMatch = !matchedKnown ||
          (data && data.match_id != null && !isTrue(data.matched)) ||
          (!liked && data && isTrue(data.matched));
        state.swipedIds[String(card.id)] = true;
        state.lastSwipe126 = { card: card, liked: !!liked,
          superLike: !!superLike,
          matched: !!(data && isTrue(data.matched)) };
        state.datingCards = state.datingCards.filter(function (c) {
          return String(c.id) !== String(card.id);
        });
        renderDatingCards();
        if (state.datingMode === 'daily')
          loadDailyMatch146(); /*146 entschiedener Stand*/
        /* 4149: Match nur mit echter Match-ID – matched:true
           ohne ID ist kein schreibbarer Match-Chat. */
        if (unknownMatch || (data && isTrue(data.matched) &&
            validId(data.match_id) == null)) {
          toast((liked ? 'Like gesendet. ' : 'Entscheidung gesendet. ') +
            'Ein Match konnte nicht bestätigt werden – bitte Postfach prüfen.');
          loadBadges();
        } else if (data && isTrue(data.matched)) {
          state.matchNotice = nameOf(card); state.matchNoticeId = card.id;
          renderDatingCards(); /* Hinweis bleibt auch nach weiteren Swipes */
          showMatchModal146(card, data.match_id, false); /*146*/
          toast('💘 Match mit „' + nameOf(card) + '“! Ihr könnt jetzt schreiben und Sprachnachrichten senden.');
          loadBadges();
          /* 146/KI2 Share-Card nur nach echtem Match, ohne fremden
             Namen/Foto. Ruhezeit: kein Auto-Open, nur Toast. */
          if (window.flvShareCard &&
              !(window.flvQuietNow && window.flvQuietNow())) {
            window.flvShareCard({ icon: '💘', title: 'Match!',
              text: 'Ich habe ein Match bei Flivanto 💘 Dating, Chat, Live und Spiele in einer App.',
              url: window.location.origin + '/' });
          }
        } else if (liked) {
          toast(superLike ? 'Super-Like gesendet. ⭐' : 'Like gesendet. ❤️');
        }
      });
    }).catch(function (e) {
      /* Gate inzwischen weg (Profil/Stadt/privat/pausiert): wie beim
         Laden ehrlich in den Gate-Stand statt Karte stehen lassen. */
      if (e.code && e.code.indexOf('dating_') === 0) {
        state.datingGateError = e.message;
        state.datingCards = [];
        loadDatingProfile().then(renderDating).catch(function () {
          renderDating();
        });
        toast(e.message);
        return false; /*141 Gate-Fehler ist kein Erfolg (Likes-Zeile bleibt)*/
      }
      /* Profil weg (404) oder Entscheidung steht schon (409, z. B.
         über Nearby erneut gesehen): Karte ehrlich entfernen statt
         endlos denselben Fehler anzubieten. Limits (429) behalten sie. */
      if (e.status === 404 || e.status === 409) {
        state.swipedIds[String(card.id)] = true;
        state.datingCards = state.datingCards.filter(function (c) {
          return String(c.id) !== String(card.id);
        });
        renderDatingCards();
      }
      toast(e.message);
      return false;
    }).then(function (v) { return v !== false; });
  }

  /* Dating-Profil-Formular */
  function dpField(id) { return $(id); }
  function openDatingProfileForm() {
    var p = state.datingProfile || {};
    var prefs = p.preferences || {};
    $('flvc-dating-profile-title').textContent = isTrue(p.profile_created)
      ? 'Dating-Profil bearbeiten' : 'Dating-Profil erstellen';
    /* 5045: Kaputte Serverwerte nie als [object Object]/Array
       ins Formular und von dort zurueck in die API. */
    dpField('flvc-dp-gender').value =
      ['female', 'male', 'diverse'].indexOf(p.gender) !== -1 ? p.gender : '';
    dpField('flvc-dp-bio').value = str(p.bio);
    dpField('flvc-dp-interests').value = Array.isArray(p.interests)
      ? interestTags(p.interests).join(', ') : str(p.interests);
    dpField('flvc-dp-looking').value = str(p.looking_for);
    dpField('flvc-dp-looking-gender').value =
      ['female', 'male', 'diverse', 'all'].indexOf(prefs.looking_for_gender) !== -1
        ? prefs.looking_for_gender : '';
    dpField('flvc-dp-age-min').value =
      strictAge(prefs.age_min) != null ? strictAge(prefs.age_min) : 18;
    dpField('flvc-dp-age-max').value =
      strictAge(prefs.age_max) != null ? strictAge(prefs.age_max) : 120;
    /* Unbekannter gespeicherter Wert darf nicht leer werden -
       leer wuerde als 0 = „Überall“ gespeichert. */
    dpField('flvc-dp-distance').value =
      [0, 5, 10, 25, 50, 100].indexOf(num(prefs.max_distance_km)) !== -1
        ? String(num(prefs.max_distance_km)) : '50';
    dpField('flvc-dp-show-city').checked = isTrue(p.show_city);
    dpField('flvc-dp-show-distance').checked = isTrue(p.show_distance);
    dpField('flvc-dp-visible').checked = isTrue(p.dating_visible);
    $('flvc-dp-submit').textContent = isTrue(p.profile_created)
      ? 'Dating-Profil speichern' : 'Dating-Profil erstellen';
    $('flvc-dp-delete').hidden = !isTrue(p.profile_created);
    $('flvc-dp-error').hidden = true;
    ['flvc-dp-bio', 'flvc-dp-interests', 'flvc-dp-looking'].forEach(function (id) {
      dpField(id).dispatchEvent(new Event('input'));
    });
    renderDpLocationBox();
    openSheet('dating-profile');
  }
  function renderDpLocationBox() {
    var p = state.datingProfile || {};
    var box = $('flvc-dp-location-box');
    box.replaceChildren();
    if (!isTrue(p.profile_created)) {
      box.appendChild(el('div', null,
        '📍 1 Profil speichern · 2 Standort an · 3 Stadt + Dating an' /* 133 */));
      dpField('flvc-dp-visible').disabled = true;
      dpField('flvc-dp-visible').checked = false;
      return;
    }
    if (isTrue(p.has_location)) {
      box.appendChild(el('div', null,
        '📍 Grober Standort ist aktiviert' +
        (safeCity(p.city) ? ' · deine Stadt: ' + safeCity(p.city) : '') +
        '. Koordinaten nie.')); /* 133 */
      var remove = el('button', 'flvc-btn ghost sm', 'Standort entfernen');
      remove.type = 'button';
      remove.addEventListener('click', function () {
        confirmAction('Standort entfernen?',
          'Dating aus, Matches enden.' /* 133 */,
          'Ja, entfernen', function () {
            return api('/dating/location', { method: 'DELETE', timeoutMs: 8000 }) /*137*/.then(function () {
              invalidateDatingViews();
              state.datingGateError = null;
              clearMatchBadge();
              /* Snapshot 58: Erfolg bleibt Erfolg, auch wenn das
                 Nachladen fehlschlägt (lokal ehrlich aus zeigen). */
              return loadDatingProfile().then(function (p) {
                /* 4149: Entfernt nur ohne bestätigten Standort. */
                if (p && isTrue(p.has_location) &&
                    !nestedOptOut(p, 'has_location')) {
                  renderDpLocationBox(); renderDating();
                  openSheet('dating-profile');
                  toast('Standort konnte nicht entfernt werden – Dating-Stand bitte prüfen und erneut versuchen.');
                  return;
                }
                toast('Standort entfernt. Dating ist aus.');
                renderDpLocationBox(); renderDating();
                openSheet('dating-profile'); /* Formular nicht verlieren */
              }, function () {
                if (state.datingProfile) {
                  state.datingProfile = Object.assign({},
                    state.datingProfile,
                    { has_location: false, dating_visible: false,
                      show_city: false, show_distance: false });
                }
                renderDpLocationBox(); renderDating();
                openSheet('dating-profile');
                toast('Standort entfernt. Dating ist aus. Der aktuelle Stand konnte nur nicht neu geladen werden.');
              });
            });
          });
      });
      box.appendChild(remove);
      if (!safeCity(p.city)) {
        box.appendChild(el('div', null,
          '⚠️ Stadt fehlt (automatisch). Dating bleibt aus.' /* 133 */));
      }
      if (isTrue(p.dating_suspended)) {
        box.appendChild(el('div', null,
          '⏸️ Von Moderation pausiert.' /* 133 */));
        dpField('flvc-dp-visible').checked = false;
      }
      dpField('flvc-dp-visible').disabled =
        isTrue(p.dating_suspended) || !safeCity(p.city);
    } else {
      box.appendChild(el('div', null,
        '📍 Grober Standort fehlt. Nur Stadt/grobe Entfernung, nie Koordinaten.' /* 133 */));
      var activate = el('button', 'flvc-btn primary sm', 'Groben Standort aktivieren');
      activate.type = 'button';
      activate.addEventListener('click', function () { activateLocation(activate); });
      box.appendChild(activate);
      dpField('flvc-dp-visible').disabled = true;
      dpField('flvc-dp-visible').checked = false;
    }
  }
  /* Snapshot 58: Wie das Backend auf ein 0,05°-Raster runden, aber
     schon hier – die genaue Koordinate verlässt das Gerät nie und
     steht in keiner Anfrage/keinem Log. Gespeichert wird serverseitig
     exakt derselbe grobe Wert wie bisher. */
  function coarseCoordClient(v) {
    return Number((Math.round(v / 0.05) * 0.05).toFixed(2));
  }
  function activateLocation(btn) {
    /* 4645: Standort automatisch nur fuer Dating und nur nach
       ausdruecklichem Klick mit selbst erstelltem Profil – nie
       beim Start, nie fuer alle Nutzer, nie ohne Profil. */
    if (!(!state.sessionLost && state.datingProfile && /* 101/5547 */
        isTrue(state.datingProfile.profile_created) &&
        !isTestBot(state.datingProfile) && /* 111/6544 Bots nie Dating/Standort */
        !nestedOptOut(state.datingProfile, 'profile_created') &&
        !nestedFlagTrue(state.datingProfile, 'dating_suspended') &&
        !ageOutOfRange(state.datingProfile) &&
        !explicitlyIneligible(state.datingProfile))) {
      toast('Grober Standort geht nur mit selbst erstelltem Dating-Profil. Es wurde kein Standort geholt.');
      return;
    }
    if (!navigator.geolocation) {
      toast('Dein Gerät/Browser gibt keinen Standort her. Dating bleibt ohne groben Standort aus.');
      return;
    }
    withBusy('dating-location', btn, 'Standort wird geholt …', function () {
      return new Promise(function (resolve, reject) {
        navigator.geolocation.getCurrentPosition(resolve, reject,
          { timeout: 15000, maximumAge: 60000, enableHighAccuracy: false });
      }).then(function (pos) {
        /* 4748: Waehrend der Berechtigungsfrage kann das Profil
           geloescht/pausiert worden sein – Gate vor POST erneut,
           sonst wuerde ein spaeter Standort Dating wieder oeffnen. */
        if (!(!state.sessionLost && state.datingProfile &&
            isTrue(state.datingProfile.profile_created) &&
            !isTestBot(state.datingProfile) && /* 111/6544 */
            !nestedOptOut(state.datingProfile, 'profile_created') &&
            !nestedFlagTrue(state.datingProfile, 'dating_suspended') &&
            !ageOutOfRange(state.datingProfile) &&
            !explicitlyIneligible(state.datingProfile)))
          throw new Error('Grober Standort geht nur mit selbst erstelltem Dating-Profil. Es wurde kein Standort gespeichert.');
        var lat = pos && pos.coords ? Number(pos.coords.latitude) : NaN;
        var lon = pos && pos.coords ? Number(pos.coords.longitude) : NaN;
        if (!isFinite(lat) || !isFinite(lon) ||
            lat < -90 || lat > 90 || lon < -180 || lon > 180) {
          throw new Error('Standort gerade nicht verfügbar. Bitte versuche es draußen oder später erneut.');
        }
        return api('/dating/location', { method: 'POST', timeoutMs: 8000, body: { /*137*/
          latitude: coarseCoordClient(lat),
          longitude: coarseCoordClient(lon)
        } });
      }).then(function (data) {
        /* KI4 (4038): Kein Fake-Erfolg – „aktiviert“ nur mit
           bestätigtem has_location (Antwort oder frisches Profil). */
        var confirmed = !!(data && isTrue(data.has_location) && !nestedOptOut(data, 'has_location'));
        if (data && data.has_location != null && !confirmed)
          throw new Error('Grober Standort wurde nicht aktiviert. Bitte versuche es erneut.');
        return loadDatingProfile().then(function (p) {
          if (!(p && isTrue(p.has_location) && !nestedOptOut(p, 'has_location'))) {
            renderDpLocationBox(); renderDating();
            toast('Grober Standort konnte nicht bestätigt werden – Dating bleibt ohne Standort aus. Bitte versuche es erneut.');
            return;
          }
          toast(safeCity(p.city)
            ? 'Grober Standort aktiviert. Jetzt Stadt anzeigen + Dating aktiv einschalten und speichern.'
            : 'Grober Standort aktiviert, aber deine Stadt fehlt noch – ohne Stadt bleibt Dating aus.');
          renderDpLocationBox();
          renderDating();
        }, function () {
          if (confirmed && state.datingProfile)
            state.datingProfile = Object.assign({}, state.datingProfile, { has_location: true });
          renderDpLocationBox(); renderDating();
          toast(confirmed
            ? 'Grober Standort aktiviert. Der aktuelle Stand (inkl. Stadt) konnte nur nicht neu geladen werden – bitte Formular erneut öffnen.'
            : 'Grober Standort konnte nicht bestätigt werden – bitte Formular erneut öffnen und den Stand prüfen.');
        });
      });
    }).catch(function (e) {
      toast(e && e.code === 1
        ? 'Standort wurde abgelehnt. Ohne groben Standort bleibt Dating aus.'
        : e && e.code === 2
          ? 'Standort gerade nicht verfügbar. Bitte versuche es draußen oder später erneut.'
          : e && e.code === 3
            ? 'Standort hat zu lange gedauert. Bitte versuche es erneut.'
            : (e && e.message) || 'Standort konnte nicht geholt werden.');
    });
  }
  [['flvc-dp-bio', 'flvc-dp-bio-count', 300],
   ['flvc-dp-interests', 'flvc-dp-interests-count', 200],
   ['flvc-dp-looking', 'flvc-dp-looking-count', 60]].forEach(function (pair) {
    var input = $(pair[0]), out = $(pair[1]);
    if (!input || !out) return;
    /* 2457: Codepoints wie Server/DB, kein UTF-16-maxlength. */
    var sync = function () { out.textContent = codePointLen(input.value) + '/' + pair[2]; };
    input.addEventListener('input', sync); sync();
  });
  $('flvc-dating-profile-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var errBox = $('flvc-dp-error');
    function fail(msg, focusId) {
      errBox.textContent = safeUserMessage(msg); /* 107/6143 */
      errBox.hidden = false;
      if (focusId) dpField(focusId).focus();
    }
    var gender = dpField('flvc-dp-gender').value;
    var bio = dpField('flvc-dp-bio').value.trim();
    var interests = dpField('flvc-dp-interests').value.trim();
    var looking = dpField('flvc-dp-looking').value.trim();
    var lookingGender = dpField('flvc-dp-looking-gender').value;
    var ageMin = num(dpField('flvc-dp-age-min').value);
    var ageMax = num(dpField('flvc-dp-age-max').value);
    var showCity = dpField('flvc-dp-show-city').checked;
    var visible = dpField('flvc-dp-visible').checked && !dpField('flvc-dp-visible').disabled;
    if (['female', 'male', 'diverse'].indexOf(gender) === -1) return fail('Bitte dein Geschlecht wählen.', 'flvc-dp-gender');
    if (!bio) return fail('Bitte kurz etwas über dich schreiben (Bio).', 'flvc-dp-bio');
    if (!interests) return fail('Bitte mindestens ein Interesse angeben.', 'flvc-dp-interests');
    if (!looking) return fail('Bitte angeben, was du suchst.', 'flvc-dp-looking');
    if (codePointLen(bio) > 300) return fail('Bio: maximal 300 Zeichen.', 'flvc-dp-bio'); /* 2457 */
    if (codePointLen(interests) > 200) return fail('Interessen: maximal 200 Zeichen.', 'flvc-dp-interests');
    if (codePointLen(looking) > 60) return fail('Ich suche: maximal 60 Zeichen.', 'flvc-dp-looking');
    if (['female', 'male', 'diverse', 'all'].indexOf(lookingGender) === -1) return fail('Bitte wählen, wen du suchst.', 'flvc-dp-looking-gender');
    if (ageMin == null || ageMax == null || ageMin % 1 !== 0 || ageMax % 1 !== 0 ||
        ageMin < 18 || ageMax > 120 || ageMax < ageMin) {
      return fail('Alter bitte von 18 bis 120 Jahren angeben (von ≤ bis).', 'flvc-dp-age-min');
    }
    /* 4945: Keine genauen Koordinaten in Bio/Interessen/Suche –
       Swipe-Leute sehen nur Stadt + grobe Entfernung. */
    if (hasCoordinates(bio) || hasCoordinates(interests) ||
        hasCoordinates(looking)) {
      return fail('Bitte keine genauen Koordinaten oder Standort-Links im Dating-Profil. Andere sehen nur deine Stadt und grobe Entfernung.', 'flvc-dp-bio');
    }
    if (visible && !showCity) {
      return fail('Für aktives Dating musst du „Stadt anzeigen“ einschalten.', 'flvc-dp-show-city');
    }
    if (visible && !(state.datingProfile && isTrue(state.datingProfile.has_location))) {
      return fail('Für aktives Dating fehlt dein grober Standort. Bitte zuerst oben aktivieren.');
    }
    if (visible && state.datingProfile &&
        nestedFlagTrue(state.datingProfile, 'dating_suspended')) {
      return fail('Dein Dating ist von der Moderation pausiert – „Dating aktiv“ ist gesperrt.');
    }
    if (visible && !(state.datingProfile && safeCity(state.datingProfile.city))) {
      return fail('Für aktives Dating fehlt deine Stadt. Sie wird automatisch ermittelt und ist hier nicht änderbar – Dating bleibt ohne Stadt aus.');
    }
    errBox.hidden = true;
    var wasCreated = !!(state.datingProfile && isTrue(state.datingProfile.profile_created));
    var dpSheetToken = state.sheetSeq;
    withBusy('dating-profile-save', $('flvc-dp-submit'), 'Wird gespeichert …', function () {
      return checkTextModeration(bio + '\n' + interests + '\n' + looking, 'dating')
        .then(function () {
      return api('/dating/profile', { method: 'POST', timeoutMs: 10000, body: { /*137*/
        gender: gender, bio: bio, interests: interests, looking_for: looking,
        looking_for_gender: lookingGender, age_min: ageMin, age_max: ageMax,
        max_distance_km: dpField('flvc-dp-distance').value === ''
          ? 50 : num(dpField('flvc-dp-distance').value),
        show_city: showCity,
        show_distance: dpField('flvc-dp-show-distance').checked,
        dating_visible: visible
      } }).then(function (data) {
        return loadDatingProfile().then(function (p) {
          /* 4149: Gespeichert/erstellt nur mit echtem Profil im
             frischen Stand, aktiv nur wenn sichtbar bestätigt. */
          if (!(p && isTrue(p.profile_created) &&
                !nestedOptOut(p, 'profile_created'))) {
            renderDating();
            throw new Error('Dating-Profil konnte nicht bestätigt werden. Bitte Stand prüfen und erneut speichern.');
          }
          if (visible && !datingActive(p)) {
            state.datingGateError = null;
            clearMatchBadge(); invalidateDatingViews();
            renderDating(); renderDpLocationBox();
            throw new Error('Gespeichert, aber Dating ist nicht aktiv (Stadt/Standort/Sichtbarkeit prüfen). Es ist niemand für dich sichtbar.');
          }
          state.datingGateError = null;
          if (!datingActive(p)) clearMatchBadge();
          renderDating();
          if (datingActive(p)) {
            closeSheets('dating-profile', dpSheetToken);
            toast('💘 Dating ist aktiv. Viel Erfolg!');
            loadDatingCards();
          } else if (!wasCreated) {
            toast('Dating-Profil erstellt. Jetzt groben Standort aktivieren.');
            renderDpLocationBox();
            $('flvc-dating-profile-title').textContent = 'Dating-Profil bearbeiten';
            $('flvc-dp-submit').textContent = 'Dating-Profil speichern';
            $('flvc-dp-delete').hidden = false;
          } else {
            if (!datingActive(p)) invalidateDatingViews();
            closeSheets('dating-profile', dpSheetToken);
            toast(data && isTrue(data.matches_dissolved)
              ? 'Gespeichert. Dating ist aus, Matches wurden beendet.'
              : 'Dating-Profil gespeichert.');
          }
        }, function () {
          /* Snapshot 58: Gespeichert ist gespeichert – Reload-Fehler
             nicht als Formularfehler zeigen (sonst speichert man
             doppelt / denkt, es ging nicht). Lokaler Stand aus den
             gerade bestätigten Angaben, Stadt/Standort wie vorher. */
          var oldProfile = state.datingProfile || {};
          state.datingProfile = Object.assign({}, oldProfile, {
            profile_created: true, gender: gender, bio: bio,
            interests: interests, looking_for: looking,
            show_city: showCity,
            show_distance: dpField('flvc-dp-show-distance').checked,
            dating_visible: visible,
            preferences: {
              looking_for_gender: lookingGender,
              age_min: ageMin, age_max: ageMax,
              max_distance_km: dpField('flvc-dp-distance').value === ''
                ? 50 : num(dpField('flvc-dp-distance').value)
            }
          });
          state.datingGateError = null;
          if (!datingActive(state.datingProfile)) {
            clearMatchBadge();
            if (wasCreated) invalidateDatingViews();
          }
          syncDatingTab();
          renderDating();
          renderDpLocationBox();
          $('flvc-dating-profile-title').textContent = 'Dating-Profil bearbeiten';
          $('flvc-dp-submit').textContent = 'Dating-Profil speichern';
          $('flvc-dp-delete').hidden = false;
          toast('Dating-Profil gespeichert. Der aktuelle Stand konnte nur nicht neu geladen werden.');
          if (datingActive(state.datingProfile)) {
            closeSheets('dating-profile', dpSheetToken);
            loadDatingCards();
          }
        });
      });
        });
    }).catch(function (err) {
      if (dpSheetToken !== state.sheetSeq) { toast(err.message); return; }
      fail(err.message);
    });
  });
  $('flvc-dp-delete').addEventListener('click', function () {
    closeSheets();
    confirmAction('Dating-Profil löschen?',
      'Profil, Standort, Swipes und Matches werden gelöscht/beendet. Blockierungen/Meldungen bleiben.' /* 133 */,
      'Ja, löschen', function () {
        return api('/dating/profile', { method: 'DELETE', timeoutMs: 10000 }) /*137*/.then(function () {
          invalidateDatingViews();
          state.datingGateError = null;
          state.swipedIds = {};
          clearMatchBadge();
          /* Snapshot 58: Gelöscht bleibt gelöscht, auch wenn das
             Nachladen fehlschlägt – Tab/Ansicht ehrlich aus. */
          return loadDatingProfile().then(function (p) {
            /* 4149: Gelöscht nur ohne Dating-Profil im frischen Stand. */
            if (p && isTrue(p.profile_created) &&
                !nestedOptOut(p, 'profile_created')) {
              renderDating();
              toast('Dating-Profil konnte nicht gelöscht werden – es existiert noch. Bitte erneut versuchen.');
              return;
            }
            renderDating();
            toast('Dating-Profil gelöscht. Dating ist komplett aus.');
          }, function () {
            state.datingProfile = { profile_created: false,
              dating_visible: false, show_city: false,
              show_distance: false, has_location: false, photos: [] };
            syncDatingTab();
            renderDating();
            toast('Dating-Profil gelöscht. Dating ist komplett aus. Der aktuelle Stand konnte nur nicht neu geladen werden.');
          });
        });
      });
  });

  /* ================= Postfach: Match-Chats =================
     Ohne aktives Dating-Profil + Stadt wird /inbox gar nicht erst
     aufgerufen (ehrlich geschlossen statt Server-Fehler). */
  function syncInboxControls() {
    /* Suche/Filter nur, wenn Match-Chats wirklich offen sind –
       sonst wären es tote Eingaben über dem Schloss. */
    if (els.inboxSearch) els.inboxSearch.disabled = !state.inboxLoaded;
    if (els.inboxUnreadOnly) els.inboxUnreadOnly.disabled = !state.inboxLoaded;
    if (els.inboxSearchClear) {
      els.inboxSearchClear.disabled = !state.inboxLoaded;
      els.inboxSearchClear.hidden = !(els.inboxSearch && els.inboxSearch.value);
    }
  }
  /* Snapshot 55: Badge aus deduplizierter Liste, wenn die rohe
     Antwort Doppel/ich-selbst enthielt – sonst Server-Summe
     (kann Chats jenseits der 100er-Seite enthalten). */
  /* Snapshot 85 (3957): Letzter Absender auch ueber author/
     from_user/last_sender (Objekt oder ID) – nur dort geliefert,
     galt die Vorschau/Suche als bekannt und zeigte Dritt-Text
     im Match-Chat. Konflikt/kaputt ist unbekannt, gar keine
     Angabe bleibt der Altstand. */
  function inboxLastSenderKnown(c) {
    if (!c || typeof c !== 'object') return false;
    var obj = function (v) {
      return v && typeof v === 'object' && !Array.isArray(v) ? v : null;
    };
    var lastSender = obj(c.last_sender), sender = obj(c.sender),
      author = obj(c.author), fromUser = obj(c.from_user);
    var raw = [c.last_sender_id, c.sender_id, c.author_id,
      c.from_user_id,
      lastSender && lastSender.id, lastSender && lastSender.user_id,
      sender && sender.id, sender && sender.user_id,
      author && author.id, author && author.user_id,
      fromUser && fromUser.id, fromUser && fromUser.user_id];
    if (raw.every(function (v) { return v == null; })) return true;
    if (conflictingIds(raw)) return false;
    var senderId = null;
    raw.forEach(function (v) {
      if (senderId == null && v != null) senderId = validId(v);
    });
    if (senderId == null) return false;
    return !!((state.myId != null &&
        String(senderId) === String(state.myId)) ||
      (c.user && String(senderId) === String(c.user.id)));
  }
  function inboxConvIds(c) {
    /* Snapshot 67 (2157): Match-/Personen-ID normalisiert
       (match_id|id, user.id|user.user_id), kaputte IDs raus. */
    if (!c || typeof c !== 'object') return null;
    /* Snapshot 79 (3356): Widersprüchliche IDs sind Fake –
       sonst öffnete eine Zeile einen anderen Match/Person. */
    if (c.match_id != null && c.id != null &&
        String(validId(c.match_id)) !== String(validId(c.id))) return null;
    var matchId = validId(c.match_id != null ? c.match_id : c.id);
    var user = (c.user && typeof c.user === 'object') ? c.user : null;
    if (user && user.id != null && user.user_id != null &&
        String(validId(user.id)) !== String(validId(user.user_id))) return null;
    var userId = user ? validId(user.id != null ? user.id : user.user_id)
      : null;
    /* Snapshot 80 (3451/3452): Top-Level-Personen-ID muss zur
       user-Zeile passen; explizit Unberechtigte sind kein Match. */
    if (userId != null && (conflictingIds(
          [userId, c.user_id, c.other_user_id]) ||
        nestedIdConflict(user, userId) ||
        explicitlyIneligible(user) ||
        /* 3555: Explizit unberechtigt auch auf Zeilen-Ebene. */
        explicitlyIneligible(c) || ageOutOfRange(c))) return null;
    /* Snapshot 82 (3655): Explizites Nicht-Match (matched/
       mutual/is_match aus, unmatched_at gesetzt) oder Dating
       der Match-Person explizit aus (unsichtbar/pausiert/ohne
       Profil/Stadt aus, auch verschachtelt) ist kein offener
       Match-Chat – Zeile/Badge/Öffnen sonst trotz Match-Ende. */
    /* 3856: partner/other_user/match_user muss dieselbe Person
       sein und Dating aktiv haben – sonst oeffnet die Zeile
       einen Chat mit einer anderen/ausgeschalteten Person. */
    if (conflictingIds([userId, c.partner_id, c.match_user_id]) ||
        [c.partner, c.other_user, c.match_user].some(function (o) {
          return !!(o && typeof o === 'object' && !Array.isArray(o) &&
            (conflictingIds([userId, o.id, o.user_id]) ||
             nestedOptOut(o, 'dating_visible') ||
             nestedOptOut(o, 'profile_created') ||
             nestedOptOut(o, 'show_city') ||
             nestedOptOut(o, 'has_location') ||
             nestedFlagTrue(o, 'dating_suspended')));
        })) return null;
    if (['matched', 'mutual', 'is_match'].some(function (k) {
          return k in c && c[k] != null && !isTrue(c[k]);
        }) ||
        (c.unmatched_at != null && str(c.unmatched_at).trim() !== '' &&
         c.unmatched_at !== false && c.unmatched_at !== 0) ||
        nestedOptOut(user, 'dating_visible') ||
        nestedOptOut(user, 'profile_created') ||
        nestedOptOut(user, 'show_city') ||
        /* Snapshot 83 (3754): Standort aus, Pausiert auch tief
           verschachtelt, Zeilen-Ebene aus oder eine gelieferte
           Nicht-Stadt (Adresse/Koordinaten) ist ebenfalls kein
           offener Match-Chat – Dating nur mit Profil + Stadt. */
        nestedOptOut(user, 'has_location') ||
        nestedFlagTrue(user, 'dating_suspended') ||
        isTrue(c.dating_suspended) ||
        ['dating_visible', 'profile_created', 'show_city',
         'has_location'].some(function (k) {
          return k in c && c[k] != null && !isTrue(c[k]);
        }) ||
        [c.city, user && user.city,
         user && user.profile && user.profile.city,
         user && user.user && user.user.city].some(function (v) {
          return v != null && v !== '' && !safeCity(v);
        })) {
      return null;
    }
    return (matchId == null || userId == null)
      ? null : { matchId: matchId, userId: userId, user: user };
  }
  function inboxUnreadTotal(data) {
    var raw = Array.isArray(data && data.conversations)
      ? data.conversations : [];
    var seen = Object.create(null), seenUser = Object.create(null),
      sum = 0, filtered = false;
    /* Snapshot 70 (2460): Zwei Match-Zeilen derselben Person
       (Altbestand) sind ein Chat – neueste zählt, Ungelesene
       werden nicht doppelt in die Badge summiert. */
    raw.slice().sort(function (a, b) {
      var da = parseDate(a && (a.last_at || a.matched_at));
      var db = parseDate(b && (b.last_at || b.matched_at));
      return (db ? db.getTime() : 0) - (da ? da.getTime() : 0);
    }).forEach(function (c) {
      var ids = inboxConvIds(c);
      if (!ids || seen[String(ids.matchId)] || seenUser[String(ids.userId)] ||
          blockedIdSet()[String(ids.userId)] ||
          (isTestBot(ids.user) &&
           !datingTestMatchVisible(c, ids.user)) || /* 109/6345+133 */
          /* Snapshot 78 (3251): Geliefertes Alter nur 18–120. */
          (ids.user && ids.user.age != null &&
            strictAge(ids.user.age) == null) ||
          (state.myId != null && String(ids.userId) === String(state.myId))) {
        filtered = true; return;
      }
      seen[String(ids.matchId)] = true;
      seenUser[String(ids.userId)] = true;
      sum += count(c.unread) || 0;
    });
    var total = count(data && data.unread_total);
    return (!filtered && total != null) ? total : sum;
  }
  function loadInbox() {
    loadFriendThreads(); /* 4549: Freunde-Voice ohne Dating-Gate */
    var seq = ++state.inboxSeq;
    /* 99/5345: Echtes Postfach beim Aktualisieren behalten. */
    if (!state.inboxLoaded || !Array.isArray(state.inbox)) {
      state.inboxLoaded = false;
      /* 113/6744: Gesperrte Ansicht nicht je Auto-Tick durch
         Ladebox ersetzen (Fokus/Scroll-Abbruch). */
      if (!(els.inboxBody.dataset &&
          els.inboxBody.dataset.liveRendered === 'inboxLocked')) {
        invalidateLiveSig('inbox');
        els.inboxBody.replaceChildren(loadingBox('Postfach wird geladen …', loadInbox) /*139*/);
      }
    }
    syncInboxControls();
    /* Immer frisch pruefen: kein veralteter Profil-Stand (z. B. Dating
       auf anderem Geraet aktiviert/pausiert) darf das Postfach falsch
       sperren oder oeffnen. */
    return loadDatingProfile().then(function (p) {
      if (seq !== state.inboxSeq) return null;
      if (!datingActive(p)) {
        state.inbox = null; state.inboxLoaded = false;
        clearMatchBadge();
        renderInboxLocked(p);
        return null;
      }
      var matchReadSeqAtStart = state.matchReadSeq;
      return apiGetShared('/inbox',
        { timeoutMs: 6000, maxAttempt: 1 }).then(function (data) { /*135*/
        captureDatingTestAccess(data); /* 133 vor Filter */
        if (seq !== state.inboxSeq) return;
        if (!Array.isArray(data.conversations)) throw unexpectedError();
        /* Snapshot 47: doppelte Match-Zeilen nur einmal, Ungelesen
           nie negativ - Badge und Liste muessen stimmen. */
        var seenMatch = Object.create(null), seenInboxUser = Object.create(null); /* 2460 */
        state.inbox = data.conversations
          .map(function (c) {
            var ids = inboxConvIds(c); /* 2157 */
            if (!ids) return null;
            return Object.assign({}, c, { match_id: ids.matchId,
              user: Object.assign(
                mergeDatingTestFlags(c, ids.user),
                { id: ids.userId }) }); /* 133 */
          })
          .sort(function (a, b) { /* 2460: neueste Zeile je Person gewinnt */
            if (!a || !b) return a ? -1 : b ? 1 : 0;
            var da = parseDate(a.last_at || a.matched_at);
            var db = parseDate(b.last_at || b.matched_at);
            return (db ? db.getTime() : 0) - (da ? da.getTime() : 0);
          })
          .filter(function (c) {
            if (!c) return false;
            if (blockedIdSet()[String(c.user.id)]) return false;
            if (isTestBot(c.user) &&
                !datingTestMatchVisible(c, c.user)) return false; /* 108/6249+133 */
            if (c.user.age != null && strictAge(c.user.age) == null)
              return false; /* 3251: nur 18–120 im Postfach */
            if (state.myId != null && String(c.user.id) === String(state.myId)) return false;
            if (seenMatch[String(c.match_id)] ||
                seenInboxUser[String(c.user.id)]) return false; /* 2460 */
            seenMatch[String(c.match_id)] = true;
            seenInboxUser[String(c.user.id)] = true;
            c.unread = count(c.unread) || 0;
            /* Snapshot 62: Wurde dieser Chat während des Ladens
               gelesen, ist seine Ungelesen-Zahl hier veraltet. */
            if ((state.matchReadDone[String(c.match_id)] || 0) >
                matchReadSeqAtStart) c.unread = 0;
            return true;
          }).sort(function (a, b) {
            var da = parseDate(a.last_at || a.matched_at);
            var db = parseDate(b.last_at || b.matched_at);
            return (db ? db.getTime() : 0) - (da ? da.getTime() : 0);
          });
        state.inboxLoaded = true;
        /* Bei Lesestand-Race aus der bereinigten sichtbaren Liste
           zählen (Mindestzahl, '+' bei Kappung), nicht aus der
           veralteten Server-Summe. */
        state.inboxUnread = matchReadSeqAtStart !== state.matchReadSeq
          ? state.inbox.reduce(function (sum, c) {
              return sum + (count(c.unread) || 0);
            }, 0)
          : inboxUnreadTotal(data);
        /* Server summiert nur die 100 neuesten Chats. Kappung an
           Rohzeilen messen: Dedupe/Block-Filter verkleinern die
           sichtbare Liste, ältere Chats fehlen trotzdem. */
        state.inboxRawCapped = typeof data.truncated === 'boolean'
          ? data.truncated
          : (Array.isArray(data.conversations) ? data.conversations.length : 0) >= 100;
        /*153/11932 Server-Aggregat ist exakt ueber alle
          Matches: kein falsches '+' an der Badge, wenn
          keine Zeile herausgefiltert wurde. */
        state.inboxBadgePlus = state.inboxRawCapped &&
          !(data.unread_total_exact === true &&
            Array.isArray(data.conversations) &&
            data.conversations.length === state.inbox.length &&
            matchReadSeqAtStart === state.matchReadSeq);
        state.inboxBadgeUnknown = false;
        updateInboxBadge();
          if (state.tab === 'rooms') renderRooms(); /* 114/6847 */
        renderInbox();
        if (state.tab === 'rooms') renderRooms(); /* 114/6847 */
      });
    }).catch(function (e) {
      if (seq !== state.inboxSeq) return;
      /* 99/5345: Letzten echten Stand behalten (Gate unten aus). */
      if (!(e.code && e.code.indexOf('dating_') === 0) &&
          state.inboxLoaded && Array.isArray(state.inbox)) {
        state.inboxBadgeUnknown = true;
        updateInboxBadge();
        renderInbox();
        /* 113/6747: Auto-Live wiederholt Fehler-Toast/-Kasten
           nicht alle paar Sekunden; Badge ehrlich unbekannt,
           letzter Stand bleibt, manuelles Laden zeigt Fehler. */
        if (state.autoLiveQuiet) return;
        /* 105/5944: Fehler + Retry sichtbar ueber dem letzten
           Stand, nicht nur ein weggehender Toast. */
        els.inboxBody.prepend(errorBox(
          'Aktualisieren hat nicht geklappt: ' + e.message +
          ' Angezeigt wird der letzte bekannte Stand.', loadInbox));
        toast('Aktualisieren hat nicht geklappt: ' + e.message +
          ' Angezeigt wird der letzte bekannte Stand.');
        return;
      }
      state.inboxLoaded = false;
      syncInboxControls();
      if (e.code && e.code.indexOf('dating_') === 0) {
        clearMatchBadge();
        state.datingProfile = undefined;
        loadDatingProfile().then(function (p) { /*140/9417*/
          if (seq !== state.inboxSeq) return;
          renderInboxLocked(p, e.message);
          if (!(els.inboxBody.dataset &&
              els.inboxBody.dataset.liveError === e.message)) {
            invalidateLiveSig('inbox');
            els.inboxBody.replaceChildren(errorBox(e.message, loadInbox));
            if (els.inboxBody.dataset)
              els.inboxBody.dataset.liveError = e.message;
          }
        }).catch(function (e2) { /*140/9417 kein Endlos-Spinner*/
          if (seq !== state.inboxSeq) return;
          invalidateLiveSig('inbox');
          els.inboxBody.replaceChildren(errorBox(
            (e2 && e2.message) || e.message, loadInbox));
        });
        return;
      }
      state.inboxBadgeUnknown = true; /* Badge nicht falsch exakt stehen lassen */
      updateInboxBadge();
      if (!(els.inboxBody.dataset &&
          els.inboxBody.dataset.liveError === e.message)) {
        invalidateLiveSig('inbox');
        els.inboxBody.replaceChildren(errorBox(e.message, loadInbox));
        if (els.inboxBody.dataset)
          els.inboxBody.dataset.liveError = e.message;
      }
    });
  }
  /* 112/6641: Eine Match-Zeile wie in der Chatliste - gleich
     fuer Postfach und Dating-Matches (Avatar, Name, Voice-
     Vorschau, Zeit, Ungelesen-Zaehler nie '?'). Keine Stadt/
     Distanz/Koordinaten in der Liste (nur Swipe). */
  function matchChatRow(conv, origin) {
    var unread = count(conv.unread) || 0;
    var row = el('button', 'flvc-inbox-row flvc-wa-row'); /* 117/7148 */
    row.type = 'button';
    row.appendChild(avatar(conv.user));
    var main = el('div', 'flvc-inbox-main');
    main.appendChild(el('div', 'flvc-inbox-name', nameOf(conv.user) +
      (conv.user && isTrue(conv.user.premium) ? ' ⭐' : '')));
    var preview;
    var lastSenderId = validId(conv.last_sender_id != null
      ? conv.last_sender_id : conv.sender_id != null ? conv.sender_id
      : conv.author_id != null ? conv.author_id : conv.from_user_id);
    var lastSenderKnown = inboxLastSenderKnown(conv);
    if ((conv.last_kind === 'voice' || conv.last_voice) && lastSenderKnown) {
      preview = (lastSenderId != null && state.myId != null &&
        String(lastSenderId) === String(state.myId) ? 'Du: ' : '') +
        '🎙️ Sprachnachricht';
    } else if (str(conv.preview_text).trim()) {
      preview = cleanDisplayText(conv.preview_text, 90);
    } else if (str(conv.last_body).trim() && lastSenderKnown) {
      preview = (lastSenderId != null && state.myId != null &&
        String(lastSenderId) === String(state.myId) ? 'Du: ' : '') +
        cleanDisplayText(conv.last_body, 90);
    } else if (conv.last_kind === 'voice' || conv.last_voice) {
      preview = '🎙️ Sprachnachricht';
    } else if (str(conv.last_body).trim()) {
      preview = 'Nachricht';
    } else {
      preview = '💘 Neues Match';
    }
    var matchDraft = draftPreview('match', conv.match_id);
    main.appendChild(el('div', 'flvc-inbox-preview' +
      (matchDraft ? ' draft' : '') + (unread ? ' unread' : ''),
      matchDraft || preview)); /* 133 */
    row.appendChild(main);
    var side = el('div', 'flvc-inbox-side');
    /* 116/7041: Zeit wie Gruppen/Einzel (Uhrzeit/Gestern/
       Wochentag/Datum), ungelesen gruen - nicht relativ. */
    var matchPref153 = chatPref153(
      chatPrefKey153('match', conv.match_id));
    side.appendChild(el('div',
      'flvc-wa-time' + (unread ? ' unread' : ''),
      waTime(conv.last_at || conv.matched_at)));
    prefSide153(side, matchPref153, unread); /*153, 6649 nie '?'*/
    row.appendChild(side);
    row.setAttribute('aria-label', 'Chat mit ' + nameOf(conv.user) +
      (unread ? ', ' + unread + ' ungelesen' : '') +
      prefAria153(matchPref153) + /*153*/
      (matchDraft ? ', Entwurf vorhanden' : '')); /* 132 */
    row.addEventListener('click', function () {
      state.matchReturnTab = origin === 'dating' ? 'dating'
        : origin === 'rooms' ? 'rooms' : 'inbox'; /* 114/6841 */
      openMatch(conv);
    });
    /*153: ⋯-Menue nur in der Chatliste, Dating/Postfach
      bleiben schlank (Icons zeigen den Stand trotzdem). */
    return origin === 'rooms' ? wrapRowMenu153(row, {
      key: chatPrefKey153('match', conv.match_id),
      name: nameOf(conv.user), reportKind: 'match',
      userId: conv.user.id }) : row;
  }
  /* 112/6641: Dating-Match-Liste laedt ueber denselben echten
     Postfach-Stand (Bots/Blockierte/Duplikate schon ehrlich
     gefiltert, Badge stimmt) und rendert nur die Zeilen hier.
     Fehler = ehrlich mit Retry statt leerer Fake-Liste. */
  /*155/13132: Archiv gilt auch hier (vorher nur Chats-
    Liste, Match stand trotz 📦 weiter im Dating/Postfach).
    Hinweis statt stillem Verschwinden. */
  function appendDatingMatches155(box) {
    if (state.inboxRawCapped)
      box.appendChild(el('p', 'flvc-note',
        'Nur 100 neueste Match-Chats.'));
    var archivedHidden155 = 0;
    (state.inbox || []).forEach(function (conv) {
      if (prefArchived155('match', conv.match_id)) {
        archivedHidden155++; return;
      }
      box.appendChild(matchChatRow(conv, 'dating'));
    });
    if (archivedHidden155)
      box.appendChild(el('p', 'flvc-note',
        '📦 ' + archivedHidden155 + (archivedHidden155 === 1
          ? ' Match-Chat archiviert' : ' Match-Chats archiviert') +
        ' – in Chats → Archiv.'));
    return archivedHidden155;
  }
  function loadDatingMatches(box) {
    var seq = ++state.datingMatchesSeq;
    if (!datingActive(state.datingProfile)) {
      renderDating(); return Promise.resolve();
    }
    /* 137/9123: bekannte Matches sofort zeigen, frisch
       dahinter laden - kein Spinner ueber echtem Stand. */
    if (state.inboxLoaded && Array.isArray(state.inbox) &&
        state.inbox.length && box.isConnected) {
      var cacheSig137 = liveSigOf([liveMinute(), state.inbox,
        state.inboxRawCapped, state.canSeeDatingTestProfiles,
        loadChatPrefs153(), /*155/13132 Archiv-Sig*/
        state.textDrafts]);
      if (!liveRenderSkip('datingMatches', box, cacheSig137)) {
        box.replaceChildren();
        appendDatingMatches155(box); /*155*/
        liveRenderDone('datingMatches', box, cacheSig137);
      }
    }
    /*141/9522: Bekannt leer sofort zeigen statt Spinner,
       frischer Stand laedt dahinter (Erfolg ersetzt). */
    if (state.inboxLoaded && Array.isArray(state.inbox) &&
        state.inbox.length === 0 && box.isConnected) {
      box.replaceChildren();
      if (state.inboxRawCapped)
        box.appendChild(el('p', 'flvc-note',
          'Nur 100 neueste Match-Chats.'));
      box.appendChild(emptyBox('💬',
        state.inboxRawCapped
          ? 'Hier gerade kein Match sichtbar. Ältere können dahinter stehen.'
          : 'Noch keine Matches. Chat erst nach gegenseitigem Like.',
        '💘 Entdecken', function () {
          state.datingMode = 'discover'; renderDating(); loadDatingCards();
        }));
    }
    /*140/9417 harte UI-Deadline: Profil+Inbox je 2x6s
      wirkten endlos. Nach 9s ohne echten Stand Fehler+
      Retry statt Spinner; Cache-Liste bleibt stehen,
      spaeter Erfolg darf den Fehler noch ersetzen. */
    var deadline140=setTimeout(function(){
      if(seq!==state.datingMatchesSeq||!box.isConnected||
         state.datingMode!=='matches')return;
      if(state.inboxLoaded&&Array.isArray(state.inbox))
        return; /*141 bekannter Stand (auch leer) bleibt*/
      invalidateLiveSig('datingMatches');
      box.replaceChildren(errorBox(
        'Deine Matches laden zu lange. Bitte versuche es erneut.',
        function(){renderDating();}));
    },9000);
    return loadInbox().then(function () {
      clearTimeout(deadline140); /*140*/
      if (seq !== state.datingMatchesSeq || !box.isConnected ||
          state.datingMode !== 'matches') return;
      if (!datingActive(state.datingProfile)) { renderDating(); return; }
      if (!state.inboxLoaded || !Array.isArray(state.inbox)) {
        /* 113/6746: Auto-Live-Fehler ersetzt echte Match-Liste
           nicht durch Fehlerkasten (letzter Stand bleibt). */
        if (state.autoLiveQuiet && box.dataset &&
            box.dataset.liveRendered === 'datingMatches') return;
        var errSig = liveSigOf(['error']);
        if (liveRenderSkip('datingMatches', box, errSig)) return;
        box.replaceChildren();
        box.appendChild(errorBox(
          'Deine Matches konnten gerade nicht geladen werden. Bitte versuche es erneut.',
          function () { renderDating(); }));
        liveRenderDone('datingMatches', box, errSig);
        return;
      }
      if (!state.inbox.length) {
        var emptySig = liveSigOf(['empty', state.inboxRawCapped]);
        if (liveRenderSkip('datingMatches', box, emptySig)) return;
        box.replaceChildren();
        box.appendChild(emptyBox('💬', /*142 Kappung ehrlich wie Cache-Zweig*/
          state.inboxRawCapped
            ? 'Hier gerade kein Match sichtbar. Ältere können dahinter stehen.'
            : 'Noch keine Matches. Chat erst nach gegenseitigem Like.',
          '💘 Entdecken', function () {
            state.datingMode = 'discover'; renderDating(); loadDatingCards();
          }));
        liveRenderDone('datingMatches', box, emptySig);
        return;
      }
      /* 113/6746: unveraenderte Match-Liste nicht neu bauen. */
      var sig = liveSigOf([liveMinute(), state.inbox,
        state.inboxRawCapped, state.canSeeDatingTestProfiles,
        loadChatPrefs153(), /*155/13132 Archiv-Sig*/
        state.textDrafts]); /* 130/8407+133 */
      if (liveRenderSkip('datingMatches', box, sig)) return;
      preserveListUi(els.datingView, function () {
        box.replaceChildren();
        appendDatingMatches155(box); /*155*/
      });
      liveRenderDone('datingMatches', box, sig);
    }).catch(function (e) {
      clearTimeout(deadline140); /*140*/
      if (seq !== state.datingMatchesSeq || !box.isConnected) return;
      if (state.autoLiveQuiet && box.dataset &&
          box.dataset.liveRendered === 'datingMatches') return;
      invalidateLiveSig('datingMatches');
      box.replaceChildren(errorBox(e && e.message, function () { renderDating(); }));
    });
  }
  function renderInboxLocked(p, gateMessage) {
    /* 113/6744: unveraenderte gesperrte Ansicht (inkl.
       Freunde-Chats darunter) nicht je Auto-Tick neu bauen. */
    var sig = liveSigOf([liveMinute(),
      !!(p && isTrue(p.profile_created)), datingActive(p),
      !!(p && isTrue(p.dating_suspended)), gateMessage || '',
      state.friendThreads, state.friendThreadsError,
      state.friendBadgePlus, blockedIdSet(),
      /* 133/8715: Suche/Ungelesen/Entwurf wirken auch im
         gesperrten Postfach (Sig-Skip frass sie). */
      els.inboxSearch ? els.inboxSearch.value : '',
      !!(els.inboxUnreadOnly && els.inboxUnreadOnly.checked),
      loadChatPrefs153(), /*155/13132*/
      state.textDrafts]);
    if (liveRenderSkip('inboxLocked', els.inboxBody, sig)) {
      syncInboxControls(); return;
    }
    invalidateLiveSig('inbox');
    preserveListUi(els.inboxView, function () {
      renderInboxLockedNow(p, gateMessage);
    });
    liveRenderDone('inboxLocked', els.inboxBody, sig);
  }
  function renderInboxLockedNow(p, gateMessage) {
    syncInboxControls();
    var body = els.inboxBody;
    body.replaceChildren();
    var card = el('div', 'flvc-card');
    card.appendChild(el('h2', null, '🔒 Noch keine Match-Chats'));
    card.appendChild(el('p', null, gateMessage
      ? safeUserMessage(gateMessage) /* 133 kurz */
      : !(p && isTrue(p.profile_created))
        ? 'Kein Dating-Profil. Match-Chats erst nach Profil + Match.'
        : 'Dating nicht aktiv. Match-Chats geschlossen.'));
    if (p && isTrue(p.profile_created) && !ageOutOfRange(p) &&
        !explicitlyIneligible(p)) { /* 3352/3651/3652 */
      var go = el('button', 'flvc-btn primary', '💘 Zum Dating');
      go.type = 'button';
      go.addEventListener('click', function () { showTab('dating'); });
      card.appendChild(go);
    }
    body.appendChild(card);
    renderFriendThreads(body);
  }
  function renderInbox() {
    var sig = liveSigOf([liveMinute(), state.inboxLoaded, state.inbox,
      state.inboxRawCapped, state.friendThreads,
      state.friendThreadsError, state.friendBadgePlus,
      els.inboxSearch ? els.inboxSearch.value : '',
      !!(els.inboxUnreadOnly && els.inboxUnreadOnly.checked),
      datingActive(state.datingProfile),
      !!(state.datingProfile &&
        isTrue(state.datingProfile.profile_created)),
      blockedIdSet(), state.canSeeDatingTestProfiles,
      loadChatPrefs153(), /*155/13132*/
      state.textDrafts]); /* 130/8407+133 */
    if (liveRenderSkip('inbox', els.inboxBody, sig)) {
      syncInboxControls(); return;
    }
    preserveListUi(els.inboxView, renderInboxNow);
    if (!(els.inboxBody.dataset &&
        els.inboxBody.dataset.liveRendered === 'inboxLocked'))
      liveRenderDone('inbox', els.inboxBody, sig);
  }
  function renderInboxNow() {
    if (!state.inboxLoaded && state.datingProfile !== undefined &&
        !datingActive(state.datingProfile)) {
      renderInboxLocked(state.datingProfile); /* 113/6744 */
      return;
    }
    syncInboxControls();
    var body = els.inboxBody;
    body.replaceChildren();
    if (!state.inboxLoaded) {
      body.appendChild(loadingBox('Postfach wird geladen …', loadInbox) /*139*/);
      return;
    }
    renderFriendThreads(body);
    var q = foldSearchText(normalizeSearchQuery(
      els.inboxSearch.value)); /* 120/7402 */
    var unreadOnly = els.inboxUnreadOnly.checked;
    var archivedHiddenInbox155 = 0;
    var list = (state.inbox || []).filter(function (c) {
      var unread = count(c.unread) || 0;
      var prefInbox155 = chatPref153(
        chatPrefKey153('match', c.match_id));
      /*155/13132: archiviert nur bei Suche sichtbar
        (wie Chats-Liste), 13137: Markiert zaehlt im
        Ungelesen-Filter wie dort. */
      if (!q && prefFlags153(prefInbox155).archived) {
        archivedHiddenInbox155++; return false;
      }
      if (unreadOnly && unread === 0 && !prefInbox155.u)
        return false;
      if (!q) return true;
      /* 4449: Suche nur Name/@Name – Alt-Text ist nur Verlauf
         im Chat, keine durchsuchbare Nachricht mehr. */
      return foldQueryMatch([nameOf(c.user),
        usernameLabel(c.user && c.user.username),
        draftPreview('match', c.match_id)], q); /* 133 eigener Entwurf */
    });
    /* Snapshot 62: Kappung auch bei leerer/gefilterter Liste sagen.
       War die rohe Seite voll (100) und alles davon blockiert/
       doppelt, ist „Noch keine Matches“ falsch – ältere echte
       Matches können dahinter stehen. */
    if (state.inboxRawCapped) {
      body.appendChild(el('p', 'flvc-note',
        'Nur 100 neueste Match-Chats.' /* 133 */));
    }
    if (!(state.inbox || []).length) {
      body.appendChild(emptyBox('📬',
        state.inboxRawCapped
          ? 'Hier gerade kein Match sichtbar. Ältere können dahinter stehen.'
          : 'Noch keine Matches. Chat erst nach gegenseitigem Like.', /* 133 */
        /* 107/6149: Dating-Knopf nur mit eigenem Profil. */
        state.datingProfile &&
          isTrue(state.datingProfile.profile_created) &&
          !ageOutOfRange(state.datingProfile) &&
          !explicitlyIneligible(state.datingProfile)
          ? '💘 Zum Dating' : null,
        function () { showTab('dating'); }));
      return;
    }
    if (!list.length) {
      body.appendChild(emptyBox(
        archivedHiddenInbox155 && !q && !unreadOnly ? '📦' : '🔎',
        archivedHiddenInbox155 && !q && !unreadOnly
          ? 'Alle Match-Chats archiviert – in Chats → Archiv.'
          : unreadOnly ? 'Keine ungelesenen Chats in den geladenen Match-Chats.'
          : 'Kein geladener Chat passt zu deiner Suche.'));
      return;
    }
    list.forEach(function (conv) {
      body.appendChild(matchChatRow(conv, 'inbox')); /* 112/6641 */
    });
    if (archivedHiddenInbox155 && !q)
      body.appendChild(el('p', 'flvc-note',
        '📦 ' + archivedHiddenInbox155 +
        (archivedHiddenInbox155 === 1
          ? ' Match-Chat archiviert' : ' Match-Chats archiviert') +
        ' – in Chats → Archiv.')); /*155/13132*/
  }
  if (els.inboxSearch) els.inboxSearch.addEventListener('search', function () {
    els.inboxSearch.dispatchEvent(new Event('input')); }); /*153/KI8 11972*/
  if (els.inboxSearch) els.inboxSearch.addEventListener('input', function () {
    syncInboxControls(); renderInbox();
  });
  /* Snapshot 65 (1958): Suche im Postfach wie überall löschbar. */
  if (els.inboxSearchClear) {
    els.inboxSearchClear.addEventListener('click', function () {
      els.inboxSearch.value = '';
      syncInboxControls(); renderInbox(); els.inboxSearch.focus();
    });
  }
  if (els.inboxUnreadOnly) els.inboxUnreadOnly.addEventListener('change', renderInbox);

  /* ================= Postfach: Aktivitäten ================= */
  var ACTIVITY_FILTERS = [
    ['all', 'Alle'], ['follow', '👥 Folgen'], ['like', '❤️ Likes'],
    ['comment', '🎙️ Kommentare'], ['gift', '🎁 Geschenke'],
    ['repost', '🔁 Empfehlungen']
  ];
  var ACTIVITY_ICONS = {
    follow: '👥', follow_request: '✉️', like: '❤️', comment: '🎙️',
    comment_voice: '🎙️',
    gift: '🎁', repost: '🔁'
  };
  function renderActivityFilters() {
    /* 113/6745: Filter-Chips nicht bei jedem Auto-Live ersetzen
       (Fokus auf dem Chip bliebe sonst weg). */
    var sig = liveSigOf([state.activityFilter]);
    if (liveRenderSkip('activityFilters', els.activityFilters, sig))
      return;
    renderActivityFiltersNow();
    liveRenderDone('activityFilters', els.activityFilters, sig);
  }
  function renderActivityFiltersNow() {
    els.activityFilters.replaceChildren();
    ACTIVITY_FILTERS.forEach(function (f) {
      var b = el('button', 'flvc-filter' +
        (state.activityFilter === f[0] ? ' on' : ''), f[1]);
      b.type = 'button';
      b.setAttribute('aria-pressed', state.activityFilter === f[0] ? 'true' : 'false');
      b.addEventListener('click', function () {
        state.activityFilter = f[0]; loadActivity();
      });
      els.activityFilters.appendChild(b);
    });
  }
  /* Ungelesene Aktivitäten ohne blockierte Personen. Der Server
     liefert Blockierte mit und zählt sie in unread – auch hinter
     der 100er-Kappung, wo sie hier unsichtbar sind. Nur sichtbare
     abzuziehen ließe unsichtbare Blockierte in der Badge (und '+'
     wäre dann keine ehrliche Mindestzahl mehr). Snapshot 62:
     Mit Blockierten zählt deshalb nur die sichtbare ungelesene
     Mindestzahl; Unsichtbares meldet das '+' in updateActivityBadge. */
  /* Snapshot 79 (3359): Aktivitäts-Akteur nur mit echter,
     widerspruchsfreier ID; Konflikt = kein echter Eintrag. */
  function activityActorId(it) {
    if (!it || typeof it !== 'object') return null;
    /* Snapshot 80 (3451): Auch verschachtelter Akteur (actor/user)
       muss dieselbe Person sein, sonst kein echter Eintrag. */
    var actor = (it.actor && typeof it.actor === 'object') ? it.actor : null;
    var user = (it.user && typeof it.user === 'object') ? it.user : null;
    /* 3952: author/from_user/sender sind derselbe Akteur – nur
       dort geliefert, umging eine blockierte/eigene Person den
       Aktivitaets-Filter und zaehlte in der Ungelesen-Badge. */
    var author = (it.author && typeof it.author === 'object' &&
      !Array.isArray(it.author)) ? it.author : null;
    var fromUser = (it.from_user && typeof it.from_user === 'object' &&
      !Array.isArray(it.from_user)) ? it.from_user : null;
    var sender = (it.sender && typeof it.sender === 'object' &&
      !Array.isArray(it.sender)) ? it.sender : null;
    if (conflictingIds([it.user_id, it.actor_id, it.author_id,
        it.from_user_id, it.sender_id,
        actor && actor.id, actor && actor.user_id,
        user && user.id, user && user.user_id,
        author && author.id, author && author.user_id,
        fromUser && fromUser.id, fromUser && fromUser.user_id,
        sender && sender.id, sender && sender.user_id])) return -1;
    var aid = it.user_id != null ? it.user_id
      : it.actor_id != null ? it.actor_id
      : it.author_id != null ? it.author_id
      : it.from_user_id != null ? it.from_user_id : it.sender_id;
    if (aid == null && actor) aid = actor.id != null ? actor.id : actor.user_id;
    if (aid == null && user) aid = user.id != null ? user.id : user.user_id;
    if (aid == null && author) aid = author.id != null ? author.id : author.user_id;
    if (aid == null && fromUser) aid = fromUser.id != null ? fromUser.id : fromUser.user_id;
    if (aid == null && sender) aid = sender.id != null ? sender.id : sender.user_id;
    return aid == null ? null : validId(aid);
  }
  /* Snapshot 81 (3553): Explizit unberechtigter Akteur (auch
     verschachtelt, 3552), geliefertes Alter ausserhalb 18–120
     oder ich selbst ist keine echte Aktivität – Liste und
     Ungelesen-Badge müssen das gleich sehen. */
  function activityActorIneligible(it) {
    if (!it || typeof it !== 'object') return true;
    if (explicitlyIneligible(it)) return true;
    if (ageOutOfRange(it)) return true; /* 3651 rekursiv */
    var aid = activityActorId(it);
    return !!(aid != null && aid !== -1 && state.myId != null &&
      String(aid) === String(state.myId));
  }
  function activityUnreadExcludingBlocked(data) {
    var unread = count(data && data.unread) || 0;
    var blocked = blockedIdSet();
    var items = Array.isArray(data && data.activity) ? data.activity : [];
    /* 3553: Auch ohne Blockierte darf ein sichtbar unberechtigter
       Akteur nicht in der Badge stehen (sichtbare Mindestzahl). */
    if (!Object.keys(blocked).length &&
        !items.some(activityActorIneligible)) return unread;
    var readAt = parseDate(data && data.read_at);
    var visibleUnread = 0;
    items.forEach(function (it) {
      var aid = activityActorId(it);
      if (aid === -1 || activityActorIneligible(it)) return;
      if (aid != null && blocked[String(aid)]) return;
      var created = parseDate(it && it.created_at);
      if (!readAt || (created && created.getTime() > readAt.getTime()))
        visibleUnread++;
    });
    return Math.min(unread, visibleUnread);
  }
  /* Gibt es ungelesene Aktivitäten hinter der gelieferten Seite,
     die hier nicht sichtbar sind (Server-Zahl größer als alle
     sichtbaren Ungelesenen inkl. blockierter)? */
  function activityHasUnseenUnread(data) {
    var unread = count(data && data.unread) || 0;
    var readAt = parseDate(data && data.read_at);
    var visibleUnread = 0;
    (Array.isArray(data && data.activity) ? data.activity : [])
      .forEach(function (it) {
        /* 3553: Unberechtigte/Konflikt-Akteure sind nicht sichtbar
           ungelesen und duerfen Ungesehenes nicht verdecken. */
        if (activityActorId(it) === -1 ||
            activityActorIneligible(it)) return;
        var created = parseDate(it && it.created_at);
        if (!readAt || (created && created.getTime() > readAt.getTime()))
          visibleUnread++;
      });
    return unread > visibleUnread;
  }
  /* Snapshot 57: Badge-Zähler nur aus der ungefilterten Antwort.
     In einer gefilterten Ansicht (z. B. nur Likes) fehlen die
     blockierten Einträge anderer Typen in der Liste, ihr Abzug
     wäre zu klein und die Badge zählte Blockierte weiter mit. */
  function updateActivityBadge(data, canClearPlus) {
    state.activityUnread = activityUnreadExcludingBlocked(data);
    /* Snapshot 60: Sichtbarer „Alle als gelesen“-Zähler ist
       derselbe Stand wie die Badge, nicht ein alter Listenstand. */
    if (state.activity) state.activity.unread = state.activityUnread;
    if (activityCapped(data && data.activity) ||
        activityHasUnseenUnread(data)) {
      state.activityBadgePlus = true;
    } else if (canClearPlus) {
      state.activityBadgePlus = false;
    }
    state.activityBadgeUnknown = false;
    updateInboxBadge();
    return state.activityUnread;
  }
  function loadActivity() {
    var seq = ++state.activitySeq;
    var filterAtStart = state.activityFilter;
    renderActivityFilters();
    /* 99/5345: Echte Liste gleichen Filters behalten. */
    if (!(state.activity && state.activity.filter === filterAtStart)) {
      invalidateLiveSig('activity'); /* 113/6744 */
      els.activityBody.replaceChildren(loadingBox('Aktivitäten werden geladen …', loadActivity) /*139*/);
    }
    return apiGetShared('/me/activity?type=' + encodeURIComponent(state.activityFilter), { timeoutMs: 8000, maxAttempt: 1 }) /*139*/
      .then(function (data) {
        if (seq !== state.activitySeq) return;
        if (!Array.isArray(data.activity)) throw unexpectedError();
        var seenAct = Object.create(null);
        state.activity = {
          filter: filterAtStart, /* 99/5345 */
          items: data.activity
            .filter(function (it) {
              /* 4442: Voice-Kommentar darf ohne Textfeld-Text
                 ankommen; sonst nur echte Eintraege mit Text. */
              if (!it || (!str(it.text).trim() &&
                  it.type !== 'comment_voice')) return false;
              var actUid = activityActorId(it); /* 3359 */
              if (actUid === -1 || activityActorIneligible(it)) {
                return false; /* 3553 */
              }
              /* 3553: Gefilterte Ansicht zeigt nur ihren Typ
                 (Folgen enthält Follow-Anfragen wie der Server). */
              if (filterAtStart !== 'all' && it.type !== filterAtStart &&
                  !(filterAtStart === 'follow' &&
                    it.type === 'follow_request') &&
                  !(filterAtStart === 'comment' &&
                    it.type === 'comment_voice')) return false;
              if (actUid != null && blockedIdSet()[String(actUid)]) return false;
              /* Snapshot 58: Nur echte IDs deduplizieren. Der Server
                 liefert keine IDs – zwei Likes/Geschenke derselben
                 Person in derselben Sekunde sehen identisch aus, sind
                 aber zwei echte Ereignisse und dürfen nicht zu einem
                 versteckt werden. */
              if (it.id == null || validId(it.id) == null) return true;
              var key = 'id:' + validId(it.id);
              if (seenAct[key]) return false;
              seenAct[key] = true; return true;
            }),
          unread: filterAtStart === 'all'
            ? activityUnreadExcludingBlocked(data)
            : (count(state.activityUnread) || 0),
          readAt: data.read_at || null
        };
        state.activity.items.sort(function (a, b) {
          var da = parseDate(a.created_at), db = parseDate(b.created_at);
          return (db ? db.getTime() : 0) - (da ? da.getTime() : 0);
        });
        if (filterAtStart === 'all') {
          state.activity.unread = updateActivityBadge(data, true);
          renderActivity();
        } else {
          /* Liste ist gefiltert, Zähler kommt ungefiltert nach. */
          if (activityCapped(state.activity.items)) {
            state.activityBadgePlus = true;
          }
          renderActivity();
          apiGetShared('/me/activity?type=all', { timeoutMs: 8000, maxAttempt: 1 }) /*139*/.then(function (allData) {
            if (seq !== state.activitySeq) return;
            state.activity.unread = updateActivityBadge(allData, false);
            renderActivity();
          }).catch(function () {
            if (seq !== state.activitySeq) return;
            state.activityBadgeUnknown = true;
            updateInboxBadge();
          });
        }
      }).catch(function (e) {
        if (seq !== state.activitySeq) return;
        state.activityBadgeUnknown = true;
        updateInboxBadge();
        if (state.activity && state.activity.filter === filterAtStart &&
            state.activity.items.length) {
          renderActivity();
          if (state.autoLiveQuiet) return; /* 113/6747 */
          /* 105/5944: Retry sichtbar, alter Stand bleibt. */
          els.activityBody.prepend(errorBox(
            'Aktualisieren hat nicht geklappt: ' + e.message +
            ' Angezeigt wird der letzte bekannte Stand.', loadActivity));
          toast('Aktualisieren hat nicht geklappt: ' + e.message +
            ' Angezeigt wird der letzte bekannte Stand.');
          return;
        }
        if (!(els.activityBody.dataset &&
            els.activityBody.dataset.liveError === e.message)) {
          invalidateLiveSig('activity');
          els.activityBody.replaceChildren(errorBox(e.message, loadActivity));
          if (els.activityBody.dataset)
            els.activityBody.dataset.liveError = e.message;
        }
      });
  }
  function renderActivity() {
    var sig = liveSigOf([liveMinute(), state.activity,
      state.activityFilter, state.activityBadgePlus, blockedIdSet()]);
    if (liveRenderSkip('activity', els.activityBody, sig)) {
      renderActivityFilters(); return;
    }
    preserveListUi(els.inboxView, renderActivityNow);
    liveRenderDone('activity', els.activityBody, sig);
  }
  function renderActivityNow() {
    renderActivityFilters();
    var body = els.activityBody;
    body.replaceChildren();
    if (!state.activity) return;
    /* Snapshot 62: Auch bei sichtbaren 0 Ungelesenen kann hinter
       der Kappung ('+') noch Ungelesenes stehen – der Knopf muss
       dann trotzdem da sein, sonst bleibt die '0+'-Badge für
       immer stehen, ohne dass man sie je löschen kann. */
    if (state.activity.unread > 0 || state.activityBadgePlus) {
      var mark = el('button', 'flvc-btn ghost sm',
        state.activity.unread > 0
          ? '✓ Alle als gelesen markieren (' +
            (state.activityBadgePlus ? 'mindestens ' : '') +
            state.activity.unread + ' neu)'
          : '✓ Alle als gelesen markieren (ältere können neu sein)');
      mark.type = 'button';
      mark.style.marginTop = '10px';
      mark.addEventListener('click', function () {
        withBusy('activity-read', mark, '…', function () {
          return api('/me/activity/read', { method: 'POST', body: {} })
            .then(function (data) {
              /* 4949: Gelieferter Ungelesen-Stand muss 0 sein –
                 sonst keine falsche 0-Badge als Erfolg. */
              if (data && data.unread != null && count(data.unread) !== 0)
                throw actionMismatchError();
              /* Server hat bestaetigt: Badge sofort ehrlich auf 0,
                 auch wenn das Neuladen danach fehlschlaegt. */
              state.activityUnread = 0; state.activityBadgePlus = false;
              /* Snapshot 61: Sichtbarer Zähler + Neu-Markierung
                 sofort auf demselben Stand wie die Badge, nicht
                 erst nach erfolgreichem Neuladen. */
              if (state.activity) {
                state.activity.unread = 0;
                state.activity.readAt = new Date().toISOString();
                renderActivity();
              }
              updateInboxBadge();
              toast('Aktivitäten als gelesen markiert.'); loadActivity();
            });
        }).catch(function (e) { toast(e.message); });
      });
      body.appendChild(mark);
    }
    if (!state.activity.items.length) {
      body.appendChild(emptyBox('🔔',
        state.activityFilter === 'all'
          ? 'Noch keine Aktivitäten.' /* 133 */
          : 'In dieser Auswahl gibt es noch keine Aktivitäten.'));
      return;
    }
    if (state.activity.items.length >= 100 || activityCapped(state.activity.items)) {
      body.appendChild(el('p', 'flvc-note',
        'Nur 100 neueste Aktivitäten.' /* 133 */));
    }
    state.activity.items.forEach(function (item) {
      /* Zeitvergleich als Datum, nicht als String: '2026-12-31 10:00'
         und '2026-12-31T10:00:00Z' sind derselbe Stand, der String-
         Vergleich markierte Gelesenes sonst weiter als neu. */
      var created = parseDate(item.created_at);
      var readAt = parseDate(state.activity.readAt);
      var unread = !readAt || (created && created.getTime() > readAt.getTime());
      var row = el('div', 'flvc-activity' + (unread ? ' unread' : ''));
      /* Person bekannt: Profilbild oder Initialen (nie nur Emoji);
         ohne Person ehrlich das Typ-Symbol. */
      row.appendChild((item.avatar_url || str(item.display_name).trim() ||
          str(item.username).trim())
        ? avatar(item, true)
        : el('span', 'flvc-activity-icon',
            ownLabel(ACTIVITY_ICONS, item.type) || '🔔'));
      var main = el('div');
      /* 4442/4449: Kommentare nur Sprachnachricht – kein
         Kommentar-Text in Aktivitaeten, nur ehrliche Voice-
         Kennzeichnung mit echtem Namen, falls geliefert. */
      var actText = (item.type === 'comment' ||
          item.type === 'comment_voice')
        ? ((nameOf(item) !== 'Unbekannt' ? nameOf(item) : 'Jemand') +
           ' hat eine Sprachnachricht als Kommentar gesendet.')
        : ((isTestBot(item) &&
            !/test-bot/i.test(cleanDisplayText(item.text, 300)))
           ? '\u{1F916} Test-Bot: ' : '') +
          cleanDisplayText(item.text, 300); /* 106/6046 */
      main.appendChild(el('span', 'txt', actText));
      main.appendChild(el('span', 'when', relativeLabel(item.created_at) +
        (item.created_at ? ' · ' + dayLabel(item.created_at) + ' ' +
          timeLabel(item.created_at) : '')));
      row.appendChild(main);
      if (item.type === 'follow_request') {
        row.appendChild(smallBtn('Ansehen', 'ghost', function () { showTab('friends'); }));
      }
      /* 4646: Voice-Kommentar bleibt Voice (kein Text/Kommentar-
         feld hier); fremde Person direkt melden/blockieren. */
      if (item.type === 'comment' || item.type === 'comment_voice') {
        var commentActor = activityActorId(item);
        if (commentActor != null && commentActor !== -1 &&
            !(state.myId != null &&
              String(commentActor) === String(state.myId)) &&
            !blockedIdSet()[String(commentActor)]) {
          var commentName = nameOf(item) !== 'Unbekannt'
            ? nameOf(item) : 'Diese Person'; /* 106/6046 */
          row.appendChild(smallBtn('🚩 Melden', 'ghost', function () {
            /* 101/5546: Roh-ID weitergeben – kaputt wird im
               Formular ehrlich abgelehnt statt Profil-Meldung. */
            openReport({ kind: 'activity', userId: commentActor,
              name: commentName,
              voiceId: item.voice_id != null
                ? item.voice_id : item.comment_voice_id });
          }));
          row.appendChild(smallBtn('⛔ Blockieren', 'ghost', function () {
            confirmAction('Person blockieren?',
              '„' + commentName + '“ wird blockiert – überall.',
              'Ja, blockieren', function () {
                return blockPerson({ kind: 'activity',
                  userId: commentActor, name: commentName });
              });
          }));
        }
      }
      body.appendChild(row);
    });
  }

  /* ================= Match-Chat (nur nach Match) ================= */
  /* 112/6641: Anruf im Match-Chat (WebRTC, nur Audio).
     Ehrlich: erst Backend-Signalisierung /matches/:id/call/signal
     (GET /chat-rooms/match-call/<matchId>/capabilities,
     ok:true + call_enabled:true). Fehlt das Backend (404/
     501/nicht freigeschaltet), gibt es eine ehrliche Meldung
     und KEIN Fake-Klingeln, kein Mikrofon-Zugriff. Mit
     Backend: echtes Angebot an POST .../offer
     {match_id,sdp,type}, Antwort-SDP wird angewendet, ICE
     per POST .../ice, Auflegen per POST .../hangup. */
  /* 118/7243: eigene SVG-Symbole wie Screenshot (Video/
     Telefon), Auflegen bleibt klar als 📴 erkennbar. */
  var HEAD_VIDEO_SVG = '<svg class="flvc-head-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="6" width="13" height="12" rx="3"/><path d="M15.5 10.2 21.5 6.8v10.4l-6-3.4"/></svg>';
  var HEAD_CALL_SVG = '<svg class="flvc-head-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3.8h3.4l1.7 4.6-2.2 1.7a12.6 12.6 0 0 0 5.9 5.9l1.7-2.2 4.7 1.7v3.4a2 2 0 0 1-2.2 2A17.6 17.6 0 0 1 3 6a2 2 0 0 1 2-2.2Z"/></svg>';
  function syncMatchCallBtn() {
    var on = !!state.matchCall;
    var videoOn = !!(on && state.matchCall.video);
    if (els.matchCall) {
      if (on) els.matchCall.textContent = '📴';
      else els.matchCall.innerHTML = HEAD_CALL_SVG; /* 118/7243 */
      els.matchCall.setAttribute('aria-pressed', on ? 'true' : 'false');
      els.matchCall.setAttribute('aria-label',
        on ? 'Anruf beenden' : 'Anruf starten');
      els.matchCall.title = on ? 'Anruf beenden' : 'Anruf starten';
      els.matchCall.disabled = !state.match;
    }
    /* 115/6943: Video-Knopf echt (WebRTC-Video ueber dieselbe
       Signalisierung), im Ton-Anruf ehrlich gesperrt. */
    if (els.matchVideo) {
      if (videoOn) els.matchVideo.textContent = '📴';
      else els.matchVideo.innerHTML = HEAD_VIDEO_SVG; /* 118/7243 */
      els.matchVideo.setAttribute('aria-pressed',
        videoOn ? 'true' : 'false');
      els.matchVideo.setAttribute('aria-label', videoOn
        ? 'Videoanruf beenden'
        : on ? 'Videoanruf (Anruf läuft schon)'
        : 'Videoanruf starten');
      els.matchVideo.title = videoOn ? 'Videoanruf beenden'
        : 'Videoanruf starten';
      els.matchVideo.disabled = !state.match || (on && !videoOn);
    }
    if (els.matchVideoStage)
      els.matchVideoStage.hidden = !(on && (videoOn ||
        (els.matchVideoRemote && els.matchVideoRemote.srcObject)));
  }
  function callSignal(matchId, kind, callId, payload) {
    return api('/matches/' + encodeURIComponent(matchId) + '/call/signal',
      { method: 'POST', timeoutMs: 8000, body: { kind: kind, call_id: callId, /*137*/
        payload: payload || null } });
  }
  function endMatchCall(notify) {
    var call = state.matchCall;
    state.matchCall = null;
    state.pendingCallOffer = null;
    if (call) {
      if (call.poll) clearInterval(call.poll);
      if (call.disconnectTimer) clearTimeout(call.disconnectTimer);
      if (call.connectTimer144) clearTimeout(call.connectTimer144); /*144*/
      if (call.stream) call.stream.getTracks().forEach(function (tr) {
        try { tr.stop(); } catch (e) {}
      });
      if (call.pc) { try { call.pc.close(); } catch (e) {} }
      if (call.matchId != null && call.callId && !call.remoteEnded)
        callSignal(call.matchId, 'hangup', call.callId, null)
          .catch(function () {}); /* 119/7303: kein Hangup-Echo */
    }
    if (els.matchCallAudio) els.matchCallAudio.srcObject = null;
    if (els.matchVideoRemote) els.matchVideoRemote.srcObject = null;
    if (els.matchVideoLocal) els.matchVideoLocal.srcObject = null;
    if (els.matchVideoStage) els.matchVideoStage.hidden = true;
    syncMatchCallBtn();
    if (notify) { setStatus(els.matchStatus, ''); toast('Anruf beendet.'); }
  }
  function flushCallIce(call) { /* 119/7303 */
    if (!call || !call.pc || !call.pc.remoteDescription) return;
    var queued = call.pendingIce || [];
    call.pendingIce = [];
    queued.forEach(function (cand) {
      call.pc.addIceCandidate(cand).catch(function () {});
    });
  }
  /*144/9814 ICE haengt (symmetrisches NAT, kein TURN):
     nach 45s ehrlich beenden statt Mikro offen + 'laeuft'. */
  function armCallConnectDeadline144(call) {
    if (!call || call.connectTimer144) return;
    call.connectTimer144 = setTimeout(function () {
      call.connectTimer144 = null;
      if (state.matchCall !== call || call.connected) return;
      endMatchCall(false);
      setStatus(els.matchStatus,
        'Anruf-Verbindung geht in diesem Netz nicht (kein TURN-Server, nur direkte Verbindung). Bitte schreiben/Sprachnachricht senden oder anderes Netz versuchen.', true);
    }, 45000);
  }
  function wireCallPc(pc, matchId, callId) {
    pc.ontrack = function (ev) {
      /* 119/7303: spaete Spur eines beendeten Anrufs darf
         Audio/Video nicht wieder anhaengen. */
      if (!state.matchCall || state.matchCall.pc !== pc) return;
      if (!ev.streams || !ev.streams[0]) return;
      if (els.matchCallAudio)
        els.matchCallAudio.srcObject = ev.streams[0];
      /* 115/6943: echtes Remote-Video nur wenn eine Video-Spur
         ankommt, sonst bleibt die Buehne zu. */
      if (ev.track && ev.track.kind === 'video' &&
          els.matchVideoRemote) {
        els.matchVideoRemote.srcObject = ev.streams[0];
        if (els.matchVideoStage) els.matchVideoStage.hidden = false;
      }
    };
    pc.onicecandidate = function (ev) {
      if (!ev.candidate || !state.matchCall ||
          state.matchCall.pc !== pc) return; /* 119/7303 */
      callSignal(matchId, 'ice', callId,
        ev.candidate.toJSON ? ev.candidate.toJSON() : ev.candidate)
        .catch(function () {});
    };
    pc.onconnectionstatechange = function () {
      if (!state.matchCall || state.matchCall.pc !== pc) return;
      if (pc.connectionState === 'connected') {
        state.matchCall.connected = true; /*144 echt*/
        if (state.matchCall.connectTimer144) {
          clearTimeout(state.matchCall.connectTimer144);
          state.matchCall.connectTimer144 = null;
        }
        if (state.matchCall.disconnectTimer) {
          clearTimeout(state.matchCall.disconnectTimer);
          state.matchCall.disconnectTimer = null;
        }
        setStatus(els.matchStatus, 'Anruf läuft – 📴 beendet ihn.');
      } else if (pc.connectionState === 'disconnected') {
        /* 122/7605: disconnected ist nicht failed - ohne
           Frist blieb das Mikro bei Netzabbruch offen und
           die UI sagte weiter "Anruf laeuft". */
        setStatus(els.matchStatus,
          'Anruf-Verbindung wackelt – bitte kurz warten …', true);
        if (!state.matchCall.disconnectTimer) {
          var dcCall = state.matchCall;
          dcCall.disconnectTimer = setTimeout(function () {
            /* 123/7705: Timer immer verbrauchen - sonst
               blieb er "gesetzt" und ein spaeteres erneutes
               disconnected bekam nie eine Abbruch-Frist
               (Mikro offen, UI "laeuft"). */
            dcCall.disconnectTimer = null;
            if (state.matchCall !== dcCall ||
                pc.connectionState !== 'disconnected') return;
            endMatchCall(false);
            setStatus(els.matchStatus,
              'Die Anruf-Verbindung ist abgebrochen. Bitte erneut versuchen oder schreiben/Sprachnachricht senden.', true);
          }, 15000);
        }
      } else if (pc.connectionState === 'failed' ||
               pc.connectionState === 'closed') {
        endMatchCall(false);
        setStatus(els.matchStatus,
          'Anruf-Verbindung geht in diesem Netz nicht (kein TURN-Server, nur direkte Verbindung). Bitte schreiben/Sprachnachricht senden oder anderes Netz versuchen.', true); /*144 ehrlich*/
      }
    };
  }
  function pollCallSignals(call) {
    var tries = 0;
    call.poll = setInterval(function () {
      tries++;
      /* 119/7303: 60 Versuche = Klingel-Timeout. Verbunden
         muss weiter gepollt werden, sonst bleibt ein nach
         >2 Min. aufgelegter Anruf mit offenem Mikro stehen. */
      if (!state.matchCall || state.matchCall !== call ||
          (tries > 60 && !call.connected && !call.answered144)) { /*144*/
        clearInterval(call.poll);
        if (state.matchCall === call && !call.connected && !call.answered144) { /*144*/
          endMatchCall(false);
          setStatus(els.matchStatus,
            'Dein Match hat nicht geantwortet – kein Anruf aufgebaut. Schreiben/Sprachnachricht geht weiter.', true);
        }
        return;
      }
      api('/matches/' + encodeURIComponent(call.matchId) +
        '/call/signals?after_id=' + (call.cursor || 0),
        { timeoutMs: 6000 }).then(function (data) { /*137*/
        if (!state.matchCall || state.matchCall !== call) return;
        /* 124/7805: Cursor nur monoton numerisch, Signal-Junk
           (null/String) darf den Poll nicht crashen. */
        var nextCursor = num(data && data.next_after_id);
        if (nextCursor != null && nextCursor > (call.cursor || 0))
          call.cursor = nextCursor;
        (Array.isArray(data && data.signals) ? data.signals : [])
          .forEach(function (s) {
          if (!s || typeof s !== 'object' || s.mine ||
              String(s.call_id) !== String(call.callId)) return;
          if (s.kind === 'answer' && s.payload && s.payload.sdp &&
              !call.pc.currentRemoteDescription) {
            /* 119/7303: "laeuft" erst nach echtem SDP-Erfolg,
               fruehe ICE-Kandidaten danach anwenden. */
            call.pc.setRemoteDescription({ type: 'answer', sdp: s.payload.sdp })
              .then(function () {
                if (!state.matchCall || state.matchCall !== call) return;
                call.answered144 = true; /*144 SDP != ICE*/
                flushCallIce(call);
                setStatus(els.matchStatus, 'Anruf verbindet …');
                armCallConnectDeadline144(call);
              }).catch(function () {
                if (!state.matchCall || state.matchCall !== call) return;
                endMatchCall(false);
                setStatus(els.matchStatus,
                  'Die Anruf-Verbindung ist abgebrochen. Bitte erneut versuchen oder schreiben/Sprachnachricht senden.', true);
              });
          } else if (s.kind === 'ice' && s.payload) {
            if (call.pc.remoteDescription)
              call.pc.addIceCandidate(s.payload).catch(function () {});
            else if ((call.pendingIce = call.pendingIce || []).length < 50)
              call.pendingIce.push(s.payload); /* 119/7303 Cap */
          } else if (s.kind === 'hangup' || s.kind === 'decline' ||
                     s.kind === 'ended') {
            call.remoteEnded = true; /* 119/7303 */
            endMatchCall(false);
            setStatus(els.matchStatus, 'Anruf beendet.', false);
          }
        });
      }).catch(function () {});
    }, 2000);
  }
  function startMatchCall(wantVideo) { /* 115/6943 */
    var conv = state.match;
    if (!conv || !conv.user || state.callStarting ||
        state.matchCall) return; /* 120/7406 kein Doppelstart */
    if (isTestBot(conv.user) &&
        !datingTestMatchVisible(conv, conv.user)) { /* 133 TEST-Call testbar */
      toast('🤖 TEST nur Haupt-Admin. Kein Anruf.');
      return;
    }
    if (!datingActive(state.datingProfile)) {
      toast('Anrufe gehen nur mit aktivem Dating (eigenes Profil + Stadt + grober Standort).');
      return;
    }
    /* 119/7303: Anruf nicht parallel zur Aufnahme/Vorschau –
       ein Mikrofon, keine zwei Stroeme, kein Playback-Streit. */
    if (state.voiceRecorder || state.voicePending || state.voicePreviewData ||
        state.voiceStopping || state.busy['voice-send']) {
      toast('Bitte erst die Sprachnachricht beenden oder verwerfen – dann geht der Anruf.');
      return;
    }
    if (!window.RTCPeerConnection || !navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia) {
      setStatus(els.matchStatus,
        'Anruf geht auf diesem Gerät/Browser nicht (WebRTC oder Mikrofon fehlt). Schreiben/Sprachnachricht geht weiter.', true);
      return;
    }
    var matchId = conv.match_id;
    var pending = state.pendingCallOffer;
    /* 119/7303: Angebot nach Klingel-Timeout nicht mehr
       annehmen (Gegenseite hat schon aufgegeben). */
    if (pending && pending.at && Date.now() - pending.at > 110000) {
      state.pendingCallOffer = null;
      /* 124/7805: Abgelaufenes Angebot eines ANDEREN Matches
         darf den eigenen neuen Anruf hier nicht blockieren. */
      var wasThisMatch = String(pending.matchId) === String(matchId);
      pending = null;
      if (wasThisMatch) {
        setStatus(els.matchStatus,
          'Der eingehende Anruf ist abgelaufen – Schreiben/Sprachnachricht geht weiter.', true);
        return;
      }
    }
    var accepting = pending && String(pending.matchId) === String(matchId);
    /* 115/6943: Ton-Angebot kann nicht per Video-Knopf
       angenommen werden (keine Video-Spur im Angebot). */
    if (accepting && wantVideo && !pending.video) {
      toast('Der eingehende Anruf ist nur mit Ton – 📞 tippen zum Annehmen.');
      return;
    }
    var useVideo = !!wantVideo;
    var callId = accepting ? pending.callId
      : 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    state.callStarting = true; /* 120/7406 */
    var myCall = null;
    if (els.matchCall) els.matchCall.disabled = true;
    if (els.matchVideo) els.matchVideo.disabled = true;
    setStatus(els.matchStatus, accepting
      ? (useVideo ? 'Videoanruf wird angenommen …'
                  : 'Anruf wird angenommen …')
      : (useVideo ? 'Videoanruf wird aufgebaut …'
                  : 'Anruf wird aufgebaut …'));
    /*144/9814 Mikro/Kamera-Frage nie endlos (Buttons blieben
      sonst fuer immer gesperrt) - wie Voice/TEST 30s. */
    gumWithTimeout139(useVideo
      ? { audio: true,
          video: { facingMode: 'user', width: { ideal: 640 },
                   height: { ideal: 480 }, frameRate: { ideal: 24 } } }
      : { audio: true, video: false })
      .then(function (stream) {
        /* 119/7303: Chat waehrend Mikrofon/Kamera-Frage geschlossen
           oder Match gewechselt = kein Anruf, Spuren sofort zu. */
        if (!state.match || String(state.match.match_id) !== String(matchId) ||
            els.matchView.hidden) {
          stream.getTracks().forEach(function (tr) {
            try { tr.stop(); } catch (e) {}
          });
          syncMatchCallBtn();
          return null;
        }
        var pc = new RTCPeerConnection({ iceServers: [{ urls: ['stun:stun.cloudflare.com:3478', 'stun:stun.l.google.com:19302'] }] }); /*144 wie Server, kein TURN*/
        var call = myCall = { pc: pc, stream: stream, matchId: matchId,
          callId: callId, cursor: 0, connected: false, /*144 erst ICE connected*/
          pendingIce: [], remoteEnded: false,
          video: useVideo &&
            stream.getVideoTracks().length > 0 }; /* 115/6943 */
        state.matchCall = call;
        if (call.video && els.matchVideoLocal) {
          els.matchVideoLocal.srcObject = stream;
          if (els.matchVideoStage) els.matchVideoStage.hidden = false;
        }
        state.pendingCallOffer = null;
        syncMatchCallBtn();
        stream.getTracks().forEach(function (tr) { pc.addTrack(tr, stream); });
        wireCallPc(pc, matchId, callId);
        pollCallSignals(call);
        if (accepting) {
          return pc.setRemoteDescription({ type: 'offer', sdp: pending.sdp })
            .then(function () { flushCallIce(call); return pc.createAnswer(); })
            .then(function (answer) {
              return pc.setLocalDescription(answer).then(function () {
                return callSignal(matchId, 'answer', callId,
                  { sdp: answer.sdp });
              });
            }).then(function () {
              /*144 Antwort gesendet != verbunden (kein TURN). */
              setStatus(els.matchStatus, 'Anruf verbindet …');
              armCallConnectDeadline144(myCall);
            });
        }
        return pc.createOffer().then(function (offer) {
          return pc.setLocalDescription(offer).then(function () {
            return callSignal(matchId, 'offer', callId, { sdp: offer.sdp });
          });
        }).then(function () {
          setStatus(els.matchStatus, useVideo
            ? 'Es klingelt beim Match – er muss den Match-Chat öffnen und 📹 tippen (📞 nimmt nur mit Ton an).'
            : 'Es klingelt beim Match – er muss den Match-Chat öffnen und 📞 tippen.');
        });
      }).then(function () { state.callStarting = false; },
      function (e) {
        state.callStarting = false; /* 120/7406 */
        /* Nur den eigenen, noch laufenden Anruf beenden - ein
           spaeter Fehler darf keinen neueren Anruf toeten, und
           nach Chat-Schliessen keine Statusmeldung zeigen. */
        if (myCall && state.matchCall === myCall) endMatchCall(false);
        syncMatchCallBtn();
        if (!state.match || String(state.match.match_id) !==
            String(matchId) || els.matchView.hidden) return;
        var msg = (e && (e.name === 'NotAllowedError' ||
            e.name === 'NotFoundError'))
          ? (useVideo
              ? 'Kamera/Mikrofon nicht verfügbar oder nicht erlaubt – Videoanruf nicht gestartet. Ton-Anruf (📞) oder Schreiben/Sprachnachricht geht weiter.'
              : 'Kein Mikrofon verfügbar oder nicht erlaubt – Anruf nicht gestartet.')
          : (useVideo
              ? 'Videoanruf konnte nicht gestartet werden. Bitte Ton-Anruf (📞) oder Schreiben/Sprachnachricht versuchen.'
              : 'Anruf konnte nicht gestartet werden. Bitte erneut versuchen oder schreiben/Sprachnachricht senden.');
        setStatus(els.matchStatus, msg, true);
      });
  }
  /* Eingehender Anruf: nur solange Match-Chat offen ist, ehrlich
     per Polling; Annahme per 📞-Tippen, kein Fake-Klingeln. */
  setInterval(function () {
    var conv = state.match;
    /* 123/7705: Abgelaufenes Angebot von selbst raeumen -
       sonst blockierte es fuer immer Auto-Live (busyUi)
       und jeden neuen eingehenden Anruf, und der Status
       sagte weiter "Eingehender Anruf", obwohl der
       Anrufer laengst aufgegeben hatte. */
    if (state.pendingCallOffer && state.pendingCallOffer.at &&
        Date.now() - state.pendingCallOffer.at > 110000 &&
        !state.matchCall && !state.callStarting) {
      state.pendingCallOffer = null;
      if (conv && !els.matchView.hidden)
        setStatus(els.matchStatus,
          'Der eingehende Anruf ist abgelaufen – Schreiben/Sprachnachricht geht weiter.', true);
    }
    /* 120/7409: wie alle Polls nur sichtbar + Chat offen +
       Backoff ehren, sonst Toast/Anruf im Hintergrund und
       Request-Sturm bei 429/503. */
    if (!conv || state.matchCall || state.pendingCallOffer ||
        state.callStarting) return;
    if (document.visibilityState !== 'visible' ||
        els.matchView.hidden ||
        Date.now() < state.pollBackoffUntil) return;
    if (!datingActive(state.datingProfile)) return;
    api('/matches/' + encodeURIComponent(conv.match_id) +
      '/call/signals?after_id=' + (state.matchCallCursor || 0),
      { timeoutMs: 6000 }).then(function (data) { /*137*/
        /* 120/7406: Match inzwischen gewechselt/geschlossen -
           Cursor/Angebot des alten Matches hier nie setzen. */
        if (!state.match || String(state.match.match_id) !==
            String(conv.match_id) || els.matchView.hidden) return;
        var nextCallCursor = num(data && data.next_after_id);
        if (nextCallCursor != null &&
            nextCallCursor > (state.matchCallCursor || 0))
          state.matchCallCursor = nextCallCursor;
        (Array.isArray(data && data.signals) ? data.signals : [])
          .forEach(function (s) {
          if (!s || typeof s !== 'object' || s.mine ||
              s.kind !== 'offer' || !s.payload || !s.payload.sdp ||
              (typeof s.call_id !== 'string' &&
               typeof s.call_id !== 'number'))
            return;
          /* 124/7805: Angebotszeit auch Epoch s/ms, nicht nur ISO. */
          var offerDate = parseDate(s.created_at);
          var offerAt = offerDate ? offerDate.getTime() : NaN;
          var age = Date.now() - offerAt;
          if (!(age >= -60000 && age < 120000)) return;
          var offerVideo = /(^|\n)m=video/.test(s.payload.sdp);
          /* 120/7406: Ablauf ab Angebots-Zeit, nicht ab Entdeckung
             - sonst war ein fast 2 Min. altes Angebot noch
             110 s "annehmbar", obwohl der Anrufer schon
             aufgegeben hatte ("Anruf laeuft" ohne Gegenseite). */
          state.pendingCallOffer = { matchId: conv.match_id,
            callId: s.call_id, sdp: s.payload.sdp,
            video: offerVideo,
            at: Math.min(offerAt, Date.now()) };
          setStatus(els.matchStatus, offerVideo
            ? '📹 Eingehender Videoanruf von deinem Match – 📹 tippen zum Annehmen (📞 nur Ton).'
            : '📞 Eingehender Anruf von deinem Match – 📞 tippen zum Annehmen.', false);
          toast(offerVideo
            ? 'Eingehender Videoanruf – 📹 tippen zum Annehmen.'
            : 'Eingehender Anruf – 📞 tippen zum Annehmen.');
        });
      }).catch(function () {});
  }, 4000);
  function openMatch(conv) {
    /* Strikt: ohne bestaetigt aktives Dating kein Match-Chat,
       auch nicht bei unbekanntem Profil-Stand. */
    if (!datingActive(state.datingProfile)) {
      toast('Match-Chats sind geschlossen – Dating ist nicht aktiv (Profil + Stadt nötig).');
      if (state.matchReturnTab === 'dating') renderDating();
      else renderInboxLocked(state.datingProfile);
      return;
    }
    /* Snapshot 54 (860): nur ein Match öffnen, das noch im echten
       Postfach steht (gegenseitiges Match) – keine Alt-Zeile nach
       Unmatch/Block/Dating-Aus. Server prüft zusätzlich. */
    if (conv.user && isTestBot(conv.user) &&
        !datingTestMatchVisible(conv, conv.user)) { /* 133 */
      toast('🤖 TEST nur Haupt-Admin. Chat geschlossen.');
      if (state.matchReturnTab === 'dating') showTab('dating');
      else if (state.matchReturnTab === 'rooms') showTab('rooms');
      else loadInbox(); /* 112/6641 */ return;
    }
    if (conv.user && blockedIdSet()[String(conv.user.id)]) {
      toast('Diese Person ist blockiert. Der Match-Chat ist geschlossen.');
      if (state.matchReturnTab === 'dating') showTab('dating');
      else if (state.matchReturnTab === 'rooms') showTab('rooms');
      else loadInbox(); /* 112/6641 */ return;
    }
    /* Snapshot 61: Frische Inbox-Zeile mit Match UND Person muss
       stimmen – eine Alt-Zeile mit gleicher Match-ID, aber anderer
       Person darf keinen Chat öffnen. Genutzt wird die frische
       Zeile (echter Ungelesen-/Profilstand), nicht die alte. */
    var freshConv = Array.isArray(state.inbox) ? state.inbox.filter(
      function (c) {
        return String(c.match_id) === String(conv.match_id) &&
          c.user && conv.user &&
          String(c.user.id) === String(conv.user.id);
      })[0] : null;
    if (!freshConv) {
      toast('Dieser Match-Chat ist nicht mehr verfügbar.');
      if (state.matchReturnTab === 'dating') showTab('dating');
      else if (state.matchReturnTab === 'rooms') showTab('rooms');
      else loadInbox(); /* 112/6641 */ return;
    }
    conv = freshConv;
    clearMarked153(chatPrefKey153('match', conv.match_id)); /*153*/
    stopVoiceRecording(true, 'match'); discardVoicePreview('match');
    /* Snapshot 65 (1952): Ungelesen-Stand beim Öffnen festhalten. */
    state.matchReadGate = { matchId: conv.match_id,
      unread: count(conv.unread) || 0, maxId: null };
    /* 119/7303: Signal-Cursor/Angebot gehoeren zum Match –
       ein Cursor vom vorigen Match darf ein frisches Angebot
       hier nicht ueberspringen (Alter schuetzt vor Alt-Angeboten). */
    state.matchCallCursor = 0;
    state.pendingCallOffer = null;
    state.matchReadSentId = 0; state.voiceReadSentId = 0;
    state.match = conv;
    restoreTextDraft('match'); /* 127/8105 */
    state.matchMessages = [];
    state.matchOldestFetchedId = null;
    state.matchHasOlder = true;
    state.matchNearBottom = true;
    els.matchName.textContent = nameOf(conv.user);
    els.matchName.title = nameOf(conv.user); /*145 Ellipsis*/
    if (els.matchName.parentElement)
      els.matchName.parentElement.setAttribute('aria-label',
        'Profil von ' + nameOf(conv.user) + ' anzeigen'); /* 119/7302 */
    /* 119/7302: kein Button im Button (doppelter Tab-Stopp) –
       der Kopf-Knopf selbst oeffnet das Profil. */
    if (els.matchAva) {
      els.matchAva.replaceChildren(avatar(conv.user, false, true)); /*145*/
      els.matchAva.setAttribute('aria-label',
        'Profil von ' + nameOf(conv.user) + ' anzeigen');
      els.matchAva.title = 'Profil von ' + nameOf(conv.user) + ' anzeigen';
    }
    els.matchMeta.textContent = isDatingTestProfile(conv.user)
      ? '🤖 TEST-Profil · keine echte Person' /* 133 bleibt */
      : (conv.user && usernameLabel(conv.user.username)) || '';
    els.matchMeta.title = els.matchMeta.textContent; /*153*/
      /* 138/9227 kein "Ihr habt ein Match" unter dem Namen */
    els.matchMessages.replaceChildren(loadingBox('Lädt …', function () { loadMatchMessages(true); })); /*139*/
    setStatus(els.matchStatus, '');
    els.matchJump.hidden = true;
    syncVoiceUi(); syncMatchCallBtn(); /* 112/6641 */
    setView('match');
    syncTextUi('match'); /*145 Entwurf-Hoehe sichtbar messen*/
    window.scrollTo(0, 0);
    loadMatchMessages(true).then(startMatchPolling, startMatchPolling);
  }
  function closeMatch(clearDraft) {
    /* 129/8307: clearDraft (Unmatch/Block/Dating-aus/Gone)
       loescht Entwurf+Pending wirklich statt zu parken -
       sonst resurrectete er beim naechsten Match. */
    if (clearDraft) clearTextDraft('match');
    else parkTextDraft('match'); /* 127/8105 */
    endMatchCall(false); /* 112/6641 Anruf nie mitnehmen */
    /* Aufnahme/Vorschau nie in einen anderen Chat mitnehmen. */
    stopVoiceRecording(true, 'match'); discardVoicePreview('match');
    state.matchReadGate = null;
    stopMatchPolling();
    if (els.matchAva) els.matchAva.replaceChildren();
    state.match = null;
    state.matchMessages = [];
    state.matchOldestFetchedId = null;
    els.matchJump.hidden = true;
    setStatus(els.matchStatus, '');
    syncVoiceUi();
  }
  function startMatchPolling() {
    stopMatchPolling();
    state.matchPollTimer = setInterval(function () {
      if (Date.now() < state.pollBackoffUntil) return; /* 98/5245 */
      if (document.visibilityState !== 'visible') return;
      if (!state.match || els.matchView.hidden) return;
      loadMatchMessages(false).catch(function () {});
    }, 4000);
  }
  function stopMatchPolling() {
    if (state.matchPollTimer) {
      clearInterval(state.matchPollTimer);
      state.matchPollTimer = null;
    }
  }
  function mergeMatchMessages(list) {
    var byId = Object.create(null);
    state.matchMessages.forEach(function (m) { byId[String(m.id)] = m; });
    var changed = false;
    list.forEach(function (m) {
      /* Snapshot 78 (3253/3259): Keine Fake-Nachrichten mit
         kaputter ID; gelieferte Absender-ID muss ich oder die
         Match-Person sein und zu „mine“ passen – sonst ist es
         kein echter Match-Chat-Inhalt. */
      if (!m || validId(m.id) == null) return;
      /* Snapshot 79 (3356): Widersprüchliche Absender-IDs raus. */
      var rawSenderIds = senderIdCandidates(m); /* 3654 */
      /* 3554: kaputte Zusatz-ID = Konflikt, nicht ignorieren. */
      if (conflictingIds(rawSenderIds)) return;
      var matchIdCandidates = rawSenderIds
        .map(function (v) { return v == null ? null : validId(v); })
        .filter(function (v) { return v != null; });
      var senderId = matchIdCandidates.length ? matchIdCandidates[0] : null;
      /* Snapshot 79 (3358): read_at="false"/kaputt ist kein Gelesen. */
      if (m.read_at != null && !parseDate(m.read_at)) {
        m = Object.assign({}, m, { read_at: null });
      }
      if (rawSenderIds.some(function (v) { return v != null; })) { /* 3654 */
        if (senderId == null) return;
        var matchUserId = state.match && state.match.user
          ? state.match.user.id : null;
        var fromMe = state.myId != null &&
          String(senderId) === String(state.myId);
        var fromMatch = matchUserId != null &&
          String(senderId) === String(matchUserId);
        if (!fromMe && !fromMatch) return;
        /* Identität schlägt Flag: „mine“ aus dem Absender.
           100x: Absender = Match-Person ist nie „mine“, auch
           wenn meine eigene ID (noch) unbekannt ist – sonst
           Löschen statt Melden/Blockieren an fremder Voice. */
        if (fromMatch) m = Object.assign({}, m, { mine: false });
        else if (state.myId != null)
          m = Object.assign({}, m, { mine: fromMe });
      }
      /* 3757: Unberechtigt/Alter ausserhalb 18–120 ist auch
         im Match-Chat kein Inhalt (eigene bleiben). */
      if (!isTrue(m.mine) &&
          (explicitlyIneligible(m) || ageOutOfRange(m))) return;
      /* Snapshot 61: Cursor auch über leere/gelöschte Seiten. */
      var midn = num(m.id);
      if (midn != null && (state.matchOldestFetchedId == null ||
          midn < state.matchOldestFetchedId)) {
        state.matchOldestFetchedId = midn;
      }
      var isVoice = m.kind === 'voice' || !!m.voice;
      if (isVoice) {
        var vid = validId(m.voice_id != null ? m.voice_id : m.id);
        var dur = count(m.duration_ms);
        /* 101/5545: Exakt kanonischer Endpunkt (API-Base statt
           hart /api), src wird kanonisch neu gebaut. */
        if (vid == null || dur == null || dur < 500 || dur > 120000 ||
            (str(m.audio_url) !==
              '/api/chat-rooms/match-voice/' + vid + '/audio' &&
             str(m.audio_url) !==
              API + '/chat-rooms/match-voice/' + vid + '/audio')) return;
        m = Object.assign({}, m, { kind: 'voice', voice_id: vid,
          id: 'v' + vid, body: '',
          audio_url: API + '/chat-rooms/match-voice/' +
            encodeURIComponent(vid) + '/audio' });
      }
      if ((!isVoice && !str(m.body).trim()) ||
          isTrue(m.deleted) || isTrue(m.moderated)) {
        /* Gelöschte/moderierte Nachricht nicht als Altstand zeigen. */
        if (byId[String(m.id)]) {
          delete byId[String(m.id)];
          state.matchMessages = state.matchMessages.filter(function (x) {
            return String(x.id) !== String(m.id);
          });
          changed = true;
        }
        return;
      }
      var old = byId[String(m.id)];
      if (old) {
        if (!!old.read_at !== !!m.read_at || str(old.body) !== str(m.body) ||
            str(old.edited_at) !== str(m.edited_at) || /*155/13128*/
            isTrue(old.mine) !== isTrue(m.mine) ||
            old.kind !== m.kind) {
          Object.assign(old, m); changed = true;
        }
      } else {
        byId[String(m.id)] = m; /* Doppel-ID nur einmal */
        state.matchMessages.push(m);
        changed = true;
      }
    });
    var seenMatchMsg = Object.create(null);
    state.matchMessages = state.matchMessages.filter(function (m) {
      if (seenMatchMsg[String(m.id)]) return false;
      seenMatchMsg[String(m.id)] = true; return true;
    });
    state.matchMessages.sort(function (a, b) {
      var da = parseDate(a.created_at), db = parseDate(b.created_at);
      if (da && db && da.getTime() !== db.getTime())
        return da.getTime() - db.getTime();
      /* 121/7508: numerisch, sonst steht v10 vor v2. */
      return (num(a.voice_id != null ? a.voice_id : a.id) || 0) -
        (num(b.voice_id != null ? b.voice_id : b.id) || 0);
    });
    return changed;
  }
  function markMatchRead() {
    if (!state.match) return;
    var conv = state.match;
    /* Nicht bei jedem Poll erneut melden: nur wenn eine neue
       Nachricht der anderen Person da ist (oder Ungelesen offen). */
    var latestIncoming = 0;
    state.matchMessages.forEach(function (m) {
      var idn = num(m.id);
      if (!isTrue(m.mine) && idn != null && idn > latestIncoming) latestIncoming = idn;
    });
    var latestVoiceIncoming = 0;
    state.matchMessages.forEach(function (m) {
      if (m.kind === 'voice' && !isTrue(m.mine) && !m.read_at &&
          num(m.voice_id) > latestVoiceIncoming)
        latestVoiceIncoming = num(m.voice_id);
    });
    if (!latestIncoming && !latestVoiceIncoming &&
        !(count(conv.unread) > 0)) return;
    if (latestVoiceIncoming &&
        latestVoiceIncoming <= state.voiceReadSentId &&
        !latestIncoming && !(count(conv.unread) > 0)) return;
    state.voiceReadSentId = Math.max(state.voiceReadSentId,
      latestVoiceIncoming);
    /* Snapshot 62/65 (1952): /messages/read markiert serverseitig
       ALLE Ungelesenen als gelesen – auch ältere außerhalb des
       50er-Fensters. Gezählt werden nur eingehende Nachrichten bis
       zur Gate-ID des ersten Fensters: neue Poll-Nachrichten
       füllen ein Defizit älterer Ungesehener nicht scheinbar auf.
       Erst melden, wenn der Stand beim Öffnen gedeckt ist oder
       keine ältere Historie mehr existiert. */
    var gate = state.matchReadGate;
    var accounted = 0;
    if (gate && gate.maxId != null &&
        String(gate.matchId) === String(conv.match_id)) {
      accounted = state.matchMessages.filter(function (m) {
        var idn = num(m.id);
        return !isTrue(m.mine) && idn != null && idn <= gate.maxId;
      }).length;
    }
    if (state.matchHasOlder &&
        (!gate || gate.maxId == null || accounted < gate.unread)) {
      setStatus(els.matchStatus,
        'Es gibt ältere ungelesene Nachrichten. Lade oben ältere Nachrichten, damit sie als gelesen zählen.', false);
      return;
    }
    if (latestIncoming && latestIncoming <= state.matchReadSentId &&
        !(count(conv.unread) > 0)) return;
    state.matchReadSentId = Math.max(state.matchReadSentId, latestIncoming);
    api('/chat-rooms/match-voice/read', { method: 'POST', timeoutMs: 6000,
      body: { match_id: idNum(conv.match_id) } }).catch(function () {});
    api('/messages/read', { method: 'POST', timeoutMs: 6000, /*137*/
      body: { match_id: idNum(conv.match_id) } }).then(function () {
      /* Snapshot 62: Ältere Postfach-/Badge-Antworten dürfen die
         gerade gelesenen Ungelesenen nicht wieder hochsetzen. */
      state.matchReadSeq++;
      state.matchReadDone[String(conv.match_id)] = state.matchReadSeq;
      var was = count(conv.unread) || 0;
      if (was > 0) {
        conv.unread = 0;
        state.inboxUnread = Math.max(0, (count(state.inboxUnread) || 0) - was);
        updateInboxBadge();
      }
    }).catch(function () {
      if (state.match && String(state.match.match_id) === String(conv.match_id)) {
        state.matchReadSentId = 0; /* naechster Poll darf erneut melden */
      }
    });
  }
  function matchGone(message) {
    toast(message || 'Dieser Chat ist nicht mehr verfügbar (Match beendet oder Dating aus).');
    closeMatch(true);
    state.datingProfile = undefined;
    showTab('inbox');
  }
  function loadMatchMessages(initial, forcePending) {
    if (!state.match) return Promise.resolve();
    /* Snapshot 61: Jeder Poll prüft das Gate erneut (Dating aus /
       blockiert / Match weg auf anderem Gerät) statt weiter
       Nachrichten zu zeigen, bis der Server ablehnt. */
    if (!datingActive(state.datingProfile) ||
        (state.match.user &&
         blockedIdSet()[String(state.match.user.id)]) ||
        !(Array.isArray(state.inbox) && state.inbox.some(function (c) {
          return String(c.match_id) ===
              String(state.match.match_id) &&
            c.user && state.match.user &&
            String(c.user.id) === String(state.match.user.id);
        }))) {
      matchGone('Dieser Chat ist nicht mehr verfügbar (Match beendet, blockiert oder Dating aus).');
      return Promise.resolve();
    }
    if (state.matchPolling) {
      /* Wechsel/Senden waehrend eines Polls: danach frisch nachladen.
         Normale Poll-Ticks setzen kein Pending (kein Dauer-Reload). */
      if (initial || forcePending) {
        state.matchPendingInitial = !!(state.matchPendingInitial || initial);
      }
      return Promise.resolve();
    }
    state.matchPolling = true;
    var matchId = state.match.match_id;
    /* 99/5345: Voice- und Text-Verlauf entkoppelt – ein
       Teilfehler loescht den anderen nicht und wird nicht
       vom Erfolgs-Status ueberschrieben. Kaputt != leer. */
    var voicePromise = api('/chat-rooms/match-voice?match_id=' +
      encodeURIComponent(matchId), { timeoutMs: 8000 })
      .then(function (vd) { /*137*/
        if (!Array.isArray(vd.voice_messages)) {
          return { voiceError: unexpectedError() };
        }
        return { voice: vd.voice_messages };
      }, function (e) { return { voiceError: e }; });
    var matchVoiceError = null, matchVoiceChanged = false;
    return Promise.all([
      api('/messages?match_id=' + encodeURIComponent(matchId),
        { timeoutMs: 8000 }).then(function (d) { /*137*/
          if (!Array.isArray(d.messages)) throw unexpectedError();
          return d;
        }).catch(function (e) { return { __messagesError: e }; }),
      voicePromise
    ]).then(function (pair) {
        var data = pair[0], vp = pair[1];
        if (!state.match || String(state.match.match_id) !== String(matchId)) return;
        if (vp.voiceError) matchVoiceError = vp.voiceError;
        else matchVoiceChanged = mergeMatchMessages(vp.voice);
        if (data.__messagesError) {
          if (matchVoiceChanged) renderMatchMessages(false);
          throw data.__messagesError;
        }
        var list = data.messages;
        /* Server liefert nur die neuesten 50: volle Seite heisst
           moeglicherweise aeltere vorhanden – auch beim Polling. */
        if (typeof data.has_more === 'boolean')
          state.matchHasOlder = data.has_more;
        else if (list.length >= 50) state.matchHasOlder = true;
        else if (initial) state.matchHasOlder = false;
        var prevMax = 0;
        state.matchMessages.forEach(function (m) {
          var idn = num(m.id);
          if (idn != null && idn > prevMax) prevMax = idn;
        });
        var changed = mergeMatchMessages(list);
        /* Snapshot 65 (1952): Gate-ID des ersten Fensters. */
        if (initial && state.matchReadGate &&
            state.matchReadGate.maxId == null &&
            String(state.matchReadGate.matchId) === String(matchId)) {
          var gateIds = list.map(function (m) { return num(m && m.id); })
            .filter(function (n) { return n != null; });
          state.matchReadGate.maxId = gateIds.length
            ? Math.max.apply(null, gateIds) : 0;
        }
        if (matchVoiceError) {
          setStatus(els.matchStatus,
            'Sprachnachrichten konnten nicht aktualisiert werden: ' +
            matchVoiceError.message +
            ' Angezeigt wird der letzte bekannte Stand.', true);
        } else setStatus(els.matchStatus, '');
        if (initial || changed || matchVoiceChanged) {
          renderMatchMessages(initial);
        }
        /* Luecke: volle Seite ohne Ueberlappung zum bisherigen
           Stand (>50 neue Nachrichten) – Zwischenseiten per
           before_id nachladen statt Nachrichten zu ueberspringen.
           Lesestand erst danach, sonst waeren ungesehene
           Zwischen-Nachrichten als gelesen markiert. */
        var ids = list.map(function (m) { return num(m && m.id); })
          .filter(function (n) { return n != null; });
        if (!initial && prevMax && list.length >= 50 && ids.length &&
            Math.min.apply(null, ids) > prevMax) {
          return fillMatchGap(matchId, Math.min.apply(null, ids), prevMax, 20)
            .then(function (filled) {
              if (filled && state.matchNearBottom) markMatchRead();
            });
        }
        if (initial || state.matchNearBottom) markMatchRead();
      }).catch(function (e) {
        if (!state.match || String(state.match.match_id) !== String(matchId)) return;
        if (e.status === 403 || e.status === 404) { matchGone(e.message); return; }
        if (initial) {
          els.matchMessages.replaceChildren(errorBox(e.message, function () {
            els.matchMessages.replaceChildren(loadingBox('Lädt …', function () { loadMatchMessages(true); })); /*139*/
            loadMatchMessages(true).catch(function () {});
          }));
        } else {
          setStatus(els.matchStatus, e.message, true);
        }
        throw e;
      }).then(function () {
        state.matchPolling = false;
        if (state.matchPendingInitial !== null && state.match) {
          var againInitial = state.matchPendingInitial;
          state.matchPendingInitial = null;
          return loadMatchMessages(againInitial);
        }
        state.matchPendingInitial = null;
      }, function (e) {
        state.matchPolling = false;
        if (state.matchPendingInitial !== null && state.match) {
          var againInitial2 = state.matchPendingInitial;
          state.matchPendingInitial = null;
          return loadMatchMessages(againInitial2);
        }
        state.matchPendingInitial = null;
        throw e;
      });
  }
  function fillMatchGap(matchId, cursor, prevMax, pagesLeft) {
    if (!state.match || String(state.match.match_id) !== String(matchId) ||
        cursor <= prevMax) return Promise.resolve(cursor <= prevMax);
    if (pagesLeft <= 0) {
      setStatus(els.matchStatus,
        'Sehr viele neue Nachrichten: Ein Teil dazwischen konnte nicht geladen werden. Bitte Chat erneut öffnen.', true);
      return Promise.resolve(false);
    }
    return api('/messages?match_id=' + encodeURIComponent(matchId) +
      '&before_id=' + encodeURIComponent(cursor),
      { timeoutMs: 8000 }).then(function (data) { /*137*/
        if (!state.match || String(state.match.match_id) !== String(matchId)) return false;
        if (!Array.isArray(data.messages)) throw unexpectedError();
        var list = data.messages;
        if (!list.length) return false;
        mergeMatchMessages(list);
        renderMatchMessages(false);
        var ids = list.map(function (m) { return num(m && m.id); })
          .filter(function (n) { return n != null; });
        if (!ids.length) return false;
        if (list.length < 50) return true;
        var nextCursor = Math.min.apply(null, ids);
        if (nextCursor >= cursor) return false; /* kein Fortschritt */
        return fillMatchGap(matchId, nextCursor, prevMax, pagesLeft - 1);
      }).catch(function (e) {
        if (state.match && String(state.match.match_id) === String(matchId)) {
          setStatus(els.matchStatus,
            'Ein Teil der neuen Nachrichten konnte nicht geladen werden: ' +
            e.message, true);
        }
        return false;
      });
  }
  function loadOlderMatch(btn) {
    if (!state.match) return;
    var matchId = state.match.match_id;
    var oldest = state.matchOldestFetchedId != null
      ? state.matchOldestFetchedId
      : state.matchMessages.length ? state.matchMessages[0].id : null;
    if (oldest == null) return;
    withBusy('match-older', btn, 'Lädt …', function () {
      return api('/messages?match_id=' + encodeURIComponent(matchId) +
        '&before_id=' + encodeURIComponent(oldest),
        { timeoutMs: 8000 }).then(function (data) { /*137*/
          if (!state.match || String(state.match.match_id) !== String(matchId)) return;
          if (!Array.isArray(data.messages)) throw unexpectedError();
          var list = data.messages;
          var progressed = list.some(function (m) {
            var idn = num(m && m.id);
            return idn != null && idn < num(oldest);
          });
          state.matchHasOlder = (typeof data.has_more === 'boolean'
            ? data.has_more : list.length >= 50) && progressed &&
            list.length > 0;
          mergeMatchMessages(list);
          renderMatchMessages('keep');
          /* Snapshot 62: Jetzt geladene ältere Ungelesene dürfen
             als gelesen zählen (siehe Schutz in markMatchRead). */
          markMatchRead();
        });
    }).catch(function (e) { toast(e.message); });
  }
  function renderMatchMessages(forceScroll) {
    var box = els.matchMessages;
    var keepPos = forceScroll === 'keep';
    var wasNear = (!keepPos && forceScroll) || state.matchNearBottom ||
      box.scrollHeight - box.scrollTop - box.clientHeight < 90;
    var prevHeight = box.scrollHeight, prevTop = box.scrollTop;
    var prevIds = {}; /* 119/7308 */
    box.querySelectorAll('.flvc-msg-row').forEach(function (r) {
      if (r.dataset && r.dataset.msgId) prevIds[r.dataset.msgId] = true;
    });
    var savedPlayback = captureVoicePlayback(box); /* 4947 */
    var savedFocus = captureFocus(box); /* 116/7047 */
    state.renderedDayKey = chatDayKey(); /* 119/7304 */
    box.replaceChildren();
    if (state.matchHasOlder &&
        (state.matchMessages.length ||
         state.matchOldestFetchedId != null)) {
      var older = el('button', 'flvc-btn ghost flvc-older', 'Ältere laden');
      older.type = 'button';
      older.addEventListener('click', function () { loadOlderMatch(older); });
      box.appendChild(older);
    }
    if (!state.matchMessages.length) {
      var empty = el('div', 'flvc-chat-empty');
      empty.appendChild(el('span', 'big', '💬'));
      empty.appendChild(el('div', null,
        '💘 Ihr habt ein Match! Schreib die erste Nachricht.'));
      /*146 Eisbrecher: antippen fuellt nur das Feld,
        gesendet wird erst von dir (kein Auto-Senden).*/
      var ice146 = el('div', 'flvc-ice146');
      ['Hi! Schön, dass wir ein Match haben 😊',
       'Was machst du am liebsten am Wochenende?',
       'Kaffee oder Tee? ☕'].forEach(function (text146) {
        var chip146 = el('button', 'flvc-btn ghost', text146);
        chip146.type = 'button';
        chip146.addEventListener('click', function () {
          var ui146 = textUi('match');
          if (!ui146.input || ui146.input.disabled) return;
          ui146.input.value = text146;
          saveTextDraft('match'); syncTextUi('match');
          ui146.input.focus();
        });
        ice146.appendChild(chip146);
      });
      empty.appendChild(ice146);
      box.appendChild(empty);
      els.matchJump.hidden = true; /* 119/7308 */
      restoreFocus(box, savedFocus); /* 116/7047 */
      return;
    }
    var lastMineId = null;
    state.matchMessages.forEach(function (m) { if (isTrue(m.mine)) lastMineId = m.id; });
    var lastDay = '';
    var prevMatch145 = null; /*145 Gruppierung wie Gruppe*/
    state.matchMessages.forEach(function (m) {
      var day = dayLabel(m.created_at);
      var newDay145 = !!(day && day !== lastDay);
      if (newDay145) {
        lastDay = day;
        box.appendChild(el('div', 'flvc-day', day));
      }
      var mine145 = isTrue(m.mine);
      var grouped145 = false;
      if (prevMatch145 && !newDay145 &&
          isTrue(prevMatch145.mine) === mine145) {
        var tp145 = parseDate(prevMatch145.created_at);
        var tn145 = parseDate(m.created_at);
        grouped145 = !!(tp145 && tn145 && tn145 - tp145 >= 0 &&
          tn145 - tp145 <= 300000);
      }
      prevMatch145 = m;
      var row = el('div', 'flvc-msg-row one145' +
        (mine145 ? ' mine' : '') + (grouped145 ? ' grouped' : ''));
      row.dataset.msgId = String(m.id); /* 119/7308 */
      row.dataset.textId = String(m.text_id != null ? m.text_id : m.id); /*153/12006*/
      row.appendChild(avatar(mine145
        ? (state.myPerson || { display_name: 'Du' })
        : state.match.user, !mine145 && !grouped145));
      var wrap = el('div', 'flvc-msg-wrap');
      /*145: Name steht oben im Kopf, je Bubble nur fuer SR.*/
      wrap.appendChild(el('p', 'flvc-msg-who flvc-msg-who-1to1',
        mine145 ? 'Du' : nameOf(state.match.user)));
      var matchActs145 = null;
      if (m.kind === 'voice') {
        var voiceBox = el('div', 'flvc-msg flvc-msg-voice');
        voiceBox.appendChild(el('span', 'flvc-voice-meta',
          '🎙️ Sprachnachricht · ' + voiceDurationLabel(m.duration_ms)));
        voiceBox.appendChild(voicePlayer146(m.audio_url,
          m.duration_ms,
          'Sprachnachricht, Dauer ' +
          voiceDurationLabel(m.duration_ms), function () {
            setStatus(els.matchStatus,
              'Sprachnachricht konnte nicht abgespielt werden. Bitte erneut laden.', true);
          })); /*146 Wellenform echt*/
        var vActions = el('div', 'flvc-voice-actions');
        if (isTrue(m.mine)) {
          vActions.appendChild(smallBtn('🗑️ Löschen', 'ghost',
            function (b) { deleteVoiceMessage(m, b); }));
        } else {
          vActions.appendChild(smallBtn('🚩 Melden', 'ghost',
            function () {
              openReport({ kind: 'match',
                userId: state.match.user.id,
                name: nameOf(state.match.user), voiceId: m.voice_id });
            }));
          vActions.appendChild(smallBtn('⛔ Blockieren', 'ghost',
            function () {
              var conv = state.match;
              confirmAction('Person blockieren?',
                '„' + nameOf(conv.user) + '“ wird blockiert. Match/Folgen enden. Aufheben: Freunde → Blockiert.' /* 133 */,
                'Ja, blockieren', function () {
                  return blockPerson({ kind: 'match',
                    userId: conv.user.id, name: nameOf(conv.user) });
                });
            }));
        }
        voiceBox.appendChild(vActions);
        matchActs145 = vActions; /*145*/
        wrap.appendChild(voiceBox);
      } else {
        /* 130/8406: Text-Bubble wie Voice: eigene loeschen,
           fremde melden/blockieren (vorher gar keine Aktion). */
        var textBox = el('div', 'flvc-msg', cleanMessageText(m.body));
        if (m.edited_at || isTrue(m.edited)) textBox.appendChild(
          el('span', 'flvc-edited155', ' (bearbeitet)')); /*155/13128*/
        var tActions = el('div', 'flvc-voice-actions');
        if (isTrue(m.mine)) {
          tActions.appendChild(smallBtn('🗑️ Löschen', 'ghost',
            function (b) { deleteTextMessage('match', m, b); }));
        } else {
          tActions.appendChild(smallBtn('🚩 Melden', 'ghost',
            function () {
              openReport({ kind: 'match',
                userId: state.match.user.id,
                name: nameOf(state.match.user),
                messageId: validId(m.id), textId: validId(m.id) });
            }));
          tActions.appendChild(smallBtn('⛔ Blockieren', 'ghost',
            function () {
              var conv = state.match;
              confirmAction('Person blockieren?',
                '„' + nameOf(conv.user) + '“ wird blockiert. Match/Folgen enden. Aufheben: Freunde → Blockiert.' /* 133 */,
                'Ja, blockieren', function () {
                  return blockPerson({ kind: 'match',
                    userId: conv.user.id, name: nameOf(conv.user) });
                });
            }));
        }
        if (tActions.childNodes.length) {
          textBox.appendChild(tActions);
          matchActs145 = tActions; /*145*/
        }
        wrap.appendChild(textBox);
      }
      var time = el('p', 'flvc-msg-time', timeLabel(m.created_at));
      if (isTrue(m.mine) && String(m.id) === String(lastMineId)) {
        time.appendChild(document.createTextNode(' · '));
        var readAtValid = !!parseDate(m.read_at); /* 3358 */
        time.appendChild(el('span', readAtValid ? 'flvc-read-state' : '',
          readAtValid ? '✓✓ Gelesen' : '✓ Gesendet'));
      }
      wrap.appendChild(time);
      row.appendChild(wrap);
      if (matchActs145) {
        var mMenu145 = msgActions145('match', m.id, matchActs145,
          mine145 ? 'dir' : nameOf(state.match.user));
        if (mMenu145) row.appendChild(mMenu145);
      }
      box.appendChild(row);
    });
    var grew = state.matchMessages.some(function (m) {
      return !prevIds[String(m.id)];
    }); /* 119/7308 */
    if (keepPos) {
      box.scrollTop = prevTop + (box.scrollHeight - prevHeight);
    } else if (wasNear) {
      box.scrollTop = box.scrollHeight;
      state.matchNearBottom = true;
      els.matchJump.hidden = true;
    } else {
      box.scrollTop = prevTop; /* 115/6947 kein Scroll-Sprung */
      if (grew && !forceScroll) els.matchJump.hidden = false;
    }
    restoreVoicePlayback(box, savedPlayback); /* 4947 */
    restoreFocus(box, savedFocus); /* 116/7047 */
  }
  els.matchMessages.addEventListener('scroll', function () {
    var box = els.matchMessages;
    state.matchNearBottom =
      box.scrollHeight - box.scrollTop - box.clientHeight < 90;
    if (state.matchNearBottom) els.matchJump.hidden = true;
  });
  els.matchJump.addEventListener('click', function () {
    els.matchMessages.scrollTop = els.matchMessages.scrollHeight;
    state.matchNearBottom = true;
    els.matchJump.hidden = true;
    markMatchRead();
  });

  /* ================= Freunde-Chat (4541–4550) =================
     1:1 nur zwischen gegenseitigen Freunden, Text + Voice
     (Composer unten), kein Emoji-/Bild-Senden.
     Vertrag: GET /chat-rooms/friend-voice?user_id=<id>
       -> {voice_messages:[{id,sender_id,receiver_id,duration_ms,
           audio_url:/api/chat-rooms/friend-voice/<id>/audio,
           created_at,read_at,mine}]}
     POST /chat-rooms/friend-voice {user_id,client_msg_id,
       audio:{mime,data_base64,duration_ms}} -> {voice_message}
     DELETE /chat-rooms/friend-voice/<id> (nur eigene)
     POST /chat-rooms/friend-voice/read {user_id}
     Server muss Mutual/Block/Bann/18+ selbst pruefen; Frontend
     prueft frisch und zeigt Fehler ehrlich (kein Fake-Erfolg). */

  /* 4549: Freunde-Threads (Postfach + Ungelesen) nur vom Server.
     Kein Stadt-/Standort-Feld, blockierte/selbst raus, Erfolg
     nur bei echter threads-Liste. */
  function applyFriendThreads(data) {
    var blocked = blockedIdSet();
    var seen = Object.create(null);
    state.friendThreads = (Array.isArray(data.threads)
      ? data.threads : []).filter(function (t) {
      var uid = t && t.user ? validId(t.user.id != null
        ? t.user.id : t.user.user_id) : null;
      /* 5048: ID-Konflikt (Thread/user/verschachtelt) oder
         unberechtigt auf Thread-Ebene = kein Freunde-Voice. */
      if (uid == null || seen[String(uid)] || blocked[String(uid)] ||
          (state.myId != null && String(uid) === String(state.myId)) ||
          conflictingIds([uid, t.user.id, t.user.user_id,
            t.user_id, t.friend_id, t.other_user_id]) ||
          nestedIdConflict(t.user, uid) ||
          explicitlyIneligible(t) || explicitlyIneligible(t.user) ||
          ageOutOfRange(t) || ageOutOfRange(t.user))
        return false;
      /* 4642: Explizit nicht gegenseitig = kein Freunde-Direkt-
         Voice (Thread/Badge raus), fehlendes Flag bestaetigt
         erst der erfolgreiche Server-Thread-Ladevorgang. */
      if (['mutual', 'is_mutual', 'is_friend'].some(function (k) {
            return (k in t && t[k] != null && !isTrue(t[k])) ||
              (t.user && k in t.user && t.user[k] != null &&
               !isTrue(t.user[k]));
          }) || nestedOptOut(t, 'mutual')) return false;
      t.mutualConfirmed = ['mutual', 'is_mutual', 'is_friend']
        .some(function (k) {
          return isTrue(t[k]) || (t.user && isTrue(t.user[k]));
        });
      seen[String(uid)] = true;
      t.user = Object.assign({}, t.user, { id: uid, user_id: uid });
      t.unread_count = count(t.unread_count) || 0;
      return true;
    });
    state.friendBadgePlus = isTrue(data.has_more);
    state.friendUnread = state.friendThreads.reduce(function (s, t) {
      return s + (count(t.unread_count) || 0);
    }, 0);
    state.friendThreadsError = null;
    /*146/10033: Umbenannt waehrend Freunde-Chat offen =
      Name/Avatar oben frisch, ohne Re-Render/Flackern.*/
    if (state.friend && state.friend.user && els.friendView &&
        !els.friendView.hidden) {
      var freshFriend146 = state.friendThreads.filter(
        function (t) {
          return t.user && String(t.user.id) ===
            String(state.friend.user.id);
        })[0];
      if (freshFriend146 &&
          (nameOf(freshFriend146.user) !==
            nameOf(state.friend.user) ||
           /*153: nur @name/Avatar gewechselt = Kopf trotzdem
             frisch, sonst alter @name/altes Bild oben. */
           usernameLabel(freshFriend146.user.username) !==
             usernameLabel(state.friend.user.username) ||
           str(freshFriend146.user.avatar_url) !==
             str(state.friend.user.avatar_url))) {
        state.friend.user = Object.assign({},
          state.friend.user, freshFriend146.user);
        els.friendName.textContent = nameOf(freshFriend146.user);
        els.friendName.title = nameOf(freshFriend146.user);
        /*149/10324: Meta (@name) + Titel-Aria mit umbenennen
          (wie Match 148), sonst alter Name oben fuer SR. */
        if (state.friend.mutualConfirmed) {
          els.friendMeta.textContent =
            usernameLabel(freshFriend146.user.username) || '';
          els.friendMeta.title = els.friendMeta.textContent;
        } /*153*/
        if (els.friendName.parentElement)
          els.friendName.parentElement.setAttribute('aria-label',
            'Profil von ' + nameOf(freshFriend146.user) +
            ' anzeigen');
        if (els.friendAva) { /*148/10234 Aria mit*/
          els.friendAva.replaceChildren(
            avatar(freshFriend146.user, false, true));
          els.friendAva.setAttribute('aria-label',
            'Profil von ' + nameOf(freshFriend146.user) +
            ' anzeigen');
          els.friendAva.title = 'Profil von ' +
            nameOf(freshFriend146.user) + ' anzeigen';
        }
        syncTextUi('friend'); /*155 Platzhalter/Titel neuer Name*/
      }
    }
    updateInboxBadge();
    if (state.tab === 'rooms' && els.listView && !els.listView.hidden)
      renderRooms(); /* 114/6847 */
  }
  function loadFriendThreads() {
    var seq = ++state.friendThreadsSeq;
    return apiGetShared('/chat-rooms/friend-voice', { timeoutMs: 8000, maxAttempt: 1 }) /*139*/.then(function (data) {
      if (seq !== state.friendThreadsSeq) return;
      if (!Array.isArray(data.threads)) throw new Error(
        'Freunde-Chats konnten nicht geladen werden (unerwartete Server-Antwort).');
      applyFriendThreads(data);
      if (state.tab === 'inbox' && els.inboxView &&
          !els.inboxView.hidden) {
        if (state.inboxLoaded) renderInbox();
        else if (state.datingProfile !== undefined &&
            !datingActive(state.datingProfile))
          renderInboxLocked(state.datingProfile);
      }
    }).catch(function (e) {
      if (seq !== state.friendThreadsSeq) return;
      state.friendThreadsError = e.message;
      if (state.friendThreads == null) state.friendThreads = [];
      if (state.tab === 'rooms' && els.listView && !els.listView.hidden)
        renderRooms(); /* 114/6847 */
      /* 100/5445: Fehler auch sichtbar machen (Altstand bleibt). */
      if (state.tab === 'inbox' && els.inboxView &&
          !els.inboxView.hidden) {
        if (state.inboxLoaded) renderInbox();
        else if (state.datingProfile !== undefined &&
            !datingActive(state.datingProfile))
          renderInboxLocked(state.datingProfile);
      }
    });
  }
  function renderFriendThreads(body) {
    var threads = state.friendThreads || [];
    if (!threads.length && !state.friendThreadsError) return;
    body.appendChild(sectionHead('Freunde-Chats')); /*144*/
    if (state.friendThreadsError && !threads.length) {
      body.appendChild(errorBox(
        'Freunde-Chats konnten nicht geladen werden: ' +
        state.friendThreadsError, loadFriendThreads));
      return;
    }
    if (state.friendThreadsError && threads.length) {
      body.appendChild(el('p', 'flvc-note',
        'Aktualisieren hat nicht geklappt: ' +
        safeUserMessage(state.friendThreadsError) +
        ' Angezeigt wird der letzte bekannte Stand.'));
    }
    var q = els.inboxSearch
      ? foldSearchText(normalizeSearchQuery(els.inboxSearch.value)) : '';
    var unreadOnly = !!(els.inboxUnreadOnly && els.inboxUnreadOnly.checked);
    var archivedHiddenFriend155 = 0;
    var shown = threads.filter(function (t) {
      var prefFriend155 = chatPref153(
        chatPrefKey153('single', t.user.id));
      /*155/13132/13137 wie Match-Liste oben. */
      if (!q && prefFlags153(prefFriend155).archived) {
        archivedHiddenFriend155++; return false;
      }
      if (unreadOnly && !(count(t.unread_count) > 0) &&
          !prefFriend155.u) return false;
      if (!q) return true;
      return foldQueryMatch([nameOf(t.user),
        usernameLabel(t.user.username), t.preview_text,
        draftPreview('friend', t.user.id)], q); /* 126+133 */
    });
    if (!shown.length) {
      body.appendChild(el('p', 'flvc-note',
        archivedHiddenFriend155 && !q && !unreadOnly
          ? '📦 Alle Freunde-Chats archiviert – in Chats → Archiv.'
          : 'Kein Freunde-Chat passt zu deiner Suche.'));
      return;
    }
    shown.forEach(function (t) {
      var unread = count(t.unread_count) || 0;
      var row = el('button', 'flvc-inbox-row flvc-wa-row'); /* 133 kompakt */
      row.type = 'button';
      row.appendChild(avatar(t.user));
      var main = el('div', 'flvc-inbox-main');
      main.appendChild(el('div', 'flvc-inbox-name', nameOf(t.user)));
      var inboxFriendDraft = draftPreview('friend', t.user.id); /* 133 */
      main.appendChild(el('div',
        'flvc-inbox-preview' + (inboxFriendDraft ? ' draft' : '') +
          (unread ? ' unread' : ''),
        inboxFriendDraft ||
          cleanDisplayText(t.preview_text, 90) ||
          (t.last_at ? '🎙️ Sprachnachricht' : ''))); /* 138 */
      row.appendChild(main);
      var side = el('div', 'flvc-inbox-side');
      var inboxPref153 = chatPref153(
        chatPrefKey153('single', t.user.id));
      side.appendChild(el('div',
        'flvc-wa-time' + (unread ? ' unread' : ''),
        waTime(t.last_at))); /* 116/7041 */
      prefSide153(side, inboxPref153, unread); /*153*/
      row.appendChild(side);
      row.setAttribute('aria-label', 'Freunde-Chat mit ' +
        nameOf(t.user) + (unread ? ', ' + unread + ' ungelesen' : '') +
        prefAria153(inboxPref153) + /*153*/
        (inboxFriendDraft ? ', Entwurf vorhanden' : '')); /* 133 */
      row.addEventListener('click', function () {
        openFriendVoice(t.user, { serverThread: true, mutual: !!t.mutualConfirmed });
      });
      body.appendChild(row);
    });
    if (archivedHiddenFriend155 && !q)
      body.appendChild(el('p', 'flvc-note',
        '📦 ' + archivedHiddenFriend155 +
        (archivedHiddenFriend155 === 1
          ? ' Freunde-Chat archiviert'
          : ' Freunde-Chats archiviert') +
        ' – in Chats → Archiv.')); /*155/13132*/
    if (state.friendBadgePlus) {
      body.appendChild(el('p', 'flvc-note',
        'Zeigt höchstens deine 100 neuesten Freunde-Chats.'));
    }
  }
  function isMutualFriend(userId) {
    return !!(state.friends && Array.isArray(state.friends.friends) &&
      state.friends.friends.some(function (x) {
        /* 5048: Konflikt/unberechtigt/blockiert ist kein Mutual. */
        return x && !conflictingIds([x.user_id, x.id]) &&
          String(x.user_id != null ? x.user_id : x.id) ===
            String(userId) && !nestedOptOut(x, 'mutual') &&
          !explicitlyIneligible(x) && !ageOutOfRange(x) &&
          !blockedIdSet()[String(userId)];
      }));
  }
  function openFriendVoice(person, opts) {
    var pid = validId(person &&
      (person.user_id != null ? person.user_id : person.id));
    if (pid == null || conflictingIds([person && person.user_id,
          person && person.id]) || nestedIdConflict(person, pid) ||
        explicitlyIneligible(person) || ageOutOfRange(person) ||
        (state.myId != null && String(pid) === String(state.myId))) {
      toast('Dieser Freunde-Chat konnte nicht sicher geöffnet werden.');
      return;
    }
    if (blockedIdSet()[String(pid)]) {
      toast('Diese Person ist blockiert. Der Freunde-Chat ist geschlossen.');
      loadFriends(); return;
    }
    if (!isMutualFriend(pid) && !(opts && opts.mutual) &&
        !(opts && opts.serverThread)) {
      toast('Nachrichten gehen nur mit gegenseitigen Freunden. Ihr müsst euch gegenseitig folgen.');
      loadFriends(); return;
    }
    clearMarked153(chatPrefKey153('single', pid)); /*153*/
    stopVoiceRecording(true, 'friend'); discardVoicePreview('friend');
    /* 4642: Server-Thread allein oeffnet nur den Ladevorgang;
       Aufnehmen/Senden erst nach Mutual-Bestaetigung (Freunde-
       Liste, Thread-Flag oder erfolgreicher Server-Ladevorgang,
       der Mutual serverseitig prueft). */
    state.friendReturnTab = (opts && opts.returnTab) ||
      (state.tab === 'rooms' ? 'rooms' : 'friends'); /* 114/6841 */
    state.friend = { serverThread: !!(opts && opts.serverThread),
      mutualConfirmed: isMutualFriend(pid) || !!(opts && opts.mutual),
      user: Object.assign({}, person, { id: pid, user_id: pid }) };
    restoreTextDraft('friend'); /* 127/8103 */
    state.friendMessages = []; state.friendNearBottom = true;
    state.friendReadSentId = 0;
    state.friendTextReadSentId = 0; /* 129/8305 Alt-ID sperrt Read nicht */
    els.friendName.textContent = nameOf(person);
    els.friendName.title = nameOf(person); /*145 Ellipsis*/
    if (els.friendName.parentElement)
      els.friendName.parentElement.setAttribute('aria-label',
        'Profil von ' + nameOf(person) + ' anzeigen'); /* 119/7302 */
    if (els.friendAva) { /* 119/7302 s. Match-Kopf */
      els.friendAva.replaceChildren(avatar(person, false, true)); /*145*/
      els.friendAva.setAttribute('aria-label',
        'Profil von ' + nameOf(person) + ' anzeigen');
      els.friendAva.title = 'Profil von ' + nameOf(person) + ' anzeigen';
    }
    /* 100x: „Ihr seid Freunde“ erst nach Mutual-Bestaetigung. */
    els.friendMeta.textContent = state.friend.mutualConfirmed
      ? (usernameLabel(person.username) || '')
      : 'Wird geprüft …'; /* 138/9227 kein Freunde-Satz */
    els.friendMeta.title = els.friendMeta.textContent; /*153*/
    els.friendMessages.replaceChildren(
      loadingBox('Lädt …', function () { loadFriendMessages(true); })); /*139*/
    setStatus(els.friendStatus, '');
    els.friendJump.hidden = true;
    syncVoiceUi();
    setView('friend');
    syncTextUi('friend'); /*145 Entwurf-Hoehe sichtbar messen*/
    window.scrollTo(0, 0);
    loadFriendMessages(true).then(startFriendPolling, startFriendPolling);
  }
  function closeFriendVoice(clearDraft) {
    /* 129/8307: wie closeMatch - Gone/Block loescht Draft. */
    if (clearDraft) clearTextDraft('friend');
    else parkTextDraft('friend'); /* 127/8103 */
    state.friendReadSentId = 0; /* 129/8305 */
    state.friendTextReadSentId = 0;
    stopVoiceRecording(true, 'friend'); discardVoicePreview('friend');
    stopFriendPolling();
    if (els.friendAva) els.friendAva.replaceChildren();
    state.friend = null; state.friendMessages = [];
    if (els.friendJump) els.friendJump.hidden = true;
    if (els.friendStatus) setStatus(els.friendStatus, '');
    syncVoiceUi();
  }
  function friendGone(message) {
    toast(message ||
      'Dieser Freunde-Chat ist nicht mehr verfügbar (keine gegenseitigen Freunde mehr oder blockiert).');
    closeFriendVoice(true); /* 129/8307 */
    showTab('friends');
  }
  function startFriendPolling() {
    stopFriendPolling();
    state.friendPollTimer = setInterval(function () {
      if (Date.now() < state.pollBackoffUntil) return; /* 98/5245 */
      if (document.visibilityState !== 'visible') return;
      if (!state.friend || !els.friendView || els.friendView.hidden) return;
      loadFriendMessages(false).catch(function () {});
    }, 4000);
  }
  function stopFriendPolling() {
    if (state.friendPollTimer) {
      clearInterval(state.friendPollTimer);
      state.friendPollTimer = null;
    }
  }
  function mergeFriendMessages(list) {
    var byId = Object.create(null);
    state.friendMessages.forEach(function (m) { byId[String(m.id)] = m; });
    var changed = false;
    var friendId = state.friend && state.friend.user
      ? state.friend.user.id : null;
    list.forEach(function (m) {
      if (!m || (validId(m.id) == null &&
          !(m.kind === 'text' && validId(m.text_id) != null))) return;
      var rawSenderIds = senderIdCandidates(m);
      if (conflictingIds(rawSenderIds)) return;
      var senderIds = rawSenderIds
        .map(function (v) { return v == null ? null : validId(v); })
        .filter(function (v) { return v != null; });
      var senderId = senderIds.length ? senderIds[0] : null;
      if (rawSenderIds.some(function (v) { return v != null; })) {
        if (senderId == null) return;
        var fromMe = state.myId != null &&
          String(senderId) === String(state.myId);
        var fromFriend = friendId != null &&
          String(senderId) === String(friendId);
        if (!fromMe && !fromFriend) return; /* kein Dritter */
        /* 100x: Absender = Freund ist nie „mine“ (s. Match). */
        if (fromFriend) m = Object.assign({}, m, { mine: false });
        else if (state.myId != null)
          m = Object.assign({}, m, { mine: fromMe });
      } else if (!isTrue(m.mine) && m.mine !== false) return;
      if (!isTrue(m.mine) &&
          (explicitlyIneligible(m) || ageOutOfRange(m))) return;
      if (m.read_at != null && !parseDate(m.read_at))
        m = Object.assign({}, m, { read_at: null });
      var isVoice = m.kind === 'voice' || !!m.voice ||
        m.duration_ms != null || m.audio_url != null;
      if (isVoice) {
        var vid = validId(m.voice_id != null ? m.voice_id : m.id);
        var dur = count(m.duration_ms);
        if (vid == null || dur == null || dur < 500 || dur > 120000 ||
            (str(m.audio_url) !==
              '/api/chat-rooms/friend-voice/' + vid + '/audio' &&
             str(m.audio_url) !==
              API + '/chat-rooms/friend-voice/' + vid + '/audio')) return;
        m = Object.assign({}, m, { kind: 'voice', voice_id: vid,
          id: 'v' + vid, body: '',
          audio_url: API + '/chat-rooms/friend-voice/' +
            encodeURIComponent(vid) + '/audio' }); /* 101/5545 */
      }
      if ((!isVoice && !str(m.body).trim()) ||
          isTrue(m.deleted) || isTrue(m.moderated)) {
        if (byId[String(m.id)]) {
          delete byId[String(m.id)];
          state.friendMessages = state.friendMessages.filter(
            function (x) { return String(x.id) !== String(m.id); });
          changed = true;
        }
        return;
      }
      var old = byId[String(m.id)];
      if (old) {
        if (!!old.read_at !== !!m.read_at ||
            str(old.body) !== str(m.body) ||
            str(old.edited_at) !== str(m.edited_at) || /*155/13128*/
            isTrue(old.mine) !== isTrue(m.mine) || old.kind !== m.kind) {
          Object.assign(old, m); changed = true;
        }
      } else {
        byId[String(m.id)] = m;
        state.friendMessages.push(m);
        changed = true;
      }
    });
    var seen = Object.create(null);
    state.friendMessages = state.friendMessages.filter(function (m) {
      if (seen[String(m.id)]) return false;
      seen[String(m.id)] = true; return true;
    });
    state.friendMessages.sort(function (a, b) {
      var da = parseDate(a.created_at), db = parseDate(b.created_at);
      if (da && db && da.getTime() !== db.getTime())
        return da.getTime() - db.getTime();
      /* 121/7508: numerisch, sonst steht v10 vor v2. */
      return (num(a.voice_id != null ? a.voice_id : a.id) || 0) -
        (num(b.voice_id != null ? b.voice_id : b.id) || 0);
    });
    return changed;
  }
  function loadFriendText(fid) {
    return api('/chat-rooms/friend-text?user_id=' +
      encodeURIComponent(fid)).then(function (data) {
      if (!state.friend || String(state.friend.user.id) !== String(fid))
        return false;
      var list = Array.isArray(data.text_messages) ? data.text_messages
        : Array.isArray(data.messages) ? data.messages : null;
      if (!list) throw unexpectedError(); /* 127 kaputt != leer */
      return mergeFriendMessages(list.map(function (m) {
        return Object.assign({}, m, { kind: 'text',
          text_id: m.id, id: 't' + m.id });
      }));
    });
  }
  function markFriendRead() {
    if (!state.friend || !state.friendNearBottom) return;
    var latest = 0;
    state.friendMessages.forEach(function (m) {
      if (m.kind === 'voice' && !isTrue(m.mine) && !m.read_at &&
          num(m.voice_id) > latest) latest = num(m.voice_id);
    });
    var latestText = 0;
    state.friendMessages.forEach(function (m) {
      if (m.kind === 'text' && !isTrue(m.mine) && !m.read_at &&
          num(m.text_id) > latestText) latestText = num(m.text_id);
    });
    if ((!latest || latest <= state.friendReadSentId) &&
        (!latestText || latestText <= (state.friendTextReadSentId || 0)))
      return;
    state.friendReadSentId = Math.max(state.friendReadSentId, latest);
    state.friendTextReadSentId = Math.max(
      state.friendTextReadSentId || 0, latestText);
    var fid = state.friend.user.id;
    if (latestText) api('/chat-rooms/friend-text/read',
      { method: 'POST', body: { user_id: idNum(fid) } })
      .catch(function () {
        if (state.friend && String(state.friend.user.id) === String(fid))
          state.friendTextReadSentId = 0;
      });
    if (!latest) return;
    api('/chat-rooms/friend-voice/read', { method: 'POST',
      body: { user_id: idNum(fid) } }).then(function () {
      /* Lokalen Ungelesen-Stand nur nach Server-Erfolg senken. */
      (state.friendThreads || []).forEach(function (t) {
        if (t && t.user && String(t.user.id) === String(fid)) t.unread_count = 0;
      });
      state.friendUnread = (state.friendThreads || []).reduce(
        function (s, t) { return s + (count(t.unread_count) || 0); }, 0);
      updateInboxBadge();
      if (state.friends) {
        state.friends.friends.forEach(function (x) {
          if (String(x.user_id) === String(fid)) {
            x.voice_unread_count = 0; x.unread_voice_count = 0;
            x.voice_unread = 0;
          }
        });
      }
    }).catch(function () {
      if (state.friend && String(state.friend.user.id) === String(fid))
        state.friendReadSentId = 0;
    });
  }
  function loadFriendMessages(initial) {
    if (!state.friend) return Promise.resolve();
    var fid = state.friend.user.id;
    if (blockedIdSet()[String(fid)] ||
        (!isMutualFriend(fid) && !state.friend.mutualConfirmed &&
         !state.friend.serverThread)) {
      friendGone();
      return Promise.resolve();
    }
    if (state.friendPolling) return Promise.resolve();
    state.friendPolling = true;
    /* 127/8103+8110: Text+Voice PARALLEL, ein Render erst mit
       beiden Staenden (vorher Leer-Flash, dann Text hinterher;
       Voice-Fehler versteckte vorhandenen Text komplett). */
    var textPromise = loadFriendText(fid).then(function (tChanged) {
      return { changed: !!tChanged };
    }, function (e) { return { error: e }; });
    return Promise.all([
      api('/chat-rooms/friend-voice?user_id=' +
        encodeURIComponent(fid)).then(function (data) {
        var list = Array.isArray(data.voice_messages)
          ? data.voice_messages
          : Array.isArray(data.voice) ? data.voice
          : Array.isArray(data.messages) ? data.messages : null;
        if (!list) throw new Error(
          'Sprachnachrichten konnten nicht geladen werden (unerwartete Server-Antwort).');
        return list;
      }, function (e) { return { __voiceError: e }; }),
      textPromise
    ]).then(function (pair) {
      if (!state.friend || String(state.friend.user.id) !== String(fid))
        return;
      var voiceError = pair[0] && pair[0].__voiceError;
      var textError = pair[1] && pair[1].error;
      var gateError = [voiceError, textError].filter(function (e) {
        return e && (e.status === 403 || e.status === 404);
      })[0];
      if (gateError) {
        friendGone(gateError.message ||
          'Dieser Freunde-Chat ist gerade nicht verfügbar.');
        return;
      }
      var changed = !!(pair[1] && pair[1].changed);
      if (!voiceError || !textError) {
        /* 4642/127: Voice- ODER Text-Thread vom Server =
           Mutual serverseitig bestaetigt (Teilfehler sperrt
           die andere Nachrichtenart nicht falsch zu). */
        state.friend.mutualConfirmed = true;
        els.friendMeta.textContent =
          usernameLabel(state.friend.user.username) || ''; /* 138 */
        if (!voiceError)
          changed = mergeFriendMessages(pair[0]) || changed;
      }
      if (voiceError && textError) throw voiceError;
      setStatus(els.friendStatus, voiceError
        ? 'Sprachnachrichten konnten nicht aktualisiert werden: ' +
          voiceError.message + ' Textnachrichten sind aktuell.'
        : textError
        ? 'Textnachrichten konnten nicht aktualisiert werden: ' +
          textError.message + ' Sprachnachrichten sind aktuell.'
        : '', !!(voiceError || textError));
      syncVoiceUi();
      if (initial || changed) renderFriendMessages(initial);
      if (initial || state.friendNearBottom) markFriendRead();
    }).catch(function (e) {
      if (!state.friend || String(state.friend.user.id) !== String(fid))
        return;
      if (initial) {
        els.friendMessages.replaceChildren(errorBox(e.message,
          function () {
            els.friendMessages.replaceChildren(
              loadingBox('Lädt …', function () { /*142*/
                loadFriendMessages(true).catch(function () {}); }));
            loadFriendMessages(true).catch(function () {});
          }));
      } else setStatus(els.friendStatus, e.message, true);
      throw e;
    }).then(function () { state.friendPolling = false; },
      function (e) { state.friendPolling = false; throw e; });
  }
  function renderFriendMessages(forceScroll) {
    var box = els.friendMessages;
    var wasNear = forceScroll || state.friendNearBottom ||
      box.scrollHeight - box.scrollTop - box.clientHeight < 90;
    var prevIds = {}; /* 119/7308 */
    box.querySelectorAll('.flvc-msg-row').forEach(function (r) {
      if (r.dataset && r.dataset.msgId) prevIds[r.dataset.msgId] = true;
    });
    state.renderedDayKey = chatDayKey(); /* 119/7304 */
    var prevTop = box.scrollTop; /* 115/6947 */
    var savedPlayback = captureVoicePlayback(box); /* 4947 */
    var savedFocus = captureFocus(box); /* 116/7047 */
    box.replaceChildren();
    if (!state.friendMessages.length) {
      var empty = el('div', 'flvc-chat-empty');
      empty.appendChild(el('span', 'big', '💬'));
      empty.appendChild(el('div', null,
        'Noch keine Nachrichten.')); /*144 kurz*/
      box.appendChild(empty);
      els.friendJump.hidden = true; /* 119/7308 */
      restoreFocus(box, savedFocus); /* 116/7047 */
      return;
    }
    var lastMineId = null;
    state.friendMessages.forEach(function (m) {
      if (isTrue(m.mine)) lastMineId = m.id;
    });
    var lastDay = '';
    var prevFriend145 = null; /*145 Gruppierung wie Gruppe*/
    state.friendMessages.forEach(function (m) {
      var day = dayLabel(m.created_at);
      var newDayF145 = !!(day && day !== lastDay);
      if (newDayF145) {
        lastDay = day;
        box.appendChild(el('div', 'flvc-day', day));
      }
      var mineF145 = isTrue(m.mine);
      var groupedF145 = false;
      if (prevFriend145 && !newDayF145 &&
          isTrue(prevFriend145.mine) === mineF145) {
        var tpF145 = parseDate(prevFriend145.created_at);
        var tnF145 = parseDate(m.created_at);
        groupedF145 = !!(tpF145 && tnF145 && tnF145 - tpF145 >= 0 &&
          tnF145 - tpF145 <= 300000);
      }
      prevFriend145 = m;
      var row = el('div', 'flvc-msg-row one145' +
        (mineF145 ? ' mine' : '') + (groupedF145 ? ' grouped' : ''));
      row.dataset.msgId = String(m.id); /* 119/7308 */
      row.dataset.textId = String(m.text_id != null ? m.text_id : m.id); /*153/12006*/
      row.appendChild(avatar(mineF145
        ? (state.myPerson || { display_name: 'Du' })
        : state.friend.user, !mineF145 && !groupedF145));
      var wrap = el('div', 'flvc-msg-wrap');
      wrap.appendChild(el('p', 'flvc-msg-who flvc-msg-who-1to1',
        mineF145 ? 'Du' : nameOf(state.friend.user))); /*145*/
      var friendActs145 = null;
      if (m.kind === 'voice') {
        var voiceBox = el('div', 'flvc-msg flvc-msg-voice');
        voiceBox.appendChild(el('span', 'flvc-voice-meta',
          '🎙️ Sprachnachricht · ' + voiceDurationLabel(m.duration_ms)));
        voiceBox.appendChild(voicePlayer146(m.audio_url,
          m.duration_ms,
          'Sprachnachricht, Dauer ' +
          voiceDurationLabel(m.duration_ms), function () {
            setStatus(els.friendStatus,
              'Sprachnachricht konnte nicht abgespielt werden. Bitte erneut laden.', true);
          })); /*146 Wellenform echt*/
        var vActions = el('div', 'flvc-voice-actions');
        if (isTrue(m.mine)) {
          vActions.appendChild(smallBtn('🗑️ Löschen', 'ghost',
            function (b) { deleteFriendVoiceMessage(m, b); }));
        } else {
          vActions.appendChild(smallBtn('🚩 Melden', 'ghost',
            function () {
              openReport({ kind: 'friend',
                userId: state.friend.user.id,
                name: nameOf(state.friend.user), voiceId: m.voice_id });
            }));
          vActions.appendChild(smallBtn('⛔ Blockieren', 'ghost',
            function () {
              var conv = state.friend;
              confirmAction('Person blockieren?',
                '„' + nameOf(conv.user) + '“ wird blockiert. Folgen/Chat enden. Aufheben: Freunde → Blockiert.' /* 133 */,
                'Ja, blockieren', function () {
                  return blockPerson({ kind: 'friend',
                    userId: conv.user.id, name: nameOf(conv.user) });
                });
            }));
        }
        voiceBox.appendChild(vActions);
        friendActs145 = vActions; /*145*/
        wrap.appendChild(voiceBox);
      } else {
        /* 130/8404: Text-Bubble wie Voice (s. Match). */
        var fTextBox = el('div', 'flvc-msg', cleanMessageText(m.body));
        if (m.edited_at || isTrue(m.edited)) fTextBox.appendChild(
          el('span', 'flvc-edited155', ' (bearbeitet)')); /*155/13128*/
        var fActions = el('div', 'flvc-voice-actions');
        if (isTrue(m.mine)) {
          fActions.appendChild(smallBtn('🗑️ Löschen', 'ghost',
            function (b) { deleteTextMessage('friend', m, b); }));
        } else {
          fActions.appendChild(smallBtn('🚩 Melden', 'ghost',
            function () {
              openReport({ kind: 'friend',
                userId: state.friend.user.id,
                name: nameOf(state.friend.user),
                textId: validId(m.text_id != null ? m.text_id : m.id) });
            }));
          fActions.appendChild(smallBtn('⛔ Blockieren', 'ghost',
            function () {
              var conv = state.friend;
              confirmAction('Person blockieren?',
                '„' + nameOf(conv.user) + '“ wird blockiert. Folgen/Chat enden. Aufheben: Freunde → Blockiert.' /* 133 */,
                'Ja, blockieren', function () {
                  return blockPerson({ kind: 'friend',
                    userId: conv.user.id, name: nameOf(conv.user) });
                });
            }));
        }
        if (fActions.childNodes.length) {
          fTextBox.appendChild(fActions);
          friendActs145 = fActions; /*145*/
        }
        wrap.appendChild(fTextBox);
      }
      var time = el('p', 'flvc-msg-time', timeLabel(m.created_at));
      if (isTrue(m.mine) && String(m.id) === String(lastMineId)) {
        time.appendChild(document.createTextNode(' · '));
        var readAtValid = !!parseDate(m.read_at);
        time.appendChild(el('span', readAtValid ? 'flvc-read-state' : '',
          readAtValid ? '✓✓ Gelesen' : '✓ Gesendet'));
      }
      wrap.appendChild(time);
      row.appendChild(wrap);
      if (friendActs145) {
        var fMenu145 = msgActions145('friend', m.id, friendActs145,
          mineF145 ? 'dir' : nameOf(state.friend.user));
        if (fMenu145) row.appendChild(fMenu145);
      }
      box.appendChild(row);
    });
    if (wasNear) {
      box.scrollTop = box.scrollHeight;
      state.friendNearBottom = true;
      els.friendJump.hidden = true;
    } else {
      box.scrollTop = prevTop; /* 115/6947 kein Scroll-Sprung */
      if (!forceScroll && state.friendMessages.some(function (m) {
            return !prevIds[String(m.id)];
          })) els.friendJump.hidden = false; /* 119/7308 */
    }
    restoreVoicePlayback(box, savedPlayback); /* 4947 */
    restoreFocus(box, savedFocus); /* 116/7047 */
  }
  /* 130/8404+8406: eigene Textnachricht loeschen (Freund:
     DELETE friend-text/:id Bestand, Match: DELETE
     match-text/:id neu im Backend), Erfolg nur mit Echo. */
  function deleteTextMessage(kind, m, btn) {
    var textId = validId(kind === 'friend'
      ? (m.text_id != null ? m.text_id : m.id) : m.id);
    if (textId == null) { toast('Diese Nachricht konnte nicht sicher zugeordnet werden.'); return; }
    confirmAction('Nachricht löschen?',
      'Diese Textnachricht wird für beide entfernt.',
      'Ja, löschen', function () {
        return api('/chat-rooms/' + kind + '-text/' +
          encodeURIComponent(textId),
          { method: 'DELETE', timeoutMs: 8000 }) /*140/9414*/
          .then(function (data) {
            if (!actionIdMatches(data,
                  ['deleted_text_id', 'deleted_id', 'text_id', 'id'],
                  textId))
              throw actionMismatchError();
            if (kind === 'friend') {
              state.friendMessages = state.friendMessages.filter(
                function (x) { return String(x.id) !== String(m.id); });
              renderFriendMessages(false);
            } else {
              state.matchMessages = state.matchMessages.filter(
                function (x) { return String(x.id) !== String(m.id); });
              renderMatchMessages(false);
            }
            toast(isTrue(data.already_deleted)
              ? 'Nachricht war schon gelöscht.'
              : 'Nachricht gelöscht.');
          });
      });
  }
  function deleteFriendVoiceMessage(m, btn) {
    confirmAction('Sprachnachricht löschen?',
      'Diese Sprachnachricht wird für beide entfernt.',
      'Ja, löschen', function () {
        return api('/chat-rooms/friend-voice/' +
          encodeURIComponent(m.voice_id),
          { method: 'DELETE', timeoutMs: 8000 }) /*140/9415*/
          .then(function (data) {
            if (!actionIdMatches(data,
                  ['deleted_voice_id', 'deleted_id', 'voice_id', 'id'],
                  m.voice_id)) /* 5047 */
              throw actionMismatchError();
            state.friendMessages = state.friendMessages.filter(
              function (x) { return String(x.id) !== String(m.id); });
            renderFriendMessages(false);
            toast(isTrue(data.already_deleted)
              ? 'Sprachnachricht war schon gelöscht.'
              : 'Sprachnachricht gelöscht.');
          });
      });
  }
  if (els.friendMessages) {
    els.friendMessages.addEventListener('scroll', function () {
      var box = els.friendMessages;
      state.friendNearBottom =
        box.scrollHeight - box.scrollTop - box.clientHeight < 90;
      if (state.friendNearBottom) els.friendJump.hidden = true;
    });
  }
  if (els.friendJump) {
    els.friendJump.addEventListener('click', function () {
      els.friendMessages.scrollTop = els.friendMessages.scrollHeight;
      state.friendNearBottom = true;
      els.friendJump.hidden = true;
      markFriendRead();
    });
  }

  /* Aufnahme (MediaRecorder), Vorschau, Senden nur mit
     Server-Bestätigung. Text laeuft ueber den Composer unten. */
  /* 4446: Nur ein Audio gleichzeitig (Voice-Bubbles + Vorschau). */
  /* 4947: Re-Render (Polling/neue Nachricht) darf eine laufende
     Sprachnachricht nicht abbrechen und den Fokus nicht klauen:
     spielendes/fokussiertes Audio merken, danach gleiches Audio
     (kanonische src) an gleicher Stelle fortsetzen/fokussieren. */
  function captureVoicePlayback(container) {
    if (!container) return null;
    var audios = container.querySelectorAll('audio');
    var focusedOnly = null;
    for (var i = 0; i < audios.length; i++) {
      var a = audios[i];
      if (!a.getAttribute('src')) continue;
      /* 5046: Spielendes Audio gewinnt gegen ein nur
         fokussiertes (pausiertes) davor im Verlauf. */
      /*146: Fokus steht auf Play/Wellenform des Players,
        nicht auf dem versteckten Audio-Element.*/
      var vp146 = a.closest ? a.closest('.flvc-vp146') : null;
      var focusKind146 = a === document.activeElement ? 'audio'
        : vp146 && vp146.contains(document.activeElement)
        ? (document.activeElement.classList &&
           document.activeElement.classList.contains('flvc-vp-wave')
           ? 'wave'
           : document.activeElement.classList &&
             document.activeElement.classList.contains(
               'flvc-x152-speed') ? 'speed' : 'play') : null;
      if (!a.paused) {
        return { src: a.getAttribute('src'), time: a.currentTime || 0,
                 playing: true, focused: !!focusKind146,
                 focusKind: focusKind146,
                 rate153: a.playbackRate }; /*153 Tempo*/
      }
      if (focusKind146 && !focusedOnly) {
        focusedOnly = { src: a.getAttribute('src'),
          time: a.currentTime || 0, playing: false, focused: true,
          focusKind: focusKind146,
          rate153: a.playbackRate }; /*153 Tempo*/
      }
    }
    return focusedOnly;
  }
  function restoreVoicePlayback(container, saved) {
    if (!container || !saved) return;
    var audios = container.querySelectorAll('audio');
    for (var i = 0; i < audios.length; i++) {
      var a = audios[i];
      if (a.getAttribute('src') !== saved.src) continue;
      /*153: Tempo ueberlebt Re-Render (Polling), Knopf zeigt
        denselben Stand statt wieder 1x zu behaupten. */
      if ([1, 1.5, 2].indexOf(saved.rate153) !== -1) {
        try { a.preservesPitch = true; } catch (e153) {}
        a.playbackRate = saved.rate153;
        var vp153 = a.closest ? a.closest('.flvc-vp146') : null;
        var sp153 = vp153 && vp153.querySelector('.flvc-x152-speed');
        if (sp153) {
          sp153.textContent =
            String(saved.rate153).replace('.', ',') + '×';
          sp153.setAttribute('aria-label',
            'Tempo der Sprachnachricht: aktuell ' +
            sp153.textContent +
            '. Tippen wechselt 1×, 1,5×, 2×');
          sp153.title = sp153.getAttribute('aria-label');
        }
      }
      /* 119/7306: preload=none – Seek vor Metadaten ging auf
         manchen Geraeten auf 0 zurueck (Playback-Neustart). */
      var seek = function () {
        try {
          /* 122/7608: nie hinter das Ende seeken (ended +
             Neustart statt Fortsetzen). */
          var dur = a.duration;
          a.currentTime = isFinite(dur) && dur > 0
            ? Math.min(saved.time, Math.max(0, dur - 0.05))
            : saved.time;
        } catch (e) {}
      };
      if (saved.time > 0 && a.readyState === 0)
        a.addEventListener('loadedmetadata', seek, { once: true });
      else seek();
      if (saved.focused) {
        var vpR = a.closest ? a.closest('.flvc-vp146') : null;
        var focusEl = saved.focusKind === 'wave' && vpR
          ? vpR.querySelector('.flvc-vp-wave')
          : saved.focusKind === 'speed' && vpR
          ? vpR.querySelector('.flvc-x152-speed')
          : saved.focusKind === 'play' && vpR
          ? vpR.querySelector('.flvc-vp-play') : a;
        if (focusEl) {
          try { focusEl.focus({ preventScroll: true }); }
          catch (e) { focusEl.focus(); }
        }
      }
      if (saved.playing) {
        var pr = a.play();
        if (pr && pr.catch) pr.catch(function () {});
      }
      return;
    }
  }

  /*146/10035: Echter Voice-Player mit Wellenform.
    Balken kommen aus den dekodierten Audio-Daten dieser
    Sprachnachricht (WebAudio), nie erfunden/Zufall.
    Laden erst sichtbar/Play (kein Datenberg in der Liste),
    Cache je Audio-URL (gedeckelt). Dekodieren geht nicht
    (Codec/Browser): ehrlich flache Linie + Hinweis, die
    Wiedergabe ueber das echte Audio-Element geht weiter.
    Play/Pause, Seek per Tipp/Tastatur, Zeit echt. */
  /*147: Fokus-Schluessel aus der GANZEN Quelle (Hash),
    nicht nur Praefix - Data-URLs teilen den Anfang. */
  function voiceSrcKey147(src) {
    var h147 = 5381;
    for (var i147 = 0; i147 < src.length; i147++)
      h147 = ((h147 << 5) + h147 + src.charCodeAt(i147)) | 0;
    return src.length + ':' + (h147 >>> 0).toString(36);
  }
  var voicePeaksCache146 = Object.create(null);
  var voicePeaksKeys146 = [];
  var voiceAudioCtx146 = null;
  function voicePeaks146(src) {
    /*149/10326: Cache-Schluessel ist der Hash der ganzen
      Quelle - lange Data-URLs (TEST-Voice) wurden sonst bei
      jedem Re-Render neu gefetcht/dekodiert. Gedeckelt
      wie bisher (60), kein Base64-Berg als Schluessel. */
    var h149 = 2166136261;
    for (var i149 = 0; i149 < src.length; i149++)
      h149 = Math.imul(h149 ^ src.charCodeAt(i149), 16777619);
    var cacheKey149 = voiceSrcKey147(src) + ':' +
      (h149 >>> 0).toString(36); /*149 Doppel-Hash*/
    if (voicePeaksCache146[cacheKey149])
      return voicePeaksCache146[cacheKey149];
    /*147: kein Endlos-Pending - Fetch-Timeout 10 s,
      Groessenlimit 8 MB, Decode-Timeout 8 s. Danach
      ehrlich flache Linie, Wiedergabe geht weiter. */
    var ctrl147 = typeof AbortController !== 'undefined'
      ? new AbortController() : null;
    var fetchTimer147 = ctrl147 ? setTimeout(function () {
      try { ctrl147.abort(); } catch (e147) {}
    }, 10000) : null;
    var job = fetch(src, { credentials: 'same-origin',
        signal: ctrl147 ? ctrl147.signal : undefined })
      .then(function (r) {
        if (fetchTimer147) clearTimeout(fetchTimer147);
        if (!r.ok) throw new Error('audio ' + r.status);
        var len147 = Number(r.headers &&
          r.headers.get && r.headers.get('content-length'));
        if (len147 > 8 * 1024 * 1024)
          throw new Error('audio too large');
        return r.arrayBuffer();
      }).then(function (buf) {
        if (buf.byteLength > 8 * 1024 * 1024)
          throw new Error('audio too large');
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) throw new Error('no webaudio');
        if (!voiceAudioCtx146) voiceAudioCtx146 = new AC();
        if (voiceAudioCtx146.state === 'suspended' &&
            voiceAudioCtx146.resume)
          voiceAudioCtx146.resume().catch(function () {});
        return Promise.race([
          voiceAudioCtx146.decodeAudioData(buf),
          new Promise(function (_, reject147) {
            setTimeout(function () {
              reject147(new Error('decode timeout'));
            }, 8000);
          })]);
      }).then(function (decoded) {
        /*153: alle Kanaele - nur rechts hoerbares Audio war
          sonst ehrlich flach, obwohl Stimme da ist. */
        var chans153 = [];
        for (var c153 = 0;
             c153 < (decoded.numberOfChannels || 1); c153++)
          chans153.push(decoded.getChannelData(c153));
        var ch = chans153[0];
        /*149/10326: ceil statt floor - der Audio-Schwanz
          hinter 36*floor fehlte sonst in der Wellenform. */
        var bars = 36, peaks = [], per = Math.max(1,
          Math.ceil(ch.length / bars));
        for (var i = 0; i < bars; i++) {
          var max = 0, start = i * per;
          var step = Math.max(1, Math.floor(per / 64));
          for (var j = start; j < Math.min(ch.length, start + per);
               j += step) {
            for (var c2 = 0; c2 < chans153.length; c2++) {
              var v = Math.abs(chans153[c2][j]);
              if (v > max) max = v;
            }
          }
          peaks.push(max);
        }
        var top = Math.max.apply(null, peaks) || 1;
        return peaks.map(function (v) {
          return Math.max(0.06, Math.sqrt(v / top));
        });
      });
    job.catch(function () {
      if (fetchTimer147) clearTimeout(fetchTimer147);
    });
    voicePeaksCache146[cacheKey149] = job;
    voicePeaksKeys146.push(cacheKey149);
    if (voicePeaksKeys146.length > 60)
      delete voicePeaksCache146[voicePeaksKeys146.shift()];
    job.catch(function () {
      /*153: verdraengter alter Job loescht nie den neueren
        Cache-Eintrag derselben Quelle. */
      if (voicePeaksCache146[cacheKey149] === job)
        delete voicePeaksCache146[cacheKey149];
    });
    return job;
  }
  function voicePlayer146(src, durationMs, label, onError) {
    var wrap = el('div', 'flvc-vp146');
    var audio = document.createElement('audio');
    audio.preload = 'none';
    audio.className = 'flvc-vp-audio';
    audio.setAttribute('aria-hidden', 'true');
    audio.tabIndex = -1;
    bindVoiceAudio(audio);
    audio.src = src;
    var play = el('button', 'flvc-vp-play');
    play.type = 'button';
    play.dataset.focusKey = 'vp-play:' + voiceSrcKey147(src);
    play.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5Z"/></svg>';
    var wave = el('div', 'flvc-vp-wave');
    wave.tabIndex = 0;
    wave.setAttribute('role', 'slider');
    wave.setAttribute('aria-label',
      'Position: ' + label); /*153 Absender/Dauer fuer SR*/
    wave.setAttribute('aria-valuemin', '0');
    wave.setAttribute('aria-valuemax', '100');
    wave.setAttribute('aria-valuenow', '0');
    wave.dataset.focusKey = 'vp-wave:' + voiceSrcKey147(src);
    var bars = [];
    for (var i = 0; i < 36; i++) {
      var bar = el('span', 'flvc-vp-bar pending');
      bar.style.height = '12%'; /*153 pending = flach, kein Fake*/
      wave.appendChild(bar); bars.push(bar);
    }
    wave.title = 'Wellenform lädt …'; /*153 ehrlich pending*/
    var time = el('span', 'flvc-vp-time',
      '0:00 / ' + voiceDurationLabel(durationMs));
    /*153/11994 Tempo sofort im Player (nicht erst 2-s-Scan
      der 152-Extras: kein Layout-Sprung, kein fehlender
      Knopf). Scan erkennt ihn und legt keinen zweiten an. */
    var speed153 = el('button', 'flvc-x152-btn flvc-x152-speed',
      '1×');
    speed153.type = 'button';
    speed153.dataset.focusKey = 'vp-speed:' + voiceSrcKey147(src);
    speed153.setAttribute('aria-label',
      'Tempo der Sprachnachricht: aktuell 1×. ' +
      'Tippen wechselt 1×, 1,5×, 2×');
    speed153.title = speed153.getAttribute('aria-label');
    speed153.addEventListener('click', function () {
      var rates153 = [1, 1.5, 2];
      var i153 = rates153.indexOf(audio.playbackRate);
      try { audio.preservesPitch = true; } catch (e153) {}
      audio.playbackRate = rates153[(i153 + 1) % 3];
      speed153.textContent =
        String(audio.playbackRate).replace('.', ',') + '×';
      speed153.setAttribute('aria-label',
        'Tempo der Sprachnachricht: aktuell ' +
        speed153.textContent +
        '. Tippen wechselt 1×, 1,5×, 2×');
      speed153.title = speed153.getAttribute('aria-label');
    });
    var waveState = 'pending', pendingSeek = null;
    function dur() {
      return isFinite(audio.duration) && audio.duration > 0
        ? audio.duration : (count(durationMs) || 0) / 1000;
    }
    function fmt(sec) {
      sec = Math.max(0, Math.floor(sec || 0));
      return Math.floor(sec / 60) + ':' +
        String(sec % 60).padStart(2, '0');
    }
    function sync() {
      var d = dur(), ratio = d > 0
        ? Math.min(1, (audio.currentTime || 0) / d) : 0;
      bars.forEach(function (b, idx) {
        b.classList.toggle('on', (idx + 0.5) / bars.length <= ratio);
      });
      wave.setAttribute('aria-valuenow',
        String(Math.round(ratio * 100)));
      wave.setAttribute('aria-valuetext',
        fmt(audio.currentTime) + ' von ' + fmt(d));
      time.textContent = fmt(audio.currentTime) + ' / ' + fmt(d);
      var playing = !audio.paused && !audio.ended;
      play.innerHTML = playing
        ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3.6v14H7Zm6.4 0H17v14h-3.6Z"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5Z"/></svg>';
      play.setAttribute('aria-label',
        (playing ? 'Pause: ' : 'Abspielen: ') + label);
      play.setAttribute('aria-pressed', playing ? 'true' : 'false');
    }
    function loadWave() {
      if (waveState !== 'pending') return;
      if (!wrap.isConnected && waveState === 'pending' &&
          !audio.paused) { /*149: Play laeuft, laden ok*/ }
      else if (!wrap.isConnected) return; /*149/10326*/
      waveState = 'loading';
      voicePeaks146(src).then(function (peaks) {
        waveState = 'ready';
        wave.removeAttribute('title'); /*153 geladen*/
        peaks.forEach(function (v, idx) {
          if (bars[idx]) {
            bars[idx].style.height =
              Math.round(12 + v * 88) + '%';
            bars[idx].classList.remove('pending');
          }
        });
        sync();
      }).catch(function () {
        waveState = 'failed';
        bars.forEach(function (b) {
          b.style.height = '12%';
          b.classList.remove('pending');
          b.classList.add('flat');
        });
        wave.title = 'Wellenform nicht verfügbar';
        sync();
      });
    }
    function seekRatio(ratio) {
      ratio = Math.max(0, Math.min(1, ratio));
      loadWave();
      if (isFinite(audio.duration) && audio.duration > 0) {
        try {
          audio.currentTime = Math.min(
            ratio * audio.duration,
            Math.max(0, audio.duration - 0.05));
        } catch (e) {}
        sync();
      } else {
        pendingSeek = ratio;
        audio.preload = 'metadata';
        try { audio.load(); } catch (e) {}
      }
    }
    play.addEventListener('click', function () {
      loadWave();
      if (!audio.paused && !audio.ended) { audio.pause(); return; }
      if (audio.ended) { try { audio.currentTime = 0; } catch (e) {} }
      var pr = audio.play();
      if (pr && pr.catch) pr.catch(function () {
        if (onError) onError();
        sync();
      });
    });
    wave.addEventListener('click', function (ev) {
      var rect = wave.getBoundingClientRect();
      if (rect.width > 0)
        seekRatio((ev.clientX - rect.left) / rect.width);
    });
    wave.addEventListener('keydown', function (ev) {
      var d = dur(), cur = d > 0 ? (audio.currentTime || 0) / d : 0;
      if (ev.key === 'ArrowRight') {
        ev.preventDefault(); seekRatio(cur + 0.1);
      } else if (ev.key === 'ArrowLeft') {
        ev.preventDefault(); seekRatio(cur - 0.1);
      } else if (ev.key === 'Home') {
        ev.preventDefault(); seekRatio(0);
      } else if (ev.key === 'End') {
        ev.preventDefault(); seekRatio(1);
      } else if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault(); play.click();
      }
    });
    ['play', 'pause', 'ended', 'timeupdate', 'seeked',
     'durationchange'].forEach(function (evName) {
      audio.addEventListener(evName, sync);
    });
    audio.addEventListener('loadedmetadata', function () {
      if (pendingSeek != null) {
        var ratio = pendingSeek; pendingSeek = null;
        seekRatio(ratio);
      }
      sync();
    });
    audio.addEventListener('error', function () {
      if (audio.getAttribute('src') && onError) onError();
      sync();
    });
    if (typeof IntersectionObserver !== 'undefined') {
      var io = new IntersectionObserver(function (entries) {
        /*149/10326: Re-Render entfernt Player oft vor dem
          Sichtbarwerden - Observer dann beenden statt
          ewig zu halten / fuer losgeloesten Player laden. */
        if (!wrap.isConnected) { io.disconnect(); return; }
        if (entries.some(function (e) { return e.isIntersecting; })) {
          io.disconnect(); loadWave();
        }
      }, { rootMargin: '120px' });
      io.observe(wrap);
    }
    wrap.appendChild(play);
    wrap.appendChild(wave);
    wrap.appendChild(time);
    wrap.appendChild(speed153); /*153 Tempo*/
    wrap.dataset.x152 = '1'; /*152-Scan: kein zweiter Knopf*/
    wrap.appendChild(audio);
    sync();
    return wrap;
  }
  function bindVoiceAudio(audio) {
    if (!audio || audio.dataset.flvcVoiceBound) return audio;
    audio.dataset.flvcVoiceBound = '1';
    audio.addEventListener('play', function () {
      document.querySelectorAll('#flv-chat-root audio').forEach(
        function (other) {
          /* 119/7306: Anruf-Audio ist kein Voice-Playback. */
          if (other !== audio && other.id !== 'flvc-match-call-audio')
            other.pause();
        });
    });
    return audio;
  }
  function voiceDurationLabel(ms) {
    var sec = Math.max(0, Math.round((count(ms) || 0) / 1000));
    return Math.floor(sec / 60) + ':' +
      String(sec % 60).padStart(2, '0');
  }
  /* 4347: Ein Recorder für Raum + Dating-Match. Ziel steht in
     voiceRecordingTarget/voicePreviewData.kind – Aufnahme oder
     Vorschau wechselt nie den Chat. */
  function voiceUi(kind) {
    return kind === 'friend' ? {
      record: els.friendVoiceRecord, timer: els.friendVoiceTimer,
      cancel: els.friendVoiceCancel, preview: els.friendVoicePreview,
      previewAudio: els.friendVoicePreviewAudio,
      previewInfo: els.friendVoicePreviewInfo,
      send: els.friendVoiceSend, discard: els.friendVoiceDiscard
    } : kind === 'room' ? {
      record: els.roomVoiceRecord, timer: els.roomVoiceTimer,
      cancel: els.roomVoiceCancel, preview: els.roomVoicePreview,
      previewAudio: els.roomVoicePreviewAudio,
      previewInfo: els.roomVoicePreviewInfo,
      send: els.roomVoiceSend, discard: els.roomVoiceDiscard
    } : {
      record: els.voiceRecord, timer: els.voiceTimer,
      cancel: els.voiceCancel, preview: els.voicePreview,
      previewAudio: els.voicePreviewAudio,
      previewInfo: els.voicePreviewInfo,
      send: els.voiceSend, discard: els.voiceDiscard
    };
  }
  function voiceTargetCurrent(kind, id) {
    if (state.sessionLost) return false; /* 99/5344 */
    /* 4447: Gate bei Aufnahme UND Senden frisch – Raum-Bann/
       Nicht-Mitglied und blockiertes/aufgehobenes Match
       schliessen Voice sofort, Server prueft zusaetzlich. */
    if (kind === 'room') {
      /* 4941: Admin auch ohne joined (Moderations-Ansicht). */
      return !!(state.room && String(state.room.id) === String(id) &&
        roomVoiceGateOpen(state.room));
    }
    if (kind === 'friend') {
      /* 4543: frisch Mutual + nicht blockiert, sonst kein Voice. */
      return !!(state.friend && state.friend.user &&
        String(state.friend.user.id) === String(id) &&
        (isMutualFriend(id) || state.friend.mutualConfirmed) &&
        !blockedIdSet()[String(id)]);
    }
    return !!(state.match && String(state.match.match_id) === String(id) &&
      datingActive(state.datingProfile) &&
      !(state.match.user &&
        blockedIdSet()[String(state.match.user.id)]) &&
      Array.isArray(state.inbox) && state.inbox.some(function (c) {
        return String(c.match_id) === String(id) && c.user &&
          state.match.user &&
          String(c.user.id) === String(state.match.user.id);
      }));
  }
  /* 4641: Gate verloren (Raum-Bann/kein Teilnehmer, Block,
     Match/Freundschaft weg, Dating aus) stoppt eine laufende
     Aufnahme und verwirft die Vorschau sofort – nicht erst
     beim Senden. Kein Fake-Erfolg, nichts wird gesendet. */
  function dropVoiceIfGateLost() {
    var recTarget = state.voiceRecordingTarget;
    /* 124/7808: Gate-Verlust auch waehrend des Stopps -
       sonst wurde die Vorschau still verworfen statt ehrlich. */
    if (recTarget && (state.voiceRecorder || state.voiceStopping) &&
        !voiceTargetCurrent(recTarget.kind, recTarget.id)) {
      stopVoiceRecording(true, recTarget.kind);
      toast('Aufnahme verworfen – Sprachnachrichten sind hier nicht verfügbar (z. B. gesperrt oder blockiert).');
    }
    var preview = state.voicePreviewData;
    /* 5041: Laufendes Senden nicht als verworfen melden. */
    if (preview && !state.busy['voice-send'] &&
        !voiceTargetCurrent(preview.kind, preview.targetId)) {
      discardVoicePreview(preview.kind);
      toast('Vorschau verworfen – Sprachnachrichten sind hier nicht verfügbar (z. B. gesperrt oder blockiert). Es wurde nichts gesendet.');
    }
  }
  /* 119/7305: Leiste waechst/schrumpft (Timer/Vorschau) –
     wer unten war, bleibt unten statt unter die Leiste zu
     rutschen. rAF = erst nach dem Layout der neuen Hoehe. */
  function scrollChatBottomIfNear(kind) {
    var box = kind === 'room' ? els.messages
      : kind === 'friend' ? els.friendMessages : els.matchMessages;
    var view = kind === 'room' ? els.chatView
      : kind === 'friend' ? els.friendView : els.matchView;
    var near = kind === 'room' ? state.nearBottom
      : kind === 'friend' ? state.friendNearBottom
      : state.matchNearBottom;
    if (!box || !near || (view && view.hidden)) return;
    var go = function () { box.scrollTop = box.scrollHeight; };
    if (window.requestAnimationFrame) window.requestAnimationFrame(go);
    else go();
  }
  function syncVoiceUi() {
    dropVoiceIfGateLost();
    ['room', 'match', 'friend'].forEach(function (kind) {
      var ui = voiceUi(kind);
      var recording = !!(state.voiceRecorder &&
        state.voiceRecordingTarget &&
        state.voiceRecordingTarget.kind === kind);
      /* 119/7306: Stopp ist async – bis zum stop-Event ist
         die Aufnahme noch nicht Vorschau und nicht neu startbar. */
      var stopping = !!(state.voiceStopping &&
        state.voiceRecordingTarget &&
        state.voiceRecordingTarget.kind === kind);
      var preview = !!(state.voicePreviewData &&
        state.voicePreviewData.kind === kind);
      var roomBlocked = kind === 'room'
        ? !roomVoiceGateOpen(state.room) /* 4941: Admin frei */
        : kind === 'friend'
        ? !!(state.voicePending || !state.friend || !state.friend.user ||
            !voiceTargetCurrent('friend', state.friend.user.id))
        : !!(state.voicePending || !state.match ||
            !voiceTargetCurrent('match', state.match.match_id));
      if (ui.record) {
        /* 99/5348: Aufnahme/Pending in einer anderen Leiste
           sperrt diese ehrlich (kein toter aktiver Knopf). */
        var otherBusy = !recording && !stopping && !!(state.voiceRecorder ||
          state.voiceStopping ||
          (state.voicePending && state.voicePendingKind !== kind));
        ui.record.disabled = !!state.busy['voice-send'] || roomBlocked ||
          !!state.busy['admin-room-join'] || otherBusy || stopping ||
          !!(state.voicePending && !recording);
        /* 114/6846: runder Mikro-Knopf wie WhatsApp, Zustand
           per Icon + aria-label + Puls-Klasse, Timer daneben. */
        /*144: SVG statt Emoji, nur bei Zustandswechsel tauschen
          (syncVoiceUi laeuft oft - kein Flackern/Neuzeichnen).*/
        var icon144 = recording ? 'stop'
          : stopping ? 'wait'
          : state.busy['admin-room-join'] && kind === 'room' ? 'wait'
          : state.voicePending && state.voicePendingKind === kind
          ? 'wait' : 'mic';
        if (ui.record.dataset.icon144 !== icon144) {
          ui.record.dataset.icon144 = icon144;
          ui.record.innerHTML = icon144 === 'stop'
            ? '<svg class="flvc-btn-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg>'
            : icon144 === 'wait'
            ? '<svg class="flvc-btn-svg flvc-spin144" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9"/></svg>'
            : '<svg class="flvc-btn-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 15a3.5 3.5 0 0 0 3.5-3.5v-5a3.5 3.5 0 1 0-7 0v5A3.5 3.5 0 0 0 12 15Z"/><path d="M17.5 11.5a.75.75 0 0 1 1.5 0 7 7 0 0 1-6.25 6.96V21h2.5a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5H11.25v-2.54A7 7 0 0 1 5 11.5a.75.75 0 0 1 1.5 0 5.5 5.5 0 0 0 11 0Z"/></svg>';
        }
        ui.record.setAttribute('aria-label', recording
          ? 'Aufnahme stoppen'
          : kind === 'room' && roomBlocked && state.room &&
              isTrue(state.room.room_banned)
            ? 'Sprachnachricht nicht möglich: du bist hier gesperrt'
          : kind === 'room' && roomBlocked
            ? 'Sprachnachricht nicht möglich: nur Teilnehmer' /*153/KI14*/
          : stopping ? 'Aufnahme wird beendet'
          : state.voicePending && state.voicePendingKind === kind
          ? 'Mikrofon wird geöffnet'
          : otherBusy ? 'Aufnahme läuft in einem anderen Chat'
          : preview ? 'Neue Sprachnachricht aufnehmen ' +
              '(ersetzt die Vorschau erst nach Aufnahmestart)'
          : 'Sprachnachricht aufnehmen'); /*153*/
        ui.record.title = ui.record.getAttribute('aria-label');
        ui.record.classList.toggle('recording', recording);
        ui.record.setAttribute('aria-pressed',
          recording ? 'true' : 'false');
      }
      if (ui.timer) ui.timer.hidden = !recording && !stopping;
      /* 5041: Mikrofon-Pending abbrechbar statt haengender UI.
         119/7306: auch waehrend des Stopps verwerfbar. */
      if (ui.cancel) ui.cancel.hidden = !recording && !stopping &&
        !(state.voicePending && state.voicePendingKind === kind);
      if (ui.preview) ui.preview.hidden = !preview || recording;
      if (ui.send) { ui.send.disabled =
        !preview || !!state.busy['voice-send'] || roomBlocked;
        ui.send.title = state.busy['voice-send']
          ? 'Sprachnachricht wird gesendet'
          : roomBlocked ? 'Sprachnachricht hier nicht möglich'
          : 'Sprachnachricht senden'; } /*155*/
      /* 4942: Waehrend des Sendens Vorschau nicht verwerfbar –
         sonst 'geloescht', aber Server sendet sie trotzdem. */
      if (ui.discard) ui.discard.disabled = !!state.busy['voice-send'];
      syncTextUi(kind); /* 127/8103-8105 Text-Gate wie Voice */
    });
  }
  function stopVoiceStream() {
    if (state.voiceStream) {
      state.voiceStream.getTracks().forEach(function (tr) { tr.stop(); });
      state.voiceStream = null;
    }
    clearInterval(state.voiceTimerInt); state.voiceTimerInt = null;
  }
  function stopVoiceRecording(discard, kind) {
    if (kind && state.voiceRecordingTarget &&
        state.voiceRecordingTarget.kind !== kind) return;
    var rec = state.voiceRecorder;
    var targetKind = kind || (state.voiceRecordingTarget &&
      state.voiceRecordingTarget.kind);
    if (discard) {
      state.voiceGen++; state.voicePending = false;
      state.voicePendingKind = null;
      state.voiceStopping = false; state.voiceStopRequestedAt = 0;
      state.voiceStoppingRec = null;
    }
    if (!rec) {
      /* 124/7808: Zweiter Stopp waehrend Stopp laeuft (finale
         Chunks ab 119,5 s / Doppel-Tipp) darf den Stream nicht
         vor dem stop-Event killen (letztes Stueck Stimme weg). */
      if (!discard && state.voiceStopping) { syncVoiceUi(); return; }
      if (discard) state.voiceRecordingTarget = null;
      stopVoiceStream(); syncVoiceUi();
      if (discard && targetKind) scrollChatBottomIfNear(targetKind);
      return;
    }
    state.voiceRecorder = null;
    if (discard) { state.voiceChunks = []; state.voiceRecordingTarget = null; }
    else if (!state.voiceStopping) {
      /* 119/7306: Dauer zaehlt bis zum Stopp-Klick, nicht bis
         zum (evtl. spaeten) stop-Event – sonst wurde eine
         1:59,5-Aufnahme als "zu lang" verworfen. */
      state.voiceStopping = true;
      state.voiceStoppingRec = rec; /* 119/7306 */
      state.voiceStopRequestedAt = Date.now();
    }
    try { if (rec.state !== 'inactive') rec.stop(); } catch (e) {}
    if (!discard) {
      /* 120/7408: Bleibt das stop-Event aus (Recorder haengt),
         hing die Leiste fuer immer im Stopp-Zustand (Mikro-Knopf
         tot). Nach 5 s ehrlich verwerfen statt Fake-Warten. */
      var stopRec = rec, stopGen = state.voiceGen;
      setTimeout(function () {
        if (state.voiceStoppingRec !== stopRec ||
            stopGen !== state.voiceGen) return;
        state.voiceGen++;
        state.voiceStopping = false; state.voiceStopRequestedAt = 0;
        state.voiceStoppingRec = null; state.voiceChunks = [];
        state.voiceRecordingTarget = null;
        stopVoiceStream(); syncVoiceUi();
        toast('Aufnahme konnte nicht beendet werden und wurde verworfen. Es wurde nichts gesendet, bitte erneut aufnehmen.');
      }, 5000);
    }
    /* 119/7306: Beim normalen Stopp Tracks erst im stop-Event
       schliessen (dort stopVoiceStream) – sofortiges Track-Ende
       konnte den finalen Chunk noch kappen. Timer aus. */
    if (discard) stopVoiceStream();
    else { clearInterval(state.voiceTimerInt); state.voiceTimerInt = null; }
    syncVoiceUi();
  }
  function discardVoicePreview(kind, force) {
    /* 5041: Waehrend Senden zentral unverwerfbar (Tabwechsel/
       Gate-Verlust/Close duerfen nicht 'geloescht' zeigen,
       waehrend der Server sie sendet). Nur der bestaetigte
       Sende-Erfolg (force) raeumt die Vorschau weg. */
    if (!force && state.busy['voice-send']) return;
    if (kind && state.voicePreviewData &&
        state.voicePreviewData.kind !== kind) return;
    if (state.voicePreviewData && state.voicePreviewData.previewUrl)
      URL.revokeObjectURL(state.voicePreviewData.previewUrl);
    state.voicePreviewData = null;
    ['room', 'match', 'friend'].forEach(function (k) {
      var audio = voiceUi(k).previewAudio;
      if (audio) { audio.pause(); audio.removeAttribute('src'); }
    });
    syncVoiceUi();
    if (kind) scrollChatBottomIfNear(kind); /* 119/7305 */
  }
  /* 110/6472: Mikro-Fehler ehrlich unterscheiden statt
     pauschal 'abgelehnt oder nicht verfuegbar'. */
  function micErrorText110(err, suffix) {
    var name = err && err.name;
    var base = name === 'NotAllowedError' || name === 'SecurityError'
      ? 'Mikrofon wurde nicht erlaubt. Bitte in der App erlauben und erneut tippen.'
      : name === 'NotFoundError' || name === 'DevicesNotFoundError'
      ? 'Kein Mikrofon gefunden.'
      : name === 'NotReadableError' || name === 'TrackStartError'
      ? 'Mikrofon ist gerade belegt. Andere App schließen und erneut tippen.'
      : name === 'OverconstrainedError'
      ? 'Diese Mikrofon-Einstellung geht auf dem Gerät nicht.'
      : name === 'AbortError'
      ? 'Mikrofon-Start wurde abgebrochen. Bitte erneut tippen.'
      : 'Mikrofon ist nicht verfügbar.';
    return base + ' Es wurde nichts aufgenommen. ' + suffix;
  }
  function startVoiceRecording(kind) {
    if (state.voicePending || state.voiceRecorder ||
        state.voiceStopping || /* 119/7306 Stopp laeuft noch */
        state.busy['voice-send']) return; /* 4445/5041 */
    if (state.matchCall || state.callStarting) {
      /* 119/7303/7306 + 120/7406: auch waehrend der Anruf-
         Mikrofon-Frage kein zweiter Mikrofon-Strom. */
      toast('Waehrend eines Anrufs geht keine Sprachnachricht – bitte erst auflegen.');
      return;
    }
    var targetId = null;
    if (kind === 'room') {
      if (!state.room || !voiceTargetCurrent('room', state.room.id)) {
        toast('Nur Teilnehmer können in diesem Raum Sprachnachrichten senden (gesperrte Personen nicht). Es wurde nichts aufgenommen.');
        return;
      }
      targetId = state.room.id;
      /* 4941: Admin in Moderations-Ansicht (noch kein Teilnehmer):
         erst serverbestaetigt beitreten, dann aufnehmen – Backend-
         Voice verlangt Mitgliedschaft. Schlaegt der Beitritt fehl
         (voll/gesperrt), ehrlich sagen und nichts aufnehmen. */
      if (!isTrue(state.room.joined) &&
          !isTrue(state.room.can_send_voice) && /* 5042: kein Join-Zwang */
          (state.isAdminGlobal || isTrue(state.room.is_creator))) {
        if (state.busy['admin-room-join']) return;
        var joinRoomId = state.room.id;
        withBusy('admin-room-join', voiceUi('room').record,
          '…', function () { /* 138 Mikro-Kreis */
          return api('/chat-rooms/' + encodeURIComponent(joinRoomId) +
            '/join', { method: 'POST', timeoutMs: 8000, body: {} }) /*139*/.then(function (data) {
            if (!roomEchoMatches(data, joinRoomId) ||
                (data && 'joined' in data && data.joined != null &&
                 !isTrue(data.joined) && !isTrue(data.already_member)))
              throw actionMismatchError();
            if (!state.room || String(state.room.id) !== String(joinRoomId) ||
                !(state.isAdminGlobal || isTrue(state.room.is_creator)))
              throw new Error('Raum gewechselt – es wurde nichts aufgenommen.');
            state.room.joined = true;
            state.room.my_invite = false;
            state.room.my_join_request = false;
            syncVoiceUi();
            loadMessages(false).catch(function () {});
          });
        }).then(function () {
          if (state.room && String(state.room.id) === String(joinRoomId) &&
              isTrue(state.room.joined))
            startVoiceRecording('room');
        }, function (e) {
          syncVoiceUi();
          toast('Beitritt hat nicht geklappt: ' + e.message +
            ' Es wurde nichts aufgenommen.');
        });
        return;
      }
    } else if (kind === 'friend') {
      if (!state.friend || !state.friend.user ||
          !voiceTargetCurrent('friend', state.friend.user.id)) { /* 102/5648 */
        toast('Sprachnachrichten gehen nur mit gegenseitigen Freunden und nicht an blockierte Personen. Es wurde nichts aufgenommen.');
        if (state.friend) friendGone();
        return;
      }
      targetId = state.friend.user.id;
    } else {
      if (!state.match || !datingActive(state.datingProfile)) {
        toast('Match-Chats sind geschlossen – Dating ist nicht aktiv (Profil + Stadt nötig). Es wurde nichts aufgenommen.');
        return;
      }
      if ((state.match.user && blockedIdSet()[String(state.match.user.id)]) ||
          !(Array.isArray(state.inbox) && state.inbox.some(function (c) {
            return String(c.match_id) === String(state.match.match_id) &&
              c.user && state.match.user &&
              String(c.user.id) === String(state.match.user.id);
          }))) {
        toast('Dieser Match-Chat ist nicht mehr verfügbar.');
        closeMatch(true); showTab('inbox'); return;
      }
      targetId = state.match.match_id;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia ||
        typeof MediaRecorder === 'undefined') {
      if (window.isSecureContext === false) { /* 110/6472 */
        toast('Sprachnachricht geht nur über eine sichere Verbindung (https). Es wurde nichts aufgenommen.');
        return;
      }
      toast('Dein Gerät/Browser kann keine Sprachnachricht aufnehmen. Schreiben geht trotzdem – einfach unten ins Nachrichtenfeld tippen.');
      return;
    }
    /*153: Vorschau erst ersetzen, wenn die neue Aufnahme
      echt laeuft - Mikro-Fehler/Abbruch loescht sie nicht.
      Nur ihr Abspielen pausiert fuer die Mikro-Frage. */
    ['room', 'match', 'friend'].forEach(function (k153) {
      var pa153 = voiceUi(k153).previewAudio;
      if (pa153) pa153.pause();
    });
    /* 4445: Generation entwertet spaete Mikrofon-Antworten
       (Verwerfen/Wechsel waehrend der Berechtigungsfrage). */
    var gen = ++state.voiceGen;
    state.voicePending = true; state.voicePendingKind = kind;
    syncVoiceUi();
    gumWithTimeout139({ audio: true, video: false }) /*139*/
      .then(function (stream) {
        if (gen !== state.voiceGen) {
          stream.getTracks().forEach(function (tr) { tr.stop(); });
          return;
        }
        state.voicePending = false; state.voicePendingKind = null;
        if (!voiceTargetCurrent(kind, targetId)) {
          stream.getTracks().forEach(function (tr) { tr.stop(); });
          syncVoiceUi(); return;
        }
        /* 4741: Kein lebender Audio-Track = keine Aufnahme,
           kein Timer als Fake-Aufnahme. */
        var audioTracks = stream.getAudioTracks
          ? stream.getAudioTracks() : [];
        if (!audioTracks.length || audioTracks.every(function (tr) {
              return tr.readyState === 'ended' || tr.muted; /* 104/5845 */
            })) {
          stream.getTracks().forEach(function (tr) { tr.stop(); });
          toast('Mikrofon ist nicht verfügbar. Es wurde nichts aufgenommen.');
          syncVoiceUi(); return;
        }
        var mime = ['audio/webm;codecs=opus', 'audio/webm',
          'audio/ogg;codecs=opus', 'audio/ogg', 'audio/mp4']
          .filter(function (m) {
            return !MediaRecorder.isTypeSupported ||
              MediaRecorder.isTypeSupported(m);
          })[0] || '';
        var rec;
        try {
          rec = mime ? new MediaRecorder(stream, { mimeType: mime,
            audioBitsPerSecond: 32000 }) : new MediaRecorder(stream);
        } catch (e) {
          stream.getTracks().forEach(function (tr) { tr.stop(); });
          /* 121/7508: Pending war schon aus, UI zeigte aber
             weiter die Mikrofon-Frage (toter Knopf). */
          syncVoiceUi();
          toast('Sprachnachricht konnte nicht gestartet werden.');
          return;
        }
        state.voiceStream = stream;
        state.voiceRecorder = rec;
        state.voiceChunks = [];
        state.voiceRecordingTarget = { kind: kind, id: targetId };
        state.voiceStartedAt = Date.now();
        /* 4741: Recorder-Fehler/Mikrofon-Ende (abgezogen, Recht
           entzogen) verwirft sofort – keine stille Leer-Aufnahme
           als Vorschau/Sende-Erfolg. */
        var voiceFailed = function () {
          if (gen !== state.voiceGen ||
              (state.voiceRecorder !== rec &&
               state.voiceStoppingRec !== rec)) return; /* 119/7306 */
          /* 120/7408: Track mute/ended NACH dem Stopp-Klick ist
             normal (System schliesst das Mikrofon) und darf die
             fertige Aufnahme nicht mehr verwerfen - das
             stop-Event liefert die Vorschau (Timeout oben
             faengt einen haengenden Recorder ehrlich ab). */
          if (state.voiceStoppingRec === rec) return;
          stopVoiceRecording(true, kind);
          toast('Aufnahme abgebrochen – Mikrofon nicht mehr verfügbar. Es wurde nichts gesendet.');
        };
        rec.addEventListener('error', voiceFailed);
        audioTracks.forEach(function (tr) {
          tr.addEventListener('ended', voiceFailed);
          /* 104/5845: Mikrofon stumm (Anruf/System) = keine
             stille Leer-Aufnahme als Vorschau. */
          tr.addEventListener('mute', voiceFailed);
        });
        rec.addEventListener('dataavailable', function (ev) {
          /* 102/5648: Spaete Chunks einer verworfenen Aufnahme
             nie in die naechste Aufnahme mischen.
             119/7306: Der finale Chunk kommt erst NACH dem
             Stopp-Klick (Recorder schon null) – er gehoert zur
             Aufnahme, sonst fehlt das letzte Stueck Stimme. */
          if (gen !== state.voiceGen ||
              (state.voiceRecorder !== rec &&
               state.voiceStoppingRec !== rec)) return;
          if (ev.data && ev.data.size) state.voiceChunks.push(ev.data);
          /* 4647: Hart max. 120 s auch wenn der Timer im
             Hintergrund gedrosselt wird. */
          if (Date.now() - state.voiceStartedAt >= 119500) /* 5145 */
            stopVoiceRecording(false, kind);
        });
        rec.addEventListener('stop', function () {
          if (gen !== state.voiceGen) return; /* 4445: alte Aufnahme */
          var chunks = state.voiceChunks;
          var durationMs = (state.voiceStopRequestedAt || Date.now()) -
            state.voiceStartedAt; /* 119/7306 */
          state.voiceStopping = false; state.voiceStopRequestedAt = 0;
          state.voiceStoppingRec = null;
          scrollChatBottomIfNear(kind); /* 119/7305 Vorschau-Hoehe */
          var target = state.voiceRecordingTarget;
          state.voiceRecorder = null; state.voiceChunks = [];
          state.voiceRecordingTarget = null;
          stopVoiceStream();
          if (!target || !voiceTargetCurrent(target.kind, target.id)) {
            syncVoiceUi(); return;
          }
          /* 101/5548: Leere Aufnahme ehrlich melden statt still
             verschwinden (Mikrofon lieferte keine Daten). */
          if (!chunks.length ||
              !chunks.some(function (c) { return c && c.size > 0; })) {
            toast('Aufnahme war leer – Mikrofon hat keine Daten geliefert. Es wurde nichts gesendet, bitte erneut aufnehmen.');
            syncVoiceUi(); return;
          }
          if (durationMs < 500) {
            toast('Zu kurz – bitte mindestens eine halbe Sekunde sprechen.');
            syncVoiceUi(); return;
          }
          if (durationMs > 120000) { /* 5145: nie gekappt senden */
            toast('Zu lang – Sprachnachrichten gehen nur bis 2 Minuten. Es wurde nichts gesendet.');
            syncVoiceUi(); return;
          }
          var type = (rec.mimeType || mime || 'audio/webm')
            .split(';')[0].trim().toLowerCase();
          if (['audio/webm', 'audio/ogg', 'audio/mp4'].indexOf(type) === -1) {
            toast('Dieses Audioformat wird nicht unterstützt. Es wurde nichts gesendet.');
            syncVoiceUi(); return;
          }
          var blob = new Blob(chunks, { type: type });
          if (blob.size > 1000000) {
            toast('Sprachnachricht zu groß. Bitte kürzer aufnehmen (max. 2 Minuten).');
            syncVoiceUi(); return;
          }
          state.voicePreviewData = {
            kind: target.kind, targetId: target.id,
            blob: blob, mime: type,
            durationMs: Math.min(120000, Math.round(durationMs)),
            clientMsgId: clientMsgId(),
            previewUrl: URL.createObjectURL(blob)
          };
          var ui = voiceUi(target.kind);
          if (ui.previewAudio) ui.previewAudio.src =
            state.voicePreviewData.previewUrl;
          if (ui.previewInfo) ui.previewInfo.textContent =
            voiceDurationLabel(state.voicePreviewData.durationMs);
          syncVoiceUi();
        });
        try { rec.start(250); } catch (e) { voiceFailed(); return; }
        discardVoicePreview(); /*153 erst jetzt ersetzt*/
        syncVoiceUi();
        scrollChatBottomIfNear(kind); /* 119/7305 Timer-Hoehe */
        var tick = function () {
          var elapsed = Date.now() - state.voiceStartedAt;
          var timer = voiceUi(kind).timer;
          if (timer) timer.textContent =
            '🔴 ' + voiceDurationLabel(elapsed) + ' / 2:00';
          if (elapsed >= 119500) stopVoiceRecording(false, kind);
        };
        tick();
        state.voiceTimerInt = setInterval(tick, 250);
      }, function (err) { /* 110/6472 ehrlich je Fehlerart */
        if (gen !== state.voiceGen) return;
        state.voicePending = false; state.voicePendingKind = null; syncVoiceUi();
        toast(micErrorText110(err, kind === 'room'
          ? 'Schreiben geht trotzdem – einfach unten ins Nachrichtenfeld tippen.'
          : 'Schreiben geht trotzdem – einfach unten ins Nachrichtenfeld tippen.'));
      });
  }
  function blobToBase64(blob) {
    /* 101/5548+140/9415: Lesefehler ehrlich, haengendes
       arrayBuffer (alte WebView) sperrt Senden nie endlos. */
    return Promise.race([Promise.resolve().then(function () {
      return blob.arrayBuffer();
    }).then(function (buf) {
      var bytes = new Uint8Array(buf), bin = '';
      for (var i = 0; i < bytes.length; i += 0x8000)
        bin += String.fromCharCode.apply(null,
          Array.from(bytes.subarray(i, i + 0x8000)));
      return btoa(bin);
    }),new Promise(function(res,rej){setTimeout(function(){
      rej(new Error('timeout140'));},10000);})]).catch(function () {
      throw new Error('Aufnahme konnte nicht vorbereitet werden. Es wurde nichts gesendet, bitte erneut versuchen.');
    });
  }
  function sendVoiceMessage(kind) {
    var preview = state.voicePreviewData;
    if (!preview || preview.kind !== kind) return;
    if (!voiceTargetCurrent(kind, preview.targetId)) {
      /* 4447: Block/Bann/Match-Ende – nichts senden, ehrlich sagen. */
      toast(kind === 'room'
        ? 'In diesem Raum kannst du gerade keine Sprachnachricht senden (kein Teilnehmer oder gesperrt). Es wurde nichts gesendet.'
        : kind === 'friend'
        ? 'Dieser Freunde-Chat ist nicht mehr verfügbar (keine gegenseitigen Freunde mehr oder blockiert). Es wurde nichts gesendet.'
        : 'Dieser Match-Chat ist nicht mehr verfügbar. Es wurde nichts gesendet.');
      return;
    }
    if (kind === 'match' && !datingActive(state.datingProfile)) {
      toast('Dating ist nicht aktiv (Profil + Stadt nötig). Es wurde nichts gesendet.');
      return;
    }
    var targetId = preview.targetId;
    withBusy('voice-send', voiceUi(kind).send, '…', function () { /* 138 Symbol-Knopf */
      return blobToBase64(preview.blob).then(function (b64) {
        /* 99/5348: Gate kann waehrend Base64 verloren gehen
           (Block/Bann/Admin-Modus AUS/Session weg) – direkt
           vor dem POST frisch pruefen, sonst sendet die
           Vorschau in einen geschlossenen Chat. */
        if (state.voicePreviewData !== preview ||
            !voiceTargetCurrent(kind, targetId) ||
            !(preview.durationMs >= 500 &&
              preview.durationMs <= 120000) ||
            !preview.blob || preview.blob.size < 1 ||
            preview.blob.size > 1000000 || /* 102/5648 */
            ['audio/webm', 'audio/ogg', 'audio/mp4']
              .indexOf(preview.mime) === -1) {
          var gateErr = new Error('Sprachnachrichten sind hier ' +
            'nicht verfügbar. Es wurde nichts gesendet.');
          gateErr.gateLost = true;
          throw gateErr;
        }
        /* 4348: Raum flach {audio_base64,mime,duration_ms,
           client_msg_id}, Match wie bisher verschachtelt. */
        return kind === 'friend'
          ? api('/chat-rooms/friend-voice', { method: 'POST', timeoutMs: 20000, body: { /*139*/
              user_id: idNum(targetId), client_msg_id: preview.clientMsgId,
              audio: { mime: preview.mime, data_base64: b64,
                       duration_ms: preview.durationMs } } })
          : kind === 'room'
          ? api('/chat-rooms/' + encodeURIComponent(targetId) + '/voice',
              { method: 'POST', timeoutMs: 20000, body: { /*139*/
                audio_base64: b64, mime: preview.mime,
                duration_ms: preview.durationMs,
                client_msg_id: preview.clientMsgId } })
          : api('/chat-rooms/match-voice', { method: 'POST', timeoutMs: 20000, body: { /*137 Upload gedeckelt*/
              match_id: idNum(targetId), client_msg_id: preview.clientMsgId,
              audio: { mime: preview.mime, data_base64: b64,
                       duration_ms: preview.durationMs } } });
      }).then(function (data) {
        /* Erfolg nur mit passender Server-Bestätigung. */
        var vm = data && (data.voice_message || data.voice);
        /* 4942: Gelieferte client_msg_id muss diese Aufnahme sein. */
        if ((data && data.client_msg_id != null &&
             String(data.client_msg_id) !== String(preview.clientMsgId)) ||
            (vm && vm.client_msg_id != null &&
             String(vm.client_msg_id) !== String(preview.clientMsgId)))
          throw actionMismatchError();
        /* 4648: Gelieferter Absender/mine muss ich sein – eine
           Bestaetigung fuer eine fremde Nachricht ist kein Erfolg. */
        if (vm && ((vm.mine != null && !isTrue(vm.mine)) ||
            (state.myId != null &&
             /* 5149: user_id kann Empfaenger sein (Freunde/Match)
                – Absender nur echte Sender-Felder. */
             [vm.sender_id, vm.author_id, vm.from_user_id,
              vm.sender && vm.sender.id,
              vm.sender && vm.sender.user_id].some(function (sid) {
                return sid != null &&
                  String(sid) !== String(state.myId);
              }))))
          throw actionMismatchError();
        if (kind === 'room') {
          if (conflictingIds([data && data.id, data && data.voice_id,
                vm && vm.id, vm && vm.voice_id]) ||
              validId((vm && (vm.voice_id != null ? vm.voice_id : vm.id)) != null
                ? (vm.voice_id != null ? vm.voice_id : vm.id)
                : (data && (data.voice_id != null ? data.voice_id : data.id))) == null ||
              !actionIdMatches(data, ['room_id', 'chat_room_id'], targetId) ||
              (vm && !actionIdMatches(vm, ['room_id', 'chat_room_id'], targetId)))
            throw actionMismatchError();
          discardVoicePreview('room', true);
          if (isTrue(data.deleted) || (vm && isTrue(vm.deleted))) { /* 101/5548 */
            toast('Diese Sprachnachricht war schon gesendet und wurde gelöscht.');
          } else {
            if (vm) mergeRoomVoice([vm], targetId, false);
            toast(isTrue(data.duplicate)
              ? 'Sprachnachricht war schon gesendet.'
              : '🎙️ Sprachnachricht gesendet.');
          }
          state.nearBottom = true;
          els.jump.hidden = true;
          renderMessages(true);
          return loadMessages(false).catch(function () {});
        }
        if (kind === 'friend') {
          /* 5047: Flache Ziel-ID muss der Freund sein. */
          if (!actionIdMatches(data,
                ['receiver_id', 'user_id', 'target_user_id'], targetId))
            throw actionMismatchError();
          if (!vm && isTrue(data.deleted) &&
              validId(data.id) != null) {
            discardVoicePreview('friend', true);
            toast('Diese Sprachnachricht war schon gesendet und wurde gelöscht.');
            return loadFriendMessages(false).catch(function () {});
          }
          var recvId = vm && (vm.receiver_id != null ? vm.receiver_id
            : vm.user_id != null ? vm.user_id : vm.target_user_id);
          if (!vm || validId(vm.id) == null ||
              conflictingIds([data && data.id, data && data.voice_id,
                vm.id, vm.voice_id]) ||
              (recvId != null && String(recvId) !== String(targetId)) ||
              (data.id != null && String(data.id) !== String(vm.id)))
            throw actionMismatchError();
          discardVoicePreview('friend', true);
          toast(isTrue(data.duplicate)
            ? 'Sprachnachricht war schon gesendet.'
            : '🎙️ Sprachnachricht gesendet.');
          state.friendNearBottom = true;
          return loadFriendMessages(false).catch(function () {});
        }
        if (!vm || validId(vm.id) == null ||
            String(vm.match_id) !== String(targetId) ||
            !actionIdMatches(data, ['match_id'], targetId) || /* 5047 */
            (data.id != null && String(data.id) !== String(vm.id)))
          throw actionMismatchError();
        discardVoicePreview('match', true);
        toast(isTrue(data.duplicate)
          ? 'Sprachnachricht war schon gesendet.'
          : '🎙️ Sprachnachricht gesendet.');
        state.matchNearBottom = true;
        return loadMatchMessages(false, true).catch(function () {});
      });
    }).then(syncVoiceUi, function (e) {
      syncVoiceUi();
      /* Vorschau bleibt für Retry (gleiche client_msg_id). */
      if (kind === 'friend' && (e.status === 403 || e.status === 404))
        friendGone(e.message);
      else if (kind === 'match' && (e.status === 403 || e.status === 404))
        matchGone(e.message);
      else if (kind === 'room' &&
          (e.code === 'not_member' || e.code === 'room_banned' ||
           e.code === 'blocked' || e.code === 'room_not_found') &&
          state.room && String(state.room.id) === String(targetId)) {
        toast(e.message);
        showList(true); loadRooms(); /* 129/8307 */
      } else if (e.gateLost || state.voicePreviewData !== preview) {
        toast(e.message); /* 99/5348: Vorschau ist weg, ehrlich */
      } else toast(e.message + ' Die Aufnahme bleibt als Vorschau erhalten.');
    });
  }
  function deleteVoiceMessage(m, btn) {
    confirmAction('Sprachnachricht löschen?',
      'Diese Sprachnachricht wird für beide entfernt.',
      'Ja, löschen', function () {
        return api('/chat-rooms/match-voice/' +
          encodeURIComponent(m.voice_id),
          { method: 'DELETE', timeoutMs: 8000 }) /*137*/
          .then(function (data) {
            if (!actionIdMatches(data,
                  ['deleted_voice_id', 'deleted_id', 'voice_id', 'id'],
                  m.voice_id)) /* 5047 */
              throw actionMismatchError();
            state.matchMessages = state.matchMessages.filter(
              function (x) { return String(x.id) !== String(m.id); });
            renderMatchMessages(false);
            toast(isTrue(data.already_deleted)
              ? 'Sprachnachricht war schon gelöscht.'
              : 'Sprachnachricht gelöscht.');
          });
      });
  }
  /* 4349: Eigene Raum-Sprachnachricht löschen, nur mit
     passender Server-Bestätigung lokal entfernen. */
  function deleteRoomVoiceMessage(m, btn) {
    var roomId = state.room ? state.room.id : m.room_id;
    confirmAction('Sprachnachricht löschen?',
      isTrue(m.mine)
        ? 'Diese Sprachnachricht wird für alle im Raum entfernt.'
        : 'Moderation: Diese fremde Sprachnachricht wird für alle im Raum entfernt.', /*153/KI14*/
      'Ja, löschen', function () {
        return api('/chat-rooms/voice/' +
          encodeURIComponent(m.voice_id),
          { method: 'DELETE', timeoutMs: 8000 }) /*140/9415*/
          .then(function (data) {
            if (!actionIdMatches(data,
                  ['deleted_voice_id', 'deleted_id', 'voice_id', 'id'],
                  m.voice_id) ||
                !actionIdMatches(data, ['room_id', 'chat_room_id'], roomId))
              throw actionMismatchError();
            state.roomVoice = state.roomVoice.filter(
              function (x) {
                return String(x.voice_id) !== String(m.voice_id);
              });
            if (state.room && String(state.room.id) === String(roomId))
              renderMessages(false);
            toast(isTrue(data.already_deleted)
              ? 'Sprachnachricht war schon gelöscht.'
              : 'Sprachnachricht gelöscht.');
          });
      });
  }
  /* 4350: Voice-Leisten Raum + Dating gleich verdrahtet. */
  ['room', 'match', 'friend'].forEach(function (kind) {
    var ui = voiceUi(kind);
    bindVoiceAudio(ui.previewAudio); /* 4446 */
    if (ui.previewAudio) ui.previewAudio.addEventListener('error',
      function () {
        /* 122/7608: kaputte Vorschau ehrlich melden statt
           toter Player; Verwerfen/Src-Entfernen ist kein
           Fehler (dann keine Vorschau mehr da). */
        if (state.voicePreviewData &&
            state.voicePreviewData.kind === kind &&
            ui.previewAudio.getAttribute('src'))
          toast('Vorschau konnte nicht abgespielt werden. Du kannst sie löschen und neu aufnehmen.');
      });
    if (ui.record) ui.record.addEventListener('click', function () {
      if (state.voiceRecorder &&
          state.voiceRecordingTarget &&
          state.voiceRecordingTarget.kind === kind)
        stopVoiceRecording(false, kind);
      else if (!state.voiceRecorder) startVoiceRecording(kind);
    });
    if (ui.cancel) ui.cancel.addEventListener('click', function () {
      /* 101/5548: Cancel nur fuer die eigene Leiste – Pending/
         Aufnahme einer anderen Leiste nicht mit abbrechen. */
      if (state.voicePending && state.voicePendingKind !== kind) return;
      if (state.voiceRecorder && state.voiceRecordingTarget &&
          state.voiceRecordingTarget.kind !== kind) return;
      var wasPending = state.voicePending;
      stopVoiceRecording(true, kind);
      toast(wasPending ? 'Mikrofon-Anfrage abgebrochen. Es wurde nichts aufgenommen.'
        : 'Aufnahme verworfen.');
    });
    if (ui.discard) ui.discard.addEventListener('click', function () {
      discardVoicePreview(kind);
    });
    if (ui.send) ui.send.addEventListener('click', function () {
      sendVoiceMessage(kind);
    });
  });
  /* 4742: Seite verlassen = Mikrofon zu, nichts haengt weiter. */
  /* 119/7307: bfcache-Rueckkehr – Anruf/Aufnahme wurden bei
     pagehide beendet, UI/Stand ehrlich frischen statt
     "Anruf laeuft" als Altstand zu zeigen. */
  window.addEventListener('pageshow', function (ev) {
    if (!ev.persisted) return;
    syncMatchCallBtn(); syncVoiceUi();
    if (state.room && !els.chatView.hidden)
      loadMessages(false).catch(function () {});
    if (state.match && !els.matchView.hidden)
      loadMatchMessages(false).catch(function () {});
    if (state.friend && els.friendView && !els.friendView.hidden)
      loadFriendMessages(false).catch(function () {});
    autoLiveTick(true);
  });
  window.addEventListener('pagehide', function () {
    endMatchCall(false); /* 112/6641 */
    stopVoiceRecording(true);
    discardVoicePreview();
    document.querySelectorAll('#flv-chat-root audio').forEach(
      function (a) { a.pause(); });
  });
  $('flvc-friend-back').addEventListener('click', function () {
    closeFriendVoice();
    showTab(state.friendReturnTab || 'friends'); /* 114/6841 */
  });
  $('flvc-friend-menu-open').addEventListener('click', function () {
    if (!state.friend || !state.friend.user) return;
    var conv = state.friend;
    var list = $('flvc-action-list');
    list.replaceChildren();
    $('flvc-action-title').textContent = nameOf(conv.user);
    appendPrefActions153(list, { /*153*/
      key: chatPrefKey153('single', conv.user.id),
      name: nameOf(conv.user) });
    list.appendChild(actionButton('🚩 Melden',
      'An Moderation/Admin.' /* 133 */, false, function () {
      openReport({ kind: 'friend', userId: conv.user.id,
        name: nameOf(conv.user) });
    }));
    list.appendChild(actionButton('⛔ Blockieren',
      'Beendet Folgen und diesen Freunde-Chat.', true, function () {
      closeSheets();
      confirmAction('Person blockieren?',
        '„' + nameOf(conv.user) + '“ wird blockiert. Folgen und dieser Freunde-Chat werden beendet.',
        'Ja, blockieren', function () {
          return blockPerson({ kind: 'friend',
            userId: conv.user.id, name: nameOf(conv.user) });
        });
    }));
    openSheet('action');
  });
  $('flvc-match-back').addEventListener('click', function () {
    closeMatch();
    showTab(state.matchReturnTab === 'dating' ? 'dating'
        : state.matchReturnTab === 'rooms' ? 'rooms' : 'inbox'); /* 112/6641 */
  });
  if (els.matchCall) els.matchCall.addEventListener('click', function () {
    if (state.matchCall) endMatchCall(true); else startMatchCall(false);
  });
  if (els.matchVideo) els.matchVideo.addEventListener('click', function () {
    if (state.matchCall && state.matchCall.video) endMatchCall(true);
    else if (!state.matchCall) startMatchCall(true); /* 115/6943 */
  });
  /* 124/7807: Fake-Icons (Emoji/Anhang/Kamera, Gruppe/
     Freund Video/Anruf) komplett entfernt - kein Handler. */
  /* 145: alter Voice-only-Hinweis entfernt, Textfeld ist echt. */
  /* 126 TEXT: Pille antippen setzt Fokus ins Nachrichtenfeld
     (schreiben wie WhatsApp), Mikro bleibt daneben. */
  document.querySelectorAll('.flvc-msg-pill').forEach(function (pill) {
    pill.addEventListener('click', function (ev) {
      if (ev.target && ev.target.closest &&
          ev.target.closest('button')) return;
      var input = pill.querySelector('.flvc-text-input');
      if (input) input.focus();
    });
  });
  /* 118/7242: Oben Bild+Name vom User antippen = Profil
     (Match/Freund), wie WhatsApp-Kopf; Gruppe = Gruppeninfo. */
  if (els.matchAva) els.matchAva.addEventListener('click', function () {
    if (state.match && state.match.user) openPersonProfile(state.match.user);
  });
  if (els.friendAva) els.friendAva.addEventListener('click', function () {
    if (state.friend && state.friend.user) openPersonProfile(state.friend.user);
  });
  [['flvc-match-name', function () {
      return state.match && state.match.user; }],
   ['flvc-friend-name', function () {
      return state.friend && state.friend.user; }]].forEach(function (pair) {
    var nameEl = $(pair[0]);
    if (!nameEl || !nameEl.parentElement) return;
    var titleBox = nameEl.parentElement;
    titleBox.style.cursor = 'pointer';
    titleBox.tabIndex = 0;
    titleBox.setAttribute('role', 'button');
    titleBox.setAttribute('aria-label', 'Profil anzeigen');
    titleBox.addEventListener('click', function () {
      var u = pair[1](); if (u) openPersonProfile(u);
    });
    titleBox.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        var u = pair[1](); if (u) openPersonProfile(u);
      }
    });
  });
  /* 123/7704: Gruppen-Kopf-Handler steht nur einmal
     (oben bei renderMembers) - die 122-Kopie oeffnete
     die Gruppeninfo je Tipp doppelt (sheetSeq/Fokus). */
  /*146 Zusatz: Share Card Match echt - Karte lokal aus
    echten Match-Namen (kein Standort, kein Foto der
    anderen Person, kein Fake). Teilen nur auf Tipp. */
  function shareMatchNamesCard146(conv) {
    var canvas = document.createElement('canvas');
    canvas.width = 1080; canvas.height = 1350;
    var ctx = canvas.getContext('2d');
    if (!ctx) { toast('Share Card geht auf diesem Gerät nicht.'); return; }
    var grad = ctx.createLinearGradient(0, 0, 1080, 1350);
    grad.addColorStop(0, '#ff2e88');
    grad.addColorStop(0.55, '#8b3dff');
    grad.addColorStop(1, '#22c8ff');
    ctx.fillStyle = '#0b0618'; ctx.fillRect(0, 0, 1080, 1350);
    ctx.fillStyle = grad;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(60, 60, 960, 1230, 64);
    else ctx.rect(60, 60, 960, 1230);
    ctx.fill();
    ctx.fillStyle = 'rgba(11,6,24,0.82)';
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(90, 90, 900, 1170, 52);
    else ctx.rect(90, 90, 900, 1170);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = '900 92px system-ui, sans-serif';
    ctx.fillText('💘 Match!', 540, 360);
    ctx.font = '800 64px system-ui, sans-serif';
    var myName = cleanDisplayText(
      state.myPerson && (state.myPerson.display_name ||
        state.myPerson.username), 30) || 'Ich';
    ctx.fillText(myName, 540, 560);
    ctx.font = '900 72px system-ui, sans-serif';
    ctx.fillText('&', 540, 680);
    ctx.font = '800 64px system-ui, sans-serif';
    ctx.fillText(cleanDisplayText(nameOf(conv.user), 30), 540, 800);
    ctx.font = '700 44px system-ui, sans-serif';
    ctx.fillStyle = '#dbe4ff';
    ctx.fillText('auf Flivanto', 540, 960);
    ctx.font = '600 36px system-ui, sans-serif';
    ctx.fillText('Dating · Chat · Live · Spiele', 540, 1040);
    canvas.toBlob(function (blob) {
      if (!blob) { toast('Share Card konnte nicht erstellt werden.'); return; }
      var file = null;
      try {
        file = new File([blob], 'flivanto-match.png',
          { type: 'image/png' });
      } catch (e) {}
      if (file && navigator.share && navigator.canShare &&
          navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file],
          title: '💘 Match auf Flivanto',
          text: 'Wir haben ein Match auf Flivanto! 💘' })
          .catch(function () {});
        return;
      }
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url; a.download = 'flivanto-match.png';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      toast('Share Card heruntergeladen.');
    }, 'image/png');
  }
  $('flvc-match-menu-open').addEventListener('click', function () {
    if (!state.match || !state.match.user || state.match.user.id == null) return;
    var conv = state.match;
    var list = $('flvc-action-list');
    list.replaceChildren();
    $('flvc-action-title').textContent = nameOf(conv.user);
    appendPrefActions153(list, { /*153*/
      key: chatPrefKey153('match', conv.match_id),
      name: nameOf(conv.user) });
    list.appendChild(actionButton('🚩 Melden',
      'An Moderation/Admin.' /* 133 */, false, function () {
      openReport({ kind: 'match', userId: conv.user.id, name: nameOf(conv.user) });
    }));
    list.appendChild(actionButton('💘 Share Card teilen',
      'Match-Karte mit euren Namen, ohne Standort/Foto.', false,
      function () { closeSheets(); shareMatchNamesCard146(conv); }));
    list.appendChild(actionButton('💔 Match aufheben',
      'Der Chat wird für beide geschlossen. Ihr könnt euch danach keine Nachrichten mehr senden.',
      false, function () {
        closeSheets();
        confirmAction('Match aufheben?',
          'Das Match mit „' + nameOf(conv.user) + '“ wird beendet und der Chat geschlossen.',
          'Ja, aufheben', function () {
            return api('/unmatch', { method: 'POST', timeoutMs: 8000, /*137*/
              body: { match_id: idNum(conv.match_id) } }).then(function (data) {
                /* 4746: Gelieferte Match-ID muss dieses Match sein,
                   sonst kein „aufgehoben“/Chat-Schliessen. */
                if (!actionIdMatches(data,
                      ['match_id', 'unmatched_match_id', 'deleted_match_id'],
                      conv.match_id))
                  throw actionMismatchError();
                clearChatPref155(
                  chatPrefKey153('match', conv.match_id)); /*155*/
                toast(data && isTrue(data.already_unmatched)
                  ? 'Match war schon aufgehoben.' : 'Match aufgehoben.');
                var wasInMatch = state.match &&
                  String(state.match.match_id) === String(conv.match_id) &&
                  !els.matchView.hidden;
                if (state.match &&
                    String(state.match.match_id) === String(conv.match_id)) {
                  closeMatch(true);
                }
                if (wasInMatch) showTab(state.matchReturnTab === 'dating' ? 'dating'
        : state.matchReturnTab === 'rooms' ? 'rooms' : 'inbox'); else loadInbox(); /* 112/6641 */
              });
          });
      }));
    list.appendChild(actionButton('⛔ Blockieren',
      'Beendet das Match und entfernt Folgen in beide Richtungen.', true, function () {
      closeSheets();
      confirmAction('Person blockieren?',
        '„' + nameOf(conv.user) + '“ wird blockiert und das Match beendet.',
        'Ja, blockieren', function () {
          return blockPerson({ kind: 'match', userId: conv.user.id,
            name: nameOf(conv.user) });
        });
    }));
    openSheet('action');
  });

  /* Echte Zähler für die Bereichs-Badges (still, wenn nicht angemeldet).
     Inbox wird nur gezählt, wenn Dating wirklich aktiv ist. */
  function loadBadges() {
    /* Veraltete Badge-Antworten duerfen neuere Staende (Anfrage
       entschieden, Aktivitaeten gelesen, Match gelesen) nicht
       wieder ueberschreiben – auch nicht von einem älteren
       loadBadges-Lauf selbst. */
    var badgesSeq = ++state.badgesSeq;
    var friendsSeq = state.friendsSeq;
    var activitySeq = state.activitySeq;
    var inboxSeq = state.inboxSeq;
    function fresh() { return badgesSeq === state.badgesSeq; }
    /* Snapshot 57: Blockliste ZUERST laden und erst danach zählen.
       Parallel gestartet zählten Freunde-/Aktivitäten-/Postfach-
       Badges Blockierte mit, wenn ihre Antwort vor der Blockliste
       da war – und niemand rechnete danach neu. */
    return apiGetShared('/chat-rooms/blocks', { timeoutMs: 8000, maxAttempt: 1 }) /*139*/.then(function (data) {
      if (!fresh()) return;
      /* 99/5346: kaputte Blockliste loescht keine Blocks. */
      if (!Array.isArray(data.blocks)) throw unexpectedError();
      var blocksBeforeBadges = blockedIdSet();
      syncBlocksFromServer(data.blocks, data.truncated);
      /* Snapshot 62: Geänderter Block-Stand (anderes Gerät) macht
         die alte Raumliste falsch – ihre unread_count-Werte zählen
         Blockierte noch mit bzw. Entblockte noch nicht. Nur
         renderRooms() würde dieselbe falsche Summe neu zeigen. */
      var blocksChanged =
        blockedSetChanged(blocksBeforeBadges, blockedIdSet());
      if (blocksChanged) {
        if (state.query.trim()) state.roomsBadgeSum = null;
        loadRooms();
      }
      /* 119/7307: Ohne echte Block-Aenderung rendert der
         Badge-Tick (alle 8 s) NICHTS neu – vorher baute er
         u. a. den offenen Raum-Verlauf + Mitgliederliste
         jedes Mal neu (Flackern/Playback-/Fokus-Risiko),
         obwohl sich nichts geaendert hatte. Erster Sync mit
         Server-Blocks ist eine Aenderung (vorher leer) und
         raeumt wie bisher sofort auf. */
      /* Snapshot 59: Sichtbare Listen sofort nachziehen – Räume/
         Dating-Karten/Postfach/Aktivitäten konnten vor der
         Blockliste gerendert sein und zeigten Blockierte weiter
         (Ersteller-Chip, Beitreten, Karte, Chat-Zeile). */
      if (blocksChanged) {
        var syncedBlocked = blockedIdSet();
        if (state.roomsLoaded && !state.roomsError) renderRooms();
        if (state.datingCards.length) {
          state.datingCards = state.datingCards.filter(function (c) {
            return !syncedBlocked[String(c.id)];
          });
          if ($('flvc-dating-cards')) renderDatingCards();
        }
        if (Array.isArray(state.inbox)) {
          state.inbox = state.inbox.filter(function (c) {
            return !(c.user && syncedBlocked[String(c.user.id)]);
          });
          if (state.inboxLoaded) renderInbox();
        }
        if (Array.isArray(state.friendThreads)) {
          /* 119/7301/7307: Einzel-Chat + Badge Blockierter raus. */
          state.friendThreads = state.friendThreads.filter(function (t) {
            return !(t && t.user && syncedBlocked[String(t.user.id)]);
          });
          state.friendUnread = state.friendThreads.reduce(function (sum, t) {
            return sum + (count(t.unread_count) || 0);
          }, 0);
          updateInboxBadge();
        }
        if (state.activity && Array.isArray(state.activity.items)) {
          state.activity.items = state.activity.items.filter(function (it) {
            var aid = activityActorId(it); /* 3553 verschachtelt */
            return !(aid != null && aid !== -1 &&
              syncedBlocked[String(aid)]);
          });
          renderActivity();
        }
        if (state.room && !els.chatView.hidden) {
          state.messages = state.messages.filter(function (m) {
            return !(m.user_id != null && syncedBlocked[String(m.user_id)] &&
              !(state.myId != null &&
                String(m.user_id) === String(state.myId)));
          });
          /* 119/7307: auch Raum-Voice Blockierter sofort raus. */
          state.roomVoice = state.roomVoice.filter(function (m) {
            return !(m.user_id != null && syncedBlocked[String(m.user_id)] &&
              !(state.myId != null &&
                String(m.user_id) === String(state.myId)));
          });
          renderMessages(false);
          renderMembers();
        }
        /* Snapshot 60: Block-Sync zieht auch die übrigen sichtbaren
           Stände nach (Block auf anderem Gerät): Freunde/Anfragen
           raus statt nur markiert, Suchen frisch, offenes Profil ohne
           Details, Match-Chat mit Blockierter geschlossen,
           Mitglieder-Markierung und Zugang-Listen aktuell. */
        if (state.friends) {
          ['friends', 'following', 'followers'].forEach(function (k) {
            state.friends[k] = (state.friends[k] || []).filter(function (x) {
              return !syncedBlocked[String(x.user_id)];
            });
          });
        }
        if (state.followRequests) {
          ['incoming', 'outgoing'].forEach(function (k) {
            state.followRequests[k] = (state.followRequests[k] || [])
              .filter(function (x) {
                return !syncedBlocked[String(x.user_id)];
              });
          });
          if (!(state.friendsErrors && state.friendsErrors.requests)) {
            setFriendsBadge(state.followRequests.incoming.length,
              state.friendsBadgePlus);
          }
        }
        if (state.friends) renderFriends();
        refreshPeopleSearch(); refreshInviteSearch();
        /* 5148: Block (auch anderes Geraet) entfernt Premium-
           Likes-Zeilen sofort, nicht erst beim Neuladen. */
        document.querySelectorAll('[data-flvc-like-user]').forEach(
          function (row) {
            if (syncedBlocked[row.getAttribute('data-flvc-like-user')])
              row.remove();
          });
        if (state.matchNoticeId != null &&
            syncedBlocked[String(state.matchNoticeId)]) {
          state.matchNotice = null; state.matchNoticeId = null;
          if ($('flvc-dating-cards')) renderDatingCards();
        }
        state.members.forEach(function (m) {
          m.blocked_by_me = !!syncedBlocked[String(m.user_id)];
        });
        if (state.openSheet === 'members') renderMembers();
        if (state.openSheet === 'manage') loadManageLists();
        if (state.openSheet === 'person' && state.personProfileCurrent) {
          var curPid = personIdOf(state.personProfileCurrent);
          if (curPid != null && syncedBlocked[String(curPid)] &&
              !isSelfPerson(state.personProfileCurrent)) {
            renderPersonProfile(state.personProfileCurrent);
          }
        }
        if (state.match && state.match.user &&
            syncedBlocked[String(state.match.user.id)]) {
          var matchWasOpen = !els.matchView.hidden;
          closeMatch(true);
          if (matchWasOpen) showTab('inbox');
        }
        if (state.friend && state.friend.user &&
            syncedBlocked[String(state.friend.user.id)]) {
          var friendWasOpen = els.friendView && !els.friendView.hidden;
          closeFriendVoice(true); /* 129/8307 */
          if (friendWasOpen) showTab(state.friendReturnTab || 'friends');
        }
      }
    }).catch(function () {
      /* Blockliste nicht ladbar: mit lokalem Stand weiterzählen. */
    }).then(function () {
      if (!fresh()) return;
      /* 119/7307: Innen-Jobs zurueckgeben – sonst galt der
         Badge-Lauf als fertig, waehrend Antworten noch liefen
         (Ueberlappung + autoLiveQuiet zu frueh aus). */
      var badgeJobs = [];
      /* Eigenes Profilbild/Name echt laden (Räume liefern kein
         eigenes Bild) – sonst zeigt der Match-Chat nur Initialen,
         obwohl ein Profilbild existiert. Fehler: still, Initialen
         bleiben ehrlich. */
      badgeJobs.push(api('/me/profile').then(function (data) {
        if (!fresh() || !data || !data.profile) return;
        var before = state.myPerson && state.myPerson.avatar_url;
        rememberMe(data.profile);
        var after = state.myPerson && state.myPerson.avatar_url;
        if (before !== after) { /*135 Bild frisch ueberall*/
          if (state.match && !els.matchView.hidden)
            renderMatchMessages(false);
          if (state.friend && els.friendView &&
              !els.friendView.hidden) renderFriendMessages(false);
          if (state.tab === 'dating' &&
              state.datingMode !== 'test') renderDatingCards();
        }
      }).catch(function () { /* Initialen-Fallback bleibt */ }));
      badgeJobs.push(apiGetShared('/follow-requests', { timeoutMs: 8000, maxAttempt: 1 }) /*139*/.then(function (data) {
        if (!fresh() || friendsSeq !== state.friendsSeq) return;
        if (!Array.isArray(data.incoming)) throw unexpectedError();
        var rawIncoming = data.incoming;
        var blockedBadge = blockedIdSet();
        setFriendsBadge(dedupePeople(rawIncoming).filter(function (x) {
          return !blockedBadge[String(x.user_id)];
        }).length, typeof data.incoming_truncated === 'boolean'
          ? data.incoming_truncated
          : typeof data.truncated === 'boolean' ? data.truncated
          : typeof data.has_more === 'boolean' ? data.has_more
          : rawIncoming.length >= 100);
      }).catch(function (e) {
        /* Nicht angemeldet (401) ist kein unbekannter Zaehler. */
        if (fresh() && friendsSeq === state.friendsSeq && e.status !== 401) {
          badgeUnknown('friends');
        }
      }));
      badgeJobs.push(api('/me/activity?type=all').then(function (data) {
        if (!fresh() || activitySeq !== state.activitySeq) return;
        if (!Array.isArray(data.activity)) throw unexpectedError();
        updateActivityBadge(data, true);
        if (state.activity) renderActivity(); /* Snapshot 60 */
      }).catch(function (e) {
        if (fresh() && activitySeq === state.activitySeq && e.status !== 401) {
          state.activityBadgeUnknown = true;
          updateInboxBadge();
        }
      }));
      badgeJobs.push(loadFriendThreads()); /* 4549 */
      var matchReadSeqAtBadges = state.matchReadSeq;
      badgeJobs.push(loadDatingProfile().then(function (p) {
        if (!fresh() || inboxSeq !== state.inboxSeq) return;
        if (!datingActive(p)) {
          clearMatchBadge();
          if (state.inboxLoaded) { state.inbox = null;
            state.inboxLoaded = false; }
          if (state.tab === 'rooms') renderRooms(); /* 114/6849 */
          return;
        }
        return apiGetShared('/inbox',{timeoutMs:6000,maxAttempt:1}).then(function (data) {
          captureDatingTestAccess(data); /* 133 vor Filter */
          if (!fresh() || inboxSeq !== state.inboxSeq) return;
          if (!Array.isArray(data.conversations)) {
            throw unexpectedError();
          }
          /* Snapshot 62: Währenddessen wurde ein Match gelesen –
             diese Summe kann veraltet sein. Frisch nachzählen
             statt Gelesenes wieder als ungelesen zu zeigen. */
          if (matchReadSeqAtBadges !== state.matchReadSeq) {
            loadBadges();
            return;
          }
          /* 114/6841: gleiche Bereinigung wie loadInbox, damit
             Matches in der Chatliste stehen (Bots nie, 6849). */
          var seenM = Object.create(null), seenU = Object.create(null);
          state.inbox = data.conversations.map(function (c) {
            var ids = inboxConvIds(c);
            if (!ids) return null;
            return Object.assign({}, c, { match_id: ids.matchId,
              user: Object.assign(
                mergeDatingTestFlags(c, ids.user),
                { id: ids.userId }) }); /* 133 */
          }).filter(function (c) {
            if (!c || blockedIdSet()[String(c.user.id)] ||
                (isTestBot(c.user) &&
                 !datingTestMatchVisible(c, c.user)) || /* 133 */
                (c.user.age != null && strictAge(c.user.age) == null) ||
                (state.myId != null &&
                  String(c.user.id) === String(state.myId)) ||
                seenM[String(c.match_id)] || seenU[String(c.user.id)])
              return false;
            seenM[String(c.match_id)] = true;
            seenU[String(c.user.id)] = true;
            c.unread = count(c.unread) || 0;
            return true;
          });
          state.inboxLoaded = true;
          /*146/10033: Umbenannt waehrend Match offen =
            Name/Avatar oben frisch, ohne Re-Render/Flackern.*/
          if (state.match && state.match.user &&
              els.matchView && !els.matchView.hidden) {
            var freshMatch146 = state.inbox.filter(function (c) {
              return String(c.match_id) ===
                String(state.match.match_id) && c.user &&
                String(c.user.id) ===
                String(state.match.user.id);
            })[0];
            if (freshMatch146 &&
                (nameOf(freshMatch146.user) !==
                  nameOf(state.match.user) ||
                 /*153 s. Freund: @name/Avatar/TEST-Wechsel*/
                 usernameLabel(freshMatch146.user.username) !==
                   usernameLabel(state.match.user.username) ||
                 str(freshMatch146.user.avatar_url) !==
                   str(state.match.user.avatar_url) ||
                 isDatingTestProfile(freshMatch146.user) !==
                   isDatingTestProfile(state.match.user))) {
              state.match.user = freshMatch146.user;
              els.matchName.textContent =
                nameOf(freshMatch146.user);
              els.matchName.title = nameOf(freshMatch146.user);
              /*149/10324: Titel-Aria mit umbenennen. */
              if (els.matchName.parentElement)
                els.matchName.parentElement.setAttribute(
                  'aria-label', 'Profil von ' +
                  nameOf(freshMatch146.user) + ' anzeigen');
              /*148/10234: Meta/Aria oben mit umbenennen*/
              els.matchMeta.textContent =
                isDatingTestProfile(freshMatch146.user)
                ? '🤖 TEST-Profil · keine echte Person'
                : usernameLabel(freshMatch146.user.username) || '';
              els.matchMeta.title = els.matchMeta.textContent;
              /*153 TEST-Status oben ehrlich mitziehen*/
              if (els.matchAva) {
                els.matchAva.replaceChildren(
                  avatar(freshMatch146.user, false, true));
                els.matchAva.setAttribute('aria-label',
                  'Profil von ' + nameOf(freshMatch146.user) +
                  ' anzeigen');
                els.matchAva.title = 'Profil von ' +
                  nameOf(freshMatch146.user) + ' anzeigen';
              }
              syncTextUi('match'); /*155 Platzhalter/Titel neuer Name*/
            }
          }
          state.inboxUnread = inboxUnreadTotal(data);
          /* Snapshot 74 (2858): wie loadInbox Server-truncated. */
          state.inboxRawCapped = typeof data.truncated === 'boolean'
            ? data.truncated
            : (Array.isArray(data.conversations) ? data.conversations.length : 0) >= 100;
          state.inboxBadgePlus = state.inboxRawCapped;
          state.inboxBadgeUnknown = false;
          updateInboxBadge();
          /* 116/7041: Matches sofort in die Chatliste rendern,
             nicht erst beim naechsten Auto-Live-Tick (4 s) -
             beim Start fehlte die Match-Zeile sonst. */
          if (state.tab === 'rooms' && els.listView &&
              !els.listView.hidden) renderRooms();
        });
      }).catch(function (e) {
        if (fresh() && inboxSeq === state.inboxSeq && e.status !== 401) {
          state.inboxBadgeUnknown = true;
          updateInboxBadge();
        }
      }));
      return Promise.all(badgeJobs.map(function (job) {
        return Promise.resolve(job).catch(function () {});
      }));
    });
  }

  /* ================= Auto-Live (113/6748-6750) =================
     Neue Nachrichten/Zaehler quasi live ohne manuelles
     Aktualisieren: sichtbare Liste alle 4 s, Bereichs-Badges
     (Freunde-Anfragen, Match-/Freunde-Voice, Aktivitaeten,
     Dating-Stand) alle 8 s, sofort bei Sichtbar/Online/Fokus.
     Offene Chats pollen schon selbst (Raum 3 s, Match/Freund
     4 s, Anruf-Signale 4 s). Schutz: nur sichtbar, Backoff bei
     429/503, kein Ueberlappen, bei Aufnahme/Pending/Vorschau/
     Anruf/offenem Sheet/aktivem Scrollen nur Badges (Liste
     danach), Dating-Entdecken-Karten/Swipe nie auto ersetzt,
     Raumliste mit >100 geladenen Raeumen nicht auf Seite 1
     zurueckgesetzt. Einladen-Kasten liegt ausserhalb der
     Freunde-Liste und wird nie wieder aufgeklappt. */
  var autoLiveLastScrollAt = 0;
  var autoLiveForceTimer = null; /* 119/7307 */
  window.addEventListener('scroll', function () {
    autoLiveLastScrollAt = Date.now();
  }, { passive: true });
  function autoLiveTick(force) {
    if (state.sessionLost) return;
    if (document.visibilityState !== 'visible') return;
    if (Date.now() < state.pollBackoffUntil) return;
    if (state.autoLiveBusy) {
      /* 119/7307: Sichtbar/Online/Fokus waehrend eines Laufs
         geht nicht verloren, laeuft direkt danach. */
      if (force) state.autoLiveForcePending = true;
      return;
    }
    if (force && Date.now() - state.autoLiveLastAt < 1500) {
      /* 119/7307: Force knapp nach einem Tick nicht fallen
         lassen (Online direkt nach Intervall-Tick). */
      state.autoLiveForcePending = true;
      if (!autoLiveForceTimer) {
        autoLiveForceTimer = setTimeout(function () {
          autoLiveForceTimer = null;
          if (state.autoLiveForcePending) {
            state.autoLiveForcePending = false;
            autoLiveTick(true);
          }
        }, 1600);
      }
      return;
    }
    state.autoLiveForcePending = false;
    /* 119/7304: Mitternacht – Datum-Pille offener Chats
       frischen, auch ohne neue Nachricht. Render erhaelt
       Scroll/Fokus/Playback und fasst die Voice-Leiste nicht an. */
    if (state.renderedDayKey && state.renderedDayKey !== chatDayKey()) {
      if (state.room && !els.chatView.hidden &&
          (state.messages.length || state.roomVoice.length))
        renderMessages(false);
      else if (state.match && !els.matchView.hidden &&
          state.matchMessages.length) renderMatchMessages(false);
      else if (state.friend && els.friendView &&
          !els.friendView.hidden && state.friendMessages.length)
        renderFriendMessages(false);
      else state.renderedDayKey = chatDayKey();
    }
    state.autoLiveLastAt = Date.now();
    state.autoLiveTick++;
    var badgesDue = !!force || state.autoLiveTick % 2 === 0;
    var jobs = [];
    /*146/10038: Sichtbar/Online/Fokus = offener Chat sofort
      frisch (nicht erst naechster 4s-Poll). Load-Guards der
      Loader verhindern Doppel; Composer/Fokus/Playback
      bleiben durch Render-Restore erhalten.*/
    if (force && !state.openSheet) {
      if (state.room && els.chatView && !els.chatView.hidden)
        jobs.push(loadMessages(false).catch(function () {}));
      else if (state.match && els.matchView &&
          !els.matchView.hidden)
        jobs.push(loadMatchMessages(false).catch(function () {}));
      else if (state.friend && els.friendView &&
          !els.friendView.hidden)
        jobs.push(loadFriendMessages(false).catch(function () {}));
    }
    var busyUi = !!(state.voiceRecorder || state.voicePending ||
      state.voiceStopping || /* 119/7306/7307 */
      state.voicePreviewData || state.busy['voice-send'] ||
      state.matchCall || state.pendingCallOffer ||
      state.callStarting || state.openSheet); /* 120/7409 */
    var scrolling = Date.now() - autoLiveLastScrollAt < 900;
    state.autoLiveBusy = true;
    state.autoLiveQuiet = true;
    try {
      if (!busyUi && !scrolling) {
        if (state.tab === 'rooms' && els.listView &&
            !els.listView.hidden) {
          /* 114/6847: quasi live alle Chatarten; Aufnahme/
             Vorschau/Scroll sperren oben (busyUi/scrolling),
             liveSig+preserveListUi verhindern Scroll-Sprung. */
          jobs.push(loadRooms()); /* 121/7509 auch >100 */
          jobs.push(loadFriendThreads());
          if (datingActive(state.datingProfile))
            jobs.push(loadInbox());
        } else if (state.tab === 'friends' && els.friendsView &&
            !els.friendsView.hidden) {
          jobs.push(loadFriends());
        } else if (state.tab === 'inbox' && els.inboxView &&
            !els.inboxView.hidden) {
          jobs.push(loadInbox());
          jobs.push(loadActivity());
        } else if (state.tab === 'dating' && els.datingView &&
            !els.datingView.hidden) {
          if (state.datingMode === 'matches') {
            var matchBox = $('flvc-dating-matches');
            if (matchBox) jobs.push(loadDatingMatches(matchBox));
          } else if (state.datingMode !== 'test' &&
              !state.datingDragging126 &&
              !state.busy['dating-undo'] &&
              state.autoLiveTick % 4 === 0) {
            /* 126 DATING Auto-Live: alle ~16 s still neue
               Profile laden (aktuelle Karte bleibt, solange
               sie noch da ist; keine Geste wird gestört). */
            jobs.push(loadDatingCardsQuiet126());
          }
          /* Dating-Stand (anderes Geraet: pausiert/aktiviert)
             live nachziehen, Karten nur bei echtem Wechsel. */
          jobs.push(loadDatingProfile().then(function (prof) {
            var key = liveSigOf([!!(prof &&
              isTrue(prof.profile_created)), datingActive(prof),
              !!(prof && isTrue(prof.dating_suspended))]);
            var changed = state.autoDatingKey != null &&
              key !== state.autoDatingKey;
            state.autoDatingKey = key;
            if (changed && state.tab === 'dating' &&
                els.datingView && !els.datingView.hidden &&
                !state.openSheet && !busyUi) {
              if (state.datingMode !== 'test') renderDating();
              if (datingActive(prof) &&
                  state.datingMode !== 'matches' &&
                  state.datingMode !== 'test') loadDatingCards();
            }
          }).catch(function () {}));
        }
      }
      /* 119/7307: Badges laufen parallel zur Liste, aber nie
         doppelt; ein haengender Badge-Endpunkt blockiert die
         quasi-live Liste nicht, Quiet endet erst mit beiden. */
      if (badgesDue && !state.autoBadgesBusy) {
        state.autoBadgesBusy = true;
        jobs.push(Promise.resolve(loadBadges()).catch(function () {})
          .then(function () { state.autoBadgesBusy = false; }));
      }
    } catch (e) { /* naechster Tick versucht es erneut */ }
    Promise.all(jobs.map(function (job) {
      return Promise.resolve(job).catch(function () {});
    })).then(function () {
      state.autoLiveBusy = false;
      state.autoLiveQuiet = false;
      if (state.autoLiveForcePending) {
        state.autoLiveForcePending = false;
        autoLiveTick(true); /* 119/7307 */
      }
    });
  }
  setInterval(function () { autoLiveTick(false); }, 4000);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') autoLiveTick(true);
  });
  window.addEventListener('online', function () {
    autoLiveTick(true);
  });
  window.addEventListener('focus', function () {
    autoLiveTick(true);
  });

  /* ================= 126 TEXT + 127/8103-8110 ============
     Einzel/Gruppe/Raum/Match: Nachrichtenfeld + grünes Mikro,
     Senden erscheint bei Text, Enter sendet. 127: Entwurf je
     Chat (nie Fremd-Entwurf im naechsten Chat), Text-Gate wie
     Voice (Nicht-Mitglied/Bann/Block/kein Match = Feld zu),
     Sende-Race (Weitertippen/Chatwechsel loescht nichts,
     Fokus nie in versteckte Ansicht), Retry mit gleicher
     client_msg_id (keine Doppel-Nachricht nach Timeout). */
  function textUi(kind) {
    return { input: $('flvc-' + kind + '-text-input'),
             send: $('flvc-' + kind + '-text-send') };
  }
  function textTargetId(kind) {
    return kind === 'room' ? (state.room && state.room.id)
      : kind === 'match' ? (state.match && state.match.match_id)
      : (state.friend && state.friend.user && state.friend.user.id);
  }
  function textDraftKey(kind, id) {
    return id == null ? null : kind + ':' + String(id);
  }
  function textGateOpen(kind) {
    if (state.sessionLost) return false;
    if (kind === 'room') {
      /* 129/8306: exakt Voice-Gate (Creator/Admin ohne
         joined schreiben wie sie aufnehmen; Join holt
         sendTextMessage serverbestaetigt nach, Backend
         verlangt Mitgliedschaft ausser Haupt-Admin).
         Reine Moderations-Ansicht bleibt zu. */
      return roomVoiceGateOpen(state.room);
    }
    var id = textTargetId(kind);
    return id != null && voiceTargetCurrent(kind, id);
  }
  /* 134/8849: Entwurf ueberlebt Reload wie WhatsApp -
     sessionStorage (Tab zu = weg, nie localStorage),
     konto-gebunden (fremdes Konto sieht ihn nie), gedeckelt.
     Logout/401 loescht ihn. */
  var DRAFT_KEY134 = 'flvc-text-drafts-v1';
  var draftsRestored134 = false;
  function persistTextDrafts134() {
    try {
      if (state.myId == null || state.sessionLost) return;
      var keys = Object.keys(state.textDrafts || {})
        .filter(function (k) {
          return /^(room|match|friend):\d+$/.test(k) &&
            typeof state.textDrafts[k] === 'string' &&
            state.textDrafts[k].trim();
        }).slice(0, 50);
      if (!keys.length) {
        window.sessionStorage.removeItem(DRAFT_KEY134);
        return;
      }
      var out = {};
      keys.forEach(function (k) {
        out[k] = Array.from(state.textDrafts[k]).slice(0, 1000).join(''); }); /*141 kein halbes Emoji*/
      window.sessionStorage.setItem(DRAFT_KEY134,
        JSON.stringify({ uid: String(state.myId), drafts: out }));
    } catch (e) { /* Speicher zu: Entwurf bleibt Sitzung */ }
  }
  function restoreTextDrafts134() {
    if (draftsRestored134 || state.myId == null) return;
    draftsRestored134 = true;
    try {
      var raw = window.sessionStorage.getItem(DRAFT_KEY134);
      if (!raw) return;
      var data = JSON.parse(raw);
      if (!data || String(data.uid) !== String(state.myId) ||
          !data.drafts || typeof data.drafts !== 'object') {
        window.sessionStorage.removeItem(DRAFT_KEY134);
        return;
      }
      Object.keys(data.drafts).slice(0, 50).forEach(function (k) {
        if (/^(room|match|friend):\d+$/.test(k) &&
            typeof data.drafts[k] === 'string' &&
            data.drafts[k].trim() &&
            !state.textDrafts[k])
          state.textDrafts[k] = Array.from(data.drafts[k]).slice(0, 1000).join(''); /*141*/
      });
    } catch (e) { /* kaputt/blockiert: ehrlich ohne Entwurf */ }
  }
  function clearStoredTextDrafts134() {
    draftsRestored134 = false;
    try { window.sessionStorage.removeItem(DRAFT_KEY134); }
    catch (e) {}
  }
  function saveTextDraft(kind) {
    var ui = textUi(kind), key = textDraftKey(kind, textTargetId(kind));
    if (!ui.input || !key) return;
    if (ui.input.value) state.textDrafts[key] = ui.input.value;
    else delete state.textDrafts[key];
    persistTextDrafts134(); /* 134 */
  }
  function restoreTextDraft(kind) {
    var ui = textUi(kind), key = textDraftKey(kind, textTargetId(kind));
    if (!ui.input) return;
    ui.input.value = (key && state.textDrafts[key]) || '';
    syncTextUi(kind);
  }
  function parkTextDraft(kind) {
    saveTextDraft(kind);
    var ui = textUi(kind);
    if (ui.input) ui.input.value = '';
    syncTextUi(kind);
  }
  /* 129/8307: Entwurf + Retry-Pending dieses Chats weg
     (Unmatch/Block/Gone/Leave/Delete). Feld leeren, ohne
     den geloeschten Entwurf erneut zu parken. */
  function clearTextDraft(kind) {
    var key = textDraftKey(kind, textTargetId(kind));
    if (key) {
      delete state.textDrafts[key];
      delete state.textPendingIds[key];
      persistTextDrafts134(); /* 134 */
    }
    var ui = textUi(kind);
    if (ui.input) ui.input.value = '';
    syncTextUi(kind);
  }
  /* 129/8303: eine Voice-Busy-Definition fuer UI + Senden. */
  function textVoiceBusy(kind) {
    return !!((state.voiceRecorder || state.voiceStopping ||
      state.voicePending || state.voicePreviewData) &&
      ((state.voiceRecordingTarget &&
        state.voiceRecordingTarget.kind === kind) ||
       state.voicePendingKind === kind ||
       (state.voicePreviewData &&
        state.voicePreviewData.kind === kind)));
  }
  function textViewVisible(kind) {
    var view = kind === 'room' ? els.chatView
      : kind === 'match' ? els.matchView : els.friendView;
    return !!(view && !view.hidden);
  }
  /*145: Jump-Pille ueber der echten Composer-Hoehe.*/
  function syncJump145(kind) {
    var jump = kind === 'room' ? els.jump
      : kind === 'match' ? els.matchJump : els.friendJump;
    var ui = textUi(kind);
    var bar = ui.input && ui.input.closest
      ? ui.input.closest('.flvc-voice-bar') : null;
    if (jump && bar && bar.offsetHeight > 0)
      jump.style.bottom = (bar.offsetHeight + 10) + 'px';
  }
  function syncTextUi(kind) {
    var ui = textUi(kind);
    if (!ui.input || !ui.send) return;
    var gate = textGateOpen(kind);
    var voiceBusy = textVoiceBusy(kind); /* 129/8303 */
    var busyKey = 'text-send-' + kind + ':' + String(textTargetId(kind));
    ui.input.disabled = !gate || voiceBusy;
    /*155/KI22 13114: Platzhalter nennt den Thread wie
      WhatsApp (Name oben = Ziel unten, kein Fremd-Chat). */
    var threadName155 = kind === 'room'
      ? cleanDisplayText(state.room && state.room.name, 40)
      : kind === 'match'
      ? (state.match && state.match.user
          ? cleanDisplayText(nameOf(state.match.user), 40) : '')
      : (state.friend && state.friend.user
          ? cleanDisplayText(nameOf(state.friend.user), 40) : '');
    var writeLabel155 = threadName155
      ? 'Nachricht ' + (kind === 'room' ? 'in ' : 'an ') +
        threadName155 + ' schreiben' : 'Nachricht schreiben';
    ui.input.setAttribute('aria-label', writeLabel155);
    /*153/KI14 (12033): Grund ehrlich statt pauschal zu. */
    ui.input.placeholder = gate
      ? (threadName155 ? 'Nachricht ' +
          (kind === 'room' ? 'in ' : 'an ') + threadName155 + ' …'
          : 'Nachricht …')
      : state.sessionLost ? 'Bitte neu anmelden'
      : kind === 'room' && state.room && isTrue(state.room.room_banned)
        ? 'Du bist hier gesperrt'
      : kind === 'room' ? 'Nur Teilnehmer können schreiben'
      : 'Schreiben nicht möglich';
    ui.send.hidden = !gate || voiceBusy || !ui.input.value.trim();
    /* 138/9224 WhatsApp: Text da = Senden statt Mikro (nie
       beide Kreise), Aufnahme/Vorschau behaelt Mikro/Stopp. */
    var mic138 = voiceUi(kind).record;
    if (mic138) mic138.hidden = gate && !voiceBusy &&
      !!ui.input.value.trim();
    ui.send.disabled = !!state.busy[busyKey];
    /*155 13115: Limit (Raum 500, sonst 1000) schon beim
      Tippen ehrlich: aria-invalid + Rest im Titel, Senden
      bleibt tippbar und erklaert per Toast statt totem Knopf.*/
    var max155 = kind === 'room' ? 500 : 1000;
    var len155 = codePointLen(ui.input.value.trim());
    var over155 = len155 > max155;
    ui.input.setAttribute('aria-invalid', over155 ? 'true' : 'false');
    ui.send.dataset.over155 = over155 ? '1' : '';
    ui.send.title = state.busy[busyKey] ? 'Nachricht wird gesendet'
      : over155 ? 'Zu lang: ' + len155 + '/' + max155 + ' Zeichen'
      : len155 > max155 * 0.8
        ? 'Textnachricht senden (' + len155 + '/' + max155 + ')'
        : 'Textnachricht senden';
    ui.send.setAttribute('aria-label', ui.send.title);
    if (textViewVisible(kind)) syncThreadTitle155();
    /* 130/8408: mehrzeilig wie WhatsApp, Feld waechst bis
       120px mit (versteckt: keine Hoehe festnageln). */
    if (ui.input.tagName === 'TEXTAREA') {
      ui.input.style.height = 'auto';
      if (ui.input.scrollHeight > 0)
        ui.input.style.height =
          Math.min(ui.input.scrollHeight, 120) + 'px';
    }
    syncJump145(kind); /*145*/
  }
  /*146 Nachrichten-Queue echt (PWA offline): Text offline
    oder bei Netzfehler lokal (nur dieses Geraet, max 20,
    7 Tage) mit client_msg_id (Server-Dedupe) parken, bei
    online der Reihe nach echt senden. Status ehrlich:
    geparkt != gesendet. 4xx (Block/Wortfilter) = ehrlich
    verwerfen + melden, 401/429/Netz = behalten. Voice wird
    NICHT geparkt (kein Fake), nur Text. */
  var QUEUE146_KEY = 'flivanto:msgQueue146';
  /*147: Queue ist konto-gebunden. Eintraege eines anderen
    Kontos (oder Alt-Eintraege ohne Konto aus 146) werden
    auf diesem Geraet NIE gesendet und beim Speichern auch
    nicht geloescht (fremdes Konto kann sie spaeter selbst
    senden; Alt-Eintraege laufen nach 7 Tagen ab). Vor
    bekannter eigener ID wird nichts gesendet. */
  function queue147LoadAll() {
    try {
      var a146 = JSON.parse(localStorage.getItem(QUEUE146_KEY) || '[]');
      if (!Array.isArray(a146)) return [];
      var cut146 = Date.now() - 7 * 24 * 3600 * 1000;
      return a146.filter(function (q) {
        return q && ['room', 'match', 'friend'].indexOf(q.kind) !== -1 &&
          validId(q.targetId) != null &&
          typeof q.body === 'string' && q.body.trim() &&
          /*153: Codepoints wie Server/Senden (UTF-16-Laenge
            sperrte Emoji-Texte >500 Zeichen aus der Queue),
            Raum max. 500, Einzel/Match max. 1000. */
          codePointLen(q.body.trim()) <=
            (q.kind === 'room' ? 500 : 1000) &&
          typeof q.client_msg_id === 'string' &&
          /^[A-Za-z0-9._:-]{1,64}$/.test(q.client_msg_id) &&
          num(q.queued_at) > cut146 &&
          /*153: Zukunfts-Stempel (Uhr/Tamper) verfaellt ehrlich
            statt ewig geparkt zu bleiben (5 Min. Toleranz). */
          num(q.queued_at) <= Date.now() + 5 * 60 * 1000;
      }).slice(0, 40);
    } catch (e) { return []; }
  }
  function queue146Load() {
    if (state.myId == null) return [];
    return queue147LoadAll().filter(function (q) {
      return q.owner != null &&
        String(q.owner) === String(state.myId);
    }).slice(0, 20);
  }
  function queue146Save(list146) {
    var mine147 = list146.slice(0, 20);
    var saved149 = false;
    try {
      /*149: fremde Eintraege nicht auf 20 abschneiden -
         Platz ist 40 gesamt, eigene max. 20. */
      var foreign147 = queue147LoadAll().filter(function (q) {
        return state.myId == null || q.owner == null ||
          String(q.owner) !== String(state.myId);
      }).slice(0, Math.max(0, 40 - mine147.length));
      localStorage.setItem(QUEUE146_KEY,
        JSON.stringify(foreign147.concat(mine147)));
      saved149 = true;
    } catch (e) {}
    /*147: Status in Liste/Raum/Freund/Match sichtbar. */
    document.querySelectorAll('[data-queue147]')
      .forEach(function (el146) {
        el146.hidden = !mine147.length;
        el146.textContent = mine147.length
          ? '📥 ' + mine147.length + ' Nachricht(en) geparkt – ' +
            'werden bei Verbindung gesendet (noch nicht gesendet).'
          : '';
      });
    return saved149; /*149 ehrlich: voll = nicht geparkt*/
  }
  /*149 PWA Offline-Queue: Background-Sync registrieren, wo
     der Browser es kann (Chrome/Android). SW stoesst dann
     offene Fenster an; ohne Sync bleibt online/Start/
     Rueckkehr der ehrliche Weg. Nie Erfolg behaupten. */
  function queue149RegisterSync() {
    try {
      if (!('serviceWorker' in navigator) ||
          !navigator.serviceWorker.ready) return;
      navigator.serviceWorker.ready.then(function (reg149) {
        if (reg149 && reg149.sync && reg149.sync.register)
          return reg149.sync.register('flivanto-msg-queue149');
      }).catch(function () {});
    } catch (e) {}
  }
  function queue146Add(kind, targetId, body, clientId) {
    if (state.myId == null) return false; /*147 ohne Konto nie parken*/
    var list146 = queue146Load();
    if (list146.some(function (q) {
      return q.client_msg_id === clientId; })) return true;
    if (list146.length >= 20) return false;
    list146.push({ kind: kind, targetId: targetId, body: body,
      client_msg_id: clientId, queued_at: Date.now(),
      owner: String(state.myId) });
    /*149: nur geparkt behaupten, wenn echt gespeichert. */
    if (!queue146Save(list146) || !queue146Load().some(
        function (q) { return q.client_msg_id === clientId; }))
      return false;
    queue149RegisterSync();
    return true;
  }
  var queue146Flushing = false;
  /*147: begrenzter Retry (15 s, Verdopplung, max. 2 Min,
    max. 8 Versuche) statt ewig geparkt bis zum Neustart;
    danach ehrlich geparkt, neuer Versuch bei online/Start. */
  var queue147Attempts = {};
  var queue147Timer = null;
  function queue147ScheduleRetry(clientId, retryAfterSec153) {
    /*153/KI35: laufender Timer verbrennt keine Versuche;
      429-Retry-After des Servers wird respektiert (nie
      frueher erneut senden als erlaubt, max. 10 Min).*/
    if (queue147Timer) return;
    var n147 = (queue147Attempts[clientId] || 0) + 1;
    queue147Attempts[clientId] = n147;
    if (n147 > 8) return;
    var wait153 = Math.min(15000 * Math.pow(2, n147 - 1), 120000);
    if (isFinite(retryAfterSec153) && retryAfterSec153 > 0)
      wait153 = Math.max(wait153,
        Math.min(retryAfterSec153 * 1000, 600000));
    queue147Timer = setTimeout(function () {
      queue147Timer = null;
      queue146Flush();
    }, wait153);
  }
  function queue146Flush() {
    /*153/KI35: geparkt-Banner auch offline zeigen (Konto
      bekannt), sonst wirkt Geparktes wie verloren.*/
    if (state.myId != null && !queue146Flushing)
      queue146Save(queue146Load());
    if (queue146Flushing || !navigator.onLine ||
        state.myId == null) return; /*147 erst mit Konto*/
    var list146 = queue146Load();
    queue146Save(list146);
    if (!list146.length) return;
    queue146Flushing = true;
    var q146 = list146[0];
    var path146 = q146.kind === 'room'
      ? '/chat-rooms/' + encodeURIComponent(q146.targetId) + '/messages'
      : q146.kind === 'match' ? '/messages'
      : '/chat-rooms/friend-text';
    var payload146 = q146.kind === 'match'
      ? { match_id: idNum(q146.targetId), body: q146.body,
          client_msg_id: q146.client_msg_id }
      : q146.kind === 'friend'
      ? { user_id: idNum(q146.targetId), body: q146.body,
          client_msg_id: q146.client_msg_id }
      : { body: q146.body, client_msg_id: q146.client_msg_id };
    api(path146, { method: 'POST', timeoutMs: 10000,
      body: payload146 }).then(function () {
      delete queue147Attempts[q146.client_msg_id];
      queue146Save(queue146Load().filter(function (x) {
        return x.client_msg_id !== q146.client_msg_id; }));
      toast('📥 Geparkte Nachricht gesendet.');
      queue146Flushing = false;
      /*147: offener Ziel-Chat zeigt sie sofort (Auto-Live),
        anderer Chat/Fokus bleibt unberuehrt. */
      if (String(textTargetId(q146.kind)) ===
            String(q146.targetId) && textViewVisible(q146.kind)) {
        var reload147 = q146.kind === 'room' ? loadMessages
          : q146.kind === 'match' ? loadMatchMessages
          : loadFriendMessages;
        reload147(false).catch(function () {});
      }
      queue146Flush();
    }).catch(function (e) {
      queue146Flushing = false;
      if (e && e.status >= 400 && e.status < 500 &&
          e.status !== 401 && e.status !== 408 &&
          e.status !== 429) {
        delete queue147Attempts[q146.client_msg_id];
        queue146Save(queue146Load().filter(function (x) {
          return x.client_msg_id !== q146.client_msg_id; }));
        toast('Geparkte Nachricht nicht gesendet: ' +
          (e.message || 'abgelehnt.'));
        queue146Flush();
      } else if (!e || e.status !== 401) {
        /* Netz/408/429/5xx: begrenzt erneut versuchen.
           401: ehrlich geparkt, kein Retry-Sturm. */
        queue147ScheduleRetry(q146.client_msg_id, e && e.retryAfter); /*153*/
      }
    });
  }
  window.addEventListener('online', function () {
    queue147Attempts = {}; /*147 frische Verbindung, frisch zaehlen*/
    queue146Flush();
  });
  /*149: Rueckkehr in die App / SW-Sync-Anstoss sendet
     Geparktes (kein Update-Check, kein Banner). */
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && navigator.onLine) queue146Flush();
  });
  window.addEventListener('message', function (ev149) {
    if (ev149.origin === location.origin && ev149.data &&
        ev149.data.type === 'flivanto:queue-flush149')
      queue146Flush();
  });
  try {
    if ('serviceWorker' in navigator)
      navigator.serviceWorker.addEventListener('message',
        function (ev149) {
          if (ev149.data &&
              ev149.data.type === 'flivanto:queue-flush149')
            queue146Flush();
        });
  } catch (e) {}
  function sendTextMessage(kind) {
    var ui = textUi(kind);
    if (!ui.input) return;
    var targetId = textTargetId(kind);
    var busyKey = 'text-send-' + kind + ':' + String(targetId);
    var raw = ui.input.value, body = raw.trim();
    if (!body || state.busy[busyKey]) return;
    /* 129/8303: Enter-Race parallel zu Aufnahme/Vorschau
       dieses Chats sendet nichts (Feld ist dann zu, aber
       ein Rennen vor dem Sync darf nicht durch). */
    if (textVoiceBusy(kind)) { syncTextUi(kind); return; }
    if (!textGateOpen(kind)) {
      toast(kind === 'room'
        ? 'Nur Teilnehmer können hier schreiben. Es wurde nichts gesendet.'
        : kind === 'match'
        ? 'Dieser Match-Chat ist nicht mehr verfügbar. Es wurde nichts gesendet.'
        : 'Nachrichten gehen nur mit gegenseitigen Freunden. Es wurde nichts gesendet.');
      syncTextUi(kind); return;
    }
    var max = kind === 'room' ? 500 : 1000;
    if (codePointLen(body) > max) {
      toast('Nachricht zu lang (max. ' + max + ' Zeichen). Es wurde nichts gesendet.');
      return;
    }
    /*145: Fokus nur zurueck, wenn er im Composer war.*/
    var focusComposer145 = document.activeElement === ui.input ||
      document.activeElement === ui.send;
    var draftKey = textDraftKey(kind, targetId);
    var pending = state.textPendingIds[draftKey];
    if (!pending || pending.body !== body) {
      pending = { body: body, id: clientMsgId() };
      state.textPendingIds[draftKey] = pending;
    }
    var path, payload, reload;
    if (kind === 'room') {
      path = '/chat-rooms/' + encodeURIComponent(targetId) + '/messages';
      payload = { body: body, client_msg_id: pending.id };
      reload = function () { return loadMessages(false); };
    } else if (kind === 'match') {
      path = '/messages';
      payload = { match_id: idNum(targetId), body: body,
                  client_msg_id: pending.id };
      reload = function () { return loadMatchMessages(false); };
    } else {
      path = '/chat-rooms/friend-text';
      payload = { user_id: idNum(targetId), body: body,
                  client_msg_id: pending.id };
      reload = function () { return loadFriendMessages(false); };
    }
    if (!navigator.onLine) { /*146 offline parken*/
      if (queue146Add(kind, targetId, body, pending.id)) {
        delete state.textPendingIds[draftKey];
        if (ui.input.value === raw ||
            ui.input.value.trim() === body) ui.input.value = '';
        saveTextDraft(kind); syncTextUi(kind);
        toast('📥 Offline geparkt – wird bei Verbindung ' +
          'gesendet. Noch nicht gesendet.');
      } else toast('Konnte nicht geparkt werden (Queue voll?). Nachricht bleibt im Feld.');
      return;
    }
    state.busy[busyKey] = true; syncTextUi(kind);
    /* 129/8306: Creator/Admin ohne joined erst
       serverbestaetigt beitreten (wie Voice 4941), dann
       Text senden. Haupt-Admin (can_send_voice) braucht
       laut Backend keine Mitgliedschaft. Join-Fehler =
       ehrlicher Sende-Fehler, Entwurf+Pending bleiben. */
    var preJoin = Promise.resolve();
    if (kind === 'room' && state.room &&
        !isTrue(state.room.joined) &&
        !isTrue(state.room.can_send_voice) &&
        (state.isAdminGlobal || isTrue(state.room.is_creator))) {
      var joinRoomId = targetId;
      preJoin = api('/chat-rooms/' + encodeURIComponent(joinRoomId) +
        '/join', { method: 'POST', timeoutMs: 8000, body: {} }) /*139*/.then(function (data) {
        if (!roomEchoMatches(data, joinRoomId) ||
            (data && 'joined' in data && data.joined != null &&
             !isTrue(data.joined) && !isTrue(data.already_member)))
          throw actionMismatchError();
        /* Chatwechsel waehrend Join: Text geht trotzdem ans
           Ziel (wie normaler Sende-Chatwechsel), nur der
           fremde View-Stand wird nicht angefasst. */
        if (state.room && String(state.room.id) === String(joinRoomId)) {
          state.room.joined = true;
          state.room.my_invite = false;
          state.room.my_join_request = false;
          syncVoiceUi();
        }
      });
    }
    preJoin.then(function () {
      return api(path, { method: 'POST', timeoutMs: 10000, body: payload }); /*139*/
    }).then(function () {
      delete state.textPendingIds[draftKey];
      var stillHere = String(textTargetId(kind)) === String(targetId);
      if (stillHere) {
        /* Nur das Gesendete raus: waehrend des Sendens
           Weitergetipptes bleibt als Entwurf stehen. */
        if (ui.input.value === raw ||
            ui.input.value.trim() === body) ui.input.value = '';
        else if (ui.input.value.indexOf(raw) === 0)
          ui.input.value = ui.input.value.slice(raw.length)
            .replace(/^\s+/, '');
        saveTextDraft(kind); syncTextUi(kind);
        if (focusComposer145 && !state.openSheet &&
            textViewVisible(kind)) { try { ui.input.focus({ preventScroll: true }); } catch (e144) { ui.input.focus(); } } /*144+145*/
        /* 129/8304: POST ok, Reload-Fehler ist KEIN
           Sende-Fehler (kein Toast, Feld/ID bleiben
           erledigt, kein Doppel durch Neutippen).
           Naechster Poll/Auto-Live holt den Stand. */
        return reload().catch(function () {});
      }
      /* Chat gewechselt: dessen Entwurf/Fokus nie anfassen.
         Nur das Gesendete aus dem geparkten Entwurf raus,
         Weitergetipptes bleibt (wie im offenen Chat). */
      var parked = state.textDrafts[draftKey];
      if (parked === raw || (parked && parked.trim() === body))
        delete state.textDrafts[draftKey]; /* 132 */
      else if (parked && parked.indexOf(raw) === 0) {
        var rest = parked.slice(raw.length).replace(/^\s+/, '');
        if (rest) state.textDrafts[draftKey] = rest;
        else delete state.textDrafts[draftKey];
      }
      persistTextDrafts134(); /* 134 gesendeter Entwurf weg */
    }).catch(function (e) {
      /* 129/8304: hier landen nur Join-/POST-Fehler. */
      /*146 Netzfehler/Timeout: echt parken (client_msg_id
        dedupe), Feld leeren, Status ehrlich geparkt. */
      if ((!e || !e.status || e.timeout) &&
          queue146Add(kind, targetId, body, pending.id)) {
        delete state.textPendingIds[draftKey];
        if (String(textTargetId(kind)) === String(targetId) &&
            (ui.input.value === raw ||
             ui.input.value.trim() === body)) {
          ui.input.value = ''; saveTextDraft(kind);
        }
        toast('📥 Verbindung weg – Nachricht geparkt, ' +
          'wird bei Verbindung gesendet.');
        return;
      }
      /* Entwurf + client_msg_id bleiben fuer ehrlichen Retry. */
      toast(e.message || 'Nachricht konnte nicht gesendet werden.');
      if (focusComposer145 && !state.openSheet &&
          String(textTargetId(kind)) === String(targetId) &&
          textViewVisible(kind)) { /*145*/
        try { ui.input.focus({ preventScroll: true }); }
        catch (e144) { ui.input.focus(); } } /*144*/
    }).then(function () {
      state.busy[busyKey] = false; syncTextUi(kind);
    });
  }
  ['room', 'match', 'friend'].forEach(function (kind) {
    var ui = textUi(kind);
    if (!ui.input || !ui.send) return;
    ui.input.addEventListener('input', function () {
      saveTextDraft(kind); syncTextUi(kind);
    });
    ui.input.addEventListener('keydown', function (ev) {
      /* 130/8408: Enter sendet, Shift+Enter = neue Zeile.
         IME-Komposition (isComposing/keyCode 229, Android-
         Tastaturen) sendet nie halbfertig. */
      if (ev.key === 'Enter' && !ev.shiftKey&&!ev.ctrlKey&&!ev.altKey&&!ev.metaKey && !ev.isComposing &&
          ev.keyCode !== 229 && ev.which !== 229) {
        ev.preventDefault(); sendTextMessage(kind);
      }
    });
    /* 130/8408: Senden-Tipp klaut den Fokus nicht (Tastatur
       bleibt offen wie WhatsApp), Klick feuert weiter. */
    ui.send.addEventListener('mousedown', function (ev) {
      ev.preventDefault();
    });
    ui.send.addEventListener('click', function () { sendTextMessage(kind); });
    syncTextUi(kind);
  });

  /*152 Chat WhatsApp Glass Neon Extras, 153 KI11/KI12/KI13
    zusammengefuehrt: +-Sheet (Wuerfel crypto/Live/Gift ehrlich
    ohne Fake-Room/-Buchung/Date-Pin/Umfrage/View-Once-Hinweis),
    SmartReply regelbasiert aus letzter Nachricht (keine KI),
    Suche im Chat mit Treffer-Navigation (KI12, ersetzt prompt),
    Archiv/Stumm/Ungelesen echt in der Liste oben (KI12,
    appendPrefActions153), Action-Sheet statt prompt-Menue
    (KI11: Reply/Reaktionen/Msg-Pin/Weiterleiten/Bearbeiten/
    Loeschen), Voice-Tempo 1/1,5/2x. fill() ueberschreibt
    keinen Entwurf und fuellt nur den Composer der eigenen
    Ansicht (kein versteckter Raum-Fallback), Date-Pin pro
    Gespraech (kind+ID) statt pro Ansichtstyp (leakte sonst in
    fremde Chats), Alt-Pins geloescht, Pin/Reaktion je Chat.
    Ehrlich lokal wo kein Backend: Reaktion/Pin/Date-Pin nur
    auf diesem Geraet, Geschenke nur im Live, hier wird
    nichts gebucht. */
  (function chatExtras152() {
    function LS153(){return state.myId?'flv152chat:'+state.myId:null;} /*153 konto-gebunden*/
    function load() { if(!LS153())return {}; try { var o = JSON.parse(localStorage.getItem(LS153()) || '{}');
      return (o && typeof o === 'object' && !Array.isArray(o)) ? o : {}; }
      catch (e) { return {}; } }
    var REACT155 = ['❤️', '😂', '😮', '😢', '👍', '🔥'];
    /*155/13123+13130: Speicher ehrlich begrenzen statt still
      vollaufen (Quota-Fehler = Reaktion/Pin war weg, UI tat
      so als ob). Nur gueltige Reaktionen/Pins behalten,
      max. 300 Reaktionen (aelteste raus), save meldet Erfolg. */
    function prune155(o) {
      var reacts = [];
      Object.keys(o).forEach(function (k) {
        if (k.indexOf('react153:') === 0) {
          if (REACT155.indexOf(o[k]) === -1) delete o[k];
          else reacts.push(k);
        } else if (k.indexOf('msgpin153:') === 0) {
          var pin = o[k];
          if (!pin || !/^[A-Za-z0-9_-]+$/.test(String(pin.id || '')) ||
              typeof pin.text !== 'string' || !pin.text.trim())
            delete o[k];
          else pin.text = pin.text.slice(0, 160);
        } });
      while (reacts.length > 300) delete o[reacts.shift()];
      return o; }
    function save(o) { if (!LS153()) return false;
      try { localStorage.setItem(LS153(),
        JSON.stringify(prune155(o))); return true; }
      catch (e) { return false; } }
    function visibleInput() {
      var ids = ['flvc-room-text-input', 'flvc-match-text-input', 'flvc-friend-text-input'];
      for (var i = 0; i < ids.length; i++) { var n = $(ids[i]); if (n && n.offsetParent !== null && !n.disabled) return n; }
      return null; /*153: nie verstecktes Feld eines anderen Chats*/
    }
    function viewKey() {
      /*153: Pin/Reaktion je echtem Chat, nicht je Ansicht
        (vorher teilten alle Raeume denselben Pin). */
      var v = document.querySelector('.flvc-chatview:not([hidden])');
      if (!v) return 'chat';
      if (v.id === 'flvc-chat-view' && state.room)
        return 'g:' + state.room.id;
      if (v.id === 'flvc-match-view' && state.match)
        return 'm:' + state.match.match_id;
      if (v.id === 'flvc-friend-view' && state.friend &&
          state.friend.user)
        return 's:' + state.friend.user.id;
      return v.id;
    }
    /*12026: Alt-Pins (nur Ansichtstyp) loeschen, nie anzeigen*/
    (function () { var o = load(), dirty = false;
      Object.keys(o).forEach(function (k) {
        if (/^pin:flvc-(chat|match|friend)-view$/.test(k) || k === 'pin:chat') {
          delete o[k]; dirty = true; } });
      if (dirty) save(o); })();
    function kindOfView(v) {
      return !v ? null : v.id === 'flvc-match-view' ? 'match'
        : v.id === 'flvc-friend-view' ? 'friend'
        : v.id === 'flvc-chat-view' ? 'room' : null; }
    function pinKey153() {
      var v = document.querySelector('.flvc-chatview:not([hidden])');
      var kind = kindOfView(v), id = kind ? textTargetId(kind) : null;
      return (kind && id != null && String(id) !== '')
        ? 'pin:' + kind + ':' + String(id) : null; }
    function inputForBar(bar) {
      var v = bar && bar.closest ? bar.closest('.flvc-chatview') : null;
      if (!v || v.hidden) return null;
      var n = v.querySelector('.flvc-text-input');
      return (n && !n.disabled) ? n : null; }
    /*12021-12024+KI12: Entwurf erhalten, nur anhaengen;
      mit bar nur dessen Composer, ohne bar nur sichtbares
      Feld (nie verstecktes Feld eines anderen Chats). */
    function fill(text, bar) {
      var n = bar ? inputForBar(bar) : visibleInput();
      if (!n) { toast('Erst einen Chat öffnen – nichts eingefügt.'); return false; }
      var cur = n.value;
      n.value = cur.trim() ? cur.replace(/\s+$/, '') + '\n' + text : text;
      n.dispatchEvent(new Event('input', { bubbles: true }));
      try { n.focus({ preventScroll: true }); } catch (e) { n.focus(); }
      try { n.setSelectionRange(n.value.length, n.value.length); } catch (e2) {}
      return true; }
    function dice153() { /*12021: crypto statt Math.random*/
      try { var a = new Uint32Array(1);
        do { crypto.getRandomValues(a); } while (a[0] >= 4294967292);
        return 1 + (a[0] % 6); }
      catch (e) { return 1 + Math.floor(Math.random() * 6); } }
    /*12024: regelbasiert, ehrlich keine KI*/
    function smartReplies153(bar) {
      var v = bar && bar.closest ? bar.closest('.flvc-chatview') : null;
      var msgs = v ? v.querySelectorAll('.flvc-msg') : [];
      var last = '';
      for (var i = msgs.length - 1; i >= 0; i--) { /*nie auf eigene*/
        var w = msgs[i].closest ? msgs[i].closest('.flvc-msg-wrap') : null;
        if (w && w.querySelector('.flvc-msg-who-mine145')) continue;
        last = msgs[i].textContent.toLowerCase(); break; }
      if (/wann|uhr|zeit|treffen/.test(last))
        return ['Passt mir! 😊', 'Wann genau?', 'Heute Abend?'];
      if (/\?/.test(last))
        return ['Ja, gern! 😊', 'Erzähl mehr!', 'Gute Frage – du zuerst?'];
      if (/danke|schön|schoen|toll|super/.test(last))
        return ['Sehr gern! 😊', 'Freut mich!', 'Erzähl mehr!'];
      return ['Klingt gut! 😊', 'Erzähl mehr!', 'Wann hast du Zeit?']; }
    document.querySelectorAll('.flvc-voice-bar').forEach(function (bar) {
      if (bar.dataset.x152) return; bar.dataset.x152 = '1';
      var row = el('div', 'flvc-x152-row');
      var plus = el('button', 'flvc-x152-btn', '+'); plus.type = 'button';
      plus.setAttribute('aria-label', 'Mehr: Würfel, Live, Date-Pin, Umfrage');
      plus.setAttribute('aria-expanded', 'false');
      var search = el('button', 'flvc-x152-btn', '🔎'); search.type = 'button';
      search.setAttribute('aria-label', 'Suche im Chat');
      row.appendChild(plus); row.appendChild(search);
      var chips = smartReplies153(bar).map(function (s) {
        var c = el('button', 'flvc-x152-chip', s); c.type = 'button';
        c.setAttribute('aria-label', 'Antwortvorschlag (regelbasiert, keine KI): ' + s);
        c.addEventListener('click', function () { fill(c.textContent, bar); });
        row.appendChild(c); return c; });
      bar._x153chips = chips;
      bar.insertBefore(row, bar.firstChild);
      var sheet = el('div', 'flvc-x152-sheet'); sheet.hidden = true;
      function closeSheet() { sheet.hidden = true;
        plus.setAttribute('aria-expanded', 'false'); }
      function item(label, fn) {
        var b = el('button', 'flvc-x152-item', label); b.type = 'button';
        b.addEventListener('click', function () { closeSheet(); fn(); });
        sheet.appendChild(b);
      }
      item('🎲 Zauber-Würfel werfen', function () {
        fill('🎲 Zauber-Würfel: ' + dice153() + ' gewürfelt!', bar);
      });
      item('📡 Live-Einladung', function () { /*12022 kein Fake-Room*/
        fill('📡 Ich gehe auf Flivanto live – komm gern vorbei, ' +
          'sobald mein Live-Room offen ist!', bar);
      });
      item('🎁 Geschenk (nur im Live)', function () { /*12023*/
        toast('Geschenke gehen nur im Live (71 Stück). ' +
          'Hier im Chat wird nichts gesendet oder gebucht.');
        fill('🎁 Geschenke gibt es im Live-Stream – komm vorbei!', bar);
      });
      item('🗳️ Umfrage / Wer würde eher', function () {
        fill('🗳️ Wer würde eher …? Antworte mit A oder B!', bar);
      });
      item('👁️ Einmal ansehen (View Once)', function () {
        /*153: kein Fake-Schalter. Backend lehnt view_once
          bei Text/Voice ehrlich ab, Bild geht im Einzel-
          Chat nicht. Nichts wird gesendet. */
        toast('Einmal ansehen gibt es in Flivanto noch nicht. ' +
          'Text und Sprachnachricht bleiben im Chat sichtbar, ' +
          'Bilder gehen im Einzel-Chat nicht. Es wurde nichts gesendet.');
      });
      item('📌 Date-Pin setzen (Treffpunkt/Zeit/Link)', function () {
        var key = pinKey153();
        if (!key) { toast('Erst einen Chat öffnen – kein Date-Pin gesetzt.'); return; }
        var t = prompt('Date-Pin nur für diesen Chat (lokal auf ' +
          'diesem Gerät): Treffpunkt, Uhrzeit oder Link');
        t = t == null ? '' : String(t).trim().slice(0, 160);
        if (!t) return;
        var o = load(); o[key] = t; save(o); renderPin();
      });
      bar.appendChild(sheet);
      plus.addEventListener('click', function () {
        sheet.hidden = !sheet.hidden;
        plus.setAttribute('aria-expanded', sheet.hidden ? 'false' : 'true'); });
      sheet.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') { closeSheet(); plus.focus(); } });
      /*153 KI12 (12017): Suche nur im offenen Chat, nur
        geladene Nachrichten, Umlaut-Faltung wie Listen-
        Suche, alle Treffer markiert, vor/zurueck, Zaehler.
        Knoepfe (Melden/Blockieren) und Geloescht-Platz-
        halter sind keine Treffer. */
      var searchBar = el('div', 'flvc-search153');
      searchBar.hidden = true;
      var sInput = document.createElement('input');
      sInput.type = 'search';
      sInput.className = 'flvc-search153-input';
      sInput.placeholder = 'Im Chat suchen (geladene Nachrichten) …';
      sInput.setAttribute('aria-label',
        'Suche im Chat, nur geladene Nachrichten');
      sInput.maxLength = 80;
      var sCount = el('span', 'flvc-search153-count', '');
      sCount.setAttribute('aria-live', 'polite');
      var sPrev = el('button', 'flvc-x152-btn', '↑');
      sPrev.type = 'button';
      sPrev.setAttribute('aria-label', 'Vorheriger Treffer');
      var sNext = el('button', 'flvc-x152-btn', '↓');
      sNext.type = 'button';
      sNext.setAttribute('aria-label', 'Nächster Treffer');
      var sClose = el('button', 'flvc-x152-btn', '✕');
      sClose.type = 'button';
      sClose.setAttribute('aria-label', 'Suche schließen');
      searchBar.appendChild(sInput); searchBar.appendChild(sCount);
      searchBar.appendChild(sPrev); searchBar.appendChild(sNext);
      searchBar.appendChild(sClose);
      bar.appendChild(searchBar);
      var hits153 = [], hitIdx153 = -1, hitView155 = '';
      function bubbleText153(m) {
        var c = m.cloneNode(true);
        /*155/13136: 'Sprachnachricht · 0:12' ist Meta, kein
          Inhalt - Suche danach traf jede Voice. */
        c.querySelectorAll('.flvc-voice-actions,.flvc-voice-meta,' +
          '.flvc-x152-react,' +
          '.flvc-x153-react,button,audio,img').forEach(function (x) { x.remove(); });
        return c.textContent.trim();
      }
      function clearHits153() {
        document.querySelectorAll(
          '.flvc-x152-hit,.flvc-hit153-current').forEach(
          function (m) {
            m.classList.remove('flvc-x152-hit');
            m.classList.remove('flvc-hit153-current');
          });
        hits153 = []; hitIdx153 = -1;
      }
      function showHit153(i) {
        /*155/13136: leere Suche = kein Zaehler (Enter zeigte
          '0 Treffer'); Chatwechsel/Poll-Rebuild macht ALLE
          Treffer stale, nicht nur den ersten pruefen. */
        if (!normalizeSearchQuery(sInput.value)) {
          sCount.textContent = ''; return;
        }
        if (hits153.length && (hitView155 !== viewKey() ||
            hits153.some(function (m) { return !m.isConnected; }))) {
          runSearch153(); return;
        }
        if (!hits153.length) { sCount.textContent = '0 Treffer'; return; }
        hitIdx153 = ((i % hits153.length) + hits153.length) %
          hits153.length;
        hits153.forEach(function (m, j) {
          m.classList.toggle('flvc-hit153-current',
            j === hitIdx153);
        });
        sCount.textContent = (hitIdx153 + 1) + '/' +
          hits153.length;
        hits153[hitIdx153].scrollIntoView({ block: 'center' });
      }
      function runSearch153() {
        clearHits153();
        hitView155 = viewKey(); /*155/13136*/
        var q = foldSearchText(normalizeSearchQuery(sInput.value));
        if (!q) { sCount.textContent = ''; return; }
        var view = document.querySelector(
          '.flvc-chatview:not([hidden])');
        if (!view) { sCount.textContent = '0 Treffer'; return; }
        view.querySelectorAll('.flvc-messages .flvc-msg')
          .forEach(function (m) {
            var t = bubbleText153(m);
            if (!t || t === 'Nachricht gelöscht' ||
                t === 'Nachricht von der Moderation entfernt' ||
                t === 'Nachricht ohne Inhalt') return;
            if (foldQueryMatch([t], q)) {
              m.classList.add('flvc-x152-hit');
              hits153.push(m);
            }
          });
        if (hits153.length) showHit153(hits153.length - 1);
        else sCount.textContent = '0 Treffer';
      }
      var searchTimer153 = null;
      sInput.addEventListener('input', function () {
        clearTimeout(searchTimer153);
        searchTimer153 = setTimeout(runSearch153, 200);
      });
      sInput.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          showHit153(hitIdx153 + (ev.shiftKey ? -1 : 1));
        } else if (ev.key === 'Escape') {
          searchBar.hidden = true; clearHits153();
        }
      });
      sPrev.addEventListener('click', function () {
        showHit153(hitIdx153 - 1); });
      sNext.addEventListener('click', function () {
        showHit153(hitIdx153 + 1); });
      sClose.addEventListener('click', function () {
        searchBar.hidden = true; clearHits153();
        sInput.value = ''; sCount.textContent = '';
      });
      search.addEventListener('click', function () {
        searchBar.hidden = !searchBar.hidden;
        if (!searchBar.hidden) { sInput.focus(); runSearch153(); }
        else clearHits153();
      });
      /*155/13136: Suchleiste bleibt beim Chatwechsel offen
        (gleiche Ansicht) - Treffer/Zaehler gehoerten zum
        alten Chat, bis man tippte. */
      setInterval(function () {
        if (!searchBar.hidden && hitView155 &&
            hitView155 !== viewKey()) runSearch153();
      }, 2000);
    });
    /*153: eine renderPin fuer alle: KI13 pinKey153 (je
      Gespraech) + idempotent (KI12/KI13: kein 3s-Flackern,
      Fokus auf ✕ geht nicht verloren). KI12-Suchleiste oben
      ersetzt die prompt-Suche (KI12/KI13). */
    function renderPin() {
      var key = pinKey153(), o = load(), t = key ? o[key] : null;
      var v = document.querySelector('.flvc-chatview:not([hidden])');
      var old = document.querySelector('.flvc-x152-pin');
      /*12026: idempotent, kein 3s-Neuaufbau/Fokusverlust*/
      if (old && t && old.dataset.key === key && old.dataset.text === t &&
          v && old.parentNode === v) return;
      if (old) old.remove();
      if (!t || !v) return;
      var card = el('div', 'flvc-x152-pin');
      card.dataset.key = key; card.dataset.text = t;
      var label = el('span', null, '📌 ' + t + ' (lokal, nur dieser Chat)');
      card.appendChild(label);
      var x = el('button', 'flvc-x152-btn', '✕'); x.type = 'button';
      x.setAttribute('aria-label', 'Date-Pin entfernen');
      x.addEventListener('click', function () {
        var o2 = load(); delete o2[key]; save(o2); renderPin();
      });
      card.appendChild(x);
      var msgs = v.querySelector('.flvc-messages');
      if (msgs) v.insertBefore(card, msgs); else v.appendChild(card);
    }
    /*155/KI46 13356: versteckt keine DOM-Scans (Akku/Flackern)*/
    setInterval(function () {
      if (!document.hidden) renderPin();
    }, 3000); renderPin();
    /* Voice-Tempo + Reaktions-Badges + SmartReply-Refresh */
    function scan() {
      document.querySelectorAll('.flvc-voice-bar').forEach(function (bar) {
        if (!bar._x153chips) return;
        var next = smartReplies153(bar);
        bar._x153chips.forEach(function (c, i) {
          if (c.textContent !== next[i]) { c.textContent = next[i];
            c.setAttribute('aria-label',
              'Antwortvorschlag (regelbasiert, keine KI): ' + next[i]); } });
      });
      document.querySelectorAll('.flvc-vp146').forEach(function (vp) {
        /*153: Player bringt Tempo-Knopf schon mit (dataset
          gesetzt) - hier nur Fallback fuer Alt-Player, nie
          ein zweiter Knopf, Label aus echtem Tempo. */
        if (vp.dataset.x152 ||
            vp.querySelector('.flvc-x152-speed')) return;
        vp.dataset.x152 = '1';
        var a0 = vp.querySelector('audio');
        var rate0 = a0 && [1, 1.5, 2].indexOf(a0.playbackRate) !== -1
          ? a0.playbackRate : 1;
        var b = el('button', 'flvc-x152-btn flvc-x152-speed',
          String(rate0).replace('.', ',') + '×'); b.type = 'button';
        b.setAttribute('aria-label',
          'Tempo der Sprachnachricht: aktuell ' + b.textContent +
          '. Tippen wechselt 1×, 1,5×, 2×');
        b.title = b.getAttribute('aria-label');
        b.addEventListener('click', function () {
          var a = vp.querySelector('audio'); if (!a) return;
          var rates = [1, 1.5, 2], i = rates.indexOf(a.playbackRate);
          try { a.preservesPitch = true; } catch (e153) {}
          a.playbackRate = rates[(i + 1) % 3];
          b.textContent = String(a.playbackRate).replace('.', ',') + '×';
          b.setAttribute('aria-label',
            'Tempo der Sprachnachricht: aktuell ' + b.textContent +
            '. Tippen wechselt 1×, 1,5×, 2×');
          b.title = b.getAttribute('aria-label');
        });
        vp.appendChild(b);
      });
    }
    setInterval(function () { /*155/KI46 13356*/
      if (!document.hidden) scan();
    }, 2000); scan();
    /*153/12001-12008: Action-Sheet statt prompt(): Reply mit
      Zitat-Chip, Reaktionen (6, Toggle, nur dieses Geraet),
      Pin getrennt vom Date-Pin (nur Geraet, Sprung zur
      Nachricht), Weiterleiten (Eingabe+Kopieren), Bearbeiten
      echt per Backend (nur eigene Textnachricht Freund/Match),
      Loeschen ueber den echten Loeschen-Knopf der Bubble. */
    function msgText153(m) {
      var c = m.cloneNode(true);
      c.querySelectorAll('.flvc-voice-actions,.flvc-x152-react,' +
        '.flvc-x153-react,.flvc-edited155,button,audio,img').forEach(function (n) { n.remove(); }); /*155/13127*/
      var t = c.textContent.replace(/\s+/g, ' ').trim();
      if(!t&&m.querySelector('img'))return '🖼️ Bild'; return t || '🎙️ Sprachnachricht';
    }
    function rowOf153(m) {
      return m.closest ? m.closest('.flvc-msg-row') : null;
    }
    function key153(m) {
      /*155/13123: kein Text-Fallback (gleicher Text = gleiche
        Reaktion auf fremder Nachricht). Ohne ID keine Reaktion. */
      var r = rowOf153(m);
      return (r && /^[A-Za-z0-9_-]+$/.test(r.dataset.msgId || ''))
        ? viewKey() + ':' + r.dataset.msgId : null;
    }
    function placeholder155(text) {
      return text === 'Nachricht gelöscht' ||
        text === 'Nachricht von der Moderation entfernt' ||
        text === 'Nachricht ohne Inhalt'; }
    function renderReact153() {
      var o = load(), dirty = false;
      /*153 KI12: nur sichtbare Ansicht, Schluessel ist je Chat.
        155/13124: Platzhalter (geloescht/moderiert) traegt
        keine Reaktion mehr, gespeicherte wird entfernt. */
      document.querySelectorAll(
        '.flvc-chatview:not([hidden]) .flvc-msg').forEach(function (m) {
        var k = key153(m), v = k ? o['react153:' + k] : null;
        if (v && placeholder155(msgText153(m))) {
          delete o['react153:' + k]; v = null; dirty = true; }
        if (v && REACT155.indexOf(v) === -1) v = null;
        var b = m.querySelector('.flvc-x153-react');
        if (v && !b) m.appendChild(el('span', 'flvc-x153-react', v));
        /*155/KI46 13355: gleicher Text nie neu schreiben (Mutation)*/
        else if (v && b && b.textContent !== v) b.textContent = v;
        else if (!v && b) b.remove();
      });
      if (dirty) save(o);
    }
    function renderMsgPin153() {
      /*155/13125+13126: idempotent wie Date-Pin (vorher
        Neuaufbau alle 2,5s = Fokus auf Pin-Knoepfen weg),
        ID validiert, Text folgt Edit, geloeschte Nachricht
        loest den Pin (kein Alt-Inhalt als Pin-Karte). */
      var view = viewKey(), o = load(), pin = o['msgpin153:' + view];
      var v = document.querySelector('.flvc-chatview:not([hidden])');
      var old = document.querySelector('.flvc-x153-pin');
      if (pin && (!/^[A-Za-z0-9_-]+$/.test(String(pin.id || '')) ||
          !pin.text)) { delete o['msgpin153:' + view]; save(o); pin = null; }
      if (pin && v) {
        var row = v.querySelector('.flvc-msg-row[data-msg-id="' +
          String(pin.id) + '"] .flvc-msg');
        if (row) {
          var now = msgText153(row);
          if (placeholder155(now)) {
            delete o['msgpin153:' + view]; save(o); pin = null;
          } else if (now.slice(0, 160) !== pin.text) {
            pin.text = now.slice(0, 160); save(o);
          } } }
      if (!pin || !v) { if (old) old.remove(); return; }
      if (old && old.dataset.key === view &&
          old.dataset.pinId === String(pin.id) &&
          old.dataset.text === pin.text && old.parentNode === v) return;
      if (old) old.remove();
      var card = el('div', 'flvc-x153-pin');
      card.dataset.key = view; card.dataset.pinId = String(pin.id);
      card.dataset.text = pin.text;
      var go = el('button', 'flvc-x153-pin-go',
        '📌 Angeheftet (nur auf diesem Gerät): ' + pin.text);
      go.type = 'button';
      go.setAttribute('aria-label', 'Zur angehefteten Nachricht springen');
      go.addEventListener('click', function () {
        var r = v.querySelector('.flvc-msg-row[data-msg-id="' +
          String(pin.id) + '"]');
        if (r) { r.scrollIntoView({ block: 'center' });
          r.classList.add('flvc-x152-hit');
          setTimeout(function () { r.classList.remove('flvc-x152-hit'); }, 1600); }
        else toast('Nachricht ist hier gerade nicht geladen.');
      });
      var x = el('button', 'flvc-x152-btn', '✕'); x.type = 'button';
      x.setAttribute('aria-label', 'Anheftung entfernen');
      x.addEventListener('click', function () {
        var o2 = load(); delete o2['msgpin153:' + view];
        save(o2); renderMsgPin153();
      });
      card.appendChild(go); card.appendChild(x);
      var msgs = v.querySelector('.flvc-messages');
      if (msgs) v.insertBefore(card, msgs);
    }
    setInterval(function () { if (document.hidden) return; /*155/KI46*/ renderReact153(); renderMsgPin153();
      sweepQuote155(); }, 2500); /*155/13121 Chip-Waisen weg*/
    function sweepQuote155() {
      /*155/13121: Chip ohne Zitat im Feld (gesendet/geleert/
        von Hand geloescht) ist eine Waise -> entfernen. */
      document.querySelectorAll('.flvc-x153-quote').forEach(
        function (chip) {
          var n = chip._input155;
          if (!n || !chip._prefix155 ||
              n.value.indexOf(chip._prefix155) !== 0) {
            if (n && n._quote155 === chip._prefix155)
              n._quote155 = null;
            chip.remove(); } });
    }
    function quoteChip153(text, m) {
      /*155/13121+13122: Zitat in den Composer genau dieser
        Ansicht (nie sichtbares Feld eines anderen Chats),
        altes Zitat wird ersetzt statt gestapelt, Gesamtlaenge
        bleibt im Limit (Raum 500 / 1:1 1000, Codepoints). */
      var v = m && m.closest ? m.closest('.flvc-chatview') : null;
      var n = v && !v.hidden ? v.querySelector('.flvc-text-input') : null;
      if (!n || n.disabled) { toast('Erst einen Chat öffnen – nichts eingefügt.'); return; }
      var draft = n.value;
      if (n._quote155 && draft.indexOf(n._quote155) === 0)
        draft = draft.slice(n._quote155.length);
      var max = v.id === 'flvc-chat-view' ? 500 : 1000;
      var room = max - Array.from(draft).length;
      var snippet = Array.from(String(text)).slice(0, 120).join('');
      var prefix = '↩️ „' + snippet + '“\n';
      if (Array.from(prefix).length > room) {
        var keep = room - 6; /* ↩️ „…“ + Zeilenumbruch */
        if (keep < 10) { toast('Entwurf ist zu lang für ein Zitat (max. ' + max + ' Zeichen). Nichts eingefügt.'); return; }
        snippet = Array.from(snippet).slice(0, keep - 1).join('') + '…';
        prefix = '↩️ „' + snippet + '“\n';
      }
      document.querySelectorAll('.flvc-x153-quote').forEach(
        function (c) { if (c._input155 === n) c.remove(); });
      n.value = prefix + draft; n._quote155 = prefix;
      n.dispatchEvent(new Event('input', { bubbles: true }));
      var chip = el('div', 'flvc-x153-quote', prefix.trim());
      chip._input155 = n; chip._prefix155 = prefix;
      var x = el('button', 'flvc-x152-btn', '✕'); x.type = 'button';
      x.setAttribute('aria-label', 'Zitat entfernen');
      x.addEventListener('click', function () {
        if (n.value.indexOf(prefix) === 0) {
          n.value = n.value.slice(prefix.length);
          n.dispatchEvent(new Event('input', { bubbles: true }));
        }
        n._quote155 = null; chip.remove(); n.focus();
      });
      chip.appendChild(x);
      if (n.parentNode) n.parentNode.insertBefore(chip, n);
      n.focus();
    }
    var sheet153 = null, sheetReturn155 = null;
    function closeSheet153() {
      /*155/13129: Fokus zurueck zur Nachricht statt body. */
      if (sheet153) { sheet153.remove(); sheet153 = null;
        if (sheetReturn155 && sheetReturn155.isConnected &&
            sheetReturn155.focus) sheetReturn155.focus();
        sheetReturn155 = null; }
    }
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') closeSheet153();
      else if (ev.key === 'Tab' && sheet153) { /*155/13129*/
        var f = sheet153.querySelectorAll(
          'button:not([disabled]),textarea:not([disabled])');
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (ev.shiftKey && document.activeElement === first) {
          ev.preventDefault(); last.focus();
        } else if (!ev.shiftKey &&
            document.activeElement === last) {
          ev.preventDefault(); first.focus(); } }
    });
    function openSheet153(m) {
      closeSheet153();
      var row = rowOf153(m), text = msgText153(m);
      var mine = !!(row && row.classList.contains('mine'));
      var isVoice = m.classList.contains('flvc-msg-voice');
      var view = viewKey(); /*153 KI12: g:/m:/s:<id> je Chat*/
      var kind = (view.indexOf('s:') === 0 ||
          view === 'flvc-friend-view') ? 'friend'
        : (view.indexOf('m:') === 0 ||
          view === 'flvc-match-view') ? 'match' : 'room';
      var delBtn = null;
      m.querySelectorAll('button').forEach(function (b) {
        if (/Löschen/.test(b.textContent)) delBtn = b;
      });
      sheet153 = el('div', 'flvc-x153-overlay');
      var box = el('div', 'flvc-x153-sheet');
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true'); /*155/13129*/
      box.setAttribute('aria-label', 'Nachrichten-Aktionen');
      var reacts = el('div', 'flvc-x153-reacts');
      var reactKey155 = key153(m);
      var curReact155 = reactKey155
        ? load()['react153:' + reactKey155] : null;
      REACT155.forEach(function (e) {
        var b = el('button', 'flvc-x153-emoji' +
          (curReact155 === e ? ' flvc-x153-emoji-on155' : ''), e);
        b.type = 'button';
        /*155/13124: aktive Reaktion sichtbar + aria-pressed,
          Platzhalter/ohne ID ehrlich deaktiviert. */
        b.setAttribute('aria-pressed',
          curReact155 === e ? 'true' : 'false');
        b.disabled = !reactKey155 || placeholder155(text);
        b.setAttribute('aria-label', 'Reaktion ' + e +
          ' (nur auf diesem Gerät)' +
          (curReact155 === e ? ', aktiv, tippen entfernt sie' : ''));
        b.addEventListener('click', function () {
          var o = load(), k = 'react153:' + reactKey155;
          if (o[k] === e) delete o[k]; else o[k] = e;
          if (!save(o)) toast('Reaktion konnte auf diesem Gerät nicht gespeichert werden (Speicher voll?).');
          renderReact153(); closeSheet153();
        });
        reacts.appendChild(b);
      });
      box.appendChild(reacts);
      box.appendChild(el('p', 'flvc-x153-note',
        'Reaktion & Anpinnen: nur auf diesem Gerät.'));
      function item(label, fn) {
        var b = el('button', 'flvc-x153-item', label); b.type = 'button';
        b.addEventListener('click', function () { closeSheet153(); fn(); });
        box.appendChild(b); return b;
      }
      if (!placeholder155(text)) item('↩️ Antworten', function () {
        quoteChip153(text, m); /*155/13122*/
      });
      if (!placeholder155(text)) item('📋 Kopieren', function () {
        if (navigator.clipboard && navigator.clipboard.writeText)
          navigator.clipboard.writeText(text).then(function(){toast('Kopiert.');},function(){toast('Kopieren ging nicht.');});
        else toast('Kopieren geht hier nicht.');
      });
      var oPin = load(), pinned = oPin['msgpin153:' + view] &&
        String(oPin['msgpin153:' + view].id) ===
        String(row && row.dataset.msgId);
      if (pinned || (!placeholder155(text) && row &&
          /^[A-Za-z0-9_-]+$/.test(row.dataset.msgId || '')))
      item(pinned ? '📌 Anheftung lösen' : '📌 Anpinnen', function () {
        var o = load();
        if (pinned) delete o['msgpin153:' + view];
        else o['msgpin153:' + view] = {
          id: row.dataset.msgId, text: text.slice(0, 160) };
        if (!save(o)) toast('Anpinnen konnte auf diesem Gerät nicht gespeichert werden (Speicher voll?).');
        renderMsgPin153(); /*155/13126*/
      });
      if (mine && !isVoice && kind !== 'room' &&
          row && (row.dataset.textId || row.dataset.msgId)) {
        var editBtn = el('button', 'flvc-x153-item', '✏️ Bearbeiten');
        editBtn.type = 'button';
        editBtn.addEventListener('click', function () {
          var ta = el('textarea', 'flvc-x153-edit');
          ta.value = text; editBtn.disabled=true; ta.rows = 3; ta.maxLength = 1000; /*155/13127 Marker steht nicht im Text*/
          ta.setAttribute('aria-label', 'Nachricht bearbeiten');
          var saveB = el('button', 'flvc-x153-item', '💾 Speichern');
          saveB.type = 'button';
          saveB.addEventListener('click', function () {
            var val = ta.value.trim();
            if (!val) { toast('Nachricht darf nicht leer sein.'); return; }
            if (val === text.trim()) { toast('Nichts geändert.'); closeSheet153(); return; } /*155/13127*/
            saveB.disabled = true; cancelB.disabled = true;
            api('/chat-rooms/' + kind + '-text/' +
              encodeURIComponent(row.dataset.textId || row.dataset.msgId) +
              '/edit', { method: 'POST', body: { body: val } })
              .then(function (data) {
                if (!data || !data.body) throw new Error('Bearbeiten nicht bestätigt.'); val=data.body;
                m.childNodes.forEach(function (n) {
                  if (n.nodeType === 3) n.textContent = '';
                });
                m.insertBefore(document.createTextNode(val),
                  m.firstChild);
                if (!m.querySelector('.flvc-edited155'))
                  m.appendChild(el('span', 'flvc-edited155',
                    ' (bearbeitet)')); /*155/13127+13128*/
                renderMsgPin153(); /* Pin-Text folgt Edit */
                toast(data.unchanged ? 'Nichts geändert.'
                  : 'Nachricht bearbeitet.'); closeSheet153();
              }).catch(function (e) {
                saveB.disabled = false; cancelB.disabled = false;
                toast(e.message || 'Bearbeiten ging nicht.');
              });
          });
          var cancelB = el('button', 'flvc-x153-item', '✕ Abbrechen');
          cancelB.type = 'button'; /*155/13127*/
          cancelB.addEventListener('click', function () {
            ta.remove(); saveB.remove(); cancelB.remove();
            editBtn.disabled = false; editBtn.focus(); });
          box.appendChild(ta); box.appendChild(saveB);
          box.appendChild(cancelB); ta.focus();
          try { ta.setSelectionRange(ta.value.length, ta.value.length); } catch (e155) {}
        });
        box.appendChild(editBtn);
      }
      if (delBtn) item('🗑️ Löschen', function () { delBtn.click(); });
      item('✕ Schließen', function () {});
      sheetReturn155 = document.activeElement;
      sheet153.appendChild(box);
      sheet153.addEventListener('click', function (ev) {
        if (ev.target === sheet153) closeSheet153();
      });
      document.body.appendChild(sheet153);
      var first = box.querySelector('button');
      if (first) first.focus();
    }
    var press153 = null, pressXY155 = null, pressOpened155 = 0;
    document.addEventListener('contextmenu', function (ev) {
      var m = ev.target.closest && ev.target.closest('.flvc-msg');
      if (!m) return;
      ev.preventDefault();
      /*155/13129: Android feuert contextmenu nach Langdruck
        zusaetzlich - nicht doppelt oeffnen/Fokus klauen. */
      if (Date.now() - pressOpened155 < 700 && sheet153) return;
      openSheet153(m);
    });
    document.addEventListener('touchstart', function (ev) {
      var m = ev.target.closest && ev.target.closest('.flvc-msg');
      if (!m || ev.target.closest('button,audio')) return;
      var t = ev.touches && ev.touches[0];
      pressXY155 = t ? [t.clientX, t.clientY] : null;
      press153 = setTimeout(function () {
        pressOpened155 = Date.now(); openSheet153(m); }, 550);
    }, { passive: true });
    document.addEventListener('touchmove', function (ev) {
      /*155/13129: kleine Fingerbewegung ist kein Scrollen. */
      var t = ev.touches && ev.touches[0];
      if (press153 && t && pressXY155 &&
          Math.hypot(t.clientX - pressXY155[0],
            t.clientY - pressXY155[1]) > 12) {
        clearTimeout(press153); press153 = null; }
    }, { passive: true });
    ['touchend', 'touchcancel'].forEach(function (t) {
      document.addEventListener(t, function () {
        if (press153) { clearTimeout(press153); press153 = null; }
      }, { passive: true });
    });
  })();

  /* ================= Start ================= */
  setView('rooms');
  /*146: Home-Suche landet echt in der Personensuche (Freunde)
     und sucht den uebergebenen Begriff sofort (max. 80 Zeichen). */
  try {
    var start146 = new URLSearchParams(location.search);
    if (start146.get('view') === 'friends') {
      showTab('friends');
      var qStart146 = Array.from(start146.get('q') || '').slice(0, 80).join(''); /*153/KI8 11971 Emoji nie halb*/
      if (qStart146 && els.peopleSearch) {
        els.peopleSearch.value = qStart146;
        els.peopleSearch.dispatchEvent(new Event('input'));
      } else if (els.peopleSearch) {
        els.peopleSearch.focus({ preventScroll: true });
      }
    }
  } catch (e146) { /* kaputte URL = normaler Start */ }
  renderRooms();          // zeigt ehrlich „werden geladen …“
  loadRooms();
  loadFriendThreads();    /* 114/6841 Einzel-Chats in der Liste */
  loadBadges();           // echte Zähler: Follow-Anfragen + Match-Postfach
  queue146Flush(); /*146 geparkte Nachrichten bei Start*/
})();
