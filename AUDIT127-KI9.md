# AUDIT127-KI9 – Snapshot 127, Aufgaben 8181–8190

Bereich: nur `src/router.js`, `src/chatrooms.js`,
`src/legacy.js` + diese Datei. **Nicht veröffentlicht.**
Version bleibt 2027.01.01-122 (Integrator hebt an).

## Aufgaben / geprüft (lokal, Mock-DB node:sqlite, echtes Schema)

- 8181 Text+Voice Chat: Einzel-Text senden/lesen/Read,
  Idempotenz (`client_msg_id`, keine Doppel-Nachricht),
  Nicht-Freund abgelehnt, Koordinaten im Text redigiert,
  >1000 Zeichen ehrlich 400, Sticker ehrlich
  `unsupported_content`, fremde Nachricht löschen
  abgelehnt. Raum-Text senden, Nichtmitglied abgelehnt.
  Match-Text über `POST messages` und
  `matches/<id>/text`, beide Seiten lesen, Fremder
  abgelehnt. Voice-Routen: ungültiges/ffmpeg-Metadaten-
  Audio ehrlich 400 `invalid_voice_type` (kein Fake).
- 8182 WhatsApp-Chatliste: `text_and_voice:true`,
  Textvorschau, Suche `q=` findet Textinhalt, Ungelesen
  Text zählt (`unread_count`/`unread_total`), Read setzt
  zurück. ETag: eigener 304, fremdes Konto kein 304,
  `*` kein 304, nach neuer Nachricht neuer ETag (kein
  304 auf alten), Poll-Flag. Pagination: `limit=1`,
  `offset=1`, `offset=999` leer + `has_more:false`,
  `limit=abc`/`type=bogus` ehrlich 400.
- 8183 Dating Discover/Filter: ohne selbst erstelltes
  Profil 403 `dating_profile_required`, Bot 403
  `test_bot_not_dating`, Bot nie in Discover. Filter
  Alter 60–70 wirkt echt (nur passendes Profil),
  Alter+Distanz wirkt, `age_min<18` abgelehnt,
  Distanz nur 5/10/25/50/100/überall ehrlich.
  `dating/likes` ohne Premium nur Anzahl, keine Profile.
  `dating/boost` ehrlich `topup_enabled:false`.
- 8184 Swipe/Undo/Matches: Pass, Super-Like, Match
  entsteht erst bei gegenseitigem Like, Inbox zeigt
  Match. Undo Pass löscht Entscheidung echt in DB,
  Undo mit Nachrichten ehrlich 409. Swipe auf Bot und
  Bot als Actor abgelehnt.
- 8185 Standort nur grob nur Dating: Discover/Inbox/
  WhatsApp ohne Koordinaten-Felder/-Werte (JSON-Scan),
  nur Stadt + grobes Distanz-Label. `dating/location`
  rundet exakt auf 0,05-Raster (DB geprüft:
  50.979492/10.314687 → 51/10.3), `share_exact:true`
  abgelehnt. Fremdprofil `users/anna` Stadt null,
  Suche ohne Admin-/Standortfelder. `nearby` (Kern)
  mit Profil 200, ohne Profil/Bot 403.
- 8186 Gelöschte Routen ehrlich 410: YouTube, Filter,
  Vorlagen/Templates/Effects, Videos, Feed, Create,
  Videochat, Social/OAuth/Provider-Login, Upload,
  Studio, Shorts/Reels/Stories, Comments/Like, Media,
  Explore, Standort-Aliase – GET+POST, auch als Segment
  (`me/feed`, `dating/create`, `users/anna/videos`),
  Kodierung/Case/Underscore. Kern nicht 410:
  `dating/likes`, `chat-rooms/whatsapp`, `nearby`.
  **Fix:** `nearby-users/-people`, `people/users-nearby`,
  `in-der-naehe`, `umkreis`, `suchradius`, `radius`
  (auch `dating/…`, `me/…`) waren 404 statt 410 –
  jetzt 410 `dating_location_only` in Router + Legacy
  direkt gleich; `users/<name>` bleibt Profil-Route.
  **Fix:** `chat-rooms/<geloescht>` direkt im Handler
  war 404 – jetzt ehrlich 410 wie Router (YouTube/
  Filter/Vorlagen/Videos/Feed/Create/Videochat/Social/
  OAuth/Upload/Studio/Standort-Segmente).
- 8187 Bots nie Dating: Discover/Swipe/Likes/Boost/
  Nearby als Actor 403, als Ziel nicht in Discover,
  Swipe auf Bot abgelehnt, kein Bot-Match.
- 8188 Block-Gates echt: nach Block kein Friend-Text,
  kein Match-Text, Blockierter raus aus Discover,
  Inbox und WhatsApp-Liste.
- 8189 Admin versteckt DB: Fremdprofil Haupt-Admin und
  fremder DB-Admin ohne role/is_admin/admin_mode-Felder,
  Suche ohne Admin-Felder, `admin/overview` für User/
  fremden DB-Admin/Bot/anon 404, Haupt-Admin Modus an
  200, Modus aus 404, wieder an 200.
- 8190 Routen-Matrix lokal: Suites unten, `node --check`
  alle drei Dateien OK.

## Entfernt / Hinzugefügt / Repariert

- Entfernt: nichts am Kern, keine neue Funktion.
- Hinzugefügt: Standort-Alias-410 (Router/Legacy),
  Gelöscht-Segment-410 in chatrooms direkt.
- Repariert: 404 statt ehrlich 410 bei
  nearby-<Personen>/umkreis und chat-rooms/<geloescht>.

## Tests

- `/tmp/ki9-127/test127.mjs`: **PASS 104, FAIL 0**
  (Text Einzel/Raum/Match, WhatsApp ETag/Pagination/
  Ungelesen/Suche, Dating Filter/Swipe/Undo/Match/
  Likes/Boost, Standort grob, 410-Matrix, Admin).
- `/tmp/ki9-127/test127b.mjs`: **PASS 34, FAIL 0**
  (ETag-Wechsel, Offset, Poll, nearby-Aliase 410/Kern
  echt, Block-Gates, Legacy+Chatrooms direkt 410,
  Voice ehrlich abgelehnt).
- Firewall im Test per `__setFirewallForTests` aus
  (sonst ehrliches 429 unter Testlast); Rate-Limits der
  Handler blieben aktiv und wurden zwischen Abschnitten
  zurückgesetzt.

## Offen / ehrlich

- Nicht veröffentlicht; Handy-/Live-Test offen
  (Integrator). Keine D1 ausgeführt.
- Echte Voice-Aufnahme (Chrome MediaRecorder WebM)
  lokal nicht erzeugbar: ffmpeg-WebM/Ogg/MP4 wird vom
  strengen Container-Validator ehrlich abgelehnt
  (Tags/Metadaten-Kanal, 55ee-Element) – kein Fake-Pass.
  Voice-Senden mit Handy-Aufnahme muss der Integrator/
  Hats am Gerät verifizieren.
- `games/filter` bleibt 404 (Live/Spiele-Ausnahme der
  Filter-Regel, Bestand), `pin`/`share`/`followers`
  ehrlich 404 (mehrdeutig, kein gelöschter Endpunkt).
- Keine Wertbehauptung Richtung 10.000 €.
