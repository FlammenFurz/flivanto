// Snapshot 153 (KI47, 12361-12370): Chatrooms Backend
// Text/Voice/Gruppen/Rechte/Rate: Text-Zielkonflikte
// (user/receiver/friend + doppelte Query-Werte) ehrlich
// 400 statt still erste Wahl (falsche Person), Text-
// Sendeversuche 60/min wie Voice-Attempt (Gate-Probing/
// Moderations-Spam war unbegrenzt), Text-Loeschen
// Einzel/Match 30/min wie Voice/Raum (schon geloescht
// frei), whatsapp/direct 120/min, eigene Einladungen
// 120/min, Beitrittsanfragen-Liste 120/min, Raum-Bild
// 180/min wie Voice-Audio (Bandbreite), Rate-Limit ohne
// DB-Zeile ehrlich 503 statt falschem 429. Version
// unveraendert, Kern/8 Spiele/Roboter/Wallet/Admin/
// Update-Regeln unberuehrt.
// Snapshot 142 (KI8, 9671-9680): Leave-Beacon (Tab/App/Back)
// kommt an (same-origin Origin statt CSRF-Header, text/plain
// {}), Leave idempotent + Solo-Ersteller loescht, Raum genau
// 1 Ersteller-Mitglied bei jedem Zugriff geheilt, Doppelraum/
// Doppelgruppe ohne client_room_id (15s) + Echo, Match-Text/
// Voice nur Paar-Zeilen, Read-Race Text gebunden, Bot ohne
// Flag (TestBot-Name/.invalid) nie Normal-Dating, TEST-Marker
// nie im Normal-Match (TEST-Dating nur Admin in app.js),
// Dating-Vorschau/Ungelesen nur Paar, Direkt-Chat Text+Voice.
// Snapshot 140 (KI9, 9481-9490): 'Allgemein' genau 1 -
// Reservierung auch gegen Homoglyphen (kyrillisch/griechisch),
// Diakritika und Satzzeichen ('Allgemein!'/'Аllgemein' war
// ein Fake-Allgemein); Allgemein-Ersteller-Heilung auch bei
// falscher Rolle/zweitem Creator (vorher nur bei fehlender
// Mitgliedschaft). Spiele/Wuerfel s. game-engine.js.
// Snapshot 138 (KI7, 9261-9270): Bot-Anzeige genau 1x 🤖
// (Altbestand 🤖🤖🤖 kollabiert, Fake-🤖 bei echten Nutzern
// weg), Support-Aliase ehrlich support_not_chat. Admin/
// Wallet/Premium/Support-DB s. legacy.js + Migration138.
// Snapshot 134 (KI5, 8841-8850), Zielversion 2027.01.02-133:
// WhatsApp-Liste sortiert/kappt nach Text UND Voice (neuer
// Text mit alter/keiner Voice fiel sonst aus Seite 1),
// unread_total Text mit denselben Sichtbarkeits-Gates wie
// Liste/Voice (Dating-Pause/Block/Bot zaehlte sonst mit).
// Snapshot 133 (KI6, 8751-8760), Version 2027.01.02-133: Raum
// genau 1 Ersteller-Mitglied echt geheilt (falsche creator-Rollen
// demotet, Ersteller promoviert/eingetragen), Doppel-Allgemein mit
// ALLEN Kindern geloescht (Banns/Einladungen/Anfragen/Reports/
// Bilder blockierten sonst FK + Unique-Index), Name 'Allgemein'
// reserviert (kein zweiter/gefakter Allgemein-Raum), Nutzerttexte
// kurz. Regeln sonst wie Snapshot 126 TEXT+DATING,
// Snapshot 129 / KI7 (8361-8370): Pagination ehrlich mit
// next_before_id/next_offset + limit auch Match-Voice,
// Raum genau 1 Ersteller-Mitglied (Allgemein-Uebergabe
// demotet Alt-Ersteller, Heilung dedupliziert Allgemein +
// Creator-Rollen), Match-Text ohne Leer-Altzeilen,
// Freunde-Threads/User-Suche mit Offset. S. AUDIT129-KI7.md.
// Zielversion 2027.01.01-123: Chat (Einzel/Gruppe/Raum) UND
// Dating-Match wie WhatsApp Text UND Sprachnachricht.
// friend-text/match-text + Raum :id/messages POST echt in DB
// (friend_text_messages neu, messages/chat_room_messages
// Bestand), Moderation wie bisher (classify/moderate, Melder
// nie bestraft, CSAM permanent), Limit 1000 (Raum 500 durch
// Bestand-CHECK), Block/Bot-Regeln unveraendert (Bots nie
// Dating), Chatliste Vorschau Text oder Voice, Suche findet
// Text, Ungelesen Text+Voice, voice_only hier raus.
// Snapshot 126 (KI7, 8061-8070), Zielversion 2027.01.01-123:
// 50 Test-Bots echt DB (Seed/Loeschen nur Haupt-Admin in
// app.js, bestaetigte .invalid-Mail, Zufallspasswort je Seed,
// Support-Meldung je Bot nur Haupt-Admin) hier ueberall 🤖-
// erkennbar - auch umbenannt/ohne 🤖 im DB-Namen (Raum-
// Ersteller, Mitglieder, Suche, Einladungen, Banns, Blocks,
// Reports, Freund-Threads, Raum-Voice-Absender). WhatsApp-
// Suche + Nutzer-Suche finden den angezeigten Bot-Namen
// (q=🤖), ETag exakt (Query-Schreibweise + poll-Flag, kein
// 304 auf fremden Body), Limit ehrlich im Body. Support/Bug
// ist kein Chat (ehrlich 404 mit Kern-Route, Text dort
// erlaubt), Anruf nur Dating-Match (whatsapp/call ehrlich
// 400, Gruppe/Einzel call_available:false). Bots nie
// Dating/Anruf, Chat/Gruppen Voice-only unveraendert.
// Snapshot 125 (KI6, 7951-7960), Version 2027.01.01-121:
// Chatliste kompakt (name/avatar_url/preview/preview_text/
// time je Eintrag, Mitglieder-Vorschau max. 8 nur fuer die
// ausgelieferte Seite statt aller Offset-Zeilen), Dating-
// Kandidaten in Batches gescannt (kein endloses has_more bei
// >500 Gate-ungueltigen Matches), Read-Race gebunden (neue
// Voice waehrend Read bleibt ungelesen), Suche Umlaut-sicher,
// 429 mit Retry-After-Header, unread_scope ehrlich, geloeschte
// Chatlisten-Aliase (chat-liste/chatlist/conversations/
// whatsapp/list|chats|inbox) ehrlich 410. Voice-only, Bots
// nie Dating, Standort nur grob nur Dating (Swipe) unveraendert.
// Snapshot 124 (KI7, 7861-7870), Version 2027.01.01-120:
// Hats: Nicht-Kern komplett geloescht - doppelte Chatlisten-
// Aliase chatliste/inbox/threads + whatsapp/group (Singular)
// ehrlich 410 (Kern: whatsapp + whatsapp/groups). WhatsApp-
// Suche serverseitig (?q=/?search=, Konflikt 400, LIKE-
// escaped, vor Pagination, ETag inkl. Suche), ETag '*' gibt
// nie mehr 304 (konto-gebunden bleibt me.id + Router-Session).
// Snapshot 123 (KI9, 7781-7790), Version 2027.01.01-119:
// D1-Bind-Limit (100): Mitglieder-Vorschau/Gruppen-Mitglieder-
// Lookup gechunked (>100 Gruppen bzw. >98 Mitglieder war 503),
// Sortierung als Instant (julianday/Epoch statt lexikalisch:
// 'T09:00Z' stand ueber ' 10:00'), Raumlisten-Unread nur
// gueltige Voice wie WhatsApp (Alt-Text zaehlte, Read setzte
// nur Text-Wasserzeichen). ETag schwach/stark geprueft ok.
// Snapshot 122 (KI9, 7681-7690), Version 2027.01.01-118:
// WhatsApp-ETag quotiert-Gross/Weak-klein anerkannt (304 statt
// 200), Offset bis 10000 (next_offset>1000 war Sackgasse 400).
// Snapshot 121 (KI9, 7581-7590), Version 2027.01.01-117:
// WhatsApp-Pagination echt (fetchN+1 je Typ behalten + SQL-
// Tiebreak wie JS-Sort; Seite 2+ duplizierte/verlor Chats),
// ETag mit me.id (Konto-Wechsel kein fremdes 304) + unquotiert
// anerkannt, Query ehrlich (LIMIT/Type echt statt ignoriert,
// Konflikt/limit=abc/0 ehrlich 400), Direct/Read ID-/Typ-
// Konflikte 400 statt still erste Wahl, Dating-Gate-Flags wie
// app.js strictFlag (Opt-in 'yes'/2, suspended 'off' offen).
// Unread=Liste geprueft, Bots nie Dating, Voice-only, Anruf
// nur Match (Signal-SDP-Fix im Router 7581).
// Snapshot 119 (KI7, 7361-7370), Version 2027.01.01-115:
// Bot-Flag wie app.js strictFlag/FLAG_SQL ('yes'/'on'/'ja'/2/
// '2.0'/enabled zaehlt Bot: 🤖-Anzeige + Dating-Gate SQL+JS,
// vorher nur 1/'true' - Alt-Bot war ohne Roboter sichtbar und
// im Dating nicht ausgeschlossen). WhatsApp: ETag schwach W/
// anerkannt, Read zaehlt nur gueltige Voice (direct/dating),
// Dating-Unread/letzte Voice nur Match-Teilnehmer, Gruppen-
// Race gleiche client_room_id = duplicate statt 503.
// Snapshot 118 (KI7, 7261-7263), Version 2027.01.01-114:
// Bot-Flag wie app/SQL ('1'/'true' zaehlt, 🤖 erzwingen -
// Text-Flag-Bots waren ohne Roboter sichtbar), WhatsApp-
// Liste: Dating-Kandidaten-Deckel ehrlich (kein Fake-
// has_more bei >500 Matches), ETag inkl. offset/type/
// next_offset (leere Seite != andere Seite), stabile
// Sortierung (Typ+ID als Tiebreak). Dating-Eintrag meldet
// STUN wie Live/Chat, TURN weiter ehrlich false. Bots nie
// Dating, Voice-only, Anruf nur Match.
// Snapshot 117 (KI7, 7161-7163), Version 2027.01.01-113:
// WhatsApp-Chatliste: Dating-Gate VOR dem Limit (Kandidaten
// bis 500, gueltige sammeln - ein Match ohne Gate verdraengt
// kein gueltiges mehr), Ungelesen-Count = volles Gate
// (Stadt/grob/sichtbar/privat/Bots beide Seiten wie Liste),
// Gruppen-Mitglieder-Vorschau je Raum (Window, kein globales
// LIMIT 1000, das spaete Raeume leer meldete), Offset-
// Pagination (?offset=, next_offset) statt has_more ohne Weg
// an den Rest. Bots nie Dating, Voice-only, Anruf nur Match.
// Snapshot 115 (KI7, 6961-6970), Version 2027.01.01-111:
// WhatsApp-Chatliste wie 114, Dating-Eintrag meldet ehrlich
// call_media=[audio,video] + turn_available:false (nur
// Signalisierung in app.js, kein TURN/STUN vom Server),
// Gruppe/Einzel ehrlich call_available:false (kein Anruf
// dort, nur Voice). Bot-Passwort-P1-Fix in app.js.
// Snapshot 114 (KI7, 6861-6870): WhatsApp-Chatliste
// GET chat-rooms/whatsapp (+/poll, ETag/304): Gruppen (nur
// eigene Mitgliedschaft) + Einzel (gegenseitige Freunde mit
// Voice) + Dating-Match (nur echtes Match, Bots nie) in einer
// Liste: type, letzte Voice (ohne Audio-Daten), Zeit,
// ungelesen, Mitglieder (Gruppe Vorschau+Zahl), sortiert
// neueste zuerst. POST whatsapp/groups erstellt private
// Gruppe mit Mitgliedern, POST whatsapp/direct oeffnet
// Einzel-Chat (nur Freunde), POST whatsapp/read setzt
// gelesen (Gruppe last_read_voice_id). Text ehrlich
// voice_only. Voice senden/hoeren + Dating-Anruf weiter
// ueber friend-voice/:id/voice/match-voice + app.js
// matches/:id/call/*. Wallet/Admin/Bots wie 113.
// Snapshot 112 (Integrator, Version 2027.01.01-108): Text-/Standort-Routen
// koordinaten/lat/lon/wohnort/textnachrichten/beitrag/post/dm
// ehrlich voice_only auch ohne DB/Auth (vor Ensure), Segmente
// 8-fach kodiert wie Router/Firewall, Voice-GET-Query Token-
// Check (textMessage/gpsCoords/homeTown/location.name),
// Redaktion Zero-Width/Fullwidth/Am-Markt/exakte Distanz.
// Voice-only/Admin/Wallet wie 109, Koordinaten nie.
// Snapshot 109 / KI7 (6363/6367/6368): Test-Bots nie Dating
// (Dating-Voice-Gate schliesst Bots beidseitig aus), alle 503
// ehrlich retryable+retry_after_seconds, Voice-only ausser
// Live/Spiele unveraendert, 1 Schema-Probe kein Ensure-Sturm.
// Snapshot 107 / KI8 (6171-6180): Segmente dreifach kodiert
// ehrlich wie Klartext (%2574ext voice_only statt 404),
// Text-Routen transkript/karte/map/kontakt/dokument/
// schriftlich, Voice-GET-Query CamelCase+Koordinaten/Stadt
// ehrlich, Redaktion Entity-/URL-kodierte + wissenschaftliche
// Paare, beschaedigte Voice/Bild ehrlich 410 statt 500.
// Voice-only/Admin/Wallet wie 106.
// Snapshot 106 / KI8 (6071-6080): Text-Routen auch per GET
// ehrlich voice_only (friend-voice/text war 404, Alt-Nachrichten-
// Liste/Bild bleibt lesbar), Text-/Standort-Query an Voice-GET
// ehrlich statt still ignoriert, Redaktion Strasse+Hausnummer/
// PLZ+Stadt, Dating-Stadt keine Adresse (Ziffer/Strasse im
// city-Feld oeffnet Voice-Gate nicht mehr und ist kein Swipe-
// Adress-Kanal), Voice-Metadaten-Kanaele CodecPrivate/esds/
// MP4-url-Box gedeckelt. Voice-only/Admin/Wallet wie 105.
// Snapshot 103 / KI8 (5771-5780) + 'Gerade nicht moeglich':
// Schema-Probe ohne pragma_table_info (wie Router-Compat 103:
// D1 kann das ablehnen -> Ensure warf -> Chat pauschal 503,
// Spalten jetzt aus sqlite_master-CREATE-SQL, 1 Call),
// Ensure-Fehler nicht mehr vor Auth (ohne Login ehrlich 401
// statt 503), Kern-Spalten (username/suspended_until/
// admin_mode/creator_id/room_id/sender_id/...) per ALTER
// heilen, Segmente +/;-Param/Endpunkt/Backslash/Fullwidth
// ehrlich (send+text/friend+voice/text;foo), Redaktion
// Paar mit ' - '. Voice-only/Admin/Wallet wie 102.
// Snapshot 102 / KI8 (5671-5680): %-kodierte Routen-Segmente
// ehrlich wie Klartext (%74ext voice_only statt 404, %76oice/
// friend%2dvoice echte Voice-Route, Router-Body-Limit dazu),
// Redaktion auch w3w-Punktform/Standort:-Punktform und Paar
// mit Underscore. Voice-only/Admin-AN/Wallet wie 101.
// Snapshot 101 / KI8 (5571-5580): Text-Routen auch Bindestrich-
// Varianten (send-text/text-message/nachricht-senden/schreiben)
// + DELETE ehrlich voice_only statt 404, Ensure-Cooldown meldet
// nicht falsches Ready (1 Probe/Request, Heilung nach Cooldown
// erneut statt nie wieder im Isolate), Geohash auch hinter
// 'Standort:' redigiert. Voice-only/Admin-AN/Wallet wie 100.
// Snapshot 100 / KI8 (5471-5480): Allgemein heilt auch bei
// gesperrtem/unberechtigtem Ersteller (Uebergabe an Haupt-
// Admin + Ersteller-Mitgliedschaft) und fehlender Ersteller-
// Mitgliedschaft, unheilbarer Kern heilt max. 1x/60s statt
// Sturm je Request, Plus-Code-Redaktion nur als eigenes
// Token (kein Base64-/Token-Friss). Voice-only/Admin-Modus
// AN ohne Mitgliedschaft geprueft, Wallet ohne Floor.
// Snapshot 99 / KI8 (5371-5380): Wallet hier ohne
// Mindestguthaben (keine Wallet-Logik in Chatraeumen),
// Heilungs-Cooldown/Promise je DB statt global (Ensure-
// Sturm-Fix aus 98 bleibt: gesund 1 Probe, Heilung gebatcht).
// Snapshot 98 / KI5 (5241-5250): Chatraeume-Fehler-Ursache =
// Ensure-Sturm (~200 D1-Calls je kaltem Isolate, +Router ~109)
// -> pauschal 503 trotz gesunder DB. Jetzt 1 Probe-Query bei
// gesundem Schema, Heilung gebatcht nur bei echtem Fehlen,
// Allgemein selbstheilend, Rate-Limit-Cleanup sparsam.
// Snapshot 97 / KI8 (5171-5180): Text-Routen DE/Underscore/Top-
// Level + Mutations-Query ehrlich, Voice-Felder leer=abwesend
// (Idempotenz/Ziel), Dating-Gate ohne Selbst-Match/Stadt-Codes/
// Profil-Freitext, Alt-Rollen auch mine/Badges/Kapazität,
// Koordinaten-Formate (1 Dezimal/DMS ohne Richtung/Grad/N-E/
// Doppelpunkt/Arabisch) + Report-Details nach Redaktion gekappt,
// Audio strukturell geparst (WebM/Ogg/MP4 Allowlist, Dauer echt,
// kein Fake-Header/Metadaten-Kanal, keine String-False-Positives),
// Optionen aller Mutationen ehrlich (private-Alias geehrt),
// Rate-Limits Voice-Versuche/Raum-Read/Listen/Bilder, Raum-Bann
// auch globaler Mod als Mitglied (Haupt-Admin AN bleibt Ausnahme,
// AUS nicht), Alt-Schema Spalten/Unique-Indizes geheilt + Kern-
// Probe aller Spalten (ehrlich 503 statt 500-Throw).
// Snapshot 96 / KI8 (5071-5080): Text-Routen-Varianten ehrlich
// voice_only (tief/Gross-Klein/PUT/PATCH/Klartext-Body/Query-Text),
// Voice-Feld-Konflikte (kind+type, Ziel-IDs, flach vs. verschachtelt,
// Raum-ID, Match-Duplikat Dauer/MIME), Alt-Mitgliedsrollen
// (pending/banned) geben kein Mitglied-Gate, Dating-Gate ohne
// Profil-Sentinel ('false')/Koordinaten als Stadt, Koordinaten-
// Redaktion auch Leerzeichen/und/Unicode-Minus + Admin-Reports
// redigiert/Whitelist, Audio-Metadaten (MP4 free/udta/Untertitel,
// Ogg Extra-Stream/Sequenz/Anhang, WebM Untertitel/Info-Titel),
// Read-Optionen ehrlich, Raum-Report block geehrt/keine Konflikte,
// Admin-Audio nur echter Absender + Admin-Modus auch Raum-Reports,
// Alt-Schema-Spalten nachgezogen (kein 500/Fake).
// Snapshot 95 / KI8 (4971-4980): Haupt-Admin (MrFlammenfurz,
// Admin-Modus AN) darf auch aus der Moderations-Ansicht ohne
// Mitgliedschaft/Raum-Bann Voice senden+hoeren (can_send_voice
// in roomView, Alter/Verifizierung/CSRF/Rate bleiben echt),
// Voice-Felder Allowlist (Snake-Text/Meta/unbekannte Optionen
// ehrlich voice_only), Text-Routen-Varianten ueberall ehrlich,
// Match-Voice auch flach wie Freunde/Raum + after_id-Cursor,
// Voice melden/blockieren auch nach Loeschen/Raum-Bann (Beweis)
// mit Ziel-IDs in der Antwort, Block beendet Match beidseitig
// (Alt-Reihenfolge/unmatched_by fehlt), Audio ohne Video-
// Tarnung/Metadaten-Atome (WebM-Codec/Ogg-Opus/MP4-mp4a).
// Snapshot 93 / KI8 (4771-4780): Admin-Modus-Schreibweisen
// ('off'/'aus'/'no'/'nein'/'0.0') auch hier AUS, Voice-Reports/
// Audit/Audio nur mit Admin-Modus AN (Mod mit Modus AUS = 404),
// Audit echt (kein Audio/keine Aktion ohne Audit-Zeile, Report-
// Kern zentral inkl. Raum-voice_id, Duplikat mit echter ID statt
// Fake-Erfolg), Voice-only auch CamelCase/Reaktion/Antwort/
// Weiterleitung/Mentions, Text-Routen-Varianten ehrlich
// voice_only, Koordinatenpaare ab 2 Dezimalen in Melde-Details
// redigiert, Raum-Gebannte duerfen Voice weiter melden/blockieren
// (Sicherheit), Loeschen mit echter Aenderungspruefung, DDL je
// Statement tolerant + Kern-Probe (kein falscher DB-Fehler bei
// gesundem Bestand, fehlende Voice-Spalten nachgezogen).
// Snapshot 92 / KI8 (4671-4680): Voice melden/blockieren in allen
// drei Kontexten (Raum/Dating/Freunde, POST .../voice/:id/report|
// block bzw. match-/friend-voice/:id/report|block, block:true im
// Report), Admin-Voice-Meldungen (admin/voice-reports: Liste/
// Aktion/Audio nur Mod/Admin, sonst 404) mit Audit-Tabelle
// (Aktion + Audio-Zugriff, wer/wann/alt/neu), Spiegel in reports.
// Text-Routen match-voice/text|comment und Raum-comments ehrlich
// voice_only, Transkript/Untertitel-Felder ebenso. Standort-
// Helfer exportiert: snapCoarseCoordinate (0,05-Raster) +
// coarseDistanceBucket (nur ca.-Label, Nicht-Raster = null, nie
// Koordinaten in Antworten; Stadt/Bucket nur Swipe/Dating-Opt-in
// in legacy). Dating-Gate Opt-in-Schreibweisen strikt wie
// strictFlag ('1'/'true'), Suspendiert-'false' kein Fehlschluss.
// Snapshot 91 / KI7 (4561-4570): Freunde-Voice-Backend neu
// (chat-rooms/friend-voice*: senden/liste/threads/gelesen/audio/
// eigene loeschen, nur gegenseitige Freunde = Follow beidseitig,
// kein Block, andere Person berechtigt 18-120; KEIN Dating-Profil/
// Standort noetig, Koordinaten nie, Text ehrlich voice_only).
// Dazu voiceOnlyViolation haerter (kind/type/Sticker/Datei/Ort)
// und effectiveRole strikt (fremde Admin-Flags max. Moderator).
// Snapshot 90 / KI8 (4471-4480): Voice-only ausser Live/Spiele
// (dort Text ODER Voice, fremde Handler), alles ueber DB:
// Dating-Gate jetzt Match+beide Profil+Stadt (users.city echt,
// beide)+grober Standort (0,05-Raster, Bereich)+kein Block,
// Text/Bild/Fake-Optionen ehrlich ablehnen, Block mit Raum-
// Ersteller stoppt auch Raum-Voice-Senden, Alt-Text ohne
// Koordinaten, Voice-Listen/Audio rate-limitiert.
// Snapshot 89 / KI8 (4371-4380): Chatraum-Voice-Backend fertig
// (fehlte in 88, Text war schon voice_only): POST/GET
// chat-rooms/:id/voice, GET chat-rooms/voice/:id/audio nur
// Raum-Mitglieder, DELETE chat-rooms/voice/:id nur eigene;
// Tabelle chatroom_voice_messages idempotent, 0,5-120 s/1 MB/
// Rate, MIME/Magic-Bytes/Metadaten wie Dating-Voice, Idempotenz
// per client_msg_id, Block/Raum-Bann echt. Admin-Modus AUS
// (users.admin_mode) nimmt globale Admin-/Mod-Macht auch hier
// (Haupt-Admin-Schutz/Wallet bleiben). Dating weiter nur Voice
// nach Match+beide Profil+Stadt+grober Standort, Koordinaten
// nie in Antworten, Bilder ohne EXIF/GPS (validateImage).
// Snapshot 87 / KI5 (Dating nur Sprachnachricht, Hats-Anweisung):
// Dating-Kommunikation ausschliesslich als Sprachnachricht –
// echte Routen hier (chat-rooms/match-voice*): aufnehmen/senden/
// liste/abspielen/gelesen/loeschen, nur nach gegenseitigem Match
// + eigenes Dating-Profil + aktivierte Stadt (beide Seiten),
// Block beendet Zugriff, Text wird hier ehrlich abgelehnt,
// Koordinaten nie. Normale Chatraeume bleiben Text. Die alte
// Text-Route POST /messages liegt in legacy.js (fremde Datei)
// und muss der Koordinator dort auf voice-only schalten.
// Snapshot 87 / KI5 (4145–4148): PNG-IDAT-CRC-Versteckkanal bei
// mehreren IDAT-Chunks geschlossen (4145), Rate-Limits für
// Sichtbarkeit/Verlassen/Einladung-zurückziehen/Anfrage-
// entscheiden/Nachricht-löschen/Entblocken/Admin-Aktion (4146),
// Koordinaten auch serverseitig nie in Raumname/-beschreibung/
// Anzeigename/Bann-Grund (4147), Block mit Ersteller beendet
// Zugriff auf dessen privaten Raum echt (4148, Verlassen/Melden
// bleibt). Frontend s. chat/chat.js (4141–4144, 4149/4150).
// Vorher KI4 (4039): Bilder ohne PNG-Chunks mit falscher CRC
// (Nicht-IDAT) – die 4 CRC-Bytes je Chunk waren ein freier
// Metadaten-/GPS-Versteckkanal. IDAT-CRC bleibt toleriert
// (echte 1x1-PNGs), Canvas-PNGs haben korrekte CRCs.
// Flivanto Snapshot 85 / KI6 (3959/3960): Bilder ohne spec-
// widrige JPEG-DHT-Symbole (DC >11, AC-Groesse >10/Lauf ohne
// Groesse, 3959) und ohne WebP-ALPH roh mit falscher Laenge
// (nicht exakt Breite*Hoehe, 3960). Rest Frontend (chat.js).
// Flivanto Snapshot 84 / KI6 (3859/3860): Bilder ohne PNG-PLTE
// hinter bKGD/hIST/tRNS (3859) und ohne WebP-VP8 mit leerer
// bzw. alles verzehrender erster Partition (3860).
// Flivanto Snapshot 83 / KI6 (3759/3760): Bilder ohne spec-
// widrige JPEG-DQT/DHT-Werte (Quant 0, leere/übervolle/
// doppelte Huffman-Tabellen, Sampling-Summe >10) und ohne
// leere WebP-/PNG-Bilddaten (VP8/VP8L nur Kopf, IDAT <8).
// Rest Frontend (chat.js).
// Flivanto Snapshot 82 / KI6 (3659/3660): Bilder ohne JPEG-Scan
// mit undefinierten DQT/DHT-Tabellen, unvollstaendigem Baseline-
// Scan oder leerer Entropie (3659) und ohne PNG-IDAT ohne
// gueltigen Zlib-Kopf (inkl. FDICT) bzw. spec-widrige gAMA-/
// cHRM-/pHYs-Werte (3660). Rest Frontend (chat.js).
// Flivanto Snapshot 81 / KI6 (3559/3560): Bilder ohne WebP-ALPH-
// Kompressions-Reserviertbits und ohne VP8X-Alpha-Flag-Widerspruch
// zu ALPH/VP8L (3559), JPEG-Restart-Marker nur mit DRI-Intervall
// und in RST0..7-Sequenz je Scan (3560). Rest Frontend (chat.js).
// Flivanto Snapshot 79 / KI6 (3351–3360): Chaträume/Freunde/
// Dating/Postfach – Suspendierung mit Zeitzonen-Offset für andere
// wie für sich selbst (3351), Block löscht auch Swipes/Einladungen/
// Beitrittsanfragen (kein Wiederbeleben nach Entblocken, 3353),
// Ersteller-Wiedereintritt als creator, ehrliche Creator-Rolle bei
// Mod-Wechsel, Alt-Rollen/max_members geklemmt (3354), Bilder ohne
// kurze WebP-Chunks hinter VP8X, Scale-/ALPH-Reserviert-Bits,
// nicht-kanonischem Base64, PNG-bKGD/tRNS über Bittiefe und JPEG-
// SOS-Fremdkomponenten (3357). Rest Frontend.
// Flivanto Snapshot 78 / KI6 (3251–3260): Chaträume/Freunde/
// Dating/Postfach – Altbestand-Flags/Suspendierung/Session-Ablauf
// fail-closed und konsistent (3251), Einladungs-Kappung nur aus
// wirklich auslieferbaren Einladungen (3258/3259), Block-Aufräumen
// (Match/Follow/Likes) je Tabelle best-effort statt Alles-oder-
// nichts (3255), Creator-Rolle vor Raum-Mod-Entfernen/Bann
// geschützt (3256), Bilder ohne spec-widrige PNG-Chunk-Reihenfolge,
// JPEG-APP0/Adobe/SOF/SOS/DRI/RST- und WebP-VP8-Frame-Verstecke
// (3257). Rest Frontend (chat/chat.js).
// Flivanto Snapshot 75 / KI6 (2951–2960): Chaträume/Freunde/
// Dating/Postfach – erneutes Einladen aktualisiert den Einlader
// (keine tote Einladung an blockierten/degradierten Einlader),
// Nutzer-Suche mit ehrlichem truncated/has_more, Polling-Cursor
// hinter der neuesten Nachricht geklemmt, Sichtbarkeit ohne
// Wechsel idempotent (loescht keine Einladungen), schon
// geloeschte Nachricht + Raum-Retry nach Sichtbarkeitswechsel
// ehrlich, Bilder ohne spec-widrige PNG-/JPEG-/WebP-Verstecke.
// Flivanto Snapshot 74 / KI6 (2851–2860): Chaträume/Freunde/Dating/
// Postfach – Alt-Banns von Ersteller/Raum-Mod/sich selbst wieder
// entbannbar, Einladungen/Admin-Meldungen mit ehrlichem
// truncated/has_more, Bilder ohne Metadaten-Verstecke in PNG-
// bKGD/hIST/tRNS/Doppel-Chunks, JPEG-DQT/DHT/Doppel-SOF und
// WebP-Doppel-/Reihenfolge-/Pad-/ALPH-Chunks.
// Flivanto Snapshot 70 / KI6 (2451–2460): Chaträume/Freunde/Dating/
// Postfach – Einladung nur von noch verwaltungsberechtigten
// Einladern (kein Selbst-/Ex-Mod-Invite), gebannte Raum-Mods
// verwalten nichts, Badges ohne Block/Eigenmitgliedschaft ehrlich,
// globale Moderation erreicht Räume inaktiver Ersteller, Bilder
// ohne JFXX-/Adobe-Fremdinhalt und ohne WebP-Animation-Subchunks,
// Verifiziert-/Flag-Werte konsistent strikt.
// Flivanto Snapshot 69 / KI6 (2351–2360): Chaträume/Freunde/Dating/
// Postfach – Strike-Suspendierte auch als Absender/Teilnehmer
// unsichtbar, Raum-Bann schlägt Alt-Mitgliedschaft, Einladung nur
// von noch Berechtigten annehmbar (Badge ehrlich), Meldung wieder
// öffnen ohne 500 bei neuer offener Meldung, Bilder ohne unbekannte
// Chunks/Segmente/Anhänge und Alt-Bilder beim Ausliefern erneut
// geprüft (EXIF/GPS nie), Suche/Melde-Text in Codepoints ehrlich.
// Flivanto Snapshot 68 / KI6 (2251–2260): Chaträume/Freunde/Dating/
// Postfach – strikte IDs/Flags, Block beidseitig bei Nachrichten/
// Bildern/Ungelesen, before_id=0 ehrlich leer, Beitritts-Freigabe nur
// für Berechtigte, Lösch-/Entfern-Hierarchie, Bidi-/unsichtbare
// Raumnamen, Bild-Metadaten (JPEG-APP/WebP-Flags/ICCP), Zeichen-
// längen in Codepoints wie die DB (Emoji zählt 1, nicht 2).
// Flivanto Snapshot 58 / KI9 (1281–1290): Moderation – Raumsuche
// wird wie jede Suche moderiert (Porno/Rechtsextrem = Verwarnung,
// Doku/Hardtekk frei, Haupt-Admin nur blockiert), Alt-Anzeigenamen
// und Alt-Sperrgründe mit verbotenem Text werden versteckt statt
// angezeigt (keine Verwarnung beim Lesen, Admin-Meldungen unverändert).
// Flivanto Snapshot 55 / KI9 (981–990): Moderation – Verwarnungs-
// Anzeige mit echter Schwelle (2 bei schwer/wiederholt, sonst 3)
// statt hartkodiert /3, Haupt-Admin-Hinweis, Raumname/-beschreibung
// mit Raum-Kontext verstecken, Bild-Strukturende (kein Polyglot-
// Anhang), exakter Nachrichten-Retry ohne neue Verwarnung.
// Flivanto Snapshot 54 / KI6 (851–860): Chaträume/Freunde/Dating/
// Postfach – u. a. Raum-Erstellung idempotent (kein Doppel bei Retry),
// Suche auch über Ersteller, private Räume ohne veraltete Einladungen
// nach Entfernen/Sperren, Bilder mit echter Maßprüfung und ohne
// Standort-Metadaten (EXIF), ehrliche Ungelesen-/Einladungs-Badges,
// Bann-/Blockliste auch für inzwischen inaktive Konten (Entbannen/
// Entblocken bleibt möglich), Moderator-Wechsel ehrlich + rate-limitiert.
// (Dating-Gate/Match-Chat/Koordinaten-Schutz: chat/chat.js.)
//
// Flivanto Snapshot 28 (KI1): Chaträume besser – private Räume,
// Bilder/Emoji, Admin-Meldungen (Backend-Modul, baut auf Snapshot 27).
//
// Snapshot 28 neu:
// - Private Räume (chat_rooms.visibility='private'): Nachrichten und
//   Teilnehmerliste nur für Mitglieder (plus globale Moderation/Admin
//   zur Moderation). Beitritt nur per Einladung (chat_room_invites)
//   oder freigegebener Beitrittsanfrage (chat_room_join_requests).
//   Name/Beschreibung/Mitgliederzahl bleiben in der Liste sichtbar
//   (abgeschlossene Gruppe), Inhalte nicht. Sichtbarkeit änderbar
//   durch Ersteller/Admin.
// - Bilder in Nachrichten: kleine, clientseitig komprimierte Bilder
//   (JPEG/PNG/WebP, dekodiert max. 256 KB) liegen echt in der DB
//   (chat_room_message_images, Base64). Kein Fake-Upload: erst nach
//   DB-Insert gibt es Erfolg. Auslieferung nur an Mitglieder/
//   Moderation über GET .../messages/:id/image (Magic-Bytes-Prüfung,
//   kein SVG/GIF). Emoji sind normale Unicode-Zeichen im Text.
// - Meldungen landen echt bei Admin/Moderation: chat_room_reports
//   PLUS Spiegel in die zentrale reports-Tabelle (context='chat'),
//   die das bestehende Admin-Panel (admin/reports,
//   moderation/reports, Overview-Zähler) liest, sofern ein gemeldeter
//   Nutzer feststeht. Zusätzlich GET/POST chat-rooms/admin/reports
//   für globale Moderatoren/Admins (für alle anderen 404).
//
// Eigenständiges Modul, wird vom Koordinator in src/router.js eingehängt
// (Ziel: src/chatrooms.js). Es ändert keine bestehende Datei und legt
// seine Tabellen idempotent selbst an (CREATE TABLE IF NOT EXISTS),
// zusätzlich gibt es migration-snapshot27-chatraeume.sql.
//
// Regeln (wie im Rest der App):
// - Nur echt registrierte, E-Mail-verifizierte Nutzer, Alter 18-120
//   nach Europe/Berlin, nicht gesperrt/deaktiviert. Keine Testpersonen,
//   keine Fake-Nutzer, Identität nur aus der Server-Session.
// - Session-Cookie wie src/legacy.js: HTTPS nur __Host-flivanto_session,
//   lokales HTTP nur auf localhost flivanto_session; in der DB steht nur
//   der SHA-256-Hash (sessions.token_hash).
// - CSRF bei jeder Mutation (POST/DELETE): Header x-flivanto-csrf: 1
//   Pflicht, Origin (falls vorhanden) muss eigene Origin oder
//   env.APP_ORIGIN sein, Sec-Fetch-Site: cross-site wird abgelehnt.
// - Blockierte Nutzer (blocks-Tabelle): ihre Nachrichten werden für den
//   Blockierenden ausgeblendet (Polling-Lücken bei IDs sind normal).
// - Admins sind nicht öffentlich erkennbar: Antworten enthalten nie
//   globale Rollen/E-Mail/Stadt anderer Nutzer, nur die Raum-Rolle.
//
// API (alle Pfade unter /api/, Antworten immer JSON {ok:true,...} oder
// {ok:false,code,error}):
//   GET    chat-rooms?q=&mine=1&limit=&offset=        Räume listen/suchen
//   POST   chat-rooms {name,description?,max_members?} Raum erstellen (201)
//   GET    chat-rooms/:id                             Raum-Detail
//   DELETE chat-rooms/:id                             Raum löschen (Ersteller/Admin)
//   POST   chat-rooms/:id/join                        Beitreten (idempotent)
//   POST   chat-rooms/:id/leave                       Verlassen (Ersteller: 409)
//   GET    chat-rooms/:id/members?limit=&offset=      Teilnehmerliste (Mitglieder/Mod/Admin)
//   GET    chat-rooms/:id/messages?after_id=&before_id=&limit=
//                                                     Nachrichten/Polling (Mitglieder/Mod/Admin)
//   POST   chat-rooms/:id/messages {body,client_msg_id?}
//                                                     Senden (idempotent, 201/200 duplicate)
//   DELETE chat-rooms/:id/messages/:messageId         Nachricht löschen (soft, eigene/Mod/Admin)
//   POST   chat-rooms/:id/read {last_read_message_id} Lesestand setzen
//   POST   chat-rooms/:id/members/:userId/remove {ban?,reason?}
//                                                     Entfernen (Ersteller/Raum-Mod/Mod/Admin)
//   POST   chat-rooms/:id/members/:userId/ban {reason?}
//                                                     Sperren (auch ohne Mitgliedschaft)
//   POST   chat-rooms/:id/members/:userId/unban       Entsperren
//   GET    chat-rooms/:id/bans                        Raumgesperrte (Ersteller/Raum-Mod/Mod/Admin)
//   POST   chat-rooms/:id/moderators/:userId          Raum-Moderator ernennen (Ersteller/Admin)
//   DELETE chat-rooms/:id/moderators/:userId          Raum-Moderator absetzen (Ersteller/Admin)
//   POST   chat-rooms/:id/report {reason,details?,message_id?,reported_user_id?}
//                                                     Raum/Nachricht/Nutzer melden
//   POST   chat-rooms {name,description?,max_members?,visibility?}
//                                                     visibility: public|private
//   GET    chat-rooms/invites                         Meine offenen Einladungen
//   GET    chat-rooms/user-search?q=                  Nutzer für Einladung suchen
//   GET    chat-rooms/admin/reports?status=           Meldungen (nur Mod/Admin, sonst 404)
//   POST   chat-rooms/admin/reports/:id/action {action}
//                                                     dismiss|reviewing|actioned
//   POST   chat-rooms/:id/visibility {visibility}     Sichtbarkeit (Ersteller/Admin)
//   POST   chat-rooms/:id/invites {user_id}           Einladen (Ersteller/Raum-Mod/Admin)
//   GET    chat-rooms/:id/invites                     Offene Einladungen (dito)
//   DELETE chat-rooms/:id/invites/:userId             Einladung zurückziehen (dito)
//   POST   chat-rooms/:id/invites/accept|decline      Eigene Einladung annehmen/ablehnen
//   POST   chat-rooms/:id/join-request                Beitritt anfragen (nur privat)
//   DELETE chat-rooms/:id/join-request                Eigene Anfrage zurückziehen
//   GET    chat-rooms/:id/join-requests               Anfragen (Ersteller/Raum-Mod/Admin)
//   POST   chat-rooms/:id/join-requests/:userId/approve|reject
//   POST   chat-rooms/:id/messages {body?,image?,client_msg_id?}
//                                                     image:{mime,data_base64,width,height}
//   GET    chat-rooms/:id/messages/:messageId/image   Bild (nur Mitglieder/Moderation)
//   POST   chat-rooms/:id/voice {audio_base64,mime,duration_ms,client_msg_id?}
//                                                     Sprachnachricht senden (nur Mitglieder, 201/200 duplicate)
//   GET    chat-rooms/:id/voice?after_id=&before_id=&limit=
//                                                     Sprachnachrichten (Mitglieder/Mod/Admin)
//   GET    chat-rooms/voice/:voiceId/audio            Audio (nur Raum-Mitglieder)
//   DELETE chat-rooms/voice/:voiceId                  Eigene Sprachnachricht löschen
//   GET    chat-rooms/blocks                          Eigene Blockliste
//   POST   chat-rooms/blocks {target_user_id}         Nutzer blockieren
//   DELETE chat-rooms/blocks/:userId                  Blockierung aufheben
//
// Integration (Koordinator): in src/router.js z. B.
//   import { handleChatRooms } from './chatrooms.js';
//   if (path === 'chat-rooms' || path.startsWith('chat-rooms/'))
//     return handleChatRooms(request, env, path);
// handleChatRooms normalisiert den Pfad selbst (mit/ohne /api/-Präfix)
// und antwortet 404 für unbekannte chat-rooms-Routen.

import { moderate, classifyText } from './moderation.js';

const SESSION_COOKIE = '__Host-flivanto_session';
const MAX_BODY_BYTES = 16384;
// Bilder: dekodiert max. 256 KB (Frontend komprimiert auf ~180 KB).
// Base64 ist ~4/3 so groß; Request-Limit nur für Nachrichten-POST.
const MAX_IMAGE_BYTES = 262144;
const IMAGE_MIMES = ['image/jpeg', 'image/png', 'image/webp'];
const ROOM_NAME_MIN = 3, ROOM_NAME_MAX = 60;
// 133: 'Allgemein' ist der eine offizielle Raum - kein Nutzerraum/
// keine Gruppe mit dem Namen (Doppel/Fake, Unique-Index-Konflikt).
const RESERVED_FOLD140 = { 'а':'a','е':'e','о':'o','р':'p','с':'c',
  'х':'x','у':'y','і':'i','ї':'i','ј':'j','ѕ':'s','һ':'h','ԁ':'d',
  'α':'a','ε':'e','ο':'o','ρ':'p','τ':'t','υ':'u','χ':'x','ι':'i',
  'κ':'k','ν':'v','μ':'u','ω':'w','ß':'ss','æ':'ae','ø':'o','ł':'l' };
const isReservedRoomName133 = (name) => typeof name === 'string'
  && name.normalize('NFKC').toLowerCase()
    .replace(/[аеорсхуіїјѕһԁαεορτυχικνμωßæøł]/g,
      (c) => RESERVED_FOLD140[c] || c)
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    // 140: Leer-/Nullbreite/Satzzeichen/Symbole weg, damit
    // 'Allgemein!'/'All gemein'/'Allgemein.' kein Fake ist.
    // 'Allgemein-Chat' bleibt erlaubt (anderer Name).
    .replace(/[^a-z0-9]+/g, '') === 'allgemein';
const ROOM_DESC_MAX = 200;
const MAX_MEMBERS_CAP = 200, MAX_MEMBERS_MIN = 2;
const REPORT_REASONS = ['spam', 'harassment', 'fake_profile', 'underage_suspected', 'sexual_content', 'scam', 'other'];
const ROLES = ['user', 'moderator', 'admin', 'superadmin'];

// ---------- kleine Helfer (Muster wie src/legacy.js / src/app.js) ----------
function json(data, status = 200, extraHeaders = {}) {
  const headers = new Headers({
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'no-referrer',
  });
  for (const [k, v] of Object.entries(extraHeaders)) headers.set(k, v);
  return new Response(JSON.stringify(data), { status, headers });
}
const fail = (status, code, error, extra = {}) => json({ ok: false, code, error, ...extra }, status);
// Snapshot 64 (KI7, 1865): avatar_url aus der DB nie roh ausgeben -
// Alt-/Hand-Daten koennten eine fremde Tracking-URL sein, die dann
// bei jedem Raum-/Suche-/Einladungs-Aufruf geladen wuerde. Wie
// app.js safeOwnAvatarUrl: nur eigene Pfade, sonst ehrlich null.
function safeAvatarUrl(v, username) {
  if (typeof v !== 'string'
      || !/^\/api\/(media|profile\/avatar)\/[A-Za-z0-9][A-Za-z0-9._/-]*(\?v=[a-f0-9]{8,64})?$/.test(v)
      || v.includes('//') || v.split('/').includes('..')) return null;
  // Snapshot 65 (KI8, 1972): Profilbild-Pfad nur mit eigenem Namen,
  // sonst Identitaets-Imitation aus Alt-/Hand-Daten.
  if (v.startsWith('/api/profile/avatar/')) {
    const own = /^\/api\/profile\/avatar\/([A-Za-z0-9._-]+)(\?v=[a-f0-9]{8,64})?$/.exec(v);
    if (!own || (username && own[1] !== username)) return null;
  }
  return v;
}
// Snapshot 46 (KI4): Raumnachrichten/Raumnamen serverseitig moderieren.
// Vorher pruefte nur das Frontend (/moderation/check-text) - per
// Direkt-API gingen rechtsextreme/pornografische/CSAM-Texte ungeprueft
// in die DB. moderate() verwarnt/strikt wie bei YouTube (Dedupe 10 Min.
// verhindert Doppel-Verwarnung nach Frontend-Check), Haupt-Admin wird
// nur blockiert, nie verwarnt/gesperrt. Gibt Fehler-Response oder null.
// Snapshot 52: Felder getrennt pruefen - Beschreibung 'Doku
// Nachrichten' darf einen verbotenen Raumnamen nicht reinwaschen
// (vorher ein kombinierter Text = nur Block statt Verwarnung).
// Nur der schlimmste Teil wird moderiert (eine Verwarnung).
async function moderationBlockFields(env, me, fields, source) {
  const rank = { allow: 0, block: 1, warn: 2, permanent: 3 };
  let worst = null, worstCls = { action: 'allow' };
  for (const f of fields) {
    if (!f || !String(f).trim()) continue;
    const c = classifyText(f, source);
    if (rank[c.action] > rank[worstCls.action]) { worst = f; worstCls = c; }
  }
  if (!worst) return null;
  if (worstCls.action === 'block' &&
      classifyText(fields.filter(Boolean).join(' '), source).action === 'allow') return null;
  return moderationBlock(env, me, worst, source);
}
async function moderationBlock(env, me, text, source) {
  if (!text || !String(text).trim()) return null;
  const r = await moderate(env, me, text, source);
  if (r.allowed) return null;
  const cat = r.cls.category === 'extremismus' ? 'rechtsextreme Inhalte'
    : r.cls.category === 'csam' ? 'schwer verbotene Inhalte' : 'pornografische Inhalte';
  if (r.main_admin) return fail(403, 'blocked',
    `🚫 Blockiert: ${cat} sind in Flivanto verboten. (Haupt-Admin: keine Verwarnung, keine Sperre.)`);
  if (r.permanent) return fail(403, 'permanent_ban',
    `🚫 Konto dauerhaft gesperrt: ${cat} sind in Flivanto verboten. Einspruch ist in der App möglich.`);
  // Snapshot 55: echte Schwelle anzeigen – schwer (Severity 3) oder
  // Wiederholung nach Strike ist schon bei der 2. Verwarnung Strike,
  // vorher stand hier hartkodiert „3 Verwarnungen“ / „/3“.
  const th = r.threshold || 3;
  if (r.strike) return fail(403, 'strike',
    `🚫 Strike ${r.strike}: Konto gesperrt${r.days ? ` für ${r.days} Tag${r.days > 1 ? 'e' : ''}` : ' dauerhaft'}${r.until ? ` (bis ${new Date(r.until).toLocaleString('de-DE')})` : ''} – ${th} Verwarnungen wegen ${cat}. Einspruch ist in der App möglich.`);
  if (r.warned) {
    const left = r.warnings_left ?? Math.max(th - r.warnings, 0);
    const next = r.next_days ? `Sperre für ${r.next_days} Tag${r.next_days > 1 ? 'e' : ''}` : 'dauerhafte Sperre';
    const danach = r.next_days === 1 ? ', danach 7 Tage, 30 Tage, dauerhaft' : r.next_days === 7 ? ', danach 30 Tage, dauerhaft' : r.next_days === 30 ? ', danach dauerhaft' : ''; // Snapshot 57
    const folge = left > 0
      ? `Noch ${left} Verwarnung${left > 1 ? 'en' : ''} bis zur Sperre (${next}${danach}).`
      : `Die nächste Verwarnung bedeutet: ${next}.`;
    return fail(403, 'warning', r.deduped
      ? `⚠️ Blockiert: ${cat} sind in Flivanto verboten. Deine Verwarnung ${r.warnings}/${th} gilt weiter. ${folge}`
      : `⚠️ Verwarnung ${r.warnings}/${th}: ${cat} sind in Flivanto verboten. ${folge}`);
  }
  return fail(403, 'blocked', `🚫 Blockiert: ${cat} sind in Flivanto verboten.`);
}

// Snapshot 58: Alt-Anzeigenamen (vor der Moderation gesetzt) mit
// verbotenem Text nicht weiter anzeigen - wie Raumname/Nachricht.
// Nur warn/permanent, Doku-/Gesundheits-Namen bleiben, keine
// Verwarnung beim Lesen. Benutzername bleibt (Identitaet/Meldung).
// Snapshot 66 (KI8, 2071): Altbestand-Imitation wie app.js/legacy.js
// beim Lesen verstecken (Schreiben blocken Register/Profil-PATCH).
const IDENTITY_LOOKALIKES = { '\u0430':'a','\u0435':'e','\u043e':'o','\u0440':'p','\u0441':'c','\u0445':'x','\u0443':'y','\u0456':'i','\u0458':'j','\u0455':'s','\u04bb':'h','\u03b1':'a','\u03b5':'e','\u03bf':'o','\u03c1':'p','\u03c4':'t','\u03bd':'v','\u03ba':'k','\u03c7':'x','\u03b9':'i' };
const RESERVED_IDENTITY_NAMES = new Set(['admin','administrator','flivanto','support','system','moderator','superadmin','mrflammenfurz','flivantosupport','flivantoteam','flivantoofficial','flivantoadmin','flivantomoderator','officialflivanto','teamflivanto','supportflivanto','adminteam','supportteam','moderationsteam','flivantomoderation']);
function isImpersonatingName(name, username) {
  const n = String(name ?? '').normalize('NFKC').toLowerCase()
    .replace(/[\u0430\u0435\u043e\u0440\u0441\u0445\u0443\u0456\u0458\u0455\u04bb\u03b1\u03b5\u03bf\u03c1\u03c4\u03bd\u03ba\u03c7\u03b9]/g, (c) => IDENTITY_LOOKALIKES[c] || c)
    .replace(/[^a-z0-9]/g, '');
  if (!n) return false;
  if (n === 'mrflammenfurz' && String(username || '').toLowerCase() === 'mrflammenfurz') return false;
  return RESERVED_IDENTITY_NAMES.has(n)
    || /^(admin|support|moderator|superadmin|administrator|system|flivanto|mrflammenfurz)\d+$/.test(n);
}
// Snapshot 87 (4147): Genaue Koordinaten nie ausliefern – auch
// nicht in Raumname/-beschreibung, Anzeigename oder Bann-Grund
// (Frontend redigiert Anzeige, die API selbst tat es nicht).
// Paare, DMS, geo:, beschriftete Werte und Plus-Codes wie
// chat.js redactCoordinates; Stadt/grobe Entfernung bleiben.
function redactCoordinatesText(v) {
  // 96/5075: Unicode-Minus/Fullwidth-Ziffern normalisieren,
  // Leerzeichen-/und-Paare und beschriftete Geohash/Plus-Codes
  // waren an der Redaktion vorbei auslieferbar.
  return String(v ?? '')
    .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '') // 111/6580 Zero-Width im Paar
    .replace(/[\uff01-\uff5e]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xfee0)) // 111 Fullwidth-ASCII
    .replace(/&#x([0-9a-f]{1,6});?/gi, (m, h) => { const n = parseInt(h, 16);
      return (n >= 48 && n <= 57) || [32, 44, 45, 46, 58].includes(n) ? String.fromCodePoint(n) : m; }) // 107/6176 nur Ziffern/./,
    .replace(/&#(\d{1,7});?/g, (m, d) => { const n = +d;
      return (n >= 48 && n <= 57) || [32, 44, 45, 46, 58].includes(n) ? String.fromCodePoint(n) : m; })
    .replace(/(\d)%2e(\d)/gi, '$1.$2')
    .replace(/(\d)%2c(?=\s*-?\d)/gi, '$1,') // 107 URL-kodiert
    .replace(/[\u2212\u2010-\u2015\ufe58\ufe63\uff0d]/g, '-')
    .replace(/[\uff10-\uff19]/g, c => String(c.charCodeAt(0) - 0xff10))
    .replace(/[\u0660-\u0669]/g, c => String(c.charCodeAt(0) - 0x0660)) // 97/5175 arabisch-indisch
    .replace(/[\u06f0-\u06f9]/g, c => String(c.charCodeAt(0) - 0x06f0))
    .replace(/[\uff0e\u3002\u00b7]/g, '.') // Fullwidth-/Mittel-Punkt als Dezimalpunkt
    // 97/5175: DMS-Paar ohne Richtung, Grad-Paar, N/E-Paar,
    // Doppelpunkt-/Pipe-Paar und 1-Dezimal-Paar waren auslieferbar.
    .replace(/\b(?:[^\s,;]{2,}(?:straße|strasse|str\.|weg|platz|allee|gasse|ring|damm|ufer|markt)|(?:[A-ZÄÖÜ][a-zäöüß-]+\s+)?(?:straße|strasse|str\.|weg|platz|allee|gasse|ring|damm|ufer|markt))\s+\d{1,4}[a-z]?\b/gi, '[Adresse entfernt]') // 106/6078, 111/6580 Am Markt 5
    .replace(/\b\d{5}\s+[A-ZÄÖÜ][a-zäöüß-]{2,}\b/g, '[Adresse entfernt]') // 106/6078 PLZ+Stadt
    .replace(/\b(?:ca\.|circa|ungefähr|~)?\s*-?\d+(?:[.,]\d+)?\s*(?:km|m|metern?|kilometern?|miles?)\s+(?:entfernt|away|von dir(?: entfernt)?|von hier(?: entfernt)?)\b/gi, '[Entfernung entfernt]') // 111/6580 exakte Distanz im Text
    .replace(/\b(?:entfernung|distanz|distance)\s*[:=]?\s*(?:ca\.\s*)?\d+(?:[.,]\d+)?\s*(?:km|m|metern?|kilometern?)\b/gi, '[Entfernung entfernt]') // 111/6580
    .replace(/\b\d{1,3}°\s*\d{1,2}(?:[.,]\d+)?\s*['′](?:\s*\d{1,2}(?:[.,]\d+)?\s*["″])?\s*[,;]?\s*\d{1,3}°\s*\d{1,2}(?:[.,]\d+)?\s*['′](?:\s*\d{1,2}(?:[.,]\d+)?\s*["″])?/g, '[Standort entfernt]')
    .replace(/\b-?\d{1,3}[.,]\d+\s*°\s*[,;]?\s*-?\d{1,3}[.,]\d+\s*°/g, '[Standort entfernt]')
    .replace(/\b-?\d{1,3}[.,]\d+\s*[NS]\b\s*[,;]?\s*-?\d{1,3}[.,]\d+\s*[EW]\b/gi, '[Standort entfernt]')
    .replace(/\b[NS]\s*-?\d{1,3}[.,]\d+\s*[,;]?\s*[EW]\s*-?\d{1,3}[.,]\d+/gi, '[Standort entfernt]')
    .replace(/-?(?:[0-8]?\d|90)[.,]\d+\s*[:|_]\s*-?(?:1[0-7]\d|\d{1,2}|180)[.,]\d+/g, '[Standort entfernt]') // 102/5675 auch Underscore
    .replace(/-?(?:[0-8]?\d|90)[.,]\d\s*[,;/]\s*-?(?:1[0-7]\d|\d{1,2}|180)[.,]\d\b/g, '[Standort entfernt]')
    .replace(/\b(?:geohash|plus[ -]?code|what3words|w3w)\s*[:=]?\s*[a-z0-9][a-z0-9+.]{4,}\b/gi, '[Standort entfernt]') // 102/5675 w3w
    .replace(/\b(?:standort|location|ort)\s*[:=]\s*(?:[0-9bcdefghjkmnpqrstuvwxyz]{6,}|[a-z]+\.[a-z]+\.[a-z]+)\b/gi, '[Standort entfernt]') // 101/5574, 102/5675 Punktform
    .replace(/-?(?:[0-8]?\d|90)[.,]\d{2,}\s*[,;/]\s*-?(?:1[0-7]\d|\d{1,2}|180)[.,]\d{2,}/g, '[Standort entfernt]') // 93/4775: auch 52.52,13.40
    .replace(/\b-?(?:[0-8]?\d|90)[.,]\d{2,}(?:\s+(?:und|and)\s+|\s+)-?(?:1[0-7]\d|\d{1,2}|180)[.,]\d{2,}\b/g, '[Standort entfernt]')
    .replace(/(?<![A-Za-z0-9+/=])[23456789CFGHJMPQRVWX]{4,8}\+[23456789CFGHJMPQRVWX]{2,3}(?![A-Za-z0-9+/=])/gi, '[Standort entfernt]') // 100/5473 nur eigenes Token
    .replace(/(@\s*|[@?&](?:q|query|ll|center|destination|origin|coords?|location|place)=?\s*)-?\d{1,3}[.,]\d{2,}\s*[,;/]\s*-?\d{1,3}[.,]\d{2,}/gi, '$1[Standort entfernt]')
    .replace(/\bgeo:\s*-?\d+(?:[.,]\d+)?\s*[,;]\s*-?\d+(?:[.,]\d+)?[^\s]*/gi, '[Standort entfernt]')
    .replace(/\b(?:lat(?:itude)?|lon|lng|long(?:itude)?|breitengrad|längengrad|laengengrad|breite|länge|laenge)\s*[:=]?\s*-?\d{1,3}(?:[.,]\d+)?/gi, '[Standort entfernt]')
    .replace(/-?\d{1,3}[.,]\d{2,}\s+-\s+-?\d{1,3}[.,]\d{2,}/g, '[Standort entfernt]') // 103 '52.5200 - 13.4050'
    .replace(/-?\d{1,3}[.,]\d{4,}\s+-?\d{1,3}[.,]\d{4,}/g, '[Standort entfernt]')
    .replace(/\b\d{1,3}°\s*\d{1,2}(?:[.,]\d+)?\s*['′]?\s*(?:\d{1,2}(?:[.,]\d+)?\s*["″])?\s*[NSEW]\b/gi, '[Standort entfernt]')
    .replace(/-?\d[.,]\d{2,}e[+-]?\d+\s*[,;]\s*-?\d[.,]\d{2,}e[+-]?\d+/gi, '[Standort entfernt]') // 107 wissenschaftlich
    .replace(/\b-?\d{1,3}[.,]\d{2,}\s*°\s*[NSEW]\b/gi, '[Standort entfernt]');
}
// 97/5175: Alt-Username/Zeit-Felder nie als Koordinaten-/
// Freitext-Kanal ausliefern (Router-Scrubber ist nur Netz).
const safeUsername = v => typeof v === 'string'
  ? redactCoordinatesText(v) : (v ?? null);
const safeTimestamp = v => typeof v === 'string' &&
  /^\d{4}-\d{2}-\d{2}([T ]\d{2}:\d{2}(:\d{2}(\.\d{1,6})?)?(Z|[+-]\d{2}:?\d{2})?)?$/.test(v.trim())
  ? v : null;
// 132: Zeitvergleich als Instant (SQLite 'YYYY-MM-DD HH:MM:SS.fff'
// ist UTC; Date.parse liest Leerzeichen-Format sonst als Ortszeit
// und String-Vergleich kippt bei T/Z-Altformaten).
const epochMs = v => {
  if (!v) return 0;
  let t = String(v).trim().replace(' ', 'T');
  if (!/(Z|[+-]\d{2}:?\d{2})$/i.test(t)) t += 'Z';
  const n = Date.parse(t);
  return Number.isFinite(n) ? n : 0;
};
function safeDisplayName(name, username) {
  if (!name) return name || null;
  if (isImpersonatingName(name, username)) return username || '🚫 Entfernter Name';
  // Snapshot 65 (KI8, 1973): Steuer-/Bidi-/Zero-Width raus, kappen.
  const v = [...redactCoordinatesText(name) // 4147
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b\u200e\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g, '')
    .replace(/\s+/g, ' ').trim()].slice(0, 50).join('').trim();
  if (!v) return '🚫 Entfernter Name';
  return ['warn', 'permanent'].includes(classifyText(v, 'profile').action)
    ? '🚫 Entfernter Name' : v;
}
async function sha256(text) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
// Snapshot 68 (2258/2260): Bidi-Overrides/Isolates, ZWSP/BOM und
// Steuerzeichen raus (Namens-Spoofing; ZWNJ/ZWJ für echte Namen und
// Emoji-Sequenzen bleiben), Längen/Kappung in Codepoints wie
// SQLite length() – slice() zerriss Surrogatpaare und Emoji zählten 2.
const INVISIBLE_RE = /[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u200B\u200E\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF]/g;
const textLen = v => [...String(v)].length;
function cleanText(v, max) {
  if (typeof v !== 'string') return '';
  return [...v.replace(INVISIBLE_RE, '').trim()].slice(0, max).join('');
}
// Wie cleanText, aber ohne Kürzen: für Längen-Validierung (ablehnen statt abschneiden).
function rawClean(v) {
  if (typeof v !== 'string') return null;
  return v.replace(INVISIBLE_RE, '').trim();
}
// Snapshot 68 (2251): IDs strikt – Number() machte aus true/[5] die
// ID 1/5 und aus "0x10"/"1e3" 16/1000; so liess sich per Body z. B.
// Nutzer 1 blockieren/einladen/melden statt der gemeinten Person.
const posInt = v => {
  if (typeof v === 'number')
    return Number.isSafeInteger(v) && v >= 1 ? v : null;
  if (typeof v === 'string' && /^[1-9]\d{0,15}$/.test(v)) {
    const n = Number(v);
    return Number.isSafeInteger(n) ? n : null;
  }
  return null;
};
// Snapshot 68 (2257): Flags strikt – "false"/"0" (Alt-/Hand-Daten)
// sind wahrheitswertig und machten Nutzer zu Admins/Gesperrten.
// Snapshot 70 (2456): 'TRUE'/'True' aus Alt-/Hand-Daten zählt wie
// 'true' – sonst war ein Konto für sich selbst aktiv (requireAdult),
// für alle anderen aber unsichtbar (eligibleSql), oder umgekehrt.
// 118/7262: wie strictFlag/app/SQL - auch Text '1'/'true' ist ein
// Bot (Alt-DB), sonst fehlte 🤖 und is_test_bot meldete falsch
// false, obwohl SQL ihn schon als Bot ausschloss (Dating).
// 119/7362: exakt wie app.js strictFlag - 'yes'/'on'/'ja'/2/
// '2.0'/'+1'/'enabled' ist gesetzt, '0'/'false'/'off' nie.
const strictFlag = v => v === true
  || (typeof v === 'number' && Number.isFinite(v) && v > 0)
  || (typeof v === 'string' && (() => { const t = v.trim().toLowerCase();
      return (/^[+]?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(t) && Number(t) > 0)
        || ['true','yes','ja','on','an','enabled','aktiv','y','active','wahr','t'].includes(t); })());
const strictBot104 = strictFlag;
// 126/8062: Bot-Anzeigename IMMER 🤖-erkennbar, auch wenn der
// DB-Name umbenannt ist oder kein 🤖 traegt (Seed-Name allein
// reichte nicht: Mitglieder/Suche/Ersteller zeigten roh).
function botDisplay126(name, username, bot) {
  // 138/9261: genau ein 🤖. Trigger-Ketten schrieben Alt-
  // Bots 🤖🤖🤖; nur erstes zu strippen liess alle stehen.
  const clean = String(safeDisplayName(name, username)
    || username || 'Test-Bot').replace(/^(?:🤖\s*)+/, '');
  if (!strictBot104(bot)) return clean || safeUsername(username);
  return '🤖 ' + (clean || 'Test-Bot');
}
// 119/7363: SQL-Spiegel davon (wie app.js FLAG_SQL) fuer das
// Dating-Gate - NOT IN (1,'1') liess 'yes'/2-Bots ins Dating.
const flagSql119 = col => { const t = `lower(trim(CAST(COALESCE(${col},'') AS TEXT)))`;
  return `((typeof(${col}) IN ('integer','real') AND ${col}>0)
    OR ${t} IN ('true','yes','ja','on','an','enabled','aktiv','y','active','wahr','t')
    OR ((${t} GLOB '[0-9]*' OR ${t} GLOB '+[0-9]*')
      AND ${t} NOT GLOB '*[^0-9.+eE-]*' AND ${t} NOT GLOB '*[0-9][+-]*'
      AND ${t} NOT GLOB '*.*.*'
      AND length(${t})-length(replace(${t},'e',''))<=1
      AND CAST(${col} AS REAL)>0))`; };
const notBotSql119 = col => `(NOT ${flagSql119(col)})`;
// 142/9678: Bot auch ohne is_test_bot-Flag (Alt-Seed): reservierter
// TestBot-Name oder .invalid-Mail ist nie Normal-Dating, auch
// nicht fuer Haupt-Admin. TEST-Dating bleibt Admin-Route (app.js).
const isBotIdentity142 = u => !!u && (strictBot104(u.is_test_bot)
  || /^testbot\d*$/i.test(String(u.username || '').replace(/[._\- ]/g, ''))
  || /\.invalid\s*$/i.test(String(u.email || '')));
const botNameSql142 = a =>
  `replace(replace(replace(replace(lower(COALESCE(${a}.username,'')),'.',''),'_',''),'-',''),' ','')`;
const notBotIdentitySql142 = alias => `(${notBotSql119(alias + '.is_test_bot')}
  AND NOT (${botNameSql142(alias)}='testbot'
    OR (${botNameSql142(alias)} GLOB 'testbot[0-9]*'
      AND ${botNameSql142(alias)} NOT GLOB 'testbot*[^0-9]*'))
  AND lower(trim(COALESCE(${alias}.email,''))) NOT LIKE '%.invalid')`;
function clampLimit(v, def, max) {
  const n = Number(v);
  if (!Number.isFinite(n) || n < 1) return def;
  return Math.min(Math.floor(n), max);
}
function clampOffset(v) {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? Math.min(Math.floor(n), 100000) : 0;
}

// ---------- Alter 18-120 nach Europe/Berlin (identisch zu legacy.js) ----------
const isLeapYear = y => y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
const daysInMonth = (y, m) => [31, isLeapYear(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1] || 0;
function parseBirthdate(bd) {
  if (typeof bd !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(bd);
  if (!m) return null;
  const year = +m[1], month = +m[2], day = +m[3];
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) return null;
  return { year, month, day };
}
function berlinToday(now = new Date()) {
  const parts = {};
  new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(now).forEach(p => { if (p.type !== 'literal') parts[p.type] = +p.value; });
  return parts;
}
function ageFromBirthdate(bd, now = new Date()) {
  const birth = parseBirthdate(bd);
  if (!birth) return null;
  const today = berlinToday(now);
  let age = today.year - birth.year;
  if (today.month < birth.month || (today.month === birth.month && today.day < birth.day)) age--;
  return age >= 0 && age <= 120 ? age : null;
}
const formatYmd = ({ year, month, day }) =>
  String(year).padStart(4, '0') + '-' + String(month).padStart(2, '0') + '-' + String(day).padStart(2, '0');
function shiftYearsClamped(ymd, years) {
  const year = ymd.year + years;
  return { year, month: ymd.month, day: Math.min(ymd.day, daysInMonth(year, ymd.month)) };
}
function addDaysYmd(ymd, days) {
  const d = new Date(0);
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCFullYear(ymd.year, ymd.month - 1, ymd.day);
  d.setUTCDate(d.getUTCDate() + days);
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() };
}
// SQL-Gate für andere Nutzer (Ersteller/Absender/Teilnehmer): nur echte,
// E-Mail-verifizierte, nicht gesperrte/deaktivierte Nutzer mit Alter
// 18-120 nach Europe/Berlin. Alias ist eine feste Whitelist, interpoliert
// werden nur selbst erzeugte Kalenderdaten (kein User-Input).
function eligibleSql(alias) {
  if (!['u', 'cu', 'su', 'mu', 'iu'].includes(alias)) throw new Error('eligibleSql: unbekannter Alias');
  const today = berlinToday();
  const earliest = formatYmd(addDaysYmd(shiftYearsClamped(today, -121), 1));
  const latest = formatYmd(shiftYearsClamped(today, -18));
  // Snapshot 51: Haupt-Admin nie gesperrt/unsichtbar, auch bei is_banned=1.
  // Snapshot 69 (2351): Strike-Suspendierte (suspended_until in der
  // Zukunft) sind wie Gesperrte unsichtbar – vorher zählten ihre
  // Nachrichten ungelesen, sie standen in Suche/Teilnehmerliste und
  // konnten per Freigabe/Einladung in Räume geholt werden, obwohl
  // sie selbst nichts nutzen dürfen. Haupt-Admin bleibt ausgenommen.
  // Snapshot 79 (3351): suspended_until mit Zeitzonen-Offset wird
  // als Instant verglichen (julianday) – substr(...,1,19) schnitt
  // den Offset ab, sodass ein Konto selbst frei, für andere aber
  // unsichtbar war (oder umgekehrt noch suspendiert sichtbar).
  // Snapshot 70 (2456): email_verified_at=''/'0'/'false' ist NICHT
  // verifiziert (IS NOT NULL ließ es durch), deactivated_at='' ist
  // nicht deaktiviert, Flag-Schreibweisen wie strictFlag.
  // 121/7586: Flag-Schreibweisen wie strictFlag/flagSql119
  // ('yes'/2/'enabled' Haupt-Admin war fuer andere unsichtbar,
  // obwohl JS ihn als Haupt-Admin kannte).
  const flagTrue = col => flagSql119(`${alias}.${col}`);
  const mainAdminSql = `(lower(trim(${alias}.username))='mrflammenfurz')`; // 153/12204 Name allein schuetzt vor Sperr-Unsichtbarkeit (SQL kann kein NFKC, JS-Gate oben normalisiert)
  return `${alias}.email_verified_at IS NOT NULL
    AND trim(CAST(${alias}.email_verified_at AS TEXT)) NOT IN ('','0','false','FALSE','null','NULL')
    AND datetime(${alias}.email_verified_at) IS NOT NULL
    AND datetime(${alias}.email_verified_at)>='2000-01-01'
    AND ((COALESCE(${alias}.is_banned,0) IN (0,'0') OR lower(trim(CAST(COALESCE(${alias}.is_banned,'') AS TEXT))) IN ('false','','null')) OR ${mainAdminSql})
    AND (${alias}.suspended_until IS NULL
      OR lower(trim(CAST(${alias}.suspended_until AS TEXT))) IN ('','0','false','null')
      OR (julianday(${alias}.suspended_until) IS NOT NULL
        AND julianday(${alias}.suspended_until)<=julianday('now'))
      OR ${mainAdminSql})
    AND (${alias}.deactivated_at IS NULL OR ${alias}.deactivated_at='')
    AND ${alias}.birthdate IS NOT NULL
    AND date(${alias}.birthdate)=${alias}.birthdate
    AND ${alias}.birthdate BETWEEN '${earliest}' AND '${latest}'`;
}

// ---------- Session / Auth (wie src/legacy.js) ----------
function cookieValue(request, name) {
  const raw = request.headers.get('cookie') || '';
  for (const part of raw.split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return null;
}
function sessionToken(request) {
  // HTTPS: nur __Host--Cookie (Subdomain könnte sonst ein unpräfixiertes
  // Cookie für die Parent-Domain setzen). Plain-Name nur lokales HTTP-Dev.
  let url;
  try { url = new URL(request.url); } catch (e) { return null; }
  const token = url.protocol === 'https:' ? cookieValue(request, SESSION_COOKIE)
    : (url.protocol === 'http:' && (url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname === '[::1]')
      ? cookieValue(request, 'flivanto_session') : null);
  // Snapshot 49: Token-Format wie app.js/legacy pruefen statt
  // beliebige Cookie-Riesen zu hashen.
  return token && /^[A-Za-z0-9_-]{20,100}$/.test(token) ? token : null;
}
function sessionClearCookie(url) {
  const name = url.protocol === 'https:' ? SESSION_COOKIE : 'flivanto_session';
  const secure = url.protocol === 'https:' ? '; Secure' : '';
  return `${name}=; HttpOnly${secure}; SameSite=Lax; Path=/; Max-Age=0`;
}
// Wie legacy.js/app.js/moderation.js: is_main_admin ODER (MrFlammenfurz
// UND Admin-Flag/Rang); das Legacy-Flag is_admin zählt als mindestens
// 'admin', auch wenn role noch auf 'user'/'moderator' steht.
// 153/12204: Name normalisiert wie app/moderation/legacy
// (NFKC/Zero-Width/Rand) + Alt-Rollen - vorher verlor der
// Haupt-Admin nur hier Schutz/Rechte bei Vollbreite-Name
// oder Rolle 'hauptadmin'/'2'. Schutz (Name allein, nie Ban)
// getrennt von Rechten (Flag/Rolle), wie moderation/legacy.
const mainNameKey153 = u => !!u && typeof u.username === 'string'
  ? u.username.normalize('NFKC')
      .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, '')
      .trim().toLowerCase() : '';
const isMainAdminName = u => mainNameKey153(u) === 'mrflammenfurz';
const isMainAdmin = u => isMainAdminName(u) // Snapshot 72: Admin nur MrFlammenfurz
  && (strictFlag(u.is_main_admin) || strictFlag(u.is_admin)
    || ['admin','superadmin','administrator','hauptadmin','mainadmin']
        .includes(String(u.role || '').trim().toLowerCase().replace(/[._\-\s]+/g, ''))
    || (/^[+]?\d+(\.0+)?$/.test(String(u.role || '').trim())
        && Number(u.role) >= 2 && Number(u.role) <= 3));
// Snapshot 89 (4380): Admin-Modus AUS (DB users.admin_mode, auch
// Alt-Text '0'/'false') = keine globale Admin-/Mod-Macht in
// Chaträumen (wie app.js/legacy.js); reiner Moderator bleibt,
// Haupt-Admin-Schutz (nie gesperrt) und Wallet bleiben unberührt.
const adminModeOn = u => !(u && (u.admin_mode === 0 || u.admin_mode === false ||
  (typeof u.admin_mode === 'string' &&
    ['0', '0.0', 'false', 'off', 'aus', 'no', 'nein', 'hidden', 'disabled', '-1', 'inaktiv', 'deaktiviert']
      .includes(u.admin_mode.trim().toLowerCase())))); // 93/4771 wie app.js
function effectiveRole(u) {
  if (isMainAdmin(u)) return adminModeOn(u) ? 'superadmin' : 'user';
  // Snapshot 88: Admin aus der Datenbank (role/is_admin), eintragen
  // darf nur Haupt-Admin MrFlammenfurz; fremdes superadmin = admin.
  const role = u && ROLES.includes(u.role) ? u.role : 'user';
  // Snapshot 89 Integrator: Admin nur MrFlammenfurz, fremdes
  // DB-admin/superadmin/is_admin zaehlt hoechstens als Moderator.
  // 91/4567: strictFlag wie app.js - Alt-Text '1'/'true' an
  // is_admin/is_main_admin zaehlt gleich (max. Moderator, nie
  // Admin), '0'/'false' gibt nichts. Admin nur MrFlammenfurz.
  if (role === 'superadmin' || role === 'admin' ||
      (u && (strictFlag(u.is_admin) || strictFlag(u.is_main_admin))))
    return 'moderator';
  return role;
}
const roleRank = role => Math.max(0, ROLES.indexOf(role));
// 95/4971: Haupt-Admin nur mit Admin-Modus AN (Modus AUS =
// normaler Nutzer, dann gelten Mitgliedschaft/Raum-Bann echt).
const isMainAdminModeOn = u => isMainAdmin(u) && adminModeOn(u);

// Snapshot 70 (2456): wie eligibleSql – ''/'0'/'false' ist kein
// Verifiziert-Zeitstempel, '' keine Deaktivierung.
const isVerifiedAt = v => typeof v === 'string'
  ? /^\d{4}-\d{2}-\d{2}([T ]\d{2}:\d{2}(:\d{2}(\.\d{1,6})?)?(Z|[+-]\d{2}:?\d{2})?)?$/.test(v.trim())
    && Number.isFinite(Date.parse(v.trim().replace(' ', 'T')))
    && Date.parse(v.trim().replace(' ', 'T')) >= Date.UTC(2000, 0, 1)
  : false; // 97/5173: 'banana'/Zahl ist kein Verifiziert-Zeitstempel
const isDeactivatedAt = v => typeof v === 'string' ? v.trim() !== '' : !!v;
async function getSessionUser(request, env) {
  const token = sessionToken(request);
  if (!token) return null;
  const tokenHash = await sha256(token);
  let user = null;
  try {
    user = await env.DB.prepare(
      `SELECT u.id,u.username,u.display_name,u.avatar_url,u.is_admin,u.is_banned,
              u.email_verified_at,u.birthdate,u.role,u.is_main_admin,u.deactivated_at,u.suspended_until,u.admin_mode,u.is_test_bot,u.email
         FROM sessions s JOIN users u ON u.id=s.user_id
        WHERE s.token_hash=? AND datetime(replace(s.expires_at,'T',' '))>datetime('now')`).bind(tokenHash).first();
  } catch (e) {
    // Altbestand ohne role/is_main_admin/deactivated_at-Spalten.
    try {
      user = await env.DB.prepare(
        `SELECT u.id,u.username,u.display_name,u.avatar_url,u.is_admin,u.is_banned,
                u.email_verified_at,u.birthdate,NULL AS role,NULL AS is_main_admin,NULL AS deactivated_at,NULL AS suspended_until,NULL AS admin_mode,NULL AS is_test_bot,NULL AS email
           FROM sessions s JOIN users u ON u.id=s.user_id
          WHERE s.token_hash=? AND datetime(replace(s.expires_at,'T',' '))>datetime('now')`).bind(tokenHash).first();
    } catch (e2) {
      user = await env.DB.prepare(
        `SELECT u.id,u.username,u.display_name,u.avatar_url,u.is_admin,u.is_banned,
                u.email_verified_at,NULL AS birthdate,NULL AS role,NULL AS is_main_admin,NULL AS deactivated_at,NULL AS suspended_until,NULL AS admin_mode,NULL AS is_test_bot,NULL AS email
           FROM sessions s JOIN users u ON u.id=s.user_id
          WHERE s.token_hash=? AND datetime(replace(s.expires_at,'T',' '))>datetime('now')`).bind(tokenHash).first();
    }
  }
  if (!user) return null;
  // Snapshot 50: Session Gesperrter nicht loeschen, sonst ist der
  // Einspruch (me/moderation/appeal) unerreichbar; requireAdult und
  // das Router-Gate blockieren damit trotzdem alles andere.
  if (!isVerifiedAt(user.email_verified_at) || isDeactivatedAt(user.deactivated_at))
    await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(tokenHash).run().catch(() => {});
  return user;
}

// Nur registrierte, E-Mail-verifizierte Erwachsene (18-120, Berlin).
async function requireAdult(request, env) {
  const user = await getSessionUser(request, env);
  if (!user) return { error: fail(401, 'login_required', 'Bitte zuerst anmelden') };
  // Haupt-Admin wird nie gesperrt (auch nicht bei gesetztem is_banned).
  // Snapshot 78 (3251): Unbekannte is_banned-Werte (2/'yes') sind
  // fail-closed gesperrt wie in eligibleSql – vorher durfte das
  // Konto selbst alles, war für alle anderen aber unsichtbar.
  const bannedFlag = user.is_banned != null && !(user.is_banned === 0 ||
    user.is_banned === false ||
    (typeof user.is_banned === 'string' &&
      ['', '0', 'false', 'null'].includes(user.is_banned.trim().toLowerCase())));
  if (bannedFlag && !isMainAdminName(user)) return { error: fail(403, 'account_banned', 'Dieses Konto ist gesperrt') }; // 153/12204 nie Ban
  // Strike-Sperre (1/7/30 Tage) gilt auch in Chatraeumen, nicht nur
  // ueber das Router-Gate - sonst waere die Sperre per Direkt-API offen.
  // Snapshot 49: suspended_until kann "YYYY-MM-DD HH:MM:SS" sein -
  // roh gegen ISO verglichen endete die Sperre am Ablauftag um
  // Mitternacht statt zur echten Uhrzeit (Leerzeichen < 'T').
  // Snapshot 78 (3251): Sentinel-Werte ('false'/'0'/'null') sind
  // keine Suspendierung (wie eligibleSql); ein unlesbares Datum
  // ist fail-closed gesperrt statt „Invalid Date“ anzuzeigen.
  const suspRaw = user.suspended_until == null ? ''
    : String(user.suspended_until).trim();
  if (!isMainAdminName(user) && suspRaw && // 153/12204
      !['0', 'false', 'null'].includes(suspRaw.toLowerCase())) {
    let suspNorm = suspRaw.replace(' ', 'T');
    if (/^\d{4}-\d{2}-\d{2}$/.test(suspNorm)) suspNorm += 'T00:00:00Z';
    else if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(suspNorm))
      suspNorm += 'Z';
    const suspUntil = Date.parse(suspNorm);
    if (!Number.isFinite(suspUntil) || suspUntil > Date.now())
      return { error: fail(403, 'suspended', Number.isFinite(suspUntil)
        ? `🚫 Konto gesperrt bis ${new Date(suspUntil).toLocaleString('de-DE')}.`
        : '🚫 Konto ist gerade gesperrt.') };
  }
  if (!isVerifiedAt(user.email_verified_at))
    return { error: fail(403, 'email_not_verified', 'Bitte bestätige zuerst deine E-Mail-Adresse.') };
  if (isDeactivatedAt(user.deactivated_at)) return { error: fail(403, 'deactivated', 'Dieses Konto ist deaktiviert.') };
  const age = ageFromBirthdate(user.birthdate);
  if (age === null || age < 18) {
    // Fail-closed wie legacy.js requireAdult: Session widerrufen,
    // Cookie löschen, statt sie als Zombie weiterleben zu lassen.
    try {
      const token = sessionToken(request);
      if (token) await env.DB.prepare('DELETE FROM sessions WHERE token_hash=?').bind(await sha256(token)).run();
    } catch (e) { /* Ablehnung bleibt bestehen */ }
    return {
      error: json(
        { ok: false, code: 'age_not_eligible', error: 'Nur für 18 bis 120 Jahre.' },
        403, { 'set-cookie': sessionClearCookie(new URL(request.url)) }),
    };
  }
  return { user };
}

// ---------- CSRF (Header + Origin + Sec-Fetch-Site) ----------
function csrfOk(request, env) {
  // 142/9671: sendBeacon (Tab/App/Back) kann keinen CSRF-Header
  // setzen. Nur Leave, nur mit echtem same-origin Origin und
  // Sec-Fetch-Site same-origin/none - Cross-Site bleibt zu.
  if (request.headers.get('x-flivanto-csrf') !== '1') {
    let u142; try { u142 = new URL(request.url); } catch { return false; }
    const leave142 = request.method.toUpperCase() === 'POST'
      && /^\/(api\/)?chat-rooms\/\d+\/leave\/?$/i.test(u142.pathname);
    const sfs142 = request.headers.get('sec-fetch-site');
    return leave142 && request.headers.get('origin') === u142.origin
      && (!sfs142 || sfs142 === 'same-origin' || sfs142 === 'none');
  }
  if (request.headers.get('sec-fetch-site') === 'cross-site') return false;
  const allowed = new Set([new URL(request.url).origin]);
  // Snapshot 59 (1385): APP_ORIGIN strikt wie app.js statt roh.
  try { const u = new URL(String(env.APP_ORIGIN || '').trim().replace(/\/+$/, ''));
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname);
    if (!u.username && !u.password && !u.search && !u.hash && (u.pathname === '/' || u.pathname === '')
      && (u.protocol === 'https:' || (u.protocol === 'http:' && local))) allowed.add(u.origin);
  } catch (e) { /* ungueltige APP_ORIGIN zaehlt nicht */ }
  const origin = request.headers.get('origin');
  if (origin) return allowed.has(origin.replace(/\/$/, ''));
  // Snapshot 57 (KI8): ohne Origin zaehlt ein vorhandener Referer
  // wie in app.js/legacy.js - fremde Herkunft ablehnen statt
  // ignorieren.
  const referer = request.headers.get('referer');
  if (referer) {
    try { return allowed.has(new URL(referer).origin); } catch { return false; }
  }
  return true;
}

async function readBody(request, maxBytes = MAX_BODY_BYTES) {
  const len = Number(request.headers.get('content-length') || 0);
  if (len > maxBytes) return { error: fail(413, 'body_too_large', 'Anfrage zu groß.') };
  // Snapshot 59 (1385): gestreamt mit harter Kappe wie app.js -
  // vorher lud request.text() chunked Riesen-Bodies erst komplett.
  let text = '';
  if (request.body && typeof request.body.getReader === 'function') {
    const reader = request.body.getReader(); const chunks = []; let total = 0;
    for (;;) { const { done, value } = await reader.read(); if (done) break;
      total += value.byteLength;
      if (total > maxBytes) { try { await reader.cancel(); } catch (e) { /* egal */ }
        return { error: fail(413, 'body_too_large', 'Anfrage zu groß.') }; }
      chunks.push(value); }
    const buf = new Uint8Array(total); let off = 0;
    for (const c of chunks) { buf.set(c, off); off += c.byteLength; }
    text = new TextDecoder().decode(buf);
  } else {
    text = await request.text();
    if (new TextEncoder().encode(text).length > maxBytes) return { error: fail(413, 'body_too_large', 'Anfrage zu groß.') };
  }
  if (!text) return { body: {} };
  const ctype = (request.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  // 142/9671: Beacon sendet text/plain - nur leeres {} zaehlt.
  if (ctype === 'text/plain' && /^\{\s*\}$/.test(text.trim()))
    return { body: {} };
  if (ctype !== 'application/json') return { error: fail(415, 'unsupported_media_type', 'Bitte JSON senden.') };
  try {
    const body = JSON.parse(text);
    if (!body || typeof body !== 'object' || Array.isArray(body))
      return { error: fail(400, 'invalid_json', 'Ungültige Anfrage.') };
    return { body };
  } catch (e) {
    return { error: fail(400, 'invalid_json', 'Ungültige Anfrage.') };
  }
}

// ---------- Bild-Validierung (ehrlich: Magic Bytes + Größenlimit) ----------
// Snapshot 54: echte Maße + Metadaten-Erkennung aus dem Bildkopf.
// Gibt {width,height,hasMetadata} oder null (kaputt/unbekannt) zurück.
function imageDimensionsAndMetadata(mime, bin) {
  const u8 = i => bin.charCodeAt(i) & 0xff;
  const u16be = i => (u8(i) << 8) | u8(i + 1);
  const u32be = i => ((u8(i) << 24) | (u8(i + 1) << 16) | (u8(i + 2) << 8) | u8(i + 3)) >>> 0;
  const u24le = i => u8(i) | (u8(i + 1) << 8) | (u8(i + 2) << 16);
  const u32le = i => (u8(i) | (u8(i + 1) << 8) | (u8(i + 2) << 16) | (u8(i + 3) << 24)) >>> 0;
  // Snapshot 69 (2355): Allowlist statt Blocklist – unbekannte
  // Chunks/Segmente können beliebige Metadaten (GPS/Text) tragen
  // und gingen bisher durch; ebenso Anhänge hinter dem Bildende
  // (zweites IEND/EOI mit EXIF dazwischen) und Bilder ganz ohne
  // Bilddaten (nur Kopf). Canvas-Bilder der App sind sauber.
  if (mime === 'image/png') {
    const allowed = ['IHDR', 'PLTE', 'IDAT', 'IEND', 'tRNS', 'gAMA',
      'cHRM', 'sRGB', 'sBIT', 'bKGD', 'hIST', 'pHYs'];
    let off = 8, width = 0, height = 0, hasMetadata = false;
    let seenIhdr = false, seenIdat = false, seenIend = false;
    // Snapshot 75 (2954): Farbtyp/Bittiefe bestimmen, welche
    // Zusatz-Chunks mit welcher Laenge ueberhaupt gueltig sind -
    // sonst trugen z. B. hIST ohne PLTE oder tRNS bei Farbtyp 4
    // beliebigen Text (GPS), den kein Decoder je anzeigt.
    let bitDepth = 0, colorType = -1, plteEntries = 0;
    const seenChunks = new Set();
    let seenPaletteDependents = false; // 3859
    const idatHead = []; // 3660: erste 2 IDAT-Bytes = Zlib-Kopf
    let idatBytes = 0; // 3760: Zlib-Strom braucht Kopf+Deflate+Adler
    let idatChunks = 0, idatBadCrc = 0; // 4145
    // KI4 (4039): CRC32 (PNG-Polynom) ueber Typ+Daten.
    const crcTable = [];
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      crcTable.push(c >>> 0);
    }
    const pngCrc = (start, end) => {
      let c = 0xffffffff;
      for (let i = start; i < end; i++) c = crcTable[(c ^ u8(i)) & 0xff] ^ (c >>> 8);
      return (c ^ 0xffffffff) >>> 0;
    };
    while (off + 12 <= bin.length) {
      const len = u32be(off), type = bin.slice(off + 4, off + 8);
      if (len > bin.length || off + 12 + len > bin.length) return null;
      if (!allowed.includes(type)) hasMetadata = true;
      if (pngCrc(off + 4, off + 8 + len) !== u32be(off + 8 + len)) {
        // Falsche CRC = Versteck-Bytes (4039). Snapshot 87 (4145):
        // Bei mehreren IDAT-Chunks waren je 4 CRC-Bytes ein
        // unbegrenzter Kanal (viele Mini-IDATs = beliebiger Text);
        // toleriert bleibt nur der eine Alt-IDAT (echte 1x1-PNGs).
        if (type === 'IDAT') idatBadCrc++;
        else hasMetadata = true;
      }
      if (type === 'IDAT') idatChunks++; // 4145
      // Snapshot 73 (2755): Feste Chunk-Laengen exakt - Zusatzbytes
      // in gAMA/cHRM/sRGB/pHYs/IEND versteckten beliebige Metadaten.
      const fixedLen = { gAMA: 4, cHRM: 32, sRGB: 1, pHYs: 9, IEND: 0 };
      if (type in fixedLen && len !== fixedLen[type]) hasMetadata = true;
      if (type === 'sBIT' && (len < 1 || len > 4)) hasMetadata = true;
      if (type === 'PLTE' && (len < 3 || len % 3 !== 0 || len > 768)) hasMetadata = true;
      if (seenIdat && type !== 'IDAT' && type !== 'IEND')
        hasMetadata = true; // Zusatz-Chunks gehoeren vor IDAT (2954)
      // Snapshot 84 (3859): PLTE muss vor bKGD/hIST/tRNS stehen
      // (PNG-Spec) – eine spaete Palette dahinter ist spec-widrig
      // und ihre Eintraege freier Versteck-Platz.
      if (type === 'PLTE' && seenPaletteDependents) hasMetadata = true;
      if (['bKGD', 'hIST', 'tRNS'].includes(type))
        seenPaletteDependents = true;
      // Snapshot 78 (3257): gAMA/cHRM/sRGB/sBIT gehören spec-
      // gemäß vor PLTE – dahinter sind sie freie Versteck-Bytes,
      // die kein Decoder anwendet.
      if (plteEntries && ['gAMA', 'cHRM', 'sRGB', 'sBIT'].includes(type))
        hasMetadata = true;
      if (type === 'sRGB' && len === 1 && u8(off + 8) > 3)
        hasMetadata = true; // Rendering-Intent nur 0-3
      if (type === 'pHYs' && len === 9 && u8(off + 16) > 1)
        hasMetadata = true; // Einheit nur 0/1
      // Snapshot 82 (3660): Ancillary-Werte spec-echt – gAMA 0,
      // cHRM-Koordinaten >1 bzw. x+y>1 und pHYs 0 sind keine
      // echten Bildwerte, sondern freie Versteck-Bytes.
      if (type === 'gAMA' && len === 4 && u32be(off + 8) === 0)
        hasMetadata = true;
      if (type === 'cHRM' && len === 32) {
        for (let i = 0; i < 32; i += 8)
          if (u32be(off + 8 + i) > 100000 ||
              u32be(off + 12 + i) > 100000 ||
              u32be(off + 8 + i) + u32be(off + 12 + i) > 100000)
            hasMetadata = true;
      }
      if (type === 'pHYs' && len === 9 &&
          (u32be(off + 8) === 0 || u32be(off + 12) === 0))
        hasMetadata = true;
      if (colorType >= 0 && type === 'PLTE') {
        if (colorType === 0 || colorType === 4) hasMetadata = true;
        if (colorType === 3 && len / 3 > 2 ** bitDepth) hasMetadata = true;
        plteEntries = len / 3;
      }
      if (colorType >= 0 && type === 'hIST' &&
          (!plteEntries || len !== plteEntries * 2)) hasMetadata = true;
      if (colorType >= 0 && type === 'tRNS') {
        if (colorType === 4 || colorType === 6) hasMetadata = true;
        else if (colorType === 0 && len !== 2) hasMetadata = true;
        else if (colorType === 2 && len !== 6) hasMetadata = true;
        else if (colorType === 3 && (!plteEntries || len > plteEntries))
          hasMetadata = true;
        // Snapshot 79 (3357): Farbwerte müssen in die Bittiefe
        // passen – darüber sind es freie Versteck-Bytes.
        if ((colorType === 0 && len === 2) || (colorType === 2 && len === 6))
          for (let i = 0; i < len; i += 2)
            if (u16be(off + 8 + i) >= 2 ** bitDepth) hasMetadata = true;
      }
      if (colorType >= 0 && type === 'bKGD') {
        const want = colorType === 3 ? 1
          : (colorType === 0 || colorType === 4) ? 2 : 6;
        if (len !== want || (colorType === 3 && !plteEntries))
          hasMetadata = true;
        // Snapshot 79 (3357): Index/Werte spec-echt (s. tRNS).
        if (colorType === 3 && len === 1 && plteEntries &&
            u8(off + 8) >= plteEntries) hasMetadata = true;
        if (colorType !== 3 && len === want)
          for (let i = 0; i < len; i += 2)
            if (u16be(off + 8 + i) >= 2 ** bitDepth) hasMetadata = true;
      }
      if (colorType >= 0 && type === 'sBIT') {
        const want = { 0: 1, 2: 3, 3: 3, 4: 2, 6: 4 }[colorType];
        const maxBit = colorType === 3 ? 8 : bitDepth;
        if (len !== want) hasMetadata = true;
        for (let i = 0; i < len; i++)
          if (u8(off + 8 + i) < 1 || u8(off + 8 + i) > maxBit)
            hasMetadata = true;
      }
      // Snapshot 74 (2854): bKGD/hIST/tRNS waren laengenoffen und
      // trugen beliebigen Text (GPS); Doppel-Chunks (ausser IDAT)
      // ebenso (CRC bewusst toleriert: echte 1x1-PNGs haben falsche IDAT-CRC).
      if (type === 'bKGD' && ![1, 2, 6].includes(len)) hasMetadata = true;
      if (type === 'hIST' && (len < 2 || len % 2 !== 0 || len > 512)) hasMetadata = true;
      if (type === 'tRNS' && (len < 1 || len > 256)) hasMetadata = true;
      if (type !== 'IDAT') {
        if (seenChunks.has(type)) hasMetadata = true;
        seenChunks.add(type);
      }
      if (!seenIhdr && type !== 'IHDR') return null;
      if (type === 'IHDR') {
        // Snapshot 70 (2455): IHDR ist exakt 13 Bytes; ein längerer
        // Kopf versteckte beliebige Zusatzdaten im ersten Chunk.
        if (seenIhdr || len !== 13) return null;
        seenIhdr = true;
        width = u32be(off + 8); height = u32be(off + 12);
        bitDepth = u8(off + 16); colorType = u8(off + 17);
        const depths = { 0: [1, 2, 4, 8, 16], 2: [8, 16],
          3: [1, 2, 4, 8], 4: [8, 16], 6: [8, 16] }[colorType];
        if (!depths || !depths.includes(bitDepth)) hasMetadata = true;
        // Kompression/Filter sind fest 0, Interlace nur 0/1 -
        // andere Werte sind freie Versteck-Bytes im Kopf (2954).
        if (u8(off + 18) !== 0 || u8(off + 19) !== 0 || u8(off + 20) > 1)
          hasMetadata = true;
      } else if (type === 'IDAT') {
        if (len > 0) seenIdat = true;
        idatBytes += len; // 3760
        for (let i = 0; i < len && idatHead.length < 2; i++)
          idatHead.push(u8(off + 8 + i)); // 3660
      }
      else if (type === 'IEND') {
        seenIend = true;
        off += 12 + len;
        break;
      }
      off += 12 + len;
    }
    if (!seenIend || off !== bin.length || !seenIdat) return null;
    // Snapshot 82 (3660): IDAT ist ein Zlib-Strom – Kopf muss
    // CM=8, CINFO<=7, FCHECK gueltig und ohne FDICT (Preset-
    // Dictionary = externe Daten) sein. Beliebiger Text als
    // IDAT war sonst ein „Bild“ ohne Bilddaten.
    if (idatBytes < 8 || idatHead.length < 2 || (idatHead[0] & 0x0f) !== 8 ||
        (idatHead[0] >> 4) > 7 ||
        ((idatHead[0] << 8) | idatHead[1]) % 31 !== 0 ||
        (idatHead[1] & 0x20)) hasMetadata = true;
    if (idatChunks > 1 && idatBadCrc) hasMetadata = true; // 4145
    if (colorType === 3 && !plteEntries) hasMetadata = true; // PLTE Pflicht
    return width && height ? { width, height, hasMetadata } : null;
  }
  if (mime === 'image/jpeg') {
    let off = 2, width = 0, height = 0, hasMetadata = false, seenSos = false;
    let seenSof = false, seenApp0 = false, seenAdobe = false; // 2855
    let sofMarker = 0, seenDri = false; // 3257
    let driInterval = 0; // 3560: Restart-Intervall aus DRI
    const sofCompIds = new Set(); // 3357
    const sofCompQuant = new Map(); // 3659: Komponente -> DQT-ID
    const dqtIds = new Set(), dhtIds = new Set(); // 2955
    const allowed = [0xc0, 0xc1, 0xc2, 0xc4, 0xdb, 0xdd, 0xda, 0xe0, 0xee];
    while (off + 2 <= bin.length) { // EOI ist nur 2 Bytes lang
      if (u8(off) !== 0xff) return null;
      let marker = u8(off + 1);
      while (marker === 0xff && off + 2 < bin.length) { off++; marker = u8(off + 1); }
      if (marker === 0xd9) { // EOI: danach darf nichts mehr kommen
        let rest = off + 2;
        while (rest < bin.length && [0x0a, 0x0d, 0x20].includes(u8(rest))) rest++;
        if (rest !== bin.length || !seenSos) return null;
        return width && height ? { width, height, hasMetadata } : null;
      }
      // Snapshot 78 (3257): RST-Marker gehören nur in die Scan-
      // Daten – standalone davor/dazwischen sind sie spec-widrig.
      if (marker >= 0xd0 && marker <= 0xd7) { hasMetadata = true; off += 2; continue; }
      if (off + 4 > bin.length) return null;
      const len = u16be(off + 2);
      if (len < 2 || off + 2 + len > bin.length) return null;
      // APP1–APP13/APP15 (EXIF/XMP/GPS/ICC/Photoshop/Hersteller)
      // und COM sind Metadaten; nur APP0 (JFIF) und APP14 (Adobe)
      // bleiben. Alles andere Unbekannte wird ebenfalls abgelehnt.
      if (!allowed.includes(marker)) hasMetadata = true;
      // Snapshot 70 (2455): APP0 nur als JFIF-Kopf (JFXX-Erweiterung
      // trägt ein Thumbnail inkl. möglichem EXIF), APP14 nur als
      // Adobe-Kopf – Fremdinhalt in erlaubten Segmenten ist Metadaten.
      if (marker === 0xe0 && !(len === 16 && bin.slice(off + 4, off + 9) === 'JFIF\0'))
        hasMetadata = true; // Snapshot 73 (2755): kein APP0-Padding/Thumbnail
      if (marker === 0xdd && len !== 4) hasMetadata = true; // DRI exakt
      if ([0xc0, 0xc1, 0xc2].includes(marker) && len >= 8 &&
          len !== 8 + 3 * u8(off + 9)) hasMetadata = true; // SOF-Padding
      if (marker === 0xda && len >= 6 &&
          len !== 6 + 2 * u8(off + 4)) hasMetadata = true; // SOS-Padding
      if (marker === 0xee && !(len === 14 && bin.slice(off + 4, off + 10) === 'Adobe\0'))
        hasMetadata = true;
      // Snapshot 78 (3257): Erlaubte Segmente nur spec-echt –
      // JFIF-Version/Einheit/Dichte/Thumbnail-Maße (ohne
      // Thumbnail exakt 0), Adobe-Flags/Transform, DRI einmalig,
      // Baseline genau ein Scan (weitere Scans nur progressiv).
      if (marker === 0xe0 && len === 16 &&
          (u8(off + 9) !== 1 || u8(off + 10) > 2 || u8(off + 11) > 2 ||
           (u8(off + 12) === 0 && u8(off + 13) === 0) ||
           (u8(off + 14) === 0 && u8(off + 15) === 0) ||
           u8(off + 16) !== 0 || u8(off + 17) !== 0))
        hasMetadata = true;
      if (marker === 0xee && len === 14 &&
          (u8(off + 11) !== 0 || u8(off + 12) !== 0 ||
           u8(off + 13) !== 0 || u8(off + 14) !== 0 || u8(off + 15) > 2))
        hasMetadata = true;
      if (marker === 0xdd) { if (seenDri) hasMetadata = true; seenDri = true;
        if (len === 4) driInterval = u16be(off + 4); } // 3560
      if (seenSos && sofMarker !== 0xc2 && marker !== 0xd9)
        hasMetadata = true; // Baseline: nach dem Scan nur EOI
      // Snapshot 74 (2855): DQT/DHT waren laengenoffen (GPS-Text als
      // Tabellen-Padding), ein zweiter SOF/APP0/Adobe-Kopf ebenso.
      // Tabellen muessen exakt aus echten Eintraegen bestehen.
      // Snapshot 75 (2955): JFIF-APP0 steht direkt nach SOI;
      // SOS ohne vorherigen SOF ist kein gueltiges Bild.
      if (marker === 0xe0 && off !== 2) hasMetadata = true;
      if (marker === 0xda && !seenSof) hasMetadata = true;
      if (marker === 0xe0) { if (seenApp0) hasMetadata = true; seenApp0 = true; }
      if (marker === 0xee) { if (seenAdobe) hasMetadata = true; seenAdobe = true; }
      if (marker === 0xdb) { // DQT: je Tabelle 1 + 64 bzw. 128 Werte
        let p = off + 4; const end = off + 2 + len;
        if (p >= end) hasMetadata = true;
        while (p < end) {
          const prec = u8(p) >> 4, tableId = u8(p) & 0x0f;
          // Tabellen-ID nur 0-3 und einmalig (2955).
          if (prec > 1 || tableId > 3 || dqtIds.has(tableId)) {
            hasMetadata = true; break;
          }
          dqtIds.add(tableId);
          // Snapshot 83 (3759): Quant-Wert 0 ist spec-widrig
          // (Division durch null) – kein dekodierbares Bild.
          for (let qi = 0; qi < 64 && p + 1 + qi * (prec ? 2 : 1) < end; qi++) {
            const qv = prec ? u16be(p + 1 + qi * 2) : u8(p + 1 + qi);
            if (qv === 0) hasMetadata = true;
          }
          p += 1 + (prec ? 128 : 64);
        }
        if (p !== end) hasMetadata = true;
      }
      if (marker === 0xc4) { // DHT: je Tabelle 1 + 16 Zaehler + Symbole
        let p = off + 4; const end = off + 2 + len;
        if (p >= end) hasMetadata = true;
        while (p < end) {
          if (p + 17 > end) { hasMetadata = true; break; }
          // Klasse nur 0/1, ID nur 0-3, Kombination einmalig (2955).
          if ((u8(p) >> 4) > 1 || (u8(p) & 0x0f) > 3 || dhtIds.has(u8(p))) {
            hasMetadata = true; break;
          }
          dhtIds.add(u8(p));
          let symbols = 0, kraft = 0;
          for (let i = 1; i <= 16; i++) {
            symbols += u8(p + i);
            kraft += u8(p + i) / 2 ** i;
          }
          // Snapshot 83 (3759): Leere Tabelle, Kraft-Summe >1
          // (kein gültiger Präfix-Code) oder doppelte Symbole
          // sind keine echte Huffman-Tabelle.
          if (symbols === 0 || symbols > 256 || kraft > 1) {
            hasMetadata = true; break;
          }
          const seenSymbols = new Set();
          for (let i = 0; i < symbols && p + 17 + i < end; i++) {
            const sym = u8(p + 17 + i);
            if (seenSymbols.has(sym)) hasMetadata = true;
            seenSymbols.add(sym);
            // Snapshot 85 (3959): Symbolwerte spec-echt – DC-
            // Kategorie nur 0-11, AC nur EOB/ZRL oder Lauf mit
            // Groesse 1-10. Darueber sind es freie Versteck-Bytes
            // in einer Tabelle, die kein Decoder je nutzt.
            if ((u8(p) >> 4) === 0 && sym > 11) hasMetadata = true;
            if ((u8(p) >> 4) === 1 && sym !== 0x00 && sym !== 0xf0 &&
                ((sym & 0x0f) < 1 || (sym & 0x0f) > 10))
              hasMetadata = true;
          }
          p += 17 + symbols;
        }
        if (p !== end) hasMetadata = true;
      }
      if ([0xc0, 0xc1, 0xc2].includes(marker)) {
        if (len < 7) return null;
        if (seenSof) hasMetadata = true; // zweites Bild im Bild
        seenSof = true; sofMarker = marker;
        height = u16be(off + 5); width = u16be(off + 7);
        // Snapshot 78 (3257): Präzision/Komponenten spec-echt
        // (Sampling 1-4 je Achse, Quant-Tabelle 0-3, IDs einmalig).
        const compCount = len >= 8 ? u8(off + 9) : 0;
        if (![8, 12].includes(u8(off + 4)) || compCount < 1 || compCount > 4)
          hasMetadata = true;
        const compIds = new Set();
        let samplingSum = 0; // 3759: max. 10 Blöcke je MCU
        for (let ci = 0; ci < compCount && off + 10 + ci * 3 + 2 < off + 2 + len; ci++) {
          const cid = u8(off + 10 + ci * 3), samp = u8(off + 11 + ci * 3);
          samplingSum += (samp >> 4) * (samp & 0x0f);
          if (!cid || compIds.has(cid) || (samp >> 4) < 1 || (samp >> 4) > 4 ||
              (samp & 0x0f) < 1 || (samp & 0x0f) > 4 ||
              u8(off + 12 + ci * 3) > 3) hasMetadata = true;
          compIds.add(cid); sofCompIds.add(cid);
          sofCompQuant.set(cid, u8(off + 12 + ci * 3)); // 3659
        }
        if (samplingSum > 10) hasMetadata = true; // 3759
      }
      if (marker === 0xda && len >= 6) {
        // Snapshot 78 (3257): SOS-Komponenten/Tabellen/Ss/Se/AhAl
        // spec-echt; Baseline exakt Ss=0, Se=63, Ah=Al=0.
        const scanCount = u8(off + 4);
        if (scanCount < 1 || scanCount > 4) hasMetadata = true;
        const scanIds = new Set();
        for (let ci = 0; ci < scanCount && off + 5 + ci * 2 + 1 < off + 2 + len; ci++) {
          const cid = u8(off + 5 + ci * 2), tab = u8(off + 6 + ci * 2);
          // Snapshot 79 (3357): Scan-Komponente muss im SOF stehen.
          if (!cid || scanIds.has(cid) || (tab >> 4) > 3 || (tab & 0x0f) > 3 ||
              (sofCompIds.size && !sofCompIds.has(cid)))
            hasMetadata = true;
          scanIds.add(cid);
        }
        const ss = u8(off + 2 + len - 3), se = u8(off + 2 + len - 2),
          ahal = u8(off + 2 + len - 1);
        // Snapshot 82 (3659): Scan darf nur definierte Tabellen
        // nutzen (DQT der Komponente, DHT DC/AC) – sonst kein
        // dekodierbares Bild. Baseline-Scan enthaelt alle SOF-
        // Komponenten; ein Teil-Scan ist spec-widrig.
        if (sofMarker !== 0xc2 && sofCompIds.size &&
            scanCount !== sofCompIds.size) hasMetadata = true;
        for (let ci = 0; ci < scanCount && off + 5 + ci * 2 + 1 < off + 2 + len; ci++) {
          const cid = u8(off + 5 + ci * 2), tab = u8(off + 6 + ci * 2);
          if (sofCompQuant.has(cid) && !dqtIds.has(sofCompQuant.get(cid)))
            hasMetadata = true;
          if ((sofMarker !== 0xc2 || ss === 0) && !dhtIds.has(tab >> 4))
            hasMetadata = true; // DC-Tabelle (Klasse 0)
          if ((sofMarker !== 0xc2 || ss > 0) &&
              !dhtIds.has(0x10 | (tab & 0x0f)))
            hasMetadata = true; // AC-Tabelle (Klasse 1)
        }
        if (sofMarker === 0xc2) {
          if (ss > 63 || se < ss || se > 63 ||
              (ahal >> 4) > 13 || (ahal & 0x0f) > 13) hasMetadata = true;
        } else if (ss !== 0 || se !== 63 || ahal !== 0) hasMetadata = true;
      }
      off += 2 + len;
      if (marker === 0xda) { // SOS: Entropie-Daten bis EOI/Segment
        seenSos = true;
        let i = off;
        // Snapshot 81 (3560): Restart-Marker nur mit DRI-Intervall
        // >0 und strikt RST0..RST7 im Kreis je Scan – sonst sind
        // ihre Nummern ein freier Versteck-Kanal im Scan.
        let expectedRst = 0, entropyBytes = 0; // 3659
        while (i < bin.length) {
          if (u8(i) !== 0xff) { entropyBytes++; i++; continue; }
          const m2 = i + 1 < bin.length ? u8(i + 1) : 0;
          if (m2 >= 0xd0 && m2 <= 0xd7) {
            if (!driInterval || m2 - 0xd0 !== expectedRst)
              hasMetadata = true;
            expectedRst = (expectedRst + 1) % 8;
            i += 2; continue;
          }
          if (m2 === 0x00) { entropyBytes++; i += 2; continue; }
          if (m2 === 0xff) { i++; continue; }
          break; // echtes Segment/EOI ab i (Progressive: weitere Scans)
        }
        if (!entropyBytes) hasMetadata = true; // 3659 leerer Scan
        off = i;
      }
    }
    return null; // kein EOI = kaputt/Polyglot
  }
  if (mime === 'image/webp') {
    // Snapshot 70 (2455): ANIM/ANMF nicht mehr erlaubt – im ANMF-
    // Frame stecken Sub-Chunks, die hier nicht geparst wurden und
    // beliebige Metadaten (GPS/Text) verstecken konnten. Canvas-
    // Bilder der App sind statisch (VP8/VP8L).
    const allowed = ['VP8X', 'VP8 ', 'VP8L', 'ALPH'];
    let off = 12, width = 0, height = 0, hasMetadata = false, seenImage = false;
    // Snapshot 74 (2856): VP8X nur einmal und nur zuerst (sonst
    // ueberschrieb eine spaete Leinwand die echten Bildmasse),
    // nur ein Bild-Chunk, ALPH nur mit VP8X-Alpha-Flag (sonst
    // freier Text-Chunk), Pad-Byte muss 0 sein.
    let seenVp8x = false, seenAlph = false, vp8xFlags = 0;
    let alphLen = 0, alphCompression = -1; // 3960
    let vp8lAlpha = false; // 3559: VP8L alpha_used-Bit
    let imageType = null; // 2956: ALPH gehoert nur vor VP8
    let canvasW = 0, canvasH = 0;
    while (off < bin.length) {
      if (off + 8 > bin.length) return null; // Anhang hinter den Chunks
      const type = bin.slice(off, off + 4), len = u32le(off + 4);
      const data = off + 8;
      if (len > bin.length || data + len > bin.length) return null;
      if (!allowed.includes(type)) hasMetadata = true;
      if (len % 2 && data + len < bin.length && u8(data + len) !== 0)
        hasMetadata = true; // Pad-Byte-Versteck
      if (type === 'VP8X') {
        if (seenVp8x || off !== 12) hasMetadata = true;
        seenVp8x = true;
      }
      if (type === 'ALPH') {
        if (seenAlph || !seenVp8x || !(vp8xFlags & 0x10) || seenImage)
          hasMetadata = true; // 2956: ALPH nach dem Bild ist ein Versteck
        // Snapshot 79 (3357): ALPH braucht Kopf+Alpha-Daten;
        // Preprocessing-Bits nur 0/1 (2/3 reserviert).
        if (len < 2) hasMetadata = true;
        if (len >= 1 && ((u8(data) & 0xc0) || (u8(data) & 0x30) > 0x10 ||
            (u8(data) & 0x03) > 1))
          hasMetadata = true; // reserviert (3559: auch Kompression)
        alphLen = len; alphCompression = len >= 1 ? u8(data) & 0x03 : -1;
        seenAlph = true;
      }
      if (type === 'VP8 ' || type === 'VP8L') {
        if (seenImage) hasMetadata = true; // zweites Bild im Bild
        seenImage = true; imageType = type;
      }
      if (type === 'VP8X' && len !== 10) hasMetadata = true; // 2755 Padding
      if (type === 'VP8X' && len >= 10) {
        canvasW = u24le(data + 4) + 1; canvasH = u24le(data + 7) + 1;
        width = canvasW; height = canvasH;
        vp8xFlags = u8(data);
        if (vp8xFlags & 0x2e) hasMetadata = true; // Animation/ICC/EXIF/XMP
        if ((vp8xFlags & 0xc1) || u8(data + 1) || u8(data + 2) || u8(data + 3))
          hasMetadata = true; // reservierte Bytes sind kein Versteck
      } else if (type === 'VP8L' && len <= 5) {
        // Snapshot 79 (3357): Kurzer Bild-Chunk hinter VP8X-
        // Leinwand lieferte Maße ohne echtes Bild (Fake/Versteck).
        // Snapshot 83 (3760): Nur der 5-Byte-Kopf ohne
        // Bitstrom ist ebenfalls kein Bild.
        hasMetadata = true;
      } else if (type === 'VP8L' && len >= 5) {
        if (u8(data) !== 0x2f) return null;
        const bits = u32le(data + 1);
        vp8lAlpha = !!((bits >>> 28) & 1); // 3559
        if (bits >>> 29) hasMetadata = true; // Version fest 0 (2956)
        width = (bits & 0x3fff) + 1; height = ((bits >> 14) & 0x3fff) + 1;
      } else if (type === 'VP8 ' && len <= 10) {
        hasMetadata = true; // 3357 wie VP8L, 3760 nur Kopf
      } else if (type === 'VP8 ' && len >= 10) {
        if (u8(data) & 1) hasMetadata = true; // nur Keyframe hat Masse (2956)
        // Snapshot 78 (3257): Frame-Tag spec-echt – Version 0-3
        // und erste Partition passt in den Chunk (show_frame=0
        // wird toleriert: Browser zeigen solche Stills an).
        const frameTag = u8(data) | (u8(data + 1) << 8) | (u8(data + 2) << 16);
        // Snapshot 84 (3860): Erste Partition braucht echte
        // Bytes und darf nicht alles verzehren – dahinter muss
        // mindestens ein Token-Partitions-Byte stehen.
        if (((frameTag >> 1) & 7) > 3 ||
            (frameTag >> 5) < 1 ||
            (frameTag >> 5) >= len - 10) hasMetadata = true;
        if (u8(data + 3) !== 0x9d || u8(data + 4) !== 0x01 || u8(data + 5) !== 0x2a)
          return null;
        // Snapshot 79 (3357): Scale-Bits (oberste 2 je Maß) sind
        // bei Stillbildern 0 – sonst Versteck-Bits im Kopf.
        if ((u8(data + 7) & 0xc0) || (u8(data + 9) & 0xc0))
          hasMetadata = true;
        width = (u8(data + 6) | (u8(data + 7) << 8)) & 0x3fff;
        height = (u8(data + 8) | (u8(data + 9) << 8)) & 0x3fff;
      }
      off = data + len + (len % 2);
      if (off > bin.length) return null;
    }
    if (!seenImage) return null;
    // VP8L traegt Alpha selbst; ein ALPH daneben ist spec-widrig (2956).
    if (seenAlph && imageType !== 'VP8 ') hasMetadata = true;
    if (seenVp8x && (width !== canvasW || height !== canvasH))
      hasMetadata = true; // Leinwand != echtes Bild
    // Snapshot 81 (3559): VP8X-Alpha-Flag muss zur echten Alpha-
    // Quelle passen – Flag ohne ALPH (VP8) bzw. Widerspruch zum
    // VP8L-alpha_used-Bit ist ein freies Versteck-Bit.
    if (seenVp8x && imageType === 'VP8 ' &&
        !!(vp8xFlags & 0x10) !== seenAlph) hasMetadata = true;
    if (seenVp8x && imageType === 'VP8L' &&
        !!(vp8xFlags & 0x10) !== vp8lAlpha) hasMetadata = true;
    // Snapshot 85 (3960): ALPH unkomprimiert ist exakt Kopf +
    // Breite*Hoehe Alpha-Bytes – Zusatz-/Fehlbytes sind ein
    // Versteck bzw. kein dekodierbares Alpha.
    if (seenAlph && alphCompression === 0 && width && height &&
        alphLen !== 1 + width * height) hasMetadata = true;
    return width && height ? { width, height, hasMetadata } : null;
  }
  return null;
}
// Gibt {mime,data_base64,width,height,byte_size} oder {error} zurück.
// Exportiert für Tests (Snapshot 55), keine Route.
export function validateImage(img) {
  if (!img || typeof img !== 'object' || Array.isArray(img))
    return { error: fail(400, 'invalid_image', 'Ungültiges Bild.') };
  const mime = typeof img.mime === 'string' ? img.mime.toLowerCase() : '';
  if (!IMAGE_MIMES.includes(mime))
    return { error: fail(400, 'invalid_image_type', 'Nur JPEG-, PNG- oder WebP-Bilder sind erlaubt.') };
  const b64 = typeof img.data_base64 === 'string' ? img.data_base64 : '';
  if (!b64 || b64.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(b64))
    return { error: fail(400, 'invalid_image', 'Ungültiges Bild.') };
  let bin;
  try { bin = atob(b64); } catch (e) {
    return { error: fail(400, 'invalid_image', 'Ungültiges Bild.') };
  }
  // Snapshot 79 (3357): Nur kanonisches Base64 – gesetzte Pad-Bits
  // hinter dem letzten echten Byte sind ein Versteck-Kanal und
  // Canvas liefert immer die kanonische Form.
  if (btoa(bin) !== b64)
    return { error: fail(400, 'invalid_image', 'Ungültiges Bild.') };
  if (bin.length < 12 || bin.length > MAX_IMAGE_BYTES)
    return { error: fail(413, 'image_too_large', 'Bild zu groß. Bitte ein kleineres Bild wählen (max. 256 KB nach Komprimierung).') };
  const b = i => bin.charCodeAt(i);
  const magicOk =
    (mime === 'image/jpeg' && b(0) === 0xff && b(1) === 0xd8 && b(2) === 0xff) ||
    (mime === 'image/png' && b(0) === 0x89 && b(1) === 0x50 && b(2) === 0x4e && b(3) === 0x47 &&
      b(4) === 0x0d && b(5) === 0x0a && b(6) === 0x1a && b(7) === 0x0a) ||
    (mime === 'image/webp' && bin.slice(0, 4) === 'RIFF' && bin.slice(8, 12) === 'WEBP');
  if (!magicOk)
    return { error: fail(400, 'invalid_image_type', 'Die Datei ist kein gültiges Bild dieses Typs.') };
  // Snapshot 55: Strukturende prüfen – kein Polyglot-Anhang (HTML/
  // SVG hinter gültigem Bildkopf). PNG endet mit IEND-Chunk, JPEG
  // mit EOI (FF D9), WebP-RIFF-Größe muss zur Dateilänge passen.
  const tailOk =
    (mime === 'image/png' && bin.length >= 12 &&
      bin.slice(bin.length - 8, bin.length - 4) === 'IEND') ||
    (mime === 'image/jpeg' && (() => {
      let end = bin.length;
      while (end > 2 && [0x0a, 0x0d, 0x20].includes(b(end - 1))) end--;
      return b(end - 2) === 0xff && b(end - 1) === 0xd9;
    })()) ||
    (mime === 'image/webp' &&
      (b(4) | (b(5) << 8) | (b(6) << 16) | (b(7) << 24)) >>> 0 === bin.length - 8);
  if (!tailOk)
    return { error: fail(400, 'invalid_image_type', 'Die Datei ist kein gültiges Bild dieses Typs.') };
  const width = typeof img.width === 'number' ? img.width : NaN;
  const height = typeof img.height === 'number' ? img.height : NaN;
  if (!Number.isInteger(width) || !Number.isInteger(height) ||
      width < 1 || height < 1 || width > 4096 || height > 4096)
    return { error: fail(400, 'invalid_image', 'Ungültige Bildgröße.') };
  // Snapshot 54 (854/860): Maße aus dem echten Bildkopf lesen statt
  // Client-Angaben zu glauben (256 KB PNG kann sonst als 1x1 deklariert
  // riesig dekodieren), Pixelzahl kappen und Standort-Metadaten
  // ablehnen: EXIF (JPEG APP1/PNG eXIf/WebP EXIF) kann genaue GPS-
  // Koordinaten enthalten und darf nie an Raum-Mitglieder gehen.
  // Die App komprimiert per Canvas neu (ohne EXIF), Direkt-API-Uploads
  // mit EXIF werden ehrlich abgelehnt statt still weitergegeben.
  const real = imageDimensionsAndMetadata(mime, bin);
  if (!real)
    return { error: fail(400, 'invalid_image', 'Ungültiges Bild.') };
  if (real.hasMetadata)
    return { error: fail(400, 'image_metadata',
      'Bild enthält Metadaten. Bitte über die App hochladen.') };
  if (real.width !== width || real.height !== height ||
      real.width > 4096 || real.height > 4096 ||
      real.width * real.height > 16777216)
    return { error: fail(400, 'invalid_image',
      'Bildgröße passt nicht zum Bild oder ist zu groß. Bitte ein kleineres Bild wählen.') };
  return { image: { mime, data_base64: b64, width, height, byte_size: bin.length } };
}

// ---------- Tabellen (idempotent, wie Migration/Schema-Snippet) ----------
// Snapshot 56 (KI9): Ready/Promise pro DB (WeakMap) statt global -
// eine zweite DB im selben Isolate ueberspraenge sonst das DDL.
// 98/5241 URSACHE Chatraeume-Fehler (Hats-Screenshot 2027-01-01
// 02:02, "Alle (0)" + "Gerade nicht moeglich"): ensure lief bei
// jedem kalten Isolate mit ~200 einzelnen D1-Calls (38 DDL +
// 108x PRAGMA addColumn + Dedupe/Indizes + ~20 Proben), der
// Router-Compat davor mit weiteren ~109 = 309 sequenzielle
// DB-Calls fuer EINE Raumliste. Das sprengt D1-/Subrequest-
// Budgets bzw. laeuft in Timeouts, der Fang meldete pauschal
// 503, obwohl DB/Raum/Login gesund waren. Fix an der Wurzel:
// gesunde DB = EINE Probe-Query (sqlite_master + pragma in
// einem Statement), Heilung nur bei wirklich fehlenden
// Tabellen/Spalten/Indizes und dann gebatcht (batch = 1 Call)
// statt hunderter Einzel-Calls. Kern fehlt nach Heilung =
// ehrlich 503 wie bisher, nie Fake-Erfolg.
const tablesByDb = new WeakMap();
const chatroomHealByDb = new WeakMap(); // 99: je DB, nicht global
const CHATROOM_TABLES = ['chat_rooms', 'chat_room_members',
  'chat_room_bans', 'chat_room_messages', 'chat_room_reports',
  'chat_room_invites', 'chat_room_join_requests',
  'chat_room_message_images', 'blocks', 'dating_voice_messages',
  'chatroom_voice_messages', 'follows', 'friend_voice_messages',
  'friend_text_messages', 'messages',
  'voice_reports', 'voice_report_audit', 'rate_limits', 'sessions'];
// Kern-Spalten (wie die alte Kern-Probe 97/5180): fehlen sie auch
// nach Heilung, ist die DB ehrlich nicht nutzbar (503).
const CHATROOM_CORE_COLUMNS = {
  users: ['id', 'username', 'display_name', 'avatar_url',
    'email_verified_at', 'birthdate', 'role', 'is_admin',
    'is_main_admin', 'deactivated_at', 'suspended_until',
    'admin_mode', 'is_banned', 'city'],
  sessions: ['user_id', 'token_hash', 'expires_at'],
  chat_rooms: ['id', 'creator_id', 'name', 'description',
    'max_members', 'visibility', 'last_message_at', 'created_at',
    'updated_at', 'client_room_id'],
  chat_room_members: ['room_id', 'user_id', 'role',
    'last_read_message_id', 'last_read_voice_id', 'joined_at'],
  chat_room_bans: ['room_id', 'user_id', 'banned_by', 'reason',
    'created_at'],
  chat_room_messages: ['id', 'room_id', 'sender_id', 'body',
    'client_msg_id', 'deleted_at', 'deleted_by', 'created_at'],
  chat_room_reports: ['id', 'reporter_id', 'room_id',
    'reported_user_id', 'message_id', 'reason', 'details',
    'status', 'created_at', 'resolved_at', 'resolved_by',
    'central_report_id'],
  chat_room_invites: ['room_id', 'user_id', 'invited_by', 'created_at'],
  chat_room_join_requests: ['room_id', 'user_id', 'created_at'],
  chat_room_message_images: ['message_id', 'mime', 'data_base64',
    'width', 'height', 'byte_size', 'created_at'],
  blocks: ['blocker_id', 'blocked_id', 'created_at'],
  follows: ['follower_id', 'following_id', 'created_at'],
  rate_limits: ['bucket', 'window_start', 'count'],
  dating_voice_messages: ['id', 'match_id', 'sender_id',
    'receiver_id', 'mime', 'data_base64', 'byte_size',
    'duration_ms', 'client_msg_id', 'audio_hash', 'read_at',
    'deleted_at', 'created_at'],
  chatroom_voice_messages: ['id', 'room_id', 'sender_id', 'mime',
    'data_base64', 'byte_size', 'duration_ms', 'client_msg_id',
    'audio_hash', 'deleted_at', 'deleted_by', 'created_at'],
  friend_voice_messages: ['id', 'sender_id', 'receiver_id', 'mime',
    'data_base64', 'byte_size', 'duration_ms', 'client_msg_id',
    'audio_hash', 'read_at', 'deleted_at', 'created_at'],
  friend_text_messages: ['id', 'sender_id', 'receiver_id', 'body',
    'client_msg_id', 'read_at', 'deleted_at', 'created_at'],
  messages: ['id', 'match_id', 'sender_id', 'receiver_id', 'body',
    'client_msg_id', 'read_at', 'created_at'],
  voice_reports: ['id', 'reporter_id', 'reported_user_id',
    'context', 'voice_id', 'room_id', 'match_id', 'reason',
    'details', 'status', 'central_report_id', 'created_at',
    'resolved_at', 'resolved_by'],
  voice_report_audit: ['id', 'report_id', 'actor_id', 'action',
    'old_status', 'new_status', 'created_at'],
};
// Unique-Indizes, auf die ON CONFLICT/Idempotenz baut (best effort:
// Alt-Duplikate koennen einen Index verhindern, dann Cooldown
// statt Heilungs-Sturm bei jedem Request).
const CHATROOM_UNIQUE_INDEXES = ['idx_chat_room_msg_client',
  'idx_dating_voice_client', 'idx_chatroom_voice_client',
  'idx_friend_voice_client', 'idx_friend_text_client',
  'idx_msg_client', 'idx_voice_reports_open_dedupe',
  'idx_chat_room_reports_open_dedupe', 'idx_chat_rooms_client',
  'idx_chat_rooms_allgemein', 'idx97_members_unique',
  'idx97_rate_unique', 'idx97_invites_unique', 'idx97_bans_unique',
  'idx97_blocks_unique', 'idx97_follows_unique',
  'idx97_joinreq_unique', 'idx97_images_unique'];
const CHATROOM_PROBE_TABLES = [...CHATROOM_TABLES, 'users', 'profiles'];
// 103: kein pragma_table_info (D1-Ablehnung = Ensure-503 wie
// Router-Compat) - Spalten aus dem CREATE-SQL in
// sqlite_master parsen (ALTER ADD COLUMN aktualisiert es).
function chatroomStripComments(sql){
  // 103: Kommentare im CREATE-SQL (schema.sql) mit Klammern/
  // Kommas zerreissen sonst den Parser (birthdate/role galten
  // als fehlend -> Duplicate-Alter-Sturm). Quote-sicher.
  let out='',q=false;
  for(let i=0;i<sql.length;i++){
    const ch=sql[i],nx=sql[i+1]||'';
    if(q){out+=ch;if(ch==="'"){if(nx==="'"){out+=nx;i++;}else q=false;}continue;}
    if(ch==="'"){q=true;out+=ch;continue;}
    if(ch==='-'&&nx==='-'){while(i<sql.length&&sql[i]!=='\n')i++;out+='\n';continue;}
    if(ch==='/'&&nx==='*'){i+=2;while(i<sql.length&&!(sql[i]==='*'&&sql[i+1]==='/'))i++;i++;continue;}
    out+=ch;}
  return out;}
function chatroomColumnsFromSql(sql) {
  const cols = new Set(); const body = chatroomStripComments(String(sql || ''));
  const start = body.indexOf('('); if (start < 0) return cols;
  let depth = 0, end = -1;
  for (let i = start; i < body.length; i++) {
    if (body[i] === '(') depth++;
    else if (body[i] === ')' && --depth === 0) { end = i; break; }
  }
  if (end < 0) return cols;
  let cur = '', d = 0; const parts = [];
  for (const ch of body.slice(start + 1, end)) {
    if (ch === '(') d++; else if (ch === ')') d--;
    if (ch === ',' && d === 0) { parts.push(cur); cur = ''; }
    else cur += ch;
  }
  if (cur.trim()) parts.push(cur);
  for (const part of parts) {
    const m = part.trim().match(
      /^(?:"([^"]+)"|`([^`]+)`|\[([^\]]+)\]|([A-Za-z_][A-Za-z0-9_]*))/);
    if (!m) continue;
    const name = (m[1] || m[2] || m[3] || m[4] || '').toLowerCase();
    if (['constraint', 'primary', 'foreign', 'unique', 'check', 'key']
        .includes(name)) continue;
    if (name) cols.add(name);
  }
  return cols;
}
async function chatroomSchemaState(env) {
  const names = [...CHATROOM_PROBE_TABLES, ...CHATROOM_UNIQUE_INDEXES];
  const { results } = await env.DB.prepare(
    `SELECT name,type,sql FROM sqlite_master
      WHERE type IN ('table','index') AND name IN (${
        names.map(n => `'${n}'`).join(',')})`).all();
  const have = new Set();
  for (const r of results || []) {
    have.add('t:' + r.name);
    if (r.type === 'table')
      for (const c of chatroomColumnsFromSql(r.sql))
        have.add(`c:${r.name}.${c}`);
  }
  const coreMissing = [];
  for (const t of CHATROOM_TABLES)
    if (!have.has('t:' + t)) coreMissing.push('t:' + t);
  for (const [t, cols] of Object.entries(CHATROOM_CORE_COLUMNS))
    for (const c of cols)
      if (!have.has(`c:${t}.${c}`)) coreMissing.push(`c:${t}.${c}`);
  const desiredMissing = CHATROOM_ADD_COLUMNS
    .filter(([t, n]) => have.has('t:' + t) && !have.has(`c:${t}.${n}`))
    .map(([t, n]) => `c:${t}.${n}`);
  const indexMissing = CHATROOM_UNIQUE_INDEXES
    .filter(n => !have.has('t:' + n));
  return { have, coreMissing, desiredMissing, indexMissing };
}
// Batch = 1 D1-Call/ein Roundtrip. D1-Batch ist transaktional:
// scheitert ein Statement (Alt-Duplikat am Unique-Index), ehrlich
// je Statement tolerant wie bisher (93/4777), nie alles verlieren.
async function runDdlBatch(env, sqls) {
  if (!sqls.length) return;
  try {
    await env.DB.batch(sqls.map(sql => env.DB.prepare(sql)));
  } catch (e) {
    console.error('chat-rooms ddl batch', e && e.message);
    for (const sql of sqls) {
      try { await env.DB.prepare(sql).run(); }
      catch (e2) { console.error('chat-rooms ddl', e2 && e2.message); }
    }
  }
}
async function ensureChatRoomTables(env) {
  const st = tablesByDb.get(env.DB);
  if (st?.ready) return;
  if (st?.promise) return st.promise;
  const promise = ensureChatRoomTablesOnce(env)
    .then(ready => { // 101/5578: Cooldown-Heilung offen != ready
      if (ready === false) tablesByDb.delete(env.DB);
      else tablesByDb.set(env.DB, { ready: true }); })
    .catch(e => { tablesByDb.delete(env.DB); throw e; });
  tablesByDb.set(env.DB, { promise });
  return promise;
}
async function ensureChatRoomTablesOnce(env) {
  const state = await chatroomSchemaState(env);
  const needsHeal = state.coreMissing.length ||
    state.desiredMissing.length || state.indexMissing.length;
  if (!needsHeal) return; // gesund: genau 1 DB-Call
  // Kern ok, nur Indizes/Wunsch-Spalten fehlen (z. B. Index wegen
  // Alt-Duplikaten unmoeglich): Heilung hoechstens alle 10 Min.
  // je Isolate versuchen statt bei jedem Request zu stuermen.
  const heal = chatroomHealByDb.get(env.DB) || {};
  if (!state.coreMissing.length &&
      Date.now() - (heal.lastAt || 0) < 10 * 60 * 1000) return false; // 101: Probe statt Sturm, Heilung spaeter erneut
  // 100/5477: Unheilbarer Kern (Heilung lief, Kern fehlt
  // weiter) nicht je Request erneut mit Batches stuermen -
  // 60s ehrlich 503 nach nur der einen Probe, dann neuer
  // Heilungsversuch (externe Reparatur wirkt danach).
  if (state.coreMissing.length && heal.lastAt &&
      Date.now() - heal.lastAt < 60 * 1000)
    throw new Error('chat-rooms core schema missing: ' +
      state.coreMissing.slice(0, 5).join(','));
  if (heal.promise) return heal.promise;
  heal.promise = healChatRoomTables(env, state)
    .finally(() => { heal.promise = null; });
  chatroomHealByDb.set(env.DB, heal);
  return heal.promise;
}
async function healChatRoomTables(env, state) {
  const heal = chatroomHealByDb.get(env.DB) || {};
  heal.lastAt = Date.now(); chatroomHealByDb.set(env.DB, heal);
  // Tabellen/Indizes anlegen (idempotent), ein Batch.
  await runDdlBatch(env, CHATROOM_DDL);
  // Nur wirklich fehlende Spalten nachziehen (aus der Probe),
  // ein Batch; profiles nur, wenn die Tabelle existiert.
  const afterDdl = await chatroomSchemaState(env);
  const alters = CHATROOM_ADD_COLUMNS
    .filter(([t, n]) => afterDdl.have.has('t:' + t) &&
      !afterDdl.have.has(`c:${t}.${n}`))
    .map(([t, n, d]) => `ALTER TABLE ${t} ADD COLUMN ${n} ${d}`);
  await runDdlBatch(env, alters);
  // 96/5080 + 97/5180: Unique-Indizes nach Spalten-Nachzug,
  // Dedupe nur, wenn die idx97-Indizes wirklich fehlen.
  // 129/8366-8367: Doppel-Allgemein aus Altbestand/Race liess
  // den Unique-Index unten scheitern (Heilung = 503 fuer alle).
  // Aeltesten oeffentlichen Allgemein behalten, Duplikate mit
  // Kindern loeschen; Creator-Rolle nur noch creator_id
  // (Allgemein-Uebergabe liess 2 creator-Mitglieder stehen).
  // 133: Alle Kinder der Doppel-Allgemein-Raeume loeschen -
  // Banns/Einladungen/Anfragen/Reports/Bilder fehlten und
  // blockierten per FK das Loeschen + den Unique-Index unten
  // (Doppelraum blieb, Heilung meldete fuer immer offen).
  // Voice-Reports bleiben als Beweis (room_id=NULL wie Schema).
  await runDdlBatch(env, [
    `DELETE FROM chat_room_message_images WHERE message_id IN
       (SELECT id FROM chat_room_messages WHERE room_id IN (SELECT id FROM chat_rooms WHERE name='Allgemein'
                    AND visibility='public'
                    AND id<>(SELECT MIN(id) FROM chat_rooms
                              WHERE name='Allgemein'
                                AND visibility='public')))`,
    `DELETE FROM chat_room_reports WHERE room_id IN (SELECT id FROM chat_rooms WHERE name='Allgemein'
                    AND visibility='public'
                    AND id<>(SELECT MIN(id) FROM chat_rooms
                              WHERE name='Allgemein'
                                AND visibility='public'))`,
    `DELETE FROM chat_room_bans WHERE room_id IN (SELECT id FROM chat_rooms WHERE name='Allgemein'
                    AND visibility='public'
                    AND id<>(SELECT MIN(id) FROM chat_rooms
                              WHERE name='Allgemein'
                                AND visibility='public'))`,
    `DELETE FROM chat_room_invites WHERE room_id IN (SELECT id FROM chat_rooms WHERE name='Allgemein'
                    AND visibility='public'
                    AND id<>(SELECT MIN(id) FROM chat_rooms
                              WHERE name='Allgemein'
                                AND visibility='public'))`,
    `DELETE FROM chat_room_join_requests WHERE room_id IN (SELECT id FROM chat_rooms WHERE name='Allgemein'
                    AND visibility='public'
                    AND id<>(SELECT MIN(id) FROM chat_rooms
                              WHERE name='Allgemein'
                                AND visibility='public'))`,
    `UPDATE voice_reports SET room_id=NULL WHERE room_id IN (SELECT id FROM chat_rooms WHERE name='Allgemein'
                    AND visibility='public'
                    AND id<>(SELECT MIN(id) FROM chat_rooms
                              WHERE name='Allgemein'
                                AND visibility='public'))`,
    `DELETE FROM chat_room_messages WHERE room_id IN (SELECT id FROM chat_rooms WHERE name='Allgemein'
                    AND visibility='public'
                    AND id<>(SELECT MIN(id) FROM chat_rooms
                              WHERE name='Allgemein'
                                AND visibility='public'))`,
    `DELETE FROM chatroom_voice_messages WHERE room_id IN (SELECT id FROM chat_rooms WHERE name='Allgemein'
                    AND visibility='public'
                    AND id<>(SELECT MIN(id) FROM chat_rooms
                              WHERE name='Allgemein'
                                AND visibility='public'))`,
    `DELETE FROM chat_room_members WHERE room_id IN (SELECT id FROM chat_rooms WHERE name='Allgemein'
                    AND visibility='public'
                    AND id<>(SELECT MIN(id) FROM chat_rooms
                              WHERE name='Allgemein'
                                AND visibility='public'))`,
    `DELETE FROM chat_rooms WHERE id IN (SELECT id FROM chat_rooms WHERE name='Allgemein'
                    AND visibility='public'
                    AND id<>(SELECT MIN(id) FROM chat_rooms
                              WHERE name='Allgemein'
                                AND visibility='public'))`,
    // 133: Genau 1 Ersteller-Mitglied je Raum: falsche creator-
    // Rollen demotieren, echten Ersteller promovieren (Alt-Rolle
    // member/moderator/pending) und fehlende Mitgliedschaft
    // eintragen (nur wenn der Ersteller noch existiert).
    `UPDATE chat_room_members SET role='member'
      WHERE role='creator' AND EXISTS(
        SELECT 1 FROM chat_rooms r WHERE r.id=chat_room_members.room_id
          AND r.creator_id<>chat_room_members.user_id)`,
    `UPDATE chat_room_members SET role='creator'
      WHERE role<>'creator' AND EXISTS(
        SELECT 1 FROM chat_rooms r WHERE r.id=chat_room_members.room_id
          AND r.creator_id=chat_room_members.user_id)`,
    `INSERT INTO chat_room_members (room_id,user_id,role)
       SELECT r.id,r.creator_id,'creator' FROM chat_rooms r
         JOIN users u ON u.id=r.creator_id
        WHERE NOT EXISTS(SELECT 1 FROM chat_room_members m
                         WHERE m.room_id=r.id
                           AND m.user_id=r.creator_id)`,
  ]).catch(()=>{});
  await runDdlBatch(env, [
    `CREATE UNIQUE INDEX IF NOT EXISTS idx_dating_voice_client
       ON dating_voice_messages(sender_id,client_msg_id)
       WHERE client_msg_id IS NOT NULL`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx_chatroom_voice_client
       ON chatroom_voice_messages(room_id,sender_id,client_msg_id)
       WHERE client_msg_id IS NOT NULL`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx_friend_voice_client
       ON friend_voice_messages(sender_id,client_msg_id)
       WHERE client_msg_id IS NOT NULL`,
    // 126 TEXT: Einzel-Text (gegenseitige Freunde wie Voice).
    `CREATE TABLE IF NOT EXISTS friend_text_messages (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 1000),
       client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
       read_at TEXT, deleted_at TEXT, edited_at TEXT,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       CHECK(sender_id<>receiver_id))`,
    `CREATE INDEX IF NOT EXISTS idx_friend_text_pair
       ON friend_text_messages(sender_id,receiver_id,id)`,
    `CREATE INDEX IF NOT EXISTS idx_friend_text_inbox
       ON friend_text_messages(receiver_id,read_at,id)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx_friend_text_client
       ON friend_text_messages(sender_id,client_msg_id)
       WHERE client_msg_id IS NOT NULL`,
    // 126 TEXT: Match-Text Bestandstabelle sicherstellen.
    `CREATE TABLE IF NOT EXISTS messages (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       match_id INTEGER NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
       sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 1000),
       client_msg_id TEXT,
       bubble_design TEXT, read_at TEXT, edited_at TEXT,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE INDEX IF NOT EXISTS idx_messages_match ON messages(match_id,id)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx_msg_client
       ON messages(sender_id,client_msg_id) WHERE client_msg_id IS NOT NULL`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx_voice_reports_open_dedupe
       ON voice_reports(reporter_id,context,voice_id)
       WHERE status IN ('open','reviewing')`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx_chat_rooms_client
       ON chat_rooms(creator_id,client_room_id)
       WHERE client_room_id IS NOT NULL`,
    // 98/5243: 'Allgemein' (oeffentlich) hoechstens einmal -
    // Selbstheilung/Race erzeugt keine Doppel-Raeume.
    `CREATE UNIQUE INDEX IF NOT EXISTS idx_chat_rooms_allgemein
       ON chat_rooms(name)
       WHERE name='Allgemein' AND visibility='public'`,
  ]);
  if (afterDdl.indexMissing.some(n => n.startsWith('idx97_')))
    await runDdlBatch(env, CHATROOM_DEDUPE_INDEX_DDL);
  // Kern wirklich proben: fehlt er nach Heilung, ehrlich werfen
  // (Handler-Fang = 503) statt je Route 500/Fake-Erfolg.
  const finalState = await chatroomSchemaState(env);
  if (finalState.coreMissing.length)
    throw new Error('chat-rooms core schema missing: ' +
      finalState.coreMissing.slice(0, 5).join(','));
  // 101: Index/Wunsch-Spalte trotz Heilung offen - nicht ready,
  // sonst ON CONFLICT ohne Unique-Index fuer immer 503 im Isolate.
  if (finalState.desiredMissing.length || finalState.indexMissing.length)
    return false;
}
const CHATROOM_DDL = [
    `CREATE TABLE IF NOT EXISTS chat_rooms (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       creator_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       name TEXT NOT NULL CHECK(length(trim(name)) BETWEEN 3 AND 60),
       description TEXT NOT NULL DEFAULT '' CHECK(length(description)<=200),
       max_members INTEGER NOT NULL DEFAULT 200 CHECK(max_members BETWEEN 2 AND 200),
       visibility TEXT NOT NULL DEFAULT 'public' CHECK(visibility IN ('public','private')),
       last_message_at TEXT,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE INDEX IF NOT EXISTS idx_chat_rooms_last_message ON chat_rooms(last_message_at DESC,id DESC)`,
    `CREATE INDEX IF NOT EXISTS idx_chat_rooms_creator ON chat_rooms(creator_id,id DESC)`,
    `CREATE TABLE IF NOT EXISTS chat_room_members (
       room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
       user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       role TEXT NOT NULL DEFAULT 'member' CHECK(role IN ('creator','moderator','member')),
       last_read_message_id INTEGER NOT NULL DEFAULT 0,
       last_read_voice_id INTEGER NOT NULL DEFAULT 0,
       joined_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       PRIMARY KEY(room_id,user_id))`,
    `CREATE INDEX IF NOT EXISTS idx_chat_room_members_user ON chat_room_members(user_id,room_id)`,
    `CREATE TABLE IF NOT EXISTS chat_room_bans (
       room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
       user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       banned_by INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       reason TEXT CHECK(reason IS NULL OR length(reason)<=200),
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       PRIMARY KEY(room_id,user_id))`,
    `CREATE TABLE IF NOT EXISTS chat_room_messages (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
       sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       body TEXT NOT NULL CHECK((deleted_at IS NULL AND length(body) BETWEEN 1 AND 500)
         OR (deleted_at IS NOT NULL AND length(body)<=500)),
       client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
       deleted_at TEXT,
       deleted_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE INDEX IF NOT EXISTS idx_chat_room_messages_room ON chat_room_messages(room_id,id)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx_chat_room_msg_client
       ON chat_room_messages(room_id,sender_id,client_msg_id) WHERE client_msg_id IS NOT NULL`,
    // Eigene Meldetabelle statt reports.context zu erweitern: reports hat
    // CHECK(context IN ('dating','chat','profile')), ein Umbau der
    // Bestandstabelle wäre nötig. Hier mit Raum-/Nachrichten-Bezug.
    `CREATE TABLE IF NOT EXISTS chat_room_reports (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
       reported_user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
       message_id INTEGER REFERENCES chat_room_messages(id) ON DELETE SET NULL,
       reason TEXT NOT NULL CHECK(reason IN ('spam','harassment','fake_profile','underage_suspected','sexual_content','scam','other')),
       details TEXT CHECK(details IS NULL OR length(details)<=500),
       status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','reviewing','actioned','dismissed')),
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       resolved_at TEXT,
       resolved_by INTEGER REFERENCES users(id) ON DELETE SET NULL)`,
    `CREATE INDEX IF NOT EXISTS idx_chat_room_reports_status ON chat_room_reports(status,created_at)`,
    `CREATE INDEX IF NOT EXISTS idx_chat_room_reports_room ON chat_room_reports(room_id,id DESC)`,
    // Dedupe: pro Melder/Raum/Ziel/Nachricht nur eine offene Meldung.
    `CREATE UNIQUE INDEX IF NOT EXISTS idx_chat_room_reports_open_dedupe
       ON chat_room_reports(reporter_id,room_id,COALESCE(reported_user_id,0),COALESCE(message_id,0))
       WHERE status IN ('open','reviewing')`,
    // Snapshot 28: Einladungen + Beitrittsanfragen für private Räume.
    `CREATE TABLE IF NOT EXISTS chat_room_invites (
       room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
       user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       invited_by INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       PRIMARY KEY(room_id,user_id))`,
    `CREATE INDEX IF NOT EXISTS idx_chat_room_invites_user ON chat_room_invites(user_id,created_at DESC)`,
    `CREATE TABLE IF NOT EXISTS chat_room_join_requests (
       room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
       user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       PRIMARY KEY(room_id,user_id))`,
    `CREATE INDEX IF NOT EXISTS idx_chat_room_join_requests_room ON chat_room_join_requests(room_id,created_at)`,
    // Snapshot 28: Bilddaten echt in der DB (Base64, max. 256 KB roh).
    // Getrennt von der Nachricht, damit Polling keine Bilddaten lädt.
    `CREATE TABLE IF NOT EXISTS chat_room_message_images (
       message_id INTEGER PRIMARY KEY REFERENCES chat_room_messages(id) ON DELETE CASCADE,
       mime TEXT NOT NULL CHECK(mime IN ('image/jpeg','image/png','image/webp')),
       data_base64 TEXT NOT NULL CHECK(length(data_base64) BETWEEN 16 AND 349528),
       width INTEGER NOT NULL CHECK(width BETWEEN 1 AND 4096),
       height INTEGER NOT NULL CHECK(height BETWEEN 1 AND 4096),
       byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 12 AND 262144),
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    // Bestehende Tabellen nur sicherstellen (Definitionen wie schema.sql).
    `CREATE TABLE IF NOT EXISTS blocks (
       blocker_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       blocked_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       PRIMARY KEY(blocker_id,blocked_id), CHECK(blocker_id<>blocked_id))`,
    // Dating-Sprachnachrichten (nur Match-Chat, kein Text).
    `CREATE TABLE IF NOT EXISTS dating_voice_messages (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       match_id INTEGER NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
       sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
       data_base64 TEXT NOT NULL DEFAULT '',
       byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
       duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
       client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
       audio_hash TEXT,
       read_at TEXT, deleted_at TEXT,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE INDEX IF NOT EXISTS idx_dating_voice_match
       ON dating_voice_messages(match_id,id)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx_dating_voice_client
       ON dating_voice_messages(sender_id,client_msg_id)
       WHERE client_msg_id IS NOT NULL`,
    // Snapshot 89 (4371): Chatraum-Sprachnachrichten (nur Voice,
    // Text bleibt voice_only). Idempotent wie alle Tabellen hier.
    `CREATE TABLE IF NOT EXISTS chatroom_voice_messages (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       room_id INTEGER NOT NULL REFERENCES chat_rooms(id) ON DELETE CASCADE,
       sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
       data_base64 TEXT NOT NULL DEFAULT '',
       byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
       duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
       client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
       audio_hash TEXT,
       deleted_at TEXT,
       deleted_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE INDEX IF NOT EXISTS idx_chatroom_voice_room
       ON chatroom_voice_messages(room_id,id)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx_chatroom_voice_client
       ON chatroom_voice_messages(room_id,sender_id,client_msg_id)
       WHERE client_msg_id IS NOT NULL`,
    // Snapshot 91 (4561): Freunde = Follow beidseitig (wie
    // legacy GET /friends mutual). Tabelle idempotent wie
    // schema.sql, damit das Gate auch auf Alt-DBs echt prueft
    // statt 503/Fake-Erfolg.
    `CREATE TABLE IF NOT EXISTS follows (
       follower_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       following_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       PRIMARY KEY(follower_id,following_id),
       CHECK(follower_id<>following_id))`,
    `CREATE INDEX IF NOT EXISTS idx_follows_following
       ON follows(following_id)`,
    // Snapshot 91 (4561): Freunde-Sprachnachrichten (nur Voice).
    `CREATE TABLE IF NOT EXISTS friend_voice_messages (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       receiver_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),
       data_base64 TEXT NOT NULL DEFAULT '',
       byte_size INTEGER NOT NULL CHECK(byte_size BETWEEN 0 AND 1000000),
       duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),
       client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),
       audio_hash TEXT,
       read_at TEXT, deleted_at TEXT,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       CHECK(sender_id<>receiver_id))`,
    `CREATE INDEX IF NOT EXISTS idx_friend_voice_pair
       ON friend_voice_messages(sender_id,receiver_id,id)`,
    `CREATE INDEX IF NOT EXISTS idx_friend_voice_inbox
       ON friend_voice_messages(receiver_id,read_at,id)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx_friend_voice_client
       ON friend_voice_messages(sender_id,client_msg_id)
       WHERE client_msg_id IS NOT NULL`,
    // Snapshot 92 (4671): Voice-Meldungen aller Kontexte + Audit.
    `CREATE TABLE IF NOT EXISTS voice_reports (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       reported_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       context TEXT NOT NULL CHECK(context IN ('room','dating','friend')),
       voice_id INTEGER NOT NULL,
       room_id INTEGER REFERENCES chat_rooms(id) ON DELETE SET NULL,
       match_id INTEGER,
       reason TEXT NOT NULL CHECK(reason IN ('spam','harassment','fake_profile','underage_suspected','sexual_content','scam','other')),
       details TEXT CHECK(details IS NULL OR length(details)<=500),
       status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','reviewing','actioned','dismissed')),
       central_report_id INTEGER,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
       resolved_at TEXT,
       resolved_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
       CHECK(reporter_id<>reported_user_id))`,
    `CREATE INDEX IF NOT EXISTS idx_voice_reports_status
       ON voice_reports(status,created_at,id)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx_voice_reports_open_dedupe
       ON voice_reports(reporter_id,context,voice_id)
       WHERE status IN ('open','reviewing')`,
    `CREATE TABLE IF NOT EXISTS voice_report_audit (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       report_id INTEGER NOT NULL REFERENCES voice_reports(id) ON DELETE CASCADE,
       actor_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       action TEXT NOT NULL CHECK(action IN ('created','dismiss','reviewing','actioned','audio_access','blocked_sender')),
       old_status TEXT, new_status TEXT,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
    `CREATE INDEX IF NOT EXISTS idx_voice_report_audit_report
       ON voice_report_audit(report_id,id)`,
    `CREATE TABLE IF NOT EXISTS rate_limits (
       bucket TEXT NOT NULL, window_start INTEGER NOT NULL,
       count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(bucket,window_start))`,
    `CREATE TABLE IF NOT EXISTS sessions (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
       token_hash TEXT NOT NULL UNIQUE, expires_at TEXT NOT NULL,
       created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`,
  ];
const CHATROOM_ADD_COLUMNS = [
    ['dating_voice_messages', 'audio_hash', 'TEXT'],
    ['friend_voice_messages', 'audio_hash', 'TEXT'],
    ['voice_reports', 'central_report_id', 'INTEGER'],
    ['voice_reports', 'resolved_at', 'TEXT'],
    ['voice_reports', 'resolved_by', 'INTEGER'],
    ['chat_room_reports', 'resolved_at', 'TEXT'],
    ['chat_room_reports', 'resolved_by', 'INTEGER'],
    // 96/5080: Alt-Voice-Tabellen ohne diese Spalten endeten als
    // 500/503 statt zu laufen (read_at/client_msg_id/byte_size).
    ['dating_voice_messages', 'read_at', 'TEXT'],
    ['dating_voice_messages', 'client_msg_id', 'TEXT'],
    ['dating_voice_messages', 'byte_size', 'INTEGER NOT NULL DEFAULT 0'],
    ['dating_voice_messages', 'created_at', 'TEXT'],
    ['dating_voice_messages', 'match_id', 'INTEGER'],
    ['friend_voice_messages', 'read_at', 'TEXT'],
    ['friend_voice_messages', 'client_msg_id', 'TEXT'],
    ['friend_voice_messages', 'byte_size', 'INTEGER NOT NULL DEFAULT 0'],
    ['friend_voice_messages', 'created_at', 'TEXT'],
    ['chatroom_voice_messages', 'client_msg_id', 'TEXT'],
    ['chatroom_voice_messages', 'byte_size', 'INTEGER NOT NULL DEFAULT 0'],
    ['chatroom_voice_messages', 'created_at', 'TEXT'],
    ['chatroom_voice_messages', 'room_id', 'INTEGER'],
    ['voice_reports', 'reason', 'TEXT'],
    ['voice_reports', 'details', 'TEXT'],
    ['voice_reports', 'room_id', 'INTEGER'],
    ['voice_reports', 'match_id', 'INTEGER'],
    ['voice_reports', 'status', "TEXT NOT NULL DEFAULT 'open'"],
    ['voice_reports', 'created_at', 'TEXT'],
    ['chat_room_reports', 'details', 'TEXT'],
    ['chat_room_reports', 'status', "TEXT NOT NULL DEFAULT 'open'"],
    ['chat_room_reports', 'created_at', 'TEXT'],
    // 97/5180: Alt-Schema warf 500 (description/last_read/
    // blocked_at/invited_at/...) statt zu heilen/503.
    ['users', 'display_name', 'TEXT'], ['users', 'avatar_url', 'TEXT'],
    ['users', 'email_verified_at', 'TEXT'],
    ['users', 'birthdate', 'TEXT'], ['users', 'role', 'TEXT'],
    ['users', 'is_admin', 'INTEGER NOT NULL DEFAULT 0'],
    ['users', 'is_main_admin', 'INTEGER NOT NULL DEFAULT 0'],
    ['users', 'deactivated_at', 'TEXT'],
    ['users', 'is_banned', 'INTEGER NOT NULL DEFAULT 0'],
    ['users', 'city', 'TEXT'],
    ['users', 'is_test_bot', 'INTEGER NOT NULL DEFAULT 0'], // 104
    ['profiles', 'account_visibility', 'TEXT'],
    ['profiles', 'show_city', 'INTEGER NOT NULL DEFAULT 0'],
    ['profiles', 'show_distance', 'INTEGER NOT NULL DEFAULT 0'],
    ['profiles', 'dating_profile_created_at', 'TEXT'],
    ['profiles', 'dating_visible', 'INTEGER NOT NULL DEFAULT 0'],
    ['profiles', 'dating_suspended', 'INTEGER NOT NULL DEFAULT 0'],
    ['profiles', 'coarse_lat', 'REAL'], ['profiles', 'coarse_lon', 'REAL'],
    ['profiles', 'location_updated_at', 'TEXT'],
    ['sessions', 'user_id', 'INTEGER'],
    ['sessions', 'token_hash', 'TEXT'], ['sessions', 'expires_at', 'TEXT'],
    ['sessions', 'created_at', 'TEXT'],
    ['chat_rooms', 'description', "TEXT NOT NULL DEFAULT ''"],
    ['chat_rooms', 'max_members', 'INTEGER NOT NULL DEFAULT 200'],
    ['chat_rooms', 'last_message_at', 'TEXT'],
    ['chat_rooms', 'created_at', 'TEXT'],
    ['chat_rooms', 'updated_at', 'TEXT'],
    ['chat_room_members', 'last_read_message_id',
      'INTEGER NOT NULL DEFAULT 0'],
    ['chat_room_members', 'last_read_voice_id',
      'INTEGER NOT NULL DEFAULT 0'], // 114/6861 WhatsApp-Ungelesen
    ['chat_room_members', 'joined_at', 'TEXT'],
    ['chat_room_bans', 'banned_by', 'INTEGER'],
    ['chat_room_bans', 'reason', 'TEXT'],
    ['chat_room_bans', 'created_at', 'TEXT'],
    ['chat_room_messages', 'body', "TEXT NOT NULL DEFAULT ''"],
    ['chat_room_messages', 'client_msg_id', 'TEXT'],
    ['chat_room_messages', 'deleted_at', 'TEXT'],
    ['chat_room_messages', 'deleted_by', 'INTEGER'],
    ['chat_room_messages', 'created_at', 'TEXT'],
    ['chat_room_reports', 'reported_user_id', 'INTEGER'],
    ['chat_room_reports', 'message_id', 'INTEGER'],
    ['chat_room_reports', 'reason', 'TEXT'],
    ['chat_room_invites', 'invited_by', 'INTEGER'],
    ['chat_room_invites', 'created_at', 'TEXT'],
    ['chat_room_join_requests', 'created_at', 'TEXT'],
    ['chat_room_message_images', 'mime', 'TEXT'],
    ['chat_room_message_images', 'data_base64', "TEXT NOT NULL DEFAULT ''"],
    ['chat_room_message_images', 'width', 'INTEGER NOT NULL DEFAULT 0'],
    ['chat_room_message_images', 'height', 'INTEGER NOT NULL DEFAULT 0'],
    ['chat_room_message_images', 'byte_size', 'INTEGER NOT NULL DEFAULT 0'],
    ['chat_room_message_images', 'created_at', 'TEXT'],
    ['blocks', 'created_at', 'TEXT'],
    ['follows', 'created_at', 'TEXT'],
    ['dating_voice_messages', 'receiver_id', 'INTEGER'],
    ['dating_voice_messages', 'mime', 'TEXT'],
    ['dating_voice_messages', 'data_base64', "TEXT NOT NULL DEFAULT ''"],
    ['dating_voice_messages', 'duration_ms', 'INTEGER NOT NULL DEFAULT 0'],
    ['dating_voice_messages', 'deleted_at', 'TEXT'],
    ['friend_voice_messages', 'receiver_id', 'INTEGER'],
    ['friend_voice_messages', 'mime', 'TEXT'],
    ['friend_voice_messages', 'data_base64', "TEXT NOT NULL DEFAULT ''"],
    ['friend_voice_messages', 'duration_ms', 'INTEGER NOT NULL DEFAULT 0'],
    ['friend_voice_messages', 'deleted_at', 'TEXT'],
    ['chatroom_voice_messages', 'mime', 'TEXT'],
    ['chatroom_voice_messages', 'data_base64', "TEXT NOT NULL DEFAULT ''"],
    ['chatroom_voice_messages', 'duration_ms', 'INTEGER NOT NULL DEFAULT 0'],
    ['chatroom_voice_messages', 'deleted_at', 'TEXT'],
    ['voice_reports', 'reporter_id', 'INTEGER'],
    ['voice_reports', 'reported_user_id', 'INTEGER'],
    ['voice_reports', 'context', 'TEXT'],
    ['voice_reports', 'voice_id', 'INTEGER'],
    ['voice_report_audit', 'report_id', 'INTEGER'],
    ['voice_report_audit', 'actor_id', 'INTEGER'],
    ['voice_report_audit', 'action', 'TEXT'],
    ['voice_report_audit', 'old_status', 'TEXT'],
    ['voice_report_audit', 'new_status', 'TEXT'],
    ['voice_report_audit', 'created_at', 'TEXT'],
    ['rate_limits', 'bucket', 'TEXT'],
    ['rate_limits', 'window_start', 'INTEGER NOT NULL DEFAULT 0'],
    ['rate_limits', 'count', 'INTEGER NOT NULL DEFAULT 0'],
    // 155/13128: Bearbeitet-Marker persistent (Freund/Match).
    ['friend_text_messages', 'edited_at', 'TEXT'],
    ['messages', 'edited_at', 'TEXT'],
    // 103/5774: Kern-Spalten heilen statt Ensure-503 (Alt-
    // Tabelle ohne username/creator_id/sender_id/...).
    ['users', 'id', 'INTEGER'], ['users', 'username', 'TEXT'],
    ['users', 'suspended_until', 'TEXT'],
    ['users', 'admin_mode', 'INTEGER NOT NULL DEFAULT 0'],
    ['chat_rooms', 'id', 'INTEGER'], ['chat_rooms', 'creator_id', 'INTEGER'],
    ['chat_rooms', 'name', "TEXT NOT NULL DEFAULT ''"],
    ['chat_rooms', 'visibility', "TEXT NOT NULL DEFAULT 'public'"],
    ['chat_room_members', 'room_id', 'INTEGER'],
    ['chat_room_members', 'user_id', 'INTEGER'],
    ['chat_room_members', 'role', "TEXT NOT NULL DEFAULT 'member'"],
    ['chat_room_bans', 'room_id', 'INTEGER'],
    ['chat_room_bans', 'user_id', 'INTEGER'],
    ['chat_room_messages', 'id', 'INTEGER'],
    ['chat_room_messages', 'room_id', 'INTEGER'],
    ['chat_room_messages', 'sender_id', 'INTEGER'],
    ['chat_room_reports', 'id', 'INTEGER'],
    ['chat_room_reports', 'reporter_id', 'INTEGER'],
    ['chat_room_reports', 'room_id', 'INTEGER'],
    ['chat_room_invites', 'room_id', 'INTEGER'],
    ['chat_room_invites', 'user_id', 'INTEGER'],
    ['chat_room_join_requests', 'room_id', 'INTEGER'],
    ['chat_room_join_requests', 'user_id', 'INTEGER'],
    ['chat_room_message_images', 'message_id', 'INTEGER'],
    ['blocks', 'blocker_id', 'INTEGER'], ['blocks', 'blocked_id', 'INTEGER'],
    ['follows', 'follower_id', 'INTEGER'],
    ['follows', 'following_id', 'INTEGER'],
    ['dating_voice_messages', 'id', 'INTEGER'],
    ['dating_voice_messages', 'sender_id', 'INTEGER'],
    ['chatroom_voice_messages', 'id', 'INTEGER'],
    ['chatroom_voice_messages', 'sender_id', 'INTEGER'],
    ['friend_voice_messages', 'id', 'INTEGER'],
    ['friend_voice_messages', 'sender_id', 'INTEGER'],
    ['voice_reports', 'id', 'INTEGER'],
    ['voice_report_audit', 'id', 'INTEGER'],
  ];
const CHATROOM_DEDUPE_INDEX_DDL = [
    `DELETE FROM chat_room_members WHERE rowid NOT IN
       (SELECT rowid FROM (SELECT rowid, ROW_NUMBER() OVER
          (PARTITION BY room_id,user_id ORDER BY
             CASE role WHEN 'creator' THEN 0 WHEN 'moderator' THEN 1
                       WHEN 'member' THEN 2 ELSE 3 END, rowid) AS rn
          FROM chat_room_members) WHERE rn=1)`,
    `DELETE FROM rate_limits WHERE rowid NOT IN
       (SELECT rowid FROM (SELECT rowid, ROW_NUMBER() OVER
          (PARTITION BY bucket,window_start
           ORDER BY count DESC, rowid) AS rn FROM rate_limits)
        WHERE rn=1)`,
    `DELETE FROM chat_room_invites WHERE rowid NOT IN
       (SELECT MIN(rowid) FROM chat_room_invites
         GROUP BY room_id,user_id)`,
    `DELETE FROM chat_room_bans WHERE rowid NOT IN
       (SELECT MIN(rowid) FROM chat_room_bans
         GROUP BY room_id,user_id)`,
    `DELETE FROM blocks WHERE rowid NOT IN
       (SELECT MIN(rowid) FROM blocks GROUP BY blocker_id,blocked_id)`,
    `DELETE FROM follows WHERE rowid NOT IN
       (SELECT MIN(rowid) FROM follows
         GROUP BY follower_id,following_id)`,
    `DELETE FROM chat_room_join_requests WHERE rowid NOT IN
       (SELECT MIN(rowid) FROM chat_room_join_requests
         GROUP BY room_id,user_id)`,
    `DELETE FROM chat_room_message_images WHERE rowid NOT IN
       (SELECT MIN(rowid) FROM chat_room_message_images
         GROUP BY message_id)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx97_members_unique
       ON chat_room_members(room_id,user_id)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx97_rate_unique
       ON rate_limits(bucket,window_start)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx97_invites_unique
       ON chat_room_invites(room_id,user_id)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx97_bans_unique
       ON chat_room_bans(room_id,user_id)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx97_blocks_unique
       ON blocks(blocker_id,blocked_id)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx97_follows_unique
       ON follows(follower_id,following_id)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx97_joinreq_unique
       ON chat_room_join_requests(room_id,user_id)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS idx97_images_unique
       ON chat_room_message_images(message_id)`,
  ];

CHATROOM_ADD_COLUMNS.push(
  ['users', 'suspended_until', 'TEXT'],
  ['users', 'admin_mode', 'INTEGER NOT NULL DEFAULT 0'],
  ['chatroom_voice_messages', 'audio_hash', 'TEXT'],
  ['chatroom_voice_messages', 'deleted_by', 'INTEGER'],
  ['chat_rooms', 'visibility',
    "TEXT NOT NULL DEFAULT 'public' CHECK(visibility IN ('public','private'))"],
  ['chat_room_reports', 'central_report_id', 'INTEGER'],
  ['chat_rooms', 'client_room_id', 'TEXT']);
// ---------- Rate-Limits (rate_limits-Tabelle, festes Zeitfenster) ----------
// Günstig: ein Upsert pro Aktion; alte Fenster des Buckets werden im
// selben Aufruf über den PK (bucket,window_start) weggeräumt.
async function rateLimit(env, userId, action, limit, windowSec) {
  const nowSec = Math.floor(Date.now() / 1000);
  const windowStart = Math.floor(nowSec / windowSec) * windowSec;
  const bucket = `chatroom:${action}:${userId}:${windowSec}`;
  const row = await env.DB.prepare(
    `INSERT INTO rate_limits (bucket,window_start,count) VALUES (?,?,1)
     ON CONFLICT(bucket,window_start) DO UPDATE SET count=count+1
     RETURNING count`).bind(bucket, windowStart).first();
  // 98/5246: Cleanup nur beim ersten Treffer im Fenster statt bei
  // jedem Request (halbiert Rate-Limit-Calls, Firewall/D1-Budget).
  // 153/12368: Keine RETURNING-Zeile/ungueltiger Zaehler ist
  // ein DB-Fehler, kein Limit - ehrlich 503 statt falschem
  // 429 (Client wartete sonst und meldete 'zu viele').
  if (!row || !Number.isFinite(Number(row.count)))
    return fail(503, 'temporarily_unavailable',
      'Gerade nicht möglich. Bitte erneut versuchen.',
      { reason: 'database_unavailable', retryable: true,
        retry_after_seconds: 30 });
  if (row && Number(row.count) === 1)
    await env.DB.prepare('DELETE FROM rate_limits WHERE bucket=? AND window_start<?')
      .bind(bucket, windowStart - 2 * 86400).run().catch(() => {});
  if (row && Number(row.count) <= limit) return null;
  const retry125 = Math.max(1, windowStart + windowSec - nowSec);
  // 125/7955: Retry-After auch als Header (Polling-Clients
  // lesen den Header, nicht nur den Body) - fair statt Flackern.
  return json({ ok: false, code: 'rate_limited',
    error: 'Zu viele Anfragen. Bitte kurz warten.',
    // 155/13376: retry_after-Alias wie legacy/live (Clients
    // lesen beide Schreibweisen, Router synchronisiert sie).
    retry_after_seconds: retry125, retry_after: retry125 }, 429,
    { 'retry-after': String(retry125) });
}

// ---------- Ansichten / Laden ----------
function roomView(r, meId, me = null) {
  // Snapshot 50: Alt-Raeume (vor der Moderation angelegt) mit
  // verbotenem Namen/Beschreibung nicht weiter anzeigen. Nur
  // warn/permanent wird versteckt, Doku-/Gesundheits-Kontext bleibt.
  // Keine Verwarnung beim Lesen; Admin-Meldungen zeigen den Namen
  // weiter zur Moderation.
  // Snapshot 55: Raum-Kontext (öffentlich), nicht Chat – ein
  // Feigenblatt-Raumname („Doku Sieg Heil“) war im Chat-Kontext nur
  // „block“ und wurde weiter angezeigt.
  const nameBad = ['warn', 'permanent'].includes(classifyText(r.name || '', 'room').action);
  const descBad = ['warn', 'permanent'].includes(classifyText(r.description || '', 'room').action);
  return {
    id: r.id,
    name: nameBad ? '🚫 Entfernter Raumname'
      : redactCoordinatesText(r.name || ''), // 4147
    description: descBad ? '' : redactCoordinatesText(r.description || ''),
    // Snapshot 79 (3354/3358): Alt-Werte ehrlich klemmen – 10000
    // ist keine echte Kapazität (Cap 200), negative/Bruch-Zähler
    // keine ehrliche Ungelesen-/Teilnehmerzahl.
    max_members: Math.min(MAX_MEMBERS_CAP, Math.max(MAX_MEMBERS_MIN,
      Number.isFinite(Number(r.max_members)) && r.max_members != null
        ? Math.floor(Number(r.max_members)) : MAX_MEMBERS_CAP)),
    visibility: r.visibility === 'private' ? 'private' : 'public',
    is_private: r.visibility === 'private',
    my_invite: !!r.my_invite,
    my_join_request: !!r.my_join_request,
    member_count: Math.max(0, Math.floor(Number(r.member_count) || 0)),
    creator: { id: r.creator_id, username: safeUsername(r.creator_username), display_name: botDisplay126(r.creator_display_name, r.creator_username, r.creator_is_test_bot), avatar_url: safeAvatarUrl(r.creator_avatar_url, r.creator_username), is_test_bot: strictBot104(r.creator_is_test_bot) }, // Snapshot 53: avatar_url auch beim Ersteller
    is_creator: r.creator_id === meId,
    joined: ['creator', 'moderator', 'member'].includes(r.my_role),
    // 142/9673: Alt-Doppel-creator (nicht creator_id) ist member.
    my_role: !['creator', 'moderator', 'member'].includes(r.my_role)
      ? null : (r.my_role === 'creator' && r.creator_id !== meId
        ? 'member' : r.my_role),
    // 142/9674: Idempotenz-Echo nur an den Ersteller selbst.
    client_room_id: r.creator_id === meId
      ? (r.client_room_id || null) : null,
    // 95/4971: Aufnehmen darf nicht grau bleiben, nur weil der
    // Haupt-Admin (Modus AN) den Raum in Moderations-Ansicht
    // ohne Mitgliedschaft oeffnet. Nur eigenes Recht, keine
    // fremde Rolle; Raum-Bann/Block des Erstellers sperren ihn
    // nicht (echte Sicherheit wie Alter/CSRF/Rate bleibt).
    can_send_voice: ['creator', 'moderator', 'member'].includes(r.my_role) ||
      isMainAdminModeOn(me),
    can_send_text: ['creator', 'moderator', 'member'].includes(r.my_role) ||
      isMainAdminModeOn(me), // 126 TEXT wie Voice-Gate
    moderation_view: !['creator', 'moderator', 'member'].includes(r.my_role) &&
      isMainAdminModeOn(me),
    unread_count: Math.max(0, Math.floor(Number(r.unread_count) || 0)),
    // 126 TEXT: Vorschau Text oder 🎙️ Sprachnachricht,
    // nur für Mitglieder (Nichtmitglieder sehen keinen Inhalt).
    preview_text: (() => {
      if (!['creator', 'moderator', 'member'].includes(r.my_role) &&
          !isMainAdminModeOn(me)) return null;
      // 130/8407: Inserts schreiben ms-Zeit (strftime %f),
      // sonst zeigte gleiche Sekunde Text statt neuerer Voice.
      const tAt = epochMs(r.last_text_at); /* 132 Instant */
      const vAt = epochMs(r.last_voice_at);
      if (!tAt && !vAt) return null;
      if (vAt > tAt) return '🎙️ Sprachnachricht';
      const raw = String(r.last_text_body || '');
      if (['warn', 'permanent'].includes(
          classifyText(raw, 'chat').action)) return '🚫 Entfernte Nachricht';
      const clean = redactCoordinatesText(raw).slice(0, 90);
      return (r.last_text_sender === meId ? 'Du: ' : '') + clean;
    })(),
    last_message_at: safeTimestamp(r.last_message_at),
    created_at: safeTimestamp(r.created_at),
  };
}
// Snapshot 54 (852/858): Einladungs-/Anfrage-Badge nur, wenn sie auch
// wirklich nutzbar ist (nicht raumgesperrt, keine Blockierung mit dem
// Ersteller). Ungelesen zählt nur Nachrichten, die die Liste auch
// zeigt (Absender noch berechtigt, nicht blockiert, nicht gelöscht) –
// sonst stünde eine Badge über unsichtbaren Nachrichten.
// Bind-Reihenfolge: roomSelectBinds() unten (my_invite x5,
// my_join_request x5, my_role, unread) = 14x me.id + 2x globalMod.
// Snapshot 70 (2451/2453): Badge nur bei noch verwaltungs-
// berechtigtem Einlader (Ersteller/Raum-Mod/Admin, nicht selbst,
// nicht raumgesperrt), ohne Block mit Einlader und nicht schon
// Mitglied; Anfrage-Badge nur privat und nicht schon Mitglied.
// Snapshot 68 (2253): globaler Moderator 0/1 – wer mich blockiert
// hat, dessen Nachrichten sehe ich nicht (Block beidseitig wie bei
// Kommentaren), also zählen sie auch nicht ungelesen; Raum-/
// globale Moderation sieht sie weiter zur Moderation.
const ROOM_SELECT = `
  SELECT r.id,r.creator_id,r.name,r.description,r.max_members,r.visibility,r.last_message_at,r.created_at,r.client_room_id,
         EXISTS(SELECT 1 FROM chat_room_invites iv JOIN users iu ON iu.id=iv.invited_by
           WHERE iv.room_id=r.id AND iv.user_id=? AND ${'ELIGIBLE_IU'}
           AND iv.invited_by<>iv.user_id
           AND (iv.invited_by=r.creator_id
             OR EXISTS (SELECT 1 FROM chat_room_members im
                         WHERE im.room_id=r.id AND im.user_id=iv.invited_by
                           AND im.role IN ('creator','moderator'))
             OR (lower(iu.username)='mrflammenfurz' AND (iu.role IN ('admin','superadmin')
               OR COALESCE(iu.is_admin,0) IN (1,'1')
               OR lower(trim(CAST(COALESCE(iu.is_admin,'') AS TEXT)))='true'
               OR COALESCE(iu.is_main_admin,0) IN (1,'1')
               OR lower(trim(CAST(COALESCE(iu.is_main_admin,'') AS TEXT)))='true')
             AND COALESCE(iu.admin_mode,1) NOT IN (0,'0')
             AND lower(trim(CAST(COALESCE(iu.admin_mode,'') AS TEXT)))
                   NOT IN ('false','off','aus','no','nein','0.0')))
           AND NOT EXISTS (SELECT 1 FROM chat_room_bans bn WHERE bn.room_id=r.id AND bn.user_id=?)
           AND NOT EXISTS (SELECT 1 FROM chat_room_bans bn2 WHERE bn2.room_id=r.id
                            AND bn2.user_id=iv.invited_by AND iv.invited_by<>r.creator_id)
           AND NOT EXISTS (SELECT 1 FROM chat_room_members mm2
                            WHERE mm2.room_id=r.id AND mm2.user_id=?
                              AND mm2.role IN ('creator','moderator','member'))
           AND NOT EXISTS (SELECT 1 FROM blocks b
                            WHERE (b.blocker_id=? AND b.blocked_id IN (r.creator_id,iv.invited_by))
                               OR (b.blocked_id=? AND b.blocker_id IN (r.creator_id,iv.invited_by)))) AS my_invite,
         EXISTS(SELECT 1 FROM chat_room_join_requests jr WHERE jr.room_id=r.id AND jr.user_id=?
           AND r.visibility='private'
           AND NOT EXISTS (SELECT 1 FROM chat_room_bans bn WHERE bn.room_id=r.id AND bn.user_id=?)
           AND NOT EXISTS (SELECT 1 FROM chat_room_members mm3
                            WHERE mm3.room_id=r.id AND mm3.user_id=?
                              AND mm3.role IN ('creator','moderator','member'))
           AND NOT EXISTS (SELECT 1 FROM blocks b
                            WHERE (b.blocker_id=? AND b.blocked_id=r.creator_id)
                               OR (b.blocker_id=r.creator_id AND b.blocked_id=?))) AS my_join_request,
         cu.username AS creator_username,cu.display_name AS creator_display_name,cu.avatar_url AS creator_avatar_url,cu.is_test_bot AS creator_is_test_bot,
         (SELECT COUNT(*) FROM chat_room_members m JOIN users mu ON mu.id=m.user_id
           WHERE m.room_id=r.id AND m.role IN ('creator','moderator','member')
             AND ${'ELIGIBLE_MU'}) AS member_count,
         (SELECT m.role FROM chat_room_members m WHERE m.room_id=r.id AND m.user_id=?) AS my_role,
         (SELECT COUNT(*) FROM chatroom_voice_messages msg
            JOIN chat_room_members mm ON mm.room_id=r.id AND mm.user_id=?
              AND mm.role IN ('creator','moderator','member')
            JOIN users su ON su.id=msg.sender_id
           WHERE msg.room_id=r.id
             AND msg.id>COALESCE(mm.last_read_voice_id,0)
             AND msg.sender_id<>? AND msg.deleted_at IS NULL
             AND msg.mime IN ('audio/webm','audio/ogg','audio/mp4')
             AND msg.duration_ms BETWEEN 500 AND 120000
             AND msg.byte_size BETWEEN 512 AND 1000000
             AND (${'ELIGIBLE_SU'} OR ?=1)
             AND NOT EXISTS (SELECT 1 FROM blocks b WHERE b.blocker_id=? AND b.blocked_id=msg.sender_id)
             AND (mm.role IN ('creator','moderator') OR ?=1
                  OR NOT EXISTS (SELECT 1 FROM blocks b WHERE b.blocker_id=msg.sender_id AND b.blocked_id=mm.user_id))
         ) + (SELECT COUNT(*) FROM chat_room_messages tmsg
            JOIN chat_room_members tmm ON tmm.room_id=r.id AND tmm.user_id=?
              AND tmm.role IN ('creator','moderator','member')
           WHERE tmsg.room_id=r.id
             AND tmsg.id>COALESCE(tmm.last_read_message_id,0)
             AND tmsg.sender_id<>? AND tmsg.deleted_at IS NULL
             AND trim(tmsg.body)<>''
             AND NOT EXISTS (SELECT 1 FROM blocks tb
                              WHERE tb.blocker_id=? AND tb.blocked_id=tmsg.sender_id)
         ) AS unread_count,
         (SELECT t.body FROM chat_room_messages t
           WHERE t.room_id=r.id AND t.deleted_at IS NULL
             AND trim(t.body)<>'' ORDER BY t.id DESC LIMIT 1)
           AS last_text_body,
         (SELECT t.sender_id FROM chat_room_messages t
           WHERE t.room_id=r.id AND t.deleted_at IS NULL
             AND trim(t.body)<>'' ORDER BY t.id DESC LIMIT 1)
           AS last_text_sender,
         (SELECT t.created_at FROM chat_room_messages t
           WHERE t.room_id=r.id AND t.deleted_at IS NULL
             AND trim(t.body)<>'' ORDER BY t.id DESC LIMIT 1)
           AS last_text_at,
         (SELECT v.created_at FROM chatroom_voice_messages v
           WHERE v.room_id=r.id AND v.deleted_at IS NULL
           ORDER BY v.id DESC LIMIT 1) AS last_voice_at
    FROM chat_rooms r JOIN users cu ON cu.id=r.creator_id`;
const roomSelectBinds = (meId, globalMod) =>
  [...Array(13).fill(meId), globalMod, meId, globalMod,
   meId, meId, meId]; // 126 TEXT unread binds
const roomSelectSql = () => ROOM_SELECT
  .replace('ELIGIBLE_IU', eligibleSql('iu')) // Snapshot 69 (2353)
  .replace('ELIGIBLE_MU', eligibleSql('mu'))
  .replace('ELIGIBLE_SU', eligibleSql('su'));

// 142/9673: genau 1 Ersteller-Mitglied in JEDEM Raum (nicht nur
// Allgemein-Liste): falsche creator demotieren, Ersteller
// promoten/eintragen, Ersteller-Bann (Alt) entfernen.
async function healRoomCreator142(env, room) {
  if (!room || !room.id || !room.creator_id) return false;
  try {
    const probe142 = await env.DB.prepare(
      `SELECT (SELECT COUNT(*) FROM chat_room_members
                WHERE room_id=? AND role='creator') AS creators,
              (SELECT COUNT(*) FROM chat_room_members
                WHERE room_id=? AND user_id=? AND role='creator') AS mine,
              (SELECT COUNT(*) FROM chat_room_bans
                WHERE room_id=? AND user_id=?) AS banned`)
      .bind(room.id, room.id, room.creator_id, room.id, room.creator_id)
      .first().catch(() => null);
    if (probe142 && probe142.creators === 1 && probe142.mine === 1
        && !probe142.banned) return false; // gesund: kein Write

    const r = await env.DB.batch([
      env.DB.prepare(`UPDATE chat_room_members SET role='member'
        WHERE room_id=? AND role='creator' AND user_id<>?`)
        .bind(room.id, room.creator_id),
      env.DB.prepare(`UPDATE chat_room_members SET role='creator'
        WHERE room_id=? AND user_id=? AND role<>'creator'`)
        .bind(room.id, room.creator_id),
      env.DB.prepare(`INSERT OR IGNORE INTO chat_room_members
        (room_id,user_id,role,last_read_message_id,last_read_voice_id)
        SELECT ?,?,'creator',
          COALESCE((SELECT MAX(id) FROM chat_room_messages WHERE room_id=?),0),
          COALESCE((SELECT MAX(id) FROM chatroom_voice_messages WHERE room_id=?),0)`)
        .bind(room.id, room.creator_id, room.id, room.id),
      env.DB.prepare('DELETE FROM chat_room_bans WHERE room_id=? AND user_id=?')
        .bind(room.id, room.creator_id),
    ]);
    return (r || []).some(x => x && x.meta && x.meta.changes);
  } catch { return false; }
}
async function loadRoom(env, roomId, me) {
  const meId = me && typeof me === 'object' ? me.id : me;
  const globalMod = me && typeof me === 'object' &&
    roleRank(effectiveRole(me)) >= roleRank('moderator') ? 1 : 0;
  // Snapshot 70 (2454): Globale Moderation/Admin erreicht auch
  // Räume inzwischen gesperrter/suspendierter Ersteller (löschen/
  // moderieren) – normale Nutzer sehen sie weiter nicht.
  const sql = roomSelectSql() +
    ` WHERE r.id=? AND (${eligibleSql('cu')} OR r.creator_id=? OR ?=1)`;
  return env.DB.prepare(sql)
    .bind(...roomSelectBinds(meId, globalMod), roomId, meId, globalMod).first();
}
async function myMembership(env, roomId, userId) {
  // 96/5073: Alt-Rollen (pending/banned/invited ohne CHECK in
  // Alt-Tabellen) sind keine Mitgliedschaft - sonst Voice
  // senden/hoeren/Liste ohne echtes Mitglied-Gate.
  // 116/7063: last_read_voice_id fuer ehrliches marked_read
  // (Alt-DB ohne Spalte: Fallback, Ensure heilt sie sonst).
  try {
    return await env.DB.prepare(`SELECT role,last_read_message_id,last_read_voice_id,joined_at FROM chat_room_members
      WHERE room_id=? AND user_id=? AND role IN ('creator','moderator','member')`)
      .bind(roomId, userId).first();
  } catch {
    const r = await env.DB.prepare(`SELECT role,last_read_message_id,joined_at FROM chat_room_members
      WHERE room_id=? AND user_id=? AND role IN ('creator','moderator','member')`)
      .bind(roomId, userId).first();
    return r ? { ...r, last_read_voice_id: 0 } : r;
  }
}
async function isRoomBanned(env, roomId, userId) {
  const row = await env.DB.prepare('SELECT 1 AS x FROM chat_room_bans WHERE room_id=? AND user_id=?')
    .bind(roomId, userId).first();
  return !!row;
}
// Snapshot 47: Blockierung gilt auch beim Hineinholen in private
// Raeume. Vorher konnte eine alte Einladung noch angenommen werden,
// nachdem eine Seite die andere blockiert hatte (Einladung einladen
// prueft Blocks schon, Annehmen/Beitritt/Freigabe taten es nicht).
async function blockedEither(env, a, b) {
  if (!a || !b || a === b) return false;
  const row = await env.DB.prepare(
    `SELECT 1 AS x FROM blocks
      WHERE (blocker_id=? AND blocked_id=?) OR (blocker_id=? AND blocked_id=?)`)
    .bind(a, b, b, a).first().catch(() => null);
  return !!row;
}
// Snapshot 69 (2353): Einladung nur annehmbar, solange die
// einladende Person noch berechtigt ist (verifiziert, 18-120,
// nicht gesperrt/suspendiert/deaktiviert) – die Einladungsliste
// filterte das schon, Badge/Annehmen/Beitritt taten es nicht.
async function inviterEligible(env, invitedBy, room, inviteeId) {
  if (!invitedBy || !room || invitedBy === inviteeId) return false;
  // Snapshot 70 (2451): Einlader muss noch verwalten dürfen –
  // Ersteller, Raum-Moderator oder globaler Admin, nicht selbst
  // raumgesperrt. Eine Alt-Einladung eines inzwischen entfernten/
  // degradierten Mitglieds (oder Selbst-Einladung) öffnet keinen
  // privaten Raum mehr.
  const row = await env.DB.prepare(
    `SELECT u.id,u.username,u.is_admin,u.role,u.is_main_admin,u.admin_mode
       FROM users u WHERE u.id=? AND ${eligibleSql('u')}`)
    .bind(invitedBy).first().catch(() => null);
  if (!row) return false;
  if (invitedBy === room.creator_id) return true;
  if (roleRank(effectiveRole(row)) >= roleRank('admin')) return true;
  if (await isRoomBanned(env, room.id, invitedBy)) return false;
  const m = await myMembership(env, room.id, invitedBy);
  return !!m && (m.role === 'moderator' || m.role === 'creator');
}
// Snapshot 69 (2352): Raum-Bann schlägt eine Alt-Mitgliedschaft
// (Bann + Mitgliedschaft gleichzeitig aus Alt-/Hand-Daten oder
// Race): Lesen/Schreiben/Bilder/Teilnehmer/Lesestand/Melden sind
// dann zu, Verlassen bleibt möglich. Ersteller und globale
// Moderation/Admin bleiben zur Moderation ausgenommen.
async function roomBanBlocks(env, room, membership, power, me) {
  // 97/5179: Raum-Bann gilt auch fuer globalen Moderator als
  // Mitglied (Ersteller konnte ihn bannen, er sendete trotzdem).
  // Ausnahme nur Ersteller und Haupt-Admin mit Modus AN; Modus
  // AUS = normaler Nutzer. Nichtmitglied-Moderation bleibt.
  if (!membership || power.isCreator || isMainAdminModeOn(me)) return false;
  return isRoomBanned(env, room.id, me.id);
}
// Darf der Akteur Teilnehmer entfernen/sperren/Nachrichten löschen?
// Ersteller, Raum-Moderator, globaler Moderator/Admin. Raum-Moderatoren
// und globale Moderatoren dürfen keine Moderatoren/Ersteller anfassen,
// das bleibt Ersteller/Admin vorbehalten (siehe remove/ban unten).
function actorPower(me, room, membership) {
  const globalRank = roleRank(effectiveRole(me));
  const isCreator = room.creator_id === me.id;
  const isRoomMod = !!membership && membership.role === 'moderator';
  return {
    isCreator,
    isAdmin: globalRank >= roleRank('admin'),
    isGlobalMod: globalRank >= roleRank('moderator'),
    isRoomMod,
    canModerate: isCreator || isRoomMod || globalRank >= roleRank('moderator'),
    canManageMods: isCreator || globalRank >= roleRank('admin'),
  };
}

// Einladungen/Anfragen verwalten: Ersteller, Raum-Moderator, Admin.
// (Globale Moderatoren dürfen Inhalte moderieren, aber niemanden in
// einen privaten Raum holen.)
const canManageAccess = (power) => power.isCreator || power.isRoomMod || power.isAdmin;

// Atomarer Beitritt mit Sperr-/Kapazitätsprüfung (wie bisher join).
// Gibt true zurück, wenn die Mitgliedschaft neu angelegt wurde.
async function tryInsertMember(env, roomId, userId, mainAdminBypass = false) {
  // Snapshot 79 (3354): Ersteller, dessen Mitgliedschaft fehlt
  // (Altbestand), tritt wieder als 'creator' bei statt als
  // 'member'; Kapazität wie Anzeige auf 2..200 geklemmt (Alt-Wert
  // 0 machte den Raum für immer „voll“, 10000 sprengte den Cap).
  // Snapshot 54 (851/858): Kapazität zählt wie die Anzeige nur
  // berechtigte Mitglieder (sonst „nicht voll“ in der Liste, aber
  // Beitritt sagt „voll“). Lesestand startet bei der neuesten
  // Nachricht: alte Historie vor dem Beitritt ist nicht „neu“.
  const r = await env.DB.prepare(
    `INSERT INTO chat_room_members (room_id,user_id,role,last_read_message_id,last_read_voice_id)
     SELECT ?,?,CASE WHEN ?=(SELECT creator_id FROM chat_rooms WHERE id=?)
                      THEN 'creator' ELSE 'member' END,
            COALESCE((SELECT MAX(id) FROM chat_room_messages WHERE room_id=?),0),
            COALESCE((SELECT MAX(id) FROM chatroom_voice_messages WHERE room_id=?),0)
      WHERE EXISTS (SELECT 1 FROM chat_rooms WHERE id=?)
        AND (? = 1 OR NOT EXISTS (SELECT 1 FROM chat_room_bans WHERE room_id=? AND user_id=?))
        AND (? = 1 OR (SELECT COUNT(*) FROM chat_room_members m JOIN users mu ON mu.id=m.user_id
              WHERE m.room_id=? AND m.role IN ('creator','moderator','member')
                AND ${eligibleSql('mu')})
            < (SELECT MIN(MAX(COALESCE(CAST(max_members AS INTEGER),200),2),200)
                 FROM chat_rooms WHERE id=?))
     ON CONFLICT(room_id,user_id) DO UPDATE SET role=excluded.role
       WHERE chat_room_members.role NOT IN ('creator','moderator','member')`)
    .bind(roomId, userId, userId, roomId, roomId, roomId, roomId,
      mainAdminBypass ? 1 : 0, roomId, userId,
      mainAdminBypass ? 1 : 0, roomId, roomId).run();
  return !!(r.meta && r.meta.changes);
}

// ---------- Dating-Sprachnachrichten (nur Voice, kein Text) ----------
const VOICE_MIMES = ['audio/webm', 'audio/ogg', 'audio/mp4'];
const VOICE_MAX_BYTES = 1000000;
export function validateVoiceAudio(audio) { // exportiert für Tests
  if (!audio || typeof audio !== 'object' || Array.isArray(audio))
    return { error: fail(400, 'invalid_voice', 'Ungültige Sprachnachricht.') };
  const mime = typeof audio.mime === 'string'
    ? audio.mime.toLowerCase().split(';')[0].trim() : '';
  if (!VOICE_MIMES.includes(mime))
    return { error: fail(400, 'invalid_voice_type',
      'Nur Sprachnachrichten (WebM/Ogg/MP4) sind erlaubt.') };
  const durationMs = audio.duration_ms;
  if (!Number.isSafeInteger(durationMs) || durationMs < 500 ||
      durationMs > 120000)
    return { error: fail(400, 'invalid_voice_duration',
      'Sprachnachricht: 0,5 bis 120 Sekunden.') };
  const b64 = typeof audio.data_base64 === 'string' ? audio.data_base64 : '';
  if (!b64 || b64.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(b64))
    return { error: fail(400, 'invalid_voice', 'Ungültige Sprachnachricht.') };
  let bin;
  try { bin = atob(b64); } catch (e) {
    return { error: fail(400, 'invalid_voice', 'Ungültige Sprachnachricht.') };
  }
  if (btoa(bin) !== b64 || bin.length < 512 ||
      bin.length > VOICE_MAX_BYTES ||
      bin.length > 16384 + durationMs * 40)
    return { error: fail(413, 'voice_too_large',
      'Sprachnachricht zu groß. Bitte kürzer aufnehmen (max. 120 Sekunden).') };
  // 97/5176: Container strukturell parsen statt Codec-/Metadaten-
  // Strings im komprimierten Audio zu suchen. Vorher ging ein
  // Fake-Header (EBML+webm+A_OPUS+Padding, ftyp+mp4a) als Voice
  // durch, innere MP4-free/Custom-Boxen und WebM-Void/Attachments
  // waren GPS-Kanaele, Ogg-Vendor durfte Koordinaten sein, die
  // Dauer war reine Client-Behauptung - und echte Voice konnte
  // zufaellig 'text'/'meta' im Audio enthalten (False Positive).
  const b = i => bin.charCodeAt(i) & 0xff;
  const u16be = i => (b(i) << 8) | b(i + 1);
  const u32be = i => ((b(i) << 24) | (b(i + 1) << 16) |
    (b(i + 2) << 8) | b(i + 3)) >>> 0;
  const u32le = i => (b(i) | (b(i + 1) << 8) | (b(i + 2) << 16) |
    (b(i + 3) << 24)) >>> 0;
  const ascii = (at, len) => bin.slice(at, at + len);
  const printableNoCoords = (at, len) => len <= 64 &&
    !/[^\x20-\x7e]/.test(ascii(at, len)) &&
    redactCoordinatesText(ascii(at, len)) === ascii(at, len);
  // Echte Container-Dauer vs. Timer-Dauer des Frontends
  // (Start/Stopp-Latenz): grosszuegig, aber keine Faktor-2-Luege.
  const durationOk = actualMs => !actualMs || !Number.isFinite(actualMs) ||
    Math.abs(durationMs - actualMs) <= Math.max(400, actualMs * 0.2);
  let magicOk = false, hasMetadata = false, actualMs = null;

  if (mime === 'audio/webm') {
    const readId = at => {
      if (at >= bin.length || !b(at)) return null;
      const len = b(at) & 0x80 ? 1 : b(at) & 0x40 ? 2
        : b(at) & 0x20 ? 3 : b(at) & 0x10 ? 4 : 0;
      if (!len || at + len > bin.length) return null;
      let id = '';
      for (let i = 0; i < len; i++)
        id += b(at + i).toString(16).padStart(2, '0');
      return { id, len };
    };
    const readSize = at => {
      if (at >= bin.length || !b(at)) return null;
      let len = 1, mask = 0x80;
      while (!(b(at) & mask) && len <= 8) { len++; mask >>= 1; }
      if (len > 8 || at + len > bin.length) return null;
      let val = b(at) & (mask - 1), unknown = val === mask - 1;
      for (let i = 1; i < len; i++) {
        val = val * 256 + b(at + i);
        if (b(at + i) !== 0xff) unknown = false;
      }
      return { val, len, unknown };
    };
    const uintVal = (at, len) => {
      let v = 0;
      for (let i = 0; i < len; i++) v = v * 256 + b(at + i);
      return v;
    };
    const floatVal = (at, len) => {
      const buf = new ArrayBuffer(8), dv = new DataView(buf);
      for (let i = 0; i < len; i++) dv.setUint8(i, b(at + i));
      return len === 4 ? dv.getFloat32(0) : dv.getFloat64(0);
    };
    let trackNumber = null, trackCount = 0, blockCount = 0;
    let timestampScale = 1000000, infoDuration = null, maxBlockMs = 0;
    const parseBlock = (at, len) => {
      const track = readSize(at);
      if (!track || track.unknown || at + track.len + 3 > at + len)
        return false;
      if (trackNumber !== null && track.val !== trackNumber) return false;
      const timecode = (b(at + track.len) << 8) | b(at + track.len + 1);
      const signed = timecode > 32767 ? timecode - 65536 : timecode;
      const flags = b(at + track.len + 2);
      let head = track.len + 3;
      if (flags & 0x06) { // Lacing: Frame-Anzahl-Byte (+ Groessen)
        if (at + head >= at + len) return false;
        head += 1;
      }
      if (len - head < 1) return false;
      blockCount++;
      return signed;
    };
    // Kinder eines Master-Elements; handler(id,dataAt,len) -> bool
    // (false = Metadaten/unbekannt). Void nur Null-Padding.
    const children = (start, end, handler) => {
      let at = start;
      while (at < end) {
        const id = readId(at);
        if (!id) return false;
        const size = readSize(at + id.len);
        if (!size || size.unknown) return false;
        const dataAt = at + id.len + size.len;
        if (dataAt + size.val > end) return false;
        if (id.id === 'ec') { // Void
          if (/[^\0]/.test(ascii(dataAt, size.val))) hasMetadata = true;
        } else if (!handler(id.id, dataAt, size.val)) return false;
        at = dataAt + size.val;
      }
      return at === end;
    };
    const ebml = readId(0);
    const ebmlSize = ebml && readSize(ebml.len);
    if (ebml && ebml.id === '1a45dfa3' && ebmlSize && !ebmlSize.unknown) {
      const headEnd = ebml.len + ebmlSize.len + ebmlSize.val;
      let docType = null;
      const headOk = headEnd <= bin.length && children(
        ebml.len + ebmlSize.len, headEnd, (id, at, len) => {
          if (id === '4282') { docType = ascii(at, len); return true; }
          return ['4286', '42f7', '42f2', '42f3', '4287', '4285'].includes(id) && // 106/6077 EBMLMaxIDLength (Chrome) fehlte
            len <= 4;
        });
      const seg = headOk && readId(headEnd);
      const segSize = seg && readSize(headEnd + seg.len);
      if (docType === 'webm' && seg && seg.id === '18538067' && segSize) {
        const segStart = headEnd + seg.len + segSize.len;
        const segEnd = segSize.unknown ? bin.length
          : segStart + segSize.val;
        if (segEnd === bin.length) {
          magicOk = children(segStart, segEnd, (id, at, len) => {
            if (id === '114d9b74') // SeekHead
              return children(at, at + len, (sid, sat, slen) =>
                sid === '4dbb' && children(sat, sat + slen,
                  (eid, eat, elen) =>
                    (eid === '53ab' && elen <= 4) ||
                    (eid === '53ac' && elen <= 8)));
            if (id === '1549a966') // Info
              return children(at, at + len, (sid, sat, slen) => {
                if (sid === '2ad7b1') {
                  timestampScale = uintVal(sat, slen);
                  return slen <= 8 && timestampScale > 0;
                }
                if (sid === '4489') {
                  if (slen !== 4 && slen !== 8) return false;
                  infoDuration = floatVal(sat, slen);
                  return Number.isFinite(infoDuration) &&
                    infoDuration > 0;
                }
                if (sid === '4d80' || sid === '5741') // Muxing/WritingApp
                  return printableNoCoords(sat, slen);
                return false; // Title/DateUTC/unbekannt = Metadaten
              });
            if (id === '1654ae6b') // Tracks
              return children(at, at + len, (sid, sat, slen) => {
                if (sid !== 'ae') return false;
                trackCount++;
                let type = null, codec = null, number = null, priv = null;
                const ok = children(sat, sat + slen, (eid, eat, elen) => {
                  if (eid === 'd7') { number = uintVal(eat, elen); return elen <= 4; }
                  if (eid === '83') { type = uintVal(eat, elen); return elen <= 2; }
                  if (eid === '86') { codec = ascii(eat, elen); return true; }
                  if (eid === '63a2') { // CodecPrivate, Reihenfolge egal
                    priv = [eat, elen]; return true;
                  }
                  if (eid === 'e1') // Audio
                    return children(eat, eat + elen, (aid, aat, alen) =>
                      (aid === 'b5' && (alen === 4 || alen === 8)) ||
                      (aid === '9f' && alen <= 2) ||
                      (aid === '6264' && alen <= 2));
                  if (eid === '22b59c') // Language
                    return elen <= 8 && printableNoCoords(eat, elen);
                  return ['73c5', 'b9', '88', '55aa', '9c', '23e383',
                    '23314f', '56aa', '56bb'].includes(eid) && elen <= 8;
                });
                // 106/6077: CodecPrivate gedeckelt (OpusHead ist
                // 19 B, Vorbis-Header klein) - Rest war freier
                // Metadaten-/GPS-Kanal hinter gueltigem Kopf.
                const privOk = !priv || (codec === 'A_VORBIS'
                  ? priv[1] >= 7 && priv[1] <= 128 &&
                    ascii(priv[0] + 1, 6) === 'vorbis'
                  : priv[1] === 19 && ascii(priv[0], 8) === 'OpusHead');
                if (ok && privOk && type === 2 &&
                    (codec === 'A_OPUS' || codec === 'A_VORBIS'))
                  trackNumber = number;
                return ok && privOk && type === 2 &&
                  (codec === 'A_OPUS' || codec === 'A_VORBIS');
              });
            if (id === '1f43b675') { // Cluster
              let clusterTs = 0;
              return children(at, at + len, (sid, sat, slen) => {
                if (sid === 'e7') { clusterTs = uintVal(sat, slen); return slen <= 8; }
                if (sid === 'a3') {
                  const tc = parseBlock(sat, slen);
                  if (tc === false) return false;
                  maxBlockMs = Math.max(maxBlockMs,
                    (clusterTs + tc) * timestampScale / 1e6);
                  return true;
                }
                if (sid === 'a0') // BlockGroup
                  return children(sat, sat + slen, (eid, eat, elen) => {
                    if (eid === 'a1') {
                      const tc = parseBlock(eat, elen);
                      if (tc === false) return false;
                      maxBlockMs = Math.max(maxBlockMs,
                        (clusterTs + tc) * timestampScale / 1e6);
                      return true;
                    }
                    return eid === '9b' && elen <= 8;
                  });
                return (sid === 'a7' || sid === 'ab') && slen <= 8;
              });
            }
            if (id === '1c53bb6b') // Cues
              return children(at, at + len, (sid, sat, slen) =>
                sid === 'bb' && children(sat, sat + slen,
                  (eid, eat, elen) => eid === 'b3' && elen <= 8 ||
                    (eid === 'b7' && children(eat, eat + elen,
                      (cid, cat, clen) =>
                        ['f7', 'f1', 'f0', 'b2', '5378'].includes(cid) &&
                        clen <= 8))));
            return false; // Tags/Attachments/Chapters/unbekannt
          });
          if (trackCount !== 1 || trackNumber === null || !blockCount)
            magicOk = false;
          actualMs = infoDuration !== null
            ? infoDuration * timestampScale / 1e6
            : (maxBlockMs > 0 ? maxBlockMs + 100 : null);
        }
      }
    }
  } else if (mime === 'audio/ogg') {
    // Seiten + Pakete echt ablaufen, CRC pruefen (Ogg-Polynom).
    const crcTable = [];
    for (let n = 0; n < 256; n++) {
      let c = n << 24;
      for (let k = 0; k < 8; k++)
        c = (c & 0x80000000) ? ((c << 1) ^ 0x04c11db7) : (c << 1);
      crcTable.push(c >>> 0);
    }
    const pageCrcOk = (at, pageLen) => {
      let crc = 0;
      for (let i = 0; i < pageLen; i++) {
        const byte = (i >= 22 && i < 26) ? 0 : b(at + i);
        crc = ((crc << 8) ^ crcTable[((crc >>> 24) ^ byte) & 0xff]) >>> 0;
      }
      return crc === u32le(at + 22);
    };
    let at = 0, serial = null, seq = null, packets = [], partial = [];
    let continuedExpected = false, sawEos = false, lastGranule = null;
    let structureOk = true;
    while (at < bin.length) {
      if (at + 27 > bin.length || ascii(at, 4) !== 'OggS' ||
          b(at + 4) !== 0) { structureOk = false; break; }
      const flags = b(at + 5);
      const granuleLow = u32le(at + 6), granuleHigh = u32le(at + 10);
      const pageSerial = u32le(at + 14), pageSeq = u32le(at + 18);
      const segCount = b(at + 26);
      if (at + 27 + segCount > bin.length) { structureOk = false; break; }
      let dataLen = 0;
      for (let i = 0; i < segCount; i++) dataLen += b(at + 27 + i);
      const pageLen = 27 + segCount + dataLen;
      if (at + pageLen > bin.length || !pageCrcOk(at, pageLen)) {
        structureOk = false; break;
      }
      if (serial === null) {
        serial = pageSerial;
        if (!(flags & 2) || (flags & 1)) structureOk = false; // BOS
      } else if (pageSerial !== serial || pageSeq !== seq + 1 ||
                 (flags & 2)) structureOk = false;
      if (!!(flags & 1) !== continuedExpected) structureOk = false;
      if (sawEos) structureOk = false; // Anhang nach EOS
      if (flags & 4) sawEos = true;
      if (flags & ~7) structureOk = false;
      seq = pageSeq;
      if (!(granuleLow === 0xffffffff && granuleHigh === 0xffffffff))
        lastGranule = granuleHigh * 4294967296 + granuleLow;
      let dataAt = at + 27 + segCount;
      for (let i = 0; i < segCount; i++) {
        const segLen = b(at + 27 + i);
        partial.push([dataAt, segLen]);
        dataAt += segLen;
        if (segLen < 255) { packets.push(partial); partial = []; }
      }
      continuedExpected = segCount > 0 && b(at + 26 + segCount) === 255;
      at += pageLen;
    }
    if (at !== bin.length || !sawEos || partial.length)
      structureOk = false;
    const packetBytes = parts => {
      let out = '';
      for (const [pAt, pLen] of parts) out += ascii(pAt, pLen);
      return out;
    };
    if (structureOk && packets.length >= 3) {
      const head = packetBytes(packets[0]);
      const tags = packetBytes(packets[1]);
      const channels = head.charCodeAt(9) & 0xff;
      const preSkip = (head.charCodeAt(10) & 0xff) |
        ((head.charCodeAt(11) & 0xff) << 8);
      const inputRate = head.length >= 19
        ? (head.charCodeAt(12) & 0xff) |
          ((head.charCodeAt(13) & 0xff) << 8) |
          ((head.charCodeAt(14) & 0xff) << 16) |
          ((head.charCodeAt(15) & 0xff) << 24) : 0;
      magicOk = head.length === 19 && head.startsWith('OpusHead') &&
        (head.charCodeAt(8) & 0xff) === 1 &&
        channels >= 1 && channels <= 2 && preSkip <= 3840 &&
        (inputRate === 0 || (inputRate >= 8000 && inputRate <= 192000)) &&
        (head.charCodeAt(18) & 0xff) === 0;
      if (!tags.startsWith('OpusTags') || tags.length < 16) {
        hasMetadata = true;
      } else {
        const vendorLen = (tags.charCodeAt(8) & 0xff) |
          ((tags.charCodeAt(9) & 0xff) << 8) |
          ((tags.charCodeAt(10) & 0xff) << 16) |
          ((tags.charCodeAt(11) & 0xff) << 24);
        const vendor = tags.slice(12, 12 + vendorLen);
        const countAt = 12 + vendorLen;
        const commentCount = countAt + 4 <= tags.length
          ? (tags.charCodeAt(countAt) & 0xff) |
            ((tags.charCodeAt(countAt + 1) & 0xff) << 8) |
            ((tags.charCodeAt(countAt + 2) & 0xff) << 16) |
            ((tags.charCodeAt(countAt + 3) & 0xff) << 24) : -1;
        if (vendorLen > 64 || countAt + 4 !== tags.length ||
            commentCount !== 0 || /[^\x20-\x7e]/.test(vendor) ||
            redactCoordinatesText(vendor) !== vendor)
          hasMetadata = true;
      }
      let audioBytes = 0;
      for (const parts of packets.slice(2))
        for (const [, pLen] of parts) audioBytes += pLen;
      if (audioBytes < 10) magicOk = false;
      if (lastGranule !== null && lastGranule > preSkip)
        actualMs = (lastGranule - preSkip) / 48;
    }
  } else { // audio/mp4 (Safari MediaRecorder)
    let ftypCount = 0, moovCount = 0, trakCount = 0, mdatBytes = 0;
    let sampleBytes = 0, sampleCount = 0, fragmented = false;
    const boxChildren = (start, end, handler) => {
      let at = start;
      while (at < end) {
        if (at + 8 > end) return false;
        let size = u32be(at);
        const type = ascii(at + 4, 4);
        let headLen = 8;
        if (size === 1) { // largesize
          if (at + 16 > end) return false;
          size = u32be(at + 8) * 4294967296 + u32be(at + 12);
          headLen = 16;
        } else if (size === 0) size = end - at;
        if (size < headLen || at + size > end) return false;
        if (!handler(type, at + headLen, size - headLen, at)) return false;
        at += size;
      }
      return at === end;
    };
    const zeroBox = (at, len) => !/[^\0]/.test(ascii(at, len));
    const entryBoxOk = (at, len, entrySize, headBytes) => {
      if (len < headBytes) return false;
      const count = u32be(at + headBytes - 4);
      return headBytes + count * entrySize === len;
    };
    const stblOk = (at, len) => boxChildren(at, at + len,
      (type, dAt, dLen) => {
        if (type === 'stsd') {
          if (dLen < 16 || u32be(dAt + 4) !== 1) return false;
          const entrySize = u32be(dAt + 8);
          if (entrySize < 36 || 8 + entrySize !== dLen ||
              ascii(dAt + 12, 4) !== 'mp4a') return false;
          // mp4a: reserved/dataref/version/revision/vendor/
          // channels/samplesize/compression/packet/samplerate,
          // danach nur esds als Kind-Box.
          const childAt = dAt + 8 + 36;
          return childAt === dAt + dLen ||
            boxChildren(childAt, dAt + dLen,
              (cType, cAt, cLen) => (cType === 'esds' && cLen <= 64) || // 106/6077
                (cType === 'btrt' && cLen === 12));
        }
        if (type === 'stsz') {
          if (dLen < 12) return false;
          const fixed = u32be(dAt + 4);
          sampleCount = u32be(dAt + 8);
          if (fixed) {
            sampleBytes = fixed * sampleCount;
            return dLen === 12;
          }
          if (12 + sampleCount * 4 !== dLen) return false;
          sampleBytes = 0;
          for (let i = 0; i < sampleCount; i++)
            sampleBytes += u32be(dAt + 12 + i * 4);
          return true;
        }
        if (type === 'stts' || type === 'ctts' || type === 'stss')
          return entryBoxOk(dAt, dLen, type === 'stss' ? 4 : 8, 8);
        if (type === 'stsc') return entryBoxOk(dAt, dLen, 12, 8);
        if (type === 'stco') return entryBoxOk(dAt, dLen, 4, 8);
        if (type === 'co64') return entryBoxOk(dAt, dLen, 8, 8);
        if (type === 'sgpd' || type === 'sbgp') return dLen >= 8;
        return false;
      });
    const minfOk = (at, len) => boxChildren(at, at + len,
      (type, dAt, dLen) => {
        if (type === 'smhd') return dLen === 8;
        if (type === 'dinf')
          return boxChildren(dAt, dAt + dLen, (cType, cAt, cLen) =>
            cType === 'dref' && cLen >= 8 &&
            boxChildren(cAt + 8, cAt + cLen,
              (uType, uAt, uLen) =>
                // 106/6077: url/urn nur Flags (4 B), kein Textkanal.
                (uType === 'url ' || uType === 'urn ') && uLen === 4));
        if (type === 'stbl') return stblOk(dAt, dLen);
        return false;
      });
    const mdiaOk = (at, len) => boxChildren(at, at + len,
      (type, dAt, dLen) => {
        if (type === 'mdhd') {
          if (dLen < 4) return false;
          const version = b(dAt);
          if (version === 0 && dLen === 24) {
            const scale = u32be(dAt + 12), dur = u32be(dAt + 16);
            if (scale && dur) actualMs = dur * 1000 / scale;
            return true;
          }
          if (version === 1 && dLen === 36) {
            const scale = u32be(dAt + 20);
            const dur = u32be(dAt + 24) * 4294967296 + u32be(dAt + 28);
            if (scale && dur) actualMs = dur * 1000 / scale;
            return true;
          }
          return false;
        }
        if (type === 'hdlr') {
          if (dLen < 24 || ascii(dAt + 8, 4) !== 'soun') return false;
          let nameLen = dLen - 24;
          while (nameLen > 0 && b(dAt + 24 + nameLen - 1) === 0) nameLen--;
          return printableNoCoords(dAt + 24, nameLen);
        }
        if (type === 'minf') return minfOk(dAt, dLen);
        return false;
      });
    const trakOk = (at, len) => {
      trakCount++;
      return boxChildren(at, at + len, (type, dAt, dLen) => {
        if (type === 'tkhd')
          return (b(dAt) === 0 && dLen === 84) ||
            (b(dAt) === 1 && dLen === 96);
        if (type === 'edts')
          return boxChildren(dAt, dAt + dLen, (cType, cAt, cLen) =>
            cType === 'elst' && cLen >= 8 &&
            8 + u32be(cAt + 4) * (b(cAt) === 1 ? 20 : 12) === cLen);
        if (type === 'mdia') return mdiaOk(dAt, dLen);
        return false;
      });
    };
    magicOk = boxChildren(0, bin.length, (type, dAt, dLen) => {
      if (type === 'ftyp') {
        ftypCount++;
        return dLen >= 8 && dLen % 4 === 0 &&
          ['isom', 'iso2', 'mp41', 'mp42', 'M4A ', 'M4V ', 'avc1',
           'dash'].includes(ascii(dAt, 4)) &&
          printableNoCoords(dAt, 4) &&
          printableNoCoords(dAt + 8, dLen - 8); // Minor-Version = Zahl
      }
      if (type === 'free' || type === 'skip' || type === 'wide')
        return zeroBox(dAt, dLen);
      if (type === 'mdat') { mdatBytes += dLen; return dLen > 0; }
      if (type === 'moof') {
        fragmented = true;
        return boxChildren(dAt, dAt + dLen, (cType, cAt, cLen) => {
          if (cType === 'mfhd') return cLen === 8;
          if (cType === 'traf')
            return boxChildren(cAt, cAt + cLen, (tType, tAt, tLen) =>
              ['tfhd', 'tfdt', 'trun'].includes(tType) && tLen >= 4);
          return false;
        });
      }
      if (type === 'moov') {
        moovCount++;
        return boxChildren(dAt, dAt + dLen, (cType, cAt, cLen) => {
          if (cType === 'mvhd') {
            if (cLen < 4) return false;
            if (b(cAt) === 0 && cLen === 100) return true;
            return b(cAt) === 1 && cLen === 112;
          }
          if (cType === 'trak') return trakOk(cAt, cLen);
          if (cType === 'mvex') {
            fragmented = true;
            return boxChildren(cAt, cAt + cLen, (mType, mAt, mLen) =>
              (mType === 'mehd' && (mLen === 8 || mLen === 12)) ||
              (mType === 'trex' && mLen === 24));
          }
          if (cType === 'free' || cType === 'skip' || cType === 'wide')
            return zeroBox(cAt, cLen);
          return false; // udta/meta/uuid/Custom = Metadaten
        });
      }
      return false;
    });
    if (ftypCount !== 1 || moovCount !== 1 || trakCount !== 1 ||
        mdatBytes < 10 ||
        (!fragmented && (sampleCount < 1 || sampleBytes < 10 ||
          sampleBytes > mdatBytes)))
      magicOk = false;
    if (fragmented && !actualMs) actualMs = null;
  }
  if (!magicOk)
    return { error: fail(400, 'invalid_voice_type',
      'Die Datei ist keine gültige Sprachnachricht dieses Typs.') };
  if (hasMetadata)
    return { error: fail(400, 'voice_metadata',
      'Sprachnachricht enthält Metadaten. Bitte in der App aufnehmen.') };
  if (!durationOk(actualMs))
    return { error: fail(400, 'invalid_voice_duration',
      'Die Dauer der Sprachnachricht passt nicht zur Aufnahme. Bitte erneut aufnehmen.') };
  return { audio: { mime, data_base64: b64, byte_size: bin.length,
                    duration_ms: durationMs } };
}
// Gate wie legacy POST /messages: gegenseitiges aktives Match,
// beide Dating-Profil selbst erstellt + Stadt aktiviert + grober
// Standort + sichtbar + nicht suspendiert/privat, andere Person
// berechtigt (18-120 verifiziert), kein Block in beide Richtungen.
// Snapshot 92 (4675): Standort nur grob. Exakte Koordinate wird
// hier nur aufs 0,05-Raster gerundet (Geraet/Client) und nie
// zurueckgegeben/gespeichert; Bucket nimmt nur Rasterwerte an
// (Nicht-Raster = null statt exakte Distanz zu verraten) und
// gibt nur ein ca.-Label. Stadt+Bucket sehen nur Swipe-Leute
// mit show_city/show_distance-Opt-in (legacy datingCard).
export function snapCoarseCoordinate(v, isLat) {
  if (typeof v !== 'number' || !Number.isFinite(v)) return null;
  const lim = isLat ? 90 : 180;
  if (v < -lim || v > lim) return null;
  return Math.round(v * 20) / 20;
}
export function coarseDistanceBucket(aLat, aLon, bLat, bLon) {
  const vals = [aLat, aLon, bLat, bLon];
  if (vals.some(v => typeof v !== 'number' || !Number.isFinite(v) ||
      Math.abs(v * 20 - Math.round(v * 20)) >= 0.001)) return null;
  if (Math.abs(aLat) > 90 || Math.abs(bLat) > 90 ||
      Math.abs(aLon) > 180 || Math.abs(bLon) > 180) return null;
  const rad = d => d * Math.PI / 180;
  const h = Math.sin(rad(bLat - aLat) / 2) ** 2 +
    Math.cos(rad(aLat)) * Math.cos(rad(bLat)) *
    Math.sin(rad(bLon - aLon) / 2) ** 2;
  const km = 12742 * Math.asin(Math.min(1, Math.sqrt(h)));
  if (km < 7) return 'Weniger als ca. 10 km';
  if (km < 17) return 'ca. 10 km';
  if (km < 37) return 'ca. 25 km';
  if (km < 75) return 'ca. 50 km';
  return 'über 50 km';
}
// 121/7586: wie app.js matchGate strictFlag - Alt-Flag 'yes'/2/
// 'enabled' ist Opt-in, 'off'/'no' ist nicht suspendiert. Vorher
// zeigte die WhatsApp-Liste/match-voice kein Dating, obwohl
// Anruf/Voice ueber app.js ging (oder umgekehrt geschlossen).
const optInSql = col => flagSql119(col);
const notSuspendedSql = col => `(NOT ${flagSql119(col)})`;
// 97/5173: Stadt ist Stadtname, kein Standort-Code (Plus-Code/
// Geohash/What3Words/DMS/Sentinel oeffneten das Gate und waeren
// im Swipe als genaue Position lesbar gewesen).
const cityOkSql = col => `(${col} IS NOT NULL
  AND lower(trim(CAST(${col} AS TEXT))) NOT IN ('','0','false','null','true','none','-')
  AND ${col} NOT GLOB '*[0-9][.,][0-9]*' AND ${col} NOT GLOB '*°*'
  AND ${col} NOT GLOB '*[0-9]*' -- 106/6078 Stadt ohne Ziffer (PLZ/Hausnummer)
  AND lower(${col}) NOT LIKE '%straße%' AND lower(${col}) NOT LIKE '%strasse%'
  AND ${col} NOT GLOB '*+*' AND ${col} NOT GLOB '*:*'
  AND lower(${col}) NOT LIKE '%geo:%'
  AND trim(${col}) NOT GLOB '[0-9]* [0-9]*'
  AND NOT (length(trim(${col}))>=5 AND trim(${col}) NOT GLOB '* *'
    AND trim(${col}) GLOB '*[0-9]*' AND trim(${col}) GLOB '*[a-zA-Z]*'
    AND trim(${col}) NOT GLOB '*[^0-9a-zA-Z]*')
  AND NOT (trim(${col}) GLOB '*.*.*' AND trim(${col}) NOT GLOB '* *'))`;
const VOICE_GATE_FROM = `
  FROM matches m
  JOIN users u ON u.id = CASE WHEN m.user_a_id=? THEN m.user_b_id ELSE m.user_a_id END
  JOIN profiles op ON op.user_id = u.id
  JOIN users mu ON mu.id = ?
  JOIN profiles mp ON mp.user_id = ?
 WHERE m.id = ? AND m.unmatched_at IS NULL
   AND m.user_a_id <> m.user_b_id AND u.id <> ?
   AND (m.user_a_id = ? OR m.user_b_id = ?)
   AND ELIGIBLE_U
   AND datetime(op.dating_profile_created_at)>='2000-01-01'
   AND datetime(mp.dating_profile_created_at)>='2000-01-01'
   AND ${'OPTIN_OP_CITY'} AND ${'OPTIN_MP_CITY'}
   AND ${'CITY_U'} AND ${'CITY_MU'}
   AND op.coarse_lat BETWEEN -90 AND 90 AND op.coarse_lon BETWEEN -180 AND 180
   AND mp.coarse_lat BETWEEN -90 AND 90 AND mp.coarse_lon BETWEEN -180 AND 180
   AND abs(op.coarse_lat*20-round(op.coarse_lat*20))<0.001
   AND abs(op.coarse_lon*20-round(op.coarse_lon*20))<0.001
   AND abs(mp.coarse_lat*20-round(mp.coarse_lat*20))<0.001
   AND abs(mp.coarse_lon*20-round(mp.coarse_lon*20))<0.001
   AND ${'OPTIN_OP_VIS'} AND ${'OPTIN_MP_VIS'}
   AND ${'NOTSUSP_OP'} AND ${'NOTSUSP_MP'}
   AND COALESCE(op.account_visibility,'public') IN ('public','followers')
   AND COALESCE(mp.account_visibility,'public') IN ('public','followers')
   AND NOT EXISTS (SELECT 1 FROM blocks bk
     WHERE (bk.blocker_id=? AND bk.blocked_id=u.id)
        OR (bk.blocker_id=u.id AND bk.blocked_id=?))
   AND ${notBotIdentitySql142('u')}
   AND ${notBotIdentitySql142('mu')}`; // 142/9678 Bots nie Dating
const voiceGateSql = (select) =>
  `SELECT ${select}` + VOICE_GATE_FROM.replace('ELIGIBLE_U', eligibleSql('u'))
    .replace('OPTIN_OP_CITY', optInSql('op.show_city'))
    .replace('OPTIN_MP_CITY', optInSql('mp.show_city'))
    .replace('OPTIN_OP_VIS', optInSql('op.dating_visible'))
    .replace('OPTIN_MP_VIS', optInSql('mp.dating_visible'))
    .replace('NOTSUSP_OP', notSuspendedSql('op.dating_suspended'))
    .replace('NOTSUSP_MP', notSuspendedSql('mp.dating_suspended'))
    .replace('CITY_U', cityOkSql('u.city'))
    .replace('CITY_MU', cityOkSql('mu.city'));
const voiceGateBinds = (meId, matchId) =>
  [meId, meId, meId, matchId, meId, meId, meId, meId, meId]; // 97: +u.id<>me
async function datingVoiceGate(env, me, matchId) {
  // 109/6363: Test-Bots nie Dating - weder als Absender noch als
  // Match-Partner, auch nicht mit Alt-Dating-Profil/Match in der DB.
  if (isBotIdentity142(me)) return null; // 142/9678 auch ohne Flag
  try {
    return await env.DB.prepare(voiceGateSql(
      'm.id AS match_id, u.id AS other_id'))
      .bind(...voiceGateBinds(me.id, matchId)).first();
  } catch (e) {
    // profiles/matches-Spalten fehlen (Alt-DB): ehrlich 503 statt
    // Fake-Erfolg oder Gate umgehen.
    return { unavailable: true };
  }
}
const roomVoiceView = (r, meId) => ({
  id: r.id, kind: 'voice', room_id: r.room_id,
  sender_id: r.sender_id, mine: r.sender_id === meId,
  sender: { id: r.sender_id, username: safeUsername(r.sender_username || null),
    // 118/7262: Bot-Absender immer 🤖-erkennbar (auch umbenannt).
    display_name: botDisplay126(r.sender_display_name, r.sender_username, r.sender_is_test_bot),
    avatar_url: safeAvatarUrl(r.sender_avatar_url, r.sender_username),
    is_test_bot: strictBot104(r.sender_is_test_bot) },
  is_test_bot: strictBot104(r.sender_is_test_bot),
  mime: r.mime, byte_size: r.byte_size, duration_ms: r.duration_ms,
  created_at: safeTimestamp(r.created_at),
  client_msg_id: r.sender_id === meId ? (r.client_msg_id || null) : undefined,
  audio_url: `/api/chat-rooms/voice/${r.id}/audio`,
});
const voiceView = (r, meId) => ({
  id: r.id, kind: 'voice', match_id: r.match_id,
  sender_id: r.sender_id, mine: r.sender_id === meId,
  mime: r.mime, byte_size: r.byte_size, duration_ms: r.duration_ms,
  created_at: safeTimestamp(r.created_at), read_at: safeTimestamp(r.read_at),
  audio_url: `/api/chat-rooms/match-voice/${r.id}/audio`,
});

// Snapshot 91 (4561): Freunde-Gate. Freund = Follow beidseitig
// (legacy /friends: mutual), andere Person berechtigt (18-120,
// verifiziert, nicht gesperrt/deaktiviert/suspendiert), kein
// Block in beide Richtungen. Bewusst KEIN Dating-Profil, keine
// Stadt, kein Standort - der ist nur grob im Dating erlaubt.
// Kein Rang/Badge in der Antwort (Admin nicht erkennbar).
const FRIEND_GATE_WHERE = `
   WHERE u.id = ? AND u.id <> ?
     AND ELIGIBLE_U
     AND EXISTS (SELECT 1 FROM follows f1
                  WHERE f1.follower_id=? AND f1.following_id=u.id)
     AND EXISTS (SELECT 1 FROM follows f2
                  WHERE f2.follower_id=u.id AND f2.following_id=?)
     AND NOT EXISTS (SELECT 1 FROM blocks bk
                      WHERE (bk.blocker_id=? AND bk.blocked_id=u.id)
                         OR (bk.blocker_id=u.id AND bk.blocked_id=?))`;
const friendGateBinds = (meId, otherId) =>
  [otherId, meId, meId, meId, meId, meId];
async function friendVoiceGate(env, me, otherId) {
  try {
    return await env.DB.prepare(
      `SELECT u.id AS other_id, u.username, u.display_name,
              u.avatar_url FROM users u` +
      FRIEND_GATE_WHERE.replace('ELIGIBLE_U', eligibleSql('u')))
      .bind(...friendGateBinds(me.id, otherId)).first();
  } catch (e) {
    return { unavailable: true }; // ehrlich 503, kein Fake-Erfolg
  }
}
const friendVoiceView = (r, meId) => ({
  id: r.id, kind: 'voice',
  sender_id: r.sender_id, receiver_id: r.receiver_id,
  mine: r.sender_id === meId,
  sender: { id: r.sender_id, username: safeUsername(r.sender_username || null),
    // 118/7262: Bot-Absender immer 🤖-erkennbar (auch umbenannt).
    display_name: botDisplay126(r.sender_display_name, r.sender_username, r.sender_is_test_bot),
    avatar_url: safeAvatarUrl(r.sender_avatar_url, r.sender_username),
    is_test_bot: strictBot104(r.sender_is_test_bot) },
  is_test_bot: strictBot104(r.sender_is_test_bot),
  mime: r.mime, byte_size: r.byte_size, duration_ms: r.duration_ms,
  created_at: safeTimestamp(r.created_at), read_at: safeTimestamp(r.read_at),
  client_msg_id: r.sender_id === meId ? (r.client_msg_id || null) : undefined,
  audio_url: `/api/chat-rooms/friend-voice/${r.id}/audio`,
});


// ===== 126 TEXT: Textnachrichten wie WhatsApp =====
// Limit: Einzel/Match 1000 Zeichen, Raum 500 (Bestand-CHECK
// chat_room_messages). Moderation ueber moderationBlock
// (classifyText+moderate: Melder-Kontexte nie bestraft,
// CSAM permanent, Haupt-Admin nur blockiert). Genaue
// Koordinaten werden nie gespeichert (Redaktion vor Insert).
const TEXT_MAX = 1000, ROOM_TEXT_MAX = 500;
function textBodyOf(body, max) {
  const vals = ['body', 'text', 'message']
    .map(f => body ? body[f] : undefined)
    .filter(v => v !== undefined && v !== null && v !== '');
  if (!vals.length) return { error: fail(400, 'invalid_text',
    'Bitte eine Nachricht schreiben.') };
  if (vals.some(v => typeof v !== 'string') ||
      new Set(vals.map(v => v.trim())).size > 1)
    return { error: fail(400, 'invalid_text',
      'Widersprüchliche Nachricht.') };
  const raw = rawClean(vals[0]);
  if (!raw) return { error: fail(400, 'invalid_text',
    'Bitte eine Nachricht schreiben.') };
  if (textLen(raw) > max) return { error: fail(400, 'text_too_long',
    `Nachricht zu lang: maximal ${max} Zeichen.`) };
  return { text: redactCoordinatesText(raw), raw };
}
function textClientId(body) {
  const v = body ? body.client_msg_id : undefined;
  if (v === undefined || v === null || v === '') return { id: null };
  if (typeof v !== 'string' || !/^[A-Za-z0-9._:-]{1,64}$/.test(v))
    return { error: fail(400, 'invalid_client_msg_id',
      'Ungültige client_msg_id.') };
  return { id: v };
}
function textOptionViolation(body, allowed) {
  // Bild/Sticker/Standort/Ablauf etc. nie still ignorieren.
  return unknownOption(body, allowed)
    ? fail(400, 'text_option_unsupported',
        'Diese Option gibt es bei Textnachrichten nicht (nur Text oder Sprachnachricht).')
    : null;
}
const textView = (r, meId, extra = {}) => ({
  id: r.id, kind: 'text', sender_id: r.sender_id,
  receiver_id: r.receiver_id ?? null, mine: r.sender_id === meId,
  body: ['warn', 'permanent'].includes(
      classifyText(r.body || '', 'chat').action)
    ? null : redactCoordinatesText(r.body || ''),
  moderated: ['warn', 'permanent'].includes(
    classifyText(r.body || '', 'chat').action),
  sender: r.sender_username !== undefined ? {
    id: r.sender_id, username: safeUsername(r.sender_username || null),
    display_name: botDisplay126(r.sender_display_name,
      r.sender_username, r.sender_is_test_bot),
    avatar_url: safeAvatarUrl(r.sender_avatar_url, r.sender_username),
    is_test_bot: strictBot104(r.sender_is_test_bot) } : undefined,
  is_test_bot: strictBot104(r.sender_is_test_bot),
  read_at: safeTimestamp(r.read_at),
  edited_at: safeTimestamp(r.edited_at), // 155/13128
  edited: !!safeTimestamp(r.edited_at),
  created_at: safeTimestamp(r.created_at),
  client_msg_id: r.sender_id === meId
    ? (r.client_msg_id || null) : undefined,
  ...extra });
async function textRate(env, me) {
  return (await rateLimit(env, me.id, 'text_send', 30, 60)) ||
    (await rateLimit(env, me.id, 'text_send_day', 1000, 86400));
}
// 153/12361: Ziel-Aliase nie still erste Wahl (Text an
// falsche Person, wenn user_id != receiver_id/friend_id).
// Gleicher Wert als Zahl/String ist kein Konflikt.
function targetConflict153(body, fields) {
  const vals = [...new Set(fields
    .filter(f => body && body[f] !== undefined
      && body[f] !== null && body[f] !== '')
    .map(f => String(body[f])))];
  return vals.length > 1;
}
// 153/12361: Doppelte Query-Werte (?user_id=2&user_id=3)
// nie still erste Wahl bei Ziel/Cursor/Limit.
function queryConflict153(url, keys) {
  return keys.some(k => new Set(url.searchParams.getAll(k)).size > 1);
}

// Snapshot 90 (4474/4479): Text/Bild/Begleitfelder und nicht
// existierende Optionen (Ablauf, stumm, anonym ...) nie still
// ignorieren und trotzdem Erfolg melden.
// 97/5172: Leer/null = abwesend, ueberall gleich (flach
// client_msg_id:'' verwarf sonst die verschachtelte Idempotenz,
// user_id:'' das gueltige receiver_id-Ziel).
const pickPresent = (...vals) => vals.find(v =>
  v !== undefined && v !== null && v !== '');
function voiceFields(body) {
  const nested = body.audio && typeof body.audio === 'object' &&
    !Array.isArray(body.audio) ? body.audio : {};
  return {
    nested,
    mime: pickPresent(body.mime, nested.mime),
    data_base64: pickPresent(body.audio_base64, nested.data_base64,
      nested.audio_base64),
    duration_ms: pickPresent(body.duration_ms, nested.duration_ms),
    client_msg_id: pickPresent(body.client_msg_id, nested.client_msg_id),
  };
}
// 97/5177: Unbekannte Optionen nie still ignorieren und Erfolg
// melden (join as_moderator, leave delete_room, Admin delete_user,
// Raum location/private, Block permanent:false ...).
const unknownOption = (body, allowed) => Object.keys(body).some(k =>
  !allowed.includes(k) && body[k] !== undefined && body[k] !== null &&
  body[k] !== false && body[k] !== '');
const optionUnsupported = (what = 'Diese Option gibt es hier nicht.') =>
  fail(400, 'option_unsupported', what + '');
async function emptyBodyViolation(request) {
  const { body, error } = await readBody(request);
  if (error) return error;
  return unknownOption(body, []) ? optionUnsupported() : null;
}
function voiceOnlyViolation(body, opts = {}) {
  // 97/5172: audio als Text/Zahl/Array wurde still ignoriert,
  // wenn daneben flache Voice-Felder standen.
  if (body.audio !== undefined && body.audio !== null &&
      (typeof body.audio !== 'object' || Array.isArray(body.audio)))
    return fail(400, typeof body.audio === 'string' ? 'unsupported_content'
      : 'invalid_voice',
      'Hier geht nur Sprachnachricht. Text wurde nicht gesendet.');
  // 96/5072: Ziel-/Feld-Konflikte nie still aufloesen (Voice an
  // falsche Person / type='text' hinter kind='voice' / flach
  // gegen verschachtelt). opts.targets = erlaubte Ziel-Felder.
  {
    const nested0 = body.audio && typeof body.audio === 'object' &&
      !Array.isArray(body.audio) ? body.audio : {};
    const present = (o, f) => o[f] !== undefined && o[f] !== null &&
      o[f] !== '';
    if (opts.targets) {
      const stray = ['user_id', 'receiver_id', 'friend_id',
        'match_id', 'room_id'].filter(f => present(body, f) &&
          !opts.targets.includes(f));
      if (stray.length) return fail(400, 'voice_option_unsupported',
        'Diese Ziel-Angabe passt hier nicht.');
      const vals = [...new Set(opts.targets.filter(f => present(body, f))
        .map(f => String(body[f])))];
      if (vals.length > 1) return fail(400, 'voice_target_conflict',
        'Widersprüchliche Ziel-Angaben.');
      if (opts.roomId !== undefined && present(body, 'room_id') &&
          posInt(body.room_id) !== opts.roomId)
        return fail(400, 'voice_target_conflict',
          'Raum-Angabe passt nicht zum Raum.');
    }
    const pairs = [['mime', 'mime'], ['duration_ms', 'duration_ms'],
      ['client_msg_id', 'client_msg_id']];
    for (const [bf, nf] of pairs)
      if (present(body, bf) && present(nested0, nf) &&
          String(body[bf]).toLowerCase() !==
            String(nested0[nf]).toLowerCase())
        return fail(400, 'voice_field_conflict',
          'Widersprüchliche Angaben zur Sprachnachricht.');
    const flatData = present(body, 'audio_base64') ? body.audio_base64 : null;
    const nestData = [nested0.data_base64, nested0.audio_base64]
      .filter(v => v !== undefined && v !== null && v !== '');
    if (new Set(nestData).size > 1 ||
        (flatData !== null && nestData.some(v => v !== flatData)))
      return fail(400, 'voice_field_conflict',
        'Widersprüchliche Angaben zur Sprachnachricht.');
  }
  const nested = body.audio && typeof body.audio === 'object' &&
    !Array.isArray(body.audio) ? body.audio : {};
  const has = (o, f) => o[f] !== undefined && o[f] !== null &&
    String(o[f]).trim() !== '';
  // 93/4773: CamelCase-/Titel-/Dateiname-Varianten und
  // Reaktion/Antwort/Weiterleitung/Mentions wurden still
  // ignoriert und die Voice als Erfolg gemeldet.
  if (['body', 'text', 'message', 'caption', 'comment', 'content',
       'transcript', 'transcription', 'subtitle', 'subtitles',
       'bodyText', 'messageText', 'captionText', 'commentText',
       'transcriptText', 'voiceTranscript', 'title', 'description',
       'filename', 'fileName', 'name', 'reaction', 'emoji',
       'reply_to', 'replyTo', 'reply_to_id', 'replyToId', 'quote',
       'quoted_id', 'forwarded_from', 'forwardedFrom', 'forward',
       'mentions', 'mention', 'hashtags',
       // 95/4972: Snake-/Kurz-/Meta-Textvarianten gingen still durch.
       'body_text', 'message_text', 'caption_text', 'comment_text',
       'transcript_text', 'subtitle_text', 'speech_text',
       'spoken_text', 'plain_text', 'rich_text', 'body_html',
       'text_body', 'alt_text', 'altText', 'aria_label', 'label',
       'subject', 'note', 'notes', 'summary', 'html', 'markdown',
       'msg', 'txt', 'voice_text', 'metadata', 'meta', 'extra']
        .some(f => has(body, f) || has(nested, f)) ||
      (body.image !== undefined && body.image !== null) ||
      (nested.image !== undefined && nested.image !== null))
    return fail(400, 'unsupported_content',
      'Text bitte als eigene Nachricht im Chat senden, Bild geht hier nicht.');
  // 91/4566: kind/type='text'/'image'..., Sticker/GIF/Datei/
  // Anhang und Standortfelder wurden still ignoriert und die
  // Voice trotzdem als Erfolg gemeldet. Ehrlich ablehnen;
  // kind/type='voice' bleibt erlaubt. Koordinaten nie senden/
  // speichern (Standort nur grob im Dating, nicht im Chat).
  // 96/5072: ALLE kind/type-Felder pruefen, nicht nur das erste
  // (kind='voice' + type='text' ging als Voice durch).
  const kindVals = ['kind', 'type', 'message_type', 'messageType',
    'content_type', 'contentType', 'media_type', 'mediaType']
    .flatMap(f => [body[f], nested[f]])
    .filter(v => v !== undefined && v !== null && v !== '');
  if (kindVals.some(v => String(v).trim().toLowerCase() !== 'voice'))
    return fail(400, 'unsupported_content',
      'Text bitte als eigene Nachricht im Chat senden, Bild geht hier nicht.');
  if (['sticker', 'sticker_id', 'stickerId', 'gif', 'gif_url', 'gifUrl',
       'file', 'file_url', 'fileUrl', 'attachment', 'attachments',
       'video', 'video_url', 'videoUrl', 'photo', 'photo_url',
       'photoUrl', 'image_url', 'imageUrl', 'images',
       'location', 'location_name', 'locationName', 'geo', 'gps',
       'geolocation', 'position', 'latitude', 'longitude', 'lat',
       'lon', 'lng', 'coords', 'coordinates', 'place', 'poll',
       'poll_id', 'link', 'url', 'link_url', 'linkUrl']
        .some(f => (body[f] !== undefined && body[f] !== null &&
                    body[f] !== false && body[f] !== '') ||
                   (nested[f] !== undefined && nested[f] !== null &&
                    nested[f] !== false && nested[f] !== '')))
    return fail(400, 'unsupported_content',
      'Das geht hier nicht. Text oder Sprachnachricht kannst du im Chat senden.');
  if (['expires_at', 'expiresAt', 'expire_at', 'delete_after',
       'deleteAfter', 'delete_after_read', 'deleteAfterRead',
       'ttl_seconds', 'ttlSeconds', 'self_destruct', 'selfDestruct',
       'view_once', 'viewOnce', 'silent', 'anonymous', 'hide_sender',
       'hideSender', 'hide_read_receipt', 'hideReadReceipt',
       'mark_unread', 'markUnread'].some(f =>
         body[f] !== undefined && body[f] !== null && body[f] !== false))
    return fail(400, 'voice_option_unsupported',
      'Diese Option gibt es bei Sprachnachrichten nicht.');
  // 95/4972: Allowlist statt endloser Blocklist - unbekannte
  // Felder (Waveform/Filter/Effekt/...) nie still ignorieren
  // und Erfolg melden. Leer/null/false bleibt harmlos.
  const allowedBody = new Set(['user_id', 'receiver_id', 'friend_id',
    'match_id', 'room_id', 'client_msg_id', 'audio', 'audio_base64',
    'mime', 'duration_ms', 'kind', 'type', 'message_type',
    'messageType', 'content_type', 'contentType', 'media_type',
    'mediaType']);
  const allowedNested = new Set(['mime', 'data_base64',
    'audio_base64', 'duration_ms', 'client_msg_id', 'kind', 'type']);
  const unknown = (o, allowed) => Object.entries(o).some(([k, v]) =>
    !allowed.has(k) && v !== undefined && v !== null &&
    v !== false && v !== '');
  if (unknown(body, allowedBody) || unknown(nested, allowedNested))
    return fail(400, 'voice_option_unsupported',
      'Diese Option gibt es bei Sprachnachrichten nicht.');
  return null;
}


// Snapshot 92 (4671/4672): Blockieren + Voice-Melden zentral.
// Block beendet Match/Follow/Swipes/Einladungen (wie blocks-POST,
// best-effort je Tabelle). Kein Fake: Erfolg erst nach DB-Insert.
async function blockUser(env, meId, targetId) {
  const r = await env.DB.prepare(
    'INSERT OR IGNORE INTO blocks (blocker_id,blocked_id) VALUES (?,?)')
    .bind(meId, targetId).run();
  for (const [sql, binds] of [
    // 95/4975: Alt-Matches ohne a<b-Ordnung blieben aktiv;
    // ohne unmatched_by-Spalte scheiterte das ganze Update.
    ['UPDATE matches SET unmatched_at=CURRENT_TIMESTAMP,unmatched_by=? WHERE ((user_a_id=? AND user_b_id=?) OR (user_a_id=? AND user_b_id=?)) AND unmatched_at IS NULL', [meId, meId, targetId, targetId, meId]],
    ['UPDATE matches SET unmatched_at=CURRENT_TIMESTAMP WHERE ((user_a_id=? AND user_b_id=?) OR (user_a_id=? AND user_b_id=?)) AND unmatched_at IS NULL', [meId, targetId, targetId, meId]],
    ['DELETE FROM follows WHERE (follower_id=? AND following_id=?) OR (follower_id=? AND following_id=?)', [meId, targetId, targetId, meId]],
    ['DELETE FROM follow_requests WHERE (requester_id=? AND target_id=?) OR (requester_id=? AND target_id=?)', [meId, targetId, targetId, meId]],
    ['DELETE FROM swipes WHERE (from_user_id=? AND to_user_id=?) OR (from_user_id=? AND to_user_id=?)', [meId, targetId, targetId, meId]],
    ['DELETE FROM chat_room_invites WHERE (user_id=? AND invited_by=?) OR (user_id=? AND invited_by=?)', [meId, targetId, targetId, meId]],
    [`DELETE FROM chat_room_join_requests WHERE (user_id=? AND room_id IN (SELECT id FROM chat_rooms WHERE creator_id=?))
        OR (user_id=? AND room_id IN (SELECT id FROM chat_rooms WHERE creator_id=?))`,
      [meId, targetId, targetId, meId]],
  ]) {
    try { await env.DB.prepare(sql).bind(...binds).run(); }
    catch (e) { /* Tabelle fehlt in Alt-DB */ }
  }
  return !!(r.meta && r.meta.changes);
}
// 93/4772: Audit ist Pflicht, kein Best-effort - Fehler wird
// gemeldet (false), Aufrufer liefern dann kein Audio/keinen
// Fake-Erfolg. Vorher wurde er still geschluckt.
async function auditVoiceReport(env, reportId, actorId, action, oldS, newS) {
  try {
    const r = await env.DB.prepare(
      `INSERT INTO voice_report_audit
         (report_id,actor_id,action,old_status,new_status) VALUES (?,?,?,?,?)`)
      .bind(reportId, actorId, action, oldS || null, newS || null).run();
    return !!(r.meta && r.meta.changes);
  } catch (e) {
    console.error('voice report audit', e && e.message);
    return false;
  }
}
const voiceAuditUnavailable = () => fail(503, 'voice_audit_unavailable',
  'Meldung gerade nicht möglich. Bitte erneut versuchen.',
  { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 }); // 109/6367
// Kern fuer alle Voice-Meldungen (Raum/Dating/Freunde inkl.
// Raum-Report mit voice_id). target bereits berechtigt geprueft.
async function reportVoiceCore(env, me, target, reason, details, wantBlock) {
  const r = await env.DB.prepare(
    `INSERT OR IGNORE INTO voice_reports
       (reporter_id,reported_user_id,context,voice_id,room_id,match_id,reason,details)
     VALUES (?,?,?,?,?,?,?,?)`)
    .bind(me.id, target.senderId, target.context, target.voiceId,
          target.roomId || null, target.matchId || null, reason, details).run();
  const inserted = !!(r.meta && r.meta.changes);
  let reportId = inserted ? r.meta.last_row_id : null;
  let centralReportId = null;
  if (!inserted) {
    const dup = await env.DB.prepare(
      `SELECT id,central_report_id FROM voice_reports
        WHERE reporter_id=? AND context=? AND voice_id=?
          AND status IN ('open','reviewing') LIMIT 1`)
      .bind(me.id, target.context, target.voiceId).first().catch(() => null);
    // 93/4779: kein Fake-Erfolg ohne echte Meldung (z. B. Insert
    // per Constraint ignoriert, aber keine offene Meldung da).
    if (!dup) return fail(503, 'report_unavailable',
      'Meldung gerade nicht möglich. Bitte erneut versuchen.',
      { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 }); // 109/6367
    reportId = dup.id;
    centralReportId = dup.central_report_id || null;
  }
  if (inserted) {
    if (!(await auditVoiceReport(env, reportId, me.id, 'created', null, 'open'))) {
      // Ohne Audit keine Meldung behaupten: Zeile zuruecknehmen.
      await env.DB.prepare('DELETE FROM voice_reports WHERE id=?')
        .bind(reportId).run().catch(() => {});
      return voiceAuditUnavailable();
    }
    try {
      const cr = await env.DB.prepare(
        `INSERT INTO reports (reporter_id,reported_id,context,reason,details)
         VALUES (?,?,?,?,?) RETURNING id`)
        .bind(me.id, target.senderId,
              target.context === 'dating' ? 'dating' : 'chat', reason,
              (`[Sprachnachricht ${target.context} #${target.voiceId}]` +
               (details ? ' ' + details : '')).slice(0, 1000)).first();
      centralReportId = cr ? cr.id : null;
      if (centralReportId)
        await env.DB.prepare(
          'UPDATE voice_reports SET central_report_id=? WHERE id=?')
          .bind(centralReportId, reportId).run().catch(() => {});
    } catch (e) { centralReportId = null; /* Admin-Queue bleibt echt */ }
  }
  let blocked = false;
  if (wantBlock) {
    blocked = await blockUser(env, me.id, target.senderId);
    // Audit nur bei wirklich neuem Block (kein Audit-Spam bei
    // Wiederholung), dafuer dann Pflicht.
    if (blocked && !(await auditVoiceReport(env, reportId, me.id,
        'blocked_sender', null, null)))
      return json({ ok: false, code: 'voice_audit_unavailable',
        error: 'Blockiert, aber die Meldung konnte nicht vollständig gespeichert werden.',
        reported: true, report_id: reportId, blocked_sender: true }, 503);
  }
  return json({ ok: true, reported: true, duplicate: !inserted,
    report_id: reportId, admin_queue: true,
    central_report_id: centralReportId,
    // 95/4974: Ziel-IDs echt zurueckmelden (Client prueft, ob
    // die Antwort diese Voice/Person meint, statt blind Erfolg).
    context: target.context, voice_id: target.voiceId,
    room_id: target.roomId || null, match_id: target.matchId || null,
    reported_user_id: target.senderId,
    blocked_sender: !!wantBlock,
    block_duplicate: !!wantBlock && !blocked },
    inserted ? 201 : 200);
}
// target: {context, voiceId, senderId, roomId?, matchId?} bereits
// berechtigt geprueft (Teilnehmer/Mitglied, nicht eigene Voice).
async function reportVoice(env, me, request, target) {
  const rl = (await rateLimit(env, me.id, 'report', 3, 60)) ||
             (await rateLimit(env, me.id, 'report_day', 10, 86400));
  if (rl) return rl;
  const { body, error } = await readBody(request);
  if (error) return error;
  const reason = REPORT_REASONS.includes(body.reason) ? body.reason : null;
  if (!reason) return fail(400, 'invalid_reason', 'Ungültiger Meldegrund.');
  const detailsRaw = body.details === undefined || body.details === null
    ? null : rawClean(body.details);
  if (detailsRaw === null && body.details !== undefined && body.details !== null)
    return fail(400, 'invalid_details', 'Ungültige Ergänzung.');
  if (detailsRaw !== null && textLen(detailsRaw) > 500)
    return fail(400, 'invalid_details', 'Ergänzung: maximal 500 Zeichen.');
  // 95/4974: block-Aliase nicht still ignorieren (Meldung ohne
  // den gewollten Block), unbekannte Optionen ehrlich ablehnen.
  const blockFields = ['block', 'block_sender', 'block_user',
    'also_block'];
  for (const f of blockFields)
    if (body[f] !== undefined && typeof body[f] !== 'boolean')
      return fail(400, 'invalid_block', 'block muss true oder false sein.');
  // 96/5078: block:false + block_sender:true widerspricht sich -
  // nie trotzdem blockieren.
  if (blockFields.some(f => body[f] === true) &&
      blockFields.some(f => body[f] === false))
    return fail(400, 'invalid_block',
      'Widersprüchliche Block-Angaben.');
  if (Object.keys(body).some(k => !['reason', 'details',
      ...blockFields].includes(k) && body[k] !== undefined &&
      body[k] !== null && body[k] !== false && body[k] !== ''))
    return fail(400, 'report_option_unsupported',
      'Diese Option gibt es beim Melden nicht.');
  const details = detailsRaw ? [...redactCoordinatesText(detailsRaw)].slice(0, 500).join('') : null; // 97/5175 Redaktion kann verlaengern
  return reportVoiceCore(env, me, target, reason, details,
    blockFields.some(f => body[f] === true));
}
async function blockVoiceSender(env, me, request, senderId) {
  // 95/4974: Dauer/Mute-Optionen nicht still ignorieren und
  // trotzdem dauerhaft blockieren.
  const { body, error } = await readBody(request);
  if (error) return error;
  // 97/5177: {block:false} blockierte trotzdem.
  const blockFields = ['block', 'block_sender', 'block_user', 'also_block'];
  if (blockFields.some(f => body[f] === false) ||
      unknownOption(body, blockFields))
    return fail(400, 'block_option_unsupported',
      'Blockieren gilt, bis du es aufhebst.');
  const rl = await rateLimit(env, me.id, 'block', 20, 60);
  if (rl) return rl;
  const inserted = await blockUser(env, me.id, senderId);
  return json({ ok: true, blocked_user_id: senderId, duplicate: !inserted });
}

// ---------- Handler ----------
// 97/5180: Alt-Voice-Zeilen, deren Audio ohnehin 404 gibt
// (falscher MIME/Dauer/Groesse), nicht in Listen zeigen.
const validVoiceSql = (a) =>
  `${a}mime IN ('audio/webm','audio/ogg','audio/mp4') AND ` +
  `${a}duration_ms BETWEEN 500 AND 120000 AND ` +
  `${a}byte_size BETWEEN 512 AND 1000000`;

async function handleChatRoomsInner(request, env, path) {
  const url = new URL(request.url);
  let p = typeof path === 'string' && path ? path : url.pathname;
  p = p.split('?')[0].replace(/^\/+/, '').replace(/^api\//i, '')
    .replace(/\/+$/, '').replace(/^chat_rooms(?=\/|$)/i, 'chat-rooms');
  if (!/^chat-rooms(\/|$)/i.test(p))
    return fail(404, 'not_found', 'Route nicht gefunden');
  const rest = p.length === 'chat-rooms'.length ? ''
    : p.slice('chat-rooms/'.length);
  // 96/5071 + 97/5171: Routen-Worte case-/Underscore-insensitiv
  // (friend_voice/nachricht war 404 statt ehrlich voice_only;
  // legitime Aliase join_request/user_search laufen gleich).
  // 102/5672: Segmente %-dekodieren (%2f trennt wie /), sonst
  // war %74ext generisch 404 statt voice_only und %76oice
  // unerreichbar, obwohl users/<name> kodiert schon ging.
  const seg = rest ? rest.split('/').flatMap(x => {
      for (let i = 0; i < 8; i++) { // 111/6580 8-fach kodiert wie Router/Firewall (107: 3)
        try { const d = decodeURIComponent(x); if (d === x) break; x = d; }
        catch (e) { break; } }
      return x.split(/[\\/]/); // 103 Backslash trennt wie /
    }).map(x => x.normalize('NFKC').toLowerCase()
      .split(';')[0].replace(/\.+$/, '') // 103 text;foo/text.
      .replace(/_/g, '-').replace(/\+/g, '-')) // 103 send+text/friend+voice
      .filter(Boolean) : [];
  const method = request.method.toUpperCase();
  // 124/7870: doppelte Chatlisten-Aliase komplett geloescht
  // (Kern ist nur whatsapp), ehrlich 410 auch ohne DB/Auth.
  if (['chatliste', 'chat-liste', 'chatlist', 'inbox', 'threads',
       'conversations', 'gespraeche'].includes(seg[0])
      || (seg[0] === 'whatsapp' && seg.length === 2
        && ['list', 'chats', 'inbox', 'threads', 'chatliste',
            'chat-liste', 'conversations'].includes(seg[1]))) // 125/7960
    return fail(410, 'feature_removed',
      'Entfernt. Chatliste: whatsapp.');
  // 127/8186: Geloeschte Bereiche auch direkt ehrlich 410
  // statt 404 (Router ist erste Schicht, Handler gleich).
  // 135/8974: alle geloeschten Bereiche auch direkt 410
  // (yt-music/face-filter/filters-pack/my-feed/fyp/zoom/
  // teams/webex/social-login/captcha/own-videos/posts/
  // highlights/comments/media/like + chat-rooms/<gone>).
  const goneSeg135 = seg[0] === 'chat-rooms' ? seg[1] : seg[0];
  if (/^(youtube|you-tube|yt|yt-music|ytube|y0utube|youtub3|filter|filters|face-filter|filters-pack|filter-pack|template-pack|vorlagen|templates|effects|effekte|videos?|own-videos|my-videos|feed|my-feed|newsfeed|news-feed|discover-feed|foryou|fyp|create|create-menu|creator|creator-studio|videochat|video-chat|videocall|zoom|zoom-meeting|teams|teams-call|microsoft-teams|google-meet|webex|skype|facetime|social|social-login|oauth|oauth2|oauth-google|sso|google-login|facebook-login|login-google|captcha|turnstile|upload|media|studio|shorts|shorts-app|reels|stories|posts|highlights|comments|like|explore|nearby-(users?|people|persons?|profiles?|members?)|(users?|people|profiles?)-nearby|in-der-naehe|umkreis|suchradius|radius|gps|standort|location|koordinaten)\d*$/.test(goneSeg135 || ''))
    return fail(410, 'feature_removed', 'Entfernt.');
  // 135: Gone auch als Segment (me/feed, live/filter,
  // profile/videos, login/google, ytube-music); Kern
  // whatsapp/* + friend/match-voice|text bleibt echt.
  if (!['whatsapp', 'friend-voice', 'match-voice',
        'friend-text', 'match-text'].includes(seg[0])
      && (seg.some(x => ['youtube', 'yt', 'filter', 'filters',
            'feed', 'create', 'videos', 'video', 'posts',
            'highlights', 'stories', 'reels', 'shorts',
            'explore', 'studio', 'upload', 'media',
            'videochat', 'social', 'oauth', 'sso', 'captcha',
            'zoom', 'skype', 'teams', 'webex', 'comments',
            'like', 'likes', 'creator', 'templates',
            'vorlagen'].includes(x)
            || /^(ytube|youtube|yt)-/.test(x)
            || /^(google|facebook|apple|tiktok|instagram|microsoft|github|discord|x)-login\d*$/.test(x))
        || /^(login|auth|signin|sign-in|loginwith|signinwith)-?(google|facebook|apple|tiktok|instagram|microsoft|github|discord|x|social)/.test(seg.join('-'))))
    return fail(410, 'feature_removed', 'Entfernt.');
  // 135/8980: Support/Bug + Anruf-Hinweis vor DB/Auth
  // ehrlich (war 503 ohne DB statt 404/400 mit Weg).
  if (['support', 'bug', 'bug-reports', 'bug-report',
        'fehlerdatei', 'fehlerliste'].includes(seg[0])
      || (seg[0] === 'whatsapp'
        && ['support', 'bug', 'bug-reports', 'bug-report',
            'fehlerdatei', 'fehlerliste'].includes(seg[1])))
    return fail(404, 'support_not_chat',
      'Bitte Support in der App nutzen.');
  if (['call', 'anruf', 'videoanruf'].includes(seg[0])
      || (seg[0] === 'whatsapp' && ['call', 'anruf',
        'videoanruf', 'telefon', 'voice-call', 'video-call']
        .includes(seg[1])))
    return fail(400, 'call_dating_only', 'Anrufe nur im Dating-Match.');

  const TEXT_SEGS = ['text', 'message', 'messages', 'comment',
    'comments', 'image', 'images', 'sticker', 'gif', 'location',
    'poll', 'reaction', 'reactions', 'photo', 'video', 'file',
    'attachment', 'chat', 'send', 'reply', 'replies', 'react',
    'typing', 'note', 'notes', 'caption', 'transcript', 'standort',
    'emoji', 'link', 'url', 'share', 'forward', 'quote', 'mention',
    'subtitle', 'translation',
    // 97/5171: deutsche/Standort-Varianten ehrlich voice_only.
    'nachricht', 'nachrichten', 'textnachricht', 'bild', 'bilder',
    'foto', 'fotos', 'kommentar', 'kommentare', 'anhang', 'datei',
    'umfrage', 'reaktion', 'reaktionen', 'ort', 'gps', 'geo',
    'geolocation', 'position', 'adresse', 'uebersetzung',
    'untertitel', 'weiterleitung', 'antwort', 'antworten',
    'schreiben', 'schrift', 'tippen', 'sprachtext',
    // 107/6177: deutsche/Standort-/Datei-Varianten ehrlich.
    'transkript', 'karte', 'karten', 'map', 'maps', 'kontakt',
    'contact', 'vcard', 'dokument', 'document', 'schriftlich',
    'texten', 'chatten', 'diktat', 'beschriftung', 'standortteilen',
    // 111/6580: Standort-/Text-Varianten ehrlich voice_only
    // statt 404 (Router-410 bleibt erste Schicht).
    'koordinaten', 'coordinate', 'coordinates', 'coords', 'lat',
    'lon', 'lng', 'latitude', 'longitude', 'wohnort', 'heimatort',
    'aufenthaltsort', 'lokation', 'ortung', 'locate', 'whereami',
    'textnachrichten', 'privatnachricht', 'privatnachrichten',
    'kurznachricht', 'chatnachricht', 'textmessage', 'sendmessage',
    'sendtext', 'beitrag', 'beitraege', 'eintrag', 'dm', 'post',
    'story', 'stories', 'status'];
  // 126 TEXT: Text geht in Chat/Dating - voice_only nur noch
  // fuer Inhalte, die es hier wirklich nicht gibt (Bild/
  // Sticker/Standort in Text-/Voice-Endpunkten).
  const voiceOnlyErr = () => fail(400, 'unsupported_content',
    'Das geht hier nicht. Text oder Sprachnachricht kannst du im Chat senden.');
  // Kanonische Text-Routen (126): Einzel/Match/Raum echt.
  const canonicalText126 =
    (['friend-text', 'match-text'].includes(seg[0]) &&
      (seg.length === 1 ||
       (seg.length === 2 && seg[1] === 'read') ||
       (seg.length === 2 && posInt(seg[1])) ||
       (seg.length === 3 && posInt(seg[1]) && seg[2] === 'edit'))) ||
    (['friend-voice', 'match-voice'].includes(seg[0]) &&
      seg.length === 2 && seg[1] === 'text') ||
    (posInt(seg[0]) && ['messages', 'text'].includes(seg[1]) &&
      seg.length === 2);
  // 101/5575: Bindestrich-Teile zaehlen (send-text, text-message,
  // nachricht-senden war 404 statt voice_only).
  const segText = x => !!x && x.split('-').some(t => TEXT_SEGS.includes(t));
  const isTextRoute =
    segText(seg[0]) ||
    (['friend-voice', 'match-voice'].includes(seg[0]) &&
      seg.length >= 2 && seg.slice(1).some(segText) &&
      !(seg.length === 3 && ['report', 'block'].includes(seg[2]))) ||
    (seg[0] === 'voice' && seg.length >= 2 &&
      seg.slice(1).some(segText)) ||
    (posInt(seg[0]) && seg[1] === 'messages') ||
    (posInt(seg[0]) && seg[1] === 'voice' && seg.length >= 3 &&
      seg.slice(2).some(segText)) ||
    (['whatsapp'].includes(seg[0]) && // 124 Aliase oben 410
      seg.length >= 2 && seg.slice(1).some(segText) &&
      !(seg.length === 2 && seg[1] === 'poll')) || // 114 poll!=Umfrage
    (posInt(seg[0]) && segText(seg[1]));
  // 111/6580: Text-Route ehrlich voice_only auch ohne DB/Auth
  // (war pauschal 503); Alt-Liste/Bild + eigene Nachricht
  // loeschen (DELETE :id/messages/:id) bleiben echt.
  if (['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].includes(method)
      && isTextRoute && !canonicalText126
      && !(posInt(seg[0]) && seg[1] === 'messages'
        && (method === 'GET'
          || (method === 'DELETE' && seg.length === 3 && posInt(seg[2])))))
    return voiceOnlyErr();
  if (!env || !env.DB) return fail(503, 'temporarily_unavailable', 'Gerade nicht möglich. Bitte erneut versuchen.',
    { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 }); // 88/4269 + 109/6367
  if (method !== 'GET' && method !== 'POST' && method !== 'DELETE') {
    // 96/5071: Text per PUT/PATCH ehrlich voice_only statt 405.
    if ((method === 'PUT' || method === 'PATCH') &&
        (isTextRoute || ['friend-voice', 'match-voice', 'voice']
          .includes(seg[0])))
      return fail(405, 'method_not_allowed',
        'Text senden geht per POST im Chat.');
    return fail(405, 'method_not_allowed', 'Methode nicht erlaubt.');
  }
  if (method !== 'GET' && !csrfOk(request, env))
    return fail(403, 'csrf', 'Anfrage abgelehnt. Bitte App neu laden.');

  // Snapshot 56 (KI9): DB-Fehler ehrlich 503 statt 500 ueber Router.
  let auth;
  try {
    await ensureChatRoomTables(env);
    auth = await requireAdult(request, env);
  } catch (e) {
    // 103/5774: Ensure-/DB-Fehler nicht vor Auth melden -
    // ohne Login ehrlich 401 statt pauschal 503 'Gerade
    // nicht moeglich' (Live-Muster), mit Login ehrlich 503.
    try { auth = await requireAdult(request, env); }
    catch (e2) { auth = null; }
    if (auth && auth.error) return auth.error;
    console.error('chat-rooms db', e && e.message);
    return fail(503, 'temporarily_unavailable', 'Gerade nicht möglich. Bitte erneut versuchen.',
      { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 }); // 88/4269 + 109/6367
  }
  if (auth.error) return auth.error;
  const me = auth.user;

  // 96/5071: Tiefe Text-Varianten (friend-voice/:id/text,
  // :id/messages/:id, :id/voice/:id/text) ehrlich voice_only
  // statt generisch 404. Report/Block/Audio/Loeschen bleiben.
  if ((method === 'POST' || method === 'DELETE') && isTextRoute &&
      !canonicalText126 &&
      !(posInt(seg[0]) && seg[1] === 'messages' &&
        ((method === 'POST' && seg.length === 2) ||
         (method === 'DELETE' && seg.length === 3 && posInt(seg[2])))))
    return voiceOnlyErr();
  // 106/6079: Text-Route auch per GET ehrlich voice_only statt
  // 404 (friend-voice/text, voice/:id/text, :id/voice/:id/text).
  // Alt-Nachrichten-Liste/Bild (:id/messages...) bleibt lesbar.
  if (method === 'GET' && isTextRoute && !canonicalText126 &&
      !(posInt(seg[0]) && seg[1] === 'messages'))
    return voiceOnlyErr();
  // 106/6079: Text-/Standort-Query an Voice-GET nie still
  // ignorieren (?text=... an friend-voice-Liste war Erfolg).
  if (method === 'GET' &&
      (['friend-voice', 'match-voice', 'voice'].includes(seg[0]) ||
       (posInt(seg[0]) && seg[1] === 'voice'))) {
    for (const k of url.searchParams.keys()) {
      // 107/6177: CamelCase normalisieren (bodyText/locationName/
      // latLng gingen still durch) + Koordinaten-/Stadt-Keys.
      const nk = k.replace(/([a-z0-9])([A-Z])/g, '$1_$2')
        .toLowerCase().replace(/[-.]/g, '_'); // 111/6580 location.name
      // 111/6580: Token-Check (textMessage/gpsCoords/homeTown
      // gingen still durch); Pagination-Tokens bleiben frei.
      const nkTokens = nk.split('_');
      if (nkTokens.some(t => ['text', 'body', 'message', 'caption',
            'comment', 'location', 'standort', 'ort', 'wohnort',
            'heimatort', 'city', 'stadt', 'town', 'village',
            'gemeinde', 'gps', 'geo', 'geolocation', 'position',
            'adresse', 'address', 'lat', 'lon', 'lng', 'latitude',
            'longitude', 'coords', 'coordinates', 'koordinaten',
            'place', 'venue', 'transcript', 'transkript',
            'nachricht', 'bild', 'image', 'sticker', 'emoji',
            'karte', 'map', 'distance', 'entfernung'].includes(t)) ||
          ['text', 'body', 'body_text', 'message', 'message_text',
           'caption', 'comment', 'location', 'location_name',
           'standort', 'ort', 'wohnort', 'city', 'stadt',
           'gps', 'geo', 'geolocation', 'position', 'adresse',
           'lat', 'lon', 'lng', 'lat_lng', 'latitude', 'longitude',
           'coords', 'coordinates', 'koordinaten', 'place',
           'transcript', 'transkript', 'nachricht', 'bild', 'image',
           'sticker', 'emoji', 'karte', 'map'].includes(nk) ||
          (['kind', 'type', 'message_type', 'content_type',
            'media_type'].includes(nk) &&
           String(url.searchParams.get(k)).toLowerCase() !== 'voice'))
        return fail(400, 'unsupported_content',
          'Text bitte im Chat als Nachricht senden, nicht als Zusatz zur Sprachnachricht.');
    }
  }
  // 97/5171: Query-Optionen an Mutationen nie still ignorieren
  // (kind=text/silent/expires_at/user_id-Konflikt an Voice-POST,
  // block=true an Report, visibility=private an Raum-Erstellung
  // meldeten Erfolg ohne die Option). Frontend sendet keine
  // Query an Mutationen; v/_ als Cache-Buster bleibt harmlos.
  if (method === 'POST' || method === 'DELETE') {
    const qKeys = [...url.searchParams.keys()]
      .filter(k => !['v', '_'].includes(k.toLowerCase()));
    if (qKeys.length) {
      const textKey = qKeys.some(k => {
        const nk = k.toLowerCase().replace(/-/g, '_');
        return ['text', 'body', 'body_text', 'message', 'message_text',
          'caption', 'comment', 'location', 'standort', 'ort', 'gps',
          'geo', 'geolocation', 'position', 'adresse', 'lat', 'lon',
          'lng', 'latitude', 'longitude', 'transcript', 'nachricht',
          'bild', 'image', 'sticker', 'emoji', 'kind', 'type',
          'message_type', 'content_type', 'media_type'].includes(nk) &&
          !((nk === 'kind' || nk === 'type' ||
             nk.endsWith('_type')) &&
            String(url.searchParams.get(k)).toLowerCase() === 'voice');
      });
      return textKey ? voiceOnlyErr()
        : fail(400, 'query_option_unsupported',
            'Diese Option gibt es hier nicht.');
    }
  }

  // 126/8066: Support/Bug ist Kern, aber kein Chat - Text
  // dort bleibt erlaubt (app.js /api/support/bug-reports,
  // Bot-Support-Meldungen sieht nur Haupt-Admin), hier
  // ehrlich 404 statt voice_only/503 und nichts gesendet.
  if (['support', 'bug', 'bug-reports', 'bug-report',
        'fehlerdatei', 'fehlerliste'].includes(seg[0])
      || (seg[0] === 'whatsapp'
        && ['support', 'bug', 'bug-reports', 'bug-report',
            'fehlerdatei', 'fehlerliste'].includes(seg[1])))
    return fail(404, 'support_not_chat',
      'Bitte Support in der App nutzen.');
  // 126/8066: Anruf nur Dating-Match (app.js matches/:id/
  // call/*), Gruppe/Einzel/Bot nie - ehrlich 400 statt 404.
  if (['call', 'anruf', 'videoanruf'].includes(seg[0])
      || (seg[0] === 'whatsapp' && ['call', 'anruf',
        'videoanruf', 'telefon', 'voice-call', 'video-call']
        .includes(seg[1])))
    return fail(400, 'call_dating_only',
      'Anrufe nur im Dating-Match.');

  // ----- 114/6861-6863 WhatsApp-Chatliste -----
  // GET    whatsapp?limit=&type=group|direct|dating
  // GET    whatsapp/poll (wie Liste, ETag/304 leicht)
  // POST   whatsapp/groups {name,description?,member_ids[],client_room_id?}
  // POST   whatsapp/direct {user_id}  (nur gegenseitige Freunde)
  // POST   whatsapp/read {type,id}    (group|direct|dating)
  // Senden/Hoeren: Gruppe POST/GET :roomId/voice, Einzel
  // friend-voice, Dating match-voice + Anruf app.js
  // /api/matches/:id/call/signal|signals. Nur Voice.
  if (seg[0] === 'whatsapp') { // 124 nur Kern-Chatliste
    const waUnavailable = () => fail(503, 'chat_list_unavailable',
      'Chatliste gerade nicht verfügbar. Bitte erneut versuchen.',
      { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 });
    const waPerson = (id, username, display, avatar, bot, role) => ({
      id, username: safeUsername(username),
      display_name: botDisplay126(display, username, bot),
      avatar_url: safeAvatarUrl(avatar, username),
      is_test_bot: strictBot104(bot),
      ...(role ? { role } : {}) });
    const waLastVoice = (r, audioUrl) => r.last_voice_id ? {
      id: r.last_voice_id, kind: 'voice', sender_id: r.last_sender_id,
      mine: r.last_sender_id === me.id, mime: r.last_mime,
      duration_ms: r.last_duration_ms,
      created_at: safeTimestamp(r.last_voice_at),
      audio_url: audioUrl(r.last_voice_id) } : null;
    const waUnread = r => Math.max(0, Math.floor(Number(r.unread_count) || 0));
    // 125/7951: kompakte Chatliste - jede Zeile traegt oben
    // Name/Avatar/Vorschau/Zeit/Ungelesen, ohne dass das
    // Frontend je Typ anders graben muss (WhatsApp-Zeile).
    const waPreview = (lastVoice, lastSenderName) => lastVoice ? {
      kind: 'voice', voice_id: lastVoice.id, mine: lastVoice.mine,
      sender_id: lastVoice.sender_id,
      sender_name: lastSenderName || null,
      duration_ms: lastVoice.duration_ms,
      created_at: lastVoice.created_at } : null;
    const waPreviewText = (lastVoice, lastSenderName) => {
      if (!lastVoice) return 'Noch keine Sprachnachricht';
      const sec = Math.max(1, Math.round((Number(lastVoice.duration_ms) || 0) / 1000));
      const dur = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
      const who = lastVoice.mine ? 'Du' : (lastSenderName || 'Sprachnachricht');
      return '🎙 ' + who + ' · ' + dur; };
    const waCompact = (chat, avatarUrl, senderName) => ({
      ...chat, name: chat.name || chat.title,
      avatar_url: avatarUrl || null,
      preview: waPreview(chat.last_voice, senderName),
      preview_text: waPreviewText(chat.last_voice, senderName),
      time: chat.last_at || null });
    async function waList(limit, typeFilter, offset = 0, search124 = '') {
      // 124/7863: Suche vor Pagination (SQL-LIKE, escaped) -
      // sonst fehlten Treffer hinter der ersten Seite.
      const like124 = search124
        ? '%' + search124.toLowerCase().replace(/[\\%_]/g, '\\$&') + '%'
        : null;
      // 125/7957: SQLite lower() ist ASCII-only - 'Änne' fand
      // Suche 'änne' nie. Umlaute/Akzente im SQL mit senken.
      const sqlLower125 = (x) => ['Ä|ä','Ö|ö','Ü|ü','À|à','Á|á',
        'Â|â','È|è','É|é','Ê|ê','Ì|ì','Í|í','Ò|ò','Ó|ó','Ù|ù',
        'Ú|ú','Ç|ç','Ñ|ñ'].reduce((e, pr) => {
          const [a, b] = pr.split('|');
          return `replace(${e},'${a}','${b}')`; }, `lower(${x})`);
      // 126/8063: Suche auf den ANGEZEIGTEN Namen - Bot ohne
      // 🤖 im DB-Namen war per q=🤖 / '🤖 Bot' unauffindbar,
      // obwohl die Liste ihn mit 🤖 zeigt.
      const shown126 = (disp, botCol) =>
        `(CASE WHEN ${flagSql119(botCol)} THEN '🤖 ' ELSE '' END`
        + ` || COALESCE(${disp},''))`;
      const chats = []; let hasMore = false;
      const fetchN = limit + offset; // 117/7163 Offset-Seite echt
      const mainOn = isMainAdminModeOn(me) ? 1 : 0;
      if (!typeFilter || typeFilter === 'group') {
        const { results } = await env.DB.prepare(
          `SELECT r.id,r.name,r.description,r.visibility,r.creator_id,r.created_at,
                  m.role AS my_role,
                  cu.username AS creator_username,cu.display_name AS creator_display_name,
                  cu.avatar_url AS creator_avatar_url,cu.is_test_bot AS creator_is_test_bot,
                  (SELECT COUNT(*) FROM chat_room_members mm
                     JOIN users mu ON mu.id=mm.user_id
                    WHERE mm.room_id=r.id
                      AND mm.role IN ('creator','moderator','member')
                      AND ${eligibleSql('mu')}) AS member_count,
                  lv.id AS last_voice_id,lv.sender_id AS last_sender_id,
                  lv.mime AS last_mime,lv.duration_ms AS last_duration_ms,
                  lv.created_at AS last_voice_at,
                  su.username AS last_sender_username,
                  su.display_name AS last_sender_display_name,
                  su.avatar_url AS last_sender_avatar_url,
                  su.is_test_bot AS last_sender_is_test_bot,
                  (SELECT COUNT(*) FROM chatroom_voice_messages v
                     JOIN users su ON su.id=v.sender_id
                    WHERE v.room_id=r.id
                      AND v.id>COALESCE(m.last_read_voice_id,0)
                      AND v.sender_id<>? AND v.deleted_at IS NULL
                      AND ${validVoiceSql('v.')}
                      AND (${eligibleSql('su')} OR v.sender_id=?)
                      AND NOT EXISTS (SELECT 1 FROM blocks bk
                        WHERE bk.blocker_id=? AND bk.blocked_id=v.sender_id))
                    AS unread_count
             FROM chat_rooms r
             JOIN chat_room_members m ON m.room_id=r.id AND m.user_id=?
                  AND m.role IN ('creator','moderator','member')
             JOIN users cu ON cu.id=r.creator_id
             LEFT JOIN chatroom_voice_messages lv ON lv.id=(
               SELECT v2.id FROM chatroom_voice_messages v2
                 JOIN users su ON su.id=v2.sender_id
                WHERE v2.room_id=r.id AND v2.deleted_at IS NULL
                  AND ${validVoiceSql('v2.')}
                  AND (${eligibleSql('su')} OR v2.sender_id=?)
                  AND NOT EXISTS (SELECT 1 FROM blocks bk
                    WHERE bk.blocker_id=? AND bk.blocked_id=v2.sender_id)
                ORDER BY COALESCE(julianday(v2.created_at),0) DESC, v2.id DESC LIMIT 1)
             LEFT JOIN users su ON su.id=lv.sender_id
            WHERE (${eligibleSql('cu')} OR r.creator_id=? OR ?=1)
              AND (?=1 OR r.creator_id=? OR NOT EXISTS
                    (SELECT 1 FROM chat_room_bans bn
                      WHERE bn.room_id=r.id AND bn.user_id=?))
              AND (?=1 OR NOT EXISTS (SELECT 1 FROM blocks bk
                    WHERE (bk.blocker_id=? AND bk.blocked_id=r.creator_id)
                       OR (bk.blocker_id=r.creator_id AND bk.blocked_id=?)))
              ${like124 ? `AND (${sqlLower125('r.name')} LIKE ? ESCAPE '\\'
                    OR ${sqlLower125('cu.username')} LIKE ? ESCAPE '\\'
                    OR ${sqlLower125(shown126('cu.display_name', 'cu.is_test_bot'))} LIKE ? ESCAPE '\\'
                    OR EXISTS (SELECT 1 FROM chat_room_members sm
                                 JOIN users su2 ON su2.id=sm.user_id
                                WHERE sm.room_id=r.id
                                  AND sm.role IN ('creator','moderator','member')
                                  AND (${sqlLower125('su2.username')} LIKE ? ESCAPE '\\'
                                    OR ${sqlLower125(shown126('su2.display_name', 'su2.is_test_bot'))} LIKE ? ESCAPE '\\'))
                    OR EXISTS (SELECT 1 FROM chat_room_messages tm
                                WHERE tm.room_id=r.id AND tm.deleted_at IS NULL
                                  AND ${sqlLower125('tm.body')} LIKE ? ESCAPE '\\'))` : ''}
            ORDER BY MAX(COALESCE(julianday(lv.created_at),0),
                       COALESCE((SELECT MAX(julianday(tm.created_at))
                         FROM chat_room_messages tm
                         WHERE tm.room_id=r.id AND tm.deleted_at IS NULL
                           AND trim(tm.body)<>''
                           AND NOT EXISTS (SELECT 1 FROM blocks bk
                             WHERE bk.blocker_id=? AND bk.blocked_id=tm.sender_id)),0),
                       COALESCE(julianday(r.created_at),0)) DESC,
                     COALESCE(lv.id,0) DESC,r.id DESC -- 134 Text+Voice, 123 Instant
            LIMIT ?`)
          .bind(me.id, me.id, me.id, me.id, me.id, me.id,
            me.id, mainOn, mainOn, me.id, me.id,
            mainOn, me.id, me.id,
            ...(like124 ? [like124, like124, like124, like124, like124, like124] : []),
            me.id, fetchN + 1).all();
        // 121/7582: fetchN+1 je Typ behalten, NICHT auf fetchN
        // kappen - die globale Sortierung + Offset-Seite braucht
        // den (fetchN+1)-ten Chat, sonst duplizierte/fehlten
        // Eintraege ab Seite 2 (30 Freunde, limit=7).
        const rows = results || [];
        if (rows.length > fetchN) hasMore = true;
        // 125/7952: Mitglieder-Vorschau erst fuer die
        // ausgelieferte Seite (unten), nicht fuer alle
        // Offset-Zeilen - offset=10000 lud sonst 10101 Raeume
        // x 50 Mitglieder in ~200 Queries je Poll.
        const seenRoom135 = new Set(); // 135 genau 1x je Raum
        for (const r of rows) {
          if (seenRoom135.has(r.id)) continue;
          seenRoom135.add(r.id);
          const memberCount = Math.floor(Number(r.member_count) || 0);
          chats.push(waCompact({ type: 'group', id: r.id, room_id: r.id,
            title: ['warn', 'permanent'].includes(classifyText(r.name || '', 'room').action)
              ? '🚫 Entfernter Raumname' : redactCoordinatesText(r.name || ''),
            name: ['warn', 'permanent'].includes(classifyText(r.name || '', 'room').action)
              ? '🚫 Entfernter Raumname' : redactCoordinatesText(r.name || ''),
            description: redactCoordinatesText(r.description || ''),
            visibility: r.visibility === 'private' ? 'private' : 'public',
            is_private: r.visibility === 'private', my_role: r.my_role,
            creator: waPerson(r.creator_id, r.creator_username,
              r.creator_display_name, r.creator_avatar_url, r.creator_is_test_bot),
            members: [], member_count: memberCount,
            members_truncated: memberCount > 0,
            last_voice: waLastVoice(r, id => `/api/chat-rooms/voice/${id}/audio`),
            last_sender: r.last_voice_id ? waPerson(r.last_sender_id,
              r.last_sender_username, r.last_sender_display_name,
              r.last_sender_avatar_url, r.last_sender_is_test_bot) : null,
            last_at: safeTimestamp(r.last_voice_at || r.created_at),
            unread_count: waUnread(r), voice_only: false, text_and_voice: true,
            call_available: false, // 115: Anruf nur Dating-Match
            voice_url: `/api/chat-rooms/${r.id}/voice` },
            safeAvatarUrl(r.creator_avatar_url, r.creator_username),
            r.last_voice_id ? (waPerson(r.last_sender_id,
              r.last_sender_username, r.last_sender_display_name,
              r.last_sender_avatar_url,
              r.last_sender_is_test_bot).display_name) : null));
        }
      }
      if (!typeFilter || typeFilter === 'direct') {
        const { results } = await env.DB.prepare(
          `SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,
                  u.is_test_bot,
                  lv.id AS last_voice_id,lv.sender_id AS last_sender_id,
                  lv.mime AS last_mime,lv.duration_ms AS last_duration_ms,
                  lv.created_at AS last_voice_at,
                  (SELECT COUNT(*) FROM friend_voice_messages v
                    WHERE v.sender_id=u.id AND v.receiver_id=?
                      AND v.read_at IS NULL AND v.deleted_at IS NULL
                      AND ${validVoiceSql('v.')}) AS unread_count
             FROM users u
             LEFT JOIN friend_voice_messages lv ON lv.id=(
               SELECT v.id FROM friend_voice_messages v
                WHERE ((v.sender_id=? AND v.receiver_id=u.id)
                    OR (v.sender_id=u.id AND v.receiver_id=?))
                  AND v.deleted_at IS NULL AND ${validVoiceSql('v.')}
                ORDER BY COALESCE(julianday(v.created_at),0) DESC, v.id DESC LIMIT 1)
            WHERE u.id<>? AND ${eligibleSql('u')} -- 116/7061 leerer Einzel-Chat wie Gruppe/Dating sichtbar
              AND EXISTS (SELECT 1 FROM follows f1
                           WHERE f1.follower_id=? AND f1.following_id=u.id)
              AND EXISTS (SELECT 1 FROM follows f2
                           WHERE f2.follower_id=u.id AND f2.following_id=?)
              AND NOT EXISTS (SELECT 1 FROM blocks bk
                    WHERE (bk.blocker_id=? AND bk.blocked_id=u.id)
                       OR (bk.blocker_id=u.id AND bk.blocked_id=?))
              ${like124 ? `AND (${sqlLower125('u.username')} LIKE ? ESCAPE '\\'
                    OR ${sqlLower125(shown126('u.display_name', 'u.is_test_bot'))} LIKE ? ESCAPE '\\'
                    OR EXISTS (SELECT 1 FROM friend_text_messages tm
                                WHERE tm.deleted_at IS NULL
                                  AND ((tm.sender_id=? AND tm.receiver_id=u.id)
                                    OR (tm.sender_id=u.id AND tm.receiver_id=?))
                                  AND ${sqlLower125('tm.body')} LIKE ? ESCAPE '\\'))` : ''}
            ORDER BY MAX(COALESCE(julianday(lv.created_at),0),
                       COALESCE((SELECT MAX(julianday(tm.created_at))
                         FROM friend_text_messages tm
                         WHERE tm.deleted_at IS NULL
                           AND ((tm.sender_id=? AND tm.receiver_id=u.id)
                             OR (tm.sender_id=u.id AND tm.receiver_id=?))),0)) DESC,
                     COALESCE(lv.id,0) DESC,u.id DESC LIMIT ?`) // 134 Text+Voice
          .bind(me.id, me.id, me.id, me.id, me.id, me.id,
            me.id, me.id,
            ...(like124 ? [like124, like124, me.id, me.id, like124] : []),
            me.id, me.id, fetchN + 1).all();
        if ((results || []).length > fetchN) hasMore = true;
        for (const r of (results || [])) { // 121/7582 fetchN+1 behalten
          const other = waPerson(r.user_id, r.username, r.display_name,
            r.avatar_url, r.is_test_bot);
          chats.push(waCompact({ type: 'direct', id: r.user_id, user_id: r.user_id,
            title: other.display_name || other.username, other,
            members: [other], member_count: 2, members_truncated: false,
            last_voice: waLastVoice(r, id => `/api/chat-rooms/friend-voice/${id}/audio`),
            last_at: safeTimestamp(r.last_voice_at),
            unread_count: waUnread(r), voice_only: false, text_and_voice: true,
            call_available: false, // 115: Anruf nur Dating-Match
            voice_url: `/api/chat-rooms/friend-voice?user_id=${r.user_id}` },
            other.avatar_url,
            r.last_sender_id === me.id ? null
              : (other.display_name || other.username)));
        }
      }
      if ((!typeFilter || typeFilter === 'dating')
          && !isBotIdentity142(me)) { // Bots nie Dating
        // 125/7953: Kandidaten in Batches scannen, bis
        // fetchN+1 Gate-gueltige da sind oder alle durch sind.
        // Vorher Deckel 501: >500 ungueltige Matches = has_more
        // fuer immer, jede Folgeseite leer (Endlos-Pagination).
        let datingKept = 0, datingScanned125 = 0;
        let datingExhausted125 = false;
        while (datingKept <= fetchN && datingScanned125 < 10000) {
        const batch125 = Math.min(501, 10000 - datingScanned125);
        const { results } = await env.DB.prepare(
          `SELECT mt.id AS match_id,mt.created_at AS match_created_at,
                  u.id AS user_id,u.username,u.display_name,u.avatar_url,
                  u.is_test_bot,
                  lv.id AS last_voice_id,lv.sender_id AS last_sender_id,
                  lv.mime AS last_mime,lv.duration_ms AS last_duration_ms,
                  lv.created_at AS last_voice_at,
                  (SELECT COUNT(*) FROM dating_voice_messages v
                    WHERE v.match_id=mt.id AND v.receiver_id=?
                      AND v.sender_id IN (mt.user_a_id,mt.user_b_id)
                      AND v.sender_id<>v.receiver_id
                      AND v.read_at IS NULL AND v.deleted_at IS NULL
                      AND ${validVoiceSql('v.')}) AS unread_count
             FROM matches mt
             JOIN users u ON u.id=CASE WHEN mt.user_a_id=? THEN mt.user_b_id
                                       ELSE mt.user_a_id END
             LEFT JOIN dating_voice_messages lv ON lv.id=(
               SELECT v.id FROM dating_voice_messages v
                WHERE v.match_id=mt.id AND v.deleted_at IS NULL
                  AND v.sender_id IN (mt.user_a_id,mt.user_b_id)
                  AND v.receiver_id IN (mt.user_a_id,mt.user_b_id)
                  AND v.sender_id<>v.receiver_id
                  AND ${validVoiceSql('v.')}
                ORDER BY COALESCE(julianday(v.created_at),0) DESC, v.id DESC LIMIT 1)
            WHERE mt.unmatched_at IS NULL
              AND (mt.user_a_id=? OR mt.user_b_id=?) AND u.id<>?
              AND ${eligibleSql('u')}
              AND ${notBotIdentitySql142('u')}
              AND NOT EXISTS (SELECT 1 FROM blocks bk
                    WHERE (bk.blocker_id=? AND bk.blocked_id=u.id)
                       OR (bk.blocker_id=u.id AND bk.blocked_id=?))
              ${like124 ? `AND (${sqlLower125('u.username')} LIKE ? ESCAPE '\\'
                    OR ${sqlLower125(shown126('u.display_name', 'u.is_test_bot'))} LIKE ? ESCAPE '\\'
                    OR EXISTS (SELECT 1 FROM messages tm
                                WHERE tm.match_id=mt.id
                                  AND ${sqlLower125('tm.body')} LIKE ? ESCAPE '\\'))` : ''}
            ORDER BY MAX(COALESCE(julianday(lv.created_at),0),
                       COALESCE((SELECT MAX(julianday(tm.created_at))
                         FROM messages tm WHERE tm.match_id=mt.id),0),
                       COALESCE(julianday(mt.created_at),0)) DESC,
                     COALESCE(lv.id,0) DESC,mt.id DESC -- 134 Text+Voice
            LIMIT ? OFFSET ?`)
          .bind(me.id, me.id, me.id, me.id, me.id, me.id, me.id,
            ...(like124 ? [like124, like124, like124] : []),
            batch125, datingScanned125).all();
        const rows125 = results || [];
        if (rows125.length < batch125) datingExhausted125 = true;
        datingScanned125 += rows125.length;
        // 125/7953: Gate-Checks in 25er-Chunks parallel
        // (601 Matches sequenziell = ~0,8 s je Poll), Reihen-
        // folge der Liste bleibt exakt die SQL-Sortierung.
        for (let ci125 = 0; ci125 < rows125.length; ci125 += 25) {
        const chunkRows125 = rows125.slice(ci125, ci125 + 25);
        const gates125 = await Promise.all(chunkRows125.map(r =>
          datingVoiceGate(env, me, r.match_id)));
        for (let gi125 = 0; gi125 < chunkRows125.length; gi125++) {
          const r = chunkRows125[gi125];
          if (datingKept > fetchN) { hasMore = true; break; }
          const gate = gates125[gi125];
          if (gate && gate.unavailable) throw new Error('dating_unavailable');
          if (!gate) continue;
          datingKept++;
          const other = waPerson(r.user_id, r.username, r.display_name,
            r.avatar_url, r.is_test_bot);
          chats.push(waCompact({ type: 'dating', id: r.match_id, match_id: r.match_id,
            title: other.display_name || other.username, other,
            members: [other], member_count: 2, members_truncated: false,
            last_voice: waLastVoice(r, id => `/api/chat-rooms/match-voice/${id}/audio`),
            last_at: safeTimestamp(r.last_voice_at || r.match_created_at),
            unread_count: waUnread(r), voice_only: false, text_and_voice: true,
            voice_url: `/api/chat-rooms/match-voice?match_id=${r.match_id}`,
            call_available: true, call_media: ['audio', 'video'],
            // 118/7263: STUN wie Live/Chat-Frontend, TURN ehrlich aus.
            turn_available: false, stun_available: true,
            ice_servers: [{ urls: ['stun:stun.cloudflare.com:3478',
              'stun:stun.l.google.com:19302'] }],
            call_signal_url: `/api/matches/${r.match_id}/call/signal`,
            call_signals_url: `/api/matches/${r.match_id}/call/signals` },
            other.avatar_url,
            r.last_sender_id === me.id ? null
              : (other.display_name || other.username)));
        }
        if (datingKept > fetchN) break;
        }
        if (datingExhausted125) break;
        }
        if (datingKept > fetchN) hasMore = true;
        // 125/7953: nur noch ehrliches has_more, wenn der
        // Scan-Deckel (10000 Kandidaten) echt erreicht wurde.
        else if (!datingExhausted125)
          hasMore = true;
      }
      // 118/7261: stabile Reihenfolge auch bei gleicher Zeit/ohne
      // Voice (leere Chats) - sonst sprang die Liste je Poll und
      // Offset-Seiten konnten Eintraege doppelt/nie zeigen.
      // 123/7783: Instant statt String - '2027-01-01T09:00:00Z'
      // sortierte lexikalisch ueber '2027-01-01 10:00:00' (T > ' '),
      // Offset-Zeiten ebenso falsch. Ohne Zone = UTC (DB-Format).
      const epoch123 = v => {
        if (!v) return 0;
        let t = String(v).trim().replace(' ', 'T');
        if (/^\d{4}-\d{2}-\d{2}$/.test(t)) t += 'T00:00:00Z';
        else if (!/(Z|[+-]\d{2}:?\d{2})$/i.test(t)) t += 'Z';
        const n = Date.parse(t);
        return Number.isFinite(n) ? n : 0; };
      // 126 TEXT: letzte Textnachricht + Text-Ungelesen je Chat
      // mit Voice zusammenfuehren (Vorschau Text oder
      // 🎙️ Sprachnachricht, Ungelesen Text+Voice).
      {
        const lastText126 = { group: new Map(), direct: new Map(),
          dating: new Map() };
        const unreadText126 = { group: new Map(), direct: new Map(),
          dating: new Map() };
        if (!typeFilter || typeFilter === 'group') {
          const lt = await env.DB.prepare(
            `SELECT t.room_id AS k,t.id,t.sender_id,t.body,t.created_at
               FROM chat_room_messages t
              WHERE t.deleted_at IS NULL AND trim(t.body)<>''
                AND t.room_id IN (SELECT room_id FROM chat_room_members
                                   WHERE user_id=?
                                     AND role IN ('creator','moderator','member'))
                AND NOT EXISTS (SELECT 1 FROM blocks bk
                                 WHERE bk.blocker_id=? AND bk.blocked_id=t.sender_id)
                AND t.id=(SELECT t2.id FROM chat_room_messages t2
                           WHERE t2.room_id=t.room_id
                             AND t2.deleted_at IS NULL AND trim(t2.body)<>''
                             AND NOT EXISTS (SELECT 1 FROM blocks bk2
                                              WHERE bk2.blocker_id=? AND bk2.blocked_id=t2.sender_id)
                           ORDER BY COALESCE(julianday(t2.created_at),0) DESC,
                                    t2.id DESC LIMIT 1)`)
            .bind(me.id, me.id, me.id).all();
          for (const r of lt.results || []) lastText126.group.set(r.k, r);
          const un = await env.DB.prepare(
            `SELECT t.room_id AS k,COUNT(*) AS n
               FROM chat_room_messages t
               JOIN chat_room_members m ON m.room_id=t.room_id AND m.user_id=?
                    AND m.role IN ('creator','moderator','member')
              WHERE t.id>COALESCE(m.last_read_message_id,0)
                AND t.sender_id<>? AND t.deleted_at IS NULL
                AND trim(t.body)<>''
                AND NOT EXISTS (SELECT 1 FROM blocks bk
                                 WHERE bk.blocker_id=? AND bk.blocked_id=t.sender_id)
              GROUP BY t.room_id`).bind(me.id, me.id, me.id).all();
          for (const r of un.results || [])
            unreadText126.group.set(r.k, Number(r.n) || 0);
        }
        if (!typeFilter || typeFilter === 'direct') {
          const lt = await env.DB.prepare(
            `SELECT CASE WHEN t.sender_id=? THEN t.receiver_id
                         ELSE t.sender_id END AS k,
                    t.id,t.sender_id,t.body,t.created_at
               FROM friend_text_messages t
              WHERE t.deleted_at IS NULL
                AND (t.sender_id=? OR t.receiver_id=?)
                AND t.id=(SELECT t2.id FROM friend_text_messages t2
                           WHERE t2.deleted_at IS NULL
                             AND ((t2.sender_id=t.sender_id AND t2.receiver_id=t.receiver_id)
                               OR (t2.sender_id=t.receiver_id AND t2.receiver_id=t.sender_id))
                           ORDER BY COALESCE(julianday(t2.created_at),0) DESC,
                                    t2.id DESC LIMIT 1)`)
            .bind(me.id, me.id, me.id).all();
          for (const r of lt.results || []) lastText126.direct.set(r.k, r);
          const un = await env.DB.prepare(
            `SELECT sender_id AS k,COUNT(*) AS n
               FROM friend_text_messages
              WHERE receiver_id=? AND read_at IS NULL
                AND deleted_at IS NULL GROUP BY sender_id`)
            .bind(me.id).all();
          for (const r of un.results || [])
            unreadText126.direct.set(r.k, Number(r.n) || 0);
        }
        if ((!typeFilter || typeFilter === 'dating') &&
            !isBotIdentity142(me)) {
          const lt = await env.DB.prepare(
            `SELECT t.match_id AS k,t.id,t.sender_id,t.body,t.created_at
               FROM messages t JOIN matches mt ON mt.id=t.match_id
              WHERE mt.unmatched_at IS NULL
                AND (mt.user_a_id=? OR mt.user_b_id=?)
                AND trim(t.body)<>'' -- 142/9679 nur Paar-Vorschau
                AND t.sender_id IN (mt.user_a_id,mt.user_b_id)
                AND t.receiver_id IN (mt.user_a_id,mt.user_b_id)
                AND t.sender_id<>t.receiver_id
                AND t.id=(SELECT t2.id FROM messages t2
                           WHERE t2.match_id=t.match_id
                             AND trim(t2.body)<>''
                             AND t2.sender_id IN (mt.user_a_id,mt.user_b_id)
                             AND t2.receiver_id IN (mt.user_a_id,mt.user_b_id)
                             AND t2.sender_id<>t2.receiver_id
                           ORDER BY COALESCE(julianday(t2.created_at),0) DESC,
                                    t2.id DESC LIMIT 1)`)
            .bind(me.id, me.id).all();
          for (const r of lt.results || []) lastText126.dating.set(r.k, r);
          const un = await env.DB.prepare(
            `SELECT t.match_id AS k,COUNT(*) AS n FROM messages t
               JOIN matches mt ON mt.id=t.match_id
              WHERE t.receiver_id=? AND t.read_at IS NULL
                AND trim(t.body)<>'' AND mt.unmatched_at IS NULL
                AND t.sender_id IN (mt.user_a_id,mt.user_b_id)
                AND t.sender_id<>t.receiver_id
              GROUP BY t.match_id`).bind(me.id).all();
          for (const r of un.results || [])
            unreadText126.dating.set(r.k, Number(r.n) || 0);
        }
        const epoch126 = v => {
          if (!v) return 0;
          let t = String(v).trim().replace(' ', 'T');
          if (!/(Z|[+-]\d{2}:?\d{2})$/i.test(t)) t += 'Z';
          const n = Date.parse(t); return Number.isFinite(n) ? n : 0; };
        for (const c of chats) {
          const lt = lastText126[c.type]?.get(c.id) || null;
          c.unread_count = (c.unread_count || 0) +
            (unreadText126[c.type]?.get(c.id) || 0);
          c.voice_only = false; c.text_and_voice = true;
          c.text_url = c.type === 'group'
            ? `/api/chat-rooms/${c.id}/messages`
            : c.type === 'direct'
              ? `/api/chat-rooms/friend-text?user_id=${c.id}`
              : `/api/chat-rooms/match-text?match_id=${c.id}`;
          c.last_text = lt ? { id: lt.id, kind: 'text',
            sender_id: lt.sender_id, mine: lt.sender_id === me.id,
            body: ['warn', 'permanent'].includes(
                classifyText(lt.body || '', 'chat').action)
              ? null : redactCoordinatesText(lt.body || ''),
            created_at: safeTimestamp(lt.created_at) } : null;
          const voiceAt = epoch126(c.last_voice?.created_at);
          const textAt = epoch126(lt?.created_at);
          if (lt && textAt >= voiceAt) {
            const body126 = c.last_text.body || 'Nachricht';
            c.preview = { kind: 'text', text_id: lt.id,
              mine: lt.sender_id === me.id, sender_id: lt.sender_id,
              body: body126, created_at: c.last_text.created_at };
            c.preview_text = (lt.sender_id === me.id ? 'Du: ' : '') +
              [...body126].slice(0, 80).join('');
            c.last_at = c.last_text.created_at; c.time = c.last_at;
          } else if (c.last_voice) {
            c.preview_text = '🎙️ Sprachnachricht';
            if (c.preview) c.preview = { ...c.preview, kind: 'voice' };
          } else {
            c.preview = null;
            c.preview_text = 'Noch keine Nachricht';
          }
        }
      }
      chats.sort((a, b) =>
        (epoch123(b.last_at) - epoch123(a.last_at))
        || ((b.last_voice?.id || 0) - (a.last_voice?.id || 0))
        || String(a.type).localeCompare(String(b.type))
        || ((b.id || 0) - (a.id || 0)));
      // 116/7062: unread_total echt ueber ALLE Chats, nicht nur
      // die Seite (limit=1 meldete 3 statt 5). Drei Count-Queries
      // mit denselben Sichtbarkeits-Regeln wie die Liste.
      let unreadTotal116 = 0;
      const countQ116 = async (sql, ...binds) => {
        const r = await env.DB.prepare(sql).bind(...binds).first();
        return Math.max(0, Math.floor(Number(r?.n) || 0)); };
      if (!typeFilter || typeFilter === 'group')
        unreadTotal116 += await countQ116(
          `SELECT COUNT(*) AS n FROM chatroom_voice_messages v
             JOIN chat_room_members m ON m.room_id=v.room_id AND m.user_id=?
                  AND m.role IN ('creator','moderator','member')
             JOIN chat_rooms r ON r.id=v.room_id
             JOIN users cu ON cu.id=r.creator_id
             JOIN users su ON su.id=v.sender_id
            WHERE v.id>COALESCE(m.last_read_voice_id,0)
              AND v.sender_id<>? AND v.deleted_at IS NULL
              AND ${validVoiceSql('v.')}
              AND (${eligibleSql('su')} OR v.sender_id=?)
              AND (${eligibleSql('cu')} OR r.creator_id=? OR ?=1)
              AND (?=1 OR r.creator_id=? OR NOT EXISTS
                    (SELECT 1 FROM chat_room_bans bn
                      WHERE bn.room_id=r.id AND bn.user_id=?))
              AND NOT EXISTS (SELECT 1 FROM blocks bk
                    WHERE bk.blocker_id=? AND bk.blocked_id=v.sender_id)
              AND (?=1 OR NOT EXISTS (SELECT 1 FROM blocks bk
                    WHERE (bk.blocker_id=? AND bk.blocked_id=r.creator_id)
                       OR (bk.blocker_id=r.creator_id AND bk.blocked_id=?)))`,
          me.id, me.id, me.id, me.id, mainOn, mainOn, me.id, me.id,
          me.id, mainOn, me.id, me.id);
      if (!typeFilter || typeFilter === 'direct')
        unreadTotal116 += await countQ116(
          `SELECT COUNT(*) AS n FROM friend_voice_messages v
             JOIN users u ON u.id=v.sender_id
            WHERE v.receiver_id=? AND v.read_at IS NULL
              AND v.deleted_at IS NULL AND ${validVoiceSql('v.')}
              AND u.id<>? AND ${eligibleSql('u')}
              AND EXISTS (SELECT 1 FROM follows f1
                           WHERE f1.follower_id=? AND f1.following_id=u.id)
              AND EXISTS (SELECT 1 FROM follows f2
                           WHERE f2.follower_id=u.id AND f2.following_id=?)
              AND NOT EXISTS (SELECT 1 FROM blocks bk
                    WHERE (bk.blocker_id=? AND bk.blocked_id=u.id)
                       OR (bk.blocker_id=u.id AND bk.blocked_id=?))`,
          me.id, me.id, me.id, me.id, me.id, me.id);
      if ((!typeFilter || typeFilter === 'dating')
          && !isBotIdentity142(me))
        unreadTotal116 += await countQ116(
          `SELECT COUNT(*) AS n FROM dating_voice_messages v
             JOIN matches mt ON mt.id=v.match_id
             JOIN users u ON u.id=v.sender_id
             JOIN profiles op ON op.user_id=u.id
             JOIN profiles mp ON mp.user_id=?
             JOIN users mu ON mu.id=?
            WHERE v.receiver_id=? AND v.read_at IS NULL
              AND v.sender_id IN (mt.user_a_id,mt.user_b_id)
              AND v.sender_id<>v.receiver_id
              AND v.deleted_at IS NULL AND ${validVoiceSql('v.')}
              AND mt.unmatched_at IS NULL
              AND (mt.user_a_id=? OR mt.user_b_id=?) AND u.id<>?
              AND ${eligibleSql('u')}
              AND ${notBotIdentitySql142('u')}
              AND datetime(op.dating_profile_created_at)>='2000-01-01'
              AND datetime(mp.dating_profile_created_at)>='2000-01-01'
              AND ${optInSql('op.dating_visible')}
              AND ${optInSql('mp.dating_visible')}
              AND ${optInSql('op.show_city')} AND ${optInSql('mp.show_city')}
              AND ${notSuspendedSql('op.dating_suspended')}
              AND ${notSuspendedSql('mp.dating_suspended')}
              AND ${cityOkSql('u.city')} AND ${cityOkSql('mu.city')}
              AND op.coarse_lat BETWEEN -90 AND 90
              AND op.coarse_lon BETWEEN -180 AND 180
              AND mp.coarse_lat BETWEEN -90 AND 90
              AND mp.coarse_lon BETWEEN -180 AND 180
              AND abs(op.coarse_lat*20-round(op.coarse_lat*20))<0.001
              AND abs(op.coarse_lon*20-round(op.coarse_lon*20))<0.001
              AND abs(mp.coarse_lat*20-round(mp.coarse_lat*20))<0.001
              AND abs(mp.coarse_lon*20-round(mp.coarse_lon*20))<0.001
              AND COALESCE(op.account_visibility,'public')
                    IN ('public','followers')
              AND COALESCE(mp.account_visibility,'public')
                    IN ('public','followers')
              AND ${notBotIdentitySql142('mu')}
              AND mt.user_a_id<>mt.user_b_id -- 117/7161 Count=Gate
              AND NOT EXISTS (SELECT 1 FROM blocks bk
                    WHERE (bk.blocker_id=? AND bk.blocked_id=u.id)
                       OR (bk.blocker_id=u.id AND bk.blocked_id=?))`,
          me.id, me.id, me.id, me.id, me.id, me.id, me.id, me.id);
      // 126 TEXT: unread_total = Voice + Text (alle Chats).
      try {
        if (!typeFilter || typeFilter === 'group')
          unreadTotal116 += await countQ116(
            `SELECT COUNT(*) AS n FROM chat_room_messages t
               JOIN chat_room_members m ON m.room_id=t.room_id AND m.user_id=?
                    AND m.role IN ('creator','moderator','member')
               JOIN chat_rooms r ON r.id=t.room_id
               JOIN users cu ON cu.id=r.creator_id
               JOIN users su ON su.id=t.sender_id
              WHERE t.id>COALESCE(m.last_read_message_id,0)
                AND t.sender_id<>? AND t.deleted_at IS NULL
                AND trim(t.body)<>''
                AND (${eligibleSql('su')} OR t.sender_id=?)
                AND (${eligibleSql('cu')} OR r.creator_id=? OR ?=1)
                AND (?=1 OR r.creator_id=? OR NOT EXISTS
                      (SELECT 1 FROM chat_room_bans bn
                        WHERE bn.room_id=r.id AND bn.user_id=?))
                AND NOT EXISTS (SELECT 1 FROM blocks bk
                                 WHERE bk.blocker_id=? AND bk.blocked_id=t.sender_id)
                AND (?=1 OR NOT EXISTS (SELECT 1 FROM blocks bk
                      WHERE (bk.blocker_id=? AND bk.blocked_id=r.creator_id)
                         OR (bk.blocker_id=r.creator_id AND bk.blocked_id=?)))`,
            me.id, me.id, me.id, me.id, mainOn, mainOn, me.id, me.id,
            me.id, mainOn, me.id, me.id); // 134 Gate wie Voice/Liste
        if (!typeFilter || typeFilter === 'direct')
          unreadTotal116 += await countQ116(
            `SELECT COUNT(*) AS n FROM friend_text_messages t
               JOIN users u ON u.id=t.sender_id
              WHERE t.receiver_id=? AND t.read_at IS NULL
                AND t.deleted_at IS NULL AND u.id<>?
                AND ${eligibleSql('u')} -- 134 Gate wie Voice/Liste
                AND EXISTS (SELECT 1 FROM follows f1
                             WHERE f1.follower_id=? AND f1.following_id=u.id)
                AND EXISTS (SELECT 1 FROM follows f2
                             WHERE f2.follower_id=u.id AND f2.following_id=?)
                AND NOT EXISTS (SELECT 1 FROM blocks bk
                                 WHERE (bk.blocker_id=? AND bk.blocked_id=u.id)
                                    OR (bk.blocker_id=u.id AND bk.blocked_id=?))`,
            me.id, me.id, me.id, me.id, me.id, me.id);
        if ((!typeFilter || typeFilter === 'dating') &&
            !isBotIdentity142(me))
          unreadTotal116 += await countQ116(
            `SELECT COUNT(*) AS n FROM messages t
               JOIN matches mt ON mt.id=t.match_id
               JOIN users u ON u.id=t.sender_id
               JOIN profiles op ON op.user_id=u.id
               JOIN profiles mp ON mp.user_id=?
               JOIN users mu ON mu.id=?
              WHERE t.receiver_id=? AND t.read_at IS NULL
                AND t.sender_id IN (mt.user_a_id,mt.user_b_id)
                AND t.sender_id<>t.receiver_id
                AND mt.unmatched_at IS NULL
                AND (mt.user_a_id=? OR mt.user_b_id=?) AND u.id<>?
                AND ${eligibleSql('u')}
                AND ${notBotIdentitySql142('u')}
                AND datetime(op.dating_profile_created_at)>='2000-01-01'
                AND datetime(mp.dating_profile_created_at)>='2000-01-01'
                AND ${optInSql('op.dating_visible')}
                AND ${optInSql('mp.dating_visible')}
                AND ${optInSql('op.show_city')} AND ${optInSql('mp.show_city')}
                AND ${notSuspendedSql('op.dating_suspended')}
                AND ${notSuspendedSql('mp.dating_suspended')}
                AND ${cityOkSql('u.city')} AND ${cityOkSql('mu.city')}
                AND op.coarse_lat BETWEEN -90 AND 90
                AND op.coarse_lon BETWEEN -180 AND 180
                AND mp.coarse_lat BETWEEN -90 AND 90
                AND mp.coarse_lon BETWEEN -180 AND 180
                AND abs(op.coarse_lat*20-round(op.coarse_lat*20))<0.001
                AND abs(op.coarse_lon*20-round(op.coarse_lon*20))<0.001
                AND abs(mp.coarse_lat*20-round(mp.coarse_lat*20))<0.001
                AND abs(mp.coarse_lon*20-round(mp.coarse_lon*20))<0.001
                AND COALESCE(op.account_visibility,'public')
                      IN ('public','followers')
                AND COALESCE(mp.account_visibility,'public')
                      IN ('public','followers')
                AND ${notBotIdentitySql142('mu')}
                AND mt.user_a_id<>mt.user_b_id
                AND NOT EXISTS (SELECT 1 FROM blocks bk
                      WHERE (bk.blocker_id=? AND bk.blocked_id=u.id)
                         OR (bk.blocker_id=u.id AND bk.blocked_id=?))`,
            me.id, me.id, me.id, me.id, me.id, me.id, me.id, me.id);
            // 134 Gate wie Voice-Count (Pause/Block/Bot zaehlt nie)
      } catch (e) { /* Ensure heilt Text-Tabellen; Voice-Badge bleibt */ }
      const page125 = chats.slice(offset, offset + limit);
      // 125/7952: Mitglieder-Vorschau kompakt (max. 8 Avatar-
      // Stapel) und nur fuer Gruppen dieser Seite laden.
      const pageGroups125 = page125.filter(c => c.type === 'group');
      if (pageGroups125.length) {
        const ids125 = pageGroups125.map(c => c.id);
        const memRows125 = [];
        for (let i125 = 0; i125 < ids125.length; i125 += 50) {
          const chunk125 = ids125.slice(i125, i125 + 50);
          const mem125 = await env.DB.prepare(
            `SELECT room_id,role,user_id,username,display_name,
                    avatar_url,is_test_bot FROM (
               SELECT mm.room_id,mm.role,u.id AS user_id,u.username,
                      u.display_name,u.avatar_url,u.is_test_bot,
                      ROW_NUMBER() OVER (PARTITION BY mm.room_id
                        ORDER BY CASE mm.role WHEN 'creator' THEN 0
                          WHEN 'moderator' THEN 1 ELSE 2 END,u.id) AS rn
                 FROM chat_room_members mm JOIN users u ON u.id=mm.user_id
                WHERE mm.room_id IN (${chunk125.map(() => '?').join(',')})
                  AND mm.role IN ('creator','moderator','member')
                  AND (${eligibleSql('u')} OR u.id=?))
              WHERE rn<=8 ORDER BY room_id,rn`)
            .bind(...chunk125, me.id).all();
          memRows125.push(...(mem125.results || []));
        }
        const byRoom125 = new Map();
        for (const x of memRows125) {
          if (!byRoom125.has(x.room_id)) byRoom125.set(x.room_id, []);
          const arr125 = byRoom125.get(x.room_id);
          if (arr125.length < 8) arr125.push(waPerson(x.user_id,
            x.username, x.display_name, x.avatar_url,
            x.is_test_bot, x.role));
        }
        for (const c of pageGroups125) {
          c.members = byRoom125.get(c.id) || [];
          c.member_count = Math.max(c.members.length, c.member_count);
          c.members_truncated = c.member_count > c.members.length;
        }
      }
      return { chats: page125,
        unread_total: unreadTotal116,
        has_more: hasMore || chats.length > offset + limit,
        next_offset: (hasMore || chats.length > offset + limit)
          ? offset + limit : null }; // 117/7163
    }
    if (method === 'GET' && (seg.length === 1
        || (seg.length === 2 && seg[1] === 'poll'))) {
      // 121/7584: Query ehrlich - Grossschreibung wurde erlaubt,
      // aber ignoriert (LIMIT=1 lieferte 100, Type=group alles),
      // doppelte widerspruechliche Parameter still erste Wahl,
      // limit=abc/0/-1 still Default. Jetzt: Schluessel
      // case-insensitiv echt, Konflikt/invalid ehrlich 400.
      const q121 = {};
      for (const [k, v] of url.searchParams.entries()) {
        const lk = k.toLowerCase();
        if (!['limit', 'type', 'offset', 'q', 'search', 'v', '_'].includes(lk)) // 124/7863 Suche
          return fail(400, 'query_option_unsupported',
            'Diese Option gibt es in der Chatliste nicht.');
        if (q121[lk] !== undefined && q121[lk] !== v)
          return fail(400, 'query_conflict',
            'Widersprüchliche Angaben in der Chatliste. Bitte nur einen Wert je Option senden.');
        q121[lk] = v; }
      // 124/7863: q/search sind dieselbe Suche - Widerspruch
      // ehrlich 400 statt still erste Wahl (Query-Konflikt).
      if (q121.q !== undefined && q121.search !== undefined
          && q121.q.trim() !== q121.search.trim())
        return fail(400, 'query_conflict',
          'Widersprüchliche Suche in der Chatliste. Bitte nur einen Wert senden.');
      const search124 = (q121.q ?? q121.search ?? '').trim();
      if (search124.length > 64 || /[\u0000-\u001f\u007f]/.test(search124))
        return fail(400, 'invalid_search',
          'Suche bitte mit maximal 64 Zeichen angeben.');
      const offsetRaw = q121.offset ?? null;
      const offset = offsetRaw === null || offsetRaw === '' ? 0
        : (/^\d{1,5}$/.test(offsetRaw) ? Number(offsetRaw) : NaN);
      // 122/7686: next_offset kann bei >1100 Chats 1100+ sein -
      // Offset-Deckel 1000 machte die naechste Seite zur 400-
      // Sackgasse. 10000 deckt jede reale Chatliste ab.
      if (!Number.isSafeInteger(offset) || offset > 10000)
        return fail(400, 'invalid_offset',
          'Offset bitte als ganze Zahl von 0 bis 10000 angeben.');
      const typeFilter = q121.type === undefined ? null
        : q121.type.trim().toLowerCase();
      if (typeFilter !== null && typeFilter !== ''
          && !['group', 'direct', 'dating', 'all'].includes(typeFilter))
        return fail(400, 'invalid_type',
          'Typ muss group, direct oder dating sein.');
      const limitRaw121 = q121.limit;
      if (limitRaw121 !== undefined && limitRaw121 !== ''
          && !/^[1-9]\d{0,5}$/.test(limitRaw121.trim()))
        return fail(400, 'invalid_limit',
          'Limit bitte als ganze Zahl von 1 bis 100 angeben.');
      const rl = await rateLimit(env, me.id, 'whatsapp_list', 180, 60);
      if (rl) return rl;
      const limit = limitRaw121 === undefined || limitRaw121 === ''
        ? 100 : Math.min(100, Math.max(1, Number(limitRaw121)));
      let out;
      try { out = await waList(limit,
        typeFilter && typeFilter !== 'all' ? typeFilter : null, offset,
        search124); } // 124/7863
      catch (e) { console.error('whatsapp list', e && e.message); return waUnavailable(); }
      const unreadTotal = out.unread_total; // 116 echt, nicht nur Seite
      // 116/7062: ETag ueber die ganze Antwort - Beschreibung/
      // Mitglieder/Avatar/Name aendern ihn (Polling nie stale).
      // 118/7261: offset/type/next_offset in den ETag - eine leere
      // Seite bei offset=100 ist nicht dieselbe Antwort wie offset=0
      // (304 haette die falsche Seite bestaetigt).
      // 121/7583: me.id in den ETag - Konto-Wechsel auf
      // demselben Geraet durfte nie 304 auf die fremde Antwort
      // geben (Liste/Poll teilen den ETag bewusst weiter).
      // Unquotierter ETag
      // (aus dem JSON-Feld kopiert) zaehlt wie quotiert/schwach.
      const etag = '"' + (await sha256(JSON.stringify(
        [me.id, out.chats, out.has_more,
         out.next_offset, unreadTotal,
         offset, typeFilter || 'all', limit,
         // 126/8065: Body traegt query in Original-Schreib-
         // weise + poll-Flag - ETag exakt, sonst 304 auf
         // einen Body, den der Client nie gesehen hat.
         search124, seg[1] === 'poll']))).slice(0, 32) + '"';
      const inm = (request.headers.get('if-none-match') || '')
        .split(',').map(x => { const t = x.trim().replace(/^W\//i, '');
          // 122/7686: quotiert-Grossbuchstaben zaehlt wie klein.
          return /^"[0-9a-f]{32}"$/i.test(t) ? t.toLowerCase()
            : (/^[0-9a-f]{32}$/i.test(t) ? '"' + t.toLowerCase() + '"' : t); });
      if (inm.includes(etag)) // 124/7864 '*' gibt nie 304 (konto-gebunden)
        return new Response(null, { status: 304, headers: {
          etag, 'cache-control': 'private, no-cache',
          'x-content-type-options': 'nosniff' } });
      return json({ ok: true, chats: out.chats, has_more: out.has_more,
        offset, limit, next_offset: out.next_offset, // 126 Limit ehrlich (101->100)
        query: search124 || null, // 124/7863 Suche ehrlich echo
        unread_total: unreadTotal,
        // 125/7959: ehrlich - unread_total zaehlt den Typ-
        // Filter (Suche verkleinert die Badge-Zahl nie).
        unread_scope: typeFilter && typeFilter !== 'all'
          ? typeFilter : 'all',
        voice_only: false, text_and_voice: true, etag,
        poll: seg[1] === 'poll', next_poll_after_ms: 5000 },
        200, { etag, 'cache-control': 'private, no-cache' });
    }
    if (seg.length === 2 && seg[1] === 'group') // 124/7870 Duplikat geloescht
      return fail(410, 'feature_removed',
        'Diese Funktion wurde entfernt. Gruppe erstellen geht über whatsapp/groups.');
    if (method === 'POST' && seg.length === 2
        && ['groups', 'direct', 'read'].includes(seg[1])) {
      const { body, error } = await readBody(request);
      if (error) return error;
      if (['text', 'body', 'message', 'caption', 'transcript',
           'message_text', 'body_text'].some(f =>
            body[f] !== undefined && body[f] !== null && body[f] !== ''))
        return fail(400, 'text_option_unsupported',
          'Eine Nachricht bitte direkt im Chat senden. Hier wurde nichts gesendet.');
      if (seg[1] === 'groups') { // 124 Singular oben 410
        if (unknownOption(body, ['name', 'description', 'member_ids',
            'client_room_id']))
          return optionUnsupported('Diese Option gibt es beim Gruppe-Erstellen nicht.');
        const nameRaw = rawClean(body.name);
        if (nameRaw && redactCoordinatesText(nameRaw) !== nameRaw)
          return fail(400, 'invalid_name',
            'Keine genauen Koordinaten im Gruppennamen.');
        if (!nameRaw || textLen(nameRaw.replace(/[\u200c\u200d\s]/g, '')) < ROOM_NAME_MIN
            || textLen(nameRaw) > ROOM_NAME_MAX)
          return fail(400, 'invalid_name',
            `Gruppenname: ${ROOM_NAME_MIN} bis ${ROOM_NAME_MAX} Zeichen.`);
        if (isReservedRoomName133(nameRaw))
          return fail(400, 'reserved_name',
            '„Allgemein“ ist reserviert. Bitte anderen Namen wählen.');
        const descRaw = body.description === undefined || body.description === null
          ? '' : rawClean(body.description);
        if (descRaw === null || textLen(descRaw) > ROOM_DESC_MAX
            || (descRaw && redactCoordinatesText(descRaw) !== descRaw))
          return fail(400, 'invalid_description',
            `Beschreibung: maximal ${ROOM_DESC_MAX} Zeichen, keine genauen Koordinaten.`);
        if (!Array.isArray(body.member_ids) || body.member_ids.length < 1
            || body.member_ids.length > MAX_MEMBERS_CAP - 1)
          return fail(400, 'invalid_members',
            `Bitte 1 bis ${MAX_MEMBERS_CAP - 1} Mitglieder wählen.`);
        const memberIds = [...new Set(body.member_ids.map(posInt))];
        if (memberIds.includes(null) || memberIds.includes(me.id)
            || memberIds.length !== body.member_ids.length)
          return fail(400, 'invalid_members',
            'Mitglieder ungültig oder doppelt.');
        let clientRoomId = null;
        if (body.client_room_id !== undefined && body.client_room_id !== null
            && body.client_room_id !== '') {
          if (typeof body.client_room_id !== 'string'
              || !/^[A-Za-z0-9._:-]{1,64}$/.test(body.client_room_id))
            return fail(400, 'invalid_client_room_id', 'Ungültige client_room_id.');
          clientRoomId = body.client_room_id;
          const dup = await env.DB.prepare(
            `SELECT id,name,description FROM chat_rooms
              WHERE creator_id=? AND client_room_id=?`)
            .bind(me.id, clientRoomId).first().catch(() => null);
          if (dup && (dup.name !== nameRaw
              || (dup.description || '') !== descRaw))
            return fail(409, 'client_room_conflict',
              'Diese Gruppe wurde mit anderem Namen schon erstellt. Liste aktualisieren.');
          if (dup) { // 116/7063 andere Mitglieder nie still ok
            const mem116 = await env.DB.prepare(
              `SELECT user_id FROM chat_room_members
                WHERE room_id=? AND role IN ('creator','moderator','member')`)
              .bind(dup.id).all().catch(() => ({ results: [] }));
            const have116 = new Set((mem116.results || [])
              .map((x) => x.user_id));
            if (have116.size !== memberIds.length + 1
                || !have116.has(me.id)
                || memberIds.some((id) => !have116.has(id)))
              return fail(409, 'client_room_conflict',
                'Diese Gruppe wurde mit anderen Mitgliedern schon erstellt. Liste aktualisieren.');
          }
          if (dup) return json({ ok: true, duplicate: true, type: 'group',
            id: dup.id, room_id: dup.id, voice_only: false, text_and_voice: true,
            voice_url: `/api/chat-rooms/${dup.id}/voice`,
            // 142/9675: Duplicate wie Erstellung mit Chat-Objekt,
            // sonst zeigte der Client eine leere Gruppe.
            chat: { type: 'group', id: dup.id, room_id: dup.id,
              title: dup.name, name: dup.name, my_role: 'creator',
              member_count: memberIds.length + 1 } });
        }
        let memberRows;
        try {
          // 123/7782: >98 Mitglieder sprengten das D1-Bind-Limit
          // (100) - erlaubte 199er-Gruppe war immer 503. Chunken.
          memberRows = [];
          for (let i123 = 0; i123 < memberIds.length; i123 += 50) {
            const chunk123 = memberIds.slice(i123, i123 + 50);
            const found = await env.DB.prepare(
              `SELECT u.id,u.username,u.display_name,u.avatar_url,u.is_test_bot
                 FROM users u WHERE u.id IN (${chunk123.map(() => '?').join(',')})
                  AND ${eligibleSql('u')}
                  AND NOT EXISTS (SELECT 1 FROM blocks bk
                        WHERE (bk.blocker_id=? AND bk.blocked_id=u.id)
                           OR (bk.blocker_id=u.id AND bk.blocked_id=?))`)
              .bind(...chunk123, me.id, me.id).all();
            memberRows.push(...(found.results || []));
          }
        } catch (e) { return waUnavailable(); }
        if (memberRows.length !== memberIds.length)
          return fail(400, 'invalid_members',
            'Mindestens ein Mitglied ist nicht verfügbar.',
            { invalid_member_ids: memberIds.filter(id =>
                !memberRows.some(r => r.id === id)) });
        // 142/9675: Doppel-Tap ohne client_room_id = keine
        // zweite identische Gruppe (<15s, gleiche Mitglieder).
        if (!clientRoomId) {
          const cand142 = await env.DB.prepare(
            `SELECT id FROM chat_rooms WHERE creator_id=? AND name=?
               AND COALESCE(description,'')=? AND visibility='private'
               AND julianday('now')-julianday(created_at) < 15.0/86400
              ORDER BY id DESC LIMIT 5`)
            .bind(me.id, nameRaw, descRaw).all().catch(() => null);
          for (const c142 of (cand142?.results || [])) {
            const mem142 = await env.DB.prepare(
              `SELECT user_id FROM chat_room_members WHERE room_id=?
                 AND role IN ('creator','moderator','member')`)
              .bind(c142.id).all().catch(() => null);
            const have142 = new Set((mem142?.results || [])
              .map(x => x.user_id));
            if (have142.size === memberIds.length + 1
                && have142.has(me.id)
                && memberIds.every(id => have142.has(id)))
              return json({ ok: true, duplicate: true, type: 'group',
                id: c142.id, room_id: c142.id, voice_only: false,
                text_and_voice: true,
                voice_url: `/api/chat-rooms/${c142.id}/voice`,
                chat: { type: 'group', id: c142.id, room_id: c142.id,
                  title: nameRaw, name: nameRaw, my_role: 'creator',
                  member_count: have142.size } });
          }
        }
        const modBlock = await moderationBlockFields(env, me,
          [nameRaw, descRaw], 'room');
        if (modBlock) return modBlock;
        const rl = (await rateLimit(env, me.id, 'whatsapp_group', 5, 60))
          || (await rateLimit(env, me.id, 'whatsapp_group_day', 20, 86400));
        if (rl) return rl;
        let roomId;
        try {
          const ins = await env.DB.prepare(
            `INSERT INTO chat_rooms
               (creator_id,name,description,max_members,visibility,client_room_id)
             VALUES (?,?,?,?, 'private',?) RETURNING id`)
            .bind(me.id, nameRaw, descRaw, MAX_MEMBERS_CAP, clientRoomId).first();
          roomId = ins.id;
          const stmts = [env.DB.prepare(
            `INSERT INTO chat_room_members(room_id,user_id,role)
             VALUES (?,?,'creator')`).bind(roomId, me.id),
            ...memberIds.map(id => env.DB.prepare(
              `INSERT INTO chat_room_members(room_id,user_id,role)
               VALUES (?,?,'member')`).bind(roomId, id))];
          if (typeof env.DB.batch === 'function') await env.DB.batch(stmts);
          else for (const st of stmts) await st.run();
        } catch (e) {
          if (roomId) await env.DB.prepare('DELETE FROM chat_rooms WHERE id=?')
            .bind(roomId).run().catch(() => {});
          // 119/7369: Race - gleicher client_room_id parallel
          // erstellt (Unique-Index): fertige Gruppe = duplicate
          // statt 503, andere Daten ehrlich 409 wie oben.
          if (!roomId && clientRoomId) {
            const dup119 = await env.DB.prepare(
              `SELECT id,name,description FROM chat_rooms
                WHERE creator_id=? AND client_room_id=?`)
              .bind(me.id, clientRoomId).first().catch(() => null);
            if (dup119 && (dup119.name !== nameRaw
                || (dup119.description || '') !== descRaw))
              return fail(409, 'client_room_conflict',
                'Diese Gruppe wurde mit anderem Namen schon erstellt. Liste aktualisieren.');
            if (dup119) {
              const mem119 = await env.DB.prepare(
                `SELECT user_id FROM chat_room_members
                  WHERE room_id=? AND role IN ('creator','moderator','member')`)
                .bind(dup119.id).all().catch(() => ({ results: [] }));
              const have119 = new Set((mem119.results || []).map(x => x.user_id));
              if (have119.size === memberIds.length + 1 && have119.has(me.id)
                  && memberIds.every(id => have119.has(id)))
                return json({ ok: true, duplicate: true, type: 'group',
                  id: dup119.id, room_id: dup119.id, voice_only: false, text_and_voice: true,
                  voice_url: `/api/chat-rooms/${dup119.id}/voice` });
              if (have119.size > memberIds.length + 1
                  || [...have119].some(id => id !== me.id && !memberIds.includes(id)))
                return fail(409, 'client_room_conflict',
                  'Diese Gruppe wurde mit anderen Mitgliedern schon erstellt. Liste aktualisieren.');
              // Mitglieder des Gewinners noch nicht fertig: 503 unten (Retry = duplicate)
            }
          }
          console.error('whatsapp group', e && e.message);
          return waUnavailable();
        }
        const members = [waPerson(me.id, me.username, me.display_name,
            me.avatar_url, me.is_test_bot, 'creator'),
          ...memberIds.map(id => { const r = memberRows.find(x => x.id === id);
            return waPerson(r.id, r.username, r.display_name, r.avatar_url,
              r.is_test_bot, 'member'); })];
        const now125 = new Date().toISOString();
        return json({ ok: true, duplicate: false, voice_only: false, text_and_voice: true,
          // 125/7951+7958: kompakt wie Liste, last_at=Erstellung
          // (Liste sortiert leere Gruppe nach created_at - null
          // hier liess die Zeile beim naechsten Poll springen).
          chat: waCompact({ type: 'group', id: roomId, room_id: roomId, title: nameRaw,
            name: nameRaw, description: descRaw, visibility: 'private',
            is_private: true, my_role: 'creator', members,
            member_count: members.length, members_truncated: false,
            last_voice: null, last_at: now125, unread_count: 0,
            voice_only: false, text_and_voice: true, call_available: false,
            voice_url: `/api/chat-rooms/${roomId}/voice` },
            safeAvatarUrl(me.avatar_url, me.username), null) }, 201);
      }
      if (seg[1] === 'direct') {
        if (unknownOption(body, ['user_id', 'friend_id']))
          return optionUnsupported('Diese Option gibt es beim Einzel-Chat nicht.');
        // 121/7585: widerspruechliche Ziel-IDs nie still erste Wahl.
        if (pickPresent(body.user_id) !== undefined
            && pickPresent(body.friend_id) !== undefined
            && String(body.user_id) !== String(body.friend_id))
          return fail(400, 'chat_target_conflict',
            'Widersprüchliche Ziel-Angaben.');
        const otherId = posInt(pickPresent(body.user_id, body.friend_id));
        if (!otherId || otherId === me.id)
          return fail(404, 'friend_not_found',
            'Freundschaft nicht gefunden. Einzel-Chats gehen nur an gegenseitige Freunde.');
        // 153/12364: Direkt-Chat oeffnen war als einzige
        // WhatsApp-Aktion ohne Rate (Gate-/ID-Probing + DB).
        { const rl = await rateLimit(env, me.id, 'whatsapp_direct', 120, 60);
          if (rl) return rl; }
        const gate = await friendVoiceGate(env, me, otherId);
        if (gate && gate.unavailable) return waUnavailable();
        if (!gate) return fail(404, 'friend_not_found',
          'Freundschaft nicht gefunden. Einzel-Chats gehen nur an gegenseitige Freunde.');
        let last = null, unread = 0, lastText142 = null; // 142/9680
        try {
          last = await env.DB.prepare(
            `SELECT id,sender_id,mime,duration_ms,created_at
               FROM friend_voice_messages
              WHERE ((sender_id=? AND receiver_id=?)
                  OR (sender_id=? AND receiver_id=?))
                AND deleted_at IS NULL AND ${validVoiceSql('')}
              ORDER BY COALESCE(julianday(created_at),0) DESC,
                       id DESC LIMIT 1`) /* 125/7958 wie Liste */
            .bind(me.id, otherId, otherId, me.id).first();
          const u = await env.DB.prepare(
            `SELECT COUNT(*) AS n FROM friend_voice_messages
              WHERE sender_id=? AND receiver_id=? AND read_at IS NULL
                AND deleted_at IS NULL AND ${validVoiceSql('')}`)
            .bind(otherId, me.id).first();
          unread = Math.max(0, Math.floor(Number(u?.n) || 0));
          // 142/9680: Direkt-Chat oeffnen zeigte nur Voice -
          // neuerer Text fehlte in Vorschau/Zeit/Ungelesen.
          lastText142 = await env.DB.prepare(
            `SELECT id,sender_id,body,created_at FROM friend_text_messages
              WHERE ((sender_id=? AND receiver_id=?)
                  OR (sender_id=? AND receiver_id=?))
                AND deleted_at IS NULL AND trim(body)<>''
              ORDER BY COALESCE(julianday(created_at),0) DESC,
                       id DESC LIMIT 1`)
            .bind(me.id, otherId, otherId, me.id).first()
            .catch(() => null);
          const ut142 = await env.DB.prepare(
            `SELECT COUNT(*) AS n FROM friend_text_messages
              WHERE sender_id=? AND receiver_id=? AND read_at IS NULL
                AND deleted_at IS NULL`).bind(otherId, me.id)
            .first().catch(() => null);
          unread += Math.max(0, Math.floor(Number(ut142?.n) || 0));
        } catch (e) { return waUnavailable(); }
        const otherRow = await env.DB.prepare(
          'SELECT is_test_bot FROM users WHERE id=?').bind(otherId)
          .first().catch(() => null);
        const other = waPerson(otherId, gate.username, gate.display_name,
          gate.avatar_url, otherRow?.is_test_bot);
        return json({ ok: true, voice_only: false, text_and_voice: true,
          chat: waCompact({ type: 'direct', id: otherId, user_id: otherId,
            title: other.display_name || other.username, other,
            members: [other], member_count: 2, members_truncated: false,
            last_voice: last ? { id: last.id, kind: 'voice',
              sender_id: last.sender_id, mine: last.sender_id === me.id,
              mime: last.mime, duration_ms: last.duration_ms,
              created_at: safeTimestamp(last.created_at),
              audio_url: `/api/chat-rooms/friend-voice/${last.id}/audio` } : null,
            last_at: last ? safeTimestamp(last.created_at) : null,
            unread_count: unread, voice_only: false, text_and_voice: true,
            call_available: false, // 115: Anruf nur Dating-Match
            voice_url: `/api/chat-rooms/friend-voice?user_id=${otherId}`,
            text_url: `/api/chat-rooms/friend-text?user_id=${otherId}` },
            other.avatar_url,
            last && last.sender_id !== me.id
              ? (other.display_name || other.username) : null),
          // 142/9680 Vorschau/Zeit = neuere von Text/Voice.
          ...(lastText142 && (!last
              || epochMs(lastText142.created_at) >= epochMs(last.created_at))
            ? { last_text: { id: lastText142.id, kind: 'text',
                  sender_id: lastText142.sender_id,
                  mine: lastText142.sender_id === me.id,
                  body: ['warn', 'permanent'].includes(
                      classifyText(lastText142.body || '', 'chat').action)
                    ? null : redactCoordinatesText(lastText142.body || ''),
                  created_at: safeTimestamp(lastText142.created_at) },
                preview_text: (lastText142.sender_id === me.id ? 'Du: ' : '')
                  + [...redactCoordinatesText(lastText142.body || '')]
                    .slice(0, 80).join(''),
                last_at: safeTimestamp(lastText142.created_at),
                time: safeTimestamp(lastText142.created_at) }
            : {}) });
      }
      // read
      if (unknownOption(body, ['type', 'chat_type', 'id', 'room_id',
          'user_id', 'match_id']))
        return optionUnsupported('Diese Option gibt es beim Gelesen-Markieren nicht.');
      // 121/7585: Typ case-insensitiv, widerspruechliche Typ-/
      // ID-Angaben ehrlich 400 statt still erste Wahl (falscher
      // Chat wurde als gelesen markiert).
      const typeA121 = typeof body.type === 'string'
        ? body.type.trim().toLowerCase() : body.type;
      const typeB121 = typeof body.chat_type === 'string'
        ? body.chat_type.trim().toLowerCase() : body.chat_type;
      if (pickPresent(typeA121) !== undefined
          && pickPresent(typeB121) !== undefined && typeA121 !== typeB121)
        return fail(400, 'chat_target_conflict',
          'Widersprüchliche Typ-Angaben.');
      const type = pickPresent(typeA121, typeB121);
      const idVals121 = [...new Set(['id', 'room_id', 'user_id', 'match_id']
        .filter(f => pickPresent(body[f]) !== undefined)
        .map(f => String(body[f])))];
      if (idVals121.length > 1)
        return fail(400, 'chat_target_conflict',
          'Widersprüchliche ID-Angaben.');
      const id = posInt(pickPresent(body.id, body.room_id,
        body.user_id, body.match_id));
      if (!['group', 'direct', 'dating'].includes(type) || !id)
        return fail(400, 'invalid_chat', 'Bitte Typ (group/direct/dating) und ID senden.');
      const rl = await rateLimit(env, me.id, 'whatsapp_read', 180, 60);
      if (rl) return rl;
      try {
        let upd; let marked116 = null; let markedText126 = 0;
        if (type === 'group') {
          const mem = await myMembership(env, id, me.id);
          if (!mem && !isMainAdminModeOn(me))
            return fail(404, 'chat_not_found', 'Chat nicht gefunden.');
          if (!mem) return json({ ok: true, type, id, unread_count: 0,
            marked_read: 0, moderation_view: true });
          // 116/7063: echte Zahl gelesener Voice zaehlen (vorher
          // meta.changes=1 Zeile, auch beim 2. Read ohne Ungelesen).
          const cnt116 = await env.DB.prepare(
            `SELECT COUNT(*) AS n, MAX(v.id) AS max_id
               FROM chatroom_voice_messages v
               JOIN users su ON su.id=v.sender_id
              WHERE v.room_id=? AND v.id>COALESCE(?,0)
                AND v.sender_id<>? AND v.deleted_at IS NULL
                AND ${validVoiceSql('v.')}
                AND (${eligibleSql('su')} OR v.sender_id=?)
                AND NOT EXISTS (SELECT 1 FROM blocks bk
                  WHERE bk.blocker_id=? AND bk.blocked_id=v.sender_id)`)
            .bind(id, mem.last_read_voice_id || 0, me.id, me.id, me.id)
            .first().catch(() => null);
          marked116 = Math.max(0, Math.floor(Number(cnt116?.n) || 0));
          // 125/7956: Wasserzeichen nur bis zur gezaehlten
          // Voice - eine waehrend des Reads eintreffende neue
          // Voice wurde sonst ungesehen als gelesen markiert
          // (Badge verschwand, Flackern). MAX() nie zurueck.
          const wm125 = Math.max(0, Math.floor(Number(cnt116?.max_id) || 0));
          upd = await env.DB.prepare(
            `UPDATE chat_room_members
                SET last_read_voice_id=MAX(COALESCE(last_read_voice_id,0),?)
              WHERE room_id=? AND user_id=?`).bind(wm125, id, me.id).run();
          // 126 TEXT: Text-Wasserzeichen bis zur jetzt sichtbaren
          // Textnachricht (Race wie Voice 125/7956).
          const cntT126 = await env.DB.prepare(
            `SELECT COUNT(*) AS n, MAX(t.id) AS max_id
               FROM chat_room_messages t
              WHERE t.room_id=? AND t.id>COALESCE(?,0)
                AND t.sender_id<>? AND t.deleted_at IS NULL
                AND trim(t.body)<>''
                AND NOT EXISTS (SELECT 1 FROM blocks bk
                                 WHERE bk.blocker_id=? AND bk.blocked_id=t.sender_id)`)
            .bind(id, mem.last_read_message_id || 0, me.id, me.id)
            .first().catch(() => null);
          markedText126 = Math.max(0, Math.floor(Number(cntT126?.n) || 0));
          await env.DB.prepare(
            `UPDATE chat_room_members
                SET last_read_message_id=MAX(COALESCE(last_read_message_id,0),?)
              WHERE room_id=? AND user_id=?`)
            .bind(Math.max(0, Math.floor(Number(cntT126?.max_id) || 0)),
              id, me.id).run();
        } else if (type === 'direct') {
          const gate = await friendVoiceGate(env, me, id);
          if (gate && gate.unavailable) return waUnavailable();
          if (!gate) return fail(404, 'chat_not_found', 'Chat nicht gefunden.');
          // 125/7956: nur bis zur jetzt sichtbaren Voice lesen.
          const mxD125 = await env.DB.prepare(
            `SELECT MAX(id) AS max_id FROM friend_voice_messages
              WHERE sender_id=? AND receiver_id=? AND read_at IS NULL
                AND deleted_at IS NULL AND ${validVoiceSql('')}`)
            .bind(id, me.id).first().catch(() => null);
          upd = await env.DB.prepare(
            `UPDATE friend_voice_messages SET read_at=CURRENT_TIMESTAMP
              WHERE sender_id=? AND receiver_id=? AND read_at IS NULL
                AND id<=?
                AND deleted_at IS NULL AND ${validVoiceSql('')}`)
            .bind(id, me.id, Math.max(0, Number(mxD125?.max_id) || 0)).run();
          const mxT142 = await env.DB.prepare(
            `SELECT MAX(id) AS m FROM friend_text_messages
              WHERE sender_id=? AND receiver_id=? AND read_at IS NULL
                AND deleted_at IS NULL`).bind(id, me.id)
            .first().catch(() => null);
          const updT126 = await env.DB.prepare(
            `UPDATE friend_text_messages SET read_at=CURRENT_TIMESTAMP
              WHERE sender_id=? AND receiver_id=? AND read_at IS NULL
                AND deleted_at IS NULL AND id<=?`)
            .bind(id, me.id, Math.max(0, Number(mxT142?.m) || 0)).run() // 142/9677
            .catch(() => null);
          markedText126 = Math.max(0,
            Math.floor(Number(updT126?.meta?.changes) || 0));
        } else {
          const gate = await datingVoiceGate(env, me, id);
          if (gate && gate.unavailable) return waUnavailable();
          if (!gate) return fail(404, 'chat_not_found', 'Chat nicht gefunden.');
          const mxM125 = await env.DB.prepare(
            `SELECT MAX(id) AS max_id FROM dating_voice_messages
              WHERE match_id=? AND receiver_id=? AND read_at IS NULL
                AND sender_id=? AND deleted_at IS NULL
                AND ${validVoiceSql('')}`)
            .bind(id, me.id, gate.other_id).first().catch(() => null);
          upd = await env.DB.prepare(
            `UPDATE dating_voice_messages SET read_at=CURRENT_TIMESTAMP
              WHERE match_id=? AND receiver_id=? AND read_at IS NULL
                AND sender_id=? AND id<=?
                AND deleted_at IS NULL AND ${validVoiceSql('')}`)
            .bind(id, me.id, gate.other_id,
              Math.max(0, Number(mxM125?.max_id) || 0)).run(); // 125/7956
          const mxT142 = await env.DB.prepare(
            `SELECT MAX(id) AS m FROM messages WHERE match_id=?
               AND sender_id=? AND receiver_id=? AND read_at IS NULL
               AND trim(body)<>''`).bind(id, gate.other_id, me.id)
            .first().catch(() => null);
          const updT126 = await env.DB.prepare(
            `UPDATE messages SET read_at=CURRENT_TIMESTAMP
              WHERE match_id=? AND sender_id=? AND receiver_id=?
                AND read_at IS NULL AND id<=?`)
            .bind(id, gate.other_id, me.id,
              Math.max(0, Number(mxT142?.m) || 0)).run()
            .catch(() => null); // 142/9676+9677
          markedText126 = Math.max(0,
            Math.floor(Number(updT126?.meta?.changes) || 0));
        }
        return json({ ok: true, type, id, unread_count: 0,
          marked_read: (type === 'group' && typeof marked116 === 'number'
            ? marked116
            : Math.max(0, Math.floor(Number(upd?.meta?.changes) || 0)))
            + markedText126, // 126 TEXT+Voice
          voice_only: false, text_and_voice: true });
      } catch (e) { console.error('whatsapp read', e && e.message); return waUnavailable(); }
    }
    return fail(404, 'not_found', 'Route nicht gefunden');
  }

  // ----- 126 TEXT: Einzel-Text + Match-Text wie WhatsApp -----
  // POST/GET friend-text {user_id,body|text,client_msg_id?}
  // POST friend-text/read {user_id}  DELETE friend-text/:id
  // POST/GET match-text {match_id,body|text,client_msg_id?}
  // POST match-text/read {match_id}
  // Aliase friend-voice/text + match-voice/text (POST) echt.
  if (['friend-text', 'match-text'].includes(seg[0]) ||
      (['friend-voice', 'match-voice'].includes(seg[0]) &&
       seg.length === 2 && seg[1] === 'text' && method === 'POST')) {
    const isMatch = seg[0].startsWith('match');
    // 142/9678: TEST-Dating (nur Haupt-Admin, app.js admin/
    // dating-test) nie ueber Normal-Match-Routen vermischen.
    if (isMatch && [...url.searchParams.keys()].some(k =>
        /test|slot/i.test(k)))
      return fail(404, 'match_not_found', 'Chat nicht gefunden. Text geht nur nach einem Match.');
    const unavailable = () => fail(503, 'text_unavailable',
      'Textnachrichten sind gerade nicht verfügbar. Bitte erneut versuchen.',
      { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 });
    const notFound = () => isMatch
      ? fail(404, 'match_not_found', 'Chat nicht gefunden. Text geht nur nach einem Match.')
      : fail(404, 'friend_not_found',
          'Freundschaft nicht gefunden. Text geht nur an gegenseitige Freunde.');
    const gateFor = async (id) => isMatch
      ? datingVoiceGate(env, me, id) : friendVoiceGate(env, me, id);
    if (method === 'GET' && seg.length === 1 &&
        ['friend-text', 'match-text'].includes(seg[0])) {
      if (queryConflict153(url, ['user_id', 'receiver_id',
            'friend_id', 'match_id', 'after_id', 'before_id',
            'limit'])
          || (!isMatch && targetConflict153(
            Object.fromEntries(['user_id', 'receiver_id',
              'friend_id'].map(k => [k,
                url.searchParams.get(k) ?? undefined])),
            ['user_id', 'receiver_id', 'friend_id'])))
        return fail(400, 'text_target_conflict',
          'Widersprüchliche Ziel-Angaben.');
      const id = posInt(url.searchParams.get(
        isMatch ? 'match_id' : 'user_id'));
      if (!id || (!isMatch && id === me.id)) return notFound();
      const gate = await gateFor(id);
      if (gate && gate.unavailable) return unavailable();
      if (!gate) return notFound();
      const rlList = await rateLimit(env, me.id, 'text_list', 180, 60);
      if (rlList) return rlList;
      const afterRaw = url.searchParams.get('after_id');
      const beforeRaw = url.searchParams.get('before_id');
      if (afterRaw !== null && beforeRaw !== null)
        return fail(400, 'invalid_cursor',
          'after_id und before_id nicht zusammen senden.');
      for (const raw of [afterRaw, beforeRaw])
        if (raw !== null && raw !== '0' && !posInt(raw))
          return fail(400, 'invalid_cursor', 'Ungültiger Nachrichten-Cursor.');
      const limit = clampLimit(url.searchParams.get('limit'), 50, 100);
      const base = isMatch
        ? `SELECT t.id,t.match_id,t.sender_id,t.receiver_id,t.body,
                  t.client_msg_id,t.read_at,t.edited_at,t.created_at,
                  su.username AS sender_username,
                  su.display_name AS sender_display_name,
                  su.avatar_url AS sender_avatar_url,
                  su.is_test_bot AS sender_is_test_bot
             FROM messages t JOIN users su ON su.id=t.sender_id
            WHERE t.match_id=? AND trim(t.body)<>''
              AND ((t.sender_id=? AND t.receiver_id=?)
                OR (t.sender_id=? AND t.receiver_id=?))`
        : `SELECT t.id,t.sender_id,t.receiver_id,t.body,
                  t.client_msg_id,t.read_at,t.edited_at,t.created_at,
                  su.username AS sender_username,
                  su.display_name AS sender_display_name,
                  su.avatar_url AS sender_avatar_url,
                  su.is_test_bot AS sender_is_test_bot
             FROM friend_text_messages t
             JOIN users su ON su.id=t.sender_id
            WHERE t.deleted_at IS NULL
              AND ((t.sender_id=? AND t.receiver_id=?)
                OR (t.sender_id=? AND t.receiver_id=?))`;
      const binds = isMatch ? [id, me.id, gate.other_id, gate.other_id, me.id] // 142/9676 nur Paar
        : [me.id, id, id, me.id];
      try {
        if (afterRaw !== null) {
          const after = afterRaw === '0' ? 0 : posInt(afterRaw);
          const { results } = await env.DB.prepare(
            base + ' AND t.id>? ORDER BY t.id ASC LIMIT ?')
            .bind(...binds, after, limit + 1).all();
          const rows = results || [], page = rows.slice(0, limit);
          return json({ ok: true, has_more: rows.length > limit,
            next_after_id: page.length ? page[page.length - 1].id : after,
            text_messages: page.map(r => textView(r, me.id,
              isMatch ? { match_id: id } : {})),
            messages: page.map(r => textView(r, me.id,
              isMatch ? { match_id: id } : {})) });
        }
        const before = beforeRaw === null || beforeRaw === '0'
          ? null : posInt(beforeRaw);
        const { results } = await env.DB.prepare(
          base + (before !== null ? ' AND t.id<?' : '') +
          ' ORDER BY t.id DESC LIMIT ?')
          .bind(...binds, ...(before !== null ? [before] : []),
            limit + 1).all();
        const rows = (results || []).reverse();
        const page = rows.length > limit
          ? rows.slice(rows.length - limit) : rows;
        return json({ ok: true, has_more: rows.length > limit,
          // 129/8363: Cursor fuer aeltere Seite ehrlich dazu.
          next_before_id: page.length ? page[0].id : null,
          next_after_id: page.length ? page[page.length - 1].id : null,
          text_messages: page.map(r => textView(r, me.id,
            isMatch ? { match_id: id } : {})),
          messages: page.map(r => textView(r, me.id,
            isMatch ? { match_id: id } : {})) });
      } catch (e) { return unavailable(); }
    }
    if (method === 'POST' &&
        (seg.length === 1 ||
         (seg.length === 2 && seg[1] === 'text'))) {
      // 153/12362: Sendeversuche wie Voice-Attempt begrenzt
      // (Fehl-/Gate-/Moderations-Versuche zaehlen, Erfolg
      // weiter text_send 30/min + 1000/Tag).
      { const rlA = await rateLimit(env, me.id, 'text_attempt', 60, 60);
        if (rlA) return rlA; }
      const { body, error } = await readBody(request);
      if (error) return error;
      const allowed = isMatch
        ? ['match_id', 'body', 'text', 'message', 'client_msg_id']
        : ['user_id', 'receiver_id', 'friend_id', 'body', 'text',
           'message', 'client_msg_id'];
      const ov = textOptionViolation(body, allowed);
      if (ov) return ov;
      if (!isMatch && targetConflict153(body,
            ['user_id', 'receiver_id', 'friend_id']))
        return fail(400, 'text_target_conflict',
          'Widersprüchliche Ziel-Angaben.');
      const id = posInt(isMatch ? body.match_id
        : pickPresent(body.user_id, body.receiver_id, body.friend_id));
      if (!id || (!isMatch && id === me.id)) return notFound();
      const tb = textBodyOf(body, TEXT_MAX);
      if (tb.error) return tb.error;
      const ci = textClientId(body);
      if (ci.error) return ci.error;
      const gate = await gateFor(id);
      if (gate && gate.unavailable) return unavailable();
      if (!gate) return notFound();
      const receiverId = isMatch ? gate.other_id : id;
      // Idempotenz vor Moderation/Rate: exakter Retry ohne
      // neue Verwarnung und ohne Doppel-Nachricht.
      if (ci.id) {
        const dup = await env.DB.prepare(isMatch
          ? `SELECT id,match_id,sender_id,receiver_id,body,read_at,created_at
               FROM messages WHERE sender_id=? AND client_msg_id=?`
          : `SELECT id,sender_id,receiver_id,body,read_at,created_at,deleted_at
               FROM friend_text_messages
              WHERE sender_id=? AND client_msg_id=?`)
          .bind(me.id, ci.id).first().catch(() => null);
        if (dup) {
          const sameTarget = isMatch ? dup.match_id === id
            : dup.receiver_id === id;
          if (!sameTarget || dup.body !== tb.text)
            return fail(409, 'client_msg_conflict',
              'Diese Nachricht wurde mit anderem Inhalt schon gesendet.');
          return json({ ok: true, id: dup.id, duplicate: true,
            deleted: !!dup.deleted_at,
            text_message: dup.deleted_at ? null
              : textView(dup, me.id, isMatch ? { match_id: id } : {}),
            message: dup.deleted_at ? null
              : textView(dup, me.id, isMatch ? { match_id: id } : {}) });
        }
      }
      const mod = await moderationBlock(env, me, tb.raw,
        isMatch ? 'dating' : 'chat');
      if (mod) return mod;
      const rl = await textRate(env, me);
      if (rl) return rl;
      let inserted;
      try {
        inserted = isMatch
          // 132: atomar wie Match-Voice - Unmatch/Block/Dating-Aus
          // zwischen Gate und Insert sendet nichts mehr.
          ? await env.DB.prepare(
              `INSERT OR IGNORE INTO messages
                 (match_id,sender_id,receiver_id,body,client_msg_id,created_at)
               SELECT m.id, ?, u.id, ?, ?,
                      strftime('%Y-%m-%d %H:%M:%f','now')` +
               voiceGateSql('').slice('SELECT '.length))
              .bind(me.id, tb.text, ci.id,
                ...voiceGateBinds(me.id, id)).run()
          : await env.DB.prepare(
              `INSERT OR IGNORE INTO friend_text_messages
                 (sender_id,receiver_id,body,client_msg_id,created_at)
               SELECT ?,?,?,?,strftime('%Y-%m-%d %H:%M:%f','now') WHERE EXISTS (SELECT 1 FROM users u` +
                FRIEND_GATE_WHERE.replace('ELIGIBLE_U',
                  eligibleSql('u')) + ')')
              .bind(me.id, id, tb.text, ci.id,
                ...friendGateBinds(me.id, id)).run();
      } catch (e) { return unavailable(); }
      if (!(inserted.meta && inserted.meta.changes)) {
        // Race: Gate weg oder paralleler Retry mit gleicher ID.
        if (ci.id) {
          const dup2 = await env.DB.prepare(isMatch
            ? 'SELECT id,body,match_id,sender_id,receiver_id,read_at,created_at FROM messages WHERE sender_id=? AND client_msg_id=?'
            : 'SELECT id,body,sender_id,receiver_id,read_at,created_at,deleted_at FROM friend_text_messages WHERE sender_id=? AND client_msg_id=?')
            .bind(me.id, ci.id).first().catch(() => null);
          // 132: Race-Duplikat nur bei gleichem Ziel+Inhalt wie
          // Vorab-Check, sonst falsches ok ohne Versand ans Ziel.
          if (dup2 && dup2.body === tb.text &&
              (isMatch ? dup2.match_id === id
                       : dup2.receiver_id === id))
            return json({ ok: true, id: dup2.id, duplicate: true,
              deleted: !!dup2.deleted_at,
              text_message: dup2.deleted_at ? null : textView(dup2, me.id,
                isMatch ? { match_id: id } : {}),
              message: dup2.deleted_at ? null : textView(dup2, me.id,
                isMatch ? { match_id: id } : {}) });
        }
        return notFound();
      }
      const saved = await env.DB.prepare(isMatch
        ? `SELECT t.id,t.match_id,t.sender_id,t.receiver_id,t.body,
                  t.client_msg_id,t.read_at,t.edited_at,t.created_at,
                  su.username AS sender_username,
                  su.display_name AS sender_display_name,
                  su.avatar_url AS sender_avatar_url,
                  su.is_test_bot AS sender_is_test_bot
             FROM messages t JOIN users su ON su.id=t.sender_id
            WHERE t.id=?`
        : `SELECT t.id,t.sender_id,t.receiver_id,t.body,
                  t.client_msg_id,t.read_at,t.edited_at,t.created_at,
                  su.username AS sender_username,
                  su.display_name AS sender_display_name,
                  su.avatar_url AS sender_avatar_url,
                  su.is_test_bot AS sender_is_test_bot
             FROM friend_text_messages t
             JOIN users su ON su.id=t.sender_id WHERE t.id=?`)
        .bind(inserted.meta.last_row_id).first().catch(() => null);
      if (!saved) return unavailable();
      const view = textView(saved, me.id,
        isMatch ? { match_id: id } : {});
      return json({ ok: true, id: saved.id, duplicate: false,
        text_message: view, message: view }, 201);
    }
    if (method === 'POST' && seg.length === 2 && seg[1] === 'read') {
      const { body, error } = await readBody(request);
      if (error) return error;
      const ov = textOptionViolation(body, isMatch
        ? ['match_id'] : ['user_id', 'friend_id']);
      if (ov) return ov;
      if (!isMatch && targetConflict153(body,
            ['user_id', 'friend_id']))
        return fail(400, 'text_target_conflict',
          'Widersprüchliche Ziel-Angaben.');
      const id = posInt(isMatch ? body.match_id
        : pickPresent(body.user_id, body.friend_id));
      if (!id || (!isMatch && id === me.id)) return notFound();
      const gate = await gateFor(id);
      if (gate && gate.unavailable) return unavailable();
      if (!gate) return notFound();
      const rl = await rateLimit(env, me.id, 'text_read', 180, 60);
      if (rl) return rl;
      try {
        // 142/9677: nur bis jetzt sichtbare ID lesen + nur Paar.
        const mx142 = await env.DB.prepare(isMatch
          ? `SELECT MAX(id) AS m FROM messages WHERE match_id=?
               AND sender_id=? AND receiver_id=? AND read_at IS NULL
               AND trim(body)<>''`
          : `SELECT MAX(id) AS m FROM friend_text_messages
              WHERE sender_id=? AND receiver_id=? AND read_at IS NULL
                AND deleted_at IS NULL`)
          .bind(...(isMatch ? [id, gate.other_id, me.id] : [id, me.id]))
          .first().catch(() => null);
        const upd = isMatch
          ? await env.DB.prepare(
              `UPDATE messages SET read_at=CURRENT_TIMESTAMP
                WHERE match_id=? AND sender_id=? AND receiver_id=?
                  AND read_at IS NULL AND id<=?`)
              .bind(id, gate.other_id, me.id,
                Math.max(0, Number(mx142?.m) || 0)).run()
          : await env.DB.prepare(
              `UPDATE friend_text_messages
                  SET read_at=CURRENT_TIMESTAMP
                WHERE sender_id=? AND receiver_id=? AND read_at IS NULL
                  AND deleted_at IS NULL AND id<=?`)
              .bind(id, me.id, Math.max(0, Number(mx142?.m) || 0)).run();
        return json({ ok: true,
          marked_read: (upd.meta && upd.meta.changes) || 0 });
      } catch (e) { return unavailable(); }
    }
    if (method === 'POST' && seg.length === 3 && seg[2] === 'edit') {
      // 153/12005: eigene Textnachricht echt bearbeiten (nur
      // Sender, Moderation+Rate wie Senden, kein Fake-Edit).
      const textId = posInt(seg[1]);
      if (!textId) return fail(400, 'invalid_text',
        'Ungültige Nachricht.');
      const { body, error } = await readBody(request);
      if (error) return error;
      const ov = textOptionViolation(body, ['body', 'text']);
      if (ov) return ov;
      const tb = textBodyOf(body, TEXT_MAX);
      if (tb.error) return tb.error;
      /*153 Edit-Gate: Eigentum+Block/Unmatch vor Moderation/Rate*/
      let ownRow153;
      try { ownRow153 = isMatch
        ? await env.DB.prepare('SELECT match_id AS gid,body,edited_at FROM messages WHERE id=? AND sender_id=?').bind(textId, me.id).first()
        : await env.DB.prepare('SELECT receiver_id AS gid,body,edited_at FROM friend_text_messages WHERE id=? AND sender_id=? AND deleted_at IS NULL').bind(textId, me.id).first();
      } catch (e) { return unavailable(); }
      if (!ownRow153) return fail(404, 'text_not_found', 'Nachricht nicht gefunden');
      const gate153 = await gateFor(ownRow153.gid);
      if (gate153 && gate153.unavailable) return unavailable();
      if (!gate153) return notFound();
      // 155/13128: identischer Edit idempotent, kein Rate-/
      // Moderations-Verbrauch, edited_at bleibt ehrlich alt.
      if (ownRow153.body === tb.text)
        return json({ ok: true, edited_text_id: textId,
          body: tb.text, unchanged: true,
          edited_at: safeTimestamp(ownRow153.edited_at) });
      const mod = await moderationBlock(env, me, tb.raw,
        isMatch ? 'dating' : 'chat');
      if (mod) return mod;
      const rl = await textRate(env, me);
      if (rl) return rl;
      let upd;
      try {
        upd = isMatch
          ? await env.DB.prepare(
              `UPDATE messages SET body=?,
                 edited_at=strftime('%Y-%m-%d %H:%M:%f','now')
                WHERE id=? AND sender_id=? AND body<>?`)
              .bind(tb.text, textId, me.id, tb.text).run()
          : await env.DB.prepare(
              `UPDATE friend_text_messages SET body=?,
                 edited_at=strftime('%Y-%m-%d %H:%M:%f','now')
                WHERE id=? AND sender_id=? AND deleted_at IS NULL
                  AND body<>?`)
              .bind(tb.text, textId, me.id, tb.text).run();
      } catch (e) { return unavailable(); }
      if (!upd || !(upd.meta && upd.meta.changes)) {
        // 155/13128 Race: paralleler Edit auf denselben Text
        // ist Erfolg (unchanged), sonst ehrlich 404.
        const again = await env.DB.prepare(isMatch
          ? 'SELECT body,edited_at FROM messages WHERE id=? AND sender_id=?'
          : 'SELECT body,edited_at FROM friend_text_messages WHERE id=? AND sender_id=? AND deleted_at IS NULL')
          .bind(textId, me.id).first().catch(() => null);
        if (again && again.body === tb.text)
          return json({ ok: true, edited_text_id: textId,
            body: tb.text, unchanged: true,
            edited_at: safeTimestamp(again.edited_at) });
        return fail(404, 'text_not_found', 'Nachricht nicht gefunden');
      }
      const after155 = await env.DB.prepare(isMatch
        ? 'SELECT edited_at FROM messages WHERE id=? AND sender_id=?'
        : 'SELECT edited_at FROM friend_text_messages WHERE id=? AND sender_id=?')
        .bind(textId, me.id).first().catch(() => null);
      return json({ ok: true, edited_text_id: textId, body: tb.text,
        unchanged: false,
        edited_at: safeTimestamp(after155 && after155.edited_at) });
    }
    if (method === 'DELETE' && seg.length === 2) {
      // 130/8406: eigene Match-Textnachricht loeschen wie
      // Freund-Text/Voice (messages hat kein deleted_at und
      // body-CHECK >=1, darum Zeile hart entfernen; Report-
      // message_id wird per FK SET NULL). Nur eigene.
      const v = await emptyBodyViolation(request);
      if (v) return v;
      const textId = posInt(seg[1]);
      if (!textId) return fail(400, 'invalid_text',
        'Ungültige Nachricht.');
      if (isMatch) {
        const own = await env.DB.prepare(
          'SELECT id FROM messages WHERE id=? AND sender_id=?')
          .bind(textId, me.id).first().catch(() => null);
        if (!own)
          return fail(404, 'text_not_found', 'Nachricht nicht gefunden');
        // 153/12363: Loeschen 30/min wie Voice/Raum-Text.
        { const rl = await rateLimit(env, me.id, 'text_delete', 30, 60);
          if (rl) return rl; }
        const del = await env.DB.prepare(
          'DELETE FROM messages WHERE id=? AND sender_id=?')
          .bind(textId, me.id).run().catch(() => null);
        if (!del || !(del.meta && del.meta.changes))
          return fail(404, 'text_not_found', 'Nachricht nicht gefunden');
        return json({ ok: true, deleted_text_id: textId,
          already_deleted: false });
      }
      const row = await env.DB.prepare(
        'SELECT id,sender_id,deleted_at FROM friend_text_messages WHERE id=?')
        .bind(textId).first().catch(() => null);
      if (!row || row.sender_id !== me.id)
        return fail(404, 'text_not_found', 'Nachricht nicht gefunden');
      if (row.deleted_at) return json({ ok: true,
        deleted_text_id: textId, already_deleted: true });
      { const rl = await rateLimit(env, me.id, 'text_delete', 30, 60);
        if (rl) return rl; } // 153/12363 schon geloescht frei
      const upd = await env.DB.prepare(
        `UPDATE friend_text_messages
            SET deleted_at=CURRENT_TIMESTAMP,body='Gelöscht'
          WHERE id=? AND sender_id=? AND deleted_at IS NULL`)
        .bind(textId, me.id).run();
      return json({ ok: true, deleted_text_id: textId,
        already_deleted: !(upd.meta && upd.meta.changes) });
    }
    return fail(404, 'not_found', 'Route nicht gefunden');
  }

  // ----- Freunde-Sprachnachrichten (nur Voice, 91/4561-4565) -----
  // POST   friend-voice {user_id,audio|audio_base64,mime,duration_ms,client_msg_id?}
  // GET    friend-voice?user_id=&after_id=&before_id=&limit=
  // GET    friend-voice (ohne user_id: Threads + Ungelesen)
  // POST   friend-voice/read {user_id}
  // GET    friend-voice/:id/audio   DELETE friend-voice/:id (eigene)
  // Text-Routen (text/message/messages) ehrlich voice_only.
  if (seg[0] === 'friend-voice') {
    const unavailable = () => fail(503, 'voice_unavailable',
      'Freunde-Sprachnachrichten sind gerade nicht verfügbar. Bitte erneut versuchen.',
      { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 }); // 109/6367
    const notFriend = () => fail(404, 'friend_not_found',
      'Freundschaft nicht gefunden. Sprachnachrichten gehen nur an gegenseitige Freunde.');
    if (method === 'POST' && seg.length === 2 &&
        ['image', 'images', 'comment',
         'comments', 'sticker', 'gif', 'location', 'poll', 'reaction',
         'photo', 'video', 'file', 'attachment',
         'reply', 'replies', 'react', 'reactions', 'typing', 'note',
         'notes', 'caption', 'transcript', 'standort'].includes(seg[1]))
      return fail(400, 'unsupported_content',
        'Das geht hier nicht. Text oder Sprachnachricht kannst du im Chat senden.');
    if (method === 'GET' && seg.length === 1 &&
        url.searchParams.get('user_id') === null) {
      const rlT = await rateLimit(env, me.id, 'friend_voice_threads', 120, 60);
      if (rlT) return rlT;
      if (queryConflict153(url, ['limit', 'offset']))
        return fail(400, 'voice_target_conflict',
          'Widersprüchliche Angaben.'); // 153/12361
      // Nur Threads mit noch bestehender Freundschaft/ohne Block;
      // kein Stadt-/Standort-/Rang-Feld, Ungelesen ehrlich gezählt.
      const { results } = await env.DB.prepare(
        `SELECT u.id AS user_id, u.username, u.display_name, u.avatar_url, u.is_test_bot,
                MAX(v.id) AS last_voice_id, MAX(v.created_at) AS last_at,
                SUM(CASE WHEN v.receiver_id=? AND v.read_at IS NULL
                          AND v.deleted_at IS NULL THEN 1 ELSE 0 END)
                  AS unread_count
           FROM friend_voice_messages v
           JOIN users u ON u.id = CASE WHEN v.sender_id=?
                                        THEN v.receiver_id ELSE v.sender_id END
          WHERE (v.sender_id=? OR v.receiver_id=?) AND v.deleted_at IS NULL
            AND ${validVoiceSql('v.')}
            AND ${eligibleSql('u')}
            AND EXISTS (SELECT 1 FROM follows f1
                         WHERE f1.follower_id=? AND f1.following_id=u.id)
            AND EXISTS (SELECT 1 FROM follows f2
                         WHERE f2.follower_id=u.id AND f2.following_id=?)
            AND NOT EXISTS (SELECT 1 FROM blocks bk
                             WHERE (bk.blocker_id=? AND bk.blocked_id=u.id)
                                OR (bk.blocker_id=u.id AND bk.blocked_id=?))
          GROUP BY u.id ORDER BY MAX(COALESCE(julianday(v.created_at),0)) DESC, last_voice_id DESC LIMIT 101`)
        .bind(me.id, me.id, me.id, me.id, me.id, me.id, me.id, me.id).all()
        .catch(() => null);
      if (!results) return unavailable();
      const threads = results.slice(0, 100).map(r => ({
        user: { id: r.user_id, username: safeUsername(r.username),
          display_name: botDisplay126(r.display_name, r.username, r.is_test_bot),
          avatar_url: safeAvatarUrl(r.avatar_url, r.username),
          is_test_bot: strictBot104(r.is_test_bot) },
        last_voice_id: r.last_voice_id, last_at: safeTimestamp(r.last_at),
        unread_count: Math.max(0, Math.floor(Number(r.unread_count) || 0)),
      }));
      // 126 TEXT: Text-Threads zusammenfuehren (Vorschau/
      // Ungelesen Text+Voice, auch reine Text-Chats sichtbar).
      try {
        const { results: trows } = await env.DB.prepare(
          `SELECT u.id AS user_id,u.username,u.display_name,
                  u.avatar_url,u.is_test_bot,
                  MAX(t.id) AS last_text_id,MAX(t.created_at) AS last_at,
                  SUM(CASE WHEN t.receiver_id=? AND t.read_at IS NULL
                            AND t.deleted_at IS NULL THEN 1 ELSE 0 END)
                    AS unread_count,
                  (SELECT t2.body FROM friend_text_messages t2
                    WHERE t2.deleted_at IS NULL
                      AND ((t2.sender_id=? AND t2.receiver_id=u.id)
                        OR (t2.sender_id=u.id AND t2.receiver_id=?))
                    ORDER BY COALESCE(julianday(t2.created_at),0) DESC,
                             t2.id DESC LIMIT 1) AS last_body
             FROM friend_text_messages t
             JOIN users u ON u.id = CASE WHEN t.sender_id=?
                                          THEN t.receiver_id ELSE t.sender_id END
            WHERE (t.sender_id=? OR t.receiver_id=?) AND t.deleted_at IS NULL
              AND ${eligibleSql('u')}
              AND EXISTS (SELECT 1 FROM follows f1
                           WHERE f1.follower_id=? AND f1.following_id=u.id)
              AND EXISTS (SELECT 1 FROM follows f2
                           WHERE f2.follower_id=u.id AND f2.following_id=?)
              AND NOT EXISTS (SELECT 1 FROM blocks bk
                               WHERE (bk.blocker_id=? AND bk.blocked_id=u.id)
                                  OR (bk.blocker_id=u.id AND bk.blocked_id=?))
            GROUP BY u.id LIMIT 101`)
          .bind(me.id, me.id, me.id, me.id, me.id, me.id,
            me.id, me.id, me.id, me.id).all();
        const byUser = new Map(threads.map(t => [t.user.id, t]));
        for (const r of trows || []) {
          const un = Math.max(0, Math.floor(Number(r.unread_count) || 0));
          const body = ['warn', 'permanent'].includes(
              classifyText(r.last_body || '', 'chat').action)
            ? null : redactCoordinatesText(r.last_body || '');
          const ex = byUser.get(r.user_id);
          if (ex) {
            ex.unread_count += un;
            ex.last_text_id = r.last_text_id;
            if (!ex.last_at || epochMs(r.last_at) >= epochMs(ex.last_at)) { /* 132 */
              ex.last_at = safeTimestamp(r.last_at);
              ex.preview_text = body
                ? [...body].slice(0, 80).join('') : 'Nachricht';
            } else ex.preview_text = '🎙️ Sprachnachricht';
          } else {
            const t = { user: { id: r.user_id,
                username: safeUsername(r.username),
                display_name: botDisplay126(r.display_name,
                  r.username, r.is_test_bot),
                avatar_url: safeAvatarUrl(r.avatar_url, r.username),
                is_test_bot: strictBot104(r.is_test_bot) },
              last_voice_id: null, last_text_id: r.last_text_id,
              last_at: safeTimestamp(r.last_at), unread_count: un,
              preview_text: body
                ? [...body].slice(0, 80).join('') : 'Nachricht' };
            threads.push(t); byUser.set(r.user_id, t);
          }
        }
        for (const t of threads)
          if (!t.preview_text)
            t.preview_text = t.last_voice_id
              ? '🎙️ Sprachnachricht' : 'Noch keine Nachricht';
        threads.sort((a, b) => epochMs(b.last_at) - epochMs(a.last_at) ||
          ((b.last_text_id || b.last_voice_id || 0) -
           (a.last_text_id || a.last_voice_id || 0))); /* 132 */
      } catch (e) { /* Voice-Threads bleiben echt */ }
      // 129/8363: Offset/Limit echt statt fixer 100 ohne Weg.
      const tLimit = clampLimit(url.searchParams.get('limit'), 100, 100);
      const tOffset = clampOffset(url.searchParams.get('offset'));
      const tHasMore = threads.length > tOffset + tLimit;
      return json({ ok: true,
        threads: threads.slice(tOffset, tOffset + tLimit),
        has_more: tHasMore, limit: tLimit, offset: tOffset,
        next_offset: tHasMore ? tOffset + tLimit : null,
        unread_total: threads.reduce((s, t) => s + t.unread_count, 0) });
    }
    if (method === 'GET' && seg.length === 1) {
      if (queryConflict153(url, ['user_id', 'after_id',
            'before_id', 'limit']))
        return fail(400, 'voice_target_conflict',
          'Widersprüchliche Ziel-Angaben.');
      const otherId = posInt(url.searchParams.get('user_id'));
      if (!otherId || otherId === me.id) return notFriend();
      const gate = await friendVoiceGate(env, me, otherId);
      if (gate && gate.unavailable) return unavailable();
      if (!gate) return notFriend();
      const rlList = await rateLimit(env, me.id, 'friend_voice_list', 120, 60);
      if (rlList) return rlList;
      const afterRaw = url.searchParams.get('after_id');
      const beforeRaw = url.searchParams.get('before_id');
      if (afterRaw !== null && beforeRaw !== null)
        return fail(400, 'invalid_cursor', 'after_id und before_id nicht zusammen senden.');
      for (const raw of [afterRaw, beforeRaw])
        if (raw !== null && raw !== '0' && !posInt(raw))
          return fail(400, 'invalid_cursor', 'Ungültiger Nachrichten-Cursor.');
      const limit = clampLimit(url.searchParams.get('limit'), 50, 100);
      const base = `SELECT v.id,v.sender_id,v.receiver_id,v.mime,v.byte_size,
               v.duration_ms,v.client_msg_id,v.created_at,v.read_at,
               su.username AS sender_username,
               su.display_name AS sender_display_name,
               su.avatar_url AS sender_avatar_url,su.is_test_bot AS sender_is_test_bot
          FROM friend_voice_messages v JOIN users su ON su.id=v.sender_id
         WHERE v.deleted_at IS NULL AND ${validVoiceSql('v.')}
           AND ((v.sender_id=? AND v.receiver_id=?)
             OR (v.sender_id=? AND v.receiver_id=?))`;
      const binds = [me.id, otherId, otherId, me.id];
      let rows;
      if (afterRaw !== null) {
        const after = afterRaw === '0' ? 0 : posInt(afterRaw);
        const { results } = await env.DB.prepare(
          base + ' AND v.id>? ORDER BY v.id ASC LIMIT ?')
          .bind(...binds, after, limit + 1).all();
        rows = results || [];
        const page = rows.slice(0, limit);
        return json({ ok: true, has_more: rows.length > limit,
          next_after_id: page.length ? page[page.length - 1].id : after,
          voice_messages: page.map(r => friendVoiceView(r, me.id)) });
      }
      const before = beforeRaw === null || beforeRaw === '0'
        ? null : posInt(beforeRaw);
      const { results } = await env.DB.prepare(
        base + (before !== null ? ' AND v.id<?' : '') +
        ' ORDER BY v.id DESC LIMIT ?')
        .bind(...binds, ...(before !== null ? [before] : []), limit + 1).all();
      rows = (results || []).reverse();
      const page = rows.length > limit ? rows.slice(rows.length - limit) : rows;
      return json({ ok: true, has_more: rows.length > limit,
        next_before_id: page.length ? page[0].id : null,
        next_after_id: page.length ? page[page.length - 1].id : null,
        voice_messages: page.map(r => friendVoiceView(r, me.id)) });
    }
    if (method === 'POST' && seg.length === 1) {
      { const rlA = await rateLimit(env, me.id, 'friend_voice_attempt', 60, 60);
        if (rlA) return rlA; } // 97/5178 auch Fehlversuche zaehlen
      const { body, error } = await readBody(request, 1450000);
      // 96/5071: Klartext-Body ist ein Text-Versuch, ehrlich
      // voice_only statt 415.
      if (error) return error.status === 415 ? voiceOnlyErr() : error;
      const violation = voiceOnlyViolation(body, { targets: ['user_id', 'receiver_id', 'friend_id'] });
      if (violation) return violation;
      const otherId = posInt(pickPresent(body.user_id,
        body.receiver_id, body.friend_id));
      if (!otherId || otherId === me.id) return notFriend();
      const fields = voiceFields(body);
      const v = validateVoiceAudio(fields);
      if (v.error) return v.error;
      let clientMsgId = null;
      const rawClient = fields.client_msg_id;
      if (rawClient !== undefined) {
        if (typeof rawClient !== 'string' ||
            !/^[A-Za-z0-9._:-]{1,64}$/.test(rawClient))
          return fail(400, 'invalid_client_msg_id', 'Ungültige client_msg_id.');
        clientMsgId = rawClient;
      }
      const gate = await friendVoiceGate(env, me, otherId);
      if (gate && gate.unavailable) return unavailable();
      if (!gate) return notFriend();
      const audioHash = await sha256(v.audio.data_base64);
      const duplicateResponse = async () => {
        if (!clientMsgId) return null;
        const dup = await env.DB.prepare(
          `SELECT v.id,v.sender_id,v.receiver_id,v.mime,v.byte_size,
                  v.duration_ms,v.client_msg_id,v.created_at,v.read_at,
                  v.audio_hash,v.deleted_at,su.username AS sender_username,
                  su.display_name AS sender_display_name,
                  su.avatar_url AS sender_avatar_url,su.is_test_bot AS sender_is_test_bot
             FROM friend_voice_messages v JOIN users su ON su.id=v.sender_id
            WHERE v.sender_id=? AND v.client_msg_id=?`)
          .bind(me.id, clientMsgId).first();
        if (!dup) return null;
        if (dup.receiver_id !== otherId || dup.audio_hash !== audioHash ||
            dup.mime !== v.audio.mime || dup.duration_ms !== v.audio.duration_ms)
          return fail(409, 'client_msg_conflict',
            'Schon mit anderem Inhalt gesendet. Bitte neu aufnehmen.');
        const view = dup.deleted_at ? null : friendVoiceView(dup, me.id);
        return json({ ok: true, id: dup.id, duplicate: true,
          deleted: !!dup.deleted_at, voice_message: view, message: view });
      };
      const dupRes = await duplicateResponse();
      if (dupRes) return dupRes;
      const rl = (await rateLimit(env, me.id, 'friend_voice', 10, 60)) ||
                 (await rateLimit(env, me.id, 'friend_voice_day', 200, 86400));
      if (rl) return rl;
      // Insert nur mit noch bestehendem Gate (Entfolgen/Block
      // zwischen Prüfung und Insert schliesst den Chat atomar).
      let inserted;
      try {
        inserted = await env.DB.prepare(
          `INSERT OR IGNORE INTO friend_voice_messages
             (sender_id,receiver_id,mime,data_base64,byte_size,
              duration_ms,client_msg_id,audio_hash,created_at)
           SELECT ?,?,?,?,?,?,?,?,strftime('%Y-%m-%d %H:%M:%f','now')
            WHERE EXISTS (SELECT 1 FROM users u` +
            FRIEND_GATE_WHERE.replace('ELIGIBLE_U', eligibleSql('u')) + ')')
          .bind(me.id, otherId, v.audio.mime, v.audio.data_base64,
                v.audio.byte_size, v.audio.duration_ms, clientMsgId,
                audioHash, ...friendGateBinds(me.id, otherId)).run();
      } catch (e) { return unavailable(); }
      if (!(inserted.meta && inserted.meta.changes)) {
        const dup2 = await duplicateResponse();
        if (dup2) return dup2;
        return notFriend();
      }
      const saved = await env.DB.prepare(
        `SELECT v.id,v.sender_id,v.receiver_id,v.mime,v.byte_size,
                v.duration_ms,v.client_msg_id,v.created_at,v.read_at,
                su.username AS sender_username,
                su.display_name AS sender_display_name,
                su.avatar_url AS sender_avatar_url,su.is_test_bot AS sender_is_test_bot
           FROM friend_voice_messages v JOIN users su ON su.id=v.sender_id
          WHERE v.id=?`).bind(inserted.meta.last_row_id).first();
      if (!saved) return unavailable();
      const view = friendVoiceView(saved, me.id);
      return json({ ok: true, id: saved.id, duplicate: false,
        voice_message: view, message: view }, 201);
    }
    if (method === 'POST' && seg.length === 2 && seg[1] === 'read') {
      const { body, error } = await readBody(request);
      if (error) return error;
      // 96/5077: Read-Optionen ehrlich - 'true'/1 statt true und
      // up_to_id (markierte still ALLES gelesen) nie ignorieren.
      if (Object.keys(body).some(k =>
            !['user_id', 'friend_id'].includes(k) &&
            body[k] !== undefined && body[k] !== null &&
            body[k] !== false && body[k] !== ''))
        return fail(400, 'voice_option_unsupported',
          'Lesen wird offen als gelesen markiert.');
      if (body.user_id != null && body.friend_id != null &&
          String(body.user_id) !== String(body.friend_id))
        return fail(400, 'voice_target_conflict',
          'Widersprüchliche Ziel-Angaben.');
      const otherId = posInt(pickPresent(body.user_id, body.friend_id));
      if (!otherId || otherId === me.id) return notFriend();
      const gate = await friendVoiceGate(env, me, otherId);
      if (gate && gate.unavailable) return unavailable();
      if (!gate) return notFriend();
      const rl = await rateLimit(env, me.id, 'friend_voice_read', 120, 60);
      if (rl) return rl;
      const upd = await env.DB.prepare(
        `UPDATE friend_voice_messages SET read_at=CURRENT_TIMESTAMP
          WHERE sender_id=? AND receiver_id=? AND read_at IS NULL
            AND deleted_at IS NULL`).bind(otherId, me.id).run();
      return json({ ok: true, marked_read: (upd.meta && upd.meta.changes) || 0 });
    }
    if (method === 'GET' && seg.length === 3 && seg[2] === 'audio') {
      const voiceId = posInt(seg[1]);
      if (!voiceId) return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      const row = await env.DB.prepare(
        `SELECT id,sender_id,receiver_id,mime,data_base64,byte_size,duration_ms
           FROM friend_voice_messages
          WHERE id=? AND deleted_at IS NULL
            AND (sender_id=? OR receiver_id=?)`)
        .bind(voiceId, me.id, me.id).first();
      if (!row) return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      const otherId = row.sender_id === me.id ? row.receiver_id : row.sender_id;
      const gate = await friendVoiceGate(env, me, otherId);
      if (gate && gate.unavailable) return unavailable();
      if (!gate) return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      const rlAudio = await rateLimit(env, me.id, 'friend_voice_audio', 180, 60);
      if (rlAudio) return rlAudio;
      const recheck = validateVoiceAudio({ mime: row.mime,
        data_base64: row.data_base64, duration_ms: row.duration_ms });
      if (recheck.error || recheck.audio.byte_size !== row.byte_size)
        return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      let bin;
      try { bin = atob(row.data_base64); } catch (e) {
        return fail(410, 'voice_corrupt', 'Diese Sprachnachricht ist beschädigt und kann nicht abgespielt werden.'); // 107/6178 kein 500/Interner Fehler
      }
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new Response(bytes, { status: 200, headers: {
        'content-type': row.mime,
        'content-length': String(bytes.length),
        'cache-control': 'private, no-store',
        'x-content-type-options': 'nosniff',
        'content-security-policy': "default-src 'none'; sandbox",
        'content-disposition': 'inline',
      } });
    }
    if (method === 'POST' && seg.length === 3 &&
        ['report', 'block'].includes(seg[2])) {
      const voiceId = posInt(seg[1]);
      if (!voiceId) return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      const row = await env.DB.prepare(
        `SELECT id,sender_id,receiver_id FROM friend_voice_messages
          WHERE id=? AND (sender_id=? OR receiver_id=?)`)
        .bind(voiceId, me.id, me.id).first();
      if (!row || row.sender_id === me.id)
        return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      // Melden/Blockieren auch nach Entfolgen/Block (Beweis), aber
      // nur Teilnehmer der Voice, nie Fremde per Direkt-ID.
      return seg[2] === 'block'
        ? blockVoiceSender(env, me, request, row.sender_id)
        : reportVoice(env, me, request,
            { context: 'friend', voiceId, senderId: row.sender_id });
    }
    if (method === 'DELETE' && seg.length === 2) {
      { const v = await emptyBodyViolation(request); if (v) return v; } // 97/5177
      const voiceId = posInt(seg[1]);
      if (!voiceId) return fail(400, 'invalid_voice', 'Ungültige Sprachnachricht.');
      const row = await env.DB.prepare(
        'SELECT id,sender_id,deleted_at FROM friend_voice_messages WHERE id=?')
        .bind(voiceId).first();
      if (!row || row.sender_id !== me.id)
        return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      if (row.deleted_at)
        return json({ ok: true, deleted_voice_id: voiceId, already_deleted: true });
      const rl = await rateLimit(env, me.id, 'friend_voice_delete', 30, 60);
      if (rl) return rl;
      // Eigene echt löschen (Audio weg), auch nach Entfolgen/Block.
      const upd = await env.DB.prepare(
        `UPDATE friend_voice_messages
            SET deleted_at=CURRENT_TIMESTAMP,data_base64='',byte_size=0
          WHERE id=? AND sender_id=? AND deleted_at IS NULL`)
        .bind(voiceId, me.id).run();
      if (!(upd.meta && upd.meta.changes))
        return json({ ok: true, deleted_voice_id: voiceId, already_deleted: true });
      return json({ ok: true, deleted_voice_id: voiceId, already_deleted: false });
    }
    return fail(404, 'not_found', 'Route nicht gefunden');
  }

  // ----- Dating-Sprachnachrichten (nur Voice nach Match) -----
  if (seg[0] === 'match-voice') {
    if ([...url.searchParams.keys()].some(k => /test|slot/i.test(k)))
      return fail(404, 'match_not_found', 'Chat nicht gefunden'); // 142/9678 TEST nur Admin
    const voiceUnavailable = () => fail(503, 'voice_unavailable',
      'Dating-Sprachnachrichten sind gerade nicht verfügbar. Bitte erneut versuchen.',
      { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 }); // 109/6367
    if (method === 'POST' && seg.length === 2 &&
        ['image', 'images', 'comment',
         'comments', 'sticker', 'gif', 'location', 'poll', 'reaction',
         'photo', 'video', 'file', 'attachment',
         'reply', 'replies', 'react', 'reactions', 'typing', 'note',
         'notes', 'caption', 'transcript', 'standort'].includes(seg[1]))
      return fail(400, 'unsupported_content',
        'Das geht hier nicht. Text oder Sprachnachricht kannst du im Chat senden.');
    if (method === 'POST' && seg.length === 3 &&
        ['report', 'block'].includes(seg[2])) {
      const voiceId = posInt(seg[1]);
      if (!voiceId) return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      const row = await env.DB.prepare(
        `SELECT id,match_id,sender_id,receiver_id FROM dating_voice_messages
          WHERE id=? AND (sender_id=? OR receiver_id=?)`)
        .bind(voiceId, me.id, me.id).first();
      if (!row || row.sender_id === me.id)
        return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      return seg[2] === 'block'
        ? blockVoiceSender(env, me, request, row.sender_id)
        : reportVoice(env, me, request,
            { context: 'dating', voiceId, senderId: row.sender_id,
              matchId: row.match_id });
    }
    if (method === 'GET' && seg.length === 1) {
      if (queryConflict153(url, ['match_id', 'after_id',
            'before_id', 'limit']))
        return fail(400, 'voice_target_conflict',
          'Widersprüchliche Ziel-Angaben.');
      const matchId = posInt(url.searchParams.get('match_id'));
      if (!matchId) return fail(400, 'invalid_match', 'Match fehlt. Chat ist nur nach einem Match möglich.');
      const gate = await datingVoiceGate(env, me, matchId);
      if (gate && gate.unavailable) return voiceUnavailable();
      if (!gate) return fail(404, 'match_not_found', 'Chat nicht gefunden');
      const rlList = await rateLimit(env, me.id, 'dating_voice_list', 120, 60);
      if (rlList) return rlList;
      // 95/4973: after_id wurde still ignoriert (Polling bekam
      // das neueste Fenster statt nur Neues), before_id=0 und
      // Riesen-IDs waren inkonsistent zu Freunde/Raum.
      const afterRaw = url.searchParams.get('after_id');
      const beforeRaw = url.searchParams.get('before_id');
      if (afterRaw !== null && beforeRaw !== null)
        return fail(400, 'invalid_cursor', 'after_id und before_id nicht zusammen senden.');
      for (const raw of [afterRaw, beforeRaw])
        if (raw !== null && raw !== '0' && !posInt(raw))
          return fail(400, 'invalid_cursor', 'Ungültiger Nachrichten-Cursor.');
      // 129/8363: limit wurde still ignoriert (fix 50).
      const limit = clampLimit(url.searchParams.get('limit'), 50, 100);
      const base = `SELECT id,match_id,sender_id,mime,byte_size,duration_ms,created_at,read_at
           FROM dating_voice_messages
          WHERE match_id=? AND deleted_at IS NULL
            AND ((sender_id=? AND receiver_id=?)
              OR (sender_id=? AND receiver_id=?))
            AND ${validVoiceSql('')}`; // 142/9676 nur Paar-Zeilen
      if (afterRaw !== null) {
        const after = afterRaw === '0' ? 0 : posInt(afterRaw);
        const { results } = await env.DB.prepare(
          base + ' AND id>? ORDER BY id ASC LIMIT ?')
          .bind(matchId, me.id, gate.other_id, gate.other_id, me.id, after, limit + 1).all();
        const page = (results || []).slice(0, limit);
        return json({ ok: true, has_more: (results || []).length > limit,
          next_after_id: page.length ? page[page.length - 1].id : after,
          next_before_id: page.length ? page[0].id : null,
          voice_messages: page.map(r => voiceView(r, me.id)) });
      }
      const before = beforeRaw === null ? null
        : beforeRaw === '0' ? 0 : posInt(beforeRaw);
      const { results } = await env.DB.prepare(
        base + (before !== null ? ' AND id<?' : '') +
        ' ORDER BY id DESC LIMIT ?')
        .bind(matchId, me.id, gate.other_id, gate.other_id, me.id, ...(before !== null ? [before] : []), limit + 1).all();
      const rows = (results || []).slice(0, limit).reverse();
      return json({ ok: true, has_more: (results || []).length > limit,
        next_before_id: rows.length ? rows[0].id : null,
        next_after_id: rows.length ? rows[rows.length - 1].id : null,
        voice_messages: rows.map(r => voiceView(r, me.id)) });
    }
    if (method === 'POST' && seg.length === 1) {
      { const rlA = await rateLimit(env, me.id, 'dating_voice_attempt', 60, 60);
        if (rlA) return rlA; } // 97/5178 auch Fehlversuche zaehlen
      const { body, error } = await readBody(request, 1450000);
      // 96/5071: Klartext-Body ist ein Text-Versuch, ehrlich
      // voice_only statt 415.
      if (error) return error.status === 415 ? voiceOnlyErr() : error;
      const violation = voiceOnlyViolation(body, { targets: ['match_id'] });
      if (violation) return violation;
      const matchId = posInt(body.match_id);
      if (!matchId) return fail(400, 'invalid_match', 'Match fehlt. Chat ist nur nach einem Match möglich.');
      // 95/4973: Flach wie Freunde/Raum auch hier (audio_base64/
      // mime/duration_ms), nicht nur verschachtelt body.audio.
      const fields = voiceFields(body);
      let clientMsgId = null;
      const rawClient = fields.client_msg_id;
      if (rawClient !== undefined) {
        if (typeof rawClient !== 'string' ||
            !/^[A-Za-z0-9._:-]{1,64}$/.test(rawClient))
          return fail(400, 'invalid_client_msg_id', 'Ungültige client_msg_id.');
        clientMsgId = rawClient;
      }
      const v = validateVoiceAudio(fields);
      if (v.error) return v.error;
      const gate = await datingVoiceGate(env, me, matchId);
      if (gate && gate.unavailable) return voiceUnavailable();
      if (!gate) return fail(403, 'no_match', 'Ihr habt kein Match');
      const audioHash = await sha256(v.audio.data_base64);
      const duplicateResponse = async () => {
        if (!clientMsgId) return null;
        const dup = await env.DB.prepare(
          `SELECT id,match_id,sender_id,mime,byte_size,duration_ms,
                  created_at,read_at,audio_hash,deleted_at
             FROM dating_voice_messages
            WHERE sender_id=? AND client_msg_id=?`)
          .bind(me.id, clientMsgId).first();
        if (!dup) return null;
        if (dup.match_id !== matchId || dup.audio_hash !== audioHash ||
            dup.mime !== v.audio.mime ||
            dup.duration_ms !== v.audio.duration_ms)
          return fail(409, 'client_msg_conflict',
            'Schon mit anderem Inhalt gesendet. Bitte neu aufnehmen.');
        return json({ ok: true, id: dup.id, duplicate: true,
          deleted: !!dup.deleted_at,
          voice_message: dup.deleted_at ? null : voiceView(dup, me.id) });
      };
      const dupRes = await duplicateResponse();
      if (dupRes) return dupRes;
      const rl = (await rateLimit(env, me.id, 'dating_voice', 10, 60)) ||
                 (await rateLimit(env, me.id, 'dating_voice_day', 200, 86400));
      if (rl) return rl;
      // Insert nur mit noch bestehendem Gate (Block/Unmatch/Dating-
      // Aus zwischen Prüfung und Insert schliesst den Chat).
      let inserted;
      try {
        inserted = await env.DB.prepare(
          `INSERT OR IGNORE INTO dating_voice_messages
             (match_id,sender_id,receiver_id,mime,data_base64,byte_size,
              duration_ms,client_msg_id,audio_hash,created_at)
           SELECT m.id, ?, u.id, ?, ?, ?, ?, ?, ?, strftime('%Y-%m-%d %H:%M:%f','now')` +
           voiceGateSql('').slice('SELECT '.length))
          .bind(me.id, v.audio.mime, v.audio.data_base64,
                v.audio.byte_size, v.audio.duration_ms, clientMsgId,
                audioHash, ...voiceGateBinds(me.id, matchId)).run();
      } catch (e) { return voiceUnavailable(); }
      if (!(inserted.meta && inserted.meta.changes)) {
        const dup2 = await duplicateResponse();
        if (dup2) return dup2;
        return fail(403, 'no_match', 'Ihr habt kein Match');
      }
      const saved = await env.DB.prepare(
        `SELECT id,match_id,sender_id,mime,byte_size,duration_ms,created_at,read_at
           FROM dating_voice_messages WHERE id=?`)
        .bind(inserted.meta.last_row_id).first();
      return json({ ok: true, id: saved.id, duplicate: false,
        voice_message: voiceView(saved, me.id) }, 201);
    }
    if (method === 'POST' && seg.length === 2 && seg[1] === 'read') {
      const { body, error } = await readBody(request);
      if (error) return error;
      // 96/5077: wie Freunde-Read, keine still ignorierten Optionen.
      if (Object.keys(body).some(k => k !== 'match_id' &&
            body[k] !== undefined && body[k] !== null &&
            body[k] !== false && body[k] !== ''))
        return fail(400, 'voice_option_unsupported',
          'Lesen wird offen als gelesen markiert.');
      const matchId = posInt(body.match_id);
      if (!matchId) return fail(400, 'invalid_match', 'Chat nicht gefunden');
      const gate = await datingVoiceGate(env, me, matchId);
      if (gate && gate.unavailable) return voiceUnavailable();
      if (!gate) return fail(404, 'match_not_found', 'Chat nicht gefunden');
      const rl = await rateLimit(env, me.id, 'dating_voice_read', 120, 60);
      if (rl) return rl;
      const mxV142 = await env.DB.prepare(
        `SELECT MAX(id) AS m FROM dating_voice_messages
          WHERE match_id=? AND sender_id=? AND receiver_id=?
            AND read_at IS NULL AND deleted_at IS NULL`)
        .bind(matchId, gate.other_id, me.id).first().catch(() => null);
      const upd = await env.DB.prepare(
        `UPDATE dating_voice_messages SET read_at=CURRENT_TIMESTAMP
          WHERE match_id=? AND sender_id=? AND receiver_id=?
            AND read_at IS NULL AND deleted_at IS NULL AND id<=?`)
        .bind(matchId, gate.other_id, me.id,
          Math.max(0, Number(mxV142?.m) || 0)).run(); // 142/9676+9677
      return json({ ok: true, marked_read: (upd.meta && upd.meta.changes) || 0 });
    }
    if (method === 'GET' && seg.length === 3 && seg[2] === 'audio') {
      const voiceId = posInt(seg[1]);
      if (!voiceId) return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      const row = await env.DB.prepare(
        `SELECT id,match_id,sender_id,receiver_id,mime,data_base64,
                byte_size,duration_ms,created_at,read_at
           FROM dating_voice_messages
          WHERE id=? AND deleted_at IS NULL
            AND (sender_id=? OR receiver_id=?)`)
        .bind(voiceId, me.id, me.id).first();
      if (!row) return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      // Abspielen nur bei noch aktivem Match/Dating-Gate, kein Block.
      const gate = await datingVoiceGate(env, me, row.match_id);
      if (gate && gate.unavailable) return voiceUnavailable();
      if (!gate || gate.other_id !==
            (row.sender_id === me.id ? row.receiver_id : row.sender_id))
        return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      const rlAudio = await rateLimit(env, me.id, 'dating_voice_audio', 180, 60);
      if (rlAudio) return rlAudio;
      const recheck = validateVoiceAudio({ mime: row.mime,
        data_base64: row.data_base64, duration_ms: row.duration_ms });
      if (recheck.error || recheck.audio.byte_size !== row.byte_size)
        return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      let bin;
      try { bin = atob(row.data_base64); } catch (e) {
        return fail(410, 'voice_corrupt', 'Diese Sprachnachricht ist beschädigt und kann nicht abgespielt werden.'); // 107/6178 kein 500/Interner Fehler
      }
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new Response(bytes, { status: 200, headers: {
        'content-type': row.mime,
        'content-length': String(bytes.length),
        'cache-control': 'private, no-store',
        'x-content-type-options': 'nosniff',
        'content-security-policy': "default-src 'none'; sandbox",
        'content-disposition': 'inline',
      } });
    }
    if (method === 'DELETE' && seg.length === 2) {
      { const v = await emptyBodyViolation(request); if (v) return v; } // 97/5177
      const voiceId = posInt(seg[1]);
      if (!voiceId) return fail(400, 'invalid_voice', 'Ungültige Sprachnachricht.');
      const row = await env.DB.prepare(
        'SELECT id,sender_id,deleted_at FROM dating_voice_messages WHERE id=?')
        .bind(voiceId).first();
      if (!row || row.sender_id !== me.id)
        return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      if (row.deleted_at)
        return json({ ok: true, deleted_voice_id: voiceId, already_deleted: true });
      const rl = await rateLimit(env, me.id, 'dating_voice_delete', 30, 60);
      if (rl) return rl;
      // Eigene Sprachnachricht echt löschen (Audiodaten weg), auch
      // nach Match-Ende/Dating-Aus.
      const upd = await env.DB.prepare(
        `UPDATE dating_voice_messages
            SET deleted_at=CURRENT_TIMESTAMP,data_base64='',byte_size=0
          WHERE id=? AND sender_id=? AND deleted_at IS NULL`)
        .bind(voiceId, me.id).run();
      // 93/4779: Race ehrlich als already_deleted melden.
      return json({ ok: true, deleted_voice_id: voiceId,
        already_deleted: !(upd.meta && upd.meta.changes) });
    }
    return fail(404, 'not_found', 'Route nicht gefunden');
  }


  // ----- Chatraum-Sprachnachricht: Audio / eigene löschen -----
  // Snapshot 89 (4373/4374): Audio nur für Raum-Mitglieder (kein
  // Direktlink für Fremde/globale Mods ohne Mitgliedschaft),
  // Löschen nur eigene (auch nach Verlassen/Bann, Daten echt weg).
  if (seg[0] === 'voice') {
    const voiceId = posInt(seg[1]);
    if (method === 'DELETE' && seg.length === 2) {
      { const v = await emptyBodyViolation(request); if (v) return v; } // 97/5177
      if (!voiceId) return fail(400, 'invalid_voice', 'Ungültige Sprachnachricht.');
      // 153/KI14 (12035): Voice-Löschen wie Text-Löschen –
      // eigene immer, fremde nur Moderation (Ersteller/Raum-Mod/
      // global) mit gleicher Hierarchie. Vorher konnte niemand
      // eine fremde missbräuchliche Voice im Raum entfernen.
      const row = await env.DB.prepare(
        `SELECT v.id,v.room_id,v.sender_id,v.deleted_at,
                r.creator_id,r.visibility,
                su.username AS sender_username,
                su.is_admin AS sender_is_admin,su.role AS sender_role,
                su.is_main_admin AS sender_is_main_admin,
                (SELECT m.role FROM chat_room_members m
                  WHERE m.room_id=v.room_id AND m.user_id=v.sender_id)
                  AS sender_room_role
           FROM chatroom_voice_messages v
           JOIN chat_rooms r ON r.id=v.room_id
           JOIN users su ON su.id=v.sender_id
          WHERE v.id=?`).bind(voiceId).first();
      if (!row)
        return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      const ownVoice153 = row.sender_id === me.id;
      if (!ownVoice153) {
        const membership153 = await myMembership(env, row.room_id, me.id);
        const power153 = actorPower(me,
          { id: row.room_id, creator_id: row.creator_id,
            visibility: row.visibility }, membership153);
        if (!power153.canModerate)
          return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
        if (await roomBanBlocks(env, { id: row.room_id },
            membership153, power153, me))
          return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
        if (!power153.isCreator && !power153.isAdmin &&
            (row.sender_id === row.creator_id ||
             row.sender_room_role === 'moderator' ||
             row.sender_room_role === 'creator' ||
             roleRank(effectiveRole({ username: row.sender_username,
               is_admin: row.sender_is_admin, role: row.sender_role,
               is_main_admin: row.sender_is_main_admin })) >=
               roleRank('moderator')))
          return fail(403, 'forbidden',
            'Diese Sprachnachricht kann nur der Ersteller oder ein Admin löschen.');
      }
      if (row.deleted_at)
        return json({ ok: true, deleted_voice_id: voiceId,
          room_id: row.room_id, already_deleted: true });
      const rl = await rateLimit(env, me.id, 'chatroom_voice_delete', 30, 60);
      if (rl) return rl;
      const upd = await env.DB.prepare(
        `UPDATE chatroom_voice_messages
            SET deleted_at=CURRENT_TIMESTAMP,deleted_by=?,data_base64='',byte_size=0
          WHERE id=? AND deleted_at IS NULL`)
        .bind(me.id, voiceId).run();
      return json({ ok: true, deleted_voice_id: voiceId,
        room_id: row.room_id, moderation: !ownVoice153,
        already_deleted: !(upd.meta && upd.meta.changes) });
    }
    if (method === 'POST' && seg.length === 3 &&
        ['report', 'block'].includes(seg[2])) {
      if (!voiceId) return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      const row = await env.DB.prepare(
        `SELECT v.id,v.room_id,v.sender_id,r.creator_id,r.visibility
           FROM chatroom_voice_messages v JOIN chat_rooms r ON r.id=v.room_id
          WHERE v.id=?`).bind(voiceId).first();
      if (!row || row.sender_id === me.id)
        return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      const membership = await myMembership(env, row.room_id, me.id);
      const power = actorPower(me, { id: row.room_id,
        creator_id: row.creator_id, visibility: row.visibility }, membership);
      // 95/4974: Bann entfernt die Mitgliedschaft - Gebannte
      // (Bann-Zeile = Raum-Bezug) und geloeschte Voice bleiben
      // meldbar/blockierbar, Fremde per Direkt-ID weiter 404.
      if (!membership && !power.isGlobalMod &&
          !(await isRoomBanned(env, row.room_id, me.id)))
        return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      return seg[2] === 'block'
        ? blockVoiceSender(env, me, request, row.sender_id)
        : reportVoice(env, me, request,
            { context: 'room', voiceId, senderId: row.sender_id,
              roomId: row.room_id });
    }
    if (method === 'GET' && seg.length === 3 && seg[2] === 'audio') {
      if (!voiceId) return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      const row = await env.DB.prepare(
        `SELECT v.id,v.room_id,v.sender_id,v.mime,v.data_base64,v.byte_size,
                v.duration_ms,r.creator_id,r.visibility
           FROM chatroom_voice_messages v
           JOIN chat_rooms r ON r.id=v.room_id
           JOIN users su ON su.id=v.sender_id
          WHERE v.id=? AND v.deleted_at IS NULL
            AND (${eligibleSql('su')} OR v.sender_id=? OR ? = 1)`)
        .bind(voiceId, me.id,
          roleRank(effectiveRole(me)) >= roleRank('moderator') ? 1 : 0).first();
      if (!row) return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      const membership = await myMembership(env, row.room_id, me.id);
      // 95/4971: Haupt-Admin (Modus AN) hoert auch in der
      // Moderations-Ansicht ohne Mitgliedschaft (eigene Voice
      // inklusive); normale Moderatoren/Fremde weiter nur Mitglieder.
      if (!membership && !isMainAdminModeOn(me))
        return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      const room = { id: row.room_id, creator_id: row.creator_id,
                     visibility: row.visibility };
      const power = actorPower(me, room, membership);
      // Raum-Bann echt (Ersteller/Haupt-Admin-Modus ausgenommen),
      // Block beidseitig (ich blockiere Absender immer; Absender
      // blockiert mich ausser bei Moderation), privater Raum +
      // Block mit Ersteller schliesst auch Alt-Mitglieder aus.
      if (row.creator_id !== me.id && !isMainAdminModeOn(me) &&
          await isRoomBanned(env, row.room_id, me.id))
        return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      if (row.sender_id !== me.id) {
        const blk = await env.DB.prepare(
          `SELECT blocker_id FROM blocks
            WHERE (blocker_id=? AND blocked_id=?)
               OR (blocker_id=? AND blocked_id=?)`)
          .bind(me.id, row.sender_id, row.sender_id, me.id).all()
          .catch(() => ({ results: [] }));
        const dirs = (blk.results || []).map(x => x.blocker_id);
        if (dirs.includes(me.id) ||
            (dirs.includes(row.sender_id) && !power.canModerate))
          return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      }
      if (row.visibility === 'private' && row.creator_id !== me.id &&
          !power.isGlobalMod &&
          await blockedEither(env, me.id, row.creator_id))
        return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      const rlAudio = await rateLimit(env, me.id, 'chatroom_voice_audio', 180, 60);
      if (rlAudio) return rlAudio;
      // Alt-Daten beim Ausliefern erneut pruefen (MIME/Magic/
      // Metadaten/Groesse wie beim Senden), sonst ehrlich 404.
      const recheck = validateVoiceAudio({ mime: row.mime,
        data_base64: row.data_base64, duration_ms: row.duration_ms });
      if (recheck.error || recheck.audio.byte_size !== row.byte_size)
        return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      let bin;
      try { bin = atob(row.data_base64); } catch (e) {
        return fail(410, 'voice_corrupt', 'Diese Sprachnachricht ist beschädigt und kann nicht abgespielt werden.'); // 107/6178 kein 500/Interner Fehler
      }
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new Response(bytes, { status: 200, headers: {
        'content-type': row.mime,
        'content-length': String(bytes.length),
        'cache-control': 'private, no-store',
        'x-content-type-options': 'nosniff',
        'content-security-policy': "default-src 'none'; sandbox",
        'content-disposition': 'inline',
      } });
    }
    return fail(404, 'not_found', 'Route nicht gefunden');
  }

  // ----- Meine Einladungen / Nutzer-Suche / Admin-Meldungen -----
  // (vor :id-Routen, diese Segmente sind keine Zahlen)
  if (seg[0] === 'invites' && seg.length === 1 && method === 'GET') {
    // 153/12365: Liste laedt bis 101 Raeume einzeln - Rate
    // wie andere Listen (war unbegrenzt DB-Arbeit).
    { const rl = await rateLimit(env, me.id, 'my_invites', 120, 60);
      if (rl) return rl; }
    // Snapshot 54 (852/858): nur wirklich annehmbare Einladungen –
    // nicht raumgesperrt, keine Blockierung mit Ersteller/Einlader,
    // Einlader noch berechtigt. Sonst Badge über toter Einladung.
    const { results } = await env.DB.prepare(
      `SELECT iv.room_id,iv.created_at AS invited_at,
              iu.username AS inviter_username,iu.display_name AS inviter_display_name,iu.avatar_url AS inviter_avatar_url,iu.is_test_bot AS inviter_is_test_bot
         FROM chat_room_invites iv
         JOIN users iu ON iu.id=iv.invited_by
         JOIN chat_rooms r ON r.id=iv.room_id
         JOIN users cu ON cu.id=r.creator_id
        WHERE iv.user_id=? AND ${eligibleSql('iu')}
          AND (${eligibleSql('cu')} OR r.creator_id=? OR ?=1)
          AND iv.invited_by<>iv.user_id
          AND (iv.invited_by=r.creator_id
            OR EXISTS (SELECT 1 FROM chat_room_members im
                        WHERE im.room_id=r.id AND im.user_id=iv.invited_by
                          AND im.role IN ('creator','moderator'))
            OR (lower(iu.username)='mrflammenfurz' AND (iu.role IN ('admin','superadmin')
              OR COALESCE(iu.is_admin,0) IN (1,'1')
              OR lower(trim(CAST(COALESCE(iu.is_admin,'') AS TEXT)))='true'
              OR COALESCE(iu.is_main_admin,0) IN (1,'1')
              OR lower(trim(CAST(COALESCE(iu.is_main_admin,'') AS TEXT)))='true')
            AND COALESCE(iu.admin_mode,1) NOT IN (0,'0')
            AND lower(trim(CAST(COALESCE(iu.admin_mode,'') AS TEXT)))
                  NOT IN ('false','off','aus','no','nein','0.0')))
          AND NOT EXISTS (SELECT 1 FROM chat_room_bans bn2
                           WHERE bn2.room_id=iv.room_id
                             AND bn2.user_id=iv.invited_by
                             AND iv.invited_by<>r.creator_id)
          AND NOT EXISTS (SELECT 1 FROM chat_room_members mm
                           WHERE mm.room_id=iv.room_id AND mm.user_id=?
                             AND mm.role IN ('creator','moderator','member'))
          AND NOT EXISTS (SELECT 1 FROM chat_room_bans bn
                           WHERE bn.room_id=iv.room_id AND bn.user_id=?)
          AND NOT EXISTS (SELECT 1 FROM blocks b
                           WHERE (b.blocker_id=? AND b.blocked_id IN (r.creator_id,iv.invited_by))
                              OR (b.blocked_id=? AND b.blocker_id IN (r.creator_id,iv.invited_by)))
        ORDER BY iv.created_at DESC LIMIT 101`)
      .bind(me.id, me.id,
        roleRank(effectiveRole(me)) >= roleRank('moderator') ? 1 : 0,
        me.id, me.id, me.id, me.id).all();
    // Snapshot 74 (2852): Kappung ehrlich melden (LIMIT+1) statt
    // die 101. Einladung still zu verschlucken.
    // Snapshot 78 (3258/3259): Ersteller-Eligibility wie loadRoom
    // schon in SQL, Kappung nur aus wirklich auslieferbaren
    // Einladungen – vorher meldete die Liste truncated bei <100
    // sichtbaren Einladungen und auslieferbare Einladungen hinter
    // den ersten 101 Rohzeilen waren unerreichbar.
    const invites = [];
    for (const iv of (results || [])) {
      if (invites.length > 100) break;
      const room = await loadRoom(env, iv.room_id, me);
      if (!room) continue;
      invites.push({
        room: roomView(room, me.id, me), invited_at: safeTimestamp(iv.invited_at),
        invited_by: { username: safeUsername(iv.inviter_username), display_name: botDisplay126(iv.inviter_display_name, iv.inviter_username, iv.inviter_is_test_bot), avatar_url: safeAvatarUrl(iv.inviter_avatar_url, iv.inviter_username), is_test_bot: strictBot104(iv.inviter_is_test_bot) },
      });
    }
    const invitesTruncated = invites.length > 100;
    return json({ ok: true, invites: invites.slice(0, 100),
      truncated: invitesTruncated, has_more: invitesTruncated });
  }
  if (seg[0] === 'user-search' && seg.length === 1 && method === 'GET') {
    if (queryConflict153(url, ['q', 'offset']))
      return fail(400, 'query_conflict',
        'Widersprüchliche Angaben.'); // 153/12361
    // Snapshot 69 (2359): Zeichen in Codepoints (ein Emoji ist
    // 1 Zeichen, nicht 2) und zu lange Suche ehrlich ablehnen
    // statt still auf 40 Zeichen zu kürzen (falsche Treffer).
    const q = rawClean(url.searchParams.get('q') || '') || '';
    // 126/8064: q=🤖 allein findet Test-Bots (angezeigter
    // Name), sonst Mindestlaenge wie bisher.
    if (textLen(q) < 2 && q !== '🤖')
      return fail(400, 'query_too_short', 'Bitte mindestens 2 Zeichen eingeben.');
    if (textLen(q) > 40)
      return fail(400, 'query_too_long', 'Suche: maximal 40 Zeichen.');
    const rl = await rateLimit(env, me.id, 'user_search', 30, 60);
    if (rl) return rl;
    // Snapshot 59 (1385): Nutzer-Suche ist eine Suche wie Raumsuche -
    // Porno/Rechtsextrem blocken+verwarnen, Doku/Hardtekk frei,
    // Haupt-Admin nur blockiert, kein Suchtext gespeichert.
    { const modBlock = await moderationBlock(env, me, q, 'search'); if (modBlock) return modBlock; }
    /*149/10317 Lupe echt: Umlaute falten (MÜLLER/mueller
      findet Müller), Avatar-ETag aus profile_media statt
      leerer Alt-Kopie. Fehlt die Tabelle (Alt-DB), ehrlich
      ohne Join weiter statt 500.*/
    const fold149 = s => String(s || '').toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe')
      .replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const foldSql149 = col =>
      `replace(replace(replace(replace(replace(replace(replace(replace(lower(COALESCE(${col},'')),'Ä','ae'),'Ö','oe'),'Ü','ue'),'ä','ae'),'ö','oe'),'ü','ue'),'ß','ss'),'é','e')`;
    const like = fold149(q).replace(/[\\%_]/g, c => '\\' + c) + '%';
    const likeBot149 = q.replace(/[\\%_]/g, c => '\\' + c) + '%';
    const searchSql149 = pm => `SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,u.is_test_bot${pm ? ',pm149.etag AS _avatar_etag149' : ',NULL AS _avatar_etag149'}
         FROM users u${pm ? " LEFT JOIN profile_media pm149 ON pm149.user_id=u.id AND pm149.kind='avatar'" : ''}
        WHERE u.id<>? AND ${eligibleSql('u')}
          AND (${foldSql149('u.username')} LIKE ? ESCAPE '\\'
            OR (CASE WHEN ${flagSql119('u.is_test_bot')}
                      THEN '🤖 ' ELSE '' END
                || COALESCE(u.display_name,'')) LIKE ? ESCAPE '\\'
            OR ${foldSql149('u.display_name')} LIKE ? ESCAPE '\\')
          AND NOT EXISTS (SELECT 1 FROM blocks b
                           WHERE (b.blocker_id=? AND b.blocked_id=u.id)
                              OR (b.blocker_id=u.id AND b.blocked_id=?))
        ORDER BY u.username ASC LIMIT 11 OFFSET ?`;
    let results;
    try {
      ({ results } = await env.DB.prepare(searchSql149(true))
        .bind(me.id, like, likeBot149, like, me.id, me.id,
          clampOffset(url.searchParams.get('offset'))).all());
    } catch (e149) {
      if (!/no such (table|column).*profile_media|profile_media.*has no column/i
          .test(String(e149 && e149.message || ''))) throw e149;
      ({ results } = await env.DB.prepare(searchSql149(false))
        .bind(me.id, like, likeBot149, like, me.id, me.id,
          clampOffset(url.searchParams.get('offset'))).all());
    }
    // Snapshot 75 (2952): Kappung ehrlich (LIMIT+1) - genau 10
    // Treffer sind komplett, der 11. wird nicht still verschluckt.
    const searchTruncated = (results || []).length > 10;
    const searchOffset = clampOffset(url.searchParams.get('offset'));
    return json({ ok: true, truncated: searchTruncated,
      has_more: searchTruncated, offset: searchOffset,
      next_offset: searchTruncated ? searchOffset + 10 : null,
      users: (results || []).slice(0, 10).map(u => ({
      user_id: u.user_id, username: safeUsername(u.username),
      display_name: botDisplay126(u.display_name, u.username, u.is_test_bot),
      avatar_url: u._avatar_etag149 && /^[0-9a-f]{8,64}$/.test(u._avatar_etag149) && /^[A-Za-z0-9._-]+$/.test(u.username || '')
        ? `/api/profile/avatar/${u.username}?v=${u._avatar_etag149}`
        : safeAvatarUrl(u.avatar_url, u.username), /*149/10316*/
      is_test_bot: strictBot104(u.is_test_bot),
    })) });
  }
  if (seg[0] === 'admin' && seg[1] === 'reports') {
    // Nur globale Moderatoren/Admins; für alle anderen existiert die
    // Route nicht (Admins bleiben öffentlich unkenntlich).
    // 96/5079: Admin-Modus AUS = auch hier nichts (wie Voice-
    // Reports 93/4771), reiner Moderator inklusive.
    if (roleRank(effectiveRole(me)) < roleRank('moderator') ||
        !adminModeOn(me))
      return fail(404, 'not_found', 'Route nicht gefunden');
    if (method === 'GET' && seg.length === 2) {
      const rlList = await rateLimit(env, me.id, 'admin_reports', 120, 60);
      if (rlList) return rlList; // 97/5178
      if (url.searchParams.has('status') &&
          !['open', 'reviewing', 'actioned', 'dismissed']
            .includes(url.searchParams.get('status')))
        return fail(400, 'invalid_status', 'Ungültiger Status.');
      const status = url.searchParams.get('status') || 'open';
      const limit = clampLimit(url.searchParams.get('limit'), 100, 200);
      const offset = clampOffset(url.searchParams.get('offset'));
      const { results } = await env.DB.prepare(
        `SELECT cr.id,cr.reason,cr.details,cr.status,cr.created_at,cr.central_report_id,
                cr.room_id,r.name AS room_name,r.visibility AS room_visibility,
                cr.reporter_id,ru.username AS reporter_username,ru.display_name AS reporter_name,ru.is_test_bot AS reporter_is_test_bot,
                cr.reported_user_id,tu.username AS reported_username,tu.display_name AS reported_name,tu.is_test_bot AS reported_is_test_bot,
                cr.message_id,msg.body AS message_body,msg.deleted_at AS message_deleted_at,
                EXISTS(SELECT 1 FROM chat_room_message_images im WHERE im.message_id=cr.message_id) AS message_has_image
           FROM chat_room_reports cr
           JOIN chat_rooms r ON r.id=cr.room_id
           JOIN users ru ON ru.id=cr.reporter_id
           LEFT JOIN users tu ON tu.id=cr.reported_user_id
           LEFT JOIN chat_room_messages msg ON msg.id=cr.message_id
          WHERE cr.status=? ORDER BY cr.created_at ASC,cr.id ASC LIMIT ? OFFSET ?`)
        .bind(status, limit + 1, offset).all(); // 2852: has_more echt
      const reportsHasMore = (results || []).length > limit;
      const reports = (results || []).slice(0, limit).map(r => ({
        // 96/5075: Alt-Details/Grund/Nachricht nie mit genauen
        // Koordinaten ausliefern (Voice-Reports taten es schon).
        id: r.id,
        reason: r.reason ? redactCoordinatesText(r.reason) : r.reason,
        details: r.details ? redactCoordinatesText(r.details) : r.details,
        status: r.status,
        created_at: safeTimestamp(r.created_at), central_report_id: r.central_report_id || null,
        room: { id: r.room_id, name: redactCoordinatesText(r.room_name || ''),
          visibility: r.room_visibility === 'private' ? 'private' : 'public' }, // 4147
        reporter: { id: r.reporter_id, username: safeUsername(r.reporter_username), display_name: botDisplay126(r.reporter_name, r.reporter_username, r.reporter_is_test_bot), is_test_bot: strictBot104(r.reporter_is_test_bot) },
        reported_user: r.reported_user_id ? {
          id: r.reported_user_id, username: safeUsername(r.reported_username), display_name: botDisplay126(r.reported_name, r.reported_username, r.reported_is_test_bot), is_test_bot: strictBot104(r.reported_is_test_bot),
        } : null,
        message: r.message_id ? {
          id: r.message_id,
          body: r.message_deleted_at ? null
            : (redactCoordinatesText(String(r.message_body || '')).trim() || null),
          deleted: !!r.message_deleted_at, has_image: !!r.message_has_image,
        } : null,
      }));
      return json({ ok: true, reports, limit, offset,
        next_offset: reportsHasMore ? offset + limit : null,
        has_more: reportsHasMore, truncated: reportsHasMore });
    }
    if (method === 'POST' && seg.length === 4 && seg[3] === 'action') {
      const reportId = posInt(seg[2]);
      if (!reportId) return fail(404, 'report_not_found', 'Meldung nicht gefunden');
      const { body, error } = await readBody(request);
      if (error) return error;
      if (unknownOption(body, ['action'])) return optionUnsupported();
      const action = ['dismiss', 'reviewing', 'actioned'].includes(body.action) ? body.action : null;
      if (!action) return fail(400, 'invalid_action', 'Ungültige Aktion.');
      const report = await env.DB.prepare(
        'SELECT id,central_report_id,reporter_id,room_id,reported_user_id,message_id,status FROM chat_room_reports WHERE id=?').bind(reportId).first();
      if (!report) return fail(404, 'report_not_found', 'Meldung nicht gefunden');
      const newStatus = action === 'dismiss' ? 'dismissed' : action;
      // Snapshot 71 (KI8, 2572): Zurueck/Reload/Wiederholung derselben
      // Entscheidung ist idempotent (duplicate, kein Ueberschreiben
      // von resolved_by); eine geschlossene Meldung kippt per
      // Wiederholung nicht in die andere geschlossene Entscheidung
      // (nur 'reviewing' oeffnet ehrlich wieder, s. Dedupe unten).
      if (report.status === newStatus)
        return json({ ok: true, duplicate: true, report_id: reportId, status: newStatus });
      if (['actioned', 'dismissed'].includes(report.status) && newStatus !== 'reviewing')
        return fail(409, 'report_already_closed',
          'Diese Meldung ist schon abgeschlossen. Zum Ändern erst wieder in Prüfung nehmen.');
      // Snapshot 69 (2354): Erledigte/verworfene Meldung wieder in
      // Prüfung holen, während eine neuere offene Meldung desselben
      // Melders zum selben Ziel existiert, verletzte den Dedupe-
      // Index und endete als 500. Ehrlich 409, Stand unverändert.
      if (newStatus === 'reviewing' &&
          !['open', 'reviewing'].includes(report.status)) {
        const dupOpen = await env.DB.prepare(
          `SELECT id FROM chat_room_reports
            WHERE id<>? AND reporter_id=? AND room_id=?
              AND COALESCE(reported_user_id,0)=COALESCE(?,0)
              AND COALESCE(message_id,0)=COALESCE(?,0)
              AND status IN ('open','reviewing') LIMIT 1`)
          .bind(reportId, report.reporter_id, report.room_id,
                report.reported_user_id, report.message_id).first();
        if (dupOpen)
          return fail(409, 'duplicate_open_report',
            'Zu dieser Meldung liegt bereits eine neuere offene Meldung vor.');
      }
      { const rl = await rateLimit(env, me.id, 'admin_report_action', 30, 60);
        if (rl) return rl; } // 4146
      await env.DB.prepare(
        `UPDATE chat_room_reports SET status=?,resolved_by=?,
           resolved_at=CASE WHEN ?='reviewing' THEN NULL ELSE CURRENT_TIMESTAMP END
          WHERE id=?`).bind(newStatus, me.id, newStatus, reportId).run();
      // Spiegel im zentralen reports synchron halten, damit das
      // bestehende Admin-Panel denselben Stand zeigt.
      if (report.central_report_id) {
        await env.DB.prepare(
          `UPDATE reports SET status=?,resolved_by=?,
             resolved_at=CASE WHEN ?='reviewing' THEN NULL ELSE CURRENT_TIMESTAMP END
            WHERE id=?`).bind(newStatus, me.id, newStatus, report.central_report_id)
          .run().catch(() => {});
      }
      return json({ ok: true, report_id: reportId, status: newStatus });
    }
    return fail(404, 'not_found', 'Route nicht gefunden');
  }


  // ----- Admin: Voice-Meldungen + Audit (92/4672) -----
  if (seg[0] === 'admin' && seg[1] === 'voice-reports') {
    // 93/4771: Liste/Aktion/Audio/Audit nur mit Admin-Modus AN -
    // auch ein reiner Moderator mit Modus AUS sieht hier nichts
    // (404, Admin bleibt unkenntlich).
    if (roleRank(effectiveRole(me)) < roleRank('moderator') ||
        !adminModeOn(me))
      return fail(404, 'not_found', 'Route nicht gefunden');
    if (method === 'GET' && seg.length === 2) {
      const rlList = await rateLimit(env, me.id, 'admin_voice_reports', 120, 60);
      if (rlList) return rlList; // 95/4980
      if (url.searchParams.has('status') &&
          !['open', 'reviewing', 'actioned', 'dismissed']
            .includes(url.searchParams.get('status')))
        return fail(400, 'invalid_status', 'Ungültiger Status.');
      const status = url.searchParams.get('status') || 'open';
      const limit = clampLimit(url.searchParams.get('limit'), 100, 200);
      const offset = clampOffset(url.searchParams.get('offset'));
      const { results } = await env.DB.prepare(
        `SELECT vr.id,vr.context,vr.voice_id,vr.room_id,vr.match_id,
                vr.reason,vr.details,vr.status,vr.created_at,
                vr.central_report_id,vr.resolved_at,vr.resolved_by,
                vr.reporter_id,ru.username AS reporter_username,ru.is_test_bot AS reporter_is_test_bot,
                vr.reported_user_id,tu.username AS reported_username,tu.is_test_bot AS reported_is_test_bot
           FROM voice_reports vr
           JOIN users ru ON ru.id=vr.reporter_id
           JOIN users tu ON tu.id=vr.reported_user_id
          WHERE vr.status=? ORDER BY vr.created_at ASC,vr.id ASC
          LIMIT ? OFFSET ?`).bind(status, limit + 1, offset).all();
      const hasMore = (results || []).length > limit;
      return json({ ok: true, has_more: hasMore, truncated: hasMore,
        limit, offset, next_offset: hasMore ? offset + limit : null,
        voice_reports: (results || []).slice(0, limit).map(r => ({
          id: r.id,
          context: ['room', 'dating', 'friend'].includes(r.context)
            ? r.context : 'unknown',
          voice_id: r.voice_id,
          room_id: r.room_id, match_id: r.match_id,
          reason: r.reason ? redactCoordinatesText(r.reason) : r.reason,
          details: r.details ? redactCoordinatesText(r.details) : null,
          status: r.status, created_at: safeTimestamp(r.created_at),
          central_report_id: r.central_report_id || null,
          reporter: { id: r.reporter_id, username: safeUsername(r.reporter_username), is_test_bot: strictBot104(r.reporter_is_test_bot) },
          reported_user: { id: r.reported_user_id, username: safeUsername(r.reported_username), is_test_bot: strictBot104(r.reported_is_test_bot) },
          audio_url: `/api/chat-rooms/admin/voice-reports/${r.id}/audio`,
          audit_url: `/api/chat-rooms/admin/voice-reports/${r.id}/audit`,
        })) });
    }
    const reportId = posInt(seg[2]);
    if (!reportId) return fail(404, 'report_not_found', 'Meldung nicht gefunden');
    const report = await env.DB.prepare(
      'SELECT * FROM voice_reports WHERE id=?').bind(reportId).first();
    if (!report) return fail(404, 'report_not_found', 'Meldung nicht gefunden');
    if (method === 'GET' && seg.length === 4 && seg[3] === 'audit') {
      const rlAudit = await rateLimit(env, me.id, 'admin_voice_audit', 120, 60);
      if (rlAudit) return rlAudit; // 95/4980
      const { results } = await env.DB.prepare(
        `SELECT a.id,a.action,a.old_status,a.new_status,a.created_at,
                a.actor_id,u.username AS actor_username
           FROM voice_report_audit a JOIN users u ON u.id=a.actor_id
          WHERE a.report_id=? ORDER BY a.id ASC LIMIT 201`)
        .bind(reportId).all();
      return json({ ok: true, report_id: reportId,
        truncated: (results || []).length > 200,
        // 96/5075: Audit-Felder Whitelist statt Alt-Rohtext
        // (Koordinaten/Freitext aus Alt-/Hand-Daten).
        audit: (results || []).slice(0, 200).map(a => ({
          id: a.id,
          action: ['created', 'dismiss', 'reviewing', 'actioned',
            'audio_access', 'blocked_sender'].includes(a.action)
            ? a.action : 'unknown',
          old_status: ['open', 'reviewing', 'actioned', 'dismissed']
            .includes(a.old_status) ? a.old_status : null,
          new_status: ['open', 'reviewing', 'actioned', 'dismissed']
            .includes(a.new_status) ? a.new_status : null,
          created_at: safeTimestamp(a.created_at), actor_id: a.actor_id,
          actor_username: safeUsername(a.actor_username),
        })) });
    }
    if (method === 'GET' && seg.length === 4 && seg[3] === 'audio') {
      const rl = await rateLimit(env, me.id, 'admin_voice_audio', 60, 60);
      if (rl) return rl;
      const table = { room: 'chatroom_voice_messages',
        dating: 'dating_voice_messages',
        friend: 'friend_voice_messages' }[report.context];
      if (!table) return fail(404, 'voice_not_found',
        'Sprachnachricht nicht gefunden'); // 95/4980 Alt-Kontext
      const row = await env.DB.prepare(
        `SELECT sender_id,mime,data_base64,byte_size,duration_ms FROM ${table}
          WHERE id=? AND deleted_at IS NULL`).bind(report.voice_id).first()
        .catch(() => null);
      // 96/5079: Alt-Meldung mit falschem reported_user_id darf
      // kein Audio einer anderen Person ausliefern.
      if (!row || row.sender_id !== report.reported_user_id)
        return fail(404, 'voice_not_found',
          'Sprachnachricht nicht mehr vorhanden (gelöscht).');
      const recheck = validateVoiceAudio({ mime: row.mime,
        data_base64: row.data_base64, duration_ms: row.duration_ms });
      if (recheck.error || recheck.audio.byte_size !== row.byte_size)
        return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      // 93/4772: kein Audio ohne Audit-Zeile.
      if (!(await auditVoiceReport(env, reportId, me.id, 'audio_access',
          report.status, report.status)))
        return voiceAuditUnavailable();
      const bin = atob(row.data_base64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new Response(bytes, { status: 200, headers: {
        'content-type': row.mime, 'content-length': String(bytes.length),
        'cache-control': 'private, no-store',
        'x-content-type-options': 'nosniff',
        'content-security-policy': "default-src 'none'; sandbox",
        'content-disposition': 'inline' } });
    }
    if (method === 'POST' && seg.length === 4 && seg[3] === 'action') {
      const { body, error } = await readBody(request);
      if (error) return error;
      if (unknownOption(body, ['action'])) return optionUnsupported();
      const action = ['dismiss', 'reviewing', 'actioned'].includes(body.action)
        ? body.action : null;
      if (!action) return fail(400, 'invalid_action', 'Ungültige Aktion.');
      const newStatus = action === 'dismiss' ? 'dismissed' : action;
      if (report.status === newStatus)
        return json({ ok: true, duplicate: true, report_id: reportId, status: newStatus });
      if (['actioned', 'dismissed'].includes(report.status) && newStatus !== 'reviewing')
        return fail(409, 'report_already_closed',
          'Diese Meldung ist schon abgeschlossen. Zum Ändern erst wieder in Prüfung nehmen.');
      if (newStatus === 'reviewing' &&
          !['open', 'reviewing'].includes(report.status)) {
        const dupOpen = await env.DB.prepare(
          `SELECT id FROM voice_reports WHERE id<>? AND reporter_id=?
             AND context=? AND voice_id=? AND status IN ('open','reviewing')
            LIMIT 1`).bind(reportId, report.reporter_id, report.context,
            report.voice_id).first();
        if (dupOpen) return fail(409, 'duplicate_open_report',
          'Zu dieser Meldung liegt bereits eine neuere offene Meldung vor.');
      }
      const rl = await rateLimit(env, me.id, 'admin_report_action', 30, 60);
      if (rl) return rl;
      // 93/4772: Status + Audit atomar (batch) und Aenderung echt
      // geprueft - keine Aktion ohne Audit, kein Fake-Erfolg,
      // wenn die Meldung zwischendurch weg/geaendert ist.
      let batchRes;
      try {
        batchRes = await env.DB.batch([
          env.DB.prepare(
            `UPDATE voice_reports SET status=?,resolved_by=?,
               resolved_at=CASE WHEN ?='reviewing' THEN NULL ELSE CURRENT_TIMESTAMP END
              WHERE id=? AND status=?`)
            .bind(newStatus, me.id, newStatus, reportId, report.status),
          env.DB.prepare(
            `INSERT INTO voice_report_audit
               (report_id,actor_id,action,old_status,new_status)
             VALUES (?,?,?,?,?)`)
            .bind(reportId, me.id, action, report.status, newStatus),
        ]);
      } catch (e) {
        console.error('voice report action', e && e.message);
        return voiceAuditUnavailable();
      }
      if (!(batchRes[0] && batchRes[0].meta && batchRes[0].meta.changes)) {
        // Audit-Zeile zuruecknehmen, Stand ehrlich melden.
        await env.DB.prepare(
          `DELETE FROM voice_report_audit WHERE id=?`)
          .bind(batchRes[1] && batchRes[1].meta
            ? batchRes[1].meta.last_row_id : null).run().catch(() => {});
        return fail(409, 'report_changed',
          'Diese Meldung wurde gerade geändert. Liste aktualisieren.');
      }
      if (report.central_report_id)
        await env.DB.prepare(
          `UPDATE reports SET status=?,resolved_by=?,
             resolved_at=CASE WHEN ?='reviewing' THEN NULL ELSE CURRENT_TIMESTAMP END
            WHERE id=?`).bind(newStatus, me.id, newStatus,
            report.central_report_id).run().catch(() => {});
      return json({ ok: true, report_id: reportId, status: newStatus });
    }
    return fail(404, 'not_found', 'Route nicht gefunden');
  }

  // ----- Blockliste (vor :id-Routen, 'blocks' ist keine Zahl) -----
  if (seg[0] === 'blocks') {
    if (method === 'GET' && seg.length === 1) {
      const rlList = await rateLimit(env, me.id, 'blocks_list', 120, 60);
      if (rlList) return rlList; // 97/5178
      // Snapshot 54 (855): eigene Blockliste vollständig zeigen –
      // auch wenn das Konto inzwischen gesperrt/deaktiviert ist,
      // sonst ließe sich die Blockierung nie wieder aufheben.
      const { results } = await env.DB.prepare(
        `SELECT u.id,u.username,u.display_name,u.avatar_url,u.is_test_bot,b.created_at AS blocked_at
           FROM blocks b JOIN users u ON u.id=b.blocked_id
          WHERE b.blocker_id=?
          ORDER BY b.created_at DESC LIMIT 201`).bind(me.id).all();
      // Snapshot 73 (2752): Kappung ehrlich melden statt Client raten lassen.
      const truncated = (results || []).length > 200;
      return json({ ok: true, truncated,
        blocks: (results || []).slice(0, 200).map(u => ({ id: u.id, username: safeUsername(u.username), display_name: botDisplay126(u.display_name, u.username, u.is_test_bot), avatar_url: safeAvatarUrl(u.avatar_url, u.username), is_test_bot: strictBot104(u.is_test_bot), blocked_at: safeTimestamp(u.blocked_at) })) }); // 97/5175 kein Spread-Rohdaten
    }
    if (method === 'POST' && seg.length === 1) {
      const rl = await rateLimit(env, me.id, 'block', 20, 60);
      if (rl) return rl;
      const { body, error } = await readBody(request);
      if (error) return error;
      // 97/5177: permanent:false/mute/Text/Standort nicht still
      // ignorieren; Ziel-Aliase geehrt, Widerspruch ehrlich 400.
      const targetVals = [...new Set(['target_user_id', 'user_id',
        'friend_id', 'receiver_id'].filter(f =>
          pickPresent(body[f]) !== undefined).map(f => String(body[f])))];
      if (targetVals.length > 1)
        return fail(400, 'invalid_user',
          'Widersprüchliche Ziel-Angaben. Es wurde niemand blockiert.');
      if (['duration', 'duration_days', 'duration_hours', 'expires_at',
           'until', 'until_at', 'mute_only', 'mute', 'only_mute'].some(f =>
             body[f] !== undefined && body[f] !== null && body[f] !== false) ||
          body.permanent === false ||
          unknownOption(body, ['target_user_id', 'user_id', 'friend_id',
            'receiver_id', 'permanent', 'mute_only', 'mute', 'only_mute']))
        return fail(400, 'block_option_unsupported',
          'Blockieren gilt, bis du es aufhebst.');
      const targetId = posInt(pickPresent(body.target_user_id,
        body.user_id, body.friend_id, body.receiver_id));
      if (!targetId || targetId === me.id) return fail(400, 'invalid_user', 'Ungültiger Nutzer');
      // Snapshot 73 (2751): Wie POST /block jedes existierende Konto
      // blockierbar - auch inzwischen gesperrt/deaktiviert/unverifiziert.
      // Sonst blieben Match/Follow nach einer Entbannung bestehen.
      const target = await env.DB.prepare(
        'SELECT id FROM users WHERE id=?').bind(targetId).first();
      if (!target) return fail(404, 'user_not_found', 'Nutzer nicht gefunden');
      const inserted = await blockUser(env, me.id, targetId);
      return json({ ok: true, blocked_user_id: targetId,
                    duplicate: !inserted });
    }
    if (method === 'DELETE' && seg.length === 2) {
      const targetId = posInt(seg[1]);
      if (!targetId) return fail(400, 'invalid_user', 'Ungültiger Nutzer');
      { const v = await emptyBodyViolation(request); if (v) return v; }
      // 4146: Entblocken teilt das Block-Limit – sonst umgeht
      // Block/Entblock im Kreis das Block-Rate-Limit.
      const rl = await rateLimit(env, me.id, 'block', 20, 60);
      if (rl) return rl;
      const r = await env.DB.prepare('DELETE FROM blocks WHERE blocker_id=? AND blocked_id=?')
        .bind(me.id, targetId).run();
      return json({ ok: true, unblocked_user_id: targetId,
                    was_blocked: !!(r.meta && r.meta.changes) });
    }
    return fail(404, 'not_found', 'Route nicht gefunden');
  }

  // ----- Raumliste / Raum erstellen -----
  if (seg.length === 0) {
    if (method === 'GET') {
      const rlList = await rateLimit(env, me.id, 'room_list', 180, 60);
      if (rlList) return rlList; // 97/5178
      if (queryConflict153(url, ['q', 'mine', 'limit', 'offset']))
        return fail(400, 'query_conflict',
          'Widersprüchliche Angaben.'); // 153/12361
      const limit = clampLimit(url.searchParams.get('limit'), 50, 100);
      const offset = clampOffset(url.searchParams.get('offset'));
      const mine = url.searchParams.get('mine') === '1';
      const q = rawClean(url.searchParams.get('q') || '') || '';
      if (textLen(q) > 60)
        return fail(400, 'query_too_long', 'Suche: maximal 60 Zeichen.');
      // Snapshot 58: Raumsuche ist eine Suche - pornografische/
      // rechtsextreme Suchen blocken + verwarnen wie YouTube-Suche
      // (Doku/Nachrichten/Gesundheit/Hardtekk frei, Haupt-Admin nur
      // blockiert, Dedupe 10 Min. gegen Tipp-Wiederholungen, kein
      // Suchtext gespeichert). Vorher lieferte ?q=porno ungeprueft
      // Treffer und keine Verwarnung.
      if (q) { const modBlock = await moderationBlock(env, me, q, 'search'); if (modBlock) return modBlock; }
      const like = q ? '%' + q.replace(/[\\%_]/g, c => '\\' + c) + '%' : null;
      // Snapshot 54 (851): Suche findet Räume auch über Ersteller-
      // Name/Benutzername, nicht nur Raumname/Beschreibung.
      const sql = roomSelectSql() + `
        WHERE (${eligibleSql('cu')} OR r.creator_id=? OR ?=1)
          AND (r.creator_id=? OR ?=1 OR NOT EXISTS (SELECT 1 FROM chat_room_bans bn WHERE bn.room_id=r.id AND bn.user_id=?))
          AND (r.creator_id=? OR ?=1 OR EXISTS (SELECT 1 FROM chat_room_members mb WHERE mb.room_id=r.id AND mb.user_id=? AND mb.role IN ('creator','moderator','member'))
               OR NOT EXISTS (SELECT 1 FROM blocks bk WHERE (bk.blocker_id=? AND bk.blocked_id=r.creator_id) OR (bk.blocker_id=r.creator_id AND bk.blocked_id=?)))
          ${mine ? "AND EXISTS (SELECT 1 FROM chat_room_members mm WHERE mm.room_id=r.id AND mm.user_id=? AND mm.role IN ('creator','moderator','member'))" : ''}
          ${like ? `AND (r.name LIKE ? ESCAPE '\\' OR r.description LIKE ? ESCAPE '\\'
                     OR cu.username LIKE ? ESCAPE '\\' OR cu.display_name LIKE ? ESCAPE '\\')` : ''}
        ORDER BY COALESCE(julianday(r.last_message_at),julianday(r.created_at),0) DESC, r.id DESC
        LIMIT ? OFFSET ?`;
      const globalMod = roleRank(effectiveRole(me)) >= roleRank('moderator') ? 1 : 0;
      const binds = [...roomSelectBinds(me.id, globalMod),
        me.id, globalMod, me.id, globalMod, me.id,
        me.id, globalMod, me.id, me.id, me.id]; // Snapshot 72 (KI6): Block-Erstellter raus
      if (mine) binds.push(me.id);
      if (like) binds.push(like, like, like, like);
      binds.push(limit + 1, offset); // Snapshot 73 (2753): has_more echt
      let { results } = await env.DB.prepare(sql).bind(...binds).all();
      // 98/5243: 'Allgemein' immer vorhanden (selbstheilend).
      // Nur wenn die ungefilterte Liste ihn nicht zeigt: Existenz
      // pruefen (kann fuer mich nur versteckt sein: Bann/Block),
      // sonst einmal oeffentlich anlegen (Ersteller Haupt-Admin,
      // sonst ich) + Ersteller-Mitgliedschaft, Liste neu laden.
      // Gesunder Pfad schreibt nichts. Leere Liste ist kein Fehler.
      // 100/5476: Ersteller-Mitgliedschaft fehlt (Altbestand/
      // Hand-Daten) -> selbst heilen, sonst kann der Ersteller
      // im eigenen Allgemein keine Voice senden (can_send grau).
      const allgemeinRow = (results || [])
        .find(r => r.name === 'Allgemein');
      if (!q && !mine && offset === 0 && allgemeinRow &&
          allgemeinRow.creator_id === me.id &&
          allgemeinRow.my_role !== 'creator') {
        // 140: auch falsche Rolle (member/moderator) heilen
        // und falsche zweite Creator demotieren - genau 1
        // Ersteller-Mitglied, vorher nur bei fehlender Zeile.
        await env.DB.prepare(
          `UPDATE chat_room_members SET role='member'
            WHERE room_id=? AND role='creator' AND user_id<>?`)
          .bind(allgemeinRow.id, me.id).run().catch(() => {});
        // Kein ON CONFLICT: Unique-Index kann in Altbestand
        // fehlen, Update+Insert-or-ignore geht immer.
        const upd140 = await env.DB.prepare(
          `UPDATE chat_room_members SET role='creator'
            WHERE room_id=? AND user_id=? AND role<>'creator'`)
          .bind(allgemeinRow.id, me.id).run().catch(() => null);
        const ins = await env.DB.prepare(
          `INSERT OR IGNORE INTO chat_room_members
             (room_id,user_id,role) VALUES (?,?,'creator')`)
          .bind(allgemeinRow.id, me.id).run().catch(() => null);
        if ((upd140?.meta?.changes) || (ins && ins.meta && ins.meta.changes))
          ({ results } = await env.DB.prepare(sql).bind(...binds).all());
      }
      if (!q && !mine && offset === 0 &&
          !(results || []).some(r => r.name === 'Allgemein')) {
        const existing = await env.DB.prepare(
          `SELECT r.id,r.creator_id,
                  EXISTS(SELECT 1 FROM users cu
                    WHERE cu.id=r.creator_id
                      AND ${eligibleSql('cu')}) AS creator_ok
             FROM chat_rooms r
            WHERE r.name='Allgemein' AND r.visibility='public'
            LIMIT 1`)
          .first().catch(() => null);
        // 100/5476: Allgemein existiert, ist aber fuer alle
        // unsichtbar, weil der Ersteller gesperrt/unberechtigt
        // ist - an Haupt-Admin uebergeben (+ Mitgliedschaft),
        // statt fuer immer zu fehlen. Ist der Ersteller ok,
        // ist der Raum nur fuer mich versteckt (Bann/Block/
        // Limit) und bleibt unangetastet.
        if (existing && !existing.creator_ok) {
          const mainAdmin = await env.DB.prepare(
            `SELECT id FROM users
              WHERE lower(username)='mrflammenfurz'
                AND (COALESCE(is_main_admin,0) IN (1,'1')
                  OR COALESCE(is_admin,0) IN (1,'1')
                  OR role IN ('admin','superadmin')) LIMIT 1`)
            .first().catch(() => null);
          if (mainAdmin && mainAdmin.id !== existing.creator_id) {
            await env.DB.prepare(
              `UPDATE chat_rooms SET creator_id=?,
                 updated_at=CURRENT_TIMESTAMP WHERE id=?`)
              .bind(mainAdmin.id, existing.id).run().catch(() => {});
            // 129/8366: genau 1 Ersteller-Mitglied - Alt-
            // Ersteller wird member, nicht zweiter creator.
            await env.DB.prepare(
              `UPDATE chat_room_members SET role='member'
                WHERE room_id=? AND role='creator' AND user_id<>?`)
              .bind(existing.id, mainAdmin.id).run().catch(() => {});
            await env.DB.prepare(
              `INSERT INTO chat_room_members
                 (room_id,user_id,role) VALUES (?,?,'creator')
               ON CONFLICT(room_id,user_id)
               DO UPDATE SET role='creator'`)
              .bind(existing.id, mainAdmin.id).run().catch(() => {});
            ({ results } = await env.DB.prepare(sql).bind(...binds).all());
          }
        } else if (!existing) {
          const creator = await env.DB.prepare(
            `SELECT id FROM users
              WHERE lower(username)='mrflammenfurz'
                AND (COALESCE(is_main_admin,0) IN (1,'1')
                  OR COALESCE(is_admin,0) IN (1,'1')
                  OR role IN ('admin','superadmin')) LIMIT 1`)
            .first().catch(() => null);
          const creatorId = creator ? creator.id : me.id;
          const inserted = await env.DB.prepare(
            `INSERT OR IGNORE INTO chat_rooms
               (creator_id,name,description,max_members,visibility)
             VALUES (?,'Allgemein','',200,'public') RETURNING id`)
            .bind(creatorId).first().catch(() => null);
          if (inserted && inserted.id) {
            await env.DB.prepare(
              `INSERT OR IGNORE INTO chat_room_members
                 (room_id,user_id,role) VALUES (?,?,'creator')`)
              .bind(inserted.id, creatorId).run().catch(() => {});
            ({ results } = await env.DB.prepare(sql).bind(...binds).all());
          }
        }
      }
      // 135: genau 1x je Raum-ID (Alt-Mitglieds-Dubletten).
      { const seen135 = new Set();
        results = (results || []).filter(r =>
          !seen135.has(r.id) && seen135.add(r.id)); }
      const hasMore = (results || []).length > limit;
      // Eigenes Recht an den eigenen Client (wie can_moderate_global):
      // is_admin folgt der effektiven Rolle (Admin/Superadmin), damit
      // die UI Zugang/Sichtbarkeit/Löschen/Raum-Mod für globale Admins
      // auch in fremden Räumen zeigt. Fremde Rollen stehen nie drin.
      return json({ ok: true, has_more: hasMore, truncated: hasMore,
        limit, offset, next_offset: hasMore ? offset + limit : null,
        rooms: (results || []).slice(0, limit).map(r => roomView(r, me.id, me)),
        me: { id: me.id,
              is_admin: roleRank(effectiveRole(me)) >= roleRank('admin'),
              can_moderate_global: roleRank(effectiveRole(me)) >= roleRank('moderator') } });
    }
    if (method === 'POST') {
      const { body, error } = await readBody(request);
      if (error) return error;
      if (unknownOption(body, ['name', 'description', 'visibility',
          'is_private', 'private', 'max_members', 'client_room_id',
          'password']))
        return optionUnsupported(
          'Diese Option gibt es beim Raum-Erstellen nicht.');
      const nameRaw = rawClean(body.name);
      const name = nameRaw;
      // 97/5175: Koordinaten in Name/Beschreibung ehrlich
      // ablehnen wie das Frontend, nie speichern/zeigen.
      if (nameRaw && redactCoordinatesText(nameRaw) !== nameRaw)
        return fail(400, 'invalid_name',
          'Keine genauen Koordinaten im Namen. Eine Stadt reicht.');
      // Snapshot 68 (2258/2260): mindestens 3 sichtbare Zeichen
      // (nicht nur ZWJ/Leerzeichen), Länge in Codepoints.
      if (!name || textLen(name.replace(/[\u200c\u200d\s]/g, '')) < ROOM_NAME_MIN ||
          textLen(name) > ROOM_NAME_MAX)
        return fail(400, 'invalid_name', `Raumname: ${ROOM_NAME_MIN} bis ${ROOM_NAME_MAX} Zeichen.`);
      if (isReservedRoomName133(name))
        return fail(400, 'reserved_name',
          '„Allgemein“ ist reserviert. Bitte anderen Namen wählen.');
      const descriptionRaw = body.description === undefined || body.description === null
        ? '' : rawClean(body.description);
      const description = descriptionRaw;
      if (descriptionRaw && redactCoordinatesText(descriptionRaw) !== descriptionRaw)
        return fail(400, 'invalid_description',
          'Keine genauen Koordinaten. Eine Stadt reicht.');
      if (description === null || textLen(description) > ROOM_DESC_MAX)
        return fail(400, 'invalid_description', `Beschreibung: maximal ${ROOM_DESC_MAX} Zeichen.`);
      let visibility = 'private'; /* 132: Standard privat wie UI/WhatsApp-Gruppe */
      if (body.visibility !== undefined && body.visibility !== null) {
        if (!['public', 'private'].includes(body.visibility))
          return fail(400, 'invalid_visibility', 'Ungültige Sichtbarkeit.');
        visibility = body.visibility;
      }
      // Snapshot 80 (KI8, 3474/3477): is_private:true erstellte
      // still einen oeffentlichen Raum, password wurde ignoriert.
      // is_private wird geehrt, Widerspruch/Passwort ehrlich 400.
      if (body.password !== undefined && body.password !== null &&
          body.password !== '')
        return fail(400, 'room_password_unsupported',
          'Passwort-Räume gibt es nicht. Bitte privat wählen.');
      // 97/5177: private:true erstellte still oeffentlich.
      const privateAlias = pickPresent(body.is_private, body.private);
      if (body.is_private !== undefined && body.is_private !== null &&
          body.private !== undefined && body.private !== null &&
          body.is_private !== body.private)
        return fail(400, 'invalid_visibility',
          'Sichtbarkeit widersprüchlich.');
      if (privateAlias !== undefined) {
        if (typeof privateAlias !== 'boolean')
          return fail(400, 'invalid_visibility', 'Ungültige Sichtbarkeit.');
        const wanted = privateAlias ? 'private' : 'public';
        if (body.visibility !== undefined && body.visibility !== null &&
            visibility !== wanted)
          return fail(400, 'invalid_visibility',
            'Sichtbarkeit widersprüchlich.');
        visibility = wanted;
      }
      let maxMembers = MAX_MEMBERS_CAP;
      if (body.max_members !== undefined && body.max_members !== null) {
        maxMembers = typeof body.max_members === 'number' ? body.max_members : NaN;
        if (!Number.isInteger(maxMembers) || maxMembers < MAX_MEMBERS_MIN || maxMembers > MAX_MEMBERS_CAP)
          return fail(400, 'invalid_max_members', `Maximal ${MAX_MEMBERS_CAP} Mitglieder (mindestens ${MAX_MEMBERS_MIN}).`);
      }
      // Snapshot 54 (859): Idempotenz-Schlüssel wie bei Nachrichten.
      // Retry nach Timeout mit gleichem Schlüssel + gleichen Angaben
      // liefert den schon erstellten Raum statt eines Doppels; gleicher
      // Schlüssel mit anderen Angaben ist ein ehrlicher Konflikt.
      let clientRoomId = null;
      if (body.client_room_id !== undefined && body.client_room_id !== null &&
          body.client_room_id !== '') {
        if (typeof body.client_room_id !== 'string' ||
            !/^[A-Za-z0-9._:-]{1,64}$/.test(body.client_room_id))
          return fail(400, 'invalid_client_room_id', 'Ungültige client_room_id.');
        clientRoomId = body.client_room_id;
        const dup = await env.DB.prepare(
          `SELECT id,name,description,max_members,visibility FROM chat_rooms
            WHERE creator_id=? AND client_room_id=?`)
          .bind(me.id, clientRoomId).first();
        if (dup) {
          // Snapshot 75 (2959): Sichtbarkeit ist veraenderbar -
          // ein Retry nach priv->offen ist derselbe Raum, kein
          // Konflikt. Name/Beschreibung/Max. bleiben Identitaet.
          if (dup.name !== name || dup.description !== description ||
              dup.max_members !== maxMembers)
            return fail(409, 'client_room_conflict',
              'Dieser Raum wurde mit anderen Angaben schon erstellt. Liste aktualisieren.');
          const room = await loadRoom(env, dup.id, me);
          return json({ ok: true, duplicate: true, room: roomView(room, me.id, me) });
        }
      }
      // 142/9674: Doppel-Tap ohne client_room_id (alter Client/
      // Retry) legte 2 identische leere Raeume an. Gleicher
      // Ersteller+Angaben, <15s, nur Ersteller, keine Nachricht
      // = derselbe Raum (duplicate), kein Doppelraum.
      if (!clientRoomId) {
        const recent142 = await env.DB.prepare(
          `SELECT id FROM chat_rooms WHERE creator_id=? AND name=?
             AND COALESCE(description,'')=? AND visibility=?
             AND max_members=?
             AND julianday('now')-julianday(created_at) < 15.0/86400
             AND (SELECT COUNT(*) FROM chat_room_members m
                   WHERE m.room_id=chat_rooms.id
                     AND m.role IN ('creator','moderator','member'))=1
             AND NOT EXISTS (SELECT 1 FROM chat_room_messages t
                              WHERE t.room_id=chat_rooms.id)
             AND NOT EXISTS (SELECT 1 FROM chatroom_voice_messages v
                              WHERE v.room_id=chat_rooms.id)
            ORDER BY id DESC LIMIT 1`)
          .bind(me.id, name, description, visibility, maxMembers)
          .first().catch(() => null);
        if (recent142) {
          const room = await loadRoom(env, recent142.id, me);
          if (room) return json({ ok: true, duplicate: true,
            room: roomView(room, me.id, me) });
        }
      }
      const modBlock = await moderationBlockFields(env, me, [nameRaw, descriptionRaw], 'room');
      if (modBlock) return modBlock;
      // Rate-Limit erst nach der Validierung (Tippfehler zählen nicht),
      // aber vor dem Insert.
      const rl = (await rateLimit(env, me.id, 'create', 2, 60)) ||
                 (await rateLimit(env, me.id, 'create_day', 10, 86400));
      if (rl) return rl;
      // Raum anlegen, Ersteller-Mitgliedschaft direkt danach; schlägt sie
      // fehl, wird der Raum wieder entfernt (kein verwaister Raum).
      let roomIdRow;
      try {
        roomIdRow = await env.DB.prepare(
          'INSERT INTO chat_rooms (creator_id,name,description,max_members,visibility,client_room_id) VALUES (?,?,?,?,?,?) RETURNING id')
          .bind(me.id, name, description, maxMembers, visibility, clientRoomId).first();
      } catch (e) {
        // Paralleler Retry hat den Raum schon angelegt (Unique-Index).
        if (clientRoomId) {
          const dup = await env.DB.prepare(
            `SELECT id,name,description,max_members,visibility FROM chat_rooms
              WHERE creator_id=? AND client_room_id=?`)
            .bind(me.id, clientRoomId).first().catch(() => null);
          if (dup && (dup.name !== name || dup.description !== description ||
              dup.max_members !== maxMembers)) // 2959 wie oben
            return fail(409, 'client_room_conflict',
              'Dieser Raum wurde mit anderen Angaben schon erstellt. Liste aktualisieren.');
          if (dup) {
            const room = await loadRoom(env, dup.id, me);
            return json({ ok: true, duplicate: true, room: roomView(room, me.id, me) });
          }
        }
        throw e;
      }
      try {
        await env.DB.prepare(
          "INSERT INTO chat_room_members (room_id,user_id,role) VALUES (?,?,'creator')")
          .bind(roomIdRow.id, me.id).run();
      } catch (e) {
        await env.DB.prepare('DELETE FROM chat_rooms WHERE id=?').bind(roomIdRow.id).run().catch(() => {});
        throw e;
      }
      const room = await loadRoom(env, roomIdRow.id, me);
      return json({ ok: true, duplicate: false, room: roomView(room, me.id, me) }, 201);
    }
    return fail(404, 'not_found', 'Route nicht gefunden');
  }

  // ----- Alles ab hier: /chat-rooms/:id/... -----
  const roomId = posInt(seg[0]);
  if (!roomId) return fail(404, 'not_found', 'Route nicht gefunden');
  let room = await loadRoom(env, roomId, me);
  // 142/9673+9672: heilen vor jeder Raum-Aktion; Leave eines
  // schon geloeschten Raums (Tab+Back doppelt) ist Erfolg.
  if (room && await healRoomCreator142(env, room))
    room = await loadRoom(env, roomId, me);
  if (!room && method === 'POST' && seg.length === 2
      && seg[1] === 'leave')
    return json({ ok: true, left_room_id: roomId, already_left: true });
  const membership = room ? await myMembership(env, roomId, me.id) : null;
  const power = room ? actorPower(me, room, membership) : null;

  if (seg.length === 1) {
    if (method === 'GET') {
      { const rl = await rateLimit(env, me.id, 'room_detail', 180, 60);
        if (rl) return rl; } // 97/5178
      if (!room) return fail(404, 'room_not_found', 'Raum nicht gefunden');
      // 4148: Auch Alt-Mitglied mit Block zum Ersteller sieht
      // den privaten Raum nicht mehr (globale Mod. ausgenommen).
      if (room.creator_id !== me.id && !power.isGlobalMod &&
          (room.visibility === 'private' ||
           (!membership && !power.canModerate))) {
        const blocked = await env.DB.prepare(
          `SELECT 1 AS x FROM blocks WHERE (blocker_id=? AND blocked_id=?) OR (blocker_id=? AND blocked_id=?)`)
          .bind(me.id, room.creator_id, room.creator_id, me.id).first().catch(() => null);
        if (blocked) return fail(404, 'room_not_found', 'Raum nicht gefunden'); // Snapshot 72 (KI6)
      }
      if (await roomBanBlocks(env, room, membership, power, me) ||
          (!membership && !power.canModerate && await isRoomBanned(env, roomId, me.id)))
        return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
      return json({ ok: true, room: roomView(room, me.id, me) });
    }
    if (method === 'DELETE') {
      if (!room) return fail(404, 'room_not_found', 'Raum nicht gefunden');
      { const v = await emptyBodyViolation(request); if (v) return v; } // 97/5177
    // Nur Ersteller oder Admin (kein Moderator, kein Raum-Mod).
      if (!power.isCreator && !power.isAdmin)
        return fail(403, 'forbidden', 'Nur der Ersteller oder ein Admin kann den Raum löschen.');
      // 153/KI14 (12035): Raum-Bann gilt auch hier (wie
      // Entfernen/Einladen) – gebannter Admin verwaltet nichts.
      if (await roomBanBlocks(env, room, membership, power, me))
        return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
      const rl = await rateLimit(env, me.id, 'delete_room', 10, 60);
      if (rl) return rl;
      // CASCADE entfernt Mitglieder/Nachrichten/Sperren/Meldungen.
      await env.DB.prepare('DELETE FROM chat_rooms WHERE id=?').bind(roomId).run();
      return json({ ok: true, deleted_room_id: roomId });
    }
    return fail(404, 'not_found', 'Route nicht gefunden');
  }

  if (!room) return fail(404, 'room_not_found', 'Raum nicht gefunden');
  let action = seg[1]; // 126 TEXT Alias voice/text
  // Snapshot 87 (4148): Block zwischen Mitglied und Ersteller
  // beendet den Zugriff auf dessen privaten Raum echt – vorher
  // las/schrieb ein Alt-Mitglied weiter mit (Beitritt prüfte den
  // Block, die bestehende Mitgliedschaft nicht). Verlassen und
  // Melden bleiben möglich, globale Moderation/Admin und der
  // Ersteller selbst sind ausgenommen, öffentliche Räume wie
  // bisher (Nachrichten der blockierten Person sind versteckt).
  if (room.visibility === 'private' && room.creator_id !== me.id &&
      !power.isGlobalMod && action !== 'leave' && action !== 'report' &&
      await blockedEither(env, me.id, room.creator_id))
    return fail(403, 'blocked',
      'Blockierung – privater Raum geschlossen.');

  if (method === 'POST' && seg.length === 2 &&
      ['comments', 'comment', 'image', 'images',
       'sticker', 'gif', 'location', 'poll', 'reaction', 'photo',
       'video', 'file', 'attachment', 'reply',
       'replies', 'react', 'reactions', 'typing', 'note', 'notes',
       'caption', 'transcript', 'standort'].includes(action))
    return fail(400, 'unsupported_content',
      'Das geht hier nicht. Text oder Sprachnachricht kannst du im Chat senden.');
  // 95/4972: :id/voice/text etc. war generisch 404 statt ehrlich.
  if (method === 'POST' && seg.length === 3 && action === 'voice' &&
      ['comment', 'comments',
       'image', 'caption', 'transcript', 'reaction'].includes(seg[2]))
    return fail(400, 'unsupported_content',
      'Das geht hier nicht. Text oder Sprachnachricht kannst du im Chat senden.');

  if (method === 'POST' && seg.length === 3 && action === 'voice' &&
      ['text', 'message', 'messages'].includes(seg[2])) {
    // 126 TEXT: wie :id/messages POST (unten), nur Alias.
    seg.splice(1, 2, 'messages'); action = 'messages';
  }
  // ----- Beitreten / Verlassen -----
  if (method === 'POST' && action === 'join' && seg.length === 2) {
    { const v = await emptyBodyViolation(request); if (v) return v; } // 97/5177
    if (membership) {
      if (await roomBanBlocks(env, room, membership, power, me))
        return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
      return json({ ok: true, already_member: true, room: roomView(room, me.id, me) });
    }
    const rl = await rateLimit(env, me.id, 'join', 30, 60);
    if (rl) return rl;
    // Privater Raum: Beitritt nur mit offener Einladung (wird beim
    // Beitritt verbraucht) oder nach freigegebener Beitrittsanfrage
    // (die Freigabe trägt die Mitgliedschaft direkt ein). Globale
    // Moderation/Admin darf zur Moderation hinein, ohne Einladung.
    let invited = false;
    // Snapshot 52: Blockierung gilt auch fuer oeffentliche Raeume
    // (vorher nur privat/Einladung) - Moderation darf weiter hinein.
    if (!power.canModerate && me.id !== room.creator_id &&
        await blockedEither(env, me.id, room.creator_id))
      return fail(403, 'blocked', 'Beitritt nicht möglich: Zwischen dir und dem Ersteller besteht eine Blockierung.');
    if (room.visibility === 'private' && !power.canModerate) {
      const iv = await env.DB.prepare(
        'SELECT invited_by FROM chat_room_invites WHERE room_id=? AND user_id=?')
        .bind(roomId, me.id).first();
      invited = !!iv;
      if (invited && iv.invited_by && iv.invited_by !== me.id &&
          await blockedEither(env, me.id, iv.invited_by))
        return fail(403, 'blocked', 'Blockierung – Beitritt nicht möglich.');
      if (!invited)
        return fail(403, 'private_room',
          'Privater Raum – Einladung nötig.');
      if (!isMainAdminModeOn(me) && !(await inviterEligible(env, iv.invited_by, room, me.id)))
        return fail(403, 'invite_not_valid',
          'Diese Einladung ist gerade nicht gültig, weil die einladende Person nicht aktiv ist.');
      if (await blockedEither(env, me.id, room.creator_id))
        return fail(403, 'blocked', 'Beitritt nicht möglich: Zwischen dir und dem Ersteller besteht eine Blockierung.');
    }
    const inserted = await tryInsertMember(env, roomId, me.id, isMainAdminModeOn(me));
    if (inserted && invited) {
      await env.DB.prepare('DELETE FROM chat_room_invites WHERE room_id=? AND user_id=?')
        .bind(roomId, me.id).run().catch(() => {});
    }
    if (!inserted) {
      if (await isRoomBanned(env, roomId, me.id))
        return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
      const again = await myMembership(env, roomId, me.id);
      if (again) return json({ ok: true, already_member: true, room: roomView(await loadRoom(env, roomId, me), me.id, me) });
      return fail(409, 'room_full', 'Dieser Raum ist voll.');
    }
    return json({ ok: true, joined: true, room: roomView(await loadRoom(env, roomId, me), me.id, me) });
  }
  if (method === 'POST' && action === 'leave' && seg.length === 2) {
    { const v = await emptyBodyViolation(request); if (v) return v; } // 97/5177
    if (!membership) {
      // 97/5174: Alt-Rollen-Zeile (pending) ehrlich aufraeumen.
      const raw = await env.DB.prepare(
        'SELECT role FROM chat_room_members WHERE room_id=? AND user_id=?')
        .bind(roomId, me.id).first().catch(() => null);
      // 142/9672: Tab+Back/App senden Leave doppelt - zweites
      // Leave ist Erfolg (already_left), kein Fehler-Flackern.
      if (!raw) return json({ ok: true, left_room_id: roomId,
        already_left: true });
    }
    if (power.isCreator) {
      // 142/9672: Solo-Ersteller (kein anderes Mitglied) beendet
      // den Raum mit Leave echt (Tab/App zu); mit Mitgliedern
      // bleibt Loeschen der ehrliche Weg (kein stiller Transfer).
      const others142 = await env.DB.prepare(
        `SELECT COUNT(*) AS n FROM chat_room_members
          WHERE room_id=? AND user_id<>?
            AND role IN ('creator','moderator','member')`)
        .bind(roomId, me.id).first().catch(() => null);
      if (others142 && !others142.n) {
        await env.DB.prepare('DELETE FROM chat_rooms WHERE id=?')
          .bind(roomId).run();
        return json({ ok: true, left_room_id: roomId,
          deleted_room_id: roomId, room_ended: true });
      }
      return fail(409, 'creator_must_delete', 'Als Ersteller kannst du den Raum nur löschen, nicht verlassen.');
    }
    { const rl = await rateLimit(env, me.id, 'membership', 30, 60);
      if (rl) return rl; } // 4146
    // Snapshot 54 (852): alte Einladung/Anfrage mitlöschen – privater
    // Wiedereintritt braucht eine neue Einladung/freigegebene Anfrage.
    await env.DB.batch([
      env.DB.prepare('DELETE FROM chat_room_members WHERE room_id=? AND user_id=?')
        .bind(roomId, me.id),
      env.DB.prepare('DELETE FROM chat_room_invites WHERE room_id=? AND user_id=?')
        .bind(roomId, me.id),
      env.DB.prepare('DELETE FROM chat_room_join_requests WHERE room_id=? AND user_id=?')
        .bind(roomId, me.id),
    ]);
    return json({ ok: true, left_room_id: roomId });
  }

  // ----- Sichtbarkeit ändern (Ersteller/Admin) -----
  if (method === 'POST' && action === 'visibility' && seg.length === 2) {
    if (!power.isCreator && !power.isAdmin)
      return fail(403, 'forbidden', 'Nur der Ersteller oder ein Admin kann die Sichtbarkeit ändern.');
    if (await roomBanBlocks(env, room, membership, power, me)) /* 153/KI14 */
      return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
    const { body, error } = await readBody(request);
    if (error) return error;
    if (unknownOption(body, ['visibility', 'is_private', 'private']))
      return optionUnsupported();
    const privateAlias = pickPresent(body.is_private, body.private);
    if (body.is_private != null && body.private != null &&
        body.is_private !== body.private)
      return fail(400, 'invalid_visibility', 'Sichtbarkeit widersprüchlich.');
    if (privateAlias !== undefined && typeof privateAlias !== 'boolean')
      return fail(400, 'invalid_visibility', 'Ungültige Sichtbarkeit.');
    const wantedVisibility = body.visibility !== undefined &&
        body.visibility !== null ? body.visibility
      : privateAlias !== undefined
        ? (privateAlias ? 'private' : 'public') : null;
    if (body.visibility != null && privateAlias !== undefined &&
        body.visibility !== (privateAlias ? 'private' : 'public'))
      return fail(400, 'invalid_visibility', 'Sichtbarkeit widersprüchlich.');
    if (!['public', 'private'].includes(wantedVisibility))
      return fail(400, 'invalid_visibility', 'Ungültige Sichtbarkeit.');
    body.visibility = wantedVisibility;
    // 133: Alt-Raum namens Allgemein (privat) nicht oeffentlich -
    // sonst zweiter Allgemein-Raum / Unique-Index-Fehler.
    if (wantedVisibility === 'public' && isReservedRoomName133(room.name))
      return fail(400, 'reserved_name',
        '„Allgemein“ ist reserviert und kann nicht öffentlich werden.');
    // Snapshot 75 (2957): Kein Wechsel = idempotent. Ein Retry
    // oder zweites Geraet mit altem Stand (public->public) darf
    // keine Einladungen/Anfragen loeschen, die danach entstanden.
    const currentVisibility = room.visibility === 'private' ? 'private' : 'public';
    if (body.visibility === currentVisibility)
      return json({ ok: true, changed: false,
        room: roomView(await loadRoom(env, roomId, me), me.id, me) });
    // 4146: Sichtbarkeits-Wechsel löscht Einladungen/Anfragen –
    // kein unbegrenztes Hin-und-Her (Retry ohne Wechsel oben frei).
    { const rl = await rateLimit(env, me.id, 'visibility', 10, 60);
      if (rl) return rl; }
    await env.DB.prepare(
      'UPDATE chat_rooms SET visibility=?,updated_at=CURRENT_TIMESTAMP WHERE id=?')
      .bind(body.visibility, roomId).run();
    if (body.visibility === 'public') {
      // Offen = keine Einladungen/Anfragen mehr nötig.
      await env.DB.batch([
        env.DB.prepare('DELETE FROM chat_room_invites WHERE room_id=?').bind(roomId),
        env.DB.prepare('DELETE FROM chat_room_join_requests WHERE room_id=?').bind(roomId),
      ]);
    }
    return json({ ok: true, changed: true,
      room: roomView(await loadRoom(env, roomId, me), me.id, me) });
  }

  // ----- Einladungen (private Räume; in öffentlichen harmlos nutzbar) -----
  if (action === 'invites') {
    if (method === 'POST' && seg.length === 3 && (seg[2] === 'accept' || seg[2] === 'decline')) {
      { const v = await emptyBodyViolation(request); if (v) return v; } // 97/5177
    const iv = await env.DB.prepare(
        'SELECT invited_by FROM chat_room_invites WHERE room_id=? AND user_id=?')
        .bind(roomId, me.id).first();
      if (!iv) return fail(404, 'invite_not_found', 'Keine offene Einladung für diesen Raum.');
      if (seg[2] === 'accept' && !isMainAdminModeOn(me) && iv.invited_by && iv.invited_by !== me.id &&
          await blockedEither(env, me.id, iv.invited_by))
        return fail(403, 'blocked', 'Blockierung – Einladung nicht möglich.');
      if (seg[2] === 'decline') {
        { const rl = await rateLimit(env, me.id, 'membership', 30, 60);
          if (rl) return rl; } // 4146
        await env.DB.prepare('DELETE FROM chat_room_invites WHERE room_id=? AND user_id=?')
          .bind(roomId, me.id).run();
        return json({ ok: true, declined_room_id: roomId });
      }
      if (membership) {
        if (await roomBanBlocks(env, room, membership, power, me))
          return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
        await env.DB.prepare('DELETE FROM chat_room_invites WHERE room_id=? AND user_id=?')
          .bind(roomId, me.id).run();
        return json({ ok: true, already_member: true, room: roomView(room, me.id, me) });
      }
      if (!isMainAdminModeOn(me) && !(await inviterEligible(env, iv.invited_by, room, me.id)))
        return fail(403, 'invite_not_valid',
          'Diese Einladung ist gerade nicht gültig, weil die einladende Person nicht aktiv ist.');
      if (!isMainAdminModeOn(me) && await blockedEither(env, me.id, room.creator_id))
        return fail(403, 'blocked', 'Blockierung – Einladung nicht möglich.');
      const rl = await rateLimit(env, me.id, 'join', 30, 60);
      if (rl) return rl;
      const inserted = await tryInsertMember(env, roomId, me.id, isMainAdminModeOn(me));
      if (!inserted) {
        if (await isRoomBanned(env, roomId, me.id))
          return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
        return fail(409, 'room_full', 'Dieser Raum ist voll.');
      }
      await env.DB.prepare('DELETE FROM chat_room_invites WHERE room_id=? AND user_id=?')
        .bind(roomId, me.id).run().catch(() => {});
      return json({ ok: true, joined: true, room: roomView(await loadRoom(env, roomId, me), me.id, me) });
    }
    if (!canManageAccess(power))
      return fail(403, 'forbidden', 'Nur Ersteller oder Raum-Moderatoren können Einladungen verwalten.');
    // Snapshot 70 (2452): Gebannter Raum-Mod (Bann+Alt-Mitgliedschaft)
    // verwaltet nichts mehr – vorher konnte er weiter einladen,
    // freigeben, entfernen/sperren und Meldungen löschen.
    if (await roomBanBlocks(env, room, membership, power, me))
      return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
    if (method === 'GET' && seg.length === 2) {
      { const rl = await rateLimit(env, me.id, 'room_invites', 120, 60);
        if (rl) return rl; } // 97/5178
      // Snapshot 78 (3259): Auch Einladungen an inzwischen
      // inaktive Personen zeigen – sonst sind sie unsichtbar,
      // nicht zurückziehbar und die Kappung ist unehrlich.
      const { results } = await env.DB.prepare(
        `SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,u.is_test_bot,iv.created_at AS invited_at
           FROM chat_room_invites iv JOIN users u ON u.id=iv.user_id
          WHERE iv.room_id=?
          ORDER BY iv.created_at ASC LIMIT 201`).bind(roomId).all();
      return json({ ok: true, truncated: (results || []).length > 200,
        invites: (results || []).slice(0, 200).map(u => ({
        user_id: u.user_id, username: safeUsername(u.username), display_name: botDisplay126(u.display_name, u.username, u.is_test_bot),
        is_test_bot: strictBot104(u.is_test_bot),
        avatar_url: safeAvatarUrl(u.avatar_url, u.username), invited_at: safeTimestamp(u.invited_at),
      })) });
    }
    if (method === 'POST' && seg.length === 2) {
      const { body, error } = await readBody(request);
      if (error) return error;
      if (unknownOption(body, ['user_id', 'friend_id', 'receiver_id']))
        return optionUnsupported();
      const inviteVals = [...new Set(['user_id', 'friend_id',
        'receiver_id'].filter(f => pickPresent(body[f]) !== undefined)
        .map(f => String(body[f])))];
      if (inviteVals.length > 1)
        return fail(400, 'invalid_user', 'Widersprüchliche Ziel-Angaben.');
      const targetId = posInt(pickPresent(body.user_id, body.friend_id,
        body.receiver_id));
      if (!targetId || targetId === me.id) return fail(400, 'invalid_user', 'Ungültiger Nutzer');
      const rl = await rateLimit(env, me.id, 'invite', 20, 60);
      if (rl) return rl;
      const target = await env.DB.prepare(
        `SELECT u.id FROM users u WHERE u.id=? AND ${eligibleSql('u')}
           AND NOT EXISTS (SELECT 1 FROM blocks b
                            WHERE (b.blocker_id=? AND b.blocked_id=u.id)
                               OR (b.blocker_id=u.id AND b.blocked_id=?))`)
        .bind(targetId, me.id, me.id).first();
      if (!target) return fail(404, 'user_not_found', 'Nutzer nicht gefunden');
      if (targetId !== room.creator_id &&
          await blockedEither(env, targetId, room.creator_id))
        return fail(404, 'user_not_found', 'Nutzer nicht gefunden');
      if (await myMembership(env, roomId, targetId))
        return fail(409, 'already_member', 'Diese Person ist bereits im Raum.');
      if (await isRoomBanned(env, roomId, targetId))
        return fail(409, 'room_banned', 'Diese Person ist in diesem Raum gesperrt.');
      // Snapshot 75 (2951): Erneutes Einladen durch eine andere
      // berechtigte Person aktualisiert den Einlader. Sonst blieb
      // die Einladung an einen inzwischen blockierten/degradierten
      // Einlader gebunden und war trotz neuer Einladung tot.
      const existingInvite = await env.DB.prepare(
        'SELECT invited_by FROM chat_room_invites WHERE room_id=? AND user_id=?')
        .bind(roomId, targetId).first();
      if (existingInvite && existingInvite.invited_by === me.id)
        return json({ ok: true, invited_user_id: targetId,
                      duplicate: true, refreshed: false });
      await env.DB.prepare(
        `INSERT INTO chat_room_invites (room_id,user_id,invited_by) VALUES (?,?,?)
         ON CONFLICT(room_id,user_id) DO UPDATE SET
           invited_by=excluded.invited_by, created_at=CURRENT_TIMESTAMP`)
        .bind(roomId, targetId, me.id).run();
      return json({ ok: true, invited_user_id: targetId,
                    duplicate: false, refreshed: !!existingInvite },
                  existingInvite ? 200 : 201);
    }
    if (method === 'DELETE' && seg.length === 3) {
      const targetId = posInt(seg[2]);
      if (!targetId) return fail(400, 'invalid_user', 'Ungültiger Nutzer');
      { const v = await emptyBodyViolation(request); if (v) return v; } // 97/5177
    { const rl = await rateLimit(env, me.id, 'manage_access', 30, 60);
        if (rl) return rl; } // 4146
      const del = await env.DB.prepare('DELETE FROM chat_room_invites WHERE room_id=? AND user_id=?')
        .bind(roomId, targetId).run();
      // Snapshot 64 (KI7, 1867): kein Fake-Erfolg ohne offene
      // Einladung (Phantom/ohnehin keine) - ehrlich 404.
      if (!(del.meta && del.meta.changes))
        return fail(404, 'invite_not_found', 'Keine offene Einladung für diese Person.');
      return json({ ok: true, invite_removed_user_id: targetId });
    }
    return fail(404, 'not_found', 'Route nicht gefunden');
  }

  // ----- Beitrittsanfragen (nur private Räume) -----
  if (action === 'join-request' && seg.length === 2 && (method === 'POST' || method === 'DELETE')) {
    { const v = await emptyBodyViolation(request); if (v) return v; } // 97/5177
    if (method === 'DELETE') {
      { const rl = await rateLimit(env, me.id, 'membership', 30, 60);
        if (rl) return rl; } // 4146
      const del = await env.DB.prepare('DELETE FROM chat_room_join_requests WHERE room_id=? AND user_id=?')
        .bind(roomId, me.id).run();
      // Snapshot 65 (KI8, 1974): kein Fake-Erfolg ohne offene Anfrage.
      if (!(del.meta && del.meta.changes))
        return fail(404, 'join_request_not_found', 'Keine offene Beitrittsanfrage für diesen Raum.');
      return json({ ok: true, join_request_withdrawn: true });
    }
    if (room.visibility !== 'private')
      return fail(409, 'room_public', 'Dieser Raum ist öffentlich – du kannst direkt beitreten.');
    if (membership && await roomBanBlocks(env, room, membership, power, me)) /* 2452 */
      return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
    if (membership) return json({ ok: true, already_member: true, room: roomView(room, me.id, me) });
    if (await isRoomBanned(env, roomId, me.id))
      return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
    if (await blockedEither(env, me.id, room.creator_id))
      return fail(403, 'blocked', 'Blockierung – Anfrage nicht möglich.');
    const rl = await rateLimit(env, me.id, 'join_request', 10, 60);
    if (rl) return rl;
    const r = await env.DB.prepare(
      'INSERT OR IGNORE INTO chat_room_join_requests (room_id,user_id) VALUES (?,?)')
      .bind(roomId, me.id).run();
    return json({ ok: true, join_requested: true,
                  duplicate: !(r.meta && r.meta.changes) },
                r.meta && r.meta.changes ? 201 : 200);
  }
  if (action === 'join-requests') {
    if (!canManageAccess(power))
      return fail(403, 'forbidden', 'Nur Ersteller oder Raum-Moderatoren können Beitrittsanfragen verwalten.');
    if (await roomBanBlocks(env, room, membership, power, me)) /* 2452 */
      return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
    if (method === 'GET' && seg.length === 2) {
      { const rl = await rateLimit(env, me.id, 'join_requests_list', 120, 60);
        if (rl) return rl; } // 153/12365 wie Raum-Einladungen
      // Snapshot 78 (3259): Wie Einladungen – Anfragen inaktiver
      // Personen bleiben sichtbar/ablehnbar statt zu verschwinden.
      const { results } = await env.DB.prepare(
        `SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,u.is_test_bot,jr.created_at AS requested_at
           FROM chat_room_join_requests jr JOIN users u ON u.id=jr.user_id
          WHERE jr.room_id=?
          ORDER BY jr.created_at ASC LIMIT 201`).bind(roomId).all();
      return json({ ok: true, truncated: (results || []).length > 200,
        join_requests: (results || []).slice(0, 200).map(u => ({
        user_id: u.user_id, username: safeUsername(u.username), display_name: botDisplay126(u.display_name, u.username, u.is_test_bot),
        is_test_bot: strictBot104(u.is_test_bot),
        avatar_url: safeAvatarUrl(u.avatar_url, u.username), requested_at: safeTimestamp(u.requested_at),
      })) });
    }
    if (method === 'POST' && seg.length === 4 && ['approve', 'reject'].includes(seg[3])) {
      { const v = await emptyBodyViolation(request); if (v) return v; } // 97/5177
      const targetId = posInt(seg[2]);
      if (!targetId) return fail(400, 'invalid_user', 'Ungültiger Nutzer');
      const reqRow = await env.DB.prepare(
        'SELECT 1 AS x FROM chat_room_join_requests WHERE room_id=? AND user_id=?')
        .bind(roomId, targetId).first();
      if (!reqRow) return fail(404, 'join_request_not_found', 'Keine offene Beitrittsanfrage dieser Person.');
      // 4146: Freigeben holt Personen in den Raum (wie Einladen),
      // Ablehnen ist Verwaltung – beides rate-limitiert.
      { const rl = await rateLimit(env, me.id, 'manage_access', 30, 60);
        if (rl) return rl; }
      if (seg[3] === 'reject') {
        await env.DB.prepare('DELETE FROM chat_room_join_requests WHERE room_id=? AND user_id=?')
          .bind(roomId, targetId).run();
        return json({ ok: true, rejected_user_id: targetId });
      }
      // Snapshot 73 (2756): Gebannter (auch Alt-Mitglied) wird nicht
      // freigegeben - vorher meldete die Alt-Mitgliedschaft Erfolg
      // und loeschte die Anfrage, obwohl der Bann weiter galt.
      if (await isRoomBanned(env, roomId, targetId))
        return fail(409, 'room_banned', 'Diese Person ist in diesem Raum gesperrt.');
      if ((await blockedEither(env, targetId, room.creator_id)) ||
          (await blockedEither(env, targetId, me.id)))
        return fail(403, 'blocked', 'Blockierung – Freigabe nicht möglich.');
      // Snapshot 68 (2254): Freigabe holte auch inzwischen
      // gesperrte/deaktivierte/unverifizierte/minderjährige Konten
      // als Mitglied hinein (Einladung/Beitritt prüfen das über
      // requireAdult bzw. eligibleSql, die Freigabe tat es nicht).
      const eligibleTarget = await env.DB.prepare(
        `SELECT u.id FROM users u WHERE u.id=? AND ${eligibleSql('u')}`)
        .bind(targetId).first();
      if (!eligibleTarget)
        return fail(403, 'user_not_eligible',
          'Diese Person ist gerade nicht aktiv und kann nicht freigegeben werden.');
      const inserted = await tryInsertMember(env, roomId, targetId);
      if (!inserted && !(await myMembership(env, roomId, targetId))) {
        if (await isRoomBanned(env, roomId, targetId))
          return fail(409, 'room_banned', 'Diese Person ist in diesem Raum gesperrt.');
        return fail(409, 'room_full', 'Dieser Raum ist voll.');
      }
      await env.DB.batch([
        env.DB.prepare('DELETE FROM chat_room_join_requests WHERE room_id=? AND user_id=?')
          .bind(roomId, targetId),
        env.DB.prepare('DELETE FROM chat_room_invites WHERE room_id=? AND user_id=?')
          .bind(roomId, targetId),
      ]);
      return json({ ok: true, approved_user_id: targetId });
    }
    return fail(404, 'not_found', 'Route nicht gefunden');
  }


  // ----- Chatraum-Sprachnachrichten: Liste / Senden -----
  // Snapshot 89 (4371/4372/4375/4376): nur Voice (Text bleibt
  // voice_only bei /messages), nur Mitglieder senden, Liste
  // Mitglieder/Mod/Admin, Block/Raum-Bann wie bei Nachrichten.
  if (action === 'voice' && seg.length === 2) {
    if (await roomBanBlocks(env, room, membership, power, me))
      return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
    if (method === 'GET') {
      if (!membership && !power.canModerate)
        return fail(403, 'not_member', 'Nur Teilnehmer sehen die Sprachnachrichten.');
      const rlList = await rateLimit(env, me.id, 'chatroom_voice_list', 120, 60);
      if (rlList) return rlList;
      if (queryConflict153(url, ['after_id', 'before_id', 'limit']))
        return fail(400, 'voice_target_conflict',
          'Widersprüchliche Angaben.');
      const limit = clampLimit(url.searchParams.get('limit'), 50, 100);
      const afterRaw = url.searchParams.get('after_id');
      const beforeRaw = url.searchParams.get('before_id');
      if (afterRaw !== null && beforeRaw !== null)
        return fail(400, 'invalid_cursor', 'after_id und before_id nicht zusammen senden.');
      if (afterRaw !== null && afterRaw !== '0' && !posInt(afterRaw))
        return fail(400, 'invalid_after_id', 'Ungültige after_id.');
      if (beforeRaw !== null && beforeRaw !== '0' && !posInt(beforeRaw))
        return fail(400, 'invalid_before_id', 'Ungültige before_id.');
      const after = afterRaw === null ? null
        : afterRaw === '0' ? 0 : posInt(afterRaw);
      const before = beforeRaw === null ? null
        : beforeRaw === '0' ? 0 : posInt(beforeRaw);
      const base = `
        SELECT v.id,v.room_id,v.sender_id,v.mime,v.byte_size,v.duration_ms,
               v.client_msg_id,v.created_at,
               su.username AS sender_username,
               su.display_name AS sender_display_name,
               su.avatar_url AS sender_avatar_url,su.is_test_bot AS sender_is_test_bot
          FROM chatroom_voice_messages v JOIN users su ON su.id=v.sender_id
         WHERE v.room_id=? AND v.deleted_at IS NULL
           AND ${validVoiceSql('v.')}
           AND (${eligibleSql('su')} OR v.sender_id=? OR ? = 1)
           AND NOT EXISTS (SELECT 1 FROM blocks b
                            WHERE b.blocker_id=? AND b.blocked_id=v.sender_id)
           ${power.canModerate ? '' : 'AND NOT EXISTS (SELECT 1 FROM blocks b WHERE b.blocker_id=v.sender_id AND b.blocked_id=?)'}`;
      const baseBinds = power.canModerate
        ? [roomId, me.id, power.isGlobalMod ? 1 : 0, me.id]
        : [roomId, me.id, 0, me.id, me.id];
      let rows;
      if (after !== null) {
        const { results } = await env.DB.prepare(
          base + ' AND v.id>? ORDER BY v.id ASC LIMIT ?')
          .bind(...baseBinds, after, limit + 1).all();
        rows = results || [];
      } else {
        const { results } = await env.DB.prepare(
          base + (before !== null ? ' AND v.id<?' : '') +
          ' ORDER BY v.id DESC LIMIT ?')
          .bind(...baseBinds, ...(before !== null ? [before] : []),
                limit + 1).all();
        rows = (results || []).reverse();
      }
      const hasMore = rows.length > limit;
      if (hasMore) rows = after !== null ? rows.slice(0, limit)
        : rows.slice(rows.length - limit);
      const voiceMessages = rows.map(r => roomVoiceView(r, me.id));
      let nextAfterId = voiceMessages.length
        ? voiceMessages[voiceMessages.length - 1].id : (after || 0);
      if (!voiceMessages.length && after) {
        const newest = await env.DB.prepare(
          'SELECT MAX(id) AS max_id FROM chatroom_voice_messages WHERE room_id=?')
          .bind(roomId).first().catch(() => null);
        const maxId = newest && newest.max_id ? Number(newest.max_id) : 0;
        if (after > maxId) nextAfterId = maxId;
      }
      return json({ ok: true, voice_messages: voiceMessages,
        messages: voiceMessages, has_more: hasMore,
        next_before_id: voiceMessages.length ? voiceMessages[0].id : null,
        next_after_id: nextAfterId });
    }
    if (method === 'POST') {
      { const rlA = await rateLimit(env, me.id, 'chatroom_voice_attempt', 60, 60);
        if (rlA) return rlA; } // 97/5178
      // 95/4971: Haupt-Admin (MrFlammenfurz, Modus AN) sendet
      // auch aus der Moderations-Ansicht ohne Mitgliedschaft
      // (Chat 'Allgemein': Aufnehmen war grau/blockiert). Modus
      // AUS oder normaler Moderator: Mitgliedschaft bleibt Pflicht.
      const mainAdminSend = isMainAdminModeOn(me);
      if (!membership && !mainAdminSend)
        return fail(403, 'not_member', 'Nur Teilnehmer können Sprachnachrichten senden.');
      const { body, error } = await readBody(request, 1450000);
      // 96/5071: Klartext-Body ist ein Text-Versuch, ehrlich
      // voice_only statt 415.
      if (error) return error.status === 415 ? voiceOnlyErr() : error;
      const violation = voiceOnlyViolation(body, { targets: ['room_id'], roomId });
      if (violation) return violation;
      // Snapshot 90 (4476): Block mit dem Raum-Ersteller beendet
      // auch das Senden (Alt-Mitgliedschaft oeffnet nichts mehr).
      // Haupt-Admin-Modus ist davon ausgenommen (Moderation).
      if (!power.isCreator && !power.isGlobalMod && !mainAdminSend &&
          await blockedEither(env, me.id, room.creator_id))
        return fail(403, 'blocked', 'In diesem Raum kannst du keine Sprachnachricht senden.');
      const fields = voiceFields(body);
      const v = validateVoiceAudio(fields);
      if (v.error) return v.error;
      let clientMsgId = null;
      const rawClient = fields.client_msg_id;
      if (rawClient !== undefined) {
        if (typeof rawClient !== 'string' ||
            !/^[A-Za-z0-9._:-]{1,64}$/.test(rawClient))
          return fail(400, 'invalid_client_msg_id', 'Ungültige client_msg_id.');
        clientMsgId = rawClient;
      }
      const audioHash = await sha256(v.audio.data_base64);
      const duplicateResponse = async () => {
        if (!clientMsgId) return null;
        const dup = await env.DB.prepare(
          `SELECT v.id,v.room_id,v.sender_id,v.mime,v.byte_size,
                  v.duration_ms,v.client_msg_id,v.created_at,v.audio_hash,
                  v.deleted_at,su.username AS sender_username,
                  su.display_name AS sender_display_name,
                  su.avatar_url AS sender_avatar_url,su.is_test_bot AS sender_is_test_bot
             FROM chatroom_voice_messages v
             JOIN users su ON su.id=v.sender_id
            WHERE v.room_id=? AND v.sender_id=? AND v.client_msg_id=?`)
          .bind(roomId, me.id, clientMsgId).first();
        if (!dup) return null;
        if (dup.audio_hash !== audioHash || dup.mime !== v.audio.mime ||
            dup.duration_ms !== v.audio.duration_ms)
          return fail(409, 'client_msg_conflict',
            'Schon mit anderem Inhalt gesendet. Bitte neu aufnehmen.');
        const view = dup.deleted_at ? null : roomVoiceView(dup, me.id);
        return json({ ok: true, id: dup.id, duplicate: true,
          deleted: !!dup.deleted_at, voice_message: view, message: view });
      };
      const dupRes = await duplicateResponse();
      if (dupRes) return dupRes;
      const rl = (await rateLimit(env, me.id, 'chatroom_voice', 10, 60)) ||
                 (await rateLimit(env, me.id, 'chatroom_voice_day', 200, 86400));
      if (rl) return rl;
      // Insert nur mit noch bestehender Mitgliedschaft und ohne
      // Raum-Bann (Kick-/Bann-Race-sicher; Ersteller/globale
      // Moderation wie bei roomBanBlocks ausgenommen).
      // 95/4971: Haupt-Admin-Modus ersetzt die Mitgliedschaft
      // atomar im Insert (kein Race, kein Zwangs-Beitritt).
      // 97/5179: Bann-Ausnahme nur Ersteller/Haupt-Admin AN,
      // Block-mit-Ersteller-Ausnahme bleibt Moderation.
      const banExempt = (power.isCreator || mainAdminSend) ? 1 : 0;
      const blockExempt = (power.isCreator || power.isGlobalMod ||
        mainAdminSend) ? 1 : 0;
      const inserted = await env.DB.prepare(
        `INSERT OR IGNORE INTO chatroom_voice_messages
           (room_id,sender_id,mime,data_base64,byte_size,duration_ms,
            client_msg_id,audio_hash,created_at)
         SELECT ?,?,?,?,?,?,?,?,strftime('%Y-%m-%d %H:%M:%f','now')
          WHERE (? = 1 OR EXISTS (SELECT 1 FROM chat_room_members
                         WHERE room_id=? AND user_id=?
                           AND role IN ('creator','moderator','member')))
            AND (? = 1 OR NOT EXISTS (SELECT 1 FROM chat_room_bans
                                       WHERE room_id=? AND user_id=?))
            AND (? = 1 OR NOT EXISTS (SELECT 1 FROM blocks bk
                                       WHERE (bk.blocker_id=? AND bk.blocked_id=?)
                                          OR (bk.blocker_id=? AND bk.blocked_id=?)))`)
        .bind(roomId, me.id, v.audio.mime, v.audio.data_base64,
              v.audio.byte_size, v.audio.duration_ms, clientMsgId,
              audioHash, mainAdminSend ? 1 : 0, roomId, me.id,
              banExempt, roomId, me.id,
              blockExempt, me.id, room.creator_id, room.creator_id, me.id).run();
      if (!(inserted.meta && inserted.meta.changes)) {
        const dup2 = await duplicateResponse();
        if (dup2) return dup2;
        if (!banExempt && await isRoomBanned(env, roomId, me.id))
          return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
        if (!blockExempt && await blockedEither(env, me.id, room.creator_id))
          return fail(403, 'blocked', 'In diesem Raum kannst du keine Sprachnachricht senden.');
        return fail(403, 'not_member', 'Nur Teilnehmer können Sprachnachrichten senden.');
      }
      await env.DB.prepare(
        "UPDATE chat_rooms SET last_message_at=strftime('%Y-%m-%d %H:%M:%f','now'),updated_at=CURRENT_TIMESTAMP WHERE id=?") /* 130/8407 */
        .bind(roomId).run();
      const saved = await env.DB.prepare(
        `SELECT v.id,v.room_id,v.sender_id,v.mime,v.byte_size,
                v.duration_ms,v.client_msg_id,v.created_at,
                su.username AS sender_username,
                su.display_name AS sender_display_name,
                su.avatar_url AS sender_avatar_url,su.is_test_bot AS sender_is_test_bot
           FROM chatroom_voice_messages v
           JOIN users su ON su.id=v.sender_id WHERE v.id=?`)
        .bind(inserted.meta.last_row_id).first();
      const view = roomVoiceView(saved, me.id);
      return json({ ok: true, id: saved.id, duplicate: false,
        voice_message: view, message: view }, 201);
    }
    return fail(404, 'not_found', 'Route nicht gefunden');
  }

  // ----- Teilnehmerliste -----
  if (method === 'GET' && action === 'members' && seg.length === 2) {
    { const rl = await rateLimit(env, me.id, 'room_members', 120, 60);
      if (rl) return rl; } // 97/5178
    if (await roomBanBlocks(env, room, membership, power, me))
      return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
    if (!membership && !power.canModerate)
      return fail(403, 'not_member', 'Nur Teilnehmer sehen die Teilnehmerliste.');
    const limit = clampLimit(url.searchParams.get('limit'), 100, 200);
    const offset = clampOffset(url.searchParams.get('offset'));
    const { results } = await env.DB.prepare(
      `SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,u.is_test_bot,m.role,m.joined_at,
              EXISTS(SELECT 1 FROM blocks b WHERE b.blocker_id=? AND b.blocked_id=u.id) AS blocked_by_me
         FROM chat_room_members m JOIN users u ON u.id=m.user_id
        WHERE m.room_id=? AND m.role IN ('creator','moderator','member')
          AND (${eligibleSql('u')} OR u.id=? OR ?=1)
        ORDER BY CASE m.role WHEN 'creator' THEN 0 WHEN 'moderator' THEN 1 ELSE 2 END,
                 m.joined_at ASC, u.id ASC
        LIMIT ? OFFSET ?`).bind(me.id, roomId, me.id,
          power.isGlobalMod ? 1 : 0, limit + 1, offset).all(); /* 2454 */
    const membersTruncated = (results || []).length > limit; // 2757
    const members = (results || []).slice(0, limit).map(m => ({
      id: m.user_id, user_id: m.user_id, username: safeUsername(m.username), display_name: botDisplay126(m.display_name, m.username, m.is_test_bot),
      avatar_url: safeAvatarUrl(m.avatar_url, m.username), is_test_bot: strictBot104(m.is_test_bot),
      // Snapshot 79 (3354): Alt-Rollen ('owner'/'admin') nicht roh
      // ausliefern – nur Whitelist, sonst member.
      role: ['creator', 'moderator', 'member'].includes(m.role) ? m.role : 'member',
      joined_at: safeTimestamp(m.joined_at),
      is_me: m.user_id === me.id, blocked_by_me: !!m.blocked_by_me,
    }));
    return json({ ok: true, members, member_count: room.member_count,
      limit, offset,
      next_offset: membersTruncated ? offset + limit : null,
      has_more: membersTruncated, truncated: membersTruncated });
  }

  // ----- Nachrichten: Polling / Senden / Löschen / Lesestand -----
  if (action === 'messages' || action === 'text') { // 126 TEXT
    if (method === 'GET' && seg.length === 2) {
      { const rl = await rateLimit(env, me.id, 'room_messages', 180, 60);
        if (rl) return rl; } // 97/5178 Polling 3s bleibt frei
      if (queryConflict153(url, ['after_id', 'before_id', 'limit']))
        return fail(400, 'text_target_conflict',
          'Widersprüchliche Angaben.'); // 153/12361
      if (await roomBanBlocks(env, room, membership, power, me))
        return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
      if (!membership && !power.canModerate)
        return fail(403, 'not_member', 'Nur Teilnehmer sehen die Nachrichten.');
      const limit = clampLimit(url.searchParams.get('limit'), 50, 100);
      const afterId = url.searchParams.get('after_id') === null ? null : posInt(url.searchParams.get('after_id'));
      const beforeId = url.searchParams.get('before_id') === null ? null : posInt(url.searchParams.get('before_id'));
      if (url.searchParams.get('after_id') !== null && afterId === null && url.searchParams.get('after_id') !== '0')
        return fail(400, 'invalid_after_id', 'Ungültige after_id.');
      // Snapshot 52: kaputte before_id nicht still ignorieren
      // (lieferte sonst das neueste Fenster statt Historie).
      if (url.searchParams.get('before_id') !== null && beforeId === null && url.searchParams.get('before_id') !== '0')
        return fail(400, 'invalid_before_id', 'Ungültige before_id.');
      // Snapshot 68 (2252): after+before zusammen ist widersprüchlich
      // (before wurde still ignoriert), before_id=0 heisst ehrlich
      // „nichts davor“ statt neuestes Fenster.
      if (url.searchParams.get('after_id') !== null &&
          url.searchParams.get('before_id') !== null)
        return fail(400, 'invalid_cursor', 'after_id und before_id nicht zusammen senden.');
      // after_id=0 = von Anfang an (Polling-Start ohne Historie-Fenster).
      const after = url.searchParams.get('after_id') === '0' ? 0 : afterId;
      const before = url.searchParams.get('before_id') === '0' ? 0 : beforeId;
      const base = `
        SELECT msg.id,msg.sender_id,msg.body,msg.client_msg_id,msg.deleted_at,msg.created_at,
               su.username AS sender_username,su.display_name AS sender_display_name,
               su.avatar_url AS sender_avatar_url,su.is_test_bot AS sender_is_test_bot,
               im.mime AS image_mime,im.width AS image_width,
               im.height AS image_height,im.byte_size AS image_byte_size
          FROM chat_room_messages msg JOIN users su ON su.id=msg.sender_id
          LEFT JOIN chat_room_message_images im ON im.message_id=msg.id
         WHERE msg.room_id=?
           AND (${eligibleSql('su')} OR msg.sender_id=? OR ?=1)
           AND NOT EXISTS (SELECT 1 FROM blocks b WHERE b.blocker_id=? AND b.blocked_id=msg.sender_id)
           ${power.canModerate ? '' : 'AND NOT EXISTS (SELECT 1 FROM blocks b WHERE b.blocker_id=msg.sender_id AND b.blocked_id=?)'}`;
      const baseBinds = power.canModerate
        ? [roomId, me.id, power.isGlobalMod ? 1 : 0, me.id]
        : [roomId, me.id, 0, me.id, me.id]; /* 2454 */
      let rows;
      if (after !== null) {
        // Polling: alles Neue nach after_id, aufsteigend.
        const { results } = await env.DB.prepare(base + ' AND msg.id>? ORDER BY msg.id ASC LIMIT ?')
          .bind(...baseBinds, after, limit + 1).all();
        rows = results || [];
      } else {
        // Start/Historie: neuestes Fenster (ggf. vor before_id), dann umdrehen.
        const { results } = await env.DB.prepare(
          base + (before !== null ? ' AND msg.id<?' : '') + ' ORDER BY msg.id DESC LIMIT ?')
          .bind(...baseBinds, ...(before !== null ? [before] : []), limit + 1).all();
        rows = (results || []).reverse();
      }
      const hasMore = rows.length > limit;
      if (hasMore) rows = after !== null ? rows.slice(0, limit) : rows.slice(rows.length - limit);
      const messages = rows.map(m => ({
        id: m.id, sender_id: m.sender_id, avatar_url: safeAvatarUrl(m.sender_avatar_url, m.sender_username),
        is_test_bot: strictBot104(m.sender_is_test_bot),
        sender: {
          id: m.sender_id, username: safeUsername(m.sender_username),
          display_name: botDisplay126(m.sender_display_name, m.sender_username, m.sender_is_test_bot), avatar_url: safeAvatarUrl(m.sender_avatar_url, m.sender_username),
          is_test_bot: strictBot104(m.sender_is_test_bot),
        },
        mine: m.sender_id === me.id,
        // Bild ohne Bildunterschrift wird als body=' ' gespeichert
        // (CHECK der Bestandstabelle verlangt Länge>=1); hier ehrlich
        // als leerer Text ausgeliefert.
        // Snapshot 50: Alt-Nachrichten mit verbotenem Text verstecken
        // (warn/permanent), ohne Verwarnung beim Lesen.
        body: (m.deleted_at || ['warn', 'permanent'].includes(classifyText(m.body || '', 'chat').action))
          ? null : (String(m.body || '').trim() ? redactCoordinatesText(m.body) : ''), // 90: Koordinaten nie
        moderated: !m.deleted_at &&
          ['warn', 'permanent'].includes(classifyText(m.body || '', 'chat').action),
        image: (!m.deleted_at && m.image_mime &&
          !['warn', 'permanent'].includes(classifyText(m.body || '', 'chat').action)) ? {
          mime: m.image_mime, width: m.image_width, height: m.image_height,
          byte_size: m.image_byte_size,
          url: `/api/chat-rooms/${roomId}/messages/${m.id}/image`,
        } : null,
        deleted: !!m.deleted_at,
        client_msg_id: m.sender_id === me.id ? m.client_msg_id : undefined,
        created_at: safeTimestamp(m.created_at),
      }));
      // Snapshot 75 (2953): after_id hinter der neuesten Nachricht
      // (Altstand/kaputter Client) klemmt auf deren ID, statt den
      // Polling-Cursor fuer immer hinter die Zukunft zu setzen.
      // Blockierte/leere Seiten innerhalb des Bestands bleiben
      // dagegen ehrlich stehen (nach Entblocken wieder sichtbar).
      let nextAfterId = messages.length
        ? messages[messages.length - 1].id : (after || 0);
      if (!messages.length && after) {
        const newest = await env.DB.prepare(
          'SELECT MAX(id) AS max_id FROM chat_room_messages WHERE room_id=?')
          .bind(roomId).first().catch(() => null);
        const maxId = newest && newest.max_id ? Number(newest.max_id) : 0;
        if (after > maxId) nextAfterId = maxId;
      }
      return json({
        ok: true, messages, has_more: hasMore,
        next_before_id: messages.length ? messages[0].id : null,
        next_after_id: nextAfterId,
      });
    }
    if (method === 'POST' && seg.length === 2) {
      { const rlA = await rateLimit(env, me.id, 'text_attempt', 60, 60);
        if (rlA) return rlA; } // 153/12362 wie Einzel/Match/Voice
      // 126 TEXT: Raum-/Gruppen-Text echt wie WhatsApp.
      // Gate wie Voice: Mitglied (Haupt-Admin Modus AN auch
      // ohne Mitgliedschaft), kein Raum-Bann, kein Block mit
      // Ersteller. Limit 500 (Bestand-CHECK), Moderation echt.
      if (await roomBanBlocks(env, room, membership, power, me))
        return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
      const mainAdminSend = isMainAdminModeOn(me);
      if (!membership && !mainAdminSend)
        return fail(403, 'not_member',
          'Nur Teilnehmer können Nachrichten senden.');
      const { body, error } = await readBody(request);
      if (error) return error;
      const ov = textOptionViolation(body,
        ['body', 'text', 'message', 'client_msg_id', 'room_id']);
      if (ov) return ov;
      if (body.room_id !== undefined && body.room_id !== null &&
          posInt(body.room_id) !== roomId)
        return fail(400, 'text_target_conflict',
          'Raum-Angabe passt nicht zum Raum.');
      const tb = textBodyOf(body, ROOM_TEXT_MAX);
      if (tb.error) return tb.error;
      const ci = textClientId(body);
      if (ci.error) return ci.error;
      const dupView = async () => {
        if (!ci.id) return null;
        const dup = await env.DB.prepare(
          `SELECT msg.id,msg.room_id,msg.sender_id,msg.body,
                  msg.client_msg_id,msg.deleted_at,msg.created_at,
                  su.username AS sender_username,
                  su.display_name AS sender_display_name,
                  su.avatar_url AS sender_avatar_url,
                  su.is_test_bot AS sender_is_test_bot
             FROM chat_room_messages msg
             JOIN users su ON su.id=msg.sender_id
            WHERE msg.room_id=? AND msg.sender_id=?
              AND msg.client_msg_id=?`)
          .bind(roomId, me.id, ci.id).first().catch(() => null);
        if (!dup) return null;
        if (!dup.deleted_at && dup.body !== tb.text)
          return fail(409, 'client_msg_conflict',
            'Diese Nachricht wurde mit anderem Inhalt schon gesendet.');
        const view = dup.deleted_at ? null
          : textView(dup, me.id, { room_id: roomId });
        return json({ ok: true, id: dup.id, duplicate: true,
          deleted: !!dup.deleted_at, text_message: view,
          message: view });
      };
      const dupRes = await dupView();
      if (dupRes) return dupRes;
      const mod = await moderationBlock(env, me, tb.raw, 'chat');
      if (mod) return mod;
      const rl = await textRate(env, me);
      if (rl) return rl;
      const banExempt = (power.isCreator || mainAdminSend) ? 1 : 0;
      const blockExempt = (power.isCreator || power.isGlobalMod ||
        mainAdminSend) ? 1 : 0;
      const inserted = await env.DB.prepare(
        `INSERT OR IGNORE INTO chat_room_messages
           (room_id,sender_id,body,client_msg_id,created_at)
         SELECT ?,?,?,?,strftime('%Y-%m-%d %H:%M:%f','now')
          WHERE (? = 1 OR EXISTS (SELECT 1 FROM chat_room_members
                         WHERE room_id=? AND user_id=?
                           AND role IN ('creator','moderator','member')))
            AND (? = 1 OR NOT EXISTS (SELECT 1 FROM chat_room_bans
                                       WHERE room_id=? AND user_id=?))
            AND (? = 1 OR NOT EXISTS (SELECT 1 FROM blocks bk
                                       WHERE (bk.blocker_id=? AND bk.blocked_id=?)
                                          OR (bk.blocker_id=? AND bk.blocked_id=?)))`)
        .bind(roomId, me.id, tb.text, ci.id,
          mainAdminSend ? 1 : 0, roomId, me.id,
          banExempt, roomId, me.id,
          blockExempt, me.id, room.creator_id,
          room.creator_id, me.id).run();
      if (!(inserted.meta && inserted.meta.changes)) {
        const dup2 = await dupView();
        if (dup2) return dup2;
        if (!banExempt && await isRoomBanned(env, roomId, me.id))
          return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
        if (!blockExempt &&
            await blockedEither(env, me.id, room.creator_id))
          return fail(403, 'blocked',
            'In diesem Raum kannst du keine Nachricht senden.');
        return fail(403, 'not_member',
          'Nur Teilnehmer können Nachrichten senden.');
      }
      await env.DB.prepare(
        "UPDATE chat_rooms SET last_message_at=strftime('%Y-%m-%d %H:%M:%f','now'),updated_at=CURRENT_TIMESTAMP WHERE id=?") /* 130/8407 */
        .bind(roomId).run();
      const saved = await env.DB.prepare(
        `SELECT msg.id,msg.room_id,msg.sender_id,msg.body,
                msg.client_msg_id,msg.deleted_at,msg.created_at,
                su.username AS sender_username,
                su.display_name AS sender_display_name,
                su.avatar_url AS sender_avatar_url,
                su.is_test_bot AS sender_is_test_bot
           FROM chat_room_messages msg
           JOIN users su ON su.id=msg.sender_id WHERE msg.id=?`)
        .bind(inserted.meta.last_row_id).first();
      if (!saved) return fail(503, 'text_unavailable',
        'Textnachrichten sind gerade nicht verfügbar. Bitte erneut versuchen.',
        { reason: 'database_unavailable', retryable: true,
          retry_after_seconds: 30 });
      const view = textView(saved, me.id, { room_id: roomId });
      return json({ ok: true, id: saved.id, duplicate: false,
        text_message: view, message: view }, 201);
    }
    if (method === 'GET' && seg.length === 4 && seg[3] === 'image') {
      if (await roomBanBlocks(env, room, membership, power, me))
        return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
      if (!membership && !power.canModerate)
        return fail(403, 'not_member', 'Nur Teilnehmer sehen die Nachrichten.');
      // 153/12366: Bild-Download 180/min wie Voice-Audio
      // (bis 256 KB je Abruf war unbegrenzt Bandbreite).
      { const rl = await rateLimit(env, me.id, 'room_image', 180, 60);
        if (rl) return rl; }
      const messageId = posInt(seg[2]);
      if (!messageId) return fail(404, 'message_not_found', 'Nachricht nicht gefunden');
      const row = await env.DB.prepare(
        `SELECT im.mime,im.data_base64,im.width,im.height,im.byte_size,msg.body AS caption
           FROM chat_room_messages msg
           JOIN chat_room_message_images im ON im.message_id=msg.id
           JOIN users su ON su.id=msg.sender_id
          WHERE msg.id=? AND msg.room_id=? AND msg.deleted_at IS NULL
            AND (${eligibleSql('su')} OR msg.sender_id=? OR ?=1)
            AND NOT EXISTS (SELECT 1 FROM blocks b
                             WHERE b.blocker_id=? AND b.blocked_id=msg.sender_id)
            ${power.canModerate ? '' : 'AND NOT EXISTS (SELECT 1 FROM blocks b WHERE b.blocker_id=msg.sender_id AND b.blocked_id=?)'}`)
        .bind(messageId, roomId, me.id, power.isGlobalMod ? 1 : 0, me.id,
              ...(power.canModerate ? [] : [me.id])).first(); /* 2454 */
      // Snapshot 52: Alt-Nachricht mit verbotener Bildunterschrift
      // liefert auch per Direktlink kein Bild mehr (Liste versteckte
      // es schon, der Bild-Endpunkt pruefte den Text nicht).
      if (!row || ['warn', 'permanent'].includes(classifyText(row.caption || '', 'chat').action))
        return fail(404, 'image_not_found', 'Bild nicht gefunden');
      // Snapshot 69 (2356): Alt-Bilder beim Ausliefern erneut
      // prüfen – ein vor den Metadaten-Regeln gespeichertes Bild
      // mit EXIF/GPS (oder falschem MIME/Maßen) geht nie raus.
      const recheck = validateImage({ mime: row.mime,
        data_base64: row.data_base64, width: row.width, height: row.height });
      if (recheck.error || recheck.image.byte_size !== row.byte_size)
        return fail(404, 'image_not_found', 'Bild nicht gefunden');
      /*153/12336: vorher private,no-store ohne ETag - jeder
        Chat-Render und die Lightbox luden bis 256KB neu.
        Jetzt private,no-cache + ETag: Browser muss jedes Mal
        revalidieren (Berechtigung/Block/Loeschung/EXIF oben
        laufen VOR dem 304), spart aber die Bytes. '*' nie 304.*/
      const imgEtag153 = '"' + (await sha256(row.data_base64)).slice(0, 32) + '"';
      const imgInm153 = (request.headers.get('if-none-match') || '')
        .split(',').map(x => { const t = x.trim().replace(/^W\//i, '');
          return /^"[0-9a-f]{32}"$/i.test(t) ? t.toLowerCase()
            : (/^[0-9a-f]{32}$/i.test(t) ? '"' + t.toLowerCase() + '"' : t); });
      const imgHeaders153 = {
        'etag': imgEtag153,
        'cache-control': 'private, no-cache',
        'x-content-type-options': 'nosniff',
        'content-security-policy': "default-src 'none'; sandbox",
        'content-disposition': 'inline',
        'referrer-policy': 'no-referrer',
      };
      if (imgInm153.includes(imgEtag153))
        return new Response(null, { status: 304, headers: imgHeaders153 });
      let bin;
      try { bin = atob(row.data_base64); } catch (e) {
        return fail(410, 'image_corrupt', 'Dieses Bild ist beschädigt und kann nicht angezeigt werden.'); // 107/6178
      }
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new Response(bytes, {
        status: 200,
        headers: { ...imgHeaders153,
          'content-type': row.mime,
          'content-length': String(bytes.length),
        },
      });
    }
    if (method === 'DELETE' && seg.length === 3) {
      { const v = await emptyBodyViolation(request); if (v) return v; }
      if (await roomBanBlocks(env, room, membership, power, me)) /* 2452 */
        return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
      const messageId = posInt(seg[2]);
      if (!messageId) return fail(404, 'message_not_found', 'Nachricht nicht gefunden');
      const msg = await env.DB.prepare(
        `SELECT msg.id,msg.sender_id,msg.deleted_at,su.username AS sender_username,
                su.is_admin AS sender_is_admin,su.role AS sender_role,
                su.is_main_admin AS sender_is_main_admin,
                (SELECT m.role FROM chat_room_members m
                  WHERE m.room_id=msg.room_id AND m.user_id=msg.sender_id) AS sender_room_role
           FROM chat_room_messages msg JOIN users su ON su.id=msg.sender_id
          WHERE msg.id=? AND msg.room_id=?`)
        .bind(messageId, roomId).first();
      if (!msg) return fail(404, 'message_not_found', 'Nachricht nicht gefunden');
      if (msg.sender_id !== me.id && !power.canModerate)
        return fail(403, 'forbidden', 'Diese Nachricht darfst du nicht löschen.');
      // Snapshot 68 (2255): Hierarchie wie Entfernen/Sperren – Raum-/
      // globale Moderatoren löschen keine Nachrichten von Ersteller,
      // Raum-Moderatoren oder globaler Moderation/Admins; das bleibt
      // Ersteller/Admin (eigene Nachrichten immer).
      if (msg.sender_id !== me.id && !power.isCreator && !power.isAdmin &&
          (msg.sender_id === room.creator_id ||
           msg.sender_room_role === 'moderator' || msg.sender_room_role === 'creator' ||
           roleRank(effectiveRole({ username: msg.sender_username,
             is_admin: msg.sender_is_admin, role: msg.sender_role,
             is_main_admin: msg.sender_is_main_admin })) >= roleRank('moderator')))
        return fail(403, 'forbidden', 'Diese Nachricht kann nur der Ersteller oder ein Admin löschen.');
      // Snapshot 75 (2958): Zweites Loeschen ehrlich melden.
      const alreadyDeleted = !!msg.deleted_at;
      if (!alreadyDeleted) {
        // 4146: Löschen rate-limitiert (schon gelöscht = frei).
        const rl = await rateLimit(env, me.id, 'delete_message', 30, 60);
        if (rl) return rl;
        // Soft-Delete: Polling-Clients sehen deleted:true und entfernen sie;
        // Meldungen behalten ihren Nachrichten-Bezug.
        await env.DB.batch([
          env.DB.prepare(
            "UPDATE chat_room_messages SET body='',deleted_at=CURRENT_TIMESTAMP,deleted_by=? WHERE id=? AND deleted_at IS NULL")
            .bind(me.id, messageId),
          // Bilddaten beim Löschen wirklich entfernen.
          env.DB.prepare('DELETE FROM chat_room_message_images WHERE message_id=?').bind(messageId),
        ]);
      }
      return json({ ok: true, deleted_message_id: messageId,
                    already_deleted: alreadyDeleted });
    }
    return fail(404, 'not_found', 'Route nicht gefunden');
  }
  if (method === 'POST' && action === 'read' && seg.length === 2) {
    if (await roomBanBlocks(env, room, membership, power, me))
      return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
    if (!membership) return fail(403, 'not_member', 'Nur Teilnehmer können den Lesestand setzen.');
    const { body, error } = await readBody(request);
    if (error) return error;
    if (unknownOption(body, ['last_read_message_id']))
      return optionUnsupported();
    { const rl = await rateLimit(env, me.id, 'room_read', 120, 60);
      if (rl) return rl; } // 97/5178
    const lastRead = typeof body.last_read_message_id === 'number' ? body.last_read_message_id : NaN;
    if (!Number.isSafeInteger(lastRead) || lastRead < 0)
      return fail(400, 'invalid_last_read', 'Ungültige last_read_message_id.');
    // Nur vorwärts, nie über die neueste Nachricht des Raums hinaus.
    // 123/7784: Raum gelesen = auch Voice gelesen (Unread zaehlt
    // nur gueltige Voice) - sonst blieb die Badge nach dem
    // Oeffnen stehen, nur WhatsApp-Read loeschte sie.
    await env.DB.prepare(
      `UPDATE chat_room_members
          SET last_read_message_id=MIN(MAX(last_read_message_id,?),
              COALESCE((SELECT MAX(id) FROM chat_room_messages WHERE room_id=?),0)),
              last_read_voice_id=MAX(COALESCE(last_read_voice_id,0),
              COALESCE((SELECT MAX(id) FROM chatroom_voice_messages WHERE room_id=?),0))
        WHERE room_id=? AND user_id=?`).bind(lastRead, roomId, roomId, roomId, me.id).run();
    const updated = await myMembership(env, roomId, me.id);
    return json({ ok: true, last_read_message_id: updated ? updated.last_read_message_id : lastRead,
      last_read_voice_id: updated ? (updated.last_read_voice_id || 0) : 0,
      unread_count: 0 });
  }

  // ----- Raumgesperrte auflisten (für Entsperren in der UI) -----
  // Gleicher Personenkreis wie unban: Ersteller, Raum-Moderator,
  // globaler Moderator/Admin. banned_by wird bewusst nicht ausgeliefert
  // (Admins bleiben unkenntlich), der Sperrgrund schon (Entscheidungshilfe).
  if (method === 'GET' && action === 'bans' && seg.length === 2) {
    { const rl = await rateLimit(env, me.id, 'room_bans', 120, 60);
      if (rl) return rl; } // 97/5178
    if (await roomBanBlocks(env, room, membership, power, me)) /* 2452 */
      return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
    if (!power.canModerate)
      return fail(403, 'forbidden', 'Nur Ersteller, Moderatoren oder Admins können gesperrte Personen sehen.');
    const limit = clampLimit(url.searchParams.get('limit'), 100, 200);
    const offset = clampOffset(url.searchParams.get('offset'));
    // Snapshot 54 (857): Bannliste vollständig – auch inzwischen
    // global gesperrte/deaktivierte Konten bleiben sichtbar und
    // entsperrbar, sonst wäre die Sperre über die UI unaufhebbar.
    const { results } = await env.DB.prepare(
      `SELECT u.id AS user_id,u.username,u.display_name,u.avatar_url,u.is_test_bot,
              bn.reason,bn.created_at AS banned_at
         FROM chat_room_bans bn JOIN users u ON u.id=bn.user_id
        WHERE bn.room_id=?
        ORDER BY bn.created_at DESC, u.id ASC
        LIMIT ? OFFSET ?`).bind(roomId, limit + 1, offset).all();
    return json({ ok: true, has_more: (results || []).length > limit,
      truncated: (results || []).length > limit, limit, offset,
      next_offset: (results || []).length > limit ? offset + limit : null,
      bans: (results || []).slice(0, limit).map(b => ({
      user_id: b.user_id, username: safeUsername(b.username), display_name: botDisplay126(b.display_name, b.username, b.is_test_bot),
      avatar_url: safeAvatarUrl(b.avatar_url, b.username), is_test_bot: strictBot104(b.is_test_bot),
      // Snapshot 58: Alt-Sperrgrund mit verbotenem Text verstecken.
      reason: (b.reason && ['warn', 'permanent'].includes(classifyText(b.reason, 'chat').action)) ? null : (b.reason ? redactCoordinatesText(b.reason) : null), // 4147
      banned_at: safeTimestamp(b.banned_at),
    })) });
  }

  // ----- Moderation: entfernen / sperren / entsperren -----
  if (method === 'POST' && action === 'members' && seg.length === 4 &&
      ['remove', 'ban', 'unban'].includes(seg[3])) {
    const targetId = posInt(seg[2]);
    if (!targetId) return fail(400, 'invalid_user', 'Ungültiger Nutzer');
    if (!power.canModerate)
      return fail(403, 'forbidden', 'Nur Ersteller oder Moderatoren können Teilnehmer entfernen oder sperren.');
    if (await roomBanBlocks(env, room, membership, power, me)) /* 2452 */
      return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
    const verb = seg[3];
    // Snapshot 74 (2851): Entbannen ist keine Strafaktion - Alt-
    // Banns von Ersteller/Raum-Mod/sich selbst (Bannliste zeigt
    // sie) muessen aufhebbar sein, sonst sind sie fuer immer fest.
    if (verb !== 'unban' && targetId === me.id)
      return fail(400, 'invalid_user', 'Du kannst dich nicht selbst entfernen oder sperren.');
    if (verb !== 'unban' && targetId === room.creator_id)
      return fail(403, 'forbidden', 'Der Ersteller kann nicht entfernt oder gesperrt werden.');
    const rl = await rateLimit(env, me.id, 'moderate', 30, 60);
    if (rl) return rl;
    const { body, error } = await readBody(request);
    if (error) return error;
    // 97/5177: ban:'true'/Zusatzoptionen/Grund ohne Bann ehrlich.
    if (unknownOption(body, ['ban', 'reason'])) return optionUnsupported();
    if (body.ban !== undefined && body.ban !== null &&
        typeof body.ban !== 'boolean')
      return fail(400, 'invalid_ban', 'Ungültige Bann-Angabe.');
    if (verb === 'ban' && body.ban === false)
      return fail(400, 'invalid_ban', 'Widersprüchliche Bann-Angabe.');
    if (verb === 'unban' && (body.ban === true ||
        (body.reason !== undefined && body.reason !== null && body.reason !== '')))
      return optionUnsupported();
    const targetMember = await myMembership(env, roomId, targetId);
    // Moderatoren (Raum/global) fassen keine Raum-Moderatoren an;
    // das dürfen nur Ersteller/Admin. Entbannen ausgenommen (2851).
    // Snapshot 78 (3256): Auch die Creator-Rolle (Altbestand/
    // zweiter Creator-Eintrag) ist so geschützt – vorher konnte
    // ein Raum-Mod sie entfernen/sperren, obwohl Nachrichten-
    // Löschen und Mod-Ernennen sie schon schützten.
    if (verb !== 'unban' && targetMember &&
        (targetMember.role === 'moderator' || targetMember.role === 'creator') &&
        !power.canManageMods)
      return fail(403, 'forbidden', 'Moderatoren kann nur der Ersteller oder ein Admin entfernen.');
    if (verb !== 'unban') {
      const targetUser = await env.DB.prepare(
        'SELECT username,is_admin,role,is_main_admin FROM users WHERE id=?')
        .bind(targetId).first().catch(() => null);
      if (targetUser && isMainAdminName(targetUser)) // 153/12204 Raum-Bann/Entfernen nie gegen Haupt-Admin
        return fail(403, 'forbidden', 'Der Haupt-Admin kann nicht entfernt oder gesperrt werden.');
      // Snapshot 52/68 (2256): Raum-/globale Moderatoren entfernen/
      // sperren keine globale Moderation/Admins (vorher nur Admins
      // geschützt, ein Raum-Mod konnte einen globalen Moderator
      // aus dem Raum werfen/sperren).
      if (targetUser && roleRank(effectiveRole(targetUser)) >= roleRank('moderator') &&
          !power.isCreator && !power.isAdmin)
        return fail(403, 'forbidden', 'Moderatoren/Admins kann nur der Ersteller oder ein Admin entfernen.');
    }
    if (verb === 'unban') {
      const r = await env.DB.prepare('DELETE FROM chat_room_bans WHERE room_id=? AND user_id=?')
        .bind(roomId, targetId).run();
      return json({ ok: true, unbanned_user_id: targetId,
                    was_banned: !!(r.meta && r.meta.changes) });
    }
    const wantBan = verb === 'ban' || body.ban === true;
    if (!wantBan && body.reason !== undefined && body.reason !== null &&
        body.reason !== '')
      return optionUnsupported('Ein Grund geht nur mit Sperre.');
    // 97/5174: Alt-Rollen-Zeile (pending) echt entfernbar.
    let rawTargetMember = null;
    if (verb === 'remove' && !targetMember && !wantBan) {
      rawTargetMember = await env.DB.prepare(
        'SELECT role FROM chat_room_members WHERE room_id=? AND user_id=?')
        .bind(roomId, targetId).first().catch(() => null);
      if (!rawTargetMember)
        return fail(404, 'not_member', 'Dieser Nutzer ist nicht im Raum.');
    }
    const target = await env.DB.prepare('SELECT id FROM users WHERE id=?').bind(targetId).first();
    if (!target) return fail(404, 'user_not_found', 'Nutzer nicht gefunden');
    const reasonRaw = body.reason === undefined || body.reason === null ? null : rawClean(body.reason);
    if (reasonRaw === null && body.reason !== undefined && body.reason !== null)
      return fail(400, 'invalid_reason_text', 'Ungültiger Sperrgrund.');
    if (reasonRaw !== null && textLen(reasonRaw) > 200)
      return fail(400, 'invalid_reason_text', 'Sperrgrund: maximal 200 Zeichen.');
    const reason = reasonRaw ? redactCoordinatesText(reasonRaw) : null; // 97/5175
    // Snapshot 47: Sperrgrund wird in der Bann-Liste angezeigt -
    // er darf kein Schlupfloch fuer verbotene Texte sein (wie
    // Raumname/Nachricht serverseitig moderiert, Haupt-Admin nur
    // blockiert, nie verwarnt).
    if (wantBan && reason) {
      const modBlock = await moderationBlock(env, me, reason, 'chat');
      if (modBlock) return modBlock;
    }
    const stmts = [
      env.DB.prepare('DELETE FROM chat_room_members WHERE room_id=? AND user_id=?').bind(roomId, targetId),
      // Snapshot 54 (852): Entfernen/Sperren löscht offene Einladung
      // und Beitrittsanfrage mit – sonst käme die Person in einen
      // privaten Raum per alter Einladung sofort wieder hinein
      // (bzw. nach dem Entbannen ohne neue Einladung).
      env.DB.prepare('DELETE FROM chat_room_invites WHERE room_id=? AND user_id=?').bind(roomId, targetId),
      env.DB.prepare('DELETE FROM chat_room_join_requests WHERE room_id=? AND user_id=?').bind(roomId, targetId),
    ];
    if (wantBan) {
      stmts.push(env.DB.prepare(
        `INSERT INTO chat_room_bans (room_id,user_id,banned_by,reason) VALUES (?,?,?,?)
         ON CONFLICT(room_id,user_id) DO UPDATE SET banned_by=excluded.banned_by,
           reason=excluded.reason,created_at=CURRENT_TIMESTAMP`)
        .bind(roomId, targetId, me.id, reason));
    }
    await env.DB.batch(stmts);
    return json({ ok: true, removed_user_id: targetId, banned: wantBan });
  }

  // ----- Raum-Moderatoren ernennen/absetzen (Ersteller/Admin) -----
  if (action === 'moderators' && seg.length === 3 && (method === 'POST' || method === 'DELETE')) {
    { const { body, error } = await readBody(request);
      if (error) return error;
      if (unknownOption(body, ['role'])) return optionUnsupported();
      const wantedRole = method === 'POST' ? 'moderator' : 'member';
      if (body.role !== undefined && body.role !== null && body.role !== '' &&
          body.role !== wantedRole)
        return optionUnsupported(); } // 97/5177
    const targetId = posInt(seg[2]);
    if (!targetId) return fail(400, 'invalid_user', 'Ungültiger Nutzer');
    if (!power.canManageMods)
      return fail(403, 'forbidden', 'Nur der Ersteller oder ein Admin kann Moderatoren ernennen.');
    if (await roomBanBlocks(env, room, membership, power, me)) /* 153/KI14 */
      return fail(403, 'room_banned', 'Du bist in diesem Raum gesperrt.');
    if (targetId === room.creator_id)
      return fail(400, 'invalid_user', 'Der Ersteller ist bereits Raum-Inhaber.');
    const targetMember = await myMembership(env, roomId, targetId);
    if (!targetMember) return fail(404, 'not_member', 'Dieser Nutzer ist nicht im Raum.');
    // Snapshot 54 (856): wie Entfernen/Sperren rate-limitiert, nur
    // berechtigte Mitglieder ernennen, Ergebnis ehrlich melden
    // (war schon Moderator / war keiner mehr).
    const rl = await rateLimit(env, me.id, 'moderators', 30, 60);
    if (rl) return rl;
    const newRole = method === 'POST' ? 'moderator' : 'member';
    // Snapshot 73 (2756): Raumgebanntes Alt-Mitglied nicht zum Mod
    // ernennen (Bann muss echt gelten); Absetzen bleibt erlaubt.
    if (newRole === 'moderator' && await isRoomBanned(env, roomId, targetId))
      return fail(409, 'room_banned', 'Diese Person ist in diesem Raum gesperrt.');
    if (newRole === 'moderator') {
      const eligible = await env.DB.prepare(
        `SELECT u.id FROM users u WHERE u.id=? AND ${eligibleSql('u')}`)
        .bind(targetId).first();
      if (!eligible)
        return fail(403, 'user_not_eligible',
          'Diese Person ist gerade nicht aktiv und kann kein Raum-Moderator werden.');
    }
    const r = await env.DB.prepare(
      "UPDATE chat_room_members SET role=? WHERE room_id=? AND user_id=? AND role<>'creator' AND role<>?")
      .bind(newRole, roomId, targetId, newRole).run();
    // Snapshot 79 (3354): Creator-Rolle (Altbestand) bleibt creator
    // – ehrlich melden statt 'member'/'moderator' zu behaupten.
    const actualRole = targetMember.role === 'creator' ? 'creator' : newRole;
    return json({ ok: true, user_id: targetId, role: actualRole,
                  changed: !!(r.meta && r.meta.changes) });
  }

  // ----- Melden -----
  if (method === 'POST' && action === 'report' && seg.length === 2) {
    // 95/4974: Raum-Bann schliesst Lesen/Senden, Melden bleibt
    // (Sicherheit, wie voice/:id/report) - auch fuer Gebannte,
    // deren Mitgliedschaft beim Bann entfernt wurde.
    if (!membership && !power.canModerate &&
        !(await isRoomBanned(env, roomId, me.id)))
      return fail(403, 'not_member', 'Nur Teilnehmer können hier melden.');
    // Rate-Limit vor jedem Lookup (Probes zählen mit, wie legacy report).
    const rl = (await rateLimit(env, me.id, 'report', 3, 60)) ||
               (await rateLimit(env, me.id, 'report_day', 10, 86400));
    if (rl) return rl;
    const { body, error } = await readBody(request);
    if (error) return error;
    const reason = REPORT_REASONS.includes(body.reason) ? body.reason : null;
    if (!reason) return fail(400, 'invalid_reason', 'Ungültiger Meldegrund.');
    // Snapshot 69 (2360): Melde-Details nicht still bei 500
    // Zeichen abschneiden (Beweis-Text ginge verloren) – ehrlich
    // ablehnen, Länge in Codepoints wie die DB.
    const detailsRaw = body.details === undefined || body.details === null
      ? null : rawClean(body.details);
    if (detailsRaw === null && body.details !== undefined && body.details !== null)
      return fail(400, 'invalid_details', 'Ungültige Ergänzung.');
    if (detailsRaw !== null && textLen(detailsRaw) > 500)
      return fail(400, 'invalid_details', 'Ergänzung: maximal 500 Zeichen.');
    const details = detailsRaw || null;
    // 96/5078: Unbekannte Optionen/Konflikte ehrlich statt still
    // ignoriert (block:true ohne voice_id blockierte niemanden,
    // voice_id+message_id meldete nur die Voice).
    const blockFields = ['block', 'block_sender', 'block_user',
      'also_block'];
    for (const f of blockFields)
      if (body[f] !== undefined && typeof body[f] !== 'boolean')
        return fail(400, 'invalid_block', 'block muss true oder false sein.');
    if (blockFields.some(f => body[f] === true) &&
        blockFields.some(f => body[f] === false))
      return fail(400, 'invalid_block',
        'Widersprüchliche Block-Angaben.');
    if (Object.keys(body).some(k =>
          !['reason', 'details', 'voice_id', 'message_id',
            'reported_user_id', ...blockFields].includes(k) &&
          body[k] !== undefined && body[k] !== null &&
          body[k] !== false && body[k] !== ''))
      return fail(400, 'report_option_unsupported',
        'Diese Option gibt es beim Melden nicht.');
    if (body.voice_id != null && body.message_id != null)
      return fail(400, 'report_target_conflict',
        'Bitte nur Sprachnachricht oder Nachricht melden, nicht beides.');
    const wantBlock = blockFields.some(f => body[f] === true);
    if (body.voice_id !== undefined && body.voice_id !== null) {
      const voiceId = posInt(body.voice_id);
      if (!voiceId) return fail(400, 'invalid_voice', 'Ungültige Sprachnachricht.');
      // 95/4974: Auch schon geloeschte Voice meldbar (Absender
      // loescht Beweis sonst vor der Meldung; Audio bleibt weg).
      const vrow = await env.DB.prepare(
        `SELECT sender_id FROM chatroom_voice_messages
          WHERE id=? AND room_id=?`)
        .bind(voiceId, roomId).first();
      if (!vrow || vrow.sender_id === me.id)
        return fail(404, 'voice_not_found', 'Sprachnachricht nicht gefunden');
      if (body.reported_user_id !== undefined &&
          body.reported_user_id !== null &&
          posInt(body.reported_user_id) !== vrow.sender_id)
        return fail(400, 'invalid_user',
          'Gemeldeter Nutzer passt nicht zur Sprachnachricht.');
      // 93/4772: derselbe Kern wie voice/:id/report (Audit Pflicht,
      // Duplikat mit echter ID, Zentral-Spiegel, Block-Audit).
      // Rate-Limit oben schon verbraucht, Body schon gelesen.
      return reportVoiceCore(env, me,
        { context: 'room', voiceId, senderId: vrow.sender_id, roomId },
        reason, details ? [...redactCoordinatesText(details)].slice(0, 500).join('') : null,
        wantBlock);
    }
    let messageId = null, reportedId = null;
    if (body.message_id !== undefined && body.message_id !== null) {
      messageId = posInt(body.message_id);
      if (!messageId) return fail(400, 'invalid_message', 'Ungültige Nachricht.');
      const msg = await env.DB.prepare(
        'SELECT sender_id FROM chat_room_messages WHERE id=? AND room_id=?')
        .bind(messageId, roomId).first();
      if (!msg) return fail(404, 'message_not_found', 'Nachricht nicht gefunden');
      reportedId = msg.sender_id; // Absender serverseitig, kein Framing.
    }
    if (body.reported_user_id !== undefined && body.reported_user_id !== null) {
      const given = posInt(body.reported_user_id);
      if (!given) return fail(400, 'invalid_user', 'Ungültiger Nutzer');
      if (reportedId !== null && given !== reportedId)
        return fail(400, 'invalid_user', 'Gemeldeter Nutzer passt nicht zur Nachricht.');
      reportedId = given;
    }
    if (reportedId === me.id)
      return fail(400, 'invalid_user', 'Du kannst dich nicht selbst melden.');
    if (reportedId !== null) {
      const target = await env.DB.prepare('SELECT id FROM users WHERE id=?').bind(reportedId).first();
      if (!target) return fail(404, 'user_not_found', 'Nutzer nicht gefunden');
      // Snapshot 54 (855): Ohne Nachrichten-Bezug nur Personen mit
      // Raum-Bezug melden (Mitglied/Ersteller) – kein Framing
      // beliebiger Nutzer über einen fremden Raum. Mit Nachricht
      // bleibt der Absender meldbar, auch nach Verlassen/Entfernen.
      if (messageId === null && reportedId !== room.creator_id &&
          !(await myMembership(env, roomId, reportedId)))
        return fail(403, 'reported_not_in_room',
          'Diese Person ist nicht in diesem Raum und kann hier nicht gemeldet werden.');
    }
    if (wantBlock && reportedId === null)
      return fail(400, 'invalid_user',
        'Blockieren geht nur mit gemeldeter Person.');
    // INSERT OR IGNORE + Dedupe-Index: offene Doppelmeldung wird
    // nicht vervielfacht, Antwort bleibt ehrlich (duplicate-Flag).
    // 93/4775: Koordinaten auch hier nie speichern/weitergeben.
    const safeDetails = details ? [...redactCoordinatesText(details)].slice(0, 500).join('') : null; // 97/5175
    const r = await env.DB.prepare(
      `INSERT OR IGNORE INTO chat_room_reports
         (reporter_id,room_id,reported_user_id,message_id,reason,details)
       VALUES (?,?,?,?,?,?)`)
      .bind(me.id, roomId, reportedId, messageId, reason, safeDetails).run();
    const inserted = !!(r.meta && r.meta.changes);
    let centralReportId = null;
    if (inserted && reportedId !== null) {
      // Spiegel in die zentrale reports-Tabelle, die das bestehende
      // Admin-Panel liest (admin/reports, moderation/reports,
      // Overview). context='chat' ist dort erlaubt; message_id bleibt
      // NULL, weil sie auf die 1:1-messages-Tabelle zeigt – Raum- und
      // Nachrichten-Bezug stehen im Details-Text und in
      // chat_room_reports. Raum-Meldungen ohne gemeldeten Nutzer
      // stehen in chat-rooms/admin/reports für Mod/Admin bereit.
      const roomRow = room;
      const centralDetails =
        `[Chatraum #${roomId} „${redactCoordinatesText(roomRow.name || '')}“${messageId ? `, Nachricht #${messageId}` : ''}]` +
        (safeDetails ? ' ' + safeDetails : '');
      try {
        const cr = await env.DB.prepare(
          `INSERT INTO reports (reporter_id,reported_id,context,reason,details)
           VALUES (?,?, 'chat', ?, ?) RETURNING id`)
          .bind(me.id, reportedId, reason, centralDetails.slice(0, 1000)).first();
        centralReportId = cr ? cr.id : null;
        if (centralReportId) {
          await env.DB.prepare(
            'UPDATE chat_room_reports SET central_report_id=? WHERE id=?')
            .bind(centralReportId, r.meta.last_row_id).run().catch(() => {});
          // Ziel-Felder des Admin-Panels füllen, falls vorhanden.
          await env.DB.prepare(
            `UPDATE reports SET target_user_id=?,target_type='chat_room',target_id=?
              WHERE id=?`).bind(reportedId, String(roomId), centralReportId)
            .run().catch(() => {});
        }
      } catch (e) {
        // Meldung bleibt in chat_room_reports und ist über
        // chat-rooms/admin/reports für Mod/Admin sichtbar; der
        // Spiegel-Status wird ehrlich zurückgemeldet.
        centralReportId = null;
      }
    }
    let reportId = inserted ? r.meta.last_row_id : null;
    if (!inserted) {
      const dup = await env.DB.prepare(
        `SELECT id,central_report_id FROM chat_room_reports
          WHERE reporter_id=? AND room_id=?
            AND COALESCE(reported_user_id,0)=COALESCE(?,0)
            AND COALESCE(message_id,0)=COALESCE(?,0)
            AND status IN ('open','reviewing') LIMIT 1`)
        .bind(me.id, roomId, reportedId, messageId).first()
        .catch(() => null);
      if (!dup) return fail(503, 'report_unavailable',
        'Meldung gerade nicht möglich. Bitte erneut versuchen.',
        { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 }); // 109/6367
      reportId = dup.id;
      centralReportId = dup.central_report_id || null;
    }
    // 96/5078: block:true auch ohne voice_id echt ausfuehren
    // (Match/Follow/Swipes enden wie beim Voice-Report).
    let blockedSender = false;
    if (wantBlock) blockedSender = await blockUser(env, me.id, reportedId);
    return json({ ok: true, reported: true, duplicate: !inserted,
                  report_id: reportId,
                  admin_queue: true,
                  reported_user_id: reportedId,
                  blocked_sender: wantBlock,
                  block_duplicate: wantBlock && !blockedSender,
                  central_report_id: centralReportId }, inserted ? 201 : 200);
  }

  return fail(404, 'not_found', 'Route nicht gefunden');
}

// 97/5180: Nie Throw/500 aus dem Handler (Alt-Schema/DB-Fehler
// ehrlich 503, kein Fake-Erfolg, Log ohne Nutzerdaten).
export async function handleChatRooms(request, env, path) {
  try {
    return await handleChatRoomsInner(request, env, path);
  } catch (e) {
    console.error('chat-rooms unavailable', e && e.name);
    return fail(503, 'temporarily_unavailable',
      'Chat ist gerade nicht verfügbar. Bitte erneut versuchen.',
      { reason: 'database_unavailable', retryable: true, retry_after_seconds: 30 }); // 109/6367
  }
}

export default handleChatRooms;
