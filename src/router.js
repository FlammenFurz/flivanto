// Snapshot 142 / KI7 (9661-9670): Haupt-Admin-Name in Compat
// mit allen Unsichtbar-Zeichen wie app.js (Soft-Hyphen & Co.
// degradierten MrFlammenfurz in der DB auf Moderator) +
// Dirty-Probe konvergiert fuer diese Schreibweisen;
// shop/premium ans app.js (Premium-Status/503 statt Legacy-404).
// Snapshot 138 / KI1 (9201-9210), Zielversion 2027.01.02-134
// (globale Version-Dateien: Integrator): View statt Kern-
// Tabelle und Junk-Index (nicht unique/falsche Spalten/WHERE)
// mit Compat-Namen blockierten/taeuschten Heilung (Login 503).
// Snapshot 137 / KI1 (9101-9110): Login/DB Auto-Heal idempotent:
// fehlende users-Tabelle wird angelegt statt dauerhaft 503,
// Compat-Parser quote-sicher (DEFAULT 'a,b' zerlegte Spalten),
// Index/Tabelle getrennte Namensraeume, Normalisierung konver-
// giert (Rolle 'owner'/fremdes admin_mode=2/TestBot51 blieben
// dirty = Normalize-Batch bei jedem Request), Dirty-Recheck.
// Snapshot 134 / KI5 (8841-8850), Zielversion 2027.01.02-133:
// Test-Bot-Match-Guard kennt alle Bot-Flag-Schreibweisen
// (yes/ja/on/2/aktiv wie Handler, vorher nur 1/true).
// Snapshot 129 / KI7 (8361-8370) + Hats-Spiele-Regel 23:08:
// Fake-Voice an der Match-Route ehrlich 400 + Fake-Altzeilen
// geloescht, Koordinaten-Strip auch ohne Content-Length +
// exakte Alt-Spalten in der DB genullt, Spiele-Raum-Leave
// idempotent (Host = Raum beendet+geloescht, Gast = Platz
// frei/Bot uebernimmt Sitz, andere echte Spieler bleiben),
// Spiele-Liste auto-live ohne alte/Doppelraeume mit echter
// Pagination, kein zweiter aktiver Host-Raum (Dedup),
// Auto-Live-Status raeumt Spiele-Raeume auf + zaehlt sie.
// Siehe AUDIT129-KI7.md.
// Snapshot 127 / KI9 (8181-8190): Text+Voice Chat/Dating,
// Swipe/Undo/Matches/Filter, Standort nur grob nur Dating
// (nearby-<Personen>/in-der-naehe/umkreis ehrlich 410 statt
// 404, Kern nearby bleibt), Bots nie Dating, WhatsApp-
// Chatliste ETag/Pagination/Ungelesen, geloeschte Routen
// 410, Admin versteckt DB. Siehe AUDIT127-KI9.md.
// Snapshot 126 / KI9 (8081-8090), Version 2027.01.01-123:
// Routenmatrix 100x pingelig: geloeschte Aliase auch als
// Segment (me/feed, dating/create, me/explore, upload/x,
// media jede Methode, studio, kommentar, hochladen,
// videoupload, erstellen, shortvideos, videoclips, repost,
// telefonat/facetime/zoom/skype/videotelefonie/anrufen/
// sprachanruf/audio-call, social/oauth/sso/openid/oidc/saml
// als Segment, Provider twitter/twitch/spotify/telegram/
// linkedin/snapchat/reddit/steam/paypal/signal/whatsapp in
// auth/<p>, <p>-login, login/<p>) ehrlich 410 vor DB.
// Kern-Ausnahmen bleiben echt: dating/likes, live/like,
// live/poll/create, matches/<id>/call|voice, Live/Spiele/
// Support/Admin-Segmente, users/<name> + avatar/banner-Name.
// like/likes/comment(s)/call(s) als Segment 410 ausser Kern
// (POST Kommentar/Text weiter voice_only, s. Text-Regel).
// Text-Aliase sms/txt/chatten/texten/schriftlich/
// kurzmitteilung/keyboard/antwort/reply/message/send-message
// + generisches Segment message(s)/nachricht/chat/dm/
// kommentar/comment/antwort/sms/txt ausser Live/Spiele/
// Support/Admin/Moderation/Report ehrlich voice_only.
// Kern-Fix: GET inbox + GET messages?match_id + POST
// messages/read sind Frontend-Match-Chat (Legacy-Handler),
// waren seit 124 faelschlich 410 - wieder echt; Text-
// Senden messages/messages/text bleibt voice_only.
// Standort-Segmente plz/postal/zip/strasse/street/
// hausnummer/distanz/entfernung/distance 410 (nur Dating
// grob). Makeup/make-up als Filter-Alias 410 ausser Live/
// Spiele. Kern Dating/Chat(WhatsApp/Match-Voice)/Live/
// Spiele/Profil/Wallet/Geschenke/Support/Admin/News,
// Bots nie Dating, Admin versteckt DB/Modus unveraendert.
// Snapshot 125 / KI7 (7961-7970), Version 2027.01.01-121:
// 410-Aliase Beitrag/Kommentare/Videos-Segment (Profil/
// Nutzer), Explore/Entdecken/For-You/Newsfeed/Timeline/
// Pinwand/Kurzvideos/Clips, Calls/Anruf, Social-Login
// (auth/<Anbieter>, <Anbieter>-login, SSO), Beauty/Skin-
// Filter, Ziffern-Suffixe, media/upload jede Methode.
// Scrubber pro-Suffixe (citypro/ortpro/homepro/stadtpro/
// standortpro/locationpro/gpspro/positionpro, Distanz-/
// lat-/lon-pro, gpslat/coordlat) + Hint city/home.
// Call-Signal: SDP-Zeilen-Whitelist (unbekannte a=-Zeilen,
// a=note/foo, fmtp/rtpmap/group/ice-options/setup/ssrc-
// group/msid-semantic/fingerprint/rtcp-fb/m=/b=/t=/k=/z=/r=
// Satz-Text, kaputte a=candidate, Candidate-Adresse nur
// IP/mDNS) ehrlich 400, Scrubber entfernt Alt-Zeilen
// gleich, echte Browser-SDP bleibt byte-gleich. WhatsApp-
// ETag: Body-etag = gebundener Header (konto-gebunden),
// quotiert-Gross/Weak/unquotiert 304, fremdes Konto/'*'/
// Roh-ETag nie 304, Handler-304 ohne gebundenen Treffer
// ehrlich 503 statt fremdem Body. Kern unveraendert.
// Snapshot 124 / KI7 (7861-7870), Version 2027.01.01-120:
// Hats: Nicht-Kern KOMPLETT geloescht, ehrlich 410 - Feed/
// Create/Beitraege/Highlights/Stories/Reels/eigene Videos/
// Kommentare/Like, Social-Login-Platzhalter, extra Videochat,
// doppelte Menues/Aliase (chat/game/spiele/livestream/stream/
// menu/nav/dating-app u. a.), Legacy-Duplikate inbox/messages
// (Kern: chat-rooms/whatsapp + match-voice), Profil-Videos.
// Kern bleibt: Dating/Chat/Live/Spiele/Profil/Wallet/
// Geschenke/Support/Admin/News. Scrubber schuetzt a=rtcp-IP
// (echte Browser-SDP wurde zerstoert) + Alt-Textkanal a=x-/
// ssrc-label/mid/msid normalisiert, Call-Signal sdpMid/mid/
// msid/ice-*/ssrc-Attrs/a=candidate-Paare/extmap kein Text,
// ETag schwach w/ + unquotiert gebunden anerkannt, Dating-
// Standort wohnortpro/venuepro/citypro-Strip, Voice schrift-
// lich/chatten/texten/kurzmitteilung, Filter greenscreenpro/
// hintergrundbild/wallpaperapp/chromakeypro 410.
// Snapshot 123 / KI7 (7761-7770), Version 2027.01.01-119:
// ETag konto-gebunden (Dating-Voice/Call-ETag ohne user.id:
// Konto-Wechsel bekam fremdes 304/mine/other; Router strippt
// If-None-Match bei Cookie, bindet ETag per SHA-256 an die
// Session und antwortet 304 nur auf den gebundenen Wert),
// dating/matches/:id/message|chat|dm|typing|note|sms u. a.
// ehrlich voice_only (war 503, nur matches/ war abgedeckt),
// Call-Signal-Check ohne Content-Length-Kappe (Whitespace-
// Padding >65536 umging s=-Text-Check), SDP o=<Name>/a=label/
// ssrc-cname + Candidate-Werte (ufrag/raddr/...) kein Text-
// Kanal, Scrubber normalisiert Alt-o=/a=label und schuetzt
// SDP-IPs weiter, 410 uebergang/wohnortpro/shortsbeta/
// filterbeta u. a. Bots nie Dating/Anruf, Standort nur grob
// Dating/Swipe, Koordinaten nie, Admin versteckt DB.
// Snapshot 122 / KI9 (7681-7690), Version 2027.01.01-118:
// dating/matches/:id/voice|call-Alias ans app.js statt Legacy-
// 404 (LEGACY_PREFIX dating/ schluckte ihn), YouTube youtu-be/
// shortspro/tube-Komposita + Filter-Suffix/Praefix-Komposita +
// Standort pro/go/dating2<ort>/karte/map ehrlich 410, Voice-
// Ziffern-/note-Varianten voice_only, Dating-Call-Signal kein
// Text-Kanal (SDP s=-/i/u/e/p/a=x- + Candidate-Freitext ehrlich
// 400, Scrubber normalisiert Alt-Signale), SDP-IPs bleiben.
// Snapshot 121 / KI9 (7581-7590), Version 2027.01.01-117:
// WebRTC-SDP/ICE-IPs in Dating-/Live-Signalen bleiben (Scrubber
// zerstoerte candidate/o/c-IPs, Anruf/Video ging nie; Text/
// Koordinaten in anderen SDP-Zeilen weiter raus), YouTube-
// Suffix kidsyoutube/appyoutube + shorts-app/you-tube-app 410,
// Filter filterpro/cam/camera/ar/transitionapp/filter.2 410
// (filter.json blockt die Firewall als Scanner ehrlich 403)
// ausser Live/Spiele, Standort position2daten/track2user/
// dating2location 410, Voice-only matches/<id>/message|chat|
// beitrag|antwort|typing + dating/<id>/beitrag + whatsapp/
// message ehrlich auch ohne DB. WhatsApp-Pagination/ETag/
// Unread + Dating-Gate-Flags in chatrooms.js (7582-7586).
// Bots nie Dating, Auto-Live-Status ehrlich, Haupt-Admin nie
// ausgesperrt, keine rohe IP ausser WebRTC-Peer-Signal.
// Snapshot 120 / KI8 (7471-7480), Version 2027.01.01-116:
// YouTube myyoutubeapp/myshorts/y0utube (Leet 0->o) ehrlich
// 410, Filter filtervideo/templatevideo/filterphoto/filterz
// + Ziffern-Infix/Leet (f2ilter/f1lter) 410 ausser Live/
// Spiele, Captcha captch4/turnst1le/c2aptcha 410 (nur Ich bin
// kein Roboter), Standort gpsposition/profilelocation/
// tracklocation/locationtrack/locateuser/citylocation 410,
// Scrubber profilelocation/gpsposition/home2town/naehe2km/
// nearbykm/dist2km/valuelat/breite2grad/ip2client (+Hints),
// Paar mit ^/*/#, Distanz 'km Luftlinie'/'weit-weg', Dating-
// Standort-Body strippt dieselben Aliase, Scanner Dockerfile/
// package-lock/terraform.tfstate/solr/jenkins/*.rdb/*.crt/
// *.lock + Dotfile jedes Segment wie Firewall, 429/503
// Retry-After ehrlich normalisiert (Body=Header, 1..3600,
// 503 temporarily_unavailable 5 s, 403 mit retry_after auch
// Header). Firewall 120. Haupt-Admin nie ausgesperrt, keine
// rohe IP, ehrlich kein absoluter Schutz.
// Snapshot 119 / KI6 (7351-7360), Version 2027.01.01-115:
// YouTube Ziffern-Infix youtube2kids/yt2music/youtube4k/
// my2youtube/shorts2yt/you2tube ehrlich 410, Filter
// filter2video/template2video/overlay2video 410 ausser
// Live/Spiele, Standort geo2karte/wohn2stadt/standort2name/
// home2address/my2city/lat2lon/position2verlauf 410,
// Voice chat2text/text2chat/dm2text + dating/friends
// /<id>/nachricht + videos/<id>/kommentar voice_only
// ausser Live/Spiele, Scanner settings.json/env.local/
// wp2admin/php2info/id2rsa/aws2credentials, Scrubber
// standort2name/home2city/km2away/address2text/lat2value/
// x2coord (+Hints home2city), Paar mit ~/@/=/Backslash +
// Distanz weit-weg/von-mir/Luftlinie/Naehe, Dating-
// Standort-Body strippt dieselben Ziffern-Aliase, Voice-
// Body-Limit voice2note/friend2voice/sprach2nachricht,
// Captcha/Turnstile ehrlich 410 (nur Ich bin kein Roboter,
// kein Captcha). Dating nur eigenes Profil+Match, Standort
// nur grob Dating/Swipe, Koordinaten nie, Admin versteckt
// DB-Modus, 18-120. Haupt-Admin nie ausgesperrt, keine
// rohe IP, ehrlich kein absoluter Schutz.
// Snapshot 118 / KI8 (7271-7280), Version 2027.01.01-114:
// YouTube shortsyt/myytshorts ehrlich 410, Filter-Ziffern-
// Infix filter2app/filters2pack/effect2pack 410 ausser
// Live/Spiele, Standort standort2karte/gps2verlauf/
// wohn2ort/livetracking/mylocation2/current-location2/
// home-address2/track2me 410, Voice chattext/textchat/
// message-text/dm-text/privattext/send2text voice_only
// ausser Live/Spiele, Scanner credentials/secrets/
// service-account.json + passwd.txt + id_rsa.pub wie
// Firewall, Scrubber Ziffern-Infix wohnstadt2/stadt2name/
// entfernung2km/miles2away/client2ip/standort2/whereabouts2
// (+Hints), Dating-Standort-Body strippt Ziffern-Aliase.
// Firewall 118 (SQLi/SSRF/Scanner/Polling). Haupt-Admin nie
// ausgesperrt, keine rohe IP, ehrlich kein absoluter Schutz.
// Snapshot 117 / KI8 (7171-7180), Version 2027.01.01-113:
// YouTube-Komposita youtubekidsapp/ytshort/youtubeshort +
// youtube-/yt-Praefix ehrlich 410, Filter/Vorlagen-Komposita
// videofilter/photofilter/filterapps/stickerpacks/effects-
// pack/videotemplate/templatesapp 410 ausser Live/Spiele,
// Standort standortkarte/locationhistory/whereabouts/
// heimat-/privatadresse/bewegungsdaten/ortungsdienst 410,
// Scrubber miles_away/entfernung_in_km/wohnstadt_name/
// whereabouts/bewegungsdaten/clientip + Paar mit +/&,
// Dating-Standort-Body strippt dieselben Alias-Felder,
// finalize strippt CORS-/Server-/weitere IP-Header und
// scrubbt Location, errJson mit HSTS/COOP/CORP/Robots wie
// finalize. Firewall 117 (SSRF-Felder/IPv6/Proto/Polling).
// Haupt-Admin nie ausgesperrt, keine rohe IP, ehrlich kein
// absoluter Schutz.
// Snapshot 116 / KI8 (7071-7080), Version 2027.01.01-112:
// YouTube-Komposita ohne Trenner (youtubekids/ytmusic/
// myyoutube/youtubehd) + Punkt-Segmente (m.youtube/
// www.youtube.com) ehrlich 410 statt 503, Filter-App/Pack
// (filterapp/stickerpack) 410 ausser Live/Spiele, Standort-
// Digit heimat2/geolocation2/track2 410, Scrubber-Fast-Path-
// Hints fehlten fuer stadt/entfernung/residence/quarter/
// lokation/luftlinie/proximity/range/long/three_words/
// gridref (Werte gingen ungescrubbt durch, Scrubber selbst
// kannte sie), retry_after_seconds -> retry_after +
// Retry-After-Header (429/503, Auto-Live respektiert Warte-
// zeit), Firewall auch fuer Health/Status (hohes Rate-Limit
// statt unbegrenzt, Haupt-Admin/Logout/Einspruch nie),
// KNOWN_FIRST matches/users/Status/Abo-Routen (kodiert/
// Grossbuchstaben erreichten Handler nicht), Scanner-Suffix
// env/sqlite/db/key/pem + id_ed25519 wie Firewall. Deploy:
// src/ nur noch als functions/_src (nie oeffentlich /src),
// s. make-deploy.sh. Haupt-Admin nie ausgesperrt, keine
// rohe IP, ehrlich kein absoluter Schutz.
// Snapshot 115 / KI8 (6971-6980), Version 2027.01.01-111:
// YouTube-Digit-/Komposita (youtube3/yt2/youtube-kids/
// my-youtube/shorts) 410, Filter-Suffix (foo-filter/
// foo-template) 410 ausser Live/Spiele, Standort-Digit-/
// Komposita (lat2/coord2/heimatstadt2/kartenstandort) 410,
// Voice sendtext/text-send/nachricht-senden ehrlich
// voice_only, Scanner id_rsa (Normalisierung id-rsa
// verfehlte die Liste) + phpinfo/swagger/openapi.json/
// config.json/composer.lock, Scrubber stadt/home-Objekt/
// ungefaehr-Distanz. Firewall 115: SSRF auch DNS-Localhost
// (*.localhost/lvh.me/localtest.me/nip.io mit privater IP
// in Labels), Polling chat-rooms/whatsapp+support-GET fair.
// Haupt-Admin/Health/Status/Logout nie ausgesperrt, keine
// rohe IP, ehrlich kein absoluter Schutz.
// Snapshot 114 / KI8 (6871-6880), Version 2027.01.01-110:
// YouTube-Varianten youtu-be/youtu.be/ytube/youtube2/
// youtube-music/ytshorts als Segment ueberall ehrlich 410,
// Filter-Digit-/Komposita (filter2/effect2/template2/
// effektfilter/vorlagenfilter) 410 ausser Live/Spiele,
// Standort-Digit-/Komposita (ort2/city2/koordinaten2/
// breiten-grad) 410, Dating-Standort Body/Query token-
// basiert rekursiv exakt-frei (center/point/x/y/String-
// Koordinaten erreichen Handler/DB nie, Zahl nur 0,05),
// Scrubber *_name/*_label/*_text-Stadtfelder + IPv6 voll
// numerisch + ungefaehr-Distanz, Scanner-Suffix wie
// Firewall (zip/tar/gz/dump/backup). Auto-Live-Polling
// fair (Firewall 114), Haupt-Admin/Health/Logout nie
// ausgesperrt, keine rohe IP, ehrlich kein absoluter Schutz.
// Snapshot 113 / KI8 (6771-6780): YouTube/Filter auch als
// Segment ueberall (videos/youtube, me/yt, youtube-app,
// you-tube) und filter/filters/facefilter ehrlich 410
// (Live/Spiele-Ausnahme + Nutzername-Segmente bleiben),
// Standort-Varianten city/stadt/standortdaten/gpsdaten/
// geodaten/locationdata/where-are-you 410, Scrubber
// city_name/*_city/koordinaten/*daten-Keys/position_x,
// ::ffff:IPv4 voll raus, Dating-Standort wird schon im
// Router auf 0,05-Raster gerundet + exakte Alias-Felder/
// Query-Koordinaten gestrippt (exakt erreicht Handler/DB
// nie), Scanner-Guard wie Firewall (UA-Liste/.env.local/
// package.json), Antwort-Header x-powered-by raus.
// Auto-Live-Polling fair: Firewall-Klasse 'polling' (113).
// Haupt-Admin/Health/Logout nie ausgesperrt, keine rohe IP.
// Snapshot 112 / KI8 (6671-6680), Version 2027.01.01-108:
// YouTube-Routen komplett entfernt ehrlich 410 (auch yt/*,
// kodiert), Vorlagen/Filter/Effekte ausserhalb Live/Spiele
// 410, doppelte Aliase/Menue-Endpunkte kanonisch zusammen-
// gefuehrt (chat/chatrooms->chat-rooms, game->games,
// livestream->live, menu/nav->me), Voice-only-Textvarianten
// generisch ausser Live/Spiele/Support/Admin, Scrubber
// Stadtteil/Position-Text/Paar mit _/x, Fehler zentral mit
// reason/retryable (+retry_after bei 429). Firewall 112.
// Snapshot 111 / KI8 (6571-6580): Scrubber distanceAway/
// venueName/homeTown/birthPlace/wohnGemeinde, x/y mit Label,
// Paar+Label/Singleton-Paar, exakte Distanz im Text (entfernt/
// away), Zero-Width/Fullwidth, Am-Markt-Adresse; Standort-
// Segmente home-town/birth-place/venue/town/gemeinde 410;
// Voice-only-Varianten (messages/send, comments/send,
// videos/:id/comments, chat-rooms send-text/beitrag u. a.)
// ehrlich auch ohne DB, DELETE eigene Raumnachricht
// (chat-rooms/:id/messages/:id) wieder echt statt voice_only.
// Voice/Standort/Firewall wie 110, ehrlich kein absoluter Schutz.
// Snapshot 110 / KI5 (6446): 'Interner Fehler' auch bei 502/
// 503/504/200-ok:false/4xx nie raus (finalize ersetzt ehrlich
// 503 bzw. Text bei 4xx), nicht nur 500. Rest wie 109.
// Snapshot 110 / KI8 (6471-6480): Scrubber Distanz-Text mit
// ca.-Praefix/nearby-/away-/range-Text/km-/meters-Felder,
// Wohn-/Heimat-/Aufenthaltsort-Text + Grid-Ref-Felder raus,
// DMS-Paar mit Sekunden vollstaendig (Reihenfolge), ip_hash
// bleibt (nur rohe IP raus), Standort-Routen track/geojson/
// geofence/coord/latlng/geocode/home-address ehrlich 410,
// Text-Senden ausserhalb Live/Spiele ehrlich voice_only auch
// ohne DB (Alt-Verlauf-Lesen bleibt). Voice/Standort wie 109.
// Snapshot 109 / KI8 (6371-6380), Version 2027.01.01-105:
// Logout-all nie blockiert (fehlte in FW_EXEMPT), Plus-Aliase
// (chat+rooms/dating+location/me+moderation+appeal) echt statt
// 404/410/403, Kodierung 8-fach, Scanner-Guard wie Firewall
// (;-Param/Endpunkt/Underscore/Fullwidth/.well-known frei),
// YouTube-Vorlagen/Filter/Effekte ehrlich 410 (entfernt, kein
// 503-DB-Raten), /api/ nie gecacht (finalize erzwingt no-store
// statt Handler-Cache zu uebernehmen), CSP/Permissions/COOP/
// CORP/HSTS zentral + IP-Header raus, jeder 500 ehrlich 503
// statt 'Interner Fehler' (auch fremde Codes/Texte), 405 mit
// Allow, Scrubber: Distanz-Text/Remote-IP-Keys/Grid-Ref/Key-
// Paare/JSON-String/DMS-Praefix + Tiefenlimit (Deep-Nesting
// warf und liess Antwort ungescrubbt durch), lange URL sperrt
// Health/Einspruch/Logout/Login/Haupt-Admin nie aus.
// Snapshot 108 / KI8 (6271-6280): whereami-Kommentar-Bug zu
// (Standort-Varianten ehrlich 410), Scrubber UTM/MGRS/Easting/
// lat1/x_coord/location_name/exakte Distanz als Text, Voice-
// Varianten (voice-note/friendvoice/voice+send/sprachnachricht)
// Body-Kappe+415, kodierte Pfade 5-fach wie Firewall, Firewall
// ehrlich 403/429. Voice-only ausser Live/Spiele (dort Wahl),
// Standort nur grob Dating/Swipe, Koordinaten nie in Antworten.
// Snapshot 107 / KI8 (6171-6180): Guard-Pfad dreifach kodiert
// wie Firewall (%25252f/%2568ealth war 503 statt Health/410/
// echter Route), Scrubber auch String-Koordinaten-Arrays/
// Zero-Width-Schluessel/Distanz-Varianten/Entity-/URL-kodierte
// + wissenschaftliche Paare/DMS ohne Richtung, Text-/kaputte-
// JSON-Antworten gescubbt, handler-internal_error nie mehr als
// 'Interner Fehler' raus (ehrlich 503, Mutation ohne Wiederholung).
// Voice/Standort/Firewall wie 106.
// Snapshot 106 / KI8 (6071-6080): Kodierte Upload-/Media-/
// YouTube-Routen ehrlich wie Klartext (guardPath statt path:
// %75pload war generisch 503 statt upload_disabled, youtube%2f-
// check umging die video_id-Typpruefung), Scrubber auch w3w-/
// Plus-Code-Felder, exakte Distanz (distance_km/m, nicht
// max_distance_km/Bucket-Label) und Strasse+Hausnummer/PLZ+Stadt
// in Texten (Stadt-Feld war Adress-Kanal im Swipe), Rewrite/
// GET-500-Retry zaehlt Firewall-Rate nicht doppelt (Markierung
// aus firewall.js). Voice/Standort/Firewall wie 105.
// Snapshot 105 / KI8 (5971-5980): Interner Fehler Live/Freunde/
// Profil Router-Seite: kodierte/Gross-/;-Routen (LIVE, me%2fprofile,
// dating%2fdiscover, friends%2f) erreichten den Handler mit der
// Original-URL und endeten 404, Support-Rewrite verlor die Query
// (?status=open). Jetzt bekannte Routen auf Guard-Form umschreiben
// (Query bleibt, Nutzername-Segmente unangetastet). GET-500
// internal_error (Alt-DB-Spalte, z. B. videos.pinned_at nach
// Legacy-Create) = Compat-Cache verwerfen, heilen, 1x erneut;
// bleibt es, ehrlich 503 statt 'Interner Fehler'. Compat heilt
// is_test_bot + videos.pinned_at mit. Compat bleibt Heilung,
// nie Gate (103). Voice/Standort/Firewall wie 104.
// Snapshot 104 / KI8 (5871-5880): Support-/Bot-Routen auch
// %-kodiert/Underscore echt (war 404), Scrubber Grad-Paar ohne
// N/E. Firewall friend-/match-voice, Bots/Support-Strenge.
// Snapshot 103 / KI8 (5771-5780) + 'Gerade nicht moeglich'-Fix:
// Live-Muster (Health ok, Chat/Live/Feed/YT/Dating 503, me/
// Wallet 401/200) = Compat-Kern-Spalte in Alt-DB (z. B.
// wallets.coins) warf und der Router sperrte JEDE nicht-exempte
// Route pauschal 503 aus. Fix an der Wurzel: Kern-Spalten
// (coins/diamonds/user_id/token_hash/expires_at/username/email/
// id) per ALTER heilen, Compat ist Heilung statt Torwaechter
// (Fehler loggen, Handler antwortet ehrlich 401/200/DB-503),
// Gate-Fehler mit Sperr-Fallback (sessionUser+suspensionActive)
// statt pauschal 503, Heil-Cooldown bei Kern-Fehlen 60s statt
// 10 Min. Dazu Guard-Pfad Backslash/Fullwidth/;-Param/Endpunkt
// (health%5c, dating\\location, location. echt statt 400/404/410),
// Scrubber x/y+Paar mit einer Ganzzahl, PLZ/Hausnummer,
// Fullwidth-Schluessel, Paar mit ' - '/' und '.
// Snapshot 102 / KI8 (5671-5680): Scrubber-Luecken zu - x/y-
// Objekt, street/anschrift/wohnadresse/position-Text/home-
// Adresse, w3w-Punktform, Paar mit |/:/_, Unicode-Koordinaten
// (Fullwidth/Arabisch/Unicode-Minus, wie chatrooms) inkl.
// Fast-Path-Hints; Standort-DE-Varianten (loc/ortung/wohnort/
// aufenthalt/lokation/my-position/where-am-i) + %-kodierte
// Segmente ehrlich 410; Firewall-Exempt (Health/Logout/
// Einspruch) und Voice-Body-Limit auch %-kodiert/Underscore-
// Alias (friend_voice war falsches 413 ab ~40 s). Wallet ohne
// Floor unveraendert, Voice-only/Standort nur Dating/Swipe.
// Snapshot 101 / KI8 (5571-5580): Profil/Wallet-Router-Ursache:
// GET me/profile+me/stats ans selbstheilende app.js (99) statt
// Legacy (war unerreichbar -> Profil-Fehler), PATCH bleibt Legacy
// (Echo-Form), Wallet-Lesen Compat-/Gate-Fehler-exempt wie Profil
// (fremder Kern-Fehler != Wallet 'Gerade nicht moeglich', Handler
// meldet echten Wallet-Fehler selbst). Haupt-Admin-Rettung auch
// Alt-Rolle/Flag (haupt-admin/super admin/wahr/t), Standort-
// Varianten (koordinaten/locations/-update/.json/%2f) ehrlich 410
// auch ohne DB, Avatar-Name gps/ort kein Standort/Scanner,
// Scrubber Adress-/Geohash-/pos-x-y-Felder, Ensure-Cooldown ohne
// falsches Ready (Probe statt Sturm, Heilung nach Cooldown erneut).
// Snapshot 100 / KI8 (5471-5480): Scrubber zerstoert kein
// Base64 mehr (Plus-Code nur als eigenes Token, Base64-Felder
// unangetastet, Fast-Path ohne Koordinaten-Hinweis), Voice-
// Body-Limit auch friend-/match-voice, Standort-Varianten
// unter dating/* ehrlich 410 (nur dating/location grob),
// Nutzername gps/ort kein Standort, Scanner sperrt Haupt-
// Admin/Health/Logout/Einspruch nie aus, Compat-Kern fehlt
// ehrlich 503 statt Shop-500. Wallet weiter ohne Floor.
// Snapshot 99 / KI8 (5371-5380): Wallet OHNE Mindest-
// guthaben - ALLE Coins/Diamanten benutzbar/tauschen bis 0,
// nie negativ. Keine Anhebung/Heilung der Wallet im Router
// mehr (fehlende Wallet = 0 ueber loadWallet im Handler).
// Firewall bleibt erste Schicht, Haupt-Admin mit gueltiger
// Session (Name+Flag/Rang) wird auch bei KI7-Verdict nie
// ausgesperrt. Voice 120s, Standort nur grob Dating/Swipe,
// Koordinaten nie in Antworten, Login-Eintritt compat-frei.
// Snapshot 97 / KI7 (5161-5170): Normalisierung loescht '+2'/
// '2e0'-Flags nie mehr auf 0 (Admin/Bann/Modus blieben sonst
// weg), Rang '02'/'+2'/'.admin.' kanonisch, Haupt-Admin auch
// Vollbreite/Zero-Width/Trenner (Floor), fremdes DB-Admin in
// jeder Schreibweise max Moderator, Wallet-Textbruch CAST
// REAL nie absenken, Health heilt Compat statt falschem
// DB-Fehler, DB-Fehler ehrlich 503 statt 500.
// Snapshot 96 / KI7 (5061-5070): DB-Normalisierung spiegelt
// App-Flags (enabled/aktiv/active/wahr/t/2/01/+1 nie auf 0
// loeschen, admin_mode ''/2/aktiv bleibt AN, is_banned bleibt),
// fremdes DB-Admin in der DB max Moderator, Haupt-Admin-Floor
// mit allen Schreibweisen nur MAX, Koordinaten-Scrubber DE-
// Schluessel/Standort-Objekte/1-Dezimal-/N-E-Paare, Standort-
// Routen jede Schreibweise nur Dating, API-Pfad case-insensitiv.
// Snapshot 95 / KI8 (4971-4980): Login-Eintritt auch me/
// Einspruch (Compat-/Gate-Fehler sperrt niemanden aus/ein),
// Haupt-Admin-Wallet-Zeile mit Floor anlegen falls fehlend
// (nur MAX, nie senken), admin_mode NULL normalisieren,
// Koordinaten-Scrubber auch Top-Level-/3er-Paare, Dezimalgrad,
// Breite/Laenge, latlon-Token (Spiel-Brett/Geo-Flags bleiben),
// Standort-Segmente auch standort/geo-location/location-info-
// Varianten nur Dating/Swipe.
// Snapshot 93 / KI8 (4771-4780): Standort-Routen als Segment
// ueberall ausser dating/* ehrlich 410 (me/profile/location,
// users/<id>/location, live/location ...), Koordinaten-Scrubber
// auch geo-Token, verschachtelte Dezimal-Paare, Standort-Objekte
// mit x/y, DMS/geo:/Plus-Code/beschriftete DE-Werte. Verbindungs-
// meldung unveraendert ehrlich (Compat-Probe + Retry, Wallet-Floor
// nur MAX, nie senken).
// Snapshot 98 / KI8 Folgeauftrag: Ensure-Sturm-Kur in
// ensureCompat (gesund 1 Probe, Heilung gebatcht+Cooldown,
// Gate ohne Cookie aus) + KI7-Vertrag firewallGuard.
// Snapshot 98 Wallet-Gesamtwertschutz ist mit 99 entfernt:
// kein Mindestguthaben, keine Heilung/Anhebung (siehe oben).
// Snapshot 98 / KI8 (5271-5280): Firewall (src/firewall.js, KI7)
// als erste Schicht vor allen Routen, defensiv per dynamischem
// Import - ohne Datei laeuft die App normal weiter, mit Datei
// greift sie zuerst (403/429 ehrlich JSON + Retry-After, Haupt-
// Admin nie ausgesperrt, Firewall-Fehler toetet Lesen/Eintritt
// nicht). Dazu Scanner-Guard, Body-Limits je Route, Security-
// Header+Retry-After zentral auch Gate/Health, Voice-/Standort-
// Guards. Keine rohen IPs/Suchtexte gespeichert oder geloggt.
// Router: neue Konto-API + übernommene Live/Freunde/Posteingang/Dating-Routen.
// Snapshot 92 / KI7 (4661-4670): DB-Textvarianten (Rang/Flags/
// admin_mode 'off') in der DB normalisieren, Haupt-Admin-Wallet-
// Floor nur MAX, Kern-Schema-Probe (fehlend = ehrlich 503 statt
// 500), Koordinaten-Scrubber auch CamelCase/Token-Schluessel,
// Paare mit Leerzeichen und beschriftete Einzelwerte, allgemeiner
// Standort auch unter me/profile/users/location nur Dating.
// Snapshot 91 / KI10 (4591-4600): Gesamt-Audit - Upload ehrlich
// 503 upload_disabled auch ohne DB (vor der DB-Pruefung, sonst
// generisch temporarily_unavailable). Geprueft: 8 Spiele, 71
// Geschenke nur Live, keine Doppel-IDs/Secrets/Fake-Erfolge,
// DB-Fehler ehrlich, Zurueck eins zurueck, nur Ich-bin-kein-
// Roboter, Wallet-Floor nur MAX, Admin nur MrFlammenfurz
// versteckt, Voice-only ausser Live/Spiele.
// Snapshot 90 / KI8 (4471-4480): Voice-only ausser Live/Spiele
// (Text ODER Voice dort), Standort nur Dating/Swipe (allgemeine
// location/location-info zu), Koordinaten nie in JSON-Antworten
// (Schluessel + Paare zentral entfernt), Dating-Spalten/Blocks
// idempotent in der DB, kein Fake-Erfolg bei Standort-Routen.
import { handleRequest as handleNew } from './app.js';
import { onRequest as handleLegacy } from './legacy.js';
import { handleChatRooms } from './chatrooms.js';
import { handleModeration, suspensionGate, sessionUser, suspensionActive } from './moderation.js'; // 103: Gate-Fallback
import { handleGameVoice, handleGameRoomLeave, cleanupStaleGameRooms } from './game-engine.js'; // 134/KI6 eine Leave-/Cleanup-Wahrheit
export const FLIVANTO_VERSION = '2027.01.02-151'; // 149/KI7 10361-10370
// Snapshot 53 (KI7): profile/avatar|banner|links (+ Bild-GET
// profile/avatar|banner/<username>) stehen bewusst NICHT in der
// Legacy-Whitelist - der Vertrag (data_url, eigene Body-Kappen,
// CSRF-Header, Rate-Limits) lebt in app.js und faellt unten korrekt
// an handleNew. Legacy wuerde ihn mit anderem Format ueberschreiben.

// ---- Snapshot 98 / KI8: Firewall-Einbindung (erste Schicht) ----
// Vertrag (KI7, src/firewall.js): exportierte Funktion
// checkFirewall|firewallCheck|firewall|handleFirewall|guardRequest|
// onRequest|default, Aufruf fn(request, env, {path, method}) bzw. KI7 firewallGuard(request, env) -> {ok,response,request}.
// Rueckgabe: null/undefined/true/{ok:true}/{allowed:true} = durch;
// Response oder {blocked:true}|{allow:false}|{ok:false,
// status:403|429, code, error, retry_after} = blockiert.
// Fehlt die Datei oder wirft sie, laeuft die App unveraendert
// weiter (Lesen/Eintritt wird nie durch Firewall-Fehler getoetet);
// der eingebaute Scanner-Guard unten bleibt trotzdem aktiv.
let firewallFnPromise=null, firewallOverride=null, firewallMark=null;
export function __setFirewallForTests(fn){firewallOverride=fn;firewallFnPromise=null;firewallMark=null}
// 106/6073: Rewrite/Retry erzeugt neue Request-Objekte - ohne
// Markierung zaehlte app.js die Firewall-Rate doppelt.
const markFirewallChecked=req=>{try{if(firewallMark)firewallMark(req)}catch(e){}};
async function loadFirewall(){
  if(firewallOverride!==null)return firewallOverride;
  if(!firewallFnPromise){
    firewallFnPromise=(async()=>{
      try{
        const mod=await import('./firewall.js');
        if(mod&&typeof mod.markFirewallChecked==='function')
          firewallMark=mod.markFirewallChecked;
        for(const name of ['firewallGuard','checkFirewall','firewallCheck','firewall','handleFirewall','guardRequest','onRequest','default']){
          const v=mod&&mod[name];
          if(typeof v==='function')return v;
          if(v&&typeof v==='object')for(const n2 of ['checkFirewall','check','handle','guard'])
            if(typeof v[n2]==='function')return v[n2].bind(v);
        }
        console.error('router firewall: kein bekannter Export');
        return null;
      }catch(e){return null} // Datei fehlt (noch) -> normal weiter
    })();
  }
  return firewallFnPromise;
}
/* 108/6257: Admin nur exakt MrFlammenfurz + DB-Flag/Rang;
   Trenner-Variante ist ein anderes Konto, nie Admin. */
const normMainName=v=>String(v||'').normalize('NFKC') // 109 exakt wie app.js/Firewall
  .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g,'').trim().toLowerCase();
async function isMainAdminSession(request,env){
  // Nur bei drohender Blockade geprueft (kein Kostenpfad normal).
  // Login-Behauptung allein umgeht nichts (Credential-Stuffing,
  // KI7): Haupt-Admin-Schutz bei gueltiger Session macht die
  // Firewall selbst, hier nur Sicherheitsnetz fuer Fremd-Verdicts.
  try{
    if(env.DB&&request.headers.get('cookie')){
      const u=await sessionUser(env,request);
      // 99: Name allein vergibt nichts - Flag/Rang wie Firewall.
      // 101/5571: Alt-Schreibweisen wie Compat-Normalisierung
      // (haupt-admin/super admin/main-admin, Flag wahr/t/aktiv/
      // '+2'/'2.0') - Firewall laeuft VOR Compat, Rettung darf
      // nicht enger sein als die Kanonisierung danach.
      const flag=v=>v===1||v===true||(typeof v==='number'&&v>0)
        ||(typeof v==='string'&&(['true','yes','ja','on','an','enabled','aktiv','active','wahr','t','y'].includes(v.trim().toLowerCase())
          ||(/^[+]?[0-9]+(\.[0-9]+)?([eE][+-]?[0-9]+)?$/.test(v.trim())&&Number(v)>0)));
      const roleRaw=String(u?.role||'').trim().toLowerCase();
      const role=/^[+]?[0-9]+(\.[0-9]+)?$/.test(roleRaw)&&Number(roleRaw)>=2?'admin'
        :roleRaw.replace(/[._\- ]+/g,''); // '2.0' nicht zu '20'
      if(u&&normMainName(u.username)==='mrflammenfurz'
        &&(flag(u.is_main_admin)||flag(u.is_admin)
          ||['admin','superadmin','administrator','hauptadmin','mainadmin','2','02','+2','3','03','+3','2.0','3.0'].includes(role)))return true;
    }
  }catch(e){/* DB-Fehler: Blockade steht ehrlich */}
  return false;
}
// Klare Angriffs-/Scanner-Muster (auch ohne firewall.js aktiv).
// Bewusst eng: keine Suchtexte, keine normalen App-Pfade.
const SCANNER_SEGMENTS=new Set(['.env','.git','.aws','.svn','.hg','.ssh','wp-admin','wp-login.php','wp-content','wp-includes','xmlrpc.php','phpmyadmin','pma','adminer.php','adminer','.htaccess','.htpasswd','web.config','cgi-bin','actuator','solr','jenkins','package.json','composer.json','yarn.lock','.ds_store','id_rsa','credentials','.terraform','terraform.tfstate','config.php','phpinfo.php','phpinfo','swagger','swagger-ui','openapi.json','openapi','config.json','composer.lock','id-rsa','shell','cmd','eval','id-ed25519','id_ed25519','id-ecdsa','id_ecdsa','authorized-keys','authorized_keys','.npmrc','.pypirc','credentials.json','secrets.json','secret.json','passwd.txt','shadow.txt','service-account.json','.envrc','aws-credentials','id_rsa.pub','id_ed25519.pub','id_ecdsa.pub','settings.json','appsettings.json','env.local','wpadmin','wplogin','idrsa','ided25519','id2ed25519','awscredentials','serviceaccount.json','dockerfile','jenkinsfile','vagrantfile','gemfile','rakefile','procfile','package-lock.json','cargo.lock','gemfile.lock','poetry.lock','pipfile.lock','terraform.tfstate','.terraform','solr','jenkins','grafana','kibana','prometheus','server-info','requirements.txt']); // 113 wie Firewall, 119/7355, 120/7473
const SCANNER_UA=/(sqlmap|nikto|nmap|masscan|zgrab|dirbuster|gobuster|hydra|metasploit|nuclei|acunetix|nessus|openvas|wpscan|joomscan|whatweb|skipfish|arachni|havij|pangolin|netsparker|qualys|burpsuite|zaproxy|fimap|commix|xsser|medusa|patator|ncrack|dirsearch|ffuf|feroxbuster|dalfox|xsstrike|sqlninja|jsql|arjun|paramspider|katana|httprobe|subfinder|amass|testssl|sslscan|wafw00f|tplmap|nosqlmap|censys|shodan|internetmeasurement|binaryedge|leakix|expanse|rapid7|tenable|stretchoid|burp\s?suite|palo\s?alto|detectify|probely|hostedscan|upguard|bitsight|securityscorecard|greynoise|naabu|dnsx|interactsh|tlsx|securitytrails)/i; // 113 wie Firewall, 120/7473
function scannerHit(rawPath,request){
  // 100/5471: Pfad-Treffer und UA-Treffer getrennt - Health/
  // Logout/Einspruch duerfen nie an einem UA-Wort haengen, und
  // der Haupt-Admin wird unten auch hier nie ausgesperrt.
  let decoded=rawPath;
  for(let i=0;i<8;i++){try{const d=decodeURIComponent(decoded); // 109/6373 8-fach
    if(d===decoded)break;decoded=d}catch(e){return 'path'}}
  if(/[\u0000-\u001f\u007f]/.test(decoded))return 'path';
  // 109/6371 wie Firewall: Fullwidth/Backslash/;-Param/Endpunkt/
  // Underscore-/Plus-Alias (wp-admin;foo, .env., wp_admin waren
  // hier kein Treffer und hingen allein an firewall.js).
  const segs=decoded.normalize('NFKC').replace(/\\/g,'/').toLowerCase()
    .split('/').map(x=>x.split(';')[0].replace(/\.+$/,'')).filter(Boolean);
  for(let i=0;i<segs.length;i++){const seg=segs[i].replace(/[_+]/g,'-');
    if(segs[i-1]==='users')continue; // Nutzername ist kein Scanner-Pfad
    // 101/5573: profile/avatar|banner/<name> - Name ist kein Scanner
    if(segs[i-2]==='profile'&&['avatar','banner'].includes(segs[i-1]))continue; // api-Praefix egal
    if(seg==='.well-known')continue; // 109 security.txt frei
    if(seg==='..'||SCANNER_SEGMENTS.has(seg)||SCANNER_SEGMENTS.has(segs[i])||SCANNER_SEGMENTS.has(seg.replace(/\d+/g,''))||SCANNER_SEGMENTS.has(segs[i].replace(/\d+/g,'')) // 115 id_rsa roh, 119/7355 wp2admin/php2info/id2rsa/.env2
      ||/^\.[a-z]/.test(seg))return 'path'; // 113, 120/7473 Dotfile jedes Segment
    if(/\.(php\d?|phtml|shtml|asp|aspx|jsp|jspx|cfm|cgi|pl|py|rb|sh|bash|exe|dll|env|sql|bak|old|swp|ini|conf|log|yml|yaml|toml|zip|tar|gz|tgz|7z|rar|dump|backup|sqlite\d?|db|key|pem|p12|pfx|keystore|jks|ovpn|kdbx|rdb|crt|cer|der|lock|tfstate|har|pcap|mdb|accdb)$/.test(seg))return 'path'; // 114/6878, 116/7078, 120/7473 wie Firewall
  }
  const ua=request.headers.get('user-agent')||'';
  return SCANNER_UA.test(ua)?'ua':null;
}
// Body-Limits je Route (Content-Length-Vorpruefung; Handler
// pruefen den echten Body weiter selbst, Chunked inklusive).
function bodyLimitFor(path){
  if(/(^|[/+-])(voice\d*(-audio|-note|-chat|audio|note|chat)?|voicenote|friend\d*voice|match\d*voice|sprach\d*nachricht|sprach-nachricht)([/+-]|$)/.test(path))return 1600000; // 108/6275, 119/7359 voice2note/friend2voice/sprach2nachricht (120s)
  if(path==='profile/banner')return 1200000;
  if(path==='profile/avatar')return 700000;
  if(path.startsWith('dating/profile'))return 1600000; // Dating-Fotos
  return 524288;
}

const LEGACY_EXACT=new Set(['live','friends','inbox','messages','messages/read','follow','follow-requests','search','block','unmatch','report','nearby','me/profile','me/stats','me/activity','me/activity/read','me/blocks','me/blocks/unblock','me/visibility','me/bubble-design','me/message-bubble-design','me/subscriptions','me/subscriptions/cancel','gifts/received','dating/preferences','me/export']); // 153/KI46 12351: feed/upload/videos/comments/like/profiles geloescht (410 unten), nie mehr Legacy // Snapshot 83 (KI8, 3774): comments/like fehlten - Legacy-Handler existierten, Router antwortete generisch 404 (wie feed/feedback Snapshot 69)
// Snapshot 69 (KI8, 2377): feed/feedback fehlte in der Whitelist -
// Legacy-Handler existierte, Router antwortete generisch 404.
// youtube/* laeuft nur ueber moderation.js (Suche/Link/Merken mit
// Verwarnungs-System), NICHT ueber legacy.js (dort ungeprueftes Merken).
// Snapshot 46: upload/videos/media auch ans Legacy-Backend, sonst
// antwortete der Router generisch 404 statt ehrlich 503
// upload_disabled (Video-Upload entfernt, kein Frontend ruft ihn).
const LEGACY_PREFIX=['live/','dating/','shop/','users/']; // 153/KI46 12351: auth/social+videos+media+comments geloescht (410), kein Legacy-Prefix mehr
// Snapshot 89: Legacy-Admin-Routen ohne app.js-Gegenstueck ans Legacy
// (admin/users|overview|audit bleiben app.js). Modus AUS sperrt sie
// dort ueber users.admin_mode aus der DB (Legacy-Session laedt ihn).
const LEGACY_ADMIN_EXACT=new Set(['admin/stats','admin/system','admin/update-user','admin/wallet-adjust','admin/shop-purchases','admin/delete-user','admin/reports','admin/reports/action','admin/content','admin/content/action']); // Snapshot 56: GET users/<name> (Fremdprofil) ans Legacy
// Snapshot 52 (KI7): Compat-Stand je DB-Objekt (WeakMap) statt global -
// sonst ueberspraenge eine zweite DB im selben Prozess/Isolate das DDL.
const compatByDb=new WeakMap();
const compatHealByDb=new WeakMap(); // 98: Heilungs-Cooldown je DB
const compatFailByDb=new WeakMap(); // 101: Kern-Fehler-Cooldown (kein Probe-Sturm)
// 98/KI8 Ensure-Sturm-Kur (wie KI5 chatrooms): vorher ~109
// sequenzielle D1-Calls je kaltem Request (21 DDL + ~44x PRAGMA
// addColumn + 7 Normalisierung + 5 Proben + Gate), Gesamtliste
// 120 statt 309, bei 50er-Cap weiter 503 vor chatrooms. Jetzt:
// gesunde DB = 1 Probe-Query (sqlite_master+pragma_table_info+
// Dirty-Check in einem Statement), Heilung nur bei echtem Fehlen
// und gebatcht (batch = 1 Call/Gruppe), nur fehlende Tabellen/
// Indizes/Spalten, 10-Min-Cooldown statt Sturm bei Unheilbarem,
// Kern fehlt nach Heilung = ehrlich 503 (Eintritt/Health nie
// blockiert, siehe Aufrufer).
const COMPAT_DDL=[
 ['users','table',`CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY AUTOINCREMENT,username TEXT NOT NULL UNIQUE,display_name TEXT NOT NULL DEFAULT '',email TEXT UNIQUE,password_hash TEXT,birthdate TEXT,city TEXT,email_verified_at TEXT,role TEXT NOT NULL DEFAULT 'user',is_admin INTEGER NOT NULL DEFAULT 0,is_main_admin INTEGER NOT NULL DEFAULT 0,admin_mode INTEGER NOT NULL DEFAULT 0,is_banned INTEGER NOT NULL DEFAULT 0,deactivated_at TEXT,suspended_until TEXT,suspension_kind TEXT,ban_reason TEXT,bio TEXT,avatar_url TEXT,visibility TEXT NOT NULL DEFAULT 'public',show_city INTEGER NOT NULL DEFAULT 0,show_distance INTEGER NOT NULL DEFAULT 0,is_test_bot INTEGER NOT NULL DEFAULT 0,created_at TEXT,updated_at TEXT)`], // 137/9101
 ['email_tokens','table',`CREATE TABLE IF NOT EXISTS email_tokens(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,purpose TEXT NOT NULL CHECK(purpose IN ('verify','password_reset')),token_hash TEXT NOT NULL UNIQUE,expires_at TEXT NOT NULL,used_at TEXT,created_at TEXT NOT NULL DEFAULT (datetime('now')))`],
 ['idx_email_tokens_user','index',`CREATE INDEX IF NOT EXISTS idx_email_tokens_user ON email_tokens(user_id,purpose)`],
 ['rate_limits','table',`CREATE TABLE IF NOT EXISTS rate_limits(bucket TEXT NOT NULL,window_start INTEGER NOT NULL,count INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(bucket,window_start))`],
 ['wallet_transactions','table',`CREATE TABLE IF NOT EXISTS wallet_transactions(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,kind TEXT NOT NULL,coins_delta INTEGER NOT NULL DEFAULT 0,diamonds_delta INTEGER NOT NULL DEFAULT 0,coins_after INTEGER,diamonds_after INTEGER,idempotency_key TEXT,meta TEXT NOT NULL DEFAULT '{}',created_at TEXT NOT NULL DEFAULT (datetime('now')))`],
 ['idx_wallet_tx_idem','index',`CREATE UNIQUE INDEX IF NOT EXISTS idx_wallet_tx_idem ON wallet_transactions(user_id,idempotency_key) WHERE idempotency_key IS NOT NULL`],
 ['idx_wallet_tx_user','index',`CREATE INDEX IF NOT EXISTS idx_wallet_tx_user ON wallet_transactions(user_id,id DESC)`],
 ['admin_audit','table',`CREATE TABLE IF NOT EXISTS admin_audit(id INTEGER PRIMARY KEY AUTOINCREMENT,actor_id INTEGER REFERENCES users(id) ON DELETE SET NULL,action TEXT NOT NULL,target_user_id INTEGER,details TEXT NOT NULL DEFAULT '{}',created_at TEXT NOT NULL DEFAULT (datetime('now')))`],
 ['idx_admin_audit_id','index',`CREATE INDEX IF NOT EXISTS idx_admin_audit_id ON admin_audit(id DESC)`],
 ['profiles','table',`CREATE TABLE IF NOT EXISTS profiles(user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,account_visibility TEXT NOT NULL DEFAULT 'public',show_city INTEGER NOT NULL DEFAULT 0,show_distance INTEGER NOT NULL DEFAULT 0)`],
 ['game_rooms','table',`CREATE TABLE IF NOT EXISTS game_rooms(id INTEGER PRIMARY KEY AUTOINCREMENT,host_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,game_type TEXT NOT NULL,title TEXT NOT NULL DEFAULT '',visibility TEXT NOT NULL DEFAULT 'code' CHECK(visibility IN ('public','code')),join_code TEXT NOT NULL UNIQUE,status TEXT NOT NULL DEFAULT 'waiting' CHECK(status IN ('waiting','playing','ended')),max_players INTEGER NOT NULL DEFAULT 4,ai_fillers INTEGER NOT NULL DEFAULT 0,ai_strength TEXT NOT NULL DEFAULT 'normal' CHECK(ai_strength IN ('leicht','normal')),created_at TEXT NOT NULL DEFAULT (datetime('now')),updated_at TEXT NOT NULL DEFAULT (datetime('now')),started_at TEXT,ended_at TEXT)`],
 ['game_room_members','table',`CREATE TABLE IF NOT EXISTS game_room_members(room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,role TEXT NOT NULL DEFAULT 'player' CHECK(role IN ('player','spectator')),ai_slot INTEGER,joined_at TEXT NOT NULL DEFAULT (datetime('now')),PRIMARY KEY(room_id,user_id))`],
 ['game_room_messages','table',`CREATE TABLE IF NOT EXISTS game_room_messages(id INTEGER PRIMARY KEY AUTOINCREMENT,room_id INTEGER NOT NULL REFERENCES game_rooms(id) ON DELETE CASCADE,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,body TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT (datetime('now')))`],
 ['idx_game_room_messages_room','index',`CREATE INDEX IF NOT EXISTS idx_game_room_messages_room ON game_room_messages(room_id,id)`],
 ['idx_game_rooms_status','index',`CREATE INDEX IF NOT EXISTS idx_game_rooms_status ON game_rooms(status,visibility,id)`],
 ['game_room_state','table',`CREATE TABLE IF NOT EXISTS game_room_state(room_id INTEGER PRIMARY KEY REFERENCES game_rooms(id) ON DELETE CASCADE,state TEXT NOT NULL,version INTEGER NOT NULL DEFAULT 1,updated_at TEXT NOT NULL DEFAULT (datetime('now')))`],
 ['comment_voice_messages','table',`CREATE TABLE IF NOT EXISTS comment_voice_messages(id INTEGER PRIMARY KEY AUTOINCREMENT,target_type TEXT NOT NULL CHECK(target_type IN ('video')),target_id INTEGER NOT NULL,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,mime TEXT NOT NULL CHECK(mime IN ('audio/webm','audio/ogg','audio/mp4')),data_base64 TEXT NOT NULL DEFAULT '',byte_size INTEGER NOT NULL DEFAULT 0,duration_ms INTEGER NOT NULL CHECK(duration_ms BETWEEN 500 AND 120000),client_msg_id TEXT CHECK(client_msg_id IS NULL OR length(client_msg_id) BETWEEN 1 AND 64),audio_hash TEXT,moderation_status TEXT NOT NULL DEFAULT 'visible' CHECK(moderation_status IN ('visible','hidden')),deleted_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`],
 ['idx_comment_voice_target','index',`CREATE INDEX IF NOT EXISTS idx_comment_voice_target ON comment_voice_messages(target_type,target_id,id)`],
 ['idx_comment_voice_client','index',`CREATE UNIQUE INDEX IF NOT EXISTS idx_comment_voice_client ON comment_voice_messages(user_id,client_msg_id) WHERE client_msg_id IS NOT NULL`],
 ['blocks','table',`CREATE TABLE IF NOT EXISTS blocks(blocker_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,blocked_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(blocker_id,blocked_id),CHECK(blocker_id<>blocked_id))`],
 ['wallets','table',`CREATE TABLE IF NOT EXISTS wallets(user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,coins INTEGER NOT NULL DEFAULT 0 CHECK(coins>=0),diamonds REAL NOT NULL DEFAULT 0 CHECK(diamonds>=0),updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`],
 ['sessions','table',`CREATE TABLE IF NOT EXISTS sessions(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,token_hash TEXT NOT NULL UNIQUE,expires_at TEXT NOT NULL,user_agent TEXT NOT NULL DEFAULT '',last_seen_at TEXT,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`]];
const COMPAT_ADD_COLUMNS=[
    ['users','email_verified_at','TEXT'],['users','birthdate','TEXT'],
    ['users','display_name',"TEXT NOT NULL DEFAULT ''"],['users','password_hash','TEXT'],
    ['users','is_main_admin','INTEGER NOT NULL DEFAULT 0'],
    ['users','admin_mode','INTEGER NOT NULL DEFAULT 0'], // Snapshot 88 Admin-Modus-Schalter
    ['users','is_admin','INTEGER NOT NULL DEFAULT 0'],['users','role',"TEXT NOT NULL DEFAULT 'user'"],['users','show_city','INTEGER NOT NULL DEFAULT 0'],
    ['users','show_distance','INTEGER NOT NULL DEFAULT 0'],['users','visibility',"TEXT NOT NULL DEFAULT 'public'"],
    ['users','ban_reason','TEXT'],['users','suspended_until','TEXT'],['users','suspension_kind','TEXT'],['users','updated_at','TEXT'],['users','bio','TEXT'],['users','avatar_url','TEXT'],['users','deactivated_at','TEXT'],
    ['sessions','user_agent',"TEXT NOT NULL DEFAULT ''"],['sessions','last_seen_at','TEXT'],
    ['reports','target_user_id','INTEGER'],['reports','target_type',"TEXT NOT NULL DEFAULT 'user'"],['reports','target_id','TEXT'],
    ['profiles','activity_read_at','TEXT'],['profiles','account_visibility',"TEXT NOT NULL DEFAULT 'public'"],
    // 105/5971: Fremdprofil (users/<name>) liest p.interests u. a.
    // direkt - Alt-profiles ohne diese Spalten = Interner Fehler.
    ['profiles','looking_for','TEXT'],['profiles','interests','TEXT'],
    ['profiles','is_visible','INTEGER NOT NULL DEFAULT 0'],
    ['profiles','gender','TEXT'],['profiles','last_active_at','TEXT'],
    ['profiles','dating_bio','TEXT'],['profiles','dating_photos','TEXT'],
    ['profiles','show_city','INTEGER NOT NULL DEFAULT 0'],['profiles','show_distance','INTEGER NOT NULL DEFAULT 0'],
    // Snapshot 22: Nachrichtenblasen-Design (Einstellung+Gueltig-ab am
    // Nutzer, Snapshot an jeder danach gesendeten Nachricht).
    ['users','bubble_design','TEXT'],['users','bubble_design_valid_from','TEXT'],
    ['messages','bubble_design','TEXT'],['messages','edited_at','TEXT'],['friend_text_messages','edited_at','TEXT'],['live_messages','bubble_design','TEXT'], /*155/13128*/['live_messages','client_msg_id','TEXT'],
    // Snapshot 90: Dating-Gate-Spalten (Profil/Stadt/grob) auf Alt-DBs.
    ['users','city','TEXT'],['profiles','dating_profile_created_at','TEXT'],
    ['profiles','dating_visible','INTEGER NOT NULL DEFAULT 0'],
    ['profiles','dating_suspended','INTEGER NOT NULL DEFAULT 0'],
    ['profiles','coarse_lat','REAL'],['profiles','coarse_lon','REAL'],
    ['profiles','location_updated_at','TEXT'],
    ['wallets','updated_at','TEXT'],
    // 103 Backend-down: Kern-Spalten heilen statt unheilbar
    // coreMissing. Fehlende Wallet-Spalte = kein Stand zu
    // erhalten, ehrlich 0 (kein Floor/Auto-Auffuellen).
    ['wallets','coins','INTEGER NOT NULL DEFAULT 0'],
    ['wallets','diamonds','REAL NOT NULL DEFAULT 0'],
    ['wallets','user_id','INTEGER'],
    ['sessions','user_id','INTEGER'],['sessions','token_hash','TEXT'],
    ['sessions','expires_at','TEXT'],
    ['users','username','TEXT'],['users','email','TEXT'],
    ['profiles','user_id','INTEGER'],
    ['users','id','INTEGER'],['sessions','id','INTEGER'], // 103/5771
    // 105/5971: is_test_bot lesen Live/Freunde/Profil/Dating
    // (104) - Router-Compat heilte die Spalte nicht, Alt-DB ohne
    // sie hing an Legacy-/App-Heilung je nach Routen-Reihenfolge.
    ['users','is_test_bot','INTEGER NOT NULL DEFAULT 0'],
    // 105/5971: Profil-Beitraege/Feed lesen videos.pinned_at;
    // Legacy-Create ohne die Spalte = Interner Fehler (s. Retry).
    ['videos','pinned_at','TEXT'],
    ['users','is_banned','INTEGER NOT NULL DEFAULT 0']]; // 98: Normalisierung/Gate brauchen die Spalte
const COMPAT_CORE={users:['id','username','email','password_hash','birthdate','email_verified_at','role','is_admin','is_main_admin','admin_mode'],
  sessions:['id','user_id','token_hash','expires_at'],wallets:['user_id','coins','diamonds'],
  profiles:['user_id','account_visibility','show_city','show_distance']};
const COMPAT_PROBE_TABLES=[...new Set([...COMPAT_DDL.filter(d=>d[1]==='table').map(d=>d[0]),
  ...Object.keys(COMPAT_CORE),...COMPAT_ADD_COLUMNS.map(c=>c[0])])];
// 99: KEIN Wallet-Mindestguthaben mehr. Compat fasst die
// Wallet nie an (kein Anlegen mit Startstand, keine
// Normalisierung, keine MAX-Anhebung): der Stand in der DB
// ist der Stand, ausgebbar/tauschen bis 0, nie negativ
// (Abbuchungs-Guards coins/diamonds>=Preis in den Handlern).
// 103 Backend-down: Probe ohne pragma_table_info (D1 kann das
// ablehnen -> Compat warf -> alles Nicht-Exempt 503). Spalten
// stehen im CREATE-SQL in sqlite_master (ALTER ADD COLUMN
// aktualisiert es), ein einziger Call, Parsing in JS.
function compatStripComments(sql){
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
function compatColumnsFromSql(sql){
  // 137/9108: quote-sicher wie app.js - DEFAULT 'a,b'/'(x)' oder
  // "spalte,mit,komma" zerlegte sonst Spaltenliste/Tiefe.
  const cols=new Set();
  const body=compatStripComments(String(sql||''));
  const start=body.indexOf('('); if(start<0)return cols;
  let depth=0,end=-1,q=null;
  for(let i=start;i<body.length;i++){
    const ch=body[i];
    if(q){if(ch===q){if(body[i+1]===q)i++;else q=null;}continue;}
    if(ch==="'"||ch==='"'||ch==='`'){q=ch;continue;}
    if(ch==='['){q=']';continue;}
    if(ch==='(')depth++;
    else if(ch===')'&&--depth===0){end=i;break;}
  }
  if(end<0)return cols;
  let cur='',d=0;const parts=[];q=null;
  const inner=body.slice(start+1,end);
  for(let i=0;i<inner.length;i++){
    const ch=inner[i];
    if(q){cur+=ch;if(ch===q){if(inner[i+1]===q)cur+=inner[++i];else q=null;}continue;}
    if(ch==="'"||ch==='"'||ch==='`'){q=ch;cur+=ch;continue;}
    if(ch==='['){q=']';cur+=ch;continue;}
    if(ch==='(')d++;else if(ch===')')d--;
    if(ch===','&&d===0){parts.push(cur);cur='';}else cur+=ch;
  }
  if(cur.trim())parts.push(cur);
  for(const part of parts){
    const m=part.trim().match(/^(?:"((?:[^"]|"")*)"|`((?:[^`]|``)*)`|\[([^\]]+)\]|([A-Za-z_][A-Za-z0-9_]*))/);
    if(!m)continue;
    const name=(m[1]||m[2]||m[3]||m[4]||'').replace(/""/g,'"').replace(/``/g,'`').toLowerCase();
    if(['constraint','primary','foreign','unique','check','key'].includes(name))continue;
    if(name)cols.add(name);
  }
  return cols;
}
// 142/9670: exakt app.js-isMainAdmin-Schreibweisen (NFKC-
// Vollbreite + alle Unsichtbar-Zeichen inkl. Soft-Hyphen
// U+00AD/Arabic/Combining/Bidi) - sonst degradierte die
// Normalisierung den echten Haupt-Admin in der DB.
function compatMainNameSql142(){
  let e=`CAST(COALESCE(username,'') AS TEXT)`;
  for(const cp of [173,1564,6158,8203,8204,8205,8206,8207,8288,65279,
    8234,8235,8236,8237,8238,8294,8295,8296,8297])
    e=`replace(${e},char(${cp}),'')`;
  for(const ch of 'mrflaenuz'){const i=ch.charCodeAt(0)-97;
    e=`replace(${e},'${String.fromCharCode(0xff41+i)}','${ch}')`;
    e=`replace(${e},'${String.fromCharCode(0xff21+i)}','${ch}')`;}
  return `lower(trim(${e}))`;}
async function compatState(env,withDirty){
  const names=[...new Set([...COMPAT_DDL.map(d=>d[0]),...COMPAT_PROBE_TABLES])];
  const {results}=await env.DB.prepare(
    `SELECT name,type,sql FROM sqlite_master WHERE type IN ('table','index','view') AND name IN (${names.map(n=>`'${n}'`).join(',')})`).all();
  const have=new Set();const indexSql138=new Map();
  for(const r of results||[]){
    // 137/9108: Index gleichen Namens ist keine Tabelle.
    // 138/9202: View ebenso wenig (blockierte CREATE TABLE).
    have.add((r.type==='table'?'t:':r.type==='view'?'v:':'i:')+r.name);
    if(r.type==='index')indexSql138.set(r.name,String(r.sql||''));
    if(r.type==='table')
      for(const c of compatColumnsFromSql(r.sql))have.add(`c:${r.name}.${c}`);
  }
  let dirty=false;
  if(withDirty&&have.has('t:users')){
    // Alt-Text-Flags/Rolle = Normalisierung noetig. Wallet nie
    // geprueft/angehoben (99: kein Mindestguthaben). Fehler
    // (Spalte fehlt noch) = dirty, Batch ist tolerant.
    try{
      // 134/8866: fremdes is_admin/is_main_admin/admin_mode=1
      // und Bot-Flag-Junk sind auch dirty (blieben sonst stehen).
      const row=await env.DB.prepare(`SELECT 1 AS d WHERE EXISTS(SELECT 1 FROM users WHERE role IS NULL OR role NOT IN ('user','moderator','admin','superadmin') OR (COALESCE(${compatMainNameSql142()},'')<>'mrflammenfurz' AND (role IN ('admin','superadmin') OR is_admin<>0 OR is_main_admin<>0)) OR typeof(is_admin)<>'integer' OR is_admin NOT IN (0,1) OR typeof(is_main_admin)<>'integer' OR is_main_admin NOT IN (0,1) OR typeof(is_banned)<>'integer' OR is_banned NOT IN (0,1) OR admin_mode IS NULL OR typeof(admin_mode)<>'integer' OR admin_mode NOT IN (0,1) OR typeof(is_test_bot)<>'integer' OR is_test_bot NOT IN (0,1) OR (is_test_bot=1 AND NOT (lower(trim(username)) GLOB 'testbot[0-9]*' AND lower(trim(username)) NOT GLOB 'testbot*[^0-9]*' AND CAST(substr(lower(trim(username)),8) AS INTEGER) BETWEEN 1 AND 50 AND lower(trim(username))='testbot'||CAST(substr(lower(trim(username)),8) AS INTEGER) AND lower(trim(COALESCE(email,'')))=lower(trim(username))||'@flivanto-test.invalid')))`).first();
      dirty=!!row;
    }catch(e){dirty=true;}
  }
  const tablesMissing=COMPAT_DDL.filter(d=>d[1]==='table'&&!have.has('t:'+d[0])).map(d=>d[0]);
  // 138/9203: Index-Name allein heilt nicht - Unique/Spalten/
  // Partial-WHERE muessen zur DDL passen, sonst fehlt er.
  const normIdx138=sql=>String(sql||'').toLowerCase().replace(/\s+/g,' ')
    .replace(' if not exists','').replace(/["`\[\]]/g,'').trim();
  const indexMissing=COMPAT_DDL.filter(d=>d[1]==='index'
    &&normIdx138(indexSql138.get(d[0]))!==normIdx138(d[2])).map(d=>d[0]);
  const indexJunk138=indexMissing.filter(n=>have.has('i:'+n));
  const colsMissing=COMPAT_ADD_COLUMNS.filter(([t,n])=>have.has('t:'+t)&&!have.has(`c:${t}.${n}`));
  const coreMissing=[];
  for(const [t,cols] of Object.entries(COMPAT_CORE))
    for(const c of cols)if(!have.has(`c:${t}.${c}`))coreMissing.push(`c:${t}.${c}`);
  return {have,tablesMissing,indexMissing,indexJunk138,colsMissing,coreMissing,dirty};
}
// Batch = 1 D1-Call. Scheitert er (Alt-Duplikat am Unique-Index),
// tolerant je Statement wie bisher (86), nie alles verlieren.
async function compatBatch(env,sqls,label){
  if(!sqls.length)return;
  try{await env.DB.batch(sqls.map(sql=>env.DB.prepare(sql)))}
  catch(e){console.error('router compat '+label+' batch',e&&e.message);
    for(const sql of sqls){try{await env.DB.prepare(sql).run()}
      catch(e2){console.error('router compat '+label,e2&&e2.message)}}}
}
function compatNormalizeSqls(){
  // 92/4661+96/5062+97/5161-5162: Alt-Text normalisieren, Flags
  // nie zerstoeren, fremdes DB-Admin max Moderator. Wallet
  // (99): gar nicht anfassen - kein Mindestguthaben/Heilen.
  // Laeuft nur bei Dirty-Probe, als ein Batch.
  const flagPos=(c)=>{const t=`lower(trim(CAST(COALESCE(${c},'') AS TEXT)))`;
    return `(typeof(${c}) IN ('integer','real') AND ${c}>0
    OR ${t} IN ('true','yes','ja','on','an','enabled','aktiv','y','active','wahr','t')
    OR ((${t} GLOB '[0-9]*' OR ${t} GLOB '+[0-9]*')
      AND ${t} NOT GLOB '*[^0-9.+eE-]*' AND ${t} NOT GLOB '*[0-9][+-]*'
      AND ${t} NOT GLOB '*.*.*'
      AND length(${t})-length(replace(${t},'e',''))<=1
      AND CAST(${c} AS REAL)>0))`};
  // 97/5161: Haupt-Admin-Name jede Schreibweise (Vollbreite der
  // Buchstaben von mrflammenfurz, Zero-Width, Trenner/Leerzeichen).
  const mainName=compatMainNameSql142(); /* 108/6257 Trenner bleiben, 142/9670 alle Unsichtbar-Zeichen */
  const roleText=`trim(lower(trim(COALESCE(role,''))),'._- ')`;
  const roleNum=(n)=>`((${roleText} GLOB '[0-9]*' OR ${roleText} GLOB '+[0-9]*')
    AND ${roleText} NOT GLOB '*[^0-9.+]*' AND ${roleText} NOT GLOB '*.*.*'
    AND CAST(role AS REAL)=${n})`;
  const superRole=`(${roleText} IN ('superadmin','super-admin','super_admin','super admin','administrator','hauptadmin','haupt-admin','haupt_admin','mainadmin','main_admin','main-admin') OR ${roleNum(3)})`;
  const adminRole=`(${roleText} IN ('admin') OR ${roleNum(2)})`;
  const mainPred=`(${mainName}='mrflammenfurz' AND (${flagPos('is_main_admin')} OR ${flagPos('is_admin')} OR ${superRole} OR ${adminRole}))`;
  const roleCase=`CASE
      WHEN ${mainName}='mrflammenfurz' AND ${superRole} THEN 'superadmin'
      WHEN ${mainName}='mrflammenfurz' AND ${adminRole} THEN 'admin'
      WHEN ${roleText} IN ('mod','moderator') OR ${roleNum(1)} THEN 'moderator'
      WHEN ${roleText} IN ('user','') OR ${roleNum(0)} THEN 'user'
      WHEN ${mainName}<>'mrflammenfurz' AND (${superRole} OR ${adminRole}) THEN 'moderator'
      ELSE 'user' END`; // 137/9109 unbekannte Rolle konvergiert fail-closed
  // 99: Wallet bleibt hier voellig unangetastet.
  return [
   // Rang kanonisch; fremdes DB-Admin max Moderator (auch in der
   // DB), Haupt-Admin-Aliase auf superadmin. Nicht-ASCII-Username
   // (Vollbreite-Variante) nie kappen - app.js entscheidet (NFKC).
   `UPDATE users SET role=${roleCase} WHERE role IS NULL OR role<>${roleCase}`,
   // 134/8866/8867: Admin versteckt DB - nur MrFlammenfurz
   // mit DB-Signal kanonisch superadmin+Flags (Name allein
   // nichts), fremd Flags/admin_mode immer 0 (Rolle max.
   // Moderator oben; admin_mode fremd=Default egal), Bot-Flag exakt TestBot1..50+.invalid.
   `UPDATE users SET role='superadmin',is_admin=1,is_main_admin=1 WHERE ${mainPred}`,
   `UPDATE users SET is_admin=0,is_main_admin=0 WHERE ${mainName}<>'mrflammenfurz' AND (COALESCE(is_admin,0)<>0 OR COALESCE(is_main_admin,0)<>0)`,
   `UPDATE users SET is_admin=CASE WHEN ${flagPos('is_admin')} THEN 1 ELSE 0 END WHERE ${mainName}='mrflammenfurz' AND (typeof(is_admin)<>'integer' OR is_admin NOT IN (0,1))`,
   `UPDATE users SET is_main_admin=CASE WHEN ${flagPos('is_main_admin')} THEN 1 ELSE 0 END WHERE ${mainName}='mrflammenfurz' AND (typeof(is_main_admin)<>'integer' OR is_main_admin NOT IN (0,1))`,
   `UPDATE users SET is_banned=CASE WHEN ${flagPos('is_banned')} THEN 1 ELSE 0 END WHERE typeof(is_banned)<>'integer' OR is_banned NOT IN (0,1)`,
   `UPDATE users SET admin_mode=CASE WHEN admin_mode IS NULL OR trim(CAST(admin_mode AS TEXT))='' THEN 1 WHEN ${flagPos('admin_mode')} THEN 1 ELSE 0 END WHERE ${mainName}='mrflammenfurz' AND (typeof(admin_mode)<>'integer' OR admin_mode NOT IN (0,1))`,
   `UPDATE users SET admin_mode=0 WHERE ${mainName}<>'mrflammenfurz' AND (admin_mode IS NULL OR typeof(admin_mode)<>'integer' OR admin_mode NOT IN (0,1))`, // 137/9109 fremdes admin_mode konvergiert
   `UPDATE users SET is_test_bot=CASE WHEN lower(trim(username)) GLOB 'testbot[0-9]*' AND lower(trim(username)) NOT GLOB 'testbot*[^0-9]*' AND CAST(substr(lower(trim(username)),8) AS INTEGER) BETWEEN 1 AND 50 AND lower(trim(username))='testbot'||CAST(substr(lower(trim(username)),8) AS INTEGER) AND lower(trim(COALESCE(email,'')))=lower(trim(username))||'@flivanto-test.invalid' AND ${flagPos('is_test_bot')} THEN 1 ELSE 0 END WHERE typeof(is_test_bot)<>'integer' OR is_test_bot NOT IN (0,1) OR (is_test_bot=1 AND NOT (lower(trim(username)) GLOB 'testbot[0-9]*' AND lower(trim(username)) NOT GLOB 'testbot*[^0-9]*' AND CAST(substr(lower(trim(username)),8) AS INTEGER) BETWEEN 1 AND 50 AND lower(trim(username))='testbot'||CAST(substr(lower(trim(username)),8) AS INTEGER) AND lower(trim(COALESCE(email,'')))=lower(trim(username))||'@flivanto-test.invalid'))`,
  ];
}
async function ensureCompat(env){
  if(!env.DB) return;
  const st=compatByDb.get(env.DB);
  if(st?.ready) return;
  if(st?.promise) return st.promise;
  // 101/5578: Kern fehlt unheilbar -> 10s ehrlich 503 ohne
  // erneute Probe je Request (Retry im Aufrufer inklusive);
  // Eintritt/Profil/Wallet-Lesen bleiben exempt und laufen.
  const failAt=compatFailByDb.get(env.DB)||0;
  if(Date.now()-failAt<10000)throw new Error('compat core missing (cooldown)');
  const promise=ensureCompatOnce(env)
    .then(ready=>{ // 101: Cooldown-Heilung offen = nicht ready,
      // naechster Request 1 Probe, Heilung nach Cooldown erneut
      if(ready===false)compatByDb.delete(env.DB);
      else{compatByDb.set(env.DB,{ready:true});compatFailByDb.delete(env.DB);}})
    .catch(e=>{compatByDb.delete(env.DB);
      // 103: jeder Compat-Fehler 10s Cooldown statt Probe je
      // Request; der Aufrufer blockiert deswegen nichts mehr.
      compatFailByDb.set(env.DB,Date.now());
      throw e});
  compatByDb.set(env.DB,{promise});
  return promise;
}
async function ensureCompatOnce(env){
  let state;
  try{state=await compatState(env,true)}
  catch(e){// Dirty-Check referenziert Kern-Spalten; fehlen sie,
    // Schema-Probe allein entscheidet (DB-Ausfall wirft hier ehrlich).
    state=await compatState(env,false);state.dirty=true;}
  const missing=state.tablesMissing.length||state.indexMissing.length||state.colsMissing.length;
  if(!missing){ // gesund: 1 Probe (+1 Batch nur bei Alt-Text)
    // 100/5475: Kern-Spalte fehlt, aber nichts Heilbares fehlt
    // (z. B. wallets.coins weg) - ehrlich 503 statt spaeter
    // generisch 500 im Handler (Shop/Wallet).
    if(state.coreMissing.length)
      throw new Error('compat core missing: '+state.coreMissing.join(','));
    if(state.dirty){await compatBatch(env,compatNormalizeSqls(),'normalize');
      // 137/9110: erst ready, wenn Normalisierung konvergiert ist.
      const chk=await compatState(env,true).catch(()=>null);
      if(chk&&chk.dirty)return false;}
    return;
  }
  const lastHeal=compatHealByDb.get(env.DB)||0;
  // 103: Kern fehlt = Heilung nach 60s erneut (transienter
  // DDL-Fehler darf nicht 10 Min. alles blockieren), Wunsch-
  // Spalten/Index weiter 10 Min. Cooldown gegen Sturm.
  if(Date.now()-lastHeal<(state.coreMissing.length?60*1000:10*60*1000)){
    // Unheilbares nicht je Request erneut stuermen.
    if(state.coreMissing.length)throw new Error('compat core missing: '+state.coreMissing.join(','));
    if(state.dirty)await compatBatch(env,compatNormalizeSqls(),'normalize');
    return false; // 101: Heilung offen, nicht fuer immer ready
  }
  compatHealByDb.set(env.DB,Date.now());
  // 137/9101: users fehlt -> DDL unten legt sie an (idempotent)
  // statt dauerhaft 503 auf leerer DB.
  const want=new Set([...state.tablesMissing,...state.indexMissing]);
  // 137/9108: Index gleichen Namens blockiert CREATE TABLE.
  // 138/9202/9203: View gleichen Namens und Junk-Index mit
  // Compat-Index-Namen ebenso droppen (keine Daten).
  await compatBatch(env,[
    ...state.tablesMissing.filter(t=>state.have.has('v:'+t))
      .map(t=>`DROP VIEW IF EXISTS ${t}`),
    ...state.tablesMissing.filter(t=>state.have.has('i:'+t))
      .map(t=>`DROP INDEX IF EXISTS ${t}`),
    ...state.indexMissing.filter(n=>state.have.has('v:'+n))
      .map(n=>`DROP VIEW IF EXISTS ${n}`),
    ...(state.indexJunk138||[]).map(n=>`DROP INDEX IF EXISTS ${n}`),
  ],'drop-junk');
  await compatBatch(env,COMPAT_DDL.filter(d=>want.has(d[0])).map(d=>d[2]),'ddl');
  let after=await compatState(env,false);
  const alters=COMPAT_ADD_COLUMNS
    .filter(([t,n])=>after.have.has('t:'+t)&&!after.have.has(`c:${t}.${n}`))
    .map(([t,n,d])=>`ALTER TABLE ${t} ADD COLUMN ${n} ${d}`);
  await compatBatch(env,alters,'alter');
  try{after=await compatState(env,true)}
  catch(e){after=await compatState(env,false);after.dirty=true;}
  if(after.coreMissing.length)
    throw new Error('compat core missing: '+after.coreMissing.join(','));
  if(after.dirty){await compatBatch(env,compatNormalizeSqls(),'normalize');
    const chk=await compatState(env,true).catch(()=>null);
    if(chk&&chk.dirty)return false;} // 137/9110
  // 101: Index/Spalte trotz Heilung offen (Alt-Duplikat o. ae.) -
  // nicht ready melden, sonst heilt dieses Isolate nie wieder.
  const still=await compatState(env,false);
  if(still.tablesMissing.length||still.indexMissing.length||still.colsMissing.length)
    return false;
}
// Snapshot 90 (4475): Koordinaten nie in Antworten - explizite
// Schluessel rekursiv raus, Koordinatenpaare in Texten redigiert
// (Stadt/grobe Entfernung bleiben). Exportiert fuer Mock-Tests.
const COORD_KEYS=new Set(['latitude','longitude','lat','lon','lng','latlng','lat_lon','coarse_lat','coarse_lon','exact_lat','exact_lon','exact_latitude','exact_longitude','gps_lat','gps_lon','gps_latitude','gps_longitude','coords','coordinates','latlon','lonlat','lat_long','long_lat']); // 95: latlon/lonlat
// 92/4670: Token-Schluessel (center_lat, exactLatitude, gps,
// geolocation) statt nur exakter Namen; 'platform'/'relation'
// bleiben (Token, kein Teilstring). Paare auch mit Leerzeichen,
// beschriftete Einzelwerte (lat: 52.52) ebenfalls raus.
const COORD_TOKENS=new Set(['lat','latitude','lon','lng','longitude','coords','coordinate','coordinates','gps','geolocation','latlng','latlon','lonlat','geo','breitengrad','laengengrad','längengrad','latdeg','londeg','standort','easting','northing','utm','mgrs']); // 93/95+96/5068 DE, 108/6272 UTM/MGRS/Easting
const stripZw=s=>String(s).replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g,''); // 107/6175
const isCoordKey=(k)=>{const s119=stripZw(k.normalize('NFKC')).toLowerCase(); // 103 Fullwidth, 107 Zero-Width
  return COORD_KEYS.has(s119)
  ||stripZw(k.normalize('NFKC')).replace(/([a-z0-9])([A-Z])/g,'$1_$2').toLowerCase().split(/[^a-z0-9]+/)
    .some(t=>COORD_TOKENS.has(t)||/^(lat|lon|lng|latitude|longitude)\d+$/.test(t)) // 108/6272 lat1/lon1
  ||/^[xy][_-]?coord/.test(s119) // 108/6272 x_coord/y_coord
  // 119/7356: lat2value/center2lat/x2coord/coord2x waren Leak.
  ||/^[xy]\d*coord/.test(s119)
  ||/^(lat|lon|lng|latitude|longitude|gps|coord|coords)\d*(value|wert|x|y)$/.test(s119.replace(/[_-]/g,''))
  ||/^(center|position|standort|location|geo)\d*(lat|lon|lng|latitude|longitude)$/.test(s119.replace(/[_-]/g,''))
  // 120/7479: valuelat/breite2grad/laengegrad/nordbreite Leak.
  ||/^(value|wert)\d*(lat|lon|lng|latitude|longitude)$/.test(s119.replace(/[_-]/g,''))
  ||/^(breite|laenge|länge|nord|ost|sued|süd|west)\d*(grad|grade)$/.test(s119.replace(/[_-]/g,''))
  ||/^(nord|ost|sued|süd|west)\d*(breite|laenge|länge)$/.test(s119.replace(/[_-]/g,''))
  // 125/7965: latpro/lonpro/latitudepro/gpslat/coordlat Leak.
  ||/^(lat|lon|lng|latitude|longitude)(pro|plus|max|go|play|live|beta)$/.test(s119.replace(/[\d_-]/g,''))
  ||/^(gps|coord|coords|geo|center|position|standort|location)(lat|lon|lng|latitude|longitude)$/.test(s119.replace(/[\d_-]/g,''))};
const numLike=x=>typeof x==='number'&&Number.isFinite(x)?x
  :(typeof x==='string'&&/^-?\d{1,3}([.,]\d+)?$/.test(x.trim())
    ?Number(x.trim().replace(',','.')):NaN); // 107/6175 String-Koordinaten
const isCoordArray=(v)=>Array.isArray(v)&&(v.length===2||v.length===3)
  &&v.every(x=>Number.isFinite(numLike(x)))
  &&((Math.abs(numLike(v[0]))<=90&&Math.abs(numLike(v[1]))<=180)
     ||(Math.abs(numLike(v[0]))<=180&&Math.abs(numLike(v[1]))<=90));
// 93: verschachteltes Paar nur mit Dezimalen (Spiel-Brett [3,4] bleibt)
// 95: auch GeoJSON-3er [lon,lat,hoehe] und Top-Level-Paar.
const has2Decimals=x=>(typeof x==='number'||typeof x==='string')&&/[.,]\d{2,}/.test(String(x)); // 107 String-Paar
const isDecimalCoordArray=(v)=>isCoordArray(v)
  &&(has2Decimals(v[0])||has2Decimals(v[1])); // 103/5777 [52.52,13] war Leak (Brett [3,4] bleibt)
const LOCATION_KEYS=new Set(['location','center','point','pos','geo','position','coordinates','coords','geo_point','geopoint','latlng','lat_lon','standort','ort','adresse','address']); // 96/5068, 101 pos
const AMBIG_COORD_KEYS=new Set(['breite','laenge','länge','long','ort','standort']); // nur Zahlenwert
const isCoordObject=(v)=>!!v&&typeof v==='object'&&!Array.isArray(v)
  &&((typeof v.x==='number'&&typeof v.y==='number'
      &&(has2Decimals(v.x)||has2Decimals(v.y))
      &&Math.abs(v.x)<=90&&Math.abs(v.y)<=180)
     ||Object.keys(v).some(k=>isCoordKey(k)));
const COORD_PAIR=/-?\d{1,3}[.,]\d{2,}(?:\s*[,;/|:_]\s*|\s+)-?\d{1,3}[.,]\d{2,}/g; // 102/5675 auch |/:/_ wie chatrooms
const COORD_PAIR1=/-?\d{1,3}[.,]\d+\s*[,;]\s*-?\d{1,3}[.,]\d+/g; // 96/5068 52.5, 13.4
const COORD_NE=/\b[NS]\s*-?\d{1,3}[.,]\d+\s*[, ]\s*[EW]\s*-?\d{1,3}[.,]\d+|\b-?\d{1,3}[.,]\d+\s*[NS]\b\s*[, ]\s*-?\d{1,3}[.,]\d+\s*[EW]\b/gi; // 96/5068 N52.52 E13.40
const COORD_LABELED=/\b(?:lat|latitude|lon|lng|longitude|gps|breitengrad|längengrad|laengengrad|breite|länge|laenge)\b["']?\s*[:=]?\s*-?\d{1,3}(?:[.,]\d+)?/gi; // 109/6374 auch JSON-String "{\"lat\":52.52}
const COORD_DMS=/\b\d{1,3}°\s*\d{1,2}(?:[.,]\d+)?\s*['′]?(?:\s*\d{1,2}(?:[.,]\d+)?\s*["″])?\s*[NSEW]\b/gi;
const COORD_DEGREE=/\b-?\d{1,3}[.,]\d{2,}\s*°\s*[NSEW]\b/gi; // 95: 52.52° N
const COORD_GEOHASH=/\b(?:(?:geohash|what3words|w3w)\s*[:=]?\s*[a-z0-9][a-z0-9+.]{4,}|(?:standort|location|ort)\s*[:=]\s*(?:[0-9bcdefghjkmnpqrstuvwxyz]{6,}|[a-z]+\.[a-z]+\.[a-z]+))\b/gi; // 101/5574, 102/5675 w3w-Punktform
const COORD_GEO_URI=/\bgeo:\s*-?\d+(?:[.,]\d+)?\s*[,;]\s*-?\d+(?:[.,]\d+)?[^\s]*/gi;
// 100/5473: Plus-Code nur als eigenes Token (nicht in Base64:
// dort steht '+' mitten im Strom, das alte Muster zerstoerte
// ~6% grosser Base64-Werte in JSON-Antworten, z. B. data_url).
const COORD_PLUS=/(?<![A-Za-z0-9+/=])[23456789CFGHJMPQRVWX]{4,8}\+[23456789CFGHJMPQRVWX]{2,3}(?![A-Za-z0-9+/=])/gi;
const BASE64_KEY=/base64|data_url|avatar_data|banner_data|photo_data|image_data/i;
const isBase64Value=v=>typeof v==='string'&&v.length>=64
  &&/^(data:[a-z0-9.+-]+\/[a-z0-9.+-]+;base64,)?[A-Za-z0-9+/]+={0,2}$/.test(v);
const isXYObject=(v)=>!!v&&typeof v==='object'&&!Array.isArray(v)
  &&Object.keys(v).every(k=>['x','y','z','label','name','title','type'].includes(k)) // 111/6577 {x,y,label}
  &&Number.isFinite(numLike(v.x))&&Number.isFinite(numLike(v.y)) // 107 String-x/y
  &&(has2Decimals(v.x)||has2Decimals(v.y)) // 103/5777 {x:52.52,y:13}
  &&((Math.abs(numLike(v.x))<=90&&Math.abs(numLike(v.y))<=180)
     ||(Math.abs(numLike(v.x))<=180&&Math.abs(numLike(v.y))<=90)); // 102/5674 {x,y}
// 111/6577: Paar+Label ([52.52,13.405,'home']) und Singleton-
// Paar ([[52.52],[13.405]]) sind Koordinaten, kein Spielstand.
const isCoordPairPlus=(v)=>Array.isArray(v)&&v.length>2
  &&isDecimalCoordArray([v[0],v[1]])
  &&v.slice(2).every(x=>typeof x==='string'||typeof x==='boolean'||x===null
    ||(typeof x==='number'&&Number.isFinite(x)));
const isSingletonCoordPair=(v)=>Array.isArray(v)&&v.length===2
  &&v.every(x=>Array.isArray(x)&&x.length===1)
  &&isDecimalCoordArray([v[0][0],v[1][0]]);
// 124/7865: Alt-SDP-Textkanal normalisieren, ohne echte
// Browser-SDP zu zerstoeren: a=x-<custom> faellt weg,
// ssrc label/mslabel + mid/msid/ice-ufrag/ice-pwd nur als
// Token(s) (Satz-Text dahinter wird abgeschnitten).
// 125/7966: Whitelist aller SDP-Zeilen - unbekannte a=-
// Zeilen (a=note:/a=foo: Satz-Text) und Text in fmtp/
// rtpmap/group/ice-options/setup/ssrc-group/msid-semantic/
// fingerprint/rtcp-fb/m=/b=/t=/k=/z=/r= sowie kaputte
// a=candidate-Zeilen waren gespeicherter + gelieferter
// Text-Kanal. Echte Browser-SDP (Chrome/Firefox/Safari)
// bleibt byte-gleich; Alt-Zeilen fallen hier weg und
// werden beim Schreiben ehrlich 400 (sdpLineBad125).
const SDP_FLAG_ATTRS125=new Set(['sendrecv','sendonly','recvonly',
  'inactive','rtcp-mux','rtcp-rsize','end-of-candidates',
  'extmap-allow-mixed','bundle-only','ice-lite','ice-mismatch',
  'rtcp-unicast','record','inactive','actpass']);
const candAddrOk125=a=>/^(?:\d{1,3}\.){3}\d{1,3}$/.test(a)
    &&a.split('.').every(o=>Number(o)<=255)
  ||/^[0-9a-fA-F:]*:[0-9a-fA-F:]+$/.test(a) // IPv6
  ||/^[A-Za-z0-9-]+\.local$/.test(a); // mDNS-Hostname
const candLineOk125=t=>{
  const m=/^candidate:([A-Za-z0-9+/=_-]{1,64}) ([12]) (udp|tcp) (\d{1,10}) (\S+) (\d{1,5}) typ (host|srflx|prflx|relay)(.*)$/i.exec(t.trim());
  if(!m||!candAddrOk125(m[5])||Number(m[6])>65535)return false;
  const rest=(m[8]||'').trim(); if(!rest)return true;
  const parts=rest.split(/\s+/);
  if(parts.length%2!==0)return false;
  const valOk=(k,v)=>k==='raddr'?candAddrOk125(v)
    :['rport','generation','network-id','network-cost'].includes(k)
      ?/^\d{1,10}$/.test(v)
    :k==='tcptype'?/^(active|passive|so)$/i.test(v)
    :/^[A-Za-z0-9+/=_-]{1,256}$/.test(v);
  return parts.every((p,i)=>i%2===1
    ||(/^(raddr|rport|tcptype|generation|ufrag|network-id|network-cost|foundation)$/i.test(p)
      &&valOk(p.toLowerCase(),parts[i+1])));};
const sdpLineOk125=line=>{
  const t=line.trim();
  if(t==='')return true;
  if(/^v=0$/.test(t))return true;
  if(/^o=- \d+ \d+ IN IP[46] \S+$/.test(t))return true;
  if(t==='s=-')return true;
  if(/^t=\d+ \d+$/.test(t))return true;
  if(/^c=IN IP[46] \S+$/.test(t))return true;
  if(/^m=(audio|video|application|text|message) \d{1,5} [A-Za-z0-9/_-]+( [A-Za-z0-9/_-]+)*$/.test(t)
     &&t.split(/\s+/).slice(3).every(f=>/^\d+$/.test(f)
       ||/^(webrtc-datachannel|sctp)$/i.test(f)))return true;
  if(/^b=(AS|TIAS|CT|RR|RS):\d+$/.test(t))return true;
  if(!t.startsWith('a='))return false; // i/u/e/p/k/z/r = Text
  const body=t.slice(2);
  const name=(body.split(':')[0]||'').toLowerCase();
  if(SDP_FLAG_ATTRS125.has(body.toLowerCase()))return true;
  switch(name){
    case 'group':return /^a=group:(BUNDLE|LS)( [A-Za-z0-9_-]{1,64})+$/i.test(t);
    case 'msid-semantic':return /^a=msid-semantic: WMS( [A-Za-z0-9+/=_-]{1,128}|\s\*)?$/.test(t);
    case 'mid':return /^a=mid:[A-Za-z0-9_-]{1,64}$/.test(t);
    case 'msid':return /^a=msid:[A-Za-z0-9+/=_-]{1,128}( [A-Za-z0-9+/=_-]{1,128})?$/.test(t);
    case 'ice-ufrag':case 'ice-pwd':
      return /^a=ice-(ufrag|pwd):[A-Za-z0-9+/]{4,256}$/.test(t);
    case 'ice-options':return /^a=ice-options:(trickle|renomination)( (trickle|renomination))*$/.test(t);
    case 'setup':return /^a=setup:(actpass|active|passive|holdconn)$/.test(t);
    case 'fingerprint':
      return /^a=fingerprint:(sha-1|sha-224|sha-256|sha-384|sha-512|md5) ([0-9A-Fa-f]{2}:){7,63}[0-9A-Fa-f]{2}$/.test(t);
    case 'rtpmap':
      return /^a=rtpmap:\d{1,3} [A-Za-z0-9][A-Za-z0-9._-]*\/\d+(\/\d+)?$/.test(t);
    case 'fmtp':{const m=/^a=fmtp:\d{1,3} (\S.*)$/.exec(t);
      // red (111/111) / telephone-event (0-15) ohne =/; echt.
      if(m&&(/^[0-9]+(\/[0-9]+)+$/.test(m[1])
        ||/^[0-9]+(-[0-9]+)?(,[0-9]+(-[0-9]+)?)*$/.test(m[1])))return true;
      return !!m&&/[;=]/.test(m[1])
        &&m[1].split(/\s+/).every(x=>/^[A-Za-z0-9._-]+(=[A-Za-z0-9._:/-]*)?;?$/.test(x)
          ||/^[A-Za-z0-9._-]+(=[A-Za-z0-9._:/-]*)?(;[A-Za-z0-9._-]+(=[A-Za-z0-9._:/-]*)?)+;?$/.test(x));}
    case 'rtcp-fb':
      return /^a=rtcp-fb:(\d{1,3}|\*) (nack( pli|rpsi)?|pli|fir|transport-cc|goog-remb|ccm( fir| tmmbr)?|trr-int \d+)$/.test(t);
    case 'ssrc':
      return /^a=ssrc:\d+ (cname|mslabel|label):[A-Za-z0-9+/=_-]{1,128}$/.test(t)
        ||/^a=ssrc:\d+ msid:[A-Za-z0-9+/=_-]{1,128}( [A-Za-z0-9+/=_-]{1,128})?$/.test(t);
    case 'ssrc-group':
      return /^a=ssrc-group:(FID|FEC|FEC-FR|SIM|DDP)( \d+)+$/i.test(t);
    case 'candidate':return candLineOk125(body);
    case 'rtcp':return /^a=rtcp:\d{1,5}( IN IP[46] \S+)?$/.test(t);
    case 'extmap':
      return /^a=extmap:\d+(\/(sendonly|recvonly|sendrecv|inactive))? (urn:[A-Za-z0-9:._-]+|https?:\/\/\S+)( [A-Za-z0-9._-]+=[A-Za-z0-9._/-]+)*$/.test(t);
    case 'rid':return /^a=rid:[A-Za-z0-9_-]+ (send|recv)( [A-Za-z0-9._-]+=[A-Za-z0-9._:;,/-]+)*$/.test(t);
    case 'simulcast':
      return /^a=simulcast:(send|recv) [A-Za-z0-9~;,_-]+( (send|recv) [A-Za-z0-9~;,_-]+)?$/.test(t);
    case 'sctp-port':case 'max-message-size':case 'ptime':
    case 'maxptime':case 'framerate':
      return new RegExp('^a='+name+':\\d+(\\.\\d+)?$').test(t);
    case 'crypto':
      return /^a=crypto:\d+ [A-Za-z0-9_]+ inline:[A-Za-z0-9+/=|_-]+( [A-Za-z0-9._-]+=[A-Za-z0-9._/-]+)*$/.test(t);
    case 'tls-id':case 'control':case 'content':case 'direction':
    case 'connection':case 'range':case 'orient':case 'type':
      return new RegExp('^a='+name+':[A-Za-z0-9._/-]{1,128}$').test(t);
    case 'framesize':return /^a=framesize:\d+ \d+-\d+$/.test(t);
    case 'imageattr':
      return /^a=imageattr:\d+ (send|recv) \[x=\d+(,\d+)?,y=\d+(,\d+)?(,sar=\d+(\.\d+)?:\d+(\.\d+)?)?\]( (send|recv) \[x=\d+(,\d+)?,y=\d+(,\d+)?(,sar=\d+(\.\d+)?:\d+(\.\d+)?)?\])?$/.test(t);
    case 'source-filter':
      return /^a=source-filter:(incl|excl) (IN) IP[46] \S+ \S+$/.test(t);
    default:return false;}};
// Schreiben: jede nicht-konforme Zeile ehrlich 400.
const sdpLineBad125=line=>line.trim()!==''&&!sdpLineOk125(line);
const scrubSdpLine124=line=>{
  if(/^a=x-/i.test(line))return '';
  if(/^a=ssrc:\d+ (label|mslabel):/.test(line))
    return line.replace(/^(a=ssrc:\d+ (?:label|mslabel):)(\S+).*$/,'$1$2');
  if(/^a=(mid|ice-ufrag|ice-pwd):/.test(line))
    return line.replace(/^(a=(?:mid|ice-ufrag|ice-pwd):)(\S+).*$/,'$1$2');
  if(/^a=msid:/.test(line))
    return line.replace(/^(a=msid:\S+(?: \S+)?).*$/,'$1');
  // 125/7966: Alt-Zeilen ausserhalb der Whitelist nie roh
  // ausliefern (a=note:/fmtp-Satz/kaputte candidate u. a.).
  if(!sdpLineOk125(line))return '';
  return line;};
export function scrubCoordinates(value,depth=0){
 // 109/6374: Tiefenlimit - Deep-Nesting warf RangeError und
 // scrubJsonResponse reichte die Antwort dann ungescrubbt durch.
 if(depth>64)return '[Standort entfernt]';
 if(isXYObject(value))return '[Standort entfernt]';
 if(Array.isArray(value)){
   if(isDecimalCoordArray(value)||isCoordPairPlus(value)
     ||isSingletonCoordPair(value))return '[Standort entfernt]'; // 111/6577
   return value.map(v=>
     isDecimalCoordArray(v)?'[Standort entfernt]':scrubCoordinates(v,depth+1));}
 if(value&&typeof value==='object'){
   const out={};
   for(const [k,v] of Object.entries(value)){
     const lk=stripZw(k.normalize('NFKC')).replace(/([a-z0-9])([A-Z])/g,'$1_$2').toLowerCase(); // 103 Fullwidth, 107 Zero-Width
     // 95: Geo-/GPS-Flags (boolean) und Spiel-Brett-center
     // [3,4] bleiben, echte Koordinatenwerte fallen raus.
     const coordKey=(isCoordKey(k)||AMBIG_COORD_KEYS.has(lk))
       &&typeof v!=='boolean'
       &&(!AMBIG_COORD_KEYS.has(lk)||typeof v==='number'||isCoordObject(v)||isCoordArray(v));
     // 101/5574: Adress-/Standort-Felder auch als Text/Objekt
     // raus (home_address/exactLocation/user_location/location_
     // data/geohash/what3words); location_updated_at bleibt.
    const locKey=lk==='location'||lk.endsWith('_location')
      ||(lk.startsWith('location_')&&lk!=='location_updated_at') // 108 Zeitstempel bleibt
      ||lk==='place'||lk.startsWith('place_') // 108/6272 location_name/place_name
       ||['venue','venue_name','current_city','home_city','wohnstadt','heimatstadt','position_text','standort_text','wohnort','heimatort','aufenthaltsort','lokation','ortung','grid_reference','os_grid_ref','utm_zone','home_town','current_town','home_village','birth_place','birthplace','wohn_gemeinde','heimat_gemeinde','stadtteil','district','neighborhood','neighbourhood','quarter','residence_city','living_city','coordinates_text','geo_text','current_position','last_position','gps_position','exact_position','city_name','stadt_name','koordinaten','koordinate','standortdaten','gpsdaten','geodaten','positionsdaten','adressdaten','locationdata','coord_data'].includes(lk) // 113 cityName/koordinaten/*daten // 112 Stadtteil
       ||(lk.endsWith('_city')&&lk!=='show_city') // 113 user_city/profile_city raus, city (grob, Swipe) + show_city-Flag bleiben
       ||lk==='stadt' // 115/6978 kein Handler nutzt stadt (city bleibt grob Swipe/eigene)
       ||/^(position|pos)_[xy]$/.test(lk) // 113 position_x/pos_y
       ||/(?:^|_)(?:town|village|gemeinde)$/.test(lk) // 111/6576
       ||lk==='location_data'||lk==='location_info'
       ||/(?:^|_)(?:city|stadt|town|village|gemeinde|district|stadtteil|wohnort|heimatort|aufenthaltsort|venue|place|position|ort|location|standort)(?:_(?:name|label|text|display|formatted))+$/.test(lk) // 114/6876 wohnort_name/city_label/position_label
       ||['stadtname','ortsname','wohnortname','heimatortname','cityname','townname'].includes(lk.replace(/_/g,'')) // 114/6876 Komposita ohne Trenner
       ||['w3w','plus_code','pluscode','open_location_code','olc',
          'geohash','what3words','what_3_words','three_words',
          'grid_ref','gridref','os_grid','map_ref','mgrs_ref'].includes(lk) // 106/6072, 109 Grid-Ref
       ||lk.split('_').some(t=>['address','adresse','geohash','what3words'].includes(t))
       // 117/7173: whereabouts/Bewegungs-/Aufenthaltsdaten +
       // wohnstadt_name (Stadt-Kompositum) gingen roh durch.
       ||['whereabouts','bewegungsdaten','bewegungsprofil',
          'aufenthaltsdaten','standortverlauf','location_history',
          'locationhistory','wohnstadt_name','heimatstadt_name']
          .includes(lk)
       ||/(?:^|_)(?:wohnstadt|heimatstadt)(?:_(?:name|label|text|display|formatted))+$/.test(lk)
       // 118/7273: Ziffern-Infix (wohnstadt2/stadt2name/
       // city2name/ort2name/standort2/location2/whereabouts2/
       // bewegungs2daten gingen roh durch).
       ||['wohnstadt','heimatstadt','stadtname','cityname',
          'ortname','ortsname','standort','location','gps',
          'coords','whereabouts','bewegungsdaten','wohnort',
          'heimatort','aufenthaltsort'].includes(lk.replace(/\d+/g,''))
       // 119/7356: standort2name/home2city/wohnort2name/
       // venue2name/position2name gingen roh durch (city
       // grob Swipe + show_city-Flag bleiben).
       ||['standortname','locationname','gpsname','positionname',
          'venuename','placename','wohnortname','heimatortname',
          'aufenthaltsortname','homecity','currentcity','usercity',
          'profilecity','mycity','wohnstadtname','heimatstadtname']
          .includes(lk.replace(/[\d_]/g,''))
       // 120/7479: profilelocation/gpsposition/home2town Leak
       // (username bleibt: user nur ohne name-Suffix).
       ||/^(profile|account|member|gps|standort|location|track|city|stadt|ort|geo|position)(location|standort|position|gps|track|town|city|stadt|ort)$/.test(lk.replace(/[\d_]/g,''))
       ||/^(home|my|current|user|profile)(town|village|gemeinde|location|standort|position|gps|track)$/.test(lk.replace(/[\d_]/g,''))
       // 123/7764: wohnortpro/heimatpro/venuepro-Schluessel Leak.
       ||/^(wohnort|heimatort|aufenthaltsort|wohnstadt|heimatstadt|heimat|umgebung|naehe|nähe|koordinaten|venue|place|district|stadtteil|town|village|gemeinde)(pro|plus|max|go|play|live|beta)$/.test(lk.replace(/[\d_]/g,''))
       // 125/7965: citypro/ortpro/homepro/stadtpro/standortpro/
       // locationpro/gpspro/positionpro gingen roh durch
       // (city grob Swipe + show_city bleiben).
       ||/^(city|ort|home|stadt|standort|location|gps|position|geo|track|adresse|address|anschrift)(pro|plus|max|go|play|live|beta)$/.test(lk.replace(/[\d_]/g,''));
     // 106/6072: exakte Distanz ist Standort (Triangulation),
     // nur Bucket-Label + eigene max_distance_km-Einstellung bleiben.
    const distKey=(['distance_km','distance_m','distance_metres',
       'distance_meters','exact_distance','dist_km','dist_m','dist',
       'entfernung_km','entfernung_m','distance_in_km','distance_in_m',
       'nearby_km','nearby_m','km_away','meters_away','metres_away',
       'away_km','away_m','away','range_km','range_m',
       // 117/7173: miles_away/entfernung_in_km/naehe_km/
       // nearby_distance_km/distanz_in_km/away_miles exakt.
       'miles_away','away_miles','entfernung_in_km',
       'entfernung_in_m','distanz_in_km','distanz_in_m',
       'distance_in_miles','naehe_km','naehe_m','nähe_km',
       'nearby_distance_km','nearby_distance_m'].includes(lk) // 107/6175, 108/6274 dist/away/range
       ||['entfernungkm','distancekm','milesaway','awaymiles','entfernungm','distancem','distanzkm','kmaway','awaykm'].includes(lk.replace(/[\d_]/g,'')) // 118/7273, 119/7356 km2away/away2km
       ||/^(naehe|nähe|nearby|dist|range|proximity|luftlinie|entfernung|distanz|distance)(km|m|miles|meters|metres)$/.test(lk.replace(/[\d_]/g,'')) // 120/7479 naehe2km/nearbykm/dist2km
       // 125/7965: distanzpro/entfernungpro/distancepro/
       // naehepro_km/kmpro exakte Distanz roh durch.
       ||/^(distanz|entfernung|distance|naehe|nähe|nearby|luftlinie|proximity|range|away|km|miles|meters|metres)(pro|plus|max|go|play|live|beta)(km|m|miles|meters|metres)?$/.test(lk.replace(/[\d_]/g,''))
       ||((lk==='distance'||lk==='entfernung')
         &&(typeof v==='number'
           ||(typeof v==='string'&&/^-?\d+([.,]\d+)?\s*(km|m|metern?|kilometern?)?$/i.test(v.trim())))) // 108/6274 '2.3 km' exakt
       ||((lk==='distance_bucket'||lk==='entfernung_bucket')
         &&(typeof v==='number'
           ||(typeof v==='string'&&/^-?\d+([.,]\d+)?\s*(km|m)?$/i.test(v.trim()))))
       // 109/6374: Distanz als Text/Label/Wert + Distanz/Luftlinie
       // (distance_text '2,3 km' ging roh durch); Bucket-Label mit
       // 'unter 5 km'/'5-10 km' bleibt (kein exakter Zahlenwert).
       ||(/^(distance|entfernung|distanz|luftlinie|proximity|nearby|away|range)([-_](text|label|display|formatted|value|km|m|meters?|metres?|distance|away|entfernt))?$/.test(lk) // 111/6576 distanceAway
         &&(typeof v==='number'
           ||(typeof v==='string'&&/^(ca\.|circa|approx\.?|about|ungefähr|ungefaehr|~)?\s*-?\d+([.,]\d+)?\s*(km|m|metern?|kilometern?|miles?)?(\s+(entfernt|away|von dir|von hier))?$/i.test(v.trim())))) // 110/6474 ca.-Text/nearby/away/range exakt raus, Bucket bleibt
       ||(['km','meters','metres','meter','miles','mile','yards'].includes(lk)
         &&(typeof v==='number'||(typeof v==='string'&&/^-?\d+([.,]\d+)?$/.test(v.trim())))))
       &&typeof v!=='boolean'&&v!==null; // Bucket-Label ('unter 5 km')/max_distance_km bleiben
     // 102/5674: Strasse/Anschrift/Wohnadresse nie raus;
     // position/home nur als Adresse/Koordinaten raus
     // (numerische Queue-/Spiel-Position und Bereich 'home'
     // ohne Ziffer bleiben).
     const addrKey=lk.split('_').some(t=>['street','strasse','straße','anschrift','wohnadresse','residence','plz','postal','zip','hausnummer'].includes(t))
       ||['postalcode','zipcode','housenumber','wohnanschrift','heimadresse','privatadresse','wohnadresse2'].includes(lk.replace(/_/g,'')) // 103/5777, 108/6272 Komposita
       ||/(anschrift|adresse)$/.test(lk.replace(/_/g,''))
       ||['addresstext','homeaddress','streetname','strassename','postalcode','plzstadt','zipcode'].includes(lk.replace(/[\d_]/g,'')); // 119/7356 address2text/home2address/street2name/postal2code
     const posKey=(lk==='position'||lk.endsWith('_position')
       ||lk==='home'||lk.endsWith('_home')
       ||['wohnort','heimatort','aufenthaltsort','loc','locate',
          'ortung','lokation'].includes(lk)) // 107/6175 nur mit Ziffer/Objekt
       &&(isXYObject(v)||isCoordObject(v)||isDecimalCoordArray(v)
          ||(typeof v==='string'&&/\d/.test(v))
          // 115/6978: home:{city:...} war Standort-Objekt ohne Ziffer.
          ||(v&&typeof v==='object'&&!Array.isArray(v)
             &&Object.keys(v).some(k=>['city','stadt','location','standort','ort','address','adresse','plz','zip'].includes(k.toLowerCase()))));
     const locVal=addrKey&&typeof v!=='boolean'&&v!==null
       ||posKey||isXYObject(v)
       ||(locKey&&typeof v!=='boolean'&&v!==null)
       ||(LOCATION_KEYS.has(lk)
       &&(isDecimalCoordArray(v)||isCoordObject(v)
          ||((lk==='standort'||lk==='ort')&&(isCoordArray(v)
             ||(v&&typeof v==='object'&&typeof v.x==='number'&&typeof v.y==='number'
                &&Math.abs(v.x)<=90&&Math.abs(v.y)<=180)))));
     const keyIsPair=/^-?\d{1,3}[.,]\d+\s*[,;]\s*-?\d{1,3}[.,]\d+$/.test(k.trim());
     // 105/5977: rohe IP nie in Antworten (nur IP-Hash darf
     // bleiben, Firewall-Status). Felder + Werte unten.
     const ipKey=(['ip','ip_address','client_ip','remote_addr',
       'remote_address','cf_connecting_ip','x_forwarded_for',
       'forwarded_for','user_ip','login_ip','last_ip',
       'ipaddress','ipaddr','ipv4','ipv6','remote_ip'].includes(lk) // 109/6372
       ||(lk.split('_').includes('ip')&&lk!=='ip_hash'&&lk!=='iphash')
       ||['clientip','remoteip','userip','loginip','lastip',
          'ipadresse','hostip'].includes(lk.replace(/_/g,''))
       ||['clientip','remoteip','userip','loginip','lastip',
          'ipaddress','ipadresse','hostip'].includes(lk.replace(/\d+/g,''))
       ||/^(ip|client|remote|user|login|last|host|cfconnecting)(ip|addr|address|client)$/.test(lk.replace(/[\d_]/g,''))) // 120/7479 ip2client/remote2addr
       &&typeof v!=='boolean'&&v!==null;
     if(!coordKey&&!locVal&&!keyIsPair&&!ipKey&&!distKey){
      // 109/6374: Koordinaten/IP auch im Schluessel ('pos 52.52,13.40').
      // 117/7173: Dezimalzahl mit >=4 Stellen im Key ist
      // eine Koordinaten-Komponente (52.5200_me), im Wert
      // bleibt sie (Betrag/Version moeglich).
      const outKey=(/°|\d[.,]\d|(?:\d{1,3}\.){3}\d{1,3}|::|\b(lat|lon|gps|standort|location)\b/i.test(k)
        ?scrubCoordinates(k,depth+1):k)
        .replace(/-?\d{1,3}[.,]\d{4,}/g,'[Standort entfernt]');
      out[outKey]=(BASE64_KEY.test(k)||isBase64Value(v))&&typeof v==='string'
        ?v:scrubCoordinates(v,depth+1);}} // 100/5473 Base64 nie anfassen
   return out;}
 if(typeof value==='string'){
   if(isBase64Value(value))return value; // 100/5473
   // 121/7581: WebRTC-SDP/ICE ist kein Text-Kanal, sondern der
   // Anruf selbst - der IP-Scrubber zerstoerte a=candidate-/
   // o=/c=-IPs in Dating-/Live-Signalen, der Peer bekam
   // '[IP entfernt]' statt der Adresse und Video/Audio ging
   // nie. Nur echte SDP- (v=0) / Candidate-Strings, nur IPs
   // auf candidate/o/c-Zeilen schuetzen; Rest der SDP (Text,
   // Koordinaten in anderen Zeilen) wird weiter gescrubbt.
   const rtc121=[];let src121=value;
   // 122/7687: Alt-Signale mit Text in SDP s=/i=/u=/e=/p=-Zeilen
   // (Session-Name/Info/URI/Mail/Telefon = Text-Kanal) nie roh
   // ausliefern - s= wird '-' (Standard), Rest faellt weg.
   if(/^v=0\r?\n/.test(value))
     src121=value.split(/(\r?\n)/).map(line=>
       /^s=/.test(line)?'s=-':/^[iuep]=/.test(line)?''
       :/^a=label:/i.test(line)?'' // 123/7765 Alt-Textkanal
       :/^o=\S+ /.test(line)?line.replace(/^o=\S+ /,'o=- ')
       :scrubSdpLine124(line)).join(''); // 123 o=<Name> nie roh, 124 a=x-/label/mid/msid
   // 122/7687: Live-Signale liefern payload als JSON-String
   // ({"sdp":"v=0\\r\\n...a=candidate:...IP..."}) - der 121-
   // Schutz griff nur bei rohem SDP-String, Live-IPs wurden
   // weiter durch '[IP entfernt]' ersetzt (Live-Anruf kaputt).
   // Gleiche Zeilen-Logik auf der escapten Form.
   if(/"(sdp|candidate)"\s*:\s*"(v=0|candidate:)/.test(value)){
     src121=value.split(/(\\r\\n|\\n|\r?\n)/).map(line=>{
       if(/^s=/.test(line))return 's=-';
       if(/^[iuep]=/.test(line)||/^a=label:/i.test(line))return ''; // 123/7765
       if(/^o=\S+ /.test(line))line=line.replace(/^o=\S+ /,'o=- ');
       line=scrubSdpLine124(line); // 124 Alt-Textkanal auch JSON-Form
       // 124/7865: a=rtcp:<port> IN IP4 <ip> ist echte Browser-
       // SDP - IP-Schutz fehlte, Scrubber machte [IP entfernt]
       // daraus und der Peer konnte die SDP nicht mehr parsen.
       if(!/^(a=candidate:|candidate:|[oc]=IN IP[46] |a=rtcp:\d+ IN IP[46] |o=- \S+ \d+ IN IP[46] |\{?"candidate"\s*:\s*"candidate:)/.test(line))return line;
       return line.replace(/(?<![0-9A-Za-z.])(?:\d{1,3}\.){3}\d{1,3}(?![0-9.])|(?<![0-9A-Za-z:])(?:[0-9a-fA-F]{0,4}:){2,7}[0-9a-fA-F]{0,4}(?![0-9A-Za-z_:])/g,
         m=>{if(m.includes('.')&&!m.split('.').every(o=>Number(o)<=255))return m;
           rtc121.push(m);return '\uE000'+(rtc121.length-1)+'\uE001';});}).join('');
   }else if(/^v=0\r?\n/.test(value)||/^candidate:[A-Za-z0-9+/=_-]+ \d+ (udp|tcp) /i.test(value)){
     src121=src121.split(/(\r?\n)/).map(line=>{
       if(!/^(a=candidate:|candidate:|[oc]=IN IP[46] |a=rtcp:\d+ IN IP[46] |o=- \S+ \d+ IN IP[46] )/.test(line))return line; // 124 a=rtcp-IP bleibt
       return line.replace(/(?<![0-9A-Za-z.])(?:\d{1,3}\.){3}\d{1,3}(?![0-9.])|(?<![0-9A-Za-z:])(?:[0-9a-fA-F]{0,4}:){2,7}[0-9a-fA-F]{0,4}(?![0-9A-Za-z_:])/g,
         m=>{if(m.includes('.')&&!m.split('.').every(o=>Number(o)<=255))return m;
           rtc121.push(m);return '\uE000'+(rtc121.length-1)+'\uE001';});}).join('');}
   // 102/5675: Unicode-Koordinaten wie chatrooms normalisieren
   // (Fullwidth-/arabische Ziffern, Unicode-Minus, Fullwidth-
   // Punkt/Doppelpunkt gingen sonst roh durch).
   return src121
   .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g,'') // 111/6578 Zero-Width im Paar
   .replace(/[\uff01-\uff5e]/g,c=>String.fromCharCode(c.charCodeAt(0)-0xfee0)) // 111 Fullwidth-ASCII (ｌａｔ=)
   .replace(/&#x([0-9a-f]{1,6});?/gi,(m,h)=>{const n=parseInt(h,16);
     return (n>=48&&n<=57)||[32,44,45,46,58].includes(n)?String.fromCodePoint(n):m}) // 107/6176 nur Ziffern/./, (kein Markup erzeugen)
   .replace(/&#(\d{1,7});?/g,(m,d)=>{const n=+d;
     return (n>=48&&n<=57)||[32,44,45,46,58].includes(n)?String.fromCodePoint(n):m})
   .replace(/(\d)%2e(\d)/gi,'$1.$2').replace(/(\d)%2c(?=\s*-?\d)/gi,'$1,') // 107 URL-kodiert
   .replace(/\b(lat|latitude|lon|lng|longitude|gps)(%3d|%3a)/gi,'$1=') // 109 lat%3D52.52
   .replace(/[\u2212\u2010-\u2015\ufe58\ufe63\uff0d]/g,'-')
   .replace(/[\uff10-\uff19]/g,c=>String(c.charCodeAt(0)-0xff10))
   .replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-0x0660))
   .replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-0x06f0))
   .replace(/[\uff0e\u3002\u00b7\u066b]/g,'.') // 108/6273 arab. Dezimal
   .replace(/[\uff0c\u060c\u3001]/g,',') // 108/6273 Fullwidth-/arab. Komma
   .replace(/\uff1a/g,':')
   .replace(/\b(?:[^\s,;]{2,}(?:straße|strasse|str\.|weg|platz|allee|gasse|ring|damm|ufer|markt)|(?:[A-ZÄÖÜ][a-zäöüß-]+\s+)?(?:straße|strasse|str\.|weg|platz|allee|gasse|ring|damm|ufer|markt))\s+\d{1,4}[a-z]?\b/gi,'[Adresse entfernt]') // 106/6072, 111/6578 Am Markt 5
   .replace(/\b\d{5}\s+[A-ZÄÖÜ][a-zäöüß-]{2,}\b/g,'[Adresse entfernt]') // 106/6072 PLZ+Stadt
   .replace(/\b(?:ca\.|circa|ungefähr|ungefaehr|~)?\s*-?\d+(?:[.,]\d+)?\s*(?:km|m|metern?|kilometern?|miles?)\s+(?:entfernt|away|weit[-\s]weg|von[-\s]dir(?: entfernt)?|von[-\s]mir(?: entfernt)?|von[-\s]hier(?: entfernt)?)\b/gi,'[Entfernung entfernt]') // 111/6578, 119/7357, 120/7479 weit-weg
   .replace(/\b(?:ca\.|circa|ungefähr|ungefaehr|~)?\s*\d+(?:[.,]\d+)?\s*(?:km|m|metern?|kilometern?|miles?)\s+(?:luftlinie|entfernung|distanz|naehe|nähe)\b/gi,'[Entfernung entfernt]') // 120/7479 '2,3 km Luftlinie'
   .replace(/\b(?:ungefähr|ungefaehr)\s*-?\d+(?:[.,]\d+)?\s*(?:km|m|metern?|kilometern?)\b/gi,'[Entfernung entfernt]') // 115/6978 auch ohne 'entfernt'
   .replace(/\b(?:entfernung|distanz|distance|luftlinie|naehe|nähe|proximity)\s*[:=]?\s*(?:ca\.\s*)?\d+(?:[.,]\d+)?\s*(?:km|m|metern?|kilometern?)\b/gi,'[Entfernung entfernt]') // 111/6578, 119/7357 Luftlinie/Naehe
   .replace(/\b\d{1,2}[A-Z]\s+\d{5,6}\s+\d{6,7}\b/g,'[Standort entfernt]') // 108/6273 UTM 33U 390000 5820000
   .replace(/\b\d{1,2}[A-Z]{3}\d{4,10}\b/g,'[Standort entfernt]') // 108/6273 MGRS
   .replace(COORD_GEOHASH,'[Standort entfernt]')
   .replace(COORD_GEO_URI,'[Standort entfernt]')
   .replace(COORD_PLUS,'[Standort entfernt]')
   .replace(/\b\d{1,3}°\s*\d{1,2}(?:[.,]\d+)?\s*['′](?:\s*\d{1,2}(?:[.,]\d+)?\s*["″])?\s*[,;]?\s*\d{1,3}°\s*\d{1,2}(?:[.,]\d+)?\s*['′](?:\s*\d{1,2}(?:[.,]\d+)?\s*["″])?/g,'[Standort entfernt]') // 107 DMS-Paar ohne Richtung
   .replace(/-?\d[.,]\d{2,}e[+-]?\d+\s*[,;]\s*-?\d[.,]\d{2,}e[+-]?\d+/gi,'[Standort entfernt]') // 107 wissenschaftlich
   .replace(COORD_DMS,'[Standort entfernt]') // 110/6474 vor Praefix: Paar mit Sekunden sonst halb geleakt
   .replace(/\b[NSEW]\s*\d{1,3}°\s*\d{1,2}(?:[.,]\d+)?\s*['′](?:\s*\d{1,2}(?:[.,]\d+)?\s*["″])?/gi,'[Standort entfernt]') // 109 DMS-Praefix N 52° 31′
   .replace(/-?\d{1,3}[.,]\d{2,}\s*°\s*[,; ]\s*-?\d{1,3}[.,]\d{2,}\s*°/g,'[Standort entfernt]') // 104/5873 Grad-Paar
   .replace(COORD_DEGREE,'[Standort entfernt]')
   .replace(COORD_LABELED,'[Standort entfernt]')
   .replace(COORD_NE,'[Standort entfernt]') // 96/5068
   .replace(/-?\d{1,3}[.,]\d{2,}\s*\)\s*\(\s*-?\d{1,3}[.,]\d{2,}/g,'[Standort entfernt]') // 108/6273 (52.52)(13.40)
   .replace(/-?\d{1,3}[.,]\d{2,}\s*[_x+&]\s*-?\d{1,3}[.,]\d{2,}/g,'[Standort entfernt]') // 112/6675 Paar mit _/x, 117/7174 +/&
   .replace(/-?\d{1,3}[.,]\d{2,}\s*[~@=\\^#*]\s*-?\d{1,3}[.,]\d{2,}/g,'[Standort entfernt]') // 119/7357, 120/7479 ^/#/*
   .replace(COORD_PAIR,'[Standort entfernt]')
   .replace(/-?\d{1,3}[.,]\d{2,}(?:\s+-\s+|\s+(?:und|and)\s+)-?\d{1,3}[.,]\d{2,}/gi,'[Standort entfernt]') // 103/5777 '52.5200 - 13.4050'/'und'
   .replace(COORD_PAIR1,'[Standort entfernt]') // 96/5068
   // 105/5977: rohe IPv4/IPv6 in Texten raus (Versionen wie
   // 2027.01.01 bleiben: Oktette <=255, Wortgrenzen).
   .replace(/::ffff:(?:\d{1,3}\.){3}\d{1,3}\b/gi,'[IP entfernt]') // 113 mapped IPv6 voll, nicht ::ffff:[IP].2.1
   // 117/7173: \b scheiterte nach '_' (x_1.2.3.4 im Key/
   // Wert ging roh durch); Lookbehind statt Wortgrenze,
   // Version 2027.01.01.5 bleibt (Start mitten in Zahl zu).
   .replace(/(?<![0-9A-Za-z.])(?:\d{1,3}\.){3}\d{1,3}(?![0-9.])/g,m=>
     m.split('.').every(o=>Number(o)<=255)?'[IP entfernt]':m)
   .replace(/\b[0-9a-fA-F:]*::[0-9a-fA-F:]+(?:%[a-zA-Z0-9]+)?\b/g,'[IP entfernt]') // 113 Zone fe80::1%eth0
   .replace(/(?<![0-9A-Za-z:])(?:[0-9a-fA-F]{1,4}:){3,7}[0-9a-fA-F]{1,4}(?![0-9A-Za-z_:])/g,m=>
     // 114/6876: volle IPv6 auch rein numerisch (2001:0:0:0:0:0:0:1
     // hat 7 Doppelpunkte); Uhrzeit 12:30:45 (2) bleibt.
     /[a-fA-F]/.test(m)||(m.match(/:/g)||[]).length>=4?'[IP entfernt]':m)
   .replace(/\uE000(\d+)\uE001/g,(m,i)=>rtc121[Number(i)]??m);} // 121/7581
 return value;}
const SCRUB_HINT=/city|home|profile\d*location|gps\d*position|home\d*town|naehe|nähe|ip\d+client|remote\d*addr|home\d*city|current\d*city|user\d*city|profile\d*city|client\d*ip|remote\d*ip|ip\d*address|miles\d*away|wohnstadt|heimatstadt|whereabouts|bewegungs|aufenthaltsdaten|standortverlauf|location_?history|miles_away|away_miles|naehe_|nähe_|clientip|remoteip|userip|loginip|lastip|ipadresse|hostip|stadt|entfernung|distanz|luftlinie|proximity|range|residence|quarter|neighborhood|neighbourhood|lokation|three_words|gridref|os_grid|map_ref|"long"|city_name|_city|stadtname|ortsname|wohnort_name|heimatort_name|city_label|stadt_label|position_label|district_name|stadtteil_name|ungefaehr|(?:[0-9a-fA-F]{1,4}:){4,}[0-9a-fA-F]{1,4}|koordinaten|standortdaten|gpsdaten|geodaten|positionsdaten|position_[xy]|stadtteil|district|neighborhood|neighbourhood|quarter|current_position|last_position|gps_position|lat|lon|lng|gps|geo|standort|location|coord|utm|mgrs|easting|northing|place|venue|dist|away|range|nearby|wohnort|heimatort|aufenthaltsort|grid_|"km"|meters|metres|breite|laenge|länge|adresse|address|street|strasse|straße|anschrift|wohnadresse|residence|geohash|what3words|w3w|plus_code|distance|entfernung|distanz|luftlinie|proximity|grid_ref|three_words|position|center|point|plz|postal|zip|hausnummer|town|village|gemeinde|birth|entfernt|markt|"pos"|"home"|ort|°|\+|\d[.,]\d|\d{5}\s[A-ZÄÖÜ]|"ip|_ip"|ipv[46]|ip[_-]?addr|remote_?ip|client_?ip|user_?ip|login_?ip|last_?ip|remote_addr|forwarded_for|(?:\d{1,3}\.){3}\d{1,3}|::|[\uff10-\uff19\uff41-\uff5a\u0660-\u0669\u06f0-\u06f9\u2212\uff0e\u3002]|&#\d|%2[ec]|%3[da]/i; // 109 Distanz/IP/Grid-Hints
async function scrubJsonResponse(response){
 const type=(response.headers.get('content-type')||'').toLowerCase();
 if(!response.body)return response;
 // 107/6179: Text-Antworten (text/plain|html) waren ungescrubbt -
 // Koordinaten/IP darin gingen roh raus. Binaer (Audio/Bild) nie.
 if(!type.includes('application/json')){
   if(!/text\/|application\/(xml|xhtml)/.test(type))return response;
   try{const text=await response.clone().text();
     if(!SCRUB_HINT.test(text))return response;
     const headers=new Headers(response.headers);
     headers.delete('content-length');
     return new Response(scrubCoordinates(text),
       {status:response.status,statusText:response.statusText,headers});
   }catch(e){return response;}}
 try{
   // 100/5473: Ohne jeden Koordinaten-Hinweis Antwort byte-
   // genau durchreichen (kein Parse/Stringify: grosse Zahlen
   // und Base64 bleiben exakt, weniger CPU je Antwort).
   const text=await response.clone().text();
   if(!SCRUB_HINT.test(text))return response; // 103/105/107 Hints
   let data;try{data=JSON.parse(text)}catch(e){
     // 107/6179: kaputtes JSON mit Koordinaten-Hinweis nicht roh
     // durchreichen, Text-Redaktion als Netz.
     const headers=new Headers(response.headers);
     headers.delete('content-length');
     return new Response(scrubCoordinates(text),
       {status:response.status,statusText:response.statusText,headers});}
   const headers=new Headers(response.headers);
   headers.delete('content-length');
   return new Response(JSON.stringify(scrubCoordinates(data)),
     {status:response.status,statusText:response.statusText,headers});
 }catch(e){return response;}}

// ---- 129/KI7: Fake-Voice, Koordinaten-DB, Spiele-Raeume ----
// Match-Route (app.js) pruefte nur Base64-Laenge: 600 Zufalls-
// bytes als audio/webm wurden 201 + in der Liste gezeigt
// (Probe). Hier echtes Container-Format wie chatrooms/legacy
// pruefen, bevor der Handler speichert; Fake-Altzeilen eines
// Matches werden beim Lesen/Senden geloescht (Daten weg).
function voiceMagicOk129(mime,b64){
  if(!['audio/webm','audio/ogg','audio/mp4'].includes(mime)
     ||typeof b64!=='string')return false;
  const clean=b64.replace(/\s/g,'');
  if(!/^[A-Za-z0-9+/]+={0,2}$/.test(clean)||clean.length<16)return false;
  let bin;try{bin=atob(clean)}catch(e){return false}
  if(bin.length<512||bin.length>1000000)return false;
  const b=i=>bin.charCodeAt(i);
  if(mime==='audio/webm')
    return b(0)===0x1a&&b(1)===0x45&&b(2)===0xdf&&b(3)===0xa3
      &&bin.slice(0,128).includes('webm');
  if(mime==='audio/ogg')
    return bin.slice(0,4)==='OggS'&&bin.slice(0,512).includes('OpusHead');
  // mp4: ftyp zuerst, danach nur bekannte Boxen, moov+mdat da.
  if(bin.slice(4,8)!=='ftyp')return false;
  let off=0,moov=false,mdat=false;
  while(off+8<=bin.length){
    let size=(b(off)<<24|b(off+1)<<16|b(off+2)<<8|b(off+3))>>>0;
    const type=bin.slice(off+4,off+8);
    if(size===1){if(off+16>bin.length)return false;
      size=Number(BigInt('0x'+[...bin.slice(off+8,off+16)]
        .map(c=>c.charCodeAt(0).toString(16).padStart(2,'0')).join('')));}
    if(size===0)size=bin.length-off;
    if(size<8||off+size>bin.length
       ||!['ftyp','moov','mdat','free','skip','wide'].includes(type))
      return false;
    if(type==='moov')moov=true;
    if(type==='mdat')mdat=size>8;
    off+=size;}
  return off===bin.length&&moov&&mdat;
}
async function purgeFakeMatchVoice129(env,matchId){
  if(!env.DB||!matchId)return 0;
  try{
    const {results}=await env.DB.prepare(
      `SELECT id,mime,data_base64,byte_size,duration_ms
         FROM dating_voice_messages
        WHERE match_id=? AND deleted_at IS NULL LIMIT 200`)
      .bind(matchId).all();
    let n=0;
    for(const r of results||[]){
      const clean=String(r.data_base64||'').replace(/\s/g,'');
      const bytes=Math.floor(clean.length*3/4)
        -(clean.endsWith('==')?2:clean.endsWith('=')?1:0);
      if(r.byte_size===bytes&&r.duration_ms>=500&&r.duration_ms<=120000
         &&voiceMagicOk129(r.mime,r.data_base64))continue;
      const u=await env.DB.prepare(
        `UPDATE dating_voice_messages
            SET deleted_at=CURRENT_TIMESTAMP,data_base64='',byte_size=0
          WHERE id=? AND deleted_at IS NULL`).bind(r.id).run();
      n+=(u.meta&&u.meta.changes)||0;}
    return n;
  }catch(e){return 0}
}
// 134/KI6: Cleanup nur noch Engine (cleanupStaleGameRooms).
// Vorher loeschte der Router Raeume ohne Host-Mitglied SOFORT
// (Erstell-Race: Raum vor Mitgliedschaft = frischer Raum weg)
// und wartende Raeume erst >24h statt >2h ohne Menschen.
// Engine: 15-Min.-Gnade, beendete >24h, Doppel-Host aeltere
// ohne Gaeste, stale 2h/24h. Rueckgabe = echt geloeschte Zahl.
async function cleanupGameRooms129(env){
  if(!env.DB)return 0;
  const r=await cleanupStaleGameRooms(env);
  return (r&&r.deleted)||0;
}
export async function handleRequest(request,env){
  // 153/KI46 12352: geloeschte Spiele unten per guardPath-410
  // (roh hier umging errJson/finalize + kodiert/;-Form = 503).
 const errJson=(status,code,error,retryAfter)=>{ // 120/7475: 429 immer, 503-voruebergehend 5 s ehrlich
   const ra120=retryAfter!==undefined&&retryAfter!==null?Math.min(3600,Math.max(1,Math.ceil(Number(retryAfter)||60)))
     :status===429?60:(status===503&&code==='temporarily_unavailable')?5:null;
   return new Response(JSON.stringify({ok:false,code,reason:code,error,retryable:status===429||status===408||status>=500,...(ra120?{retry_after:ra120}:{})}),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff','referrer-policy':'no-referrer','x-frame-options':'DENY','content-security-policy':"default-src 'none'; sandbox; frame-ancestors 'none'",'permissions-policy':'camera=(), microphone=(), geolocation=(), payment=(), usb=()','cross-origin-opener-policy':'same-origin-allow-popups','cross-origin-resource-policy':'same-site','x-permitted-cross-domain-policies':'none','x-robots-tag':'noindex, nofollow',...(String(request.url).startsWith('https:')?{'strict-transport-security':'max-age=31536000; includeSubDomains'}:{}),...(status===405?{allow:'GET, POST, PUT, PATCH, DELETE, HEAD'}:{}),...(ra120?{'retry-after':String(ra120)}:{})}});}; // 109/6375/6376/6378
 // 153/KI45 12346: 9. Spiel ehrlich 410 wie jede API-Antwort
 // (reason/retryable/Security-Header via errJson, vorher rohe
 // Response ohne sie) und auch kodiert (%72oulette, roulette%2f,
 // %67ames/poker liefen in 503 statt 410). Genau 8 Spiele bleiben.
 {let p153=new URL(request.url).pathname.toLowerCase();
  for(let i=0;i<8;i++){try{const d=decodeURIComponent(p153);
    if(d===p153)break;p153=d}catch{break}}
  p153=p153.replace(/\\/g,'/');
  if(/^\/api\/(?:games?\/)?(?:roulette|slots?|bingo|poker|schach|chess|blackjack|wuerfelspiel|ratespiel|guess-game)(?:\/|$)/.test(p153))
    return errJson(410,'feature_removed','Entfernt.');}
 // 98: Security-Header + Koordinaten-Scrub + Retry-After zentral
 // fuer JEDE Antwort (auch Gate/Health/Firewall, die frueher am
 // Header-/Scrub-Pfad vorbeiliefen).
 let etagInm123=null,etagCookie123=null; // 123/7762 s. unten
 const finalize=async(response)=>{
   // 109/6378: JEDER 500 ehrlich 503 statt 'Interner Fehler' -
   // auch fremde Codes/Texte (server_error, Text-500), nicht nur
   // internal_error (107). Set-Cookie bleibt erhalten.
   // 110/6446: Interner Fehler in jeder Schreibweise/Status
   // (502/503/504/200-ok:false/4xx/Text) nie an Nutzer.
   const internalText=async()=>{
     try{const cl=Number(response.headers.get('content-length')||0);
       if(cl>262144)return false; // Voice/Base64 nie anfassen
       const t=await response.clone().text();
       if(t.length>262144)return false;
       let probe=t;
       try{const d=JSON.parse(t);
         if(d&&typeof d==='object'){
           if(d.ok===true)return false; // Nutzertext ist kein Fehler
           probe=[d.error,d.message,d.code].filter(x=>typeof x==='string').join(' ');
           if(!probe)return false;}}catch(e){
         if(response.status<400)return false;} // Text-Fehler nur ab 400
       const norm=probe.normalize('NFKC')
         .replace(/[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g,'')
         .replace(/[\u0435\u0454\u03b5]/g,'e').replace(/[\u0456\u0458\u03b9]/g,'i')
         .replace(/[\u043e\u03bf]/g,'o').replace(/[\u0440\u03c1]/g,'p');
       return /internerfehler|internal(server)?error/i
         .test(norm.replace(/[^a-z]/gi,''));
     }catch(e){return false}};
   if(response.status===500||await internalText()){
     // 4xx bleibt 4xx (ehrlicher Status), nur Text ersetzt;
     // 5xx/200-ok:false ehrlich 503. Set-Cookie bleibt.
     const status=(response.status>=400&&response.status<500)
       ?response.status:503;
     const honest=errJson(status,'temporarily_unavailable','Gerade ist etwas schiefgelaufen. Bitte erst prüfen, ob es schon geklappt hat, dann erneut versuchen.');
     const cookie=response.headers.get('set-cookie');
     if(cookie){const h=new Headers(honest.headers);h.set('set-cookie',cookie);
       return new Response(honest.body,{status,headers:h});}
     return honest;}
   // 112/6678: Handler-Fehler zentral ehrlich reason/retryable
   // (nur kleine JSON-Fehler; Erfolg/Base64/Voice unangetastet).
   if(response.status>=400
      &&(response.headers.get('content-type')||'').includes('application/json')){
     try{const cl=Number(response.headers.get('content-length')||0);
       if(cl<=262144){const txt=await response.clone().text();
         if(txt.length<=262144){const d=JSON.parse(txt);
           if(d&&typeof d==='object'&&!Array.isArray(d)&&(d.ok===false||d.code||d.error)){
             if(!d.reason)d.reason=typeof d.code==='string'?d.code:'error';
             if(typeof d.retryable!=='boolean')
               d.retryable=response.status===429||response.status===408||response.status>=500;
             const ra=response.headers.get('retry-after');
             // 116/7076: Handler melden retry_after_seconds
             // (Health/Status) - ehrlich auch als retry_after,
             // damit Auto-Live die Wartezeit respektiert.
             if(d.retry_after===undefined&&Number(d.retry_after_seconds)>0)
               d.retry_after=Math.ceil(Number(d.retry_after_seconds));
             if(response.status===429&&d.retry_after===undefined)
               d.retry_after=Number(ra)>0?Number(ra):60;
             // 120/7475: Body=Header (negativ/0/Riesen-Wert war
             // widerspruechlich); 403 mit retry_after bekommt
             // auch Header. 155/13371: Cap war 3600 - Tages-
             // Limits (86400-Fenster, Swipe/Export/Upload) und
             // laengere Firewall-Banns wurden auf 1 h gekuerzt,
             // Client kam ehrlich zu frueh wieder und lief erneut
             // in 429. Cap jetzt 86400, beide Felder synchron
             // (groesserer Wert gewinnt, nie der kleinere).
             {const cand155=[d.retry_after,d.retry_after_seconds]
               .map(Number).filter(n=>Number.isFinite(n)&&n>0);
              if(cand155.length){
                const v155=Math.min(86400,Math.max(1,Math.ceil(Math.max(...cand155))));
                d.retry_after=v155;d.retry_after_seconds=v155;}
              else{delete d.retry_after;delete d.retry_after_seconds;}}
             if([403,429,503].includes(response.status)
                &&d.retry_after!==undefined){
               const h2=new Headers(response.headers);
               h2.set('retry-after',String(d.retry_after));
               response=new Response(response.body,{status:response.status,statusText:response.statusText,headers:h2});}
             const h=new Headers(response.headers);h.delete('content-length');
             response=new Response(JSON.stringify(d),
               {status:response.status,statusText:response.statusText,headers:h});}}}}
     catch(e){/* kaputtes JSON: Scrub/Status unten bleiben ehrlich */}}
   const headers=new Headers(response.headers);
   if(!headers.has('x-content-type-options'))headers.set('x-content-type-options','nosniff');
   if(!headers.has('referrer-policy'))headers.set('referrer-policy','no-referrer');
   if(!headers.has('x-frame-options'))headers.set('x-frame-options','DENY');
   /*147/10124 /api/ bleibt no-store - EINZIGE Ausnahme:
     Profilbild/Banner-GET (200/304, Bild-Typ) mit strikt
     privatem Handler-Cache. Vorher erzwang no-store auch
     dort: versionierte Avatar-URLs (?v=ETag, immutable)
     wurden in Header/Profil/Chat/Dating/Live bei jedem
     Poll neu geladen, der ganze Avatar-Cache war wirkungs-
     los. Private Cache = nur Browser des Nutzers, kein
     Shared-Cache; Block/Privat prueft der Handler vor
     jeder Auslieferung, neue Version = neue URL. */
   const imgCache147=(request.method==='GET'||request.method==='HEAD')
     &&(response.status===200||response.status===304)
     &&/^\/api\/profile\/(avatar|banner)\/[A-Za-z0-9._-]+$/
       .test(new URL(request.url).pathname)
     &&/^image\/(jpeg|png|webp|gif)$/
       .test((headers.get('content-type')||'').split(';')[0].trim())
     &&/^private, (no-cache|max-age=(300|31536000)(, immutable)?)$/
       .test(headers.get('cache-control')||''); /*155/12998 no-cache-Revalidierung*/
   if(!imgCache147)headers.set('cache-control','no-store');
   headers.delete('expires');headers.delete('pragma');
   // 109/6375: CSP/Permissions/COOP/CORP zentral, Handler-CSP
   // (Landing/Confirm-Page, Bild-sandbox) bleibt unangetastet.
   if(!headers.has('content-security-policy'))
     headers.set('content-security-policy',"default-src 'none'; sandbox; frame-ancestors 'none'");
   if(!headers.has('permissions-policy'))
     headers.set('permissions-policy','camera=(), microphone=(), geolocation=(), payment=(), usb=()');
   if(!headers.has('cross-origin-opener-policy'))headers.set('cross-origin-opener-policy','same-origin-allow-popups');
   if(!headers.has('cross-origin-resource-policy'))headers.set('cross-origin-resource-policy','same-site');
   if(!headers.has('x-permitted-cross-domain-policies'))headers.set('x-permitted-cross-domain-policies','none');
   try{if(new URL(request.url).protocol==='https:'&&!headers.has('strict-transport-security'))
     headers.set('strict-transport-security','max-age=31536000; includeSubDomains');}catch(e){}
   // 109/6372: rohe IP nie in Antwort-Headern. 117/7179:
   // weitere IP-/Proxy-Header, Server-Fingerprint und jede
   // CORS-Freigabe (nur Same-Origin-App, Handler darf keine
   // fremde Origin freigeben) raus; Location mit IP/
   // Koordinaten wird redigiert statt roh durchgereicht.
   for(const h of ['x-forwarded-for','cf-connecting-ip','x-real-ip','x-client-ip','forwarded',
     'x-forwarded','forwarded-for','true-client-ip','cf-pseudo-ipv4',
     'x-azure-clientip','fastly-client-ip','x-cluster-client-ip',
     'x-original-forwarded-for','server',
     'access-control-allow-origin','access-control-allow-credentials',
     'access-control-allow-methods','access-control-allow-headers',
     'access-control-expose-headers','access-control-max-age',
     'x-powered-by','x-aspnet-version','x-aspnetmvc-version']) // 113 Fingerprinting raus
     headers.delete(h);
   const loc117=headers.get('location');
   if(loc117&&SCRUB_HINT.test(loc117)){
     const clean117=scrubCoordinates(loc117);
     if(clean117!==loc117)headers.set('location',clean117);}
   if(response.status===405&&!headers.has('allow'))headers.set('allow','GET, POST, PUT, PATCH, DELETE, HEAD');
   if(response.status===429&&!headers.has('retry-after'))headers.set('retry-after','60');
   // 123/7762: ETag an die Session binden. Dating-Voice/Call-
   // ETags enthalten match_id+Cursor, aber kein Konto - nach
   // Konto-Wechsel (oder beim anderen Match-Teilnehmer) gab
   // der Handler 304 und der Client behielt den fremden Body
   // (mine/other falsch). If-None-Match wurde unten vor dem
   // Handler gestrippt; hier zaehlt nur der gebundene Wert
   // (Body-etag allein gibt nie 304, '*' auch nicht).
   if(etagCookie123&&headers.has('etag')
      &&(response.status===200||response.status===304)){
     try{
       const raw123=headers.get('etag');
       const digest123=await crypto.subtle.digest('SHA-256',
         new TextEncoder().encode(raw123+'|'+etagCookie123));
       const bound123='"'+[...new Uint8Array(digest123)]
         .map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,32)+'"';
       const inm123=(etagInm123||'').split(',')
         // 124/7864: schwach w/ (klein) + unquotierter gebundener
         // Wert zaehlen wie quotiert (vorher 200 statt 304).
         // 125/7967: quotiert-Grossbuchstaben zaehlt auch.
         .map(x=>{const t=x.trim().replace(/^W\//i,'');
           return /^"?[0-9a-f]{32}"?$/i.test(t)
             ?'"'+t.replace(/"/g,'').toLowerCase()+'"':t;});
       if(inm123.includes(bound123)){
         headers.delete('content-type');headers.delete('content-length');
         headers.set('etag',bound123);
         return new Response(null,{status:304,headers});}
       // 125/7967: Handler-304 ohne gebundenen Treffer (z. B.
       // '*' im Handler) darf nie fremden Cache bestaetigen -
       // Body ist weg, ehrlich 503, Client laedt ohne
       // If-None-Match neu und bekommt den echten Stand.
       if(response.status===304)
         return errJson(503,'temporarily_unavailable','Gerade nicht möglich. Bitte gleich noch einmal versuchen.');
       headers.set('etag',bound123);
       // 125/7967: Body-etag (WhatsApp/Dating-Polling) war der
       // rohe, ungebundene Wert und passte nie zum Header -
       // wer ihn als If-None-Match sendete, bekam nie 304,
       // und er war nicht konto-gebunden. Jetzt gleichziehen.
       if((headers.get('content-type')||'').includes('application/json')){
         try{const cl125=Number(headers.get('content-length')||0);
           if(cl125<=262144){
             const txt125=await response.clone().text();
             if(txt125.length<=262144){
               const d125=JSON.parse(txt125);
               if(d125&&typeof d125==='object'&&!Array.isArray(d125)
                  &&d125.etag===raw123){
                 d125.etag=bound123;
                 headers.delete('content-length');
                 return scrubJsonResponse(new Response(
                   JSON.stringify(d125),
                   {status:200,headers}));}}}}catch(e){/* Body bleibt */}}
     }catch(e){headers.delete('etag');} // ohne Hash kein 304-Risiko
   }
   return scrubJsonResponse(new Response(response.body,{status:response.status,statusText:response.statusText,headers}));};
 // Snapshot 58 (KI8, 1278): fehlendes env ehrlich 503 statt 500
 // (env.DB auf undefined), und HEAD ehrlich wie GET ohne Body -
 // vorher lief HEAD in Legacy-CSRF-403 bzw. 405-Mix je nach Pfad.
 env=env||{};
 try{
  // 123/7762: If-None-Match bei Session-Cookie nie roh an den
  // Handler (fremdes 304 nach Konto-Wechsel, s. finalize).
  /*155/12997 Profilbild/Banner-GET: ETag ist der Inhalts-
    Hash, keine konto-gebundene Antwort. Sichtbarkeit/Block
    prueft der Handler VOR jedem 304. Darum hier weder
    If-None-Match strippen noch ETag ans Cookie binden -
    vorher lud der Handler bei jeder Revalidierung das volle
    Bild aus der DB, der Router warf es dann als 304 weg,
    und der ETag wechselte mit jeder Session-Rotation. */
  const isProfileImg155=/^\/api\/profile\/(avatar|banner)\/[A-Za-z0-9._-]+$/i
    .test(new URL(request.url).pathname.replace(/\/{2,}/g,'/'));
  if(request.method.toUpperCase()==='GET'&&!isProfileImg155
     &&request.headers.get('cookie')){
    // Auch ohne If-None-Match binden, sonst ist der erste
    // ETag ungebunden und der zweite (gebundene) ein anderer.
    etagInm123=request.headers.get('if-none-match');
    etagCookie123=request.headers.get('cookie');
    if(etagInm123){
      const h123=new Headers(request.headers);
      h123.delete('if-none-match');
      const cf123=request.cf;
      request=new Request(request.url,{method:'GET',headers:h123});
      try{if(cf123)request.cf=cf123;}catch(e){}}}
  // Snapshot 49: doppelte Slashes normalisieren (/api//live war 404,
  // obwohl /api/live geht); Legacy normalisiert seinen Pfad gleich.
  const path=new URL(request.url).pathname.replace(/^\/api\/?/i,'').replace(/\/{2,}/g,'/').replace(/^\/+|\/+$/g,'').toLowerCase(); // 96/5061 jede Schreibweise (Legacy liest Original-Request)
  // Snapshot 88 (KI7, 4261): Methoden-Allowlist zentral. OPTIONS/
  // TRACE u. a. ehrlich 405 ohne CORS-Freigabe (nur Same-Origin-App)
  // statt je nach Handler 403/404/500-Mix. HEAD nur auf Health:
  // vorher fuehrte HEAD jeden GET-Handler aus - auch GETs mit
  // Nebenwirkung (z. B. Merkliste-Aufraeumen) - Erfolg ohne Body.
  const method=request.method.toUpperCase();
  // Health (Diagnose), Einspruch Gesperrter und Logout werden von
  // der Firewall nie blockiert (kein falscher DB-Fehler, Appeal-
  // Session und Ausgang bleiben immer offen).
  // 109/6372: logout-all fehlte - Scanner-UA blockierte den Ausgang.
  const FW_EXEMPT=new Set(['health','status','live-status','me/moderation','me/moderation/appeal','me/moderation/ack','logout','logout-all']);
  // 102/5671+5676: Klassifikation auch %-kodiert/Underscore
  // (me%2fmoderation%2fappeal war firewall-blockierbar,
  // friend_voice bekam falsches 512-KB-Body-Limit). Routing
  // selbst bleibt der Original-Pfad (Handler ehrlich 404).
  let guardPath=path;
  for(let i=0;i<8;i++){try{const d=decodeURIComponent(guardPath); // 109/6373 8-fach
    if(d===guardPath)break;guardPath=d}catch(e){break}}
  guardPath=guardPath.normalize('NFKC').toLowerCase() // 103 Fullwidth, 107 %4Cocation
    .replace(/%2f/g,'/').replace(/%5c/g,'/').replace(/\\/g,'/')
    .replace(/[_+]/g,'-').replace(/\/{2,}/g,'/') // 109 Plus-Alias (chat+rooms)
    .replace(/^\/+|\/+$/g,'')
    .split('/').map(seg=>seg.split(';')[0].replace(/\.+$/,'')) // 103 health;foo/location. = Exakt-Route
    .filter(Boolean).join('/');
  // 109/6372: Plus/Underscore als Trenner (wie Firewall).
  guardPath={'me-moderation':'me/moderation',
    'me-moderation-appeal':'me/moderation/appeal',
    'me-moderation-ack':'me/moderation/ack',
    'dating-location':'dating/location'}[guardPath]||guardPath;
  // 112/6673: doppelte Routen/Menue-Endpunkte kanonisch
  // zusammenfuehren (ein Handler, ein Vertrag). Nur erstes
  // Segment; users/<name> u. a. Namens-Segmente unangetastet.
  // Rewrite unten schreibt die URL auf die Kanon-Form um.
  const ALIAS_FIRST={'chat':'chat-rooms','chats':'chat-rooms',
    'chatroom':'chat-rooms','chatrooms':'chat-rooms',
    'game':'games','spiel':'games','spiele':'games',
    'game-room':'game-rooms','spielraum':'game-rooms',
    'livestream':'live','livestreams':'live','live-rooms':'live',
    'stream':'live','streams':'live','dating-app':'dating',
    'menu':'me','menue':'me','navigation':'me','nav':'me'};
  const origPath124=guardPath; // 124/7862 Alias-Original fuer 410
  {const segs112=guardPath.split('/');
   if(segs112.length===2&&segs112[1]==='menu'
      &&['home','me','profile'].includes(segs112[0]))guardPath='me';
   else if(ALIAS_FIRST[segs112[0]]){
     segs112[0]=ALIAS_FIRST[segs112[0]];guardPath=segs112.join('/');}}
  // 100/5471: Scanner-Guard sperrt Haupt-Admin (gueltige
  // Session) nie aus und Health/Logout/Einspruch nie per UA.
  // 109/6372: lange URL sperrt Health/Einspruch/Logout/Login-
  // Eintritt/Haupt-Admin nie aus (Firewall-Strukturgrenze bleibt).
  if(request.url.length>8192&&!FW_EXEMPT.has(guardPath)
     &&!['login','register','verify-email','resend-verification',
        'password-reset/request','password-reset/confirm'].includes(guardPath)
     &&!(await isMainAdminSession(request,env)))
    return errJson(414,'uri_too_long','Anfrage zu lang.');
  const scan=scannerHit(new URL(request.url).pathname,request);
  // 108/6268: Scanner-UA am Login sperrt den Haupt-Admin mit
  // richtigem Passwort nicht aus - Firewall-Claim + Passwort-
  // Pruefung in app.js entscheiden (falsch bleibt draussen,
  // Nicht-Haupt-Admin-Login mit Scanner-UA blockt die Firewall).
  if(scan&&!(scan==='ua'&&(FW_EXEMPT.has(guardPath)||guardPath==='login'))
      &&!(await isMainAdminSession(request,env)))
    return errJson(403,'forbidden','Anfrage abgelehnt.');
  let fwChecked=false; // 106/6073
  // 116/7075: Health/Status/Live-Status durch die Firewall
  // (hohes Rate-Limit statt unbegrenzt; neverBlock dort:
  // kein Muster-/UA-/CSRF-/Bann-Block, Haupt-Admin nie).
  // Logout/Einspruch bleiben komplett firewall-frei.
  if(!FW_EXEMPT.has(guardPath)
     ||['health','status','live-status'].includes(guardPath)){
    try{
      const fw=await loadFirewall();
      if(fw){
        // 108/6267 frischer Body fuer Bypass; 109/6379 Klon nur
        // mit Cookie (Haupt-Admin-Rettung braucht eine Session) -
        // Tee-Klon fuer jeden anonymen Gross-Body ist Backpressure-
        // Risiko und reine Verschwendung.
        let fwClone=null;
        if(request.headers.get('cookie')){try{fwClone=request.clone()}catch(e){}}
        const verdict=await fw(request,env,{path,method});
        fwChecked=true;
        // KI7-Vertrag: {ok:true,request} (Body schon gelesen, diese
        // Request-Instanz weiterverwenden) / {ok:false,response}.
        if(verdict&&verdict.ok===true&&verdict.request instanceof Request)
          request=verdict.request;
        let block=null;
        if(verdict&&verdict.ok===false&&verdict.response instanceof Response){
          block={response:verdict.response,ki7:true};
        }else if(verdict instanceof Response){
          if(verdict.status>=400)block={response:verdict};
        }else if(verdict===false||(verdict&&typeof verdict==='object'
            &&(verdict.blocked===true||verdict.allow===false||verdict.allowed===false||verdict.ok===false))){
          const v=verdict===false?{}:verdict;
          block={status:v.status===429?429:403,
            code:/^[a-z0-9_]{1,48}$/.test(String(v.code||''))?String(v.code):(v.status===429?'rate_limited':'forbidden'),
            error:typeof v.error==='string'&&v.error.length<=200?v.error:(v.status===429?'Zu viele Anfragen. Bitte kurz warten.':'Anfrage abgelehnt.'),
            retryAfter:Math.min(86400,Math.max(1,Number(v.retry_after??v.retryAfter??v.retry_after_seconds)||60))};
        }
        // 108/6267: Angriffsmuster (XSS/SQLi/SSRF/...) bleiben
        // auch fuer die Haupt-Admin-Session 403 - der Bypass
        // schuetzt nur vor Aussperren (Rate/Bann/UA/Format).
        // Frueher wurde jeder Block umgangen und der verbrauchte
        // Body gab 503 statt ehrlichem 403.
        const patternBlock=['xss','sqli','ssrf','traversal','xxe','command_injection','proto_pollution','json_bomb','scanner_path','null_byte','bad_path','ssti','crlf','ldap_injection','xpath_injection','nosql_injection'] // 112/6671 neue Kategorien auch Haupt-Admin
          .includes(verdict&&verdict.category);
        if(block&&!patternBlock&&(await isMainAdminSession(request,env))&&fwClone){
          request=fwClone; if(fwChecked)markFirewallChecked(request);
        }else if(block){ // 99: Haupt-Admin nie ausgesperrt, auch nicht per KI7-Verdict
          console.error('router firewall block',block.response?block.response.status:block.status,block.code||'');
          if(block.response)return finalize(block.response);
          return errJson(block.status,block.code,block.error,block.status===429?block.retryAfter:undefined);
        }
      }
    }catch(e){
      // Firewall-Fehler darf Lesen/Eintritt nie toeten: ehrlich
      // weiterlaufen lassen (Scanner-Guard oben bleibt aktiv).
      console.error('router firewall error',e&&e.message);
    }
  }
  // 102/5671+5673: Kodierte Exakt-Routen (health%2f, Einspruch,
  // dating/%6cocation) auf Normalform umschreiben, sonst waren
  // sie zwar nicht blockiert, aber ehrlich-404 statt Funktion.
  // 105/5971: dito Live/Freunde/Profil/Dating/Chat (LIVE,
  // me%2fprofile, dating%2fdiscover, friends%2f, live;foo waren
  // 404/400, Handler las die Original-URL). Nur bekannte Routen
  // ohne freies Namens-Segment (users/<name>, media/*,
  // profile/avatar/<name> bleiben exakt), Query bleibt erhalten
  // (Support-?status=open ging beim Rewrite verloren), cf bleibt.
  const rawSegPath=new URL(request.url).pathname
    .replace(/^\/api\/?/i,'').replace(/^\/+|\/+$/g,'');
  const KNOWN_FIRST=new Set(['home','feed','profile','live','friends','dating','chat-rooms', // 109 Home/Profil-Bereiche
    'me','admin','support','youtube','yt','games','game-rooms','shop', // 112 yt->410, Aliase kanonisch
    'videos','comments','auth','moderation','wallet','premium',
    'gifts','inbox','messages','nearby','profiles','search',
    'follow','follow-requests','block','unmatch','report','like',
    'login','register','verify-email','resend-verification',
    'password-reset','health','logout','logout-all','upload',
    'matches','users','status','live-status','location-info', // 116/7077 kodiert/Gross
    'subscription','checkout','billing','abo','topup','top-up',
    'buy-coins','buy-diamonds','vip','pro','plus','membership',
    'paywall','upgrade','stripe','paypal','klarna','credits','guthaben']);
  const knownRoute=FW_EXEMPT.has(guardPath)
    ||LEGACY_EXACT.has(guardPath)||LEGACY_ADMIN_EXACT.has(guardPath)
    ||['profile','profile/avatar','profile/banner','profile/links']
      .includes(guardPath)
    ||/^users\/[a-z0-9._-]+$/.test(guardPath) // users%2fanna
    ||/^profile\/(avatar|banner)\/[a-z0-9._-]+$/.test(guardPath)
    ||KNOWN_FIRST.has(guardPath.split('/')[0]);
  if(knownRoute&&rawSegPath!==guardPath){
    try{const u=new URL(request.url);
      // Guard macht _ zu - (friend_voice-Alias), Nutzername mit
      // Unterstrich (users/mr_flammenfurz) darf nicht zu
      // mr-flammenfurz werden: Namens-Segmente wiederherstellen,
      // bekannte Literal-Aliase bleiben Bindestrich-Form.
      const LITERAL_SEGS=new Set(['chat-rooms','friend-voice',
        'match-voice','bug-reports','test-bots','follow-requests',
        'profile-videos','verify-email','resend-verification',
        'password-reset','logout-all','admin-mode','check-text',
        'voice-audio','game-rooms','confirm-page']);
      let decodedRaw=rawSegPath;
      for(let i=0;i<8;i++){try{const d=decodeURIComponent(decodedRaw); // 109/6373
        if(d===decodedRaw)break;decodedRaw=d}catch(e){break}}
      const rawSegs=decodedRaw.normalize('NFKC').replace(/\\/g,'/')
        .toLowerCase().split('/').map(s=>s.split(';')[0]
          .replace(/\.+$/,'')).filter(Boolean);
      const guardSegs=guardPath.split('/');
      /* 146/10061: Namens-Segment (profile/avatar|banner/<name>,
         users/<name>) case-exakt erhalten - Guard lowercased,
         Serve verlangt exakt (145/9930), sonst 404/kaputtes Bild
         fuer jeden Mixed-Case-Namen (auch MrFlammenfurz). */
      const origSegs146=decodedRaw.split('/').map(x=>x.split(';')[0]
        .replace(/\.+$/,'')).filter(Boolean);
      const rewriteSegs=guardSegs.map((seg,i)=>{
        const raw=rawSegs[i];
        const isName146=(guardSegs[0]==='users'&&i===1)
          ||(guardSegs[0]==='profile'
            &&['avatar','banner'].includes(guardSegs[1])&&i===2);
        if(isName146&&/^[A-Za-z0-9._-]+$/.test(origSegs146[i]||'')
          &&origSegs146[i].toLowerCase().replace(/[_+]/g,'-')===seg)
          return origSegs146[i];
        // 109: Nutzername mit _ oder + bleibt exakt (kein Alias).
        return raw&&/[_+]/.test(raw)&&!LITERAL_SEGS.has(seg)
          &&raw.replace(/[_+]/g,'-')===seg?raw:seg;});
      const rewritten=new Request(new URL(
        '/api/'+rewriteSegs.map(encodeURIComponent).join('/')
        +u.search,request.url),request);
      try{if(request.cf)rewritten.cf=request.cf;}catch(e){}
      request=rewritten;
      if(fwChecked)markFirewallChecked(request);}catch(e){} // 106/6073 keine Doppelzaehlung in app.js
  }
  // 113/6778: Standort nur grob - exakte Koordinaten duerfen
  // Handler/DB/Logs nie erreichen. Query-Koordinaten auf
  // Dating-Routen strippen (radius bleibt), Body auf das
  // 0,05-Raster runden wie Frontend/Handler und exakte
  // Alias-Felder entfernen. share_exact/exact/precision
  // bleiben, damit der Handler ehrlich ablehnt statt still
  // zu speichern. Kaputtes JSON bleibt Handler-400.
  if(['dating/location','dating/discover','nearby'].includes(guardPath)){
    // 114/6875: token-basiert statt exakter Liste (lat_deg/
    // geo_lat/center/point/x/y/ort/district umgingen die
    // Liste); radius/max_distance/share_exact bleiben.
    const locTok114=k=>k.normalize('NFKC')
      .replace(/([a-z0-9])([A-Z])/g,'$1_$2').toLowerCase()
      .split(/[^a-z0-9äöüß]+/).filter(Boolean);
    const LOC_TOK114=new Set(['lat','lon','lng','latitude','longitude',
      'coord','coords','coordinate','coordinates','koordinate','koordinaten',
      'location','standort','gps','geo','geolocation','address','adresse',
      'anschrift','street','strasse','straße','plz','postal','zip','city',
      'stadt','geohash','pluscode','what3words','w3w','position','pos',
      'center','point','ort','district','stadtteil','venue','place',
      'wohnort','heimatort','aufenthaltsort','town','village','gemeinde',
      'breitengrad','laengengrad','längengrad','x','y',
      // 117/7172: Alias-Felder wie Scrubber/410-Routen.
      'whereabouts','bewegungsdaten','bewegungsprofil',
      'aufenthaltsdaten','standortverlauf','locationhistory',
      'heimatadresse','privatadresse','wohnstadt','heimatstadt']);
    const isLocKey114=k=>locTok114(k).some(t=>LOC_TOK114.has(t)
      ||LOC_TOK114.has(t.replace(/\d+$/,'')) // 118/7274 whereabouts2/gps2
      ||LOC_TOK114.has(t.replace(/\d+/g,'')) // 119/7358 wohn2stadt/heimat2adresse
      ||/^(lat|lon|lng|latitude|longitude)\d+$/.test(t)
      // 119/7358: standort2name/home2city/lat2value/
      // center2lat/x2coord/geo2karte/plz2stadt erreichten
      // sonst Handler/DB/Logs.
      ||/^(standort|location|gps|position|venue|place|wohnort|heimatort|aufenthaltsort|ort|stadt|city|town)\d*(name|label|text|karte|verlauf|history)$/.test(t)
      ||/^(home|current|user|profile|my|mein|meine)\d*(city|stadt|address|adresse|location|standort|town|ort)$/.test(t)
      ||/^(lat|lon|lng|latitude|longitude|gps|coord|coords)\d*(value|wert|x|y)$/.test(t)
      ||/^(center|geo|karte|position|koordinaten)\d*(lat|lon|standort|location|karte)$/.test(t)
      ||/^[xy]\d*coord$/.test(t)
      ||/^(address|street|strasse|postal|plz)\d*(text|name|code|stadt)$/.test(t)
      // 120/7479: profilelocation/gpsposition/home2town u. a.
      ||/^(profile|account|member|gps|standort|location|track|city|stadt|ort|geo|position)\d*(location|standort|position|gps|track|town|city|stadt|ort)$/.test(t)
      ||/^(home|my|current|user|profile)\d*(town|village|gemeinde|location|standort|position|gps|track)$/.test(t)
      // 124/7867: wohnortpro/venuepro/citypro/ortpro/homepro
      // erreichten Handler/DB (123-Scrubber kannte sie schon).
      ||LOC_TOK114.has(t.replace(/(pro|plus|max|go|play|live|beta)$/,''))
      ||/^(home|wohn|heimat)(pro|plus|max|go|play|live|beta)$/.test(t)
      // 125/7965: gpslat/coordlat/citypro/ortpro im Body/Query.
      ||/^(gps|coord|coords|geo|center|position|standort|location)\d*(lat|lon|lng|latitude|longitude)$/.test(t)
      ||/^(city|ort|stadt|standort|location|gps|position)(pro|plus|max|go|play|live|beta)$/.test(t));
    try{const u113=new URL(request.url);
      let changed113=false;
      for(const k of [...u113.searchParams.keys()])
        if(isLocKey114(k)){
          u113.searchParams.delete(k);changed113=true;}
      if(changed113){
        const cfQ113=request.cf;
        request=new Request(u113.toString(),request);
        try{if(cfQ113)request.cf=cfQ113;}catch(e){}
        if(fwChecked)markFirewallChecked(request);}}catch(e){}
    if(guardPath==='dating/location'
       &&['POST','PUT','PATCH'].includes(method)){
      // 129/8362: ohne Content-Length (chunked) lief der Strip
      // gar nicht - exakte Alias-Felder erreichten Handler/DB.
      // Clone lesen, Kappe danach ehrlich (Handler lehnt zu
      // grosse Bodies selbst ab, hier nur nicht strippen).
      try{const text113=await request.clone().text();
        if(text113.length>524288)throw new Error('too large');
        const body113=text113?JSON.parse(text113):null;
        if(body113&&typeof body113==='object'&&!Array.isArray(body113)){
          const coarse113=v=>Number((Math.round(v/0.05)*0.05).toFixed(2));
          // 114/6875: nur echte Zahlen werden gerundet; String-/
          // Array-/Objekt-Koordinaten werden entfernt (Handler
          // meldet ehrlich 400), exakt erreicht ihn nie.
          if(typeof body113.latitude==='number'&&Number.isFinite(body113.latitude)
             &&Math.abs(body113.latitude)<=90)
            body113.latitude=coarse113(body113.latitude);
          else if('latitude' in body113)delete body113.latitude;
          if(typeof body113.longitude==='number'&&Number.isFinite(body113.longitude)
             &&Math.abs(body113.longitude)<=180)
            body113.longitude=coarse113(body113.longitude);
          else if('longitude' in body113)delete body113.longitude;
          // Rekursiv: {meta:{lat:..}}, {center:{..}} u. a. raus;
          // share_exact/exact/precision bleiben (Handler lehnt
          // ehrlich ab), latitude/longitude oben schon grob.
          const strip114=(o,d)=>{
            if(!o||typeof o!=='object'||d>16)return;
            for(const k of Object.keys(o)){
              if(d===0&&(k==='latitude'||k==='longitude'))continue;
              if(isLocKey114(k)||k.toLowerCase()==='home'){delete o[k];continue;}
              strip114(o[k],d+1);}};
          strip114(body113,0);
          const headers113=new Headers(request.headers);
          const out113=JSON.stringify(body113);
          headers113.set('content-length',String(new TextEncoder().encode(out113).length));
          const cf113=request.cf;
          request=new Request(request.url,{method,headers:headers113,body:out113});
          try{if(cf113)request.cf=cf113;}catch(e){}
          if(fwChecked)markFirewallChecked(request);}}catch(e){/* Handler meldet ehrlich */}
    }
  }
  // 98: Body-Limit je Route + Voice-/Standort-Format ehrlich.
  if(['POST','PUT','PATCH','DELETE'].includes(method)){ // 109 DELETE-Body-Kappe wie Firewall
    const cl=request.headers.get('content-length');
    if(cl!==null){
      if(!/^\d+$/.test(cl.trim()))return errJson(400,'invalid_request','Ungültige Anfrage.');
      if(Number(cl)>bodyLimitFor(guardPath))return errJson(413,'body_too_large','Anfrage zu groß.'); // 102/5676 Alias/kodiert
    }
    const ct=(request.headers.get('content-type')||'').toLowerCase();
    const isVoicePath=/(^|[/+-])(voice\d*(-audio|-note|-chat|audio|note|chat)?|voicenote|friend\d*voice|match\d*voice|sprach\d*nachricht|sprach-nachricht)([/+-]|$)/.test(guardPath); // 108/6275, 119/7359 voice2note/friend2voice
    if(ct&&!ct.includes('application/json')&&(isVoicePath||guardPath==='dating/location'))
      return errJson(415,'unsupported_media_type',isVoicePath?'Sprachnachricht bitte als JSON (audio_base64, mime, duration_ms) senden.':'Bitte JSON senden.');
  }
  if(!['GET','POST','PUT','PATCH','DELETE','HEAD'].includes(method))
    return errJson(405,'method_not_allowed','Methode nicht erlaubt.');
  if(method==='HEAD'){
    /*155/12997 HEAD auch aufs Profilbild/Banner (nur Lesen,
      Handler prueft Sichtbarkeit wie bei GET, Body weg). */
    if(!['health','status','live-status'].includes(guardPath)
       &&!/^profile\/(avatar|banner)\/[a-z0-9._-]+$/.test(guardPath))
      return errJson(405,'method_not_allowed','Methode nicht erlaubt.'); // 113 Auto-Live-Status HEAD
    const getRes=await handleRequest(new Request(request,{method:'GET'}),env);
    return new Response(null,{status:getRes.status,headers:getRes.headers});
  }
  // Snapshot 48: ohne DB ehrlich 503 statt 500/401-Raten in den
  // Unter-Handlern. Health antwortet selbst ehrlich (db:false, 503).
  // Snapshot 52 (KI7): Health + location-info brauchen keine DB
  // (Legacy: nur eigene Cloudflare-Stadt) - ehrlich antworten statt 503.
  // Snapshot 50: Upload ehrlich deaktiviert, direkt im Router -
  // vorher fiel GET /api/upload bzw. POST /api/media/* ins Legacy
  // und antwortete generisch 404 statt 503 upload_disabled.
  // (GET media/* bleibt Legacy-404, videos/*-Aktionen bleiben echt.)
  // Snapshot 91 (KI10, 4595): vor der DB-Pruefung - ohne DB kam
  // sonst generisch temporarily_unavailable statt upload_disabled.
  if(/^upload\d*(\/|$)/.test(guardPath)||/^media\/upload\d*(\/|$)/.test(guardPath) // 125/7962 media/upload auch GET, 126/8083 upload/x
     ||(guardPath.startsWith('media/')&&!['GET','HEAD'].includes(method))) // 124/7862 eigene Videos komplett geloescht: 410 statt 503
    return errJson(410,'feature_removed','Eigene Videos und Video-Upload wurden entfernt.');
  // 109/6377: Vorlagen/Filter/Effekte gibt es bei YouTube nicht
  // (entfernt) - ehrlich 410 statt DB-503/404-Raten, auch kodiert.
  // Suche/Link/Merken (youtube/search|check|saved) bleibt echt;
  // ohne YOUTUBE_API_KEY meldet moderation.js ehrlich
  // youtube_key_missing (Moderation der Suche laeuft davor).
  // 110/6493+6496: Varianten ehrlich statt generisch 404 -
  // face-filters/gesichtsfilter/beauty-filter/templates.json/
  // vorlagen-foo/effekt2 fielen durch die exakte Liste (109) in
  // moderation.js-404, youtube/upload ebenso statt 503. Segment
  // normalisieren (Endung/Ziffern/Trennzeichen weg), echte Routen
  // search|check|saved enthalten keines der Woerter.
  // 112/6672: YouTube komplett entfernt - jede youtube/yt-
  // Route ehrlich 410 (auch kodiert via guardPath, auch ohne
  // DB), kein Handler, kein Fake-Erfolg, keine Vorlagen/
  // Filter/Effekte. Upload darunter bleibt 503 upload_disabled.
  // 113/6777: YouTube-Segment ueberall (videos/youtube,
  // me/yt, youtube-app, you-tube waren generisch 503/404
  // statt ehrlich 410); Nutzername-Segmente bleiben Profil.
  const routeSegs113=guardPath.split('/').filter(Boolean);
  const isNameSeg113=i=>(routeSegs113[0]==='users'&&i===1)
    ||(routeSegs113[0]==='profile'
      &&['avatar','banner'].includes(routeSegs113[1])&&i===2);
  const ytSeg119=seg=>/^(youtube|you-tube|yt|youtu|ytube|ytshorts|yt-shorts|youtube-shorts|youtubeapp|youtube-app|yt-app|shorts)\d*$|^(youtube|yt|ytube)-[a-z0-9-]+$|^[a-z0-9-]+-(youtube|yt)$/.test(seg.replace(/\.[a-z0-9]+$/,''))
      ||/^(youtube|yt)(kids|music|shorts?|hd|app|premium|tv|live|search|videos?|channel|studio|gaming|movies?)(app|apps|pack|packs)?\d*$/.test(seg)
      ||/^(youtube|yt)[a-z]+\d*$/.test(seg)
      ||/^(my|the|official|google)(youtube|yt)\d*$/.test(seg)
      ||/^(shorts(yt|youtube)|(my|google|official)(yt|youtube)(shorts?|kids|music)?)\d*$/.test(seg)
      ||/^(my|the|google|official)(youtube|yt)(app|apps|kids|music|shorts?|tv|premium|live|search|videos?|channel|studio|gaming|movies?)\d*$/.test(seg) // 120/7478 myyoutubeapp
      ||/^(my|the|google|official)shorts\d*$/.test(seg) // 120 myshorts
      // 121/7587: Suffix-Komposita kidsyoutube/musicyoutube/
      // appyoutube + shorts-app/you-tube-app waren 503 statt 410.
      ||/^[a-z]+(youtube|yt)\d*$/.test(seg)
      // 122/7682: youtu-be (114-Kommentar, ging nie), shorts-
      // pro/plus/max/go/play, tube-Komposita waren 503 statt 410.
      ||/^youtu-?be\d*$/.test(seg)||/^(youtube|yt|shorts)-?(pro|plus|max|go|play|hd|4k|tv|music|kids|live|cam|camera|ar|x|me)\d*$/.test(seg)
      ||/^(live|video|my|kids|music|app)?tube(app|apps|pro|plus|max|go|play|tv|live)?\d*$/.test(seg)
      ||/^shorts-?(app|apps|video|videos)\d*$/.test(seg)
      ||/^(shorts|tube)-?(beta|new|next|lite|mini|pro|plus|max|go|play|hd|tv|live|music|kids|app|apps)\d*$/.test(seg) // 123/7763 shortsbeta/tubebeta
      ||/^you-tube(-[a-z0-9-]+)?$/.test(seg)
      ||/(^|\.)(youtube|yt)(\.|$)/.test(seg);
  // 119/7351: Ziffern-Infix youtube2kids/yt2music/
  // youtube4k/my2youtube/shorts2yt/you2tube war 503 statt
  // 410 - Segment auch ziffernlos pruefen (Name bleibt).
  const ytAt113=routeSegs113.findIndex((seg,i)=>!isNameSeg113(i)
    &&(ytSeg119(seg)||ytSeg119(seg.replace(/\d+/g,''))
      ||ytSeg119(seg.replace(/0/g,'o').replace(/\d+/g,''))
      ||ytSeg119(seg.replace(/3/g,'e')))); // 120 y0utube, 123 youtub3
  if(ytAt113>=0){
    const ytSegs=routeSegs113.slice(ytAt113+1)
      .map(seg=>seg.replace(/\.[a-z0-9]+$/,'').replace(/[-_+.]/g,''));
    if(ytSegs.some(seg=>/(upload|hochladen)/.test(seg)))
      return errJson(410,'feature_removed','Video-Upload entfernt.'); // 124/7862+135 kurz
    if(ytSegs.some(seg=>/(template|vorlage|filter|effect|effekt|sticker|gesichts|facefilter|beauty|overlay|transition|uebergang|übergang)/.test(seg)))
      return errJson(410,'youtube_templates_removed','Filter/Vorlagen entfernt.'); // 135 kurz
    return errJson(410,'youtube_removed','YouTube entfernt.'); // 135 kurz
  }
  // 112/6672: Vorlagen/Filter/Effekte auch sonst raus -
  // ausser Live/Gesichtsfilter in Live und Spiele-Effekte,
  // die echte Funktionen sind. Ehrlich 410 statt 404-Raten.
  // 113/6777: filter/filters/facefilter/beautyfilter plain
  // fehlten (nur filter-*/face-filters), Nutzername bleibt.
  // 120/7478: auch Ziffern-Infix/Leet (f2ilter/f1lter) und
  // Komposita filtervideo/filterphoto/filterz waren 503.
  const filterSeg120=seg=>
       (/^(templates?|vorlagen?|filters?|effects?|effekte?|stickers?|overlays?|transitions?|uebergaenge?|übergänge?|face-?filters?|gesichtsfilter|beauty-?filters?|filter-?effekte?)\d*$/.test(seg) // 114/6873 filter2/effect2
       ||/^(template|vorlage|effect|effekt|filter|sticker|overlay)-/.test(seg)
       ||/^(effektfilter|vorlagenfilter|filtervorlage|gesichts-filter|beauty-filter|face-filter)\d*$/.test(seg) // 114/6873 Komposita
       ||/-(filters?|templates?|vorlagen?|effects?|effekte?|stickers?|overlays?)\d*$/.test(seg) // 115/6974
       ||/^(filter|template|vorlage|effect|effekt|sticker|overlay|facefilter|beautyfilter|gesichtsfilter)(app|pack|set|bundle|studio|editor)\d*$/.test(seg) // 116/7073 filterapp/stickerpack
       // 117/7171: Komposita ohne Trenner + Plural-Pack
       // (videofilter/photofilter/filterapps/stickerpacks/
       // effects-pack/videotemplate/templatesapp waren 503).
       ||/^[a-z0-9-]*(filters?|templates?|vorlagen?|stickers?|overlays?|effects?|effekte?|facefilters?|beautyfilters?|gesichtsfilter)\d*(app|apps|pack|packs|set|bundle|studio|editor)?\d*$/.test(seg) // 118/7271 filter2app/effect2pack
       ||/^(effects?|effekte?)-(app|apps|pack|packs|set|bundle|studio|editor)\d*$/.test(seg)
       ||/^(filters?|templates?|vorlagen?|effects?|effekte?|stickers?|overlays?|facefilters?|beautyfilters?|gesichtsfilter)\d*(video|videos|photo|foto|bild|image|effekt|effect|filter|template|vorlage|sticker|overlay)\d*$/.test(seg) // 119/7352, 120 filtervideo
       ||/^(filter|template|effect|sticker|overlay|vorlage|effekt)z\d*$/.test(seg) // 120 filterz/effectz
       // 121/7588: filterpro/plus/max/cam/camera/ar, transition-
       // app, filter.2 war 503 statt ehrlich 410 (.json=Firewall-403).
       ||/^(filters?|templates?|vorlagen?|effects?|effekte?|stickers?|overlays?|transitions?|facefilters?|beautyfilters?|gesichtsfilter)(pro|plus|max|cam|camera|ar|app|apps|x|me)\d*$/.test(seg)
       ||/^(transitions?|uebergaenge?|übergänge?)-(app|apps|pack|packs)$/.test(seg)
       // 122/7683: Suffix-/Praefix-Komposita (filterhd/-live/
       // -chat/-dating/-ai, aifilter/livefilter, uebergangapp,
       // face-filter-pro) waren 503 statt ehrlich 410.
       ||/^(filters?|templates?|vorlagen?|effects?|effekte?|stickers?|overlays?|transitions?|uebergaenge?|uebergang|übergänge?|übergang|facefilters?|beautyfilters?|gesichtsfilter)(hd|4k|live|chat|dating|games?|rooms?|users?|profile|free|vip|premium|gold|ai|ki|go|play|tv|music|kids|beta|new|next|lite|mini)\d*$/.test(seg) // 123/7763 filterbeta
       ||/^(uebergang|übergang)\d*$/.test(seg) // 123 uebergang singular war 503
       ||/^(ai|ki|smart|live|chat|dating|game|room|profile|user|cam|camera|ar|x|pro|plus|max)(filters?|templates?|vorlagen?|effects?|effekte?|stickers?|overlays?)\d*$/.test(seg)
       ||/^(uebergaenge?|uebergang|übergänge?|übergang|transitions?)-?(app|apps|pack|packs|pro|plus|max)\d*$/.test(seg)
       ||/^(face|beauty|gesichts)-?filters?-(pro|plus|max|app|pack)$/.test(seg)
       // 123 Integrator (KI9-Befund): Legacy-Aliase vorlagen_app/
       // greenscreen/wallpaper/filterkamera/chromakey/hintergrund/
       // backgrounds/beautymode kamen im Router als 503 durch,
       // bevor Legacy sie als 410 sah. Nutzername bleibt Profil.
       ||/^(vorlagen?|templates?|filters?|effects?|effekte?|stickers?|overlays?)[-_](app|apps|pack|packs|pro|plus|max)$/.test(seg)
       ||/^(greenscreen|chromakey|chroma|wallpapers?|hintergrund|hintergruende|backgrounds?|beautymode|filterkamera|filtergesicht|shortss)(app|apps|pro|plus|max|bild|bilder|foto|video)?\d*$/.test(seg) // 124/7869 greenscreenpro/hintergrundbild/wallpaperapp
       ||/^(filters?|templates?|vorlagen?|effects?|effekte?|stickers?|overlays?)\.[a-z0-9]+$/.test(seg)
       // 125/7963: beauty/skin plain (Legacy kannte beauty,
       // Router gab 503) ausserhalb Live/Spiele 410.
       ||/^(beauty|skin|make-?up)(mode|filter|filters|app|apps|pro|plus|max)?\d*$/.test(seg)); // 126/8084 makeup
  if(!/^live\/gifts\/effects(\/|$)/.test(guardPath) // 135/8971 nur Geschenk-Effekte echt, live/filter+games/filter 410
     &&routeSegs113.some((seg,i)=>!isNameSeg113(i)
       &&(filterSeg120(seg)||filterSeg120(seg.replace(/\d+/g,''))
         ||filterSeg120(seg.replace(/1/g,'i').replace(/0/g,'o').replace(/4/g,'a'))
         ||filterSeg120(seg.replace(/3/g,'e'))))) // 123 filt3r/vorlag3n/eff3kt
    return errJson(410,'templates_removed','Filter/Vorlagen entfernt.'); // 135 kurz
  // 119/7360: Captcha/Turnstile gibt es nicht - nur
  // 'Ich bin kein Roboter'. Ehrlich 410 statt 503/404,
  // Nutzername-Segment bleibt Profil.
  if(routeSegs113.some((seg,i)=>!isNameSeg113(i)
       &&(/(captcha|turnstile)/.test(seg)
         ||/(captcha|turnstile)/.test(seg.replace(/\d+/g,'')) // 120 c2aptcha
         ||/(captcha|turnstile)/.test(seg.replace(/4/g,'a').replace(/1/g,'i'))))) // 120 captch4/turnst1le
    return errJson(410,'captcha_removed','Kein Captcha. Nur: Ich bin kein Roboter.'); // 135 kurz
  // 93/4776: Standort-Segment ueberall ausser dating/* (Swipe)
  // ist allgemein verboten - auch me/profile/location,
  // users/<id>/location, live/location, location/delete.
  // nearby/dating/discover bleiben Dating-Swipe mit Legacy-Gate.
  // 101/5572: Segment-Regel statt Variantenliste - koordinaten/
  // locations/location-update/location.json/geo-location-info/
  // breitengrad/lat-lon/nearby-location/%2f ehrlich 410 statt
  // Legacy-404. Nur dating/location (grob) + Swipe bleibt.
  const locPath=guardPath; // 102/5673 auch %6cocation/doppelt kodiert
  const locSegs=locPath.split('/').filter(Boolean);
  const LOC_SEG=/^(location|locations|standort|standorte|standört|geo|gps|koordinaten|coordinate|coordinates|coords|coord|latlng|geolocation|geojson|geofence|geocode|geocoding|track|tracking|position|ort|adresse|address|anschrift|wohnadresse|breitengrad|laengengrad|längengrad|lat|lon|lng|latitude|longitude|loc|locate|ortung|aufenthalt|aufenthaltsort|wohnort|heimatort|lokation|wohnstadt|heimatstadt|hometown|birthplace|venue|town|gemeinde|city|stadt|heimat|umgebung|naehe|nähe|plz|postal|zip|strasse|straße|street|hausnummer|distanz|entfernung|distance)([-.;].*)?$/; // 126/8086 plz/strasse/distanz // 113 city/stadt/heimat/umgebung // 111/6579
  // 108/6271: whereami/locateme/findme standen im Kommentar
  // hinter // und waren nie aktiv (503 statt ehrlich 410).
  const isLocSeg=seg=>LOC_SEG.test(seg)
    ||/[-+](location|standort|geo|gps|koordinaten|loc|ortung|aufenthalt|coords|position|ort|adresse|address|anschrift|town|city|stadt|place|venue|gemeinde|village)\d*$/.test(seg) // 107 +location, 110 home-address, 111 home-town/birth-place, 118 current-location2/home-address2
    ||['whereami','locateme','findme','standortlive','livelocation','livestandort','gpslive','livegps','whereareyou','wobistdu','meinstandort','mylocation','currentlocation'].includes(seg.replace(/-/g,'').replace(/\d+$/,'')) // 113, 118/7272 mylocation2
    ||/^(standort|gps|geo|location|positions|adress|koordinaten)(daten|data)$/.test(seg) // 113 standortdaten/gpsdaten/geodaten/locationdata
    ||/^(location|locations|standort|geo|gps|position|coords|coord|lat|lon|lng|latitude|longitude|breitengrad|laengengrad|längengrad|ortung|ort|adresse|address|city|stadt|heimatstadt|wohnstadt|koordinaten|koordinate|geodaten|gpsdaten|standortdaten|town|venue|place|district|stadtteil|gemeinde|village|heimat|geolocation|track|tracking|umgebung|naehe|nähe|lokation|aufenthalt|wohnort|heimatort|aufenthaltsort)\d+$/.test(seg) // 108, 114/6874, 115/6975 lat2/coord2/heimatstadt2
    ||/(standort|wohnort|heimatort|aufenthaltsort)$/.test(seg) // 115/6975 kartenstandort
    ||/^(breiten|laengen|längen)-(grad|grade)$/.test(seg) // 114/6874 breiten-grad
    // 117/7172: Karten-/Verlaufs-/Dienst-/Adress-Komposita
    // (standortkarte/locationhistory/whereabouts/heimat-/
    // privatadresse/bewegungsdaten/ortungsdienst waren 503).
    ||['standortkarte','locationhistory','whereabouts',
       'bewegungsdaten','bewegungsprofil','aufenthaltsdaten',
       'standortverlauf','gpsverlauf','ortungsdienst',
       'standortdienst','locationservice','geodienst']
       .includes(seg.replace(/-/g,''))
    ||/(adresse|anschrift)$/.test(seg.replace(/-/g,''))
    ||/^(standort|gps|location|ortungs?|geo)-(karte|verlauf|dienst|history|service|daten|data)$/.test(seg)
    // 118/7272: Ziffern-Infix + Tracking-Komposita
    // (standort2karte/gps2verlauf/location2history/wohn2ort/
    // ort2verlauf/livetracking/track2me/where2ami waren 503).
    ||/^(standort|gps|location|ort|wohn|heimat|aufenthalts)\d*(karte|verlauf|history|dienst|service|daten|data|ort)$/.test(seg)
    ||/(^|[-])(live|gps|standort|user|mein)?tracking\d*$/.test(seg)
    ||['whereami','trackme','findme','mylocation','currentlocation',
       'livetracking','standortlive'].includes(seg.replace(/[-\d]/g,''))
    // 119/7353: Ziffern-Infix geo2karte/wohn2stadt/
    // standort2name/home2address/my2city/lat2lon/
    // position2verlauf/where2are2you war 503 statt 410.
    ||(/\d/.test(seg)&&isLocSeg(seg.replace(/\d+/g,'')))
    ||/^(ort|stadt|standort|location|gps|position|venue|place|wohnort|heimatort|aufenthaltsort|city|town|village|gemeinde|district|stadtteil)\d*(name|label|text|karte|verlauf|history)$/.test(seg)
    ||/^(geo|koordinaten|gps|standort|location|position|ortungs?|bewegungs|aufenthalts|wohn|heimat)\d*(karte|verlauf|history|stadt|ort)$/.test(seg)
    ||/^(home|my|user|current|privat|private|mein|meine)\d*(address|adresse|city|stadt|location|standort|town|place|ort)$/.test(seg)
    // 120/7478: gpsposition/profilelocation/tracklocation/
    // locationtrack/locateuser/citylocation waren 503.
    ||/^(profile|account|member|gps|standort|location|track|city|stadt|ort|geo|position)\d*(location|standort|position|gps|track|tracking|town|city|stadt|ort)$/.test(seg)
    ||/^(home|my|current|user|profile)\d*(town|village|gemeinde|location|standort|position|gps|track)$/.test(seg)
    ||/^(locate|find|track)\d*(user|me|person)$/.test(seg) // 121/7589 track2user
    ||/^(position|standort|location|gps|geo|koordinaten)\d*(daten|data)$/.test(seg) // 121 position2daten
    ||/^dating\d*(location|standort|gps|geo|position)$/.test(seg) // 121 dating2location (nur dating/location grob)
    // 122/7684: pro/go-Suffix, dating2<ort/stadt/home/track/
    // karte/map>, chat/room/game+location, <pos>2live, geo2name,
    // karte/map/home+Ziffer waren 503 statt ehrlich 410.
    ||/^(position|standort|location|gps|geo|track|locate|whereami|mylocation|ort|stadt|city|home|address|adresse|karte|map|wohnort|heimatort|aufenthaltsort|wohnstadt|heimatstadt|heimat|umgebung|naehe|nähe|koordinaten|lat|lon|lng|town|village|gemeinde|venue|place|district|stadtteil|breitengrad|laengengrad|längengrad)(pro|plus|max|go|play|live|beta)\d*$/.test(seg) // 123/7763 wohnortpro u. a.
    ||/^dating\d*(ort|stadt|city|home|address|adresse|track|karte|map|town|village|gemeinde|district|stadtteil|venue|place)$/.test(seg)
    ||/^(chat|room|game|live|user|member|account|profile)\d*(location|standort|position|gps|geo)$/.test(seg)
    ||/^(position|standort|location|gps|track)\d*live\d*$/.test(seg)
    ||/^(geo|gps|position|location|standort)\d*name\d*$/.test(seg)
    ||/^(home|karte|map)\d+$/.test(seg)
    ||['karte','map'].includes(seg) // home bleibt echte Route, dating/home faellt ueber isLocSeg unten
    ||['latlon','lonlat'].includes(seg.replace(/\d+/g,''))
    // 127/8186: nearby-<Personen>/in-der-naehe/umkreis waren
    // 404 statt ehrlich 410 (Standort nur grob nur Dating;
    // Kern nearby + dating/location bleiben echt).
    ||/^(nearby[-_]?(users?|people|persons?|profiles?|members?|leute|nutzer|personen)|(users?|people|persons?|profiles?|members?|leute|nutzer|personen)[-_]nearby|in[-_]?der[-_]?naehe|umkreis|suchradius|radius)\d*$/.test(seg);
  // 100/5474+101/5573: users/<name> und profile/avatar|banner/
  // <name> sind Profile/Bilder, kein Standort (users/<id>/
  // location bleibt verboten).
  const isUserProfile=locSegs.length===2&&locSegs[0]==='users';
  const isAvatarName=locSegs.length===3&&locSegs[0]==='profile'
    &&['avatar','banner'].includes(locSegs[1]);
  const isDatingLocationVariant=locSegs[0]==='dating'&&locSegs.length>1
    &&!(locSegs.length===2&&locSegs[1]==='location')
    &&locSegs.slice(1).some(x=>isLocSeg(x)||x==='home');
  const isGeneralLocation=!isUserProfile&&!isAvatarName
    &&locSegs[0]!=='dating'&&locSegs.some(isLocSeg);
  if(isDatingLocationVariant||isGeneralLocation)
    return errJson(410,'dating_location_only','Standort nur grob im Dating.'); // 135 kurz
  // 110/6471: Text-Senden ausserhalb Live/Spiele ehrlich
  // voice_only, auch ohne DB/kodiert (war generisch 503).
  // Alt-Verlauf lesen (GET messages/comments) bleibt, Live-/
  // Spiele-Text (Wahl) bleibt, Support/Report-Text bleibt.
  // 111/6579: Varianten ehrlich auch ohne DB (messages/send,
  // comments/send, videos/:id/comments, send-text/beitrag...);
  // DELETE eigene Raumnachricht bleibt echt (110 blockierte sie),
  // messages/read + comments/voice + Live/Spiele-Text bleiben.
  // 126 TEXT+DATING: kanonische Text-Routen sind echt
  // (Einzel/Gruppe/Raum/Match), Undo/Boost Kern. Kommentare
  // bleiben Voice-only, Aliase ehrlich unsupported unten.
  const canonicalText126 =
    (method==='POST'&&['messages','messages/text','messages/send',
      'dating/messages','dating/messages/text','dating/chat',
      'dating/swipe/undo','dating/undo'].includes(guardPath)) ||
    (/^chat-rooms\/(friend-text|match-text)(\/read|\/\d+(\/edit)?)?$/.test(guardPath)) ||
    (/^chat-rooms\/(friend-voice|match-voice)\/text$/.test(guardPath)&&method==='POST') ||
    (/^chat-rooms\/\d+\/(messages|text)$/.test(guardPath)&&['POST','GET'].includes(method)) ||
    (/^chat-rooms\/\d+\/voice\/(text|message|messages)$/.test(guardPath)&&method==='POST') ||
    (/^(dating\/)?matches\/\d+\/(text|message|messages|chat|nachricht|voice)$/.test(guardPath)&&['POST','GET'].includes(method));
  if(['POST','PUT','PATCH','DELETE'].includes(method)&&!canonicalText126
     &&!routeSegs113.some(seg=>/^comments?\d*$/.test(seg.replace(/^-+|-+$/g,''))) // 153/KI46 12353 Kommentare geloescht: 410 unten statt 400
     &&(['friends/messages','inbox/messages','comments','comments/text'].includes(guardPath)
        ||/^(messages|comments|dating\/messages|dating\/chat|friends\/messages|inbox\/messages)\/(text|send|send-text|text-message|nachricht|nachrichten|schreiben)$/.test(guardPath)
        ||/^comments\/\d+\/text$/.test(guardPath)
        ||/^videos\/\d+\/comments(\/text)?$/.test(guardPath)
        ||(/^chat-rooms\/(\d+|friend-voice|match-voice)\/(messages|text|send-text|text-message|textnachricht|textnachrichten|nachricht|nachrichten|schreiben|beitrag\d*|beitraege\d*|post|dm|privatnachricht)(\/|$)/.test(guardPath) // 119/7354 beitrag2
          &&!(method==='DELETE'&&/^chat-rooms\/\d+\/messages\/\d+$/.test(guardPath)))
        // 112/6674: Text-Senden generisch ausser Live/Spiele/
        // Support/Admin/Moderation/Report (dort Text erlaubt
        // bzw. Wahl); Voice-Segmente bleiben echt.
        ||(!/^(live|games|game-rooms|support|admin|moderation|report)(\/|$)/.test(guardPath)
          &&guardPath.split('/').some(seg=>
            /^(text|send-text|text-send|sendtext|text-message|textnachricht\d*|schreiben|beitrag-schreiben|nachricht-senden|chattext|textchat|message-text|nachrichten-text|dm-text|privattext|text-beitrag|beitrag-text|send\d*text|text\d*send|nachricht\d*senden|chat\d*text|text\d*chat|dm\d*text|message\d*text|privat\d*text|nachricht\d*text|text\d*nachricht|chat\d*nachricht|nachricht\d*chat|privat\d*nachricht|dm\d*nachricht|message\d*send|send\d*message|kommentar\d*senden|antwort\d*senden|nachricht\d*schreiben)$/.test(seg)
            // 126/8085: generisches Text-Segment (me/message,
            // dating/dm, chat-rooms/<id>/chat|kommentar,
            // matches/<id>/antwort, sms/txt/chatten u. a.)
            // ausser Live/Spiele/Support/Admin/Moderation/
            // Report (dort Text/Wahl erlaubt) voice_only.
            ||(/^(messages?|nachrichten?|chat|dm|kommentare?|comments?|antwort|antworten|reply|replies|sms|txt|chatten|texten|schriftlich|kurzmitteilung|keyboard|tastatur|tippen|typing|send-message|message-send|kommentar-senden)\d*$/.test(seg)
              // Kern bleibt: messages/read (gelesen) +
              // eigene Raumnachricht loeschen (DELETE).
              &&guardPath!=='messages/read'
              &&!(method==='DELETE'
                &&/^chat-rooms\/\d+\/messages\/\d+$/.test(guardPath))))) // 115/6976, 118/7276, 119/7354, 121/7589 chat2nachricht u. a.
        ||/^(users\/[^/]+|profile|me)\/(message|messages|chat|dm)(\/(text|send))?$/.test(guardPath)
        ||/^(dating|friends|inbox)\/\d+\/(message|messages|chat|dm|nachricht|nachrichten|beitrag|antwort|antworten|reply|replies|typing|schreiben|schriftlich|chatten|texten|kurzmitteilung|text|sms|txt|texting|kurznachricht)$/.test(guardPath) // 124/7868 schriftlich/chatten/texten
        // 121/7589: Match-Text auch ohne DB ehrlich voice_only
        // (mit DB tat app.js es, ohne kam generisch 503);
        // voice/call-signal bleiben echt.
        ||/^(dating\/)?matches\/\d+\/(message|messages|chat|dm|nachricht|nachrichten|beitrag|antwort|antworten|reply|replies|typing|schreiben|schriftlich|chatten|texten|kurzmitteilung|text|textnachricht|kommentar|kommentare|note|notiz|text-message|send-text|sms|txt|texting|kurznachricht|direktnachricht|chatnachricht|privatnachricht|tippen|tastatur|keyboard|kommentieren|posten)\d*$/.test(guardPath) // 124/7868 schriftlich/chatten/texten/kurzmitteilung
        ||/^(dating\/)?matches\/\d+\/call\/(message|messages|chat|dm|nachricht|text|beitrag|antwort|reply|typing|note|notiz|text-message|send-text|sms|txt)\d*$/.test(guardPath)
        ||/^chat-rooms\/whatsapp\/(message|messages|chat|dm|nachricht|nachrichten|beitrag|antwort|reply|typing|schreiben|schriftlich|chatten|texten|kurzmitteilung|tippen|text|note|notiz|text-message|send-text)\d*$/.test(guardPath) // 124/7868
        ||/^(dating|friends|inbox)\/\d+\/(note|notiz|text-message|send-text)\d*$/.test(guardPath)
        ||/^(messages|comments)\/(send|text)\d+$/.test(guardPath)
        ||/^videos\/\d+\/(kommentar|kommentare)\d+$/.test(guardPath)
        ||/^videos\/\d+\/kommentare?$/.test(guardPath) // 119/7354 Text-Kommentar, Voice bleibt
        ||/^comments\/\d+\/(reply|antwort)\d*$/.test(guardPath)
        // 125/7964: whatsapp/message, dm, nachricht, tippen,
        // typing, private-message oben waren 503 statt voice_only.
        ||/^whatsapp\/(message|messages|chat|dm|nachricht|nachrichten|beitrag|antwort|reply|typing|schreiben|schriftlich|chatten|texten|kurzmitteilung|tippen|text|note|notiz|text-message|send-text)\d*$/.test(guardPath)
        ||/^(dm|nachricht|nachrichten|tippen|typing|tastatur|private-message|direktnachricht|kurznachricht|textnachricht)\d*$/.test(guardPath)))
    return errJson(400,'unsupported_content','Das geht hier nicht. Text oder Sprachnachricht kannst du im Chat senden, Kommentare gehen als Sprachnachricht. Es wurde nichts gesendet.');
  // 122/7687: Dating-Call-Signal ist kein Text-Kanal - SDP
  // s=<Text>/i=/u=/e=/p=/a=x-<custom> und Candidate-Freitext
  // hinter 'typ host' wurden gespeichert + ans Match geliefert
  // (app.js prueft nur Form/Koordinaten). Echte Browser-SDP
  // (s=-, Standard-a=-Zeilen) bleibt unveraendert echt.
  // 123/7767: keine Content-Length-Kappe mehr - Whitespace-
  // Padding >65536 umging den Check komplett (Body-Kappe
  // 512 KB oben bleibt, Clone-Parse ist begrenzt).
  if(method==='POST'&&/^(dating\/)?matches\/\d+\/call\/signal$/.test(guardPath)){
    try{const b122=await request.clone().json();
      const sdps122=[b122?.sdp,b122?.payload?.sdp].filter(x=>typeof x==='string');
      const cands122=[b122?.candidate,b122?.payload?.candidate].filter(x=>typeof x==='string');
      // 125/7966: SDP-Zeilen-Whitelist (sdpLineBad125) statt
      // Einzel-Checks - unbekannte a=-Zeilen, Satz-Text in
      // fmtp/rtpmap/group/setup/fingerprint/m=/b=/t=/k= und
      // kaputte a=candidate waren Text-Kanal. Candidate nur
      // IP/mDNS-Adresse + Whitelist-Paare (candLineOk125).
      const badSdp122=sdps122.some(t=>t.split(/\r?\n/).some(sdpLineBad125));
      const badCand122=cands122.some(c=>!candLineOk125(c))
        // 124/7866: sdpMid war freier Text (<=64, mit Leerzeichen
        // gespeichert+geliefert) - nur Token wie echte Browser.
        ||(b122?.payload&&typeof b122.payload==='object'
          &&b122.payload.sdpMid!==undefined&&b122.payload.sdpMid!==null
          &&!(typeof b122.payload.sdpMid==='string'
            &&/^[A-Za-z0-9_-]{1,64}$/.test(b122.payload.sdpMid)))
        ||(b122?.payload&&typeof b122.payload==='object'
          &&b122.payload.usernameFragment!==undefined
          &&b122.payload.usernameFragment!==null
          &&!(typeof b122.payload.usernameFragment==='string'
            &&/^[A-Za-z0-9+/=_-]{1,64}$/.test(b122.payload.usernameFragment)));
      if(badSdp122||badCand122)
        return errJson(400,'invalid_signal','Ungültiges Anruf-Signal. Es wurde nichts gesendet.');
    }catch(e){/* kaputtes JSON meldet der Handler ehrlich */}
  }
  // 124/7862 (Hats): Nicht-Kern KOMPLETT geloescht, ehrlich
  // 410 statt Legacy/App-Altlast. Kern bleibt Dating/Chat/
  // Live/Spiele/Profil/Wallet/Geschenke/Support/Admin/News.
  // Voice-only oben bleibt voice_only (Textchat geloescht,
  // aber ehrlich als Sprachnachricht-Hinweis), YouTube/Filter/
  // Standort/Captcha oben behalten ihre 410-Codes.
  const origFirst124=origPath124.split('/')[0];
  const aliasGone124=Object.prototype.hasOwnProperty.call(
      {'chat':1,'chats':1,'chatroom':1,'chatrooms':1,'game':1,
       'spiel':1,'spiele':1,'game-room':1,'spielraum':1,
       'livestream':1,'livestreams':1,'live-rooms':1,'stream':1,
       'streams':1,'dating-app':1,'menu':1,'menue':1,
       'navigation':1,'nav':1},origFirst124)
    ||['home/menu','me/menu','profile/menu'].includes(origPath124);
  // 126/8082: geloeschte Aliase auch als Segment (me/feed,
  // dating/create, me/explore|studio|social|oauth, upload/x,
  // media jede Methode, kommentar, hochladen, erstellen,
  // shortvideos, videoclips, repost, telefonat/facetime/
  // zoom/skype/videotelefonie/anrufen/sprachanruf/audio-call
  // waren 503 statt ehrlich 410). Kern-Ausnahmen: Live/
  // Spiele/Support/Admin-Segmente (live/like, live/poll/
  // create), dating/likes, matches/<id>/call|voice,
  // profile/social|oauth (Profil-Links), Namens-Segmente.
  const GONE_SEG126=new Set(['highlights','highlight','stories',
    'story','posts','post','beitraege','beiträge','reels','reel',
    'beitrag','kommentare','kommentar','videos','video','feed',
    'create','explore','entdecken','foryou','for-you','newsfeed',
    'timeline','pinwand','studio','upload','media','videochat',
    'video-chat','videocall','video-call','anruf','videoanruf',
    'social','oauth','oauth2','sso','social-login','sociallogin',
    'openid','oidc','saml','shortvideos','kurzvideo','kurzvideos',
    'clip','clips','videoclips','video-clips','hochladen',
    'videoupload','uploadvideo','erstellen','meine-videos',
    'meine-beitraege','profilvideos','profil-videos','repost',
    'reposts','telefonat','facetime','face-time','zoom','skype',
    'videotelefonie','videotelefonat','anrufen','sprachanruf',
    'telefonanruf','audiocall','audio-call','google-meet',
    'creator','creators','meet','telefonieren','voicechat','voice-chat','sprachchat','audiochat','audio-chat','auth',
    'my-feed','news-feed','discover-feed','fyp','create-menu','creator-studio','zoom-meeting','teams','teams-call','microsoft-teams','webex','gotomeeting','google-meet2','shorts-app']); // 135/8971
  // 153/KI46 12354: feed-2/_feed/feed_/posts2/stories2 waren
  // 503 statt 410 - Segment trimmen + Ziffern-Suffix weg.
  const segNorm153=seg=>seg.replace(/^-+|-+$/g,'')
    .replace(/-?\d+$/,'');
  // 153/KI46 12355: geloeschte Spiele (genau 8 Kernspiele
  // bleiben) als Segment ueberall, Namens-Segment bleibt Profil.
  const GONE_GAME153=new Set(['roulette','slots','slot','bingo',
    'poker','schach','chess','blackjack','wuerfelspiel',
    'ratespiel','guess-game']);
  const segGone124=routeSegs113.some((rawSeg,i)=>{
    if(isNameSeg113(i))return false;
    const seg=segNorm153(rawSeg);
    // 153/KI46 12356: keine Blanket-Ausnahme live/games/
    // support/admin mehr (live/feed, games/videos, live/
    // comments waren 503) - nur echte Kern-Routen frei:
    // live/like, live/events|poll/create, dating/likes,
    // Match-Call, Profil-Links, me/creator eng (147).
    if(guardPath==='live/like'&&seg==='like')return false;
    if(['live/events/create','live/poll/create'].includes(guardPath)
       &&seg==='create')return false;
    if(routeSegs113[0]==='me'&&routeSegs113[1]==='creator'
       &&['creator','creators','upload','kyc'].includes(seg))
      return false;
    if(routeSegs113[0]==='profile'
       &&['social','oauth','oauth2','sso'].includes(seg))
      return false;
    return GONE_SEG126.has(seg)||GONE_GAME153.has(seg)
      // like/likes/comment(s)/call(s) als Segment geloescht,
      // ausser Kern dating/likes + Match-Anruf.
      ||((seg==='like'||seg==='likes')&&guardPath!=='dating/likes')
      ||seg==='comment'||seg==='comments'
      ||((seg==='call'||seg==='calls')
        &&!/^(dating\/)?matches\/\d+\//.test(guardPath))
      // 126/8082 Komposita + Provider-Login als Segment.
      ||/^(video-?hochladen|beitrag-?erstellen|neuer-?beitrag|video-?erstellen|create-?video|video-?create)$/.test(seg)
      ||/^(google|facebook|apple|tiktok|instagram|microsoft|github|discord|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|zoom|skype|x)-login\d*$/.test(seg) // 135 google-login2
      ||/^(oauth|sso|openid)-(google|facebook|apple|tiktok|instagram|microsoft|github|discord|x)\d*$/.test(seg);}); // 135 oauth-google
  if(aliasGone124||segGone124
     ||/^(feed|create|videos?|comments?|kommentare?|like|likes|profiles|explore|entdecken|foryou|for-you|newsfeed|timeline|pinwand|kurzvideos?|shortvideos|clips?|videoclips|video-clips|videochat|video-chat|videocall|video-call|call|calls|anruf|videoanruf|social|oauth|oauth2|sso|social-login|sociallogin|openid|oidc|saml|studio|upload|media|hochladen|videoupload|uploadvideo|erstellen|reposts?|telefonat|facetime|face-time|zoom|skype|videotelefonie|videotelefonat|anrufen|sprachanruf|telefonanruf|audiocall|audio-call|google-meet|creators?|own-videos|my-videos|ownvideos|myvideos|oauth2callback|sso-login|openid-connect|facefilter|beautyfilter)\d*(\/|$)/.test(guardPath) // 133+125 Aliase
     ||/^auth\/(social|social-login|oauth|oauth2|sso|openid|google|facebook|apple|tiktok|instagram|microsoft|github|discord|x|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|zoom|skype)(\/|$)/.test(guardPath) // 125+126/8082 Social-Login-Anbieter
     ||/^(google|facebook|apple|tiktok|instagram|microsoft|github|discord|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|zoom|skype|x)-login(\/|$)/.test(guardPath) // 126/8082
     ||/^login\/(google|facebook|apple|tiktok|instagram|microsoft|github|discord|x|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|zoom|skype)(\/|$)/.test(guardPath) // 126/8082
     ||/^(login|auth)-(google|facebook|apple|tiktok|instagram|microsoft|github|discord|x|twitter|twitch|spotify|telegram|linkedin|snapchat|reddit|steam|paypal|signal|whatsapp|zoom|skype)(\/|$)/.test(guardPath) // 133
     ||/^(loginwith|signinwith)(google|facebook|apple|tiktok|instagram|microsoft|github|discord|x)(\/|$)/.test(guardPath) // 133
     ||/^(signin|sign-in)(-|\/|$)/.test(guardPath) // 133 Social-Login geloescht
     ||guardPath==='me/profile-videos'||guardPath.startsWith('me/videos/')
     ||/^chat-rooms\/(chatliste|inbox|threads)(\/|$)/.test(guardPath)
     ||guardPath==='chat-rooms/whatsapp/group')
    return errJson(410,'feature_removed','Entfernt.'); // 133 kurz
  // 153/KI3 (11924+11927): Echtgeld-Routen ehrlich 410 VOR dem
  // DB-Gate (wie Legacy gone111). Ohne DB kam sonst retryable
  // 503 'gleich erneut' fuer Topup/PayPal/Stripe/Checkout -
  // Echtgeld ist aber dauerhaft aus, nichts wird abgebucht.
  // Kern shop/catalog|purchase + wallet/exchange unberuehrt.
  // 155/13378: Webhook-Varianten (webhooks/stripe, stripe/webhook,
  // paypal-webhook, payments/webhook) fielen auf 404/401 statt
  // ehrlich 410 - es gibt KEINEN Webhook-Endpunkt, keine Signatur-
  // pruefung und keine Gutschrift per Webhook, solange Echtgeld aus ist.
  if(/^(webhooks?|stripe-webhook|paypal-webhook)(\/|$)/.test(guardPath)
     ||/^(stripe|paypal|payments?)\/webhooks?(\/|$)/.test(guardPath)
     ||/^(topup|top-up|paypal|stripe|payout|payouts|checkout|payments?|create-paypal-order|paypal-return|create-checkout-session|stripe-webhook|request-payout|buy-coins|buy-diamonds)\d*(\/|$)/.test(guardPath)
     ||/^(shop\/(topup|top-up|paypal|stripe|checkout|buy|coins|diamonds)|wallet\/(topup|top-up|buy|checkout|paypal|stripe)|coins\/(buy|topup|top-up|checkout)|diamonds\/(buy|topup|top-up)|buy\/(coins|diamonds)|admin\/payouts)\d*(\/|$)/.test(guardPath))
    return errJson(410,'topup_not_activated','Echtgeld-Aufladung ist noch nicht aktiviert. Kaufen geht aktuell mit Coins oder Diamanten im Shop. Es wurde nichts abgebucht und nichts gutgeschrieben.');
  if(!env.DB&&!['health','status','live-status'].includes(guardPath)) return errJson(503,'temporarily_unavailable','Gerade nicht möglich. Bitte gleich noch einmal versuchen.'); // 88/4262: kein DB-Wortlaut an Nutzer, Health=Diagnose
  // Health bleibt auch bei kaputtem DDL/DB ehrlich (db:false, 503),
  // statt vorher im Compat-Lauf mit 500 zu enden.
  if(guardPath==='status'||guardPath==='live-status'){ // 113 Auto-Live
    // 129/8368: Auto-Live raeumt alte Spiele-Raeume auf (nur
    // Spiele-Raeume, s. cleanupGameRooms129) und meldet die
    // aktive Zahl ehrlich dazu (null = Tabelle fehlt noch).
    await cleanupGameRooms129(env).catch(()=>0);
    const sr=await handleNew(request,env);
    if(method==='GET'&&sr.status===200&&env.DB){
      try{const row=await env.DB.prepare(
        `SELECT COUNT(*) AS n FROM game_rooms
          WHERE status IN ('waiting','playing')`).first();
        const data=await sr.clone().json();
        data.game_rooms_active=Math.max(0,Math.floor(Number(row?.n)||0));
        const headers=new Headers(sr.headers);headers.delete('content-length');
        return finalize(new Response(JSON.stringify(data),
          {status:200,headers}));}catch(e){/* Status bleibt ehrlich */}
    }
    return finalize(sr);}
  if(guardPath==='health'){ // 102 kodiert
    // 97/5165: heilbare DB erst heilen (Compat), sonst falscher
    // DB-Fehler bei ok Login. Echter Ausfall: Compat wirft, App-
    // Health meldet dann ehrlich db:false/503.
    if(env.DB){try{await ensureCompat(env)}catch(e){console.error('router health compat',e&&e.message)}}
    const hr=await handleNew(request,env); // 88/4270 Header auch Health
    return finalize(hr);} // 98: Header/Scrub zentral wie alle Antworten
  // Snapshot 54 (KI8): DB verbunden, aber DDL/Compat schlaegt fehl
  // (DB down/gesperrt) = ehrlich 503 statt generisch 500.
  // 93 Login-Prioritaet (Hats-Screenshot 'Gerade nicht moeglich'
  // bei Anmeldung, Health ok): Compat-Probe darf den Eintritt
  // (Login/Registrierung/Bestaetigung/Reset/Social) nie komplett
  // blockieren. Handler pruefen selbst ehrlich + heilen Kern-
  // Tabellen; nur andere Routen bekommen ehrlich 503.
  // 95/4979: me = Session-Probe beim Start (Ladebalken/Login-
  // Eintritt), me/moderation* = Einspruch Gesperrter - Compat-/
  // Gate-Fehler darf beides nicht komplett blockieren.
  const ENTRY_PATHS=new Set(['login','register','verify-email','resend-verification','password-reset/request','password-reset/confirm','password-reset/confirm-page','logout','logout-all','me','me/moderation','me/moderation/appeal','me/moderation/ack']);
  // 93 100x-Pruefung: auth/social auch exakt (ohne Slash) und
  // Logout als Ausgang - Compat-/Gate-Fehler darf niemanden in
  // der Sitzung einsperren. Login-Bypass selbst unveraendert.
  const isEntry=ENTRY_PATHS.has(guardPath)||guardPath==='auth/social'||guardPath.startsWith('auth/social/'); // 102 kodiert
  // 99 Zusatz Profil: 'Profil Zahlen/Details konnten nicht
  // geladen' - Profil-Lese-Endpunkte duerfen nicht an einem
  // Compat-/Gate-FEHLER scheitern (Handler lesen selbst ehrlich
  // aus der DB und melden echte Fehler selbst). Firewall und
  // eine echte Sperr-Antwort des Gates gelten weiter.
  const isProfileRead=method==='GET'&&(['me/profile','me/stats','me/activity','me/visibility','me/profile-videos','profile','friends'].includes(guardPath)
    ||guardPath.startsWith('profile/')||/^users\/[^/]+$/.test(guardPath)); // 106/6071 kodiert wie Klartext
  // 101 Zusatz Wallet: Lesen wie Profil - Compat-/Gate-FEHLER
  // (fremder Kern) darf Wallet nicht pauschal 503 geben; der
  // Handler meldet einen echten Wallet-DB-Fehler selbst ehrlich.
  const isWalletRead=method==='GET'&&['wallet','wallet/transactions'].includes(guardPath); // 106/6071
  const compatExempt=isEntry||isProfileRead||isWalletRead;
  // 103 Backend-down-Fix: Compat ist Heilung, kein Gate. Ein
  // Compat-Fehler darf nie wieder das ganze Backend pauschal
  // mit 503 'Gerade nicht moeglich' sperren (live: Health/Me/
  // Wallet ok, alles andere 503). Handler melden echte Fehler
  // selbst ehrlich, DB-Fehler mappt der Catch unten auf 503.
  try{await ensureCompat(env);}
  catch(e){console.error('router compat (weiter zum Handler)',e&&e.message);}
  // Snapshot 55 (KI8): Gate-Fehler (DB weg) ehrlich 503 statt 500;
  // Unter-Handler muessen eine Response liefern, sonst JSON-500
  // statt Absturz/leerer Antwort beim Frontend.
  let gate=null;
  // 98: Ohne Session-Cookie kann das Gate niemanden sperren
  // (sessionUser=null) - ensureModeration-Sturm (~17 Calls kalt)
  // dann gar nicht erst ausloesen.
  if(request.headers.get('cookie')){
  try{gate=await suspensionGate(request,env,guardPath);} // 103 kodiert wie Routing
  catch(e){ // Snapshot 86: einmal erneut versuchen statt falschem DB-Fehler bei kurzem D1-Aussetzer.
    await new Promise(r=>setTimeout(r,250));
    try{gate=await suspensionGate(request,env,guardPath);}
    catch(e2){console.error('router gate (Fallback)',e2&&e2.message);
    // 103/5773: Gate-Fehler (Ensure/DDL) sperrt nicht mehr
    // pauschal alles 503 aus - Sperre direkt aus der Session
    // pruefen (is_banned/suspended_until), sonst Handler.
    gate=null;
    if(!compatExempt){
      try{const u=await sessionUser(env,request);
        const susp=u&&suspensionActive(u);
        if(susp)gate=errJson(403,susp.permanent?'permanent_ban':'suspended',
          susp.permanent?'🚫 Dieses Konto ist dauerhaft gesperrt.':'🚫 Konto ist gerade gesperrt.');
      }catch(e3){console.error('router gate fallback',e3&&e3.message);
        if(method!=='GET') // Mutation ohne Sperr-Pruefung: ehrlich 503
          return errJson(503,'temporarily_unavailable','Gerade nicht möglich. Bitte gleich noch einmal versuchen.');}
    }}}
  }
  if(gate) return finalize(gate); // 98: Gate-Antwort mit Headern/Scrub
  // 102/5672+5673: Routing-Entscheidung auf Guard-Pfad
  // (kodiert/doppelt kodiert erreicht sonst falschen Handler,
  // z. B. dating%252flocation -> app.js-404 statt Legacy).
  // 105/5971: bekannte Routen oben auf Guard-Form umgeschrieben,
  // Nutzername-Segmente (users/<name> u. a.) bleiben exakt.

  // ---- 134/KI6: Leave nur Engine (eine Wahrheit) ----
  // Vorher eigene Router-Logik: Host loeschte auch beendeten
  // Raum samt Chat fuer alle, andere eigene Raeume blieben
  // (genau-1 verletzt), Gast-Bot ohne seatToBot-Regeln.
  // Engine: Host=beendet+geloescht, Gast spielend=Bot-Sitz,
  // Gast wartend/Zuschauer=Platz frei, beendet=nur Mitglied
  // weg, andere eigene Raeume mit verlassen, idempotent,
  // CSRF-Header ODER Same-Origin-Beacon, Body nur {reason}.
  const gameLeave129=/^(?:game-rooms|games)\/(\d+)\/leave$/.exec(guardPath);
  if(method==='POST'&&gameLeave129&&env.DB){
    return finalize(await handleGameRoomLeave(request,env,guardPath));
  }
  if(method==='GET'&&guardPath==='game-rooms'&&env.DB){
    // 129/134: Liste auto-live (Cleanup) + Pagination;
    // genau 1 Raum je Host, nur der neueste gelistet (andere
    // mit echten Spielern nicht gekickt, nur nicht doppelt).
    const me129=await sessionUser(env,request).catch(()=>null);
    if(me129){
      await cleanupGameRooms129(env).catch(()=>0);
      const u129=new URL(request.url);
      const limRaw=u129.searchParams.get('limit');
      const offRaw=u129.searchParams.get('offset');
      if((limRaw!==null&&!/^[1-9]\d{0,5}$/.test(limRaw))
         ||(offRaw!==null&&!/^\d{1,6}$/.test(offRaw)))
        return finalize(errJson(400,'invalid_pagination',
          'Limit/Offset bitte als ganze Zahlen angeben.'));
      const limit129=Math.min(50,Math.max(1,Number(limRaw)||50));
      const offset129=Math.min(10000,Number(offRaw)||0);
      try{
        const {results}=await env.DB.prepare(
          `SELECT r.*,u.username AS host_username,u.display_name AS host_display_name,
             u.avatar_url AS host_avatar_url,NULL AS host_avatar_etag153,pm153.etag AS host_avatar_etag153,
             (SELECT COUNT(*) FROM game_room_members m
               WHERE m.room_id=r.id AND m.role='player') AS players,
             (SELECT COUNT(*) FROM game_room_members m
               WHERE m.room_id=r.id AND m.role='spectator') AS spectators
            FROM game_rooms r JOIN users u ON u.id=r.host_id
            LEFT JOIN profile_media pm153 ON pm153.user_id=u.id AND pm153.kind='avatar' /*153/11951*/
           WHERE r.visibility='public'
             AND r.status IN ('waiting','playing')
             AND r.game_type IN ('ludo','vier-gewinnt','tic-tac-toe',
               'tictactoe','kniffel','mau-mau','domino','memory','quiz')
             AND EXISTS(SELECT 1 FROM game_room_members hm
                        WHERE hm.room_id=r.id AND hm.user_id=r.host_id)
             AND NOT EXISTS(SELECT 1 FROM blocks bl
               WHERE (bl.blocker_id=? AND bl.blocked_id=r.host_id)
                  OR (bl.blocker_id=r.host_id AND bl.blocked_id=?))
           ORDER BY r.id DESC LIMIT 501`)
          .bind(me129.id,me129.id).all().catch(async()=>
            env.DB.prepare(
          `SELECT r.*,u.username AS host_username,u.display_name AS host_display_name,
             u.avatar_url AS host_avatar_url,
             (SELECT COUNT(*) FROM game_room_members m
               WHERE m.room_id=r.id AND m.role='player') AS players,
             (SELECT COUNT(*) FROM game_room_members m
               WHERE m.room_id=r.id AND m.role='spectator') AS spectators
            FROM game_rooms r JOIN users u ON u.id=r.host_id
           WHERE r.visibility='public'
             AND r.status IN ('waiting','playing')
             AND r.game_type IN ('ludo','vier-gewinnt','tic-tac-toe',
               'tictactoe','kniffel','mau-mau','domino','memory','quiz')
             AND EXISTS(SELECT 1 FROM game_room_members hm
                        WHERE hm.room_id=r.id AND hm.user_id=r.host_id)
           ORDER BY r.id DESC LIMIT 501`).all());
        const seen129=new Set(),dedup129=[];
        for(const r of results||[]){
          // 134: genau 1 Raum je Host (nicht je Host+Spiel).
          const key=String(r.host_id);
          if(seen129.has(key))continue;
          seen129.add(key);dedup129.push(r);}
        const page129=dedup129.slice(offset129,offset129+limit129);
        const hasMore129=dedup129.length>offset129+limit129
          ||(results||[]).length>500;
        return finalize(new Response(JSON.stringify({ok:true,
          truncated:hasMore129,has_more:hasMore129,
          limit:limit129,offset:offset129,
          next_offset:hasMore129?offset129+limit129:null,
          rooms:page129.map(r=>({id:r.id,game_type:r.game_type==='tictactoe'?'tic-tac-toe':r.game_type, // 134 Alias kanonisch, genau 8
            title:String(r.title||'').slice(0,80),status:r.status,
            waiting_room:r.status==='waiting',
            host_username:r.host_username,
            host_display_name:String(r.host_display_name||'').slice(0,80),
            is_mine:r.host_id===me129.id,
            /*153/11951: gespeicherte URL traegt ?v=<ETag> - alte
              Regex ohne Query verwarf JEDES echte Profilbild in
              der Spiele-Liste (nur Initiale). Jetzt: frischer
              profile_media-ETag zuerst, sonst nur eigener Name
              mit optionalem ?v= (Imitation bleibt draussen).*/
            host_avatar_url:(()=>{const hn153=String(r.host_username||'');
              if(/^[A-Za-z0-9._-]{1,64}$/.test(hn153)
                &&/^[a-f0-9]{8,64}$/.test(String(r.host_avatar_etag153||'')))
                return '/api/profile/avatar/'+hn153+'?v='+r.host_avatar_etag153;
              const m153=typeof r.host_avatar_url==='string'
                &&/^\/api\/profile\/avatar\/([A-Za-z0-9._-]{1,64})(\?v=[a-f0-9]{8,64})?$/
                  .exec(r.host_avatar_url);
              return m153&&m153[1]===hn153?r.host_avatar_url:null})(),
            max_players:r.max_players,players:r.players,
            spectators:r.spectators,ai_fillers:r.ai_fillers,
            ai_strength:r.ai_strength,created_at:r.created_at}))}),
          {status:200,headers:{'content-type':
            'application/json; charset=utf-8',
            'cache-control':'private, no-cache'}}));
      }catch(e){/* App-Liste als Fallback unten */}
    }
  }
  if(method==='POST'&&guardPath==='game-rooms'&&env.DB){
    // 130/KI6 (8451): KEIN Loeschen/409 mehr vor der Validierung
    // (ungueltiger Body/Rate/Moderation loeschte sonst den alten
    // Nur-Host-Raum und erstellte keinen neuen). Genau-1-Regel
    // macht app.js nach Validierung + Unique-Index; hier nur
    // Alt-Cleanup (Doppel/ohne Host-Mitglied/>24h).
    await cleanupGameRooms129(env).catch(()=>0);
  }
  const matchVoice129=/^(?:dating\/)?matches\/(\d+)\/(voice|chat)$/
    .exec(guardPath);
  if(matchVoice129&&env.DB&&['GET','POST'].includes(method)){
    await purgeFakeMatchVoice129(env,Number(matchVoice129[1]));
    if(method==='POST'){
      try{
        const b129=await request.clone().json();
        const audio129=(b129&&typeof b129.audio==='object'
          &&!Array.isArray(b129.audio))?b129.audio:b129;
        const data129=audio129?.data_base64||audio129?.audio_base64;
        const hasText129=['text','body','message'].some(f=>
          b129?.[f]!==undefined&&b129?.[f]!==null&&b129?.[f]!=='');
        if(data129!==undefined&&!hasText129
           &&!voiceMagicOk129(audio129?.mime,data129))
          return finalize(errJson(400,'invalid_voice',
            'Die Datei ist keine gültige Sprachnachricht dieses Typs. Es wurde nichts gesendet.'));
      }catch(e){/* kaputtes JSON meldet der Handler ehrlich */}
    }
  }
  // 133: Test-Dating-Match (Chat/Voice/Call) nur Haupt-Admin.
  // Normaler Nutzer mit geratener Match-ID: ehrlich 404.
  const testMatch133=/^(?:dating\/)?matches\/(\d+)\/(?:call|voice|chat|message|messages|signals)(?:\/|$)/.exec(guardPath);
  if(testMatch133&&env.DB&&request.headers.get('cookie')){
    try{
      const me133=await sessionUser(env,request).catch(()=>null);
      if(me133){ /*145/9923 Bot-Match nie, auch Haupt-Admin nicht*/
        const row133=await env.DB.prepare(`SELECT u.is_test_bot FROM matches m
          JOIN users u ON u.id=CASE WHEN m.user_a_id=? THEN m.user_b_id ELSE m.user_a_id END
          WHERE m.id=? AND (m.user_a_id=? OR m.user_b_id=?)`)
          .bind(me133.id,Number(testMatch133[1]),me133.id,me133.id).first();
        // 134/8818: Bot-Flag alle Alt-Schreibweisen (yes/2/+1/...).
        const bv133=row133&&row133.is_test_bot;
        const bot133=bv133===true||(typeof bv133==='number'&&bv133>0)
          ||(typeof bv133==='string'&&(['true','yes','ja','on','an','enabled','aktiv','active','wahr','t','y'].includes(bv133.trim().toLowerCase())
            ||(/^[+]?[0-9]+(\.[0-9]+)?([eE][+-]?[0-9]+)?$/.test(bv133.trim())&&Number(bv133)>0)));
        if(bot133)return finalize(errJson(404,'not_found','Nicht gefunden.'));
      }
    }catch(e){/* Handler prueft selbst weiter */}
  }
  // 135/8980 Fehler-Datei: Support/Bug-Report = Fehler-
  // protokoll ans Admin-Team (app.js: Kategorie=Bereich,
  // app_version, platform=Gerät, created_at=Server-Zeit,
  // idempotent + Rate-Limit). Hier zentral: Feld-Aliase
  // (bereich/area, version, geraet/device, fehler/error,
  // details/stack; Client-Zeit verworfen, Server-Zeit gilt)
  // kanonisch mappen + Passwörter/Tokens/Mails/Koordinaten/
  // private Inhalte VOR dem Speichern filtern, damit sie
  // nie in DB/Admin-Liste landen. Idempotency-Key-Header
  // wird Body-Key, wenn keiner gesetzt ist.
  const redact135=v=>typeof v!=='string'?v:v
    /* 149/10362-63: auch 'Passwort ist ...'/Kennwort/JWT/
       Handy/Karte (app.js scrubbt zusaetzlich serverseitig). */
    .replace(/\b(passwort|password|passwd|pwd|kennwort|zugangsdaten|sicherheitsantwort|passphrase)\b\s*(?:ist|lautet|heißt|heisst|is|[:=])\s*("[^"]*"|'[^']*'|\S+)/gi,'$1: [entfernt]')
    .replace(/\b(kennwort|sicherheitsantwort)\b\s+(?!(?:vergessen|falsch|geht|kaputt)\b)\S+/gi,'$1: [entfernt]')
    .replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g,'[entfernt]')
    .replace(/\b[A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){2,6}(?:\s?[A-Z0-9]{1,4})?\b/gi,'[IBAN entfernt]') /*149 vor Karte*/
    .replace(/\b(?:\d{4}[ -]){3}\d{4}\b/g,'[Karte entfernt]')
    .replace(/\b\d{4}[ -]\d{6}[ -]\d{5}\b/g,'[Karte entfernt]')
    .replace(/(?<!\d)(?:\+|00|0)\d[\d\s\/()-]{6,}\d(?!\d)/g,m=>m.replace(/\D/g,'').length>=7?'[Telefon entfernt]':m) /*149 Datum bleibt*/
    .replace(/\b(passwort|password|passwd|pwd|token|secret|api[-_ ]?key|authorization|cookie|session|pin|code)\b\s*[:=]\s*\S+/gi,'$1: [entfernt]')
    .replace(/\bBearer\s+[A-Za-z0-9._~+/=-]+/g,'Bearer [entfernt]')
    .replace(/\b(xkeysib|sk|ghp|gho|github_pat)-[A-Za-z0-9_-]{8,}/g,'[entfernt]')
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g,'[E-Mail entfernt]')
    .replace(/\bDE\d{2}(?:\s?\d{4}){4}\s?\d{2}\b/g,'[IBAN entfernt]')
    .replace(/-?\d{1,3}[.,]\d{4,}\s*[,;/]\s*-?\d{1,3}[.,]\d{4,}/g,'[Standort entfernt]')
    .replace(/([?&](?:token|key|secret|password|code|session)=)[^&\s]+/gi,'$1[entfernt]');
  let dispatchReq135=request;
  if(method==='POST'&&guardPath==='support/bug-reports'){
    try{const b135=await request.clone().json();
      if(b135&&typeof b135==='object'&&!Array.isArray(b135)){
        const alias135={bereich:'category',area:'category',
          version:'app_version',geraet:'platform',gerät:'platform',
          device:'platform',fehler:'title',error:'title',
          details:'description',stack:'description',
          beschreibung:'description',titel:'title'};
        for(const [a,c] of Object.entries(alias135)){
          // 153/12177: Alias+Kanonisch mit anderem Wert wurde
          // still verworfen (falsche Meldung gespeichert) -
          // Konflikt bleibt stehen, app.js lehnt ehrlich ab.
          if(b135[a]!==undefined){
            if(b135[c]===undefined){b135[c]=b135[a];delete b135[a];}
            else if(b135[c]===b135[a])delete b135[a];}}
        for(const z of ['zeit','time','occurred_at','client_time','timestamp','datum'])
          delete b135[z]; // Server-Zeit (created_at) ist die Wahrheit
        const idem135=request.headers.get('idempotency-key');
        // 153/12177: Header- und Body-Key verschieden wurde
        // still einer ignoriert (Retry konnte duplizieren).
        if(idem135&&b135.idempotency_key!==undefined
            &&String(b135.idempotency_key)!==idem135.trim())
          return errJson(400,'idempotency_key_invalid',
            'Meldung konnte nicht sicher gestartet werden. Bitte erneut versuchen. Es wurde nichts gesendet.');
        if(idem135&&b135.idempotency_key===undefined)
          b135.idempotency_key=idem135.trim();
        for(const f of ['title','description','app_version','platform'])
          if(typeof b135[f]==='string')b135[f]=redact135(b135[f]);
        const h135=new Headers(request.headers);
        h135.delete('content-length');
        dispatchReq135=new Request(request.url,
          {method,headers:h135,body:JSON.stringify(b135)});
        try{if(request.cf)dispatchReq135.cf=request.cf;}catch(e){}
      }}catch(e){/* kaputtes JSON meldet app.js ehrlich */}
  }
  // 155/13377: Idempotency-Key-Header galt nur fuer Support -
  // Shop/Wallet-Tausch/Live-Geschenk/Admin-Wallet mit Standard-
  // Header (ohne Body-Key) bekamen 400 idempotency_key_invalid,
  // obwohl der Key da war. Header wird Body-Key; Header!=Body
  // ehrlich 400 statt still einen zu ignorieren (Doppelbuchung).
  if(method==='POST'&&request.headers.get('idempotency-key')
     &&['shop/purchase','wallet/exchange','live/gifts/send',
        'live/send-gift','admin/wallet-adjust'].includes(guardPath)){
    try{const b155=await dispatchReq135.clone().json();
      if(b155&&typeof b155==='object'&&!Array.isArray(b155)){
        const hdr155=request.headers.get('idempotency-key').trim();
        if(b155.idempotency_key!==undefined
            &&String(b155.idempotency_key).trim()!==hdr155)
          return finalize(errJson(400,'idempotency_key_invalid',
            'Konnte nicht sicher gestartet werden. Bitte erneut versuchen. Es wurde nichts gebucht.'));
        if(b155.idempotency_key===undefined){
          b155.idempotency_key=hdr155;
          const h155=new Headers(dispatchReq135.headers);
          h155.delete('content-length');
          dispatchReq135=new Request(dispatchReq135.url,
            {method,headers:h155,body:JSON.stringify(b155)});
          try{if(request.cf)dispatchReq135.cf=request.cf;}catch(e){}
        }}}catch(e){/* kaputtes JSON meldet Handler ehrlich */}}
  const dispatch=async(req)=>{
    if(guardPath.startsWith('admin/moderation')||guardPath.startsWith('me/moderation')||guardPath==='moderation/check-text') return handleModeration(req,env,guardPath);
    if(/^games\/(\d+\/voice|voice\/)/.test(guardPath)||/^game-rooms\/\d+\/voice/.test(guardPath)) return handleGameVoice(req,env,guardPath); // Snapshot 89
    if(guardPath==='chat-rooms'||guardPath.startsWith('chat-rooms/')) return handleChatRooms(req,env,guardPath);
    // 101 Zusatz Profil: GET me/profile+me/stats selbstheilend in
    // app.js (99), war per LEGACY_EXACT unerreichbar -> Legacy fiel
    // bei fehlenden Tabellen/Spalten auf Fehler. PATCH bleibt
    // Legacy (Frontend-Echo-Form profile.*), GET-Form identisch.
    if(method==='GET'&&['me/profile','me/stats'].includes(guardPath)) return handleNew(req,env);
    // 122/7681: dating/matches/:id/voice|call ist app.js-Alias
    // (dortige Route ^/api/(dating/)?matches/...), LEGACY_PREFIX
    // 'dating/' schluckte ihn vorher als Legacy-404.
    if(/^dating\/matches\/\d+\//.test(guardPath)) return handleNew(req,env);
    // 142/9669: shop/premium* ist Premium-Status/503 (app.js),
    // Legacy-shop/ schluckte es als generisches 404.
    if(/^shop\/premium([-/_]|$)/.test(guardPath)) return handleNew(req,env);
    if(LEGACY_EXACT.has(guardPath)||LEGACY_ADMIN_EXACT.has(guardPath)||LEGACY_PREFIX.some(p=>guardPath.startsWith(p))) return handleLegacy({request:req,env});
    return handleNew(req,env);};
  let response=await dispatch(dispatchReq135);
  if(!(response instanceof Response)){console.error('router: handler returned no Response',path);
    return errJson(503,'temporarily_unavailable','Gerade ist etwas schiefgelaufen. Bitte erst prüfen, ob es schon geklappt hat, dann erneut versuchen.');} // 107/6178 kein Interner Fehler
  // 105/5971 Interner Fehler Live/Freunde/Profil, Router-Seite:
  // Handler-500 internal_error bei GET ist fast immer Alt-DB-
  // Schema (fehlende Spalte/Tabelle, die ein Ensure gerade erst
  // angelegt hat, z. B. videos ohne pinned_at -> Profil-Beitraege
  // 500, danach auch users/<name>). Compat ist Heilung, kein
  // Gate: Cache verwerfen, erneut heilen, GET genau 1x wiederholen
  // (idempotent, kein Firewall-/Rate-Doppelzaehlen - Dispatch
  // direkt). Bleibt der 500, ehrlich 503 (Frontend-Retry) statt
  // 'Interner Fehler'. Mutationen nie wiederholen (Duplikat).
  if(method==='GET'&&response.status===500){
    let code='';try{code=(await response.clone().json())?.code||''}catch(e){}
    if(code==='internal_error'){
      console.error('router get500 retry',guardPath);
      if(env.DB){compatByDb.delete(env.DB);
        compatFailByDb.delete(env.DB);compatHealByDb.delete(env.DB);
        try{await ensureCompat(env);}
        catch(e){console.error('router compat retry',e&&e.message);}}
      const retryReq=new Request(request.url,
        {method:'GET',headers:request.headers});
      try{if(request.cf)retryReq.cf=request.cf;}catch(e){}
      if(fwChecked)markFirewallChecked(retryReq); // 106/6073
      const again=await dispatch(retryReq);
      if(again instanceof Response&&again.status!==500)response=again;
      else if(again instanceof Response){
        let code2='';try{code2=(await again.clone().json())?.code||''}catch(e){}
        if(code2==='internal_error')
          return errJson(503,'temporarily_unavailable','Gerade nicht möglich. Bitte gleich noch einmal versuchen.');
        response=again;}
    }
  }
  // 107/6178: internal_error auch bei Mutationen/ohne Retry nie
  // als 'Interner Fehler' raus; Mutation wird NICHT wiederholt
  // (Duplikat-Gefahr), ehrlich 503 + erst pruefen.
  if(response.status===500){
    let code='';try{code=(await response.clone().json())?.code||''}catch(e){}
    if(code==='internal_error')
      return errJson(503,'temporarily_unavailable','Gerade ist etwas schiefgelaufen. Bitte erst prüfen, ob es schon geklappt hat, dann erneut versuchen.');
  }
  // Snapshot 88 (KI7, 4270): Security-Header zentral fuer JEDE
  // API-Antwort; vorhandene Werte (Bild-Cache, CSP, Set-Cookie) bleiben.
  // 135/8980: Alt-Meldungen mit Passwort/Token/Mail im Text
  // auch in eigener/Admin-Liste nie roh zeigen.
  if(/^(support|admin\/support)\/bug-reports(\/|$)/.test(guardPath)
     &&(response.headers.get('content-type')||'').includes('application/json')){
    try{const t135=await response.clone().text();
      if(t135.length<=262144){const d135=JSON.parse(t135);
        const walk135=v=>typeof v==='string'?redact135(v)
          :Array.isArray(v)?v.map(walk135)
          :v&&typeof v==='object'?Object.fromEntries(
            Object.entries(v).map(([k,x])=>[k,walk135(x)])):v;
        const h135=new Headers(response.headers);
        h135.delete('content-length');
        response=new Response(JSON.stringify(walk135(d135)),
          {status:response.status,headers:h135});}}catch(e){}
  }
  return finalize(response);
 }catch(e){
  // Snapshot 55 (KI8): Body-Fehler aus legacy.js ehrlich durchreichen.
  if(e&&e.code==='body_too_large') return errJson(413,'body_too_large','Anfrage zu groß.');
  if(e&&e.code==='invalid_json') return errJson(400,'invalid_json','Ungültige Anfrage.');
  if(e&&e.code==='unsupported_media_type') return errJson(415,'unsupported_media_type','Bitte JSON senden.'); // Snapshot 60 (KI8, 1475)
  // 97/5167: DB-Fehler ehrlich 503 statt generisch 500.
  if(/D1_ERROR|database is locked|database table is locked|no such table|no such column|has no column|no such function|SQLITE|readonly database|database disk image|constraint failed|datatype mismatch/i.test(String(e&&e.message||''))){ // 101: mehr D1-Fehler ehrlich 503 statt 500
    console.error('router db',e&&e.message);
    return errJson(503,'temporarily_unavailable','Gerade nicht möglich. Bitte gleich noch einmal versuchen.');}
  console.error('router',e&&e.message);
  return errJson(503,'temporarily_unavailable','Gerade ist etwas schiefgelaufen. Bitte erst prüfen, ob es schon geklappt hat, dann erneut versuchen.');} // 107/6178
}
